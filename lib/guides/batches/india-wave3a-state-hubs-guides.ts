import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3A — Dedicated Admission Guides for 21 Newly Added Indian State-Hub Profiles
// (Goa [2], Jammu & Kashmir [2], Meghalaya [2], Tripura [2], Manipur [2],
//  Arunachal Pradesh [3], Mizoram [2], Nagaland [3], Sikkim [3])
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_WAVE3A_STATE_HUBS_GUIDES: Guide[] = [
  // ─────────────────────────── Goa (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-bits-pilani-goa',
    category: 'admissions',
    region: 'india',
    titleEn: 'BITS Pilani Goa Campus Guide: BITSAT, M.E., Ph.D. & SAT',
    descriptionEn:
      'Applying to BITS Pilani, K K Birla Goa Campus at Zuarinagar: BITSAT & Board Toppers B.E./M.Sc., GATE or BITS HD M.E., doctoral research & SAT ISA entry.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Zuari River campus at Zuarinagar & ten academic departments',
        bodyEn:
          'Commissioned in August 2004 at Zuarinagar overlooking the Zuari River in South Goa, BITS Pilani, K K Birla Goa Campus houses ten departments: Biological Sciences, Chemical Engineering, Chemistry, Computer Science & Information Systems, Economics & Finance, Electrical & Electronics, Humanities & Social Sciences, Mathematics, Mechanical Engineering, and Physics.',
        sourceUrls: [
          'https://www.bits-pilani.ac.in/goa/about-us/',
          'https://www.bits-pilani.ac.in/departments/?campus=goa',
        ],
      },
      {
        headingEn: 'Integrated First Degrees (B.E. & M.Sc.) through BITSAT — merit only',
        audience: 'domestic',
        bodyEn:
          'Domestic admission to four-year B.E. and Integrated M.Sc. degrees at the Goa campus runs centrally with Pilani and Hyderabad solely on computer-based BITSAT scores (without reservation quotas), alongside BITS Pilani’s direct-entry provision for central and state Class 12 board rank-one toppers.',
        sourceUrls: ['https://www.bits-pilani.ac.in/admissions/integrated-first-degree/'],
      },
      {
        headingEn: 'Higher Degree M.E. (GATE / BITS HD), Ph.D. & SAT International Scheme',
        bodyEn:
          'Master of Engineering (Higher Degree) seats consider both valid GATE scores and the online BITS HD Test, whereas Ph.D. fellowships select scholars via departmental qualifying exams and interviews.\n\nCandidates holding non-Indian passports apply to Goa’s Integrated First Degrees using SAT scores under BITS Pilani’s International Students Admissions (ISA) scheme. Check `bits-pilani.ac.in/goa/goa-admissions/` for current score floors and deadlines.',
        sourceUrls: [
          'https://www.bits-pilani.ac.in/admissions/higher-degree-hd-program/',
          'https://www.bits-pilani.ac.in/goa/goa-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does BITS Pilani, K K Birla Goa Campus accept JEE Main scores for B.E.?',
        answerEn:
          'No. Domestic Integrated First Degree admissions use BITSAT scores (or Board Topper direct entry), while foreign passport holders apply with SAT scores under the ISA scheme.',
        sourceUrls: [
          'https://www.bits-pilani.ac.in/admissions/integrated-first-degree/',
          'https://www.bits-pilani.ac.in/goa/goa-admissions/',
        ],
      },
      {
        questionEn: 'How can engineering graduates enter M.E. programmes at BITS Goa?',
        answerEn:
          'Applicants apply through BITS Pilani’s Higher Degree portal using either a valid GATE score or the BITS HD Online Test.',
        sourceUrls: ['https://www.bits-pilani.ac.in/admissions/higher-degree-hd-program/'],
      },
    ],
    relatedExamSlugs: ['bitsat', 'gate', 'sat'],
    relatedCollegeSlugs: ['bits-pilani-goa', 'bits-pilani', 'iit-goa'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-bits-pilani',
      'bitsat-exam-guide',
    ],
    sources: [
      { label: 'About Goa Campus (2004) — BITS Pilani', url: 'https://www.bits-pilani.ac.in/goa/about-us/' },
      { label: 'Departments at K K Birla Goa Campus — BITS Pilani', url: 'https://www.bits-pilani.ac.in/departments/?campus=goa' },
      { label: 'Integrated First Degree (BITSAT) — BITS Pilani', url: 'https://www.bits-pilani.ac.in/admissions/integrated-first-degree/' },
      { label: 'Higher Degree (M.E.) Admissions — BITS Pilani', url: 'https://www.bits-pilani.ac.in/admissions/higher-degree-hd-program/' },
      { label: 'Goa Campus & International Admissions — BITS Pilani', url: 'https://www.bits-pilani.ac.in/goa/goa-admissions/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['BITS Goa admission', 'BITS Pilani KK Birla Goa BITSAT', 'BITS Goa ISA SAT', 'BITS Goa ME HD test'],
    tags: ['engineering-entrance-exams', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-gim-goa',
    category: 'admissions',
    region: 'india',
    titleEn: 'Goa Institute of Management (GIM) Guide: PGDM, BDA & FPM',
    descriptionEn:
      'Complete guide to Goa Institute of Management at Sanquelim: CAT/XAT/GMAT PGDM, Healthcare (HCM), Big Data Analytics (BDA), BIFS, FPM & International track.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Sanquelim Foothills campus & four specialized PGDM tracks (1993)',
        bodyEn:
          'Founded in 1993 and set on a hillside residential campus at Sanquelim in North Goa, Goa Institute of Management (GIM) delivers four two-year full-time AICTE-approved diplomas — Post Graduate Diploma in Management (PGDM), PGDM Healthcare Management (HCM), PGDM Big Data Analytics (BDA), and PGDM Banking, Insurance & Financial Services (BIFS) — plus its doctoral Fellow Programme in Management (FPM).',
        sourceUrls: [
          'https://gim.ac.in/institute/about-us',
          'https://gim.ac.in/programmes/fellow-programme-in-management',
        ],
      },
      {
        headingEn: 'Applying online with CAT, XAT, or GMAT & Achievers / Regular rounds',
        audience: 'domestic',
        bodyEn:
          'Graduates submit GIM’s separate online form before test results release, supplying valid CAT, XAT, or GMAT scores; shortlisted candidates complete GIM’s aptitude/analytical assessments (where applicable for BDA) and Personal Interviews, weighted alongside academic consistency and work experience.',
        sourceUrls: ['https://gim.ac.in/admission/admission-process/pgdm'],
      },
      {
        headingEn: 'Doctoral FPM fellowships & NRI / OCI / Foreign National track',
        bodyEn:
          'Full-time FPM doctoral scholars apply directly via `gim.ac.in/programmes/fellow-programme-in-management` with research proposals and qualifying test scores.\n\nForeign citizens, PIO/OCI cardholders, and NRIs apply under GIM’s dedicated International Students channel using valid GMAT (or accepted test) scores and online interviews. Confirm current cycle deadlines and fee schedules on `gim.ac.in` before applying.',
        sourceUrls: [
          'https://gim.ac.in/programmes/fellow-programme-in-management',
          'https://gim.ac.in/admission/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exams are accepted for PGDM admissions at GIM Goa?',
        answerEn:
          'GIM Goa accepts valid CAT, XAT, or GMAT scores across its PGDM, PGDM-HCM, PGDM-BDA, and PGDM-BIFS programmes.',
        sourceUrls: ['https://gim.ac.in/admission/admission-process/pgdm'],
      },
      {
        questionEn: 'Can NRI and OCI candidates apply through GIM’s International Students route?',
        answerEn:
          'Yes. GIM’s International Students admission page covers Foreign Nationals, OCI/PIO cardholders, and NRI applicants.',
        sourceUrls: ['https://gim.ac.in/admission/international-students'],
      },
    ],
    relatedExamSlugs: ['cat', 'xat', 'gmat'],
    relatedCollegeSlugs: ['gim-goa', 'xlri-jamshedpur', 'mdi-gurgaon'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-xlri-jamshedpur',
      'mba-vs-pgdm-which-is-better',
    ],
    sources: [
      { label: 'About GIM (1993) — Goa Institute of Management', url: 'https://gim.ac.in/institute/about-us' },
      { label: 'PGDM Admission Process — Goa Institute of Management', url: 'https://gim.ac.in/admission/admission-process/pgdm' },
      { label: 'International Students Admissions — Goa Institute of Management', url: 'https://gim.ac.in/admission/international-students' },
      { label: 'Fellow Programme in Management (FPM) — GIM Goa', url: 'https://gim.ac.in/programmes/fellow-programme-in-management' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['GIM Goa admission', 'Goa Institute of Management PGDM BDA HCM', 'GIM Sanquelim CAT XAT GMAT', 'GIM FPM'],
    tags: ['mba', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  // ─────────────────────────── Jammu & Kashmir (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-university-of-kashmir',
    category: 'admissions',
    region: 'india',
    titleEn: 'University of Kashmir Guide: CUET, KUET, B.Tech. & Law',
    descriptionEn:
      'Step-by-step guide to University of Kashmir at Hazratbal, Srinagar (1948): CUET-UG, JEE Main B.Tech., five-year B.A.LL.B., KUET PG, GATE/CMAT & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Hazratbal lakeside headquarters & satellite campuses (1948)',
        bodyEn:
          'Tracing its origin to 1948 and organised as the University of Kashmir at Hazratbal in Srinagar in 1969 (with North, South, and Kupwara satellite campuses), the university spans Applied Sciences & Technology, Biological Sciences, Business Studies, Law, Dentistry, Education & Behavioural Sciences, Arts/Languages, and Social Sciences.',
        sourceUrls: [
          'https://www.kashmiruniversity.net/AboutUoK.aspx',
          'https://www.kashmiruniversity.net/faculty.aspx',
        ],
      },
      {
        headingEn: 'Undergraduate honours, B.A.LL.B., B.Pharm. & JEE Main B.Tech.',
        audience: 'domestic',
        bodyEn:
          'Four-year undergraduate degrees and integrated tracks admit through NTA CUET-UG and Directorate of Admissions notifications, whereas four-year B.Tech. engineering seats use JEE (Main) merit and five-year B.A.LL.B. / B.Pharm. intakes follow annual University of Kashmir entrance bulletins.',
        sourceUrls: ['https://www.kashmiruniversity.net/admission.aspx'],
      },
      {
        headingEn: 'KUET Master’s tests, CMAT MBA, GATE M.Tech., Ph.D. & foreign seats',
        bodyEn:
          'Most Master’s and three-year LL.B. seats select candidates through the Kashmir University Entrance Test (KUET), while MBA uses CMAT + GD/PI, M.Tech. uses GATE/university screening, and Ph.D. admissions honour UGC-CSIR NET/JRF exemptions alongside research entrance tests.\n\nOverseas applicants review supernumerary foreign-student rules in the annual Prospectus on `kashmiruniversity.net/admission.aspx`. Verify active Directorate notices before applying.',
        sourceUrls: ['https://www.kashmiruniversity.net/admission.aspx'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is KUET at the University of Kashmir?',
        answerEn:
          'The Kashmir University Entrance Test (KUET) is administered by the Directorate of Admissions & Competitive Examinations for postgraduate degrees and three-year LL.B. admissions.',
        sourceUrls: ['https://www.kashmiruniversity.net/admission.aspx'],
      },
      {
        questionEn: 'How are B.Tech. seats filled at the University of Kashmir?',
        answerEn:
          'Four-year B.Tech. engineering programmes across University of Kashmir campuses admit candidates using JEE (Main) scores under Directorate of Admissions counselling.',
        sourceUrls: ['https://www.kashmiruniversity.net/admission.aspx'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'jee-main', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['university-of-kashmir', 'central-university-of-jammu', 'aiims-jammu'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'how-to-get-admission-in-iim-jammu',
    ],
    sources: [
      { label: 'About University of Kashmir (1948 / 1969)', url: 'https://www.kashmiruniversity.net/AboutUoK.aspx' },
      { label: 'Schools & Faculties — University of Kashmir', url: 'https://www.kashmiruniversity.net/faculty.aspx' },
      { label: 'Directorate of Admissions & Prospectus — University of Kashmir', url: 'https://www.kashmiruniversity.net/admission.aspx' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Kashmir admission', 'KUET Kashmir University PG', 'Kashmir University BTech BA LLB', 'UoK Hazratbal Srinagar'],
    tags: ['cuet', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-central-university-of-jammu',
    category: 'admissions',
    region: 'india',
    titleEn: 'Central University of Jammu Guide: CUET, JoSAA & ITEP',
    descriptionEn:
      'Applying to Central University of Jammu at Rahya-Suchani (2011): CUET-UG integrated degrees, NCET ITEP, JoSAA/CSAB JEE Main B.Tech., CUET-PG & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Nine academic Schools at Rahya-Suchani in Samba district (2011)',
        bodyEn:
          'Established under the Central Universities Act, 2009 and operating since 2011 at Rahya-Suchani (Bagla) near Jammu, Central University of Jammu (CUJ) comprises nine Schools: Basic & Applied Sciences, Business Studies, Education, Engineering, Humanities & Social Sciences, Knowledge Management/Media, Languages, Life Sciences, and National Security Studies.',
        sourceUrls: [
          'https://www.cujammu.ac.in/en/about/',
          'https://www.cujammu.ac.in/school/',
        ],
      },
      {
        headingEn: 'CUET-UG integrated honours, NCET ITEP & JoSAA/CSAB B.Tech.',
        audience: 'domestic',
        bodyEn:
          'Integrated B.Sc.-M.Sc. and B.A.-B.Ed. / four-year ITEP seats register on CUJ’s Samarth portal using CUET-UG and NTA NCET scores respectively, whereas B.Tech. specializations (such as CSE, Cyber Security, Avionics, and ECE) allocate seats through both centralized JoSAA/CSAB (JEE Main) counselling and CUET-UG notices.',
        sourceUrls: ['https://www.cujammu.ac.in/en/ugadmissions/'],
      },
      {
        headingEn: 'CUET-PG / GAT-B Master’s, NET Ph.D. & Office of International Affairs',
        bodyEn:
          'Two-year Master’s degrees and MBA cohorts admit via NTA CUET-PG (or GAT-B for designated biotechnology seats), while Ph.D. admissions use national NET/JRF scores and departmental viva-voce.\n\nForeign applicants consult CUJ’s Office of International Affairs and annual Admission Prospectus on `cujammu.ac.in` for supernumerary equivalence rules.',
        sourceUrls: ['https://www.cujammu.ac.in/en/pgadmissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can JEE Main candidates get B.Tech. admission at Central University of Jammu through JoSAA?',
        answerEn:
          'Yes. CUJ’s School of Engineering participates as a GFTI in centralized JoSAA and CSAB counselling on JEE (Main) ranks alongside university CUET-UG notifications.',
        sourceUrls: ['https://www.cujammu.ac.in/en/ugadmissions/'],
      },
      {
        questionEn: 'Which entrance test is required for ITEP at Central University of Jammu?',
        answerEn:
          'Four-year Integrated Teacher Education Programme (ITEP) seats at CUJ use National Common Entrance Test (NCET) scores conducted by NTA.',
        sourceUrls: ['https://www.cujammu.ac.in/en/ugadmissions/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'jee-main', 'ugc-net'],
    relatedCollegeSlugs: ['central-university-of-jammu', 'iim-jammu', 'university-of-kashmir'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About CU Jammu (2011)', url: 'https://www.cujammu.ac.in/en/about/' },
      { label: 'Schools & Departments — Central University of Jammu', url: 'https://www.cujammu.ac.in/school/' },
      { label: 'UG & Integrated Admissions — CU Jammu', url: 'https://www.cujammu.ac.in/en/ugadmissions/' },
      { label: 'Postgraduate Admissions — CU Jammu', url: 'https://www.cujammu.ac.in/en/pgadmissions/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Central University of Jammu admission', 'CU Jammu BTech JoSAA Avionics', 'CUJ Rahya Suchani CUET', 'CU Jammu ITEP'],
    tags: ['cuet', 'jee', 'university-specific-admissions'],
  },

  // ─────────────────────────── Meghalaya (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-nehu-shillong',
    category: 'admissions',
    region: 'india',
    titleEn: 'NEHU Shillong Admission Guide: CUET, B.Tech., Law & PG',
    descriptionEn:
      'Step-by-step guide to North-Eastern Hill University (Shillong & Tura, 1973 Act): Samarth CUET-UG, B.A.LL.B., JoSAA/CUET B.Tech., CUET-PG, Ph.D. & ICCR.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Eight academic Schools across Shillong & Tura campuses (1973)',
        bodyEn:
          'Established by Parliament under the North-Eastern Hill University Act (24 of 1973) with campuses at Umshing-Mawkynroh in Shillong and Tura in West Garo Hills, NEHU spans Economics/Management & Information Sciences, Education, Human & Environmental Sciences, Humanities, Life Sciences, Physical Sciences, Social Sciences, and Technology.',
        sourceUrls: [
          'https://nehu.ac.in/About-NEHU',
          'https://nehu.ac.in/school',
        ],
      },
      {
        headingEn: 'Samarth CUET-UG registration, five-year B.A.LL.B. & B.Tech.',
        audience: 'domestic',
        bodyEn:
          'Undergraduate honours and the five-year B.A.LL.B. (Hons.) programme require NTA CUET-UG scores followed by counselling on NEHU’s Samarth portal, while School of Technology B.Tech. branches (IT, ECE, Energy, Biomedical) admit via JoSAA/CSAB (JEE Main) as well as CUET-UG lateral/direct notices.',
        sourceUrls: ['https://nehu.ac.in/admission'],
      },
      {
        headingEn: 'CUET-PG Master’s, GATE/MAT professional tracks, Ph.D. & Foreign Cell',
        bodyEn:
          'Master’s admissions run through CUET-PG (supplemented by GATE for M.Tech. and MAT/CAT where specified for management/agri-business), and Ph.D. selections combine NET/JRF weightage with departmental tests and viva.\n\nInternational citizens apply via NEHU’s Foreign Students Cell (`nehu.ac.in/Foreign-Students`), ICCR, or Study in India. Confirm active Samarth deadlines before applying.',
        sourceUrls: [
          'https://nehu.ac.in/admission',
          'https://nehu.ac.in/Foreign-Students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are NEHU’s two campuses located in Meghalaya?',
        answerEn:
          'NEHU’s main campus is in Shillong (East Khasi Hills) alongside a dedicated campus at Tura (Garo Hills).',
        sourceUrls: ['https://nehu.ac.in/About-NEHU'],
      },
      {
        questionEn: 'How do foreign nationals apply to North-Eastern Hill University?',
        answerEn:
          'Foreign nationals apply through NEHU’s Foreign Students Cell, ICCR scholarship nominations, or Study in India as outlined on `nehu.ac.in/Foreign-Students`.',
        sourceUrls: ['https://nehu.ac.in/Foreign-Students'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'jee-main', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['nehu-shillong', 'nit-meghalaya', 'tezpur-university'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'how-to-get-admission-in-iit-guwahati',
    ],
    sources: [
      { label: 'About NEHU (Act 24 of 1973)', url: 'https://nehu.ac.in/About-NEHU' },
      { label: 'Schools & Departments — NEHU Shillong', url: 'https://nehu.ac.in/school' },
      { label: 'Admissions (CUET-UG, CUET-PG & Ph.D.) — NEHU', url: 'https://nehu.ac.in/admission' },
      { label: 'Foreign Students Cell — NEHU Shillong', url: 'https://nehu.ac.in/Foreign-Students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NEHU Shillong admission', 'North Eastern Hill University CUET Samarth', 'NEHU BTech BA LLB', 'NEHU Foreign Students'],
    tags: ['cuet', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-neigrihms-shillong',
    category: 'admissions',
    region: 'india',
    titleEn: 'NEIGRIHMS Shillong Guide: MBBS Quotas, Nursing & NEET-PG',
    descriptionEn:
      'Complete guide to NEIGRIHMS Mawdiangdiang, Shillong (1987 MoHFW institute): NEET-UG MBBS (AIQ, NE Open & 8-state quotas), B.Sc. Nursing, MD/MS & DM/M.Ch.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Autonomous MoHFW super-specialty medical institute at Mawdiangdiang',
        bodyEn:
          'Established in 1987 by the Ministry of Health and Family Welfare at Mawdiangdiang in Shillong and affiliated academically to North-Eastern Hill University (NEHU), NEIGRIHMS serves all eight North-Eastern states with tertiary clinical departments and a constituent College of Nursing.',
        sourceUrls: [
          'https://neigrihms.gov.in/history.html',
          'https://neigrihms.gov.in/department.html',
        ],
      },
      {
        headingEn: 'Three-pool MBBS matrix (NEET-UG) & B.Sc. Nursing admissions',
        audience: 'domestic',
        bodyEn:
          'Unlike single-pool AIIMS institutes, NEIGRIHMS divides its MBBS intake across MCC All-India Quota seats, nominated seats for constituent North-Eastern states lacking/sharing central quotas, and NEIGRIHMS’s own North-East Open Category counselled on NEET-UG scores — while B.Sc. Nursing admissions follow annual College of Nursing prospectuses on `neigrihms.gov.in`.',
        sourceUrls: ['https://neigrihms.gov.in/mbbs.html'],
      },
      {
        headingEn: 'Postgraduate MD/MS (NEET-PG), DM/M.Ch. (NEET-SS) & eligibility rules',
        bodyEn:
          'Broad-specialty MD/MS seats admit via NBE NEET-PG (including All-India and North-East/in-service categories) and super-specialty DM/M.Ch. seats via NEET-SS.\n\nApplicants must verify citizenship, permanent-resident domicile certificates, and state-nomination deadlines in the official NEIGRIHMS MBBS/PG prospectuses and MCC bulletins prior to applying.',
        sourceUrls: [
          'https://neigrihms.gov.in/history.html',
          'https://neigrihms.gov.in/mbbs.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the North-East Open MBBS quota at NEIGRIHMS Shillong filled?',
        answerEn:
          'Eligible permanent residents of the eight North-Eastern states apply directly to NEIGRIHMS using their NTA NEET-UG scores when NEIGRIHMS opens its North-East Open counselling portal.',
        sourceUrls: ['https://neigrihms.gov.in/mbbs.html'],
      },
      {
        questionEn: 'Does NEIGRIHMS use INI-CET or NEET-PG for MD/MS seats?',
        answerEn:
          'NEIGRIHMS MD/MS postgraduate seats (affiliated to NEHU) use NEET-PG rather than INI-CET.',
        sourceUrls: ['https://neigrihms.gov.in/history.html'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['neigrihms-shillong', 'rims-imphal', 'nehu-shillong'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'how-to-get-admission-in-aiims-delhi',
    ],
    sources: [
      { label: 'History (1987 MoHFW Autonomous Institute) — NEIGRIHMS', url: 'https://neigrihms.gov.in/history.html' },
      { label: 'Departments & Courses — NEIGRIHMS Shillong', url: 'https://neigrihms.gov.in/department.html' },
      { label: 'MBBS Course, Seat Matrix & Eligibility — NEIGRIHMS', url: 'https://neigrihms.gov.in/mbbs.html' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NEIGRIHMS Shillong admission', 'NEIGRIHMS MBBS North East Open quota', 'NEIGRIHMS BSc Nursing', 'NEIGRIHMS MD MS NEET PG'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },

  // ─────────────────────────── Tripura (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iiit-agartala',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT Agartala Admission Guide: JEE Main CSE & JoSAA/CSAB',
    descriptionEn:
      'Applying to Indian Institute of Information Technology, Agartala (2018 PPP INI): All-India JEE Main JoSAA & CSAB B.Tech. in Computer Science & Engineering.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Focused Computer Science INI co-located at Jirania, Tripura (2018)',
        bodyEn:
          'Established in 2018 under the Ministry of Education Public-Private Partnership model and declared an Institute of National Importance under the IIIT Laws (Amendment) Act, 2020, IIIT Agartala operates from the NIT Agartala campus corridor at Barjala, Jirania with a dedicated Department of Computer Science and Engineering.',
        sourceUrls: [
          'https://iiitagartala.ac.in/pages/about',
          'https://iiitagartala.ac.in/departments/cse',
        ],
      },
      {
        headingEn: '100% All-India JEE (Main) B.Tech. CSE seat allotment (no state quota)',
        audience: 'domestic',
        bodyEn:
          'Every domestic seat in IIIT Agartala’s four-year B.Tech. in Computer Science and Engineering is allotted on an All-India basis (without a Tripura home-state quota) using JEE (Main) Paper 1 ranks across six JoSAA rounds and two CSAB Special Rounds.',
        sourceUrls: ['https://iiitagartala.ac.in/admission'],
      },
      {
        headingEn: 'Reporting documents & DASA / Study in India checks',
        audience: 'international',
        bodyEn:
          'Foreign citizens, OCI/PIO cardholders, and NRI students check annual DASA and CSAB/Study in India participating-institute matrices as well as physical reporting notices on `iiitagartala.ac.in/admission` before applying.',
        sourceUrls: ['https://iiitagartala.ac.in/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIIT Agartala reserve seats under a Tripura Home-State quota?',
        answerEn:
          'No. Like all IIITs in JoSAA, IIIT Agartala allots its B.Tech. CSE intake under the All-India quota based on JEE (Main) Paper 1 ranks.',
        sourceUrls: ['https://iiitagartala.ac.in/admission'],
      },
      {
        questionEn: 'Which undergraduate branch is offered at IIIT Agartala?',
        answerEn:
          'IIIT Agartala focuses on its four-year B.Tech. in Computer Science and Engineering.',
        sourceUrls: ['https://iiitagartala.ac.in/departments/cse'],
      },
    ],
    relatedExamSlugs: ['jee-main'],
    relatedCollegeSlugs: ['iiit-agartala', 'nit-agartala', 'iiit-guwahati'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiit-guwahati',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About IIIT Agartala (2018; INI Act 2020)', url: 'https://iiitagartala.ac.in/pages/about' },
      { label: 'Department of Computer Science & Engineering — IIIT Agartala', url: 'https://iiitagartala.ac.in/departments/cse' },
      { label: 'B.Tech. Admission via JoSAA / CSAB — IIIT Agartala', url: 'https://iiitagartala.ac.in/admission' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIIT Agartala admission', 'IIIT Agartala CSE cutoff JoSAA', 'IIIT Agartala CSAB', 'IIIT Tripura'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-icfai-university-tripura',
    category: 'admissions',
    region: 'india',
    titleEn: 'ICFAI University Tripura Guide: BTech, Law, Allied & MBA',
    descriptionEn:
      'Complete guide to ICFAI University, Tripura at Kamalghat, Agartala (2004 Act): IUTAT & national scores (JEE/CLAT/CUET/CAT) for Tech, Law, Allied Health & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six faculties at Kamalghat near Agartala (Tripura Act 8 of 2004)',
        bodyEn:
          'Established under the ICFAI University, Tripura Act 2004 at Kamalghat near Agartala and accredited with UGC, BCI, NCTE, and RCI approvals for relevant professional programmes, the university spans Science & Technology, Management & Commerce, ICFAI Law School, Allied Health Sciences, Education & Special Education, and Liberal Arts.',
        sourceUrls: [
          'https://www.iutripura.edu.in/aboutus/icfaiuniversity-tripura',
          'https://www.iutripura.edu.in/aboutus/recognitions-accreditations',
        ],
      },
      {
        headingEn: 'Direct online/offline application, IUTAT & national exam credits',
        audience: 'domestic',
        bodyEn:
          'Applicants register via `iutripura.edu.in/apply-online` for B.Tech./BCA, five-year BA-LL.B./BBA-LL.B. & LL.B., B.Ed./Special B.Ed., paramedical/allied health, MBA, and Ph.D. programmes — evaluated on qualifying exam marks, ICFAI’s own admission test/interview (IUTAT), or national test scores (JEE Main, TBJEE, CLAT, CUET, CAT) where applicable.',
        sourceUrls: ['https://www.iutripura.edu.in/apply-online'],
      },
      {
        headingEn: 'SAARC & overseas admissions (AIU equivalence & Student Visa)',
        audience: 'international',
        bodyEn:
          'Applicants from Bangladesh, other SAARC nations, and further abroad submit transcripts through ICFAI University Tripura’s International Admissions desk subject to AIU degree equivalence and Indian Student Visa verification. Confirm current semester intake dates on `iutripura.edu.in` before applying.',
        sourceUrls: ['https://www.iutripura.edu.in/apply-online'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which statutory council approvals does ICFAI University, Tripura hold?',
        answerEn:
          'Alongside UGC recognition, ICFAI University Tripura lists Bar Council of India (BCI), NCTE, and Rehabilitation Council of India (RCI) approvals for its law, teacher-education, and special-education degrees.',
        sourceUrls: ['https://www.iutripura.edu.in/aboutus/recognitions-accreditations'],
      },
      {
        questionEn: 'How do candidates apply for admission to ICFAI University, Tripura?',
        answerEn:
          'Candidates submit the online or campus application form on `iutripura.edu.in/apply-online` with academic marksheets and applicable entrance scores (IUTAT, JEE Main, CLAT, CUET, or CAT), followed by personal interview/counselling.',
        sourceUrls: ['https://www.iutripura.edu.in/apply-online'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'clat', 'cuet-ug', 'cat'],
    relatedCollegeSlugs: ['icfai-university-tripura', 'nlut-agartala', 'nit-agartala'],
    relatedGuideSlugs: [
      'paramedical-courses-after-12th',
      '5-year-vs-3-year-llb-which-to-choose',
    ],
    sources: [
      { label: 'About ICFAI University, Tripura (Act 8 of 2004)', url: 'https://www.iutripura.edu.in/aboutus/icfaiuniversity-tripura' },
      { label: 'Recognitions & Accreditations — ICFAI University Tripura', url: 'https://www.iutripura.edu.in/aboutus/recognitions-accreditations' },
      { label: 'Online Application & Admissions — ICFAI University Tripura', url: 'https://www.iutripura.edu.in/apply-online' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['ICFAI University Tripura admission', 'IUTAT Kamalghat Agartala', 'ICFAI Law School Tripura CLAT', 'ICFAI Tripura Allied Health'],
    tags: ['cuet', 'law', 'allied-and-paramedical-health', 'university-specific-admissions'],
  },

  // ─────────────────────────── Manipur (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iiit-manipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT Senapati Manipur Guide: AI, Cyber, VLSI BTech & PhD',
    descriptionEn:
      'Step-by-step guide to IIIT Senapati, Manipur (Mantripukhri/Mayangkhang): JoSAA/CSAB JEE Main B.Tech. in CSE (AI, Cyber, Quantum) & ECE (VLSI) plus Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Specialized CSE & ECE sub-tracks in Manipur (IIIT PPP Act 2017)',
        bodyEn:
          'Established in 2015 and declared an Institute of National Importance under the IIIT (PPP) Act, 2017 at Mantripukhri in Imphal (transitioning with its Senapati campus), IIIT Senapati, Manipur teaches across Computer Science & Engineering, Electronics & Communication Engineering, and Humanities & Basic Sciences.',
        sourceUrls: [
          'https://www.iiitmanipur.ac.in/pages/about/about.php',
          'https://www.iiitmanipur.ac.in/pages/academic/academicCSE.php',
        ],
      },
      {
        headingEn: 'All-India JEE Main JoSAA/CSAB B.Tech. in AI, Cyber, Quantum & VLSI',
        audience: 'domestic',
        bodyEn:
          'Undergraduate seats are allotted nationwide (no state quota) via JoSAA and CSAB Special Rounds on JEE (Main) Paper 1 ranks across B.Tech. CSE (core, AI & Data Science, Cyber Security, and Quantum Technologies) and B.Tech. ECE (core plus VLSI & Embedded Systems).',
        sourceUrls: ['https://www.iiitmanipur.ac.in/pages/academic/admission.php'],
      },
      {
        headingEn: 'Doctoral (Ph.D.) written tests/interviews & DASA / SII routes',
        bodyEn:
          'Doctoral (Ph.D.) calls in CSE, ECE, and Humanities & Basic Sciences shortlist Master’s / GATE / UGC-CSIR NET qualifiers via IIIT Manipur written tests and viva.\n\nForeign citizens and NRI/OCI students check DASA and Study in India notifications alongside `iiitmanipur.ac.in` reporting circulars.',
        sourceUrls: [
          'https://www.iiitmanipur.ac.in/pages/academic/admission.php',
          'https://www.iiitmanipur.ac.in/pages/academic/2022.06.admission.phd.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialized B.Tech. CSE and ECE tracks does IIIT Manipur offer in JoSAA?',
        answerEn:
          'Alongside core CSE and ECE, IIIT Manipur offers B.Tech. specializations in AI & Data Science, Cyber Security, Quantum Technologies, and VLSI & Embedded Systems.',
        sourceUrls: [
          'https://www.iiitmanipur.ac.in/pages/academic/academicCSE.php',
          'https://www.iiitmanipur.ac.in/pages/academic/admission.php',
        ],
      },
      {
        questionEn: 'Which national fellowships are accepted for Ph.D. at IIIT Senapati, Manipur?',
        answerEn:
          'Ph.D. applicants apply with GATE, UGC-NET, or CSIR-NET qualifications (alongside institute written tests and interviews) across CSE, ECE, and Basic Sciences/Humanities.',
        sourceUrls: ['https://www.iiitmanipur.ac.in/pages/academic/2022.06.admission.phd.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['iiit-manipur', 'nit-manipur', 'iiit-guwahati'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiit-guwahati',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About Us (2015; IIIT PPP Act 2017) — IIIT Manipur', url: 'https://www.iiitmanipur.ac.in/pages/about/about.php' },
      { label: 'Department of CSE — IIIT Senapati, Manipur', url: 'https://www.iiitmanipur.ac.in/pages/academic/academicCSE.php' },
      { label: 'B.Tech. Admission Procedure — IIIT Manipur', url: 'https://www.iiitmanipur.ac.in/pages/academic/admission.php' },
      { label: 'Ph.D. Admissions — IIIT Senapati, Manipur', url: 'https://www.iiitmanipur.ac.in/pages/academic/2022.06.admission.phd.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIIT Manipur admission', 'IIIT Senapati Quantum VLSI Cyber Security', 'IIIT Manipur JoSAA CSAB', 'IIIT Manipur PhD'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-rims-imphal',
    category: 'admissions',
    region: 'india',
    titleEn: 'RIMS Imphal Admission Guide: MBBS, BDS, Nursing & MD/MS',
    descriptionEn:
      'Applying to Regional Institute of Medical Sciences at Lamphelpat, Imphal (1972 MoHFW): NEET-UG MBBS & BDS (AIQ + NE beneficiary states), Nursing & NEET-PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Medical, Dental & Nursing colleges at Lamphelpat, Imphal (1972)',
        bodyEn:
          'Founded in 1972 at Lamphelpat in Imphal under the Ministry of Health and Family Welfare, Government of India and affiliated to Manipur University, Regional Institute of Medical Sciences (RIMS) encompasses its Medical College, Dental College (BDS & MDS), and College of Nursing.',
        sourceUrls: [
          'https://rims.edu.in/rimsman/about-us/',
          'https://rims.edu.in/rimsman/academic/',
          'https://rims.edu.in/rimsman/departments/',
        ],
      },
      {
        headingEn: 'NEET-UG MBBS & BDS (AIQ + beneficiary NE states) & B.Sc. Nursing',
        audience: 'domestic',
        bodyEn:
          'Undergraduate MBBS and BDS intakes combine 15% MCC All-India Quota seats with nominated state quotas for RIMS’s beneficiary North-Eastern states (Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, and Tripura) on NTA NEET-UG merit, alongside B.Sc. Nursing admissions notified on `rims.edu.in`.',
        sourceUrls: ['https://rims.edu.in/rimsman/admission/'],
      },
      {
        headingEn: 'MD/MS, MDS, M.Ch., M.Sc. Nursing & MEA/MoHFW foreign nominations',
        bodyEn:
          'Postgraduate residencies admit via NEET-PG (MD/MS/Diploma), NEET-MDS (Dental), NEET-SS (M.Ch. Urology/Plastic Surgery), and RIMS M.Sc. Nursing notifications.\n\nForeign citizens verify Ministry of External Affairs / MoHFW Developing Countries nomination quotas and NMC rules in the RIMS prospectus before applying.',
        sourceUrls: ['https://rims.edu.in/rimsman/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does RIMS Imphal have a Dental College offering BDS on NEET-UG?',
        answerEn:
          'Yes. Alongside MBBS and B.Sc. Nursing, RIMS Imphal runs a constituent Dental College admitting BDS students on NEET-UG ranks.',
        sourceUrls: [
          'https://rims.edu.in/rimsman/academic/',
          'https://rims.edu.in/rimsman/admission/',
        ],
      },
      {
        questionEn: 'How are RIMS Imphal beneficiary-state MBBS seats allotted?',
        answerEn:
          'While All-India Quota seats run through MCC (`mcc.nic.in`), beneficiary North-Eastern state seats are allotted by each participating state’s medical counselling authority on NEET-UG merit.',
        sourceUrls: ['https://rims.edu.in/rimsman/admission/'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['rims-imphal', 'neigrihms-shillong', 'aiims-guwahati'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'bds-dental-course-guide',
    ],
    sources: [
      { label: 'About RIMS (1972 MoHFW) — RIMS Imphal', url: 'https://rims.edu.in/rimsman/about-us/' },
      { label: 'Academic Programmes, Dental & Nursing — RIMS Imphal', url: 'https://rims.edu.in/rimsman/academic/' },
      { label: 'Clinical & Pre-Clinical Departments — RIMS Imphal', url: 'https://rims.edu.in/rimsman/departments/' },
      { label: 'Admission Information — RIMS Imphal', url: 'https://rims.edu.in/rimsman/admission/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['RIMS Imphal admission', 'RIMS Lamphelpat MBBS BDS NEET', 'RIMS beneficiary NE state quota', 'RIMS Imphal Nursing MD MS'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },

  // ─────────────────────────── Arunachal Pradesh (3) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-rajiv-gandhi-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Rajiv Gandhi University Guide: Rono Hills CUET & RGUCET',
    descriptionEn:
      'Complete guide to Rajiv Gandhi University at Rono Hills, Doimukh (Arunachal Pradesh Central University): CUET-UG, CUET-PG, RGUCET, B.Ed., Law & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Eleven faculties atop Rono Hills in Doimukh (1984 / Central 2007)',
        bodyEn:
          'Founded in February 1984 and converted into a Central University in April 2007 at Rono Hills, Doimukh near Itanagar, Rajiv Gandhi University (RGU) spans Basic Sciences, Commerce & Management, Education, Engineering & Technology, Environmental Sciences, Communication Studies, Languages, Life Sciences, Law, Social Sciences, and Agricultural Sciences.',
        sourceUrls: [
          'https://rgu.ac.in/rgu-profile',
          'https://rgu.ac.in/courses-offered',
        ],
      },
      {
        headingEn: 'CUET-UG, CUET-PG & the RGU Common Entrance Test (RGUCET)',
        audience: 'domestic',
        bodyEn:
          'Undergraduate honours (including B.Sc. Agriculture, BCA, BFA, B.P.Ed.) and Master’s / B.Ed. / LL.B. / LL.M. / MBA intakes combine NTA CUET-UG and CUET-PG counselling with the Rajiv Gandhi University Common Entrance Test (RGUCET) as notified in the annual Admission Bulletin on `rgu.ac.in`.',
        sourceUrls: ['https://rgu.ac.in/page/admission-bulletin'],
      },
      {
        headingEn: 'RGUPET doctoral admissions & International Scholars’ Cell',
        bodyEn:
          'Ph.D. applicants qualify via UGC-CSIR NET/JRF or RGU’s Ph.D. Entrance Test (RGUPET) followed by departmental viva-voce.\n\nForeign citizens coordinate admission, ICCR fellowships, and research visas with RGU’s International Scholars’ Cell (`rgu.ac.in/cell/international-scholars-cell`). Check the active RGU Admission Bulletin before applying.',
        sourceUrls: [
          'https://rgu.ac.in/page/admission-bulletin',
          'https://rgu.ac.in/cell/international-scholars-cell',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is RGUCET at Rajiv Gandhi University, Arunachal Pradesh?',
        answerEn:
          'RGUCET is Rajiv Gandhi University’s own Common Entrance Test conducted alongside CUET-UG/CUET-PG channels to fill designated postgraduate, professional, and vacant university seats.',
        sourceUrls: ['https://rgu.ac.in/page/admission-bulletin'],
      },
      {
        questionEn: 'Which office handles overseas applicants at RGU Doimukh?',
        answerEn:
          'RGU’s International Scholars’ Cell manages foreign-national applications, equivalence checks, and ICCR scholar onboarding.',
        sourceUrls: ['https://rgu.ac.in/cell/international-scholars-cell'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net'],
    relatedCollegeSlugs: ['rajiv-gandhi-university', 'nerist-itanagar', 'tezpur-university'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'how-to-get-admission-in-iit-guwahati',
    ],
    sources: [
      { label: 'RGU Profile (1984; Central University 2007)', url: 'https://rgu.ac.in/rgu-profile' },
      { label: 'Programmes Offered — Rajiv Gandhi University', url: 'https://rgu.ac.in/courses-offered' },
      { label: 'Admission Bulletin — Rajiv Gandhi University', url: 'https://rgu.ac.in/page/admission-bulletin' },
      { label: 'International Scholars’ Cell — RGU Doimukh', url: 'https://rgu.ac.in/cell/international-scholars-cell' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Rajiv Gandhi University admission', 'RGU Doimukh RGUCET CUET', 'RGU Rono Hills Arunachal', 'RGU BEd Agriculture PhD'],
    tags: ['cuet', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nerist-itanagar',
    category: 'admissions',
    region: 'india',
    titleEn: 'NERIST Nirjuli Guide: NEE-I/II/III, JoSAA BTech & NEPGET',
    descriptionEn:
      'Step-by-step guide to NERIST Nirjuli (Arunachal Pradesh deemed university): Modular Base/Diploma/Degree via NEE-I/II/III, JoSAA JEE Main, Forestry & NEPGET.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Three-tier modular engineering & forestry model at Nirjuli',
        bodyEn:
          'Established in 1984 at Nirjuli near Itanagar under the Ministry of Education, Government of India, North Eastern Regional Institute of Science and Technology (NERIST) operates a three-module technical ladder (2-year Base Certificate → 2-year Diploma → 2-year B.Tech. Degree) alongside a 4-year B.Sc. (Hons.) Forestry degree, basic sciences, and its Centre for Management Studies.',
        sourceUrls: [
          'https://nerist.ac.in/about-us/',
          'https://nerist.ac.in/computer-science-and-engineering-department/',
          'https://nerist.ac.in/centre-for-management-studies/',
        ],
      },
      {
        headingEn: 'NERIST Entrance Exam (NEE-I, NEE-II, NEE-III) & JoSAA / CSAB-NEUT',
        audience: 'domestic',
        bodyEn:
          'Class 10 qualifiers enter the Base Module via **NEE-I**, Class 12 PCM/PCB qualifiers enter Degree Engineering or B.Sc. Forestry via **NEE-II**, and 3-year Diploma holders enter the lateral B.Tech. Degree Module via **NEE-III** (with dedicated quotas for each of the eight North-Eastern states plus an All-India pool); additionally, four-year B.Tech. seats participate in JoSAA and CSAB-NEUT on JEE (Main) ranks.',
        sourceUrls: [
          'https://nerist.ac.in/admission-structure',
          'https://nerist.ac.in/admission-notification/',
        ],
      },
      {
        headingEn: 'M.Tech., M.Sc. Forestry, MBA & Ph.D. via GATE/CAT & NEPGET',
        bodyEn:
          'Postgraduate M.Tech., M.Sc. (Forestry, Physics, Chemistry, Mathematics), two-year MBA, and Ph.D. intakes grant exemptions/weightage to valid GATE, CAT/MAT/CMAT/XAT, or UGC-CSIR NET holders and test remaining applicants via the NERIST Postgraduate Entrance Test (NEPGET).\n\nVerify nationality clauses and Ministry-nominated seat rules in the NEE and NEPGET Information Brochures on `nerist.ac.in` before applying.',
        sourceUrls: [
          'https://nerist.ac.in/admission-structure',
          'https://nerist.ac.in/admission-notification/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are NEE-I, NEE-II, and NEE-III at NERIST Nirjuli?',
        answerEn:
          'NEE-I admits Class 10 students to the 2-year Base Certificate module, NEE-II admits Class 12 students to B.Tech. / B.Sc. Forestry, and NEE-III admits polytechnic diploma holders directly into the B.Tech. Degree module.',
        sourceUrls: ['https://nerist.ac.in/admission-structure'],
      },
      {
        questionEn: 'Can students outside North-East India join NERIST through JEE Main?',
        answerEn:
          'Yes. Alongside NEE’s All-India quota, NERIST participates as a GFTI in JoSAA/CSAB on JEE (Main) Paper 1 ranks.',
        sourceUrls: ['https://nerist.ac.in/admission-notification/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'cat', 'ugc-net'],
    relatedCollegeSlugs: ['nerist-itanagar', 'rajiv-gandhi-university', 'tezpur-university'],
    relatedGuideSlugs: [
      'csab-special-rounds-explained',
      'lateral-entry-after-diploma-explained',
    ],
    sources: [
      { label: 'About NERIST (1984 Ministry of Education)', url: 'https://nerist.ac.in/about-us/' },
      { label: 'Department of CSE — NERIST Nirjuli', url: 'https://nerist.ac.in/computer-science-and-engineering-department/' },
      { label: 'Centre for Management Studies — NERIST', url: 'https://nerist.ac.in/centre-for-management-studies/' },
      { label: 'Modular Admission Structure (NEE-I/II/III) — NERIST', url: 'https://nerist.ac.in/admission-structure' },
      { label: 'Admission Notifications (NEE, JoSAA & NEPGET) — NERIST', url: 'https://nerist.ac.in/admission-notification/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NERIST admission', 'NEE I II III exam NERIST', 'NERIST Nirjuli Forestry BTech', 'NEPGET MTech MBA'],
    tags: ['jee', 'engineering-entrance-exams', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-indira-gandhi-technological-and-medical-sciences-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'IGTAMSU Ziro Admission Guide: Physiotherapy, MLT & UG/PG',
    descriptionEn:
      'Applying to Indira Gandhi Technological and Medical Sciences University at Ziro, Arunachal Pradesh (2012 Act): BPT/MPT, MLT, Nursing, BNYS, Civil, BBA/MBA & MSW.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Allied health, nursing, engineering & management campus in Ziro Valley',
        bodyEn:
          'Incorporated under the Indira Gandhi Technological and Medical Sciences University Act, 2012 (Arunachal Pradesh Act 6 of 2012) at Ziro in Lower Subansiri district, IGTAMSU focuses on Paramedical & Allied Health (Physiotherapy, Medical Lab Technology, Optometry, Radiology, Naturopathy BNYS, Nursing GNM/ANM), Civil Engineering, Commerce/Management, and Social Work.',
        sourceUrls: [
          'https://www.igtamsu.ac.in/about-us/',
          'https://www.igtamsu.ac.in/departments/',
        ],
      },
      {
        headingEn: 'Direct university merit counselling & CUET-UG consideration',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers and graduates apply directly to IGTAMSU Ziro for diploma, undergraduate (BPT, B.Sc. MLT, BNYS, BBA, B.Com., B.A., BSW), and postgraduate (MPT, M.Sc. MLT, MBA, M.Com., MSW, M.A.) courses based on qualifying 10+2 / degree marks, CUET-UG scores where applicable, and university counselling.',
        sourceUrls: ['https://www.igtamsu.ac.in/academic-programmes/'],
      },
      {
        headingEn: 'International / Study in India documentation checks',
        audience: 'international',
        bodyEn:
          'International applicants verify qualification equivalence, clinical council norms, and Student Visa paperwork with IGTAMSU’s admissions office via `igtamsu.ac.in/our-courses/` prior to enrolment.',
        sourceUrls: ['https://www.igtamsu.ac.in/our-courses/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which allied-health degrees are offered at IGTAMSU Ziro?',
        answerEn:
          'IGTAMSU’s academic catalogue includes Bachelor and Master of Physiotherapy (BPT/MPT), Medical Laboratory Technology (B.Sc./M.Sc. MLT), BNYS, and Nursing diploma tracks.',
        sourceUrls: ['https://www.igtamsu.ac.in/academic-programmes/'],
      },
      {
        questionEn: 'Where is IGTAMSU located in Arunachal Pradesh?',
        answerEn:
          'IGTAMSU operates at Ziro, headquarters of Lower Subansiri district in Arunachal Pradesh.',
        sourceUrls: ['https://www.igtamsu.ac.in/about-us/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug'],
    relatedCollegeSlugs: [
      'indira-gandhi-technological-and-medical-sciences-university',
      'rajiv-gandhi-university',
      'ripans-aizawl',
    ],
    relatedGuideSlugs: [
      'bpt-physiotherapy-course-guide',
      'paramedical-courses-after-12th',
    ],
    sources: [
      { label: 'About Us (Arunachal Act 6 of 2012) — IGTAMSU Ziro', url: 'https://www.igtamsu.ac.in/about-us/' },
      { label: 'Academic Departments — IGTAMSU Ziro', url: 'https://www.igtamsu.ac.in/departments/' },
      { label: 'Academic Programmes — IGTAMSU Ziro', url: 'https://www.igtamsu.ac.in/academic-programmes/' },
      { label: 'Course Listings — IGTAMSU Ziro', url: 'https://www.igtamsu.ac.in/our-courses/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IGTAMSU Ziro admission', 'IGTAMSU Physiotherapy BPT MLT', 'Ziro University Arunachal Pradesh', 'IGTAMSU courses'],
    tags: ['allied-and-paramedical-health', 'university-specific-admissions'],
  },

  // ─────────────────────────── Mizoram (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-mizoram-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Mizoram University Guide: CUET, JoSAA BTech, BArch & PG',
    descriptionEn:
      'Complete guide to Mizoram University at Tanhril, Aizawl (2001 Central University): CUET-UG, JoSAA/CSAB B.Tech., NATA B.Arch., CUET-PG, Ph.D. & ISCC overseas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ten academic Schools on the Tanhril hill campus in Aizawl (2001)',
        bodyEn:
          'Operational since July 2001 under the Mizoram University Act (Parliament Act 8 of 2000) at Tanhril in Aizawl, Mizoram University organises 39+ departments across ten Schools — including Engineering & Technology, Fine Arts/Architecture & Fashion Technology, Earth Sciences & Natural Resources, Medical & Paramedical Sciences, Economics/Management, Education, Life, Physical, and Social Sciences.',
        sourceUrls: [
          'https://mzu.edu.in/about-the-university/',
          'https://mzu.edu.in/schools-departments/',
        ],
      },
      {
        headingEn: 'CUET-UG honours, JoSAA/CSAB JEE Main B.Tech. & NATA B.Arch.',
        audience: 'domestic',
        bodyEn:
          'Four-year B.Tech. branches (IT, ECE, Electrical, Computer, Civil) allocate seats via JoSAA/CSAB on JEE (Main) ranks as well as MZU lateral/CUET rounds, five-year B.Arch. requires NATA / JEE Paper 2A, and campus undergraduate degrees register via NTA CUET-UG on `mzu.edu.in/admission-news/`.',
        sourceUrls: ['https://mzu.edu.in/admission-news/'],
      },
      {
        headingEn: 'CUET-PG, GATE/CAT/NET Master’s & Ph.D., plus ISCC international desk',
        bodyEn:
          'Postgraduate M.A./M.Sc./M.Com./MSW/M.Ed. seats admit via CUET-PG and MZU entrance tests, MBA accepts CAT/MAT/CMAT/XAT + GD/PI, M.Tech. prioritises GATE, and Ph.D. calls run via NET/JRF and MZU interviews.\n\nInternational students apply via MZU’s International Students Centre and Collaborations (`ISCC`), ICCR, or Study in India. Verify active brochures on `mzu.edu.in` before applying.',
        sourceUrls: [
          'https://mzu.edu.in/admission-brochures/',
          'https://mzu.edu.in/international-students-centre-and-collaborations-iscc/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Mizoram University offer Architecture (B.Arch.) alongside B.Tech.?',
        answerEn:
          'Yes. Its School of Fine Arts, Architecture & Fashion Technology offers five-year B.Arch. (using NATA / JEE Paper 2A) alongside School of Engineering & Technology B.Tech. branches.',
        sourceUrls: [
          'https://mzu.edu.in/schools-departments/',
          'https://mzu.edu.in/admission-brochures/',
        ],
      },
      {
        questionEn: 'Which centre supports foreign applicants at Mizoram University?',
        answerEn:
          'Mizoram University’s International Students Centre and Collaborations (ISCC) coordinates Study in India, ICCR, and self-financed overseas admissions.',
        sourceUrls: ['https://mzu.edu.in/international-students-centre-and-collaborations-iscc/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'jee-main', 'gate', 'cat', 'ugc-net'],
    relatedCollegeSlugs: ['mizoram-university', 'nit-mizoram', 'ripans-aizawl'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'b-arch-architecture-course-guide',
    ],
    sources: [
      { label: 'About Mizoram University (Act 8 of 2000)', url: 'https://mzu.edu.in/about-the-university/' },
      { label: 'Schools & Departments — Mizoram University', url: 'https://mzu.edu.in/schools-departments/' },
      { label: 'Admission News — Mizoram University', url: 'https://mzu.edu.in/admission-news/' },
      { label: 'Admission Brochures & Prospectus — Mizoram University', url: 'https://mzu.edu.in/admission-brochures/' },
      { label: 'International Students Centre (ISCC) — Mizoram University', url: 'https://mzu.edu.in/international-students-centre-and-collaborations-iscc/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Mizoram University admission', 'MZU Aizawl BTech JoSAA BArch', 'MZU CUET PG', 'Mizoram University ISCC'],
    tags: ['cuet', 'jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-ripans-aizawl',
    category: 'admissions',
    region: 'india',
    titleEn: 'RIPANS Aizawl Guide: Nursing, Pharmacy, Optometry & MLT',
    descriptionEn:
      'Step-by-step guide to Regional Institute of Paramedical and Nursing Sciences at Zemabawk, Aizawl (1995 MoHFW): 8-NE state quotas, B.Pharm./M.Pharm., Nursing & PhD.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'MoHFW regional paramedical, pharmacy & nursing hub at Zemabawk',
        bodyEn:
          'Set up in March 1995 at Zemabawk in Aizawl as an autonomous institute under the Ministry of Health and Family Welfare, Government of India (affiliated to Mizoram University), RIPANS trains healthcare professionals across Nursing, Pharmacy, Medical Laboratory Science, Optometry, and Radio Imaging Technology.',
        sourceUrls: [
          'https://ripans.ac.in/about-us',
          'https://ripans.ac.in/courses',
        ],
      },
      {
        headingEn: 'Eight-NE-state nominated seats & open/NEET-UG undergraduate entry',
        audience: 'domestic',
        bodyEn:
          'Four-year undergraduate seats in B.Sc. Nursing, B.Pharm., B.M.L.T., Bachelor of Optometry (B.Optom.), and B.Sc. Radio Imaging Technology (BRIT) allocate fixed state quotas sponsored by the Directorates of Health/Technical Education of the eight North-Eastern states alongside open/NEET-UG/RIPANS merit seats.',
        sourceUrls: ['https://ripans.ac.in/ug-intake_capacity'],
      },
      {
        headingEn: 'M.Pharm. (GPAT), M.Sc. Nursing, M.M.L.S. & Ph.D. Pharmacy (RDPET)',
        bodyEn:
          'Postgraduate seats cover M.Pharm. (Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmacognosy — prioritising GPAT qualifiers), M.Sc. Nursing, and Master in Medical Laboratory Sciences, while Ph.D. (Pharmacy) admits UGC-NET/GPAT qualifiers or candidates clearing the RIPANS Doctoral Program Entrance Test (RDPET).\n\nVerify state-sponsoring authority deadlines and domicile eligibility in the annual brochure on `ripans.ac.in` before applying.',
        sourceUrls: [
          'https://ripans.ac.in/pg-intake_capacity',
          'https://ripans.ac.in/phd-admission_eligibility',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five undergraduate degrees are offered at RIPANS Aizawl?',
        answerEn:
          'RIPANS offers B.Sc. Nursing, Bachelor of Pharmacy (B.Pharm.), B.Sc. Medical Laboratory Technology (BMLT), Bachelor of Optometry (B.Optom.), and B.Sc. Radio Imaging Technology (BRIT).',
        sourceUrls: [
          'https://ripans.ac.in/courses',
          'https://ripans.ac.in/ug-intake_capacity',
        ],
      },
      {
        questionEn: 'How does Ph.D. (Pharmacy) selection work at RIPANS?',
        answerEn:
          'Candidates qualify through national fellowships/GPAT/UGC-NET or sit the RIPANS Doctoral Program Entrance Test (RDPET) followed by an interview.',
        sourceUrls: ['https://ripans.ac.in/phd-admission_eligibility'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'ugc-net'],
    relatedCollegeSlugs: ['ripans-aizawl', 'mizoram-university', 'neigrihms-shillong'],
    relatedGuideSlugs: [
      'b-pharm-pharmacy-course-guide',
      'paramedical-courses-after-12th',
    ],
    sources: [
      { label: 'About RIPANS (1995 MoHFW) — RIPANS Aizawl', url: 'https://ripans.ac.in/about-us' },
      { label: 'Courses Offered — RIPANS Aizawl', url: 'https://ripans.ac.in/courses' },
      { label: 'UG Intake & State Seat Distribution — RIPANS', url: 'https://ripans.ac.in/ug-intake_capacity' },
      { label: 'PG Intake Capacity — RIPANS Aizawl', url: 'https://ripans.ac.in/pg-intake_capacity' },
      { label: 'Ph.D. (Pharmacy) Eligibility — RIPANS Aizawl', url: 'https://ripans.ac.in/phd-admission_eligibility' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['RIPANS Aizawl admission', 'RIPANS BPharm Nursing Optometry BMLT', 'RIPANS North East state quota', 'RDPET Pharmacy PhD'],
    tags: ['allied-and-paramedical-health', 'neet', 'university-specific-admissions'],
  },

  // ─────────────────────────── Nagaland (3) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-nagaland-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Nagaland University Guide: Lumami, Kohima & Medziphema',
    descriptionEn:
      'Applying to Nagaland University (1994 Central University): CUET-UG/PG, Kohima SET B.Tech. (JEE Main), Medziphema SAS Agriculture (ICAR/CUET) & Lumami Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Three specialized campuses: Lumami HQ, Kohima & Medziphema (1994)',
        bodyEn:
          'Inaugurated in September 1994 under Parliament Act 35 of 1989, Nagaland University distributes faculties across three distinct campuses: Sciences and Social Sciences at Lumami (Zunheboto headquarters), Humanities/Education/Management and the School of Engineering & Technology (SET) at Kohima (Meriema), and the School of Agricultural Sciences (SAS) at Medziphema.',
        sourceUrls: [
          'https://nagalanduniversity.ac.in/about/genesis',
          'https://lumami.nagalanduniversity.ac.in/chemistry',
          'https://kohima.nagalanduniversity.ac.in/cse',
          'https://medziphema.nagalanduniversity.ac.in/agronomy',
        ],
      },
      {
        headingEn: 'CUET-UG/PG, Kohima B.Tech. (JEE Main) & Medziphema B.Sc. Ag.',
        audience: 'domestic',
        bodyEn:
          'Four-year B.Tech. branches at Kohima (CSE, IT, ECE, Agricultural Engineering, Biotechnology) admit via JEE (Main) / CSAB-NEUT and university counselling, four-year B.Sc. (Hons.) Agriculture at SAS Medziphema admits via ICAR/CUET-UG and state quotas, and Master’s degrees across all three campuses admit via CUET-PG and university tests.',
        sourceUrls: [
          'https://nagalanduniversity.ac.in/about/mission',
          'https://kohima.nagalanduniversity.ac.in/cse',
          'https://medziphema.nagalanduniversity.ac.in/agronomy',
        ],
      },
      {
        headingEn: 'Doctoral (Ph.D.) admissions & Central University equivalence rules',
        bodyEn:
          'Doctoral scholars apply across Lumami, Kohima, and Medziphema departments using UGC-CSIR NET/ICAR-NET/GATE scores and departmental viva-voce.\n\nInternational applicants verify AIU equivalence and Central University foreign-student norms on `nagalanduniversity.ac.in` prior to applying.',
        sourceUrls: ['https://nagalanduniversity.ac.in/about/genesis'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Nagaland University campus hosts Engineering vs Agriculture?',
        answerEn:
          'The School of Engineering & Technology operates at Kohima, the School of Agricultural Sciences (SAS) operates at Medziphema, and core Sciences/Social Sciences sit at Lumami headquarters.',
        sourceUrls: [
          'https://kohima.nagalanduniversity.ac.in/cse',
          'https://medziphema.nagalanduniversity.ac.in/agronomy',
        ],
      },
      {
        questionEn: 'Which national exams feed into Nagaland University’s PG and Ph.D. programmes?',
        answerEn:
          'Postgraduate and doctoral admissions use CUET-PG, ICAR, GATE, and UGC-CSIR NET qualifications alongside university entrance tests.',
        sourceUrls: ['https://nagalanduniversity.ac.in/about/mission'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'jee-main', 'ugc-net'],
    relatedCollegeSlugs: ['nagaland-university', 'nimsr-kohima', 'nehu-shillong'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'bsc-agriculture-course-guide',
    ],
    sources: [
      { label: 'Genesis (Act 35 of 1989 / 1994) — Nagaland University', url: 'https://nagalanduniversity.ac.in/about/genesis' },
      { label: 'Mission & Academic Scope — Nagaland University', url: 'https://nagalanduniversity.ac.in/about/mission' },
      { label: 'Department of Chemistry (Lumami) — Nagaland University', url: 'https://lumami.nagalanduniversity.ac.in/chemistry' },
      { label: 'Department of CSE (Kohima) — Nagaland University', url: 'https://kohima.nagalanduniversity.ac.in/cse' },
      { label: 'Department of Agronomy (Medziphema) — Nagaland University', url: 'https://medziphema.nagalanduniversity.ac.in/agronomy' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Nagaland University admission', 'NU Lumami Kohima Medziphema', 'SASRD Medziphema Agriculture', 'Nagaland University BTech CUET'],
    tags: ['cuet', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nimsr-kohima',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIMSR Kohima MBBS Guide: NEET-UG AIQ & Nagaland Quota',
    descriptionEn:
      'Step-by-step guide to Nagaland Institute of Medical Sciences and Research at Phriebagei, Kohima: MCC 15% All-India & 85% Nagaland State NEET-UG MBBS counselling.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Nagaland’s autonomous government medical college at Phriebagei, Kohima',
        bodyEn:
          'Operated as an autonomous medical institute under the Government of Nagaland at Phriebagei in Kohima and affiliated academically to Nagaland University, Nagaland Institute of Medical Sciences and Research (NIMSR) houses pre-clinical, para-clinical, and clinical hospital departments teaching the NMC Competency-Based MBBS curriculum.',
        sourceUrls: [
          'https://nimsr.nagaland.gov.in/objectives/',
          'https://nimsr.nagaland.gov.in/view-all-departments/',
          'https://nimsr.nagaland.gov.in/academics/',
        ],
      },
      {
        headingEn: '15% MCC All-India Quota vs 85% Nagaland State Quota on NEET-UG',
        audience: 'domestic',
        bodyEn:
          'Every MBBS entrant must qualify in NTA NEET-UG: 15% of seats are allotted nationwide by the Medical Counselling Committee (`mcc.nic.in`), while the remaining 85% state seats are counselled by the Directorate of Technical Education (DTE), Nagaland under state indigenous/domicile reservation rules, followed by physical reporting on `nimsr.nagaland.gov.in/admission/`.',
        sourceUrls: ['https://nimsr.nagaland.gov.in/admission/'],
      },
      {
        headingEn: 'Document checklist, bond/service rules & eligibility verification',
        audience: 'international',
        bodyEn:
          'OCI and other candidates verify nationality, state-domicile eligibility, and service-bond undertakings in the annual NIMSR Kohima Prospectus, MCC Information Bulletin, and Nagaland DTE notices on `nimsr.nagaland.gov.in/admission/` before locking choices.',
        sourceUrls: ['https://nimsr.nagaland.gov.in/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university awards the MBBS degree for NIMSR Kohima?',
        answerEn:
          'NIMSR Kohima is affiliated to Nagaland University (Central University) and regulated by the National Medical Commission (NMC).',
        sourceUrls: ['https://nimsr.nagaland.gov.in/academics/'],
      },
      {
        questionEn: 'Can students from outside Nagaland apply to NIMSR Kohima?',
        answerEn:
          'Yes. Non-domicile Indian nationals compete for NIMSR Kohima’s 15% All-India Quota seats through MCC NEET-UG counselling (`mcc.nic.in`).',
        sourceUrls: ['https://nimsr.nagaland.gov.in/admission/'],
      },
    ],
    relatedExamSlugs: ['neet-ug'],
    relatedCollegeSlugs: ['nimsr-kohima', 'nagaland-university', 'rims-imphal'],
    relatedGuideSlugs: [
      'state-quota-vs-aiq-neet-counselling-explained',
      'how-to-get-admission-in-rims-imphal',
    ],
    sources: [
      { label: 'Objectives (Govt. of Nagaland Autonomous Institute) — NIMSR Kohima', url: 'https://nimsr.nagaland.gov.in/objectives/' },
      { label: 'Medical Departments — NIMSR Kohima', url: 'https://nimsr.nagaland.gov.in/view-all-departments/' },
      { label: 'Academics & Nagaland University Affiliation — NIMSR', url: 'https://nimsr.nagaland.gov.in/academics/' },
      { label: 'MBBS Admission Notices (NEET-UG) — NIMSR Kohima', url: 'https://nimsr.nagaland.gov.in/admission/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIMSR Kohima admission', 'Nagaland medical college MBBS NEET', 'NIMSR Phriebagei MCC DTE Nagaland', 'NIMSR cutoff'],
    tags: ['neet', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-icfai-university-nagaland',
    category: 'admissions',
    region: 'india',
    titleEn: 'ICFAI University Nagaland Guide: Chümoukedima UG, PG & PhD',
    descriptionEn:
      'Complete guide to ICFAI University, Nagaland at 6th Mile Sovima, Chümoukedima (2006 Act): BBA, BCA, B.Sc. MLT, B.A./B.Com., MBA, MCA, M.A. & Ph.D. admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Management, Applied Sciences & Humanities at Sovima, Chümoukedima',
        bodyEn:
          'Established under the ICFAI University, Nagaland Act 2006 at 6th Mile, Sovima in Chümoukedima (near Dimapur airport/railhead), the university organises programmes across its Faculty of Management Studies, Faculty of Applied Sciences (IT & Medical Lab Technology), and Faculty of Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iunagaland.edu.in/aboutus/about-university',
          'https://www.iunagaland.edu.in/academics/department/faculty-of-management-studies',
          'https://www.iunagaland.edu.in/academics/department/faculty-of-applied-sciences',
        ],
      },
      {
        headingEn: 'Merit & interview admissions across UG, MBA/MCA & Ph.D. calendars',
        audience: 'domestic',
        bodyEn:
          'Applicants submit ICFAI University Nagaland’s application form in line with its published Admission Calendar (`iunagaland.edu.in/admissions/admission-calendar`) for undergraduate honours (BBA, BCA, B.Com., B.A., B.Sc. MLT), postgraduate degrees (MBA, MCA, M.Com., M.Lib.I.Sc., M.A.), and Ph.D. research — evaluated on prior academic records, CUET-UG/national scores where submitted, and personal interviews.',
        sourceUrls: ['https://www.iunagaland.edu.in/admissions/admission-calendar'],
      },
      {
        headingEn: 'International qualification equivalence & visa verification',
        audience: 'international',
        bodyEn:
          'Foreign passport holders confirm AIU/UGC equivalence and Student Visa requirements directly with the Admissions Office at Chümoukedima before submitting fee deposits.',
        sourceUrls: ['https://www.iunagaland.edu.in/admissions/admission-calendar'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which IT and allied-health programmes run under Applied Sciences at ICFAI Nagaland?',
        answerEn:
          'Its Faculty of Applied Sciences offers BCA, MCA, and B.Sc. in Medical Laboratory Technology (MLT).',
        sourceUrls: ['https://www.iunagaland.edu.in/academics/department/faculty-of-applied-sciences'],
      },
      {
        questionEn: 'Where does ICFAI University, Nagaland publish application deadlines?',
        answerEn:
          'Application start dates, interview windows, and class commencement dates are posted on `iunagaland.edu.in/admissions/admission-calendar`.',
        sourceUrls: ['https://www.iunagaland.edu.in/admissions/admission-calendar'],
      },
    ],
    relatedExamSlugs: ['cuet-ug'],
    relatedCollegeSlugs: ['icfai-university-nagaland', 'nagaland-university', 'icfai-university-tripura'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-icfai-university-tripura',
      'bca-course-guide',
    ],
    sources: [
      { label: 'About University (Act 2006) — ICFAI University Nagaland', url: 'https://www.iunagaland.edu.in/aboutus/about-university' },
      { label: 'Faculty of Management Studies — ICFAI University Nagaland', url: 'https://www.iunagaland.edu.in/academics/department/faculty-of-management-studies' },
      { label: 'Faculty of Applied Sciences — ICFAI University Nagaland', url: 'https://www.iunagaland.edu.in/academics/department/faculty-of-applied-sciences' },
      { label: 'Admission Calendar — ICFAI University Nagaland', url: 'https://www.iunagaland.edu.in/admissions/admission-calendar' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['ICFAI University Nagaland admission', 'IUN Sovima Chumoukedima MBA BCA', 'ICFAI Nagaland BSc MLT', 'ICFAI Dimapur'],
    tags: ['cuet', 'university-specific-admissions'],
  },

  // ─────────────────────────── Sikkim (3) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-sikkim-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Sikkim University Admission Guide: Gangtok CUET-UG/PG & PhD',
    descriptionEn:
      'Applying to Sikkim University in Gangtok (2007 Central University): CUET-UG & CUET-PG across 6 Schools (including Chinese/Lepcha/Bhutia/Music & Sciences) & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six academic Schools in Gangtok & Yangang (Central Act 2007)',
        bodyEn:
          'Incepted in July 2007 by an Act of Parliament in Gangtok, Sikkim (expanding onto its permanent Yangang campus), Sikkim University organises 32+ departments into six Schools: Human Sciences, Languages & Literature (including Chinese, Bhutia, Lepcha, Limboo, Nepali, and English), Life Sciences, Physical Sciences, Professional Studies (Commerce, Management, Tourism, Music, Mass Comm, Law), and Social Sciences.',
        sourceUrls: [
          'https://cus.ac.in/index.php/en/',
          'https://cus.ac.in/index.php/en/academics-mm-eng',
          'https://cus.ac.in/index.php/en/schools-e/life-sciences',
          'https://cus.ac.in/index.php/en/schools-e/physical-sciences',
        ],
      },
      {
        headingEn: 'CUET-UG & CUET-PG counselling (plus Music/Performing practicals)',
        audience: 'domestic',
        bodyEn:
          'Campus undergraduate degrees (such as B.A. Chinese, BPA Music, B.Sc. Psychology/Geology) and postgraduate Master’s / MBA / LL.M. / M.Ed. programmes admit through NTA CUET-UG and CUET-PG scores on Sikkim University’s Samarth counselling portal, supplemented by practical auditions where specified.',
        sourceUrls: ['https://cus.ac.in/index.php/en/academics-mm-eng'],
      },
      {
        headingEn: 'NET/JRF Ph.D. selections & Study in India / ICCR channels',
        bodyEn:
          'Doctoral (Ph.D.) candidates qualify via UGC-NET, CSIR-NET, or JRF credentials combined with departmental research interviews.\n\nForeign nationals apply via Study in India (`SII`) or ICCR fellowships under Sikkim University’s prospectus rules. Check `cus.ac.in` for active Samarth counselling windows.',
        sourceUrls: [
          'https://cus.ac.in/index.php/en/',
          'https://cus.ac.in/index.php/en/academics-mm-eng',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance tests are mandatory for UG and PG courses at Sikkim University?',
        answerEn:
          'Sikkim University uses NTA CUET-UG for undergraduate admissions and NTA CUET-PG for Master’s admissions.',
        sourceUrls: ['https://cus.ac.in/index.php/en/academics-mm-eng'],
      },
      {
        questionEn: 'Are Sikkim’s government and private colleges affiliated to Sikkim University?',
        answerEn:
          'Yes. As Sikkim’s Central University, Sikkim University both teaches across its own six university Schools and affiliates constituent/state degree colleges in Sikkim.',
        sourceUrls: ['https://cus.ac.in/index.php/en/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'cuet-pg', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['sikkim-university', 'sikkim-manipal-university', 'nehu-shillong'],
    relatedGuideSlugs: [
      'universities-accepting-cuet-ug',
      'how-to-get-admission-in-nehu-shillong',
    ],
    sources: [
      { label: 'Sikkim University Home (2007 Act of Parliament)', url: 'https://cus.ac.in/index.php/en/' },
      { label: 'Academics & Programmes — Sikkim University', url: 'https://cus.ac.in/index.php/en/academics-mm-eng' },
      { label: 'School of Life Sciences — Sikkim University', url: 'https://cus.ac.in/index.php/en/schools-e/life-sciences' },
      { label: 'School of Physical Sciences — Sikkim University', url: 'https://cus.ac.in/index.php/en/schools-e/physical-sciences' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Sikkim University admission', 'CUS Gangtok CUET Samarth', 'Sikkim University Chinese Music Life Sciences', 'Sikkim Central University'],
    tags: ['cuet', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-sikkim-manipal-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Sikkim Manipal University Guide: SMIMS MBBS & SMIT B.Tech.',
    descriptionEn:
      'Step-by-step guide to Sikkim Manipal University (Tadong & Majitar, 1995): SMIMS NEET-UG MBBS & NEET-PG MD/MS, SMIT JEE Main / SMIT-O B.Tech., MBA & NRI/Foreign.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'SMIMS Medical campus (Tadong) & SMIT Engineering campus (Majitar)',
        bodyEn:
          'Established in 1995 under Sikkim Act No. 9 of 1995 as a public-private partnership between the Government of Sikkim and Manipal Pai Foundation, Sikkim Manipal University (SMU) pairs Sikkim Manipal Institute of Medical Sciences (SMIMS, Nursing & Physiotherapy at 5th Mile Tadong, Gangtok) with Sikkim Manipal Institute of Technology (SMIT at Majitar, Rangpo).',
        sourceUrls: [
          'https://www.smu.edu.in/history.php',
          'https://www.smu.edu.in/Eligibility-and-Admission-Process.php',
        ],
      },
      {
        headingEn: 'SMIMS MBBS (NEET-UG) vs SMIT B.Tech. (JEE Main / SMIT-O)',
        audience: 'domestic',
        bodyEn:
          'Medical MBBS seats at SMIMS require NTA NEET-UG qualification (allocated across Sikkim government, North-East, General, and Defense/Management categories as per SMIMS prospectus), whereas four-year B.Tech. seats at SMIT Majitar accept either JEE (Main) scores or the SMIT Online Test (SMIT-O), alongside merit/test entry for B.Sc. Nursing, BPT, BCA, BBA, and Humanities.',
        sourceUrls: ['https://www.smu.edu.in/Eligibility-and-Admission-Process.php'],
      },
      {
        headingEn: 'MD/MS (NEET-PG), M.Tech./MBA, Ph.D. & International / NRI desk',
        bodyEn:
          'Clinical MD/MS seats at SMIMS admit via NEET-PG, SMIT M.Tech. and MBA seats accept GATE, CAT/MAT/CMAT, or university tests, and Ph.D. scholars enter via `smu.edu.in/phd-smu.php`.\n\nNRI, SAARC, and foreign nationals apply via `smu.edu.in/international-admissions-smu.php` (with NEET-UG compulsory for MBBS under NMC rules). Verify annual category cutoffs and fees on `smu.edu.in` before applying.',
        sourceUrls: [
          'https://www.smu.edu.in/phd-smu.php',
          'https://www.smu.edu.in/international-admissions-smu.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can engineering students join SMIT Majitar without MET?',
        answerEn:
          'Sikkim Manipal Institute of Technology (SMIT) admits B.Tech. candidates using JEE (Main) scores or its own SMIT Online Test (SMIT-O).',
        sourceUrls: ['https://www.smu.edu.in/Eligibility-and-Admission-Process.php'],
      },
      {
        questionEn: 'Do NRI MBBS applicants at SMIMS Gangtok still need NEET-UG?',
        answerEn:
          'Yes. Under National Medical Commission (NMC) regulations, every MBBS applicant at SMIMS — including NRI category applicants — must qualify in NTA NEET-UG.',
        sourceUrls: ['https://www.smu.edu.in/international-admissions-smu.php'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg', 'jee-main', 'cat', 'gate'],
    relatedCollegeSlugs: ['sikkim-manipal-university', 'manipal-academy-of-higher-education', 'sikkim-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-manipal-mahe',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'History (1995 PPP Act) — Sikkim Manipal University', url: 'https://www.smu.edu.in/history.php' },
      { label: 'Eligibility & Admission Process — Sikkim Manipal University', url: 'https://www.smu.edu.in/Eligibility-and-Admission-Process.php' },
      { label: 'International & NRI Admissions — Sikkim Manipal University', url: 'https://www.smu.edu.in/international-admissions-smu.php' },
      { label: 'Ph.D. Programmes — Sikkim Manipal University', url: 'https://www.smu.edu.in/phd-smu.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Sikkim Manipal University admission', 'SMIMS Gangtok MBBS NEET', 'SMIT Majitar BTech SMIT O', 'SMU NRI MBBS'],
    tags: ['neet', 'jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-medhavi-skills-university',
    category: 'admissions',
    region: 'india',
    titleEn: 'Medhavi Skills University Guide: MSAT, Work-Integrated & UG',
    descriptionEn:
      'Complete guide to Medhavi Skills University at Singtam, Sikkim (2021 Act): home-based MSAT & CUET-UG entry for CSE, Allied Health, Work-Integrated B.Voc./B.Tech. & PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'NCrF & NCVET-aligned skills university at Singtam & Bermiok (2021)',
        bodyEn:
          'Established under the Medhavi Skills University, Sikkim Act 2021 (recognised by UGC and aligned with NCVET/NCrF on-the-job learning frameworks) at Singtam and Bermiok in Sikkim, MSU spans Computer Science & Engineering, Health Science & Technology, Management & Commerce, Design/Media, and Humanities.',
        sourceUrls: [
          'https://www.msu.edu.in/who-we-are',
          'https://www.msu.edu.in/recognitions-and-accreditations',
          'https://www.msu.edu.in/school/school-of-computer-science-and-engineering',
        ],
      },
      {
        headingEn: 'Online Medhavi Scholarship & Aptitude Test (MSAT) or CUET-UG entry',
        audience: 'domestic',
        bodyEn:
          'Applicants register on `msu.edu.in/admission-process` and sit the home-proctored **Medhavi Scholarship & Aptitude Test (MSAT)** — or submit valid CUET-UG / national test scores — followed by personal counselling and document verification for full-time campus degrees (B.Tech., B.Sc. Allied Health, BBA, BCA), WISE work-integrated/apprenticeship degrees, Master’s, and Ph.D. tracks.',
        sourceUrls: [
          'https://www.msu.edu.in/admission-process',
          'https://www.msu.edu.in/eligibility-criteria',
        ],
      },
      {
        headingEn: 'International Office equivalence & mobility checks',
        audience: 'international',
        bodyEn:
          'Overseas candidates apply online and confirm transcript equivalence, clinical/industry training rules, and Student Visa formalities with MSU’s Office of International Affairs via `msu.edu.in/eligibility-criteria` prior to fee payment.',
        sourceUrls: ['https://www.msu.edu.in/eligibility-criteria'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is MSAT at Medhavi Skills University?',
        answerEn:
          'MSAT is the online Medhavi Scholarship & Aptitude Test used for admission and merit-cum-scholarship evaluation across MSU’s undergraduate and postgraduate programmes.',
        sourceUrls: ['https://www.msu.edu.in/admission-process'],
      },
      {
        questionEn: 'Which statutory bodies recognise Medhavi Skills University, Sikkim?',
        answerEn:
          'Established by Sikkim State Legislature Act in 2021, MSU holds UGC recognition and NCVET awarding-body recognition for skill-integrated qualifications.',
        sourceUrls: ['https://www.msu.edu.in/recognitions-and-accreditations'],
      },
    ],
    relatedExamSlugs: ['cuet-ug'],
    relatedCollegeSlugs: ['medhavi-skills-university', 'sikkim-manipal-university', 'sikkim-university'],
    relatedGuideSlugs: [
      'paramedical-courses-after-12th',
      'bca-course-guide',
    ],
    sources: [
      { label: 'Who We Are (Sikkim Act 2021) — Medhavi Skills University', url: 'https://www.msu.edu.in/who-we-are' },
      { label: 'Statutory Recognitions (UGC & NCVET) — Medhavi Skills University', url: 'https://www.msu.edu.in/recognitions-and-accreditations' },
      { label: 'Admission Process (MSAT) — Medhavi Skills University', url: 'https://www.msu.edu.in/admission-process' },
      { label: 'Eligibility Criteria — Medhavi Skills University', url: 'https://www.msu.edu.in/eligibility-criteria' },
      { label: 'School of Computer Science & Engineering — MSU Sikkim', url: 'https://www.msu.edu.in/school/school-of-computer-science-and-engineering' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Medhavi Skills University admission', 'MSAT Sikkim exam', 'MSU Singtam Work Integrated BTech Allied Health', 'Medhavi University UGC NCVET'],
    tags: ['cuet', 'allied-and-paramedical-health', 'university-specific-admissions'],
  },
];
