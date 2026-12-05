import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3B — Dedicated University Admission Guides for USA (Part 1: 27 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const USA_WAVE3B_GUIDES_P1: Guide[] = [
  {
    slug: 'uc-riverside-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UC Riverside Admission Guide: UC App, Bourns & Medicine',
    descriptionEn:
      'Step-by-step admissions guide to the University of California, Riverside (UCR): UC Application subject expectations, Bourns Engineering, transfer preparation, Graduate Division, MD route, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Inland Southern California campus', value: 'Public UC research campus in Riverside, California (est. 1954)' },
      { label: 'Undergraduate portal', value: 'University of California (UC) online application — select Riverside' },
      { label: 'English proficiency tests', value: 'TOEFL iBT, IELTS, or Duolingo English Test for first-year review' },
      { label: 'Postgraduate structure', value: 'Graduate Division online portal plus separate School of Medicine MD track' },
    ],
    sections: [
      {
        headingEn: 'Riverside colleges, Bourns Engineering & UC Application entry',
        bodyEn:
          'Established in 1954 in Riverside, California, the University of California, Riverside (UCR) organises academic study across the Marlan and Rosemary Bourns College of Engineering (home to the Department of Computer Science and Engineering), the College of Natural and Agricultural Sciences, the College of Humanities, Arts, and Social Sciences, the School of Business, and the School of Medicine.\n\nAll incoming first-year and upper-division transfer applicants apply through the shared University of California application and designate Riverside along with an intended major. Selective STEM and business curricula check secondary-school subject completion or pre-transfer major coursework early in the evaluation.',
        sourceUrls: [
          'https://www.ucr.edu/history',
          'https://www.ucr.edu/academics',
          'https://admission.universityofcalifornia.edu/campuses-majors/riverside/first-year-admit-data.html',
          'https://admissions.ucr.edu/transfer',
        ],
      },
      {
        headingEn: 'California residency tuition, transfer preparation & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors satisfy UC college-preparatory subject patterns and file within the systemwide UC filing calendar, while California Community College and four-year transfers align lower-division prerequisites published on UCR’s transfer pages before matriculation.\n\nUCR calculates cost-of-attendance budgets separately for California residents and non-residents. U.S. citizens and eligible permanent residents pursue federal Pell Grants, Cal Grants, and institutional aid packages by submitting the FAFSA or California Dream Act workflow alongside UCR financial-aid timelines.',
        sourceUrls: [
          'https://admissions.ucr.edu/transfer',
          'https://financialaid.ucr.edu/cost',
          'https://admission.universityofcalifornia.edu/campuses-majors/riverside/first-year-admit-data.html',
        ],
      },
      {
        headingEn: 'Graduate Division degrees vs School of Medicine MD admissions',
        bodyEn:
          'Master’s and doctoral candidates in engineering, sciences, humanities, social sciences, and business apply through the UCR Graduate Division portal according to individual departmental deadlines and faculty review criteria. Candidates seeking the Doctor of Medicine (MD) follow a separate medical-school admissions process administered directly by the UCR School of Medicine rather than the Graduate Division.',
        sourceUrls: [
          'https://www.ucr.edu/academics',
          'https://somsa.ucr.edu/admissionsapplying',
        ],
      },
      {
        headingEn: 'International Highlanders: overseas transcripts, English exams & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer candidates use the UC application, reporting overseas secondary and post-secondary coursework exactly as issued by their schools rather than converting grades on their own. When English proficiency documentation is required, UCR accepts TOEFL iBT, IELTS, or the Duolingo English Test for undergraduate review, while Graduate Division applicants verify country-specific academic record and language rules with their target department.\n\nNon-resident supplemental tuition applies to international enrollees, who submit financial verification after admission to obtain Form I-20 for F-1 student visa processing. Visa and SEVIS policies change periodically — verify current F-1 rules on admissions.ucr.edu and official U.S. government portals at studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.ucr.edu/international',
          'https://financialaid.ucr.edu/cost',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency exams can international freshmen submit to UC Riverside?',
        answerEn:
          'UC Riverside lists TOEFL iBT, IELTS, and the Duolingo English Test as accepted first-year English-proficiency exam options when prior schooling does not satisfy another UC language pathway.',
        sourceUrls: [
          'https://admissions.ucr.edu/international',
        ],
      },
      {
        questionEn: 'Do UCR Doctor of Medicine applicants apply through the Graduate Division?',
        answerEn:
          'No. Master’s and PhD applicants use the UCR Graduate Division application, whereas Doctor of Medicine (MD) candidates follow the separate admissions workflow published by the UCR School of Medicine.',
        sourceUrls: [
          'https://somsa.ucr.edu/admissionsapplying',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'uc-riverside',
      'uc-irvine',
      'uc-san-diego',
      'uc-santa-cruz',
    ],
    relatedGuideSlugs: [
      'university-of-california-system-and-application-guide',
      'how-to-get-into-a-uc-campus',
      'uc-transfer-admission-guarantee-tag-explained',
    ],
    sources: [
      { label: 'UC Riverside — Campus History (1954)', url: 'https://www.ucr.edu/history' },
      { label: 'UC Riverside — Academic Colleges and Professional Schools', url: 'https://www.ucr.edu/academics' },
      { label: 'UC Admissions — Riverside First-Year Admit Data', url: 'https://admission.universityofcalifornia.edu/campuses-majors/riverside/first-year-admit-data.html' },
      { label: 'UCR Admissions — Transfer Admission & Major Preparation', url: 'https://admissions.ucr.edu/transfer' },
      { label: 'UCR Admissions — International Undergraduate Admission', url: 'https://admissions.ucr.edu/international' },
      { label: 'UCR School of Medicine — Doctor of Medicine Admissions', url: 'https://somsa.ucr.edu/admissionsapplying' },
      { label: 'UCR Financial Aid — Tuition and Cost of Attendance', url: 'https://financialaid.ucr.edu/cost' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'UC Riverside admission guide',
      'UCR Bourns College of Engineering',
      'UC Riverside international English requirements',
      'UCR School of Medicine admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'cal-state-long-beach-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Cal State Long Beach Admission Guide: Cal State Apply',
    descriptionEn:
      'Complete admissions guide to California State University, Long Beach (CSULB): Cal State Apply major selection, Hung Family Engineering, transfer steps, graduate supplements, and F-1 student rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & founding', value: 'Public CSU research university in Long Beach, California (est. 1949)' },
      { label: 'Application hub', value: 'Cal State Apply for first-year, transfer, and graduate degree entry' },
      { label: 'Academic structure', value: 'Hung Family Engineering, Business, Liberal Arts, Sciences & Health' },
      { label: 'Language verification', value: 'TOEFL iBT, IELTS, or Duolingo English Test for undergraduate entry' },
    ],
    sections: [
      {
        headingEn: 'Major-specific entry across CSULB colleges on Cal State Apply',
        bodyEn:
          'Founded in 1949 in coastal Long Beach, California State University, Long Beach (CSULB) awards bachelor’s, master’s, doctoral, and professional credentials across the Hung Family College of Engineering (including Computer Engineering & Computer Science), the College of Business, the College of Liberal Arts, the College of Natural Sciences and Mathematics, and the College of Health & Human Services.\n\nEvery prospective undergraduate selects Long Beach and declares an intended major inside Cal State Apply. Because CSULB reviews seats at the major level, applicants check whether their chosen department lists supplemental criteria or portfolio/prerequisite milestones.',
        sourceUrls: [
          'https://www.csulb.edu/about-csulb/who-we-are',
          'https://www.csulb.edu/academic-affairs/colleges-departments',
          'https://www.csulb.edu/institutional-research-analytics/common-data-set',
          'https://www.csulb.edu/admissions/first-time-first-year-student-application-process',
        ],
      },
      {
        headingEn: 'California resident vs non-resident budgets, transfers & federal aid',
        audience: 'domestic',
        bodyEn:
          'Domestic freshmen verify CSU eligibility and filing windows before submitting Cal State Apply, while community-college and university transfer applicants complete major-specific lower-division coursework and general-education benchmarks tracked on CSULB’s transfer admissions portal.\n\nPublished cost-of-attendance tables distinguish California resident systemwide tuition from out-of-state per-unit charges. Domestic students file the FAFSA or state financial-aid forms ahead of California priority dates to be considered for federal grants, state aid, and Long Beach campus scholarships.',
        sourceUrls: [
          'https://www.csulb.edu/admissions/transfer-application-process',
          'https://www.csulb.edu/financial-aid-and-scholarships/cost-of-attendance',
          'https://www.csulb.edu/admissions/first-time-first-year-student-application-process',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate & doctoral applications plus departmental supplements',
        bodyEn:
          'Postbaccalaureate, master’s, and doctoral candidates file their primary university application through Cal State Apply by the target programme’s deadline. Several CSULB academic departments require a second departmental packet — such as recommendation letters, statements of purpose, or clinical documentation — submitted alongside official university transcripts.',
        sourceUrls: [
          'https://www.csulb.edu/admissions/graduate-programs-application-process',
          'https://www.csulb.edu/academic-affairs/colleges-departments',
        ],
      },
      {
        headingEn: 'International Beach applicants: document deadlines, English tests & I-20',
        audience: 'international',
        bodyEn:
          'International freshman, transfer, and graduate applicants submit Cal State Apply and follow Long Beach’s country-specific document instructions and international submission calendar. Undergraduate candidates whose schooling requires English-language verification may submit TOEFL iBT, IELTS, or Duolingo English Test scores, while graduate candidates verify programme-level language thresholds.\n\nAdmitted students provide financial affidavits against CSULB’s international cost schedule to receive Form I-20 for consular F-1 visa interviews. Immigration rules and campus document dates change each cycle — confirm current details on csulb.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://www.csulb.edu/international/future-students/english-language-requirement',
          'https://www.csulb.edu/international/future-students/application-document-deadlines',
          'https://www.csulb.edu/financial-aid-and-scholarships/cost-of-attendance',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do transfer students apply to California State University, Long Beach?',
        answerEn:
          'Transfer candidates submit Cal State Apply selecting Long Beach and their target major, then meet CSULB’s published transfer coursework, GPA, and document deadlines.',
        sourceUrls: [
          'https://www.csulb.edu/admissions/transfer-application-process',
        ],
      },
      {
        questionEn: 'What English exams satisfy CSULB’s undergraduate language requirement?',
        answerEn:
          'CSULB’s undergraduate English-proficiency options include TOEFL iBT, IELTS, and the Duolingo English Test; check csulb.edu for score-reporting codes and graduate-level rules.',
        sourceUrls: [
          'https://www.csulb.edu/international/future-students/english-language-requirement',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'cal-state-long-beach',
      'san-diego-state-university',
      'cal-poly-san-luis-obispo',
      'cal-state-los-angeles',
    ],
    relatedGuideSlugs: [
      'california-state-university-system-and-cal-state-apply',
      'san-diego-state-university-admission-guide',
      'how-to-get-into-cal-poly-slo',
    ],
    sources: [
      { label: 'CSULB — Who We Are & Institutional History (1949)', url: 'https://www.csulb.edu/about-csulb/who-we-are' },
      { label: 'CSULB — Academic Colleges and Departments', url: 'https://www.csulb.edu/academic-affairs/colleges-departments' },
      { label: 'CSULB Admissions — Transfer Application Process', url: 'https://www.csulb.edu/admissions/transfer-application-process' },
      { label: 'CSULB International — English Language Requirement', url: 'https://www.csulb.edu/international/future-students/english-language-requirement' },
      { label: 'CSULB International — Application & Document Deadlines', url: 'https://www.csulb.edu/international/future-students/application-document-deadlines' },
      { label: 'CSULB Financial Aid — Cost of Attendance', url: 'https://www.csulb.edu/financial-aid-and-scholarships/cost-of-attendance' },
      { label: 'CSULB Institutional Research — Common Data Set', url: 'https://www.csulb.edu/institutional-research-analytics/common-data-set' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'CSULB Admissions — First-Time, First-Year Application Process', url: 'https://www.csulb.edu/admissions/first-time-first-year-student-application-process' },
      { label: 'CSULB Admissions — Graduate Programs Application Process', url: 'https://www.csulb.edu/admissions/graduate-programs-application-process' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Cal State Long Beach admission guide',
      'CSULB Cal State Apply',
      'Hung Family College of Engineering admissions',
      'CSULB international English requirement',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa'],
  },
  {
    slug: 'city-college-of-new-york-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'City College of New York Admission Guide: CUNY & Grove',
    descriptionEn:
      'Official guide to The City College of New York (CCNY) in Manhattan: CUNY undergraduate filing, Grove Engineering and Spitzer Architecture, CUNY Graduate Center PhDs, and F-1 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Upper Manhattan campus', value: 'Public CUNY research institution in New York City (est. 1847)' },
      { label: 'Undergraduate route', value: 'Centralised CUNY freshman or transfer application naming CCNY' },
      { label: 'Named schools', value: 'Grove Engineering, Spitzer Architecture, Science & Education' },
      { label: 'Doctoral split', value: 'Campus master’s/doctoral routes plus CUNY Graduate Center PhDs' },
    ],
    sections: [
      {
        headingEn: 'Hamilton Heights CUNY research campus, Grove Engineering & Spitzer',
        bodyEn:
          'Established in 1847 in New York City, The City College of New York (CCNY) is a public doctoral research university within the City University of New York system. Key academic divisions include The Grove School of Engineering (housing the Department of Computer Science), The Bernard and Anne Spitzer School of Architecture, the Division of Science, and the School of Education.\n\nProspective bachelor’s students begin with a CUNY freshman or transfer application and designate City College. Applicants targeting engineering or architecture should check divisional math, science, or creative portfolio expectations in addition to general CUNY admission.',
        sourceUrls: [
          'https://www.ccny.cuny.edu/about',
          'https://www.ccny.cuny.edu/news/american-council-education-carnegie-foundation-designate-ccny-top-us-research-institute',
        ],
      },
      {
        headingEn: 'New York City & State tuition residency, CUNY transfers & aid',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors and CUNY/SUNY or out-of-state college transfers submit transcripts through CUNY’s central processing hub so general admission and divisional placement can proceed together.\n\nNew York State and New York City residency rules determine in-state CUNY tuition eligibility. Domestic undergraduates combine the federal FAFSA with New York’s Tuition Assistance Program (TAP) and Excelsior-linked state aid processes where eligible.',
        sourceUrls: [
          'https://www.ccny.cuny.edu/about',
          'https://www.ccny.cuny.edu/admissions/international-students',
        ],
      },
      {
        headingEn: 'CCNY master’s degrees vs CUNY Graduate Center doctoral tracks',
        bodyEn:
          'Postgraduate admissions depend on which CUNY entity confers the degree. Master’s programmes and select campus-administered doctoral tracks accept applications directly through City College’s graduate portals and departmental deadlines. By contrast, applicants for the Computer Science PhD and jointly administered science PhDs apply through the CUNY Graduate Center.',
        sourceUrls: [
          'https://www.ccny.cuny.edu/admissions/graduate-programs-and-deadlines',
          'https://www.ccny.cuny.edu/admissions/ccny-graduate-degrees-0',
        ],
      },
      {
        headingEn: 'Temporary-visa applicants: TOEFL or IELTS, translations & SEVIS',
        audience: 'international',
        bodyEn:
          'International freshman, transfer, and City College graduate candidates submit secondary or university academic records from outside the United States accompanied by certified English translations where documents are issued in another language. Undergraduate applicants on temporary visas whose first language is not English provide TOEFL or IELTS scores according to CCNY’s international checklist.\n\nAdmitted F-1 students coordinate financial documentation with CCNY’s international student office to receive Form I-20. Federal visa policies and CUNY filing dates evolve — verify current rules on ccny.cuny.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.ccny.cuny.edu/admissions/international-students',
          'https://www.ccny.cuny.edu/admissions/ccny-graduate-degrees-0',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do Computer Science PhD candidates apply for study connected with CCNY?',
        answerEn:
          'While City College administers its own master’s and select graduate degrees directly, candidates for the Computer Science PhD and jointly administered science PhDs follow the CUNY Graduate Center application route.',
        sourceUrls: [
          'https://www.ccny.cuny.edu/admissions/ccny-graduate-degrees-0',
        ],
      },
      {
        questionEn: 'Which English language exams are listed for CCNY temporary-visa undergraduates?',
        answerEn:
          'CCNY requires TOEFL or IELTS scores from undergraduate applicants on temporary visas whose native language is not English, alongside translated secondary records.',
        sourceUrls: [
          'https://www.ccny.cuny.edu/admissions/international-students',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'city-college-of-new-york',
      'stony-brook-university',
      'new-york-university',
      'university-at-buffalo',
    ],
    relatedGuideSlugs: [
      'cuny-system-and-application-explained',
      'suny-system-and-application-explained',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'CCNY — About The City College of New York (1847)', url: 'https://www.ccny.cuny.edu/about' },
      { label: 'CCNY — Doctoral Research University Classification', url: 'https://www.ccny.cuny.edu/news/american-council-education-carnegie-foundation-designate-ccny-top-us-research-institute' },
      { label: 'CCNY Admissions — International Students', url: 'https://www.ccny.cuny.edu/admissions/international-students' },
      { label: 'CCNY Admissions — Graduate Programs and Deadlines', url: 'https://www.ccny.cuny.edu/admissions/graduate-programs-and-deadlines' },
      { label: 'CCNY Admissions — Graduate Degrees & CUNY Graduate Center Routes', url: 'https://www.ccny.cuny.edu/admissions/ccny-graduate-degrees-0' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'City College of New York admission guide',
      'CCNY Grove School of Engineering admissions',
      'CUNY freshman application CCNY',
      'CCNY international TOEFL IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'university-of-alaska-fairbanks-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Alaska Fairbanks Admission Guide (UAF)',
    descriptionEn:
      'Admissions guide to the University of Alaska Fairbanks on the Troth Yeddha’ campus in College, Alaska: bachelor’s academic record rules, Computer Science, graduate research, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Interior Alaska campus', value: 'Troth Yeddha’ campus in College (Fairbanks area), Alaska, est. 1917' },
      { label: 'Degree spectrum', value: 'Bachelor’s, master’s, and doctoral programmes including Computer Science' },
      { label: 'Undergraduate filing', value: 'UAF bachelor’s admission route with official school transcripts' },
      { label: 'International English option', value: 'IELTS accepted under UAF catalogue proficiency guidelines' },
    ],
    sections: [
      {
        headingEn: 'Troth Yeddha’ campus in College, Alaska & bachelor’s entry',
        bodyEn:
          'Established in 1917, the University of Alaska Fairbanks (UAF) operates its main Troth Yeddha’ research campus in College, Alaska — carrying a Fairbanks mailing address — and awards bachelor’s, master’s, and doctoral degrees across northern sciences, humanities, and technical disciplines including Computer Science.\n\nUndergraduate applicants select the bachelor’s admission route through UAF’s admissions catalogue instructions and arrange for secondary schools and any previously attended post-secondary institutions to send official transcripts directly to Fairbanks.',
        sourceUrls: [
          'https://www.uaf.edu/uaf/about/mission/background.php',
          'https://www.uaf.edu/uaf/about/campuses/fairbanks.php',
          'https://catalog.uaf.edu/getting-started/admission/',
        ],
      },
      {
        headingEn: 'Alaska resident tuition, WUE regional context & domestic aid',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year and transfer students follow the UAF academic catalogue’s transcript checklist for their prior educational background, ensuring final high-school graduation records or college credit evaluations arrive before class registration.\n\nIn-state Alaska residency rules and applicable regional exchange provisions govern undergraduate tuition tiers. U.S. citizens and eligible non-citizens file the FAFSA to access federal student aid alongside Alaska state grants and UAF institutional awards.',
        sourceUrls: [
          'https://catalog.uaf.edu/getting-started/admission/',
        ],
      },
      {
        headingEn: 'Master’s and PhD admissions through UAF Graduate School',
        bodyEn:
          'Candidates pursuing research master’s or PhD degrees apply through UAF’s graduate admissions portal, matching departmental deadlines, faculty advisor availability, and discipline-specific supporting materials such as academic references, CV, and research statements.',
        sourceUrls: [
          'https://www.uaf.edu/admissions/grad.php',
        ],
      },
      {
        headingEn: 'International Nanooks: certified records, IELTS & Arctic F-1 planning',
        audience: 'international',
        bodyEn:
          'Applicants educated outside the United States consult the UAF catalogue’s international section to submit certified academic transcripts, official English translations, and proof of English proficiency such as IELTS where English was not the language of prior schooling.\n\nAdmitted degree-seeking students provide financial support evidence covering tuition and northern living costs so UAF can issue Form I-20 for F-1 student visa applications. Federal visa and SEVIS rules change frequently — confirm current requirements on uaf.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://catalog.uaf.edu/getting-started/admission/',
          'https://www.uaf.edu/admissions/grad.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is the main University of Alaska Fairbanks campus situated?',
        answerEn:
          'UAF’s main Troth Yeddha’ campus lies in the Census-designated locality of College, Alaska, immediately adjacent to Fairbanks and served by a Fairbanks postal address.',
        sourceUrls: [
          'https://www.uaf.edu/uaf/about/campuses/fairbanks.php',
        ],
      },
      {
        questionEn: 'Does UAF accept IELTS for international undergraduate admission?',
        answerEn:
          'Yes. UAF’s admissions catalogue lists IELTS as an undergraduate English-proficiency option alongside certified transcripts and English translations.',
        sourceUrls: [
          'https://catalog.uaf.edu/getting-started/admission/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-alaska-fairbanks',
      'university-of-alaska-anchorage',
      'university-of-alaska-southeast',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'in-state-vs-out-of-state-admission-and-tuition',
      'i-20-and-sevis-explained',
    ],
    sources: [
      { label: 'UAF — Institutional History and Background (1917)', url: 'https://www.uaf.edu/uaf/about/mission/background.php' },
      { label: 'UAF — Troth Yeddha’ Campus in Fairbanks', url: 'https://www.uaf.edu/uaf/about/campuses/fairbanks.php' },
      { label: 'UAF Academic Catalog — Undergraduate & International Admission', url: 'https://catalog.uaf.edu/getting-started/admission/' },
      { label: 'UAF Admissions — Graduate Admission & Application', url: 'https://www.uaf.edu/admissions/grad.php' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Alaska Fairbanks admission guide',
      'UAF Troth Yeddha admissions',
      'UAF international IELTS requirements',
      'UAF graduate admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-iowa-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Iowa Admission Guide: Iowa City Entry',
    descriptionEn:
      'Practical admission guide to the University of Iowa in Iowa City: college-by-college first-year coursework, Computer Science, Graduate College deadlines, IELTS options, and F-1 study.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Iowa River setting', value: 'Public research university in Iowa City, IA (est. 1847)' },
      { label: 'Entry architecture', value: 'First-year unit requirements vary by intended Iowa college' },
      { label: 'Computing home', value: 'Department of Computer Science plus doctoral & professional tracks' },
      { label: 'Proficiency exam', value: 'IELTS listed on Iowa’s undergraduate international pathway' },
    ],
    sections: [
      {
        headingEn: 'Choosing your Iowa City college & Computer Science preparation',
        bodyEn:
          'Founded in 1847 along the Iowa River in Iowa City, the University of Iowa spans undergraduate, master’s, PhD, and professional study, including technical education within the Department of Computer Science.\n\nInstead of applying to an undifferentiated freshman pool, prospective undergraduates start by reviewing the exact Iowa college that houses their target major. Secondary-school subject counts in algebra/geometry, lab sciences, world languages, and English composition shift depending on which college at Iowa you select.',
        sourceUrls: [
          'https://uiowa.edu/about-iowa',
          'https://admissions.uiowa.edu/apply/international-application-process',
          'https://admissions.uiowa.edu/academics/first-year-admission',
        ],
      },
      {
        headingEn: 'Regent Admission Index context, Iowa tuition & federal aid',
        audience: 'domestic',
        bodyEn:
          'High-school seniors across Iowa and out-of-state U.S. jurisdictions verify coursework completion and grade averages for their chosen Iowa college before submitting school transcripts.\n\nBoard of Regents domicile standards separate resident Iowa tuition from non-resident rates. Families seeking federal Pell support, work-study placements, or institutional Hawkeye aid file the FAFSA ahead of priority dates.',
        sourceUrls: [
          'https://admissions.uiowa.edu/academics/first-year-admission',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Doctoral & master’s selection at the UI Graduate College',
        bodyEn:
          'Postgraduate study at Iowa City runs through `grad.uiowa.edu`, where departmental admissions committees assess university mark sheets, statements of research motivation, academic referee letters, and discipline-specific writing samples or test scores.',
        sourceUrls: [
          'https://grad.uiowa.edu/prospective-students/admissions',
        ],
      },
      {
        headingEn: 'Hawkeye overseas checklist: term forms, IELTS & SEVIS I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. undergraduate entrants pick the term-specific international form on `admissions.uiowa.edu` and arrange official secondary records alongside English-language scores such as IELTS where schooling was outside approved English-medium systems.\n\nFinancial backing covering non-resident study and Iowa City living costs is reviewed prior to Form I-20 issuance for F-1 visa interviews. Federal student-visa rules shift — double-check current policies on admissions.uiowa.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.uiowa.edu/apply/international-application-process',
          'https://grad.uiowa.edu/prospective-students/admissions',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all University of Iowa undergraduate colleges share identical freshman prerequisites?',
        answerEn:
          'Applicants begin by checking the specific Iowa college they wish to enter, because high-school coursework expectations and admission steps vary by college.',
        sourceUrls: [
          'https://admissions.uiowa.edu/academics/first-year-admission',
        ],
      },
      {
        questionEn: 'Can international undergraduates use IELTS to demonstrate English proficiency at Iowa?',
        answerEn:
          'Yes. The University of Iowa lists IELTS among its international undergraduate English-proficiency options; check admissions.uiowa.edu for score submission and waiver rules.',
        sourceUrls: [
          'https://admissions.uiowa.edu/apply/international-application-process',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-iowa',
      'iowa-state-university',
      'grinnell-college',
      'university-of-minnesota-twin-cities',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-university-of-minnesota',
      'how-to-get-into-university-of-wisconsin-madison',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'University of Iowa — About Iowa & Institutional History (1847)', url: 'https://uiowa.edu/about-iowa' },
      { label: 'University of Iowa Admissions — International Application Process', url: 'https://admissions.uiowa.edu/apply/international-application-process' },
      { label: 'University of Iowa Graduate College — Prospective Student Admissions', url: 'https://grad.uiowa.edu/prospective-students/admissions' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'First-Year Admission Requirements & RAI — University of Iowa', url: 'https://admissions.uiowa.edu/academics/first-year-admission' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Iowa admission guide',
      'UIowa international application process',
      'University of Iowa Graduate College admissions',
      'Iowa City university admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-kansas-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Kansas Admission Guide: KU App & Schools',
    descriptionEn:
      'Admission guide to the University of Kansas (KU) in Lawrence: KU portal vs Common App, school-level SAT/ACT checks, Electrical Engineering & Computer Science, and gradapply.ku.edu.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Mount Oread setting', value: 'Public research campus in Lawrence, Kansas (est. 1865)' },
      { label: 'Two freshman doors', value: 'Institutional KU application or Common App' },
      { label: 'School-level exams', value: 'Verify SAT / ACT rules for the KU school housing your major' },
      { label: 'Computing & EECS', value: 'Department of Electrical Engineering and Computer Science' },
    ],
    sections: [
      {
        headingEn: 'Lawrence campus since 1865, EECS & two-tier school entry',
        bodyEn:
          'Founded in 1865 atop Mount Oread in Lawrence, the University of Kansas (KU) grants bachelor’s, master’s, PhD, and professional credentials, including engineering and computing degrees inside the Department of Electrical Engineering and Computer Science.\n\nFirst-year candidates choose between the KU online form and Common App. Importantly, general admission to KU and direct placement into a specialized KU academic school operate on two tiers: engineering, business, architecture, or health-related schools can require stronger high-school calculus/GPA preparation or specific SAT/ACT scores than general liberal-arts entry.',
        sourceUrls: [
          'https://aire.ku.edu/sites/air/files/files/CDS/KUCDS_2024_2025.pdf',
          'https://admissions.ku.edu/apply',
        ],
      },
      {
        headingEn: 'Kansas assured GPA brackets, Jayhawk scholarships & FAFSA',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors compare their cumulative GPA against KU’s assured admission criteria and inspect whether sending optional or school-required SAT/ACT scores unlocks direct school entry or higher merit tiers.\n\nKansas residency statutes govern resident tuition rates, and families submit the FAFSA to pair federal student aid with Kansas state grants and Lawrence campus scholarships.',
        sourceUrls: [
          'https://admissions.ku.edu/apply',
        ],
      },
      {
        headingEn: 'Postgraduate & certificate filing on gradapply.ku.edu',
        bodyEn:
          'Research master’s, professional master’s, and doctoral applicants build their file inside `gradapply.ku.edu`, uploading prior university transcripts, statements of academic purpose, and referee contacts ahead of departmental funding cutoffs.',
        sourceUrls: [
          'https://gradapply.ku.edu/apply',
        ],
      },
      {
        headingEn: 'Global Jayhawks: English review, foreign transcripts & I-20',
        audience: 'international',
        bodyEn:
          'Applicants educated outside the United States supply official secondary or post-secondary mark sheets and complete KU’s English-proficiency review process (checking placement vs full proficiency exemptions).\n\nOnce admitted and financially documented, International Support Services issues SEVIS Form I-20 for consular F-1 visa interviews. U.S. immigration policies change over time — reconfirm details on admissions.ku.edu and studyinthestates.dhs.gov prior to applying.',
        sourceUrls: [
          'https://admissions.ku.edu/apply',
          'https://gradapply.ku.edu/apply',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can first-year students apply to the University of Kansas using Common App?',
        answerEn:
          'Yes. KU accepts either its own KU online application or the Common Application for first-year undergraduate admission, alongside school-specific entry checks.',
        sourceUrls: [
          'https://admissions.ku.edu/apply',
        ],
      },
      {
        questionEn: 'Are SAT or ACT scores required for every KU undergraduate school?',
        answerEn:
          'Testing expectations vary between general KU admission and direct entry into individual KU schools, so applicants should verify the current SAT/ACT policy for their intended degree.',
        sourceUrls: [
          'https://admissions.ku.edu/apply',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-kansas',
      'kansas-state-university',
      'wichita-state-university',
      'university-of-missouri',
    ],
    relatedGuideSlugs: [
      'direct-admit-and-selective-major-admission-explained',
      'is-test-optional-still-a-thing',
      'in-state-vs-out-of-state-admission-and-tuition',
    ],
    sources: [
      { label: 'University of Kansas — Common Data Set 2024–2025 (1865 Founding)', url: 'https://aire.ku.edu/sites/air/files/files/CDS/KUCDS_2024_2025.pdf' },
      { label: 'KU Admissions — First-Year Application & Requirements', url: 'https://admissions.ku.edu/apply' },
      { label: 'KU Graduate Admissions — Apply to Graduate Studies', url: 'https://gradapply.ku.edu/apply' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Kansas admission guide',
      'KU Lawrence freshman admissions',
      'KU SAT ACT school policy',
      'KU graduate admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'sat-act-testing'],
  },
  {
    slug: 'university-of-maine-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Maine Admission Guide: Orono & Computing',
    descriptionEn:
      'Admissions overview for the University of Maine (UMaine) in Orono: autumn/spring freshman filing, School of Computing & Information Science, Graduate School checklist, and IELTS waivers.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Stillwater River island', value: 'Land- & sea-grant university in Orono, Maine (est. 1865)' },
      { label: 'Computing school', value: 'School of Computing & Information Science (SCIS)' },
      { label: 'Postgraduate depth', value: 'Master’s and PhD tracks via UMaine Graduate School checklist' },
      { label: 'Language waiver check', value: 'Inspect English-test exemptions first; IELTS accepted' },
    ],
    sections: [
      {
        headingEn: 'Orono island campus & School of Computing & Information Science',
        bodyEn:
          'Situated between branches of the Stillwater River in Orono since 1865, the University of Maine (UMaine) combines forestry, marine/climate research, engineering, liberal arts, and its School of Computing & Information Science across bachelor’s, master’s, and doctoral levels.\n\nUndergraduate entrants pick their planned autumn or spring start term on UMaine’s admissions portal and arrange for secondary schools to transmit official transcripts showing college-prep math, lab science, and English preparation.',
        sourceUrls: [
          'https://umaine.edu/about/facts-and-figures/',
          'https://umaine.edu/admissions/apply/international-undergraduate-admissions/',
          'https://umaine.edu/admissions/apply/',
        ],
      },
      {
        headingEn: 'Maine tuition categories, priority merit dates & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors and college transfers submit transcripts ahead of Orono’s December 1 priority financial-aid and merit window so admissions officers can evaluate both degree entry and merit tuition reductions.\n\nMaine residency rules set in-state versus out-of-state tuition charges, while domestic households file the FAFSA alongside UMaine Student Financial Services steps to access federal, state, and campus financial aid.',
        sourceUrls: [
          'https://umaine.edu/admissions/apply/',
          'https://umaine.edu/sfs/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Assembling a complete UMaine Graduate School packet',
        bodyEn:
          'M.S., M.A., and PhD applicants work down the UMaine Graduate School checklist (`umaine.edu/graduate/apply/application-checklist/`), coordinating university transcripts, three referee letters, research essays, and optional/required departmental exam scores before assistantship review.',
        sourceUrls: [
          'https://umaine.edu/graduate/apply/application-checklist/',
        ],
      },
      {
        headingEn: 'Black Bear overseas checklist: language waivers, IELTS & SEVIS',
        audience: 'international',
        bodyEn:
          'Before paying to sit a language exam, non-U.S. undergraduate applicants check `umaine.edu` to see whether prior English-medium instruction or citizenship qualifies for an English-test waiver; candidates needing test evidence may submit IELTS alongside secondary credentials.\n\nFinancial bank documentation is verified by UMaine’s Office of International Programs prior to issuing Form I-20 for F-1 visa interviews. Consular rules change — check current guidance on umaine.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://umaine.edu/admissions/apply/international-undergraduate-admissions/',
          'https://umaine.edu/graduate/apply/application-checklist/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should international applicants check UMaine language waivers before booking IELTS?',
        answerEn:
          'Yes. UMaine advises international undergraduate applicants to check its published English-test exemption rules first; applicants who require a score may submit IELTS.',
        sourceUrls: [
          'https://umaine.edu/admissions/apply/international-undergraduate-admissions/',
        ],
      },
      {
        questionEn: 'What graduate degree levels are offered at the University of Maine in Orono?',
        answerEn:
          'UMaine offers master’s and doctoral degrees across its Orono graduate departments through the UMaine Graduate School application checklist.',
        sourceUrls: [
          'https://umaine.edu/about/facts-and-figures/',
          'https://umaine.edu/graduate/apply/application-checklist/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-maine',
      'university-of-southern-maine',
      'bowdoin-college',
      'university-of-new-hampshire',
    ],
    relatedGuideSlugs: [
      'merit-scholarships-vs-need-based-aid',
      'english-test-requirements-for-us-universities',
      'assistantships-ta-ra-funding-explained',
    ],
    sources: [
      { label: 'University of Maine — Facts and Figures (1865)', url: 'https://umaine.edu/about/facts-and-figures/' },
      { label: 'UMaine Admissions — International Undergraduate Admissions', url: 'https://umaine.edu/admissions/apply/international-undergraduate-admissions/' },
      { label: 'UMaine Graduate School — Application Checklist', url: 'https://umaine.edu/graduate/apply/application-checklist/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Apply to UMaine — Undergraduate Admissions', url: 'https://umaine.edu/admissions/apply/' },
      { label: 'Student Financial Services — University of Maine', url: 'https://umaine.edu/sfs/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Maine admission guide',
      'UMaine Orono undergraduate admissions',
      'UMaine School of Computing and Information Science',
      'UMaine international IELTS exemption',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-mississippi-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Mississippi (Ole Miss) Admission Guide',
    descriptionEn:
      'Guide to University of Mississippi (Ole Miss) admissions in University/Oxford, MS: core curriculum & testing checks, Computer & Information Science, Graduate School, and IELTS/F-1 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Lafayette County site', value: 'Campus in University, MS bordering Oxford (chartered 1844)' },
      { label: 'Technical department', value: 'Department of Computer & Information Science' },
      { label: 'Degree ladder', value: 'Bachelor’s, master’s, doctoral, and professional tracks' },
      { label: 'Overseas fluency', value: 'IELTS accepted on Ole Miss undergraduate international routes' },
    ],
    sections: [
      {
        headingEn: '1844 Oxford-area Grove campus & Computer & Information Science',
        bodyEn:
          'Chartered by the Mississippi Legislature in 1844, the University of Mississippi (widely known as Ole Miss) occupies its dedicated municipality of University, Mississippi right beside Oxford, educating students from bachelor’s through PhD and professional levels — including the Department of Computer & Information Science.\n\nBefore starting the freshman form on `olemiss.edu`, prospective undergraduates verify two items: completion of Mississippi’s college-preparatory high-school core subjects and whether standardized test scores apply to their GPA bracket or non-resident scholarship tier.',
        sourceUrls: [
          'https://olemiss.edu/admissions/why-the-university-of-mississippi/index.php',
          'https://olemiss.edu/admissions/undergraduate-admissions/',
        ],
      },
      {
        headingEn: 'Mississippi resident vs out-of-state evaluation & federal aid',
        audience: 'domestic',
        bodyEn:
          'In-state Mississippi seniors and out-of-state U.S. applicants send official high-school mark sheets directly from their counseling office, while two-year college transfers confirm transferable credit minimums.\n\nMississippi statutory residency separates resident tuition from non-resident charges, and families complete the FAFSA to combine Pell Grants and Mississippi state aid with Ole Miss academic scholarships.',
        sourceUrls: [
          'https://olemiss.edu/admissions/undergraduate-admissions/',
        ],
      },
      {
        headingEn: 'Research master’s & doctoral selection via gradschool.olemiss.edu',
        bodyEn:
          'Postgraduate candidates apply online through the Ole Miss Graduate School (`gradschool.olemiss.edu`), supplying accredited bachelor’s transcripts, statements of research interest, referee evaluations, and any department-mandated exam scores.',
        sourceUrls: [
          'https://gradschool.olemiss.edu/academics-and-admissions/admissions/',
        ],
      },
      {
        headingEn: 'Overseas Rebel entrants: grading scales, IELTS & Form I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. undergraduate applicants follow `olemiss.edu`’s international steps to submit secondary-school graduation certificates, grading-scale keys, and English-language evidence such as IELTS.\n\nOnce offered a seat, incoming F-1 students document liquid financial sponsorship so International Student and Scholar Services can issue SEVIS Form I-20. Visa rules shift over time — confirm current guidance on olemiss.edu and studyinthestates.dhs.gov prior to acting.',
        sourceUrls: [
          'https://olemiss.edu/admissions/undergraduate-admissions/application-process/international-students/',
          'https://gradschool.olemiss.edu/academics-and-admissions/admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What should first-year applicants check before submitting an Ole Miss undergraduate application?',
        answerEn:
          'Applicants should confirm Ole Miss’s high-school college-preparatory coursework units and current standardized test instructions for admission and merit scholarships on olemiss.edu.',
        sourceUrls: [
          'https://olemiss.edu/admissions/undergraduate-admissions/',
        ],
      },
      {
        questionEn: 'Does the University of Mississippi accept IELTS from international undergraduates?',
        answerEn:
          'Yes. IELTS is an approved English-proficiency option on the University of Mississippi’s international undergraduate admissions track.',
        sourceUrls: [
          'https://olemiss.edu/admissions/undergraduate-admissions/application-process/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-mississippi',
      'mississippi-state-university',
      'jackson-state-university',
      'university-of-alabama',
    ],
    relatedGuideSlugs: [
      'in-state-vs-out-of-state-admission-and-tuition',
      'departmental-and-merit-scholarships-from-colleges',
      'f1-visa-interview-preparation',
    ],
    sources: [
      { label: 'University of Mississippi — About Ole Miss & Oxford Campus (1844)', url: 'https://olemiss.edu/admissions/why-the-university-of-mississippi/index.php' },
      { label: 'Ole Miss — Undergraduate Admissions', url: 'https://olemiss.edu/admissions/undergraduate-admissions/' },
      { label: 'Ole Miss — International Undergraduate Application Process', url: 'https://olemiss.edu/admissions/undergraduate-admissions/application-process/international-students/' },
      { label: 'Ole Miss Graduate School — Admissions', url: 'https://gradschool.olemiss.edu/academics-and-admissions/admissions/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Mississippi admission guide',
      'Ole Miss Oxford undergraduate admissions',
      'Ole Miss international students IELTS',
      'Ole Miss Graduate School apply',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-nebraska-lincoln-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Nebraska–Lincoln Admission Guide (UNL)',
    descriptionEn:
      'Official guide to University of Nebraska–Lincoln (UNL): high-school core unit counts, Husker portal vs Common App, test-optional SAT/ACT, School of Computing, and F-1 study.',
    readMinutes: 6,
    keyFacts: [
      { label: 'State-capital campus', value: 'Land-grant research university in Lincoln, NE (chartered 1869)' },
      { label: 'Application choice', value: 'Institutional Nebraska form or Common App' },
      { label: 'Testing stance', value: 'SAT and ACT optional for freshman entry; core units required' },
      { label: 'Software & CS home', value: 'School of Computing plus master’s, PhD & professional study' },
    ],
    sections: [
      {
        headingEn: '1869 Lincoln land-grant campus, School of Computing & core units',
        bodyEn:
          'Chartered in 1869 in Nebraska’s capital city of Lincoln, the University of Nebraska–Lincoln (UNL) spans undergraduate, master’s, doctoral, and professional tracks, housing computer science, software engineering, and data disciplines inside its School of Computing.\n\nFreshman applicants use either UNL’s institutional form or Common App. Rather than mandating SAT or ACT scores, UNL’s primary undergraduate screen checks completion of prescribed secondary core units across English, algebra/advanced math, lab sciences, social studies, and world language.',
        sourceUrls: [
          'https://www.unl.edu/about/',
          'https://admissions.unl.edu/apply/admission-requirements/first-year/',
        ],
      },
      {
        headingEn: 'Performance requirements, Cornhusker residency & FAFSA',
        audience: 'domestic',
        bodyEn:
          'U.S. seniors check UNL’s assured performance benchmark (class rank, cumulative GPA, or optional ACT/SAT score) and verify whether submitting scores helps with competitive college scholarships or honours cohorts.\n\nNebraska residency statutes set resident tuition rates, while families file the FAFSA for federal grants, state Opportunity aid, and Husker tuition awards.',
        sourceUrls: [
          'https://admissions.unl.edu/apply/admission-requirements/first-year/',
        ],
      },
      {
        headingEn: 'Graduate Studies in Lincoln: thesis, doctoral & assistantship files',
        bodyEn:
          'Graduate applicants apply via `graduate.unl.edu`, uploading college transcripts, résumés, statements of research goals, and referee names ahead of individual departmental deadlines.',
        sourceUrls: [
          'https://graduate.unl.edu/graduate-admissions-and-application/',
        ],
      },
      {
        headingEn: 'Global Huskers: equivalent core subjects, English proof & I-20',
        audience: 'international',
        bodyEn:
          'Applicants educated outside U.S. high schools document equivalent secondary core subjects, certified translations, and approved English-language scores according to UNL’s international checklist.\n\nAfter admission and bank-statement verification, UNL’s International Student and Scholar Office issues SEVIS Form I-20 for F-1 visa interviews. Federal SEVIS regulations change — reconfirm details on unl.edu and studyinthestates.dhs.gov prior to acting.',
        sourceUrls: [
          'https://admissions.unl.edu/apply/admission-requirements/first-year/',
          'https://graduate.unl.edu/graduate-admissions-and-application/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores mandatory for first-year admission to UNL?',
        answerEn:
          'No. SAT and ACT scores are optional for first-year undergraduate admission at the University of Nebraska–Lincoln, which evaluates required high-school core coursework and academic performance.',
        sourceUrls: [
          'https://admissions.unl.edu/apply/admission-requirements/first-year/',
        ],
      },
      {
        questionEn: 'Which application platforms can incoming UNL freshmen use?',
        answerEn:
          'First-year applicants may submit either the University of Nebraska–Lincoln’s own online application or the Common Application.',
        sourceUrls: [
          'https://admissions.unl.edu/apply/admission-requirements/first-year/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-nebraska-lincoln',
      'university-of-nebraska-at-omaha',
      'creighton-university',
      'iowa-state-university',
    ],
    relatedGuideSlugs: [
      'is-test-optional-still-a-thing',
      'course-rigor-and-school-context-in-admissions',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'University of Nebraska–Lincoln — About UNL (1869)', url: 'https://www.unl.edu/about/' },
      { label: 'UNL Admissions — First-Year Admission Requirements', url: 'https://admissions.unl.edu/apply/admission-requirements/first-year/' },
      { label: 'UNL Graduate Studies — Graduate Admissions and Application', url: 'https://graduate.unl.edu/graduate-admissions-and-application/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Nebraska Lincoln admission guide',
      'UNL first-year core coursework',
      'UNL test optional SAT ACT',
      'UNL School of Computing admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'sat-act-testing'],
  },
  {
    slug: 'university-of-nevada-reno-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Nevada, Reno Admission Guide (UNR)',
    descriptionEn:
      'Admission guide to the University of Nevada, Reno (UNR) near the Sierra Nevada: term filing dates, Computer Science & Engineering, Graduate School steps, and IELTS Academic/F-1 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Sierra foothill campus', value: 'Founded in 1874; relocated to Reno, Nevada as land-grant hub' },
      { label: 'Engineering & CS', value: 'Department of Computer Science and Engineering (CSE)' },
      { label: 'Postgraduate portal', value: 'UNR Graduate School online workflow by programme cutoff' },
      { label: 'Language credential', value: 'IELTS Academic accepted for overseas undergraduate entry' },
    ],
    sections: [
      {
        headingEn: '1874 Silver State origins, Reno campus & CSE computing',
        bodyEn:
          'Tracing its founding to 1874 before moving to its overlook north of downtown Reno at the eastern edge of the Sierra Nevada, the University of Nevada, Reno (UNR) delivers bachelor’s, master’s, PhD, and medical/professional programmes — including hardware, software, and robotics tracks in the Department of Computer Science and Engineering.\n\nProspective undergraduates track term-specific application and transcript cutoffs on `unr.edu`, verifying weighted core GPA benchmarks across secondary English, math, social studies, and natural sciences.',
        sourceUrls: [
          'https://www.unr.edu/about/history',
          'https://www.unr.edu/admissions/international/undergraduate',
          'https://www.unr.edu/admissions/freshman',
        ],
      },
      {
        headingEn: 'Silver State tuition residency, WUE discounts & federal aid',
        audience: 'domestic',
        bodyEn:
          'High-school seniors in Nevada and surrounding Western states send official transcripts early so UNR can assess core-GPA admission, Western Undergraduate Exchange (WUE) eligibility, and institutional scholarship tiers.\n\nNevada System of Higher Education domicile rules govern resident tuition, paired with federal and campus financial aid through the FAFSA.',
        sourceUrls: [
          'https://www.unr.edu/admissions/freshman',
          'https://www.unr.edu/financial-aid',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Submitting a master’s or PhD file to UNR Graduate School',
        bodyEn:
          'Researchers applying for master’s or doctoral degrees use `unr.edu/grad/admissions/how-to-apply`, checking faculty lab openings, prior degree accreditation, GPA minimums, and departmental reference counts.',
        sourceUrls: [
          'https://www.unr.edu/grad/admissions/how-to-apply',
        ],
      },
      {
        headingEn: 'Wolf Pack overseas entrants: IELTS Academic & OISS Form I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. undergraduate candidates work from Reno’s international checklist (`unr.edu/admissions/international/undergraduate`), supplying secondary mark sheets, certified English translations, and IELTS Academic (or another approved language score).\n\nFinancial bank statements are cleared with UNR’s Office of International Students and Scholars before SEVIS Form I-20 is issued for F-1 visa interviews. Consular rules evolve — check current details on unr.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.unr.edu/admissions/international/undergraduate',
          'https://www.unr.edu/grad/admissions/how-to-apply',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Nevada, Reno accept IELTS Academic for international freshmen?',
        answerEn:
          'Yes. UNR lists IELTS Academic among its approved ways for international undergraduate applicants to demonstrate English proficiency.',
        sourceUrls: [
          'https://www.unr.edu/admissions/international/undergraduate',
        ],
      },
      {
        questionEn: 'How do graduate applicants apply to master’s or PhD programmes at UNR?',
        answerEn:
          'Postgraduate candidates submit an online application and programme-specific materials through the UNR Graduate School by their target department’s deadline.',
        sourceUrls: [
          'https://www.unr.edu/grad/admissions/how-to-apply',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-nevada-reno',
      'university-of-nevada-las-vegas',
      'nevada-state-university',
      'boise-state-university',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'proof-of-funds-for-f1-visa',
      'how-to-apply-to-us-grad-school',
    ],
    sources: [
      { label: 'University of Nevada, Reno — History & 1874 Founding', url: 'https://www.unr.edu/about/history' },
      { label: 'UNR Admissions — International Undergraduate Requirements', url: 'https://www.unr.edu/admissions/international/undergraduate' },
      { label: 'UNR Graduate School — How to Apply', url: 'https://www.unr.edu/grad/admissions/how-to-apply' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admissions Guide — University of Nevada, Reno', url: 'https://www.unr.edu/admissions/freshman' },
      { label: 'Financial Aid & WUE Scholarships — University of Nevada, Reno', url: 'https://www.unr.edu/financial-aid' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Nevada Reno admission guide',
      'UNR international undergraduate IELTS',
      'UNR Computer Science and Engineering',
      'UNR Graduate School admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-oklahoma-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Oklahoma Admission Guide: Norman & OU App',
    descriptionEn:
      'Step-by-step guide to the University of Oklahoma (OU) in Norman: OU Application, Common App & Coalition on Scoir, School of Computer Science, Graduate College, and TOEFL iBT/F-1 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Norman campus', value: 'Public research university in Norman, Oklahoma (founded 1890)' },
      { label: 'Three equal portals', value: 'OU Application, Common App, or Apply Coalition with Scoir' },
      { label: 'Computing hub', value: 'School of Computer Science plus doctoral & professional tracks' },
      { label: 'Language verification', value: 'TOEFL iBT accepted on OU’s international undergraduate route' },
    ],
    sections: [
      {
        headingEn: '1890 Norman campus, School of Computer Science & three portals',
        bodyEn:
          'Founded in 1890 in Norman just south of Oklahoma City, the University of Oklahoma (OU) spans meteorology/earth sciences, engineering and its School of Computer Science, business, journalism, fine arts, humanities, and clinical/law professions across bachelor’s, master’s, doctoral, and professional levels.\n\nFirst-year candidates pick whichever of three portals suits their college list — the OU Application, Common App, or Apply Coalition with Scoir — ahead of OU’s Early Action autumn deadline or regular scholarship and final deadlines, assembling transcripts and essays from OU’s holistic freshman checklist.',
        sourceUrls: [
          'https://www.ou.edu/about/history',
          'https://www.ou.edu/admissions/apply/international/undergraduate-admission',
          'https://www.ou.edu/admissions/apply/freshman',
        ],
      },
      {
        headingEn: 'Early Action priority, holistic Norman review & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'U.S. seniors file ahead of OU’s Early Action autumn priority date to maximize scholarship consideration, evaluated holistically across academic rigour, GPA, extracurricular leadership, and essay voice.\n\nOklahoma residency rules govern in-state versus non-resident tuition, while domestic students submit the FAFSA for federal grants, loans, and campus financial aid.',
        sourceUrls: [
          'https://www.ou.edu/admissions/apply/freshman',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Pre-application checks for the Norman OU Graduate College',
        bodyEn:
          'Before starting a master’s or PhD application, postgraduate candidates inspect `ou.edu/gradcollege/apply/before-you-apply` to verify regionally accredited degree standing, cumulative grade calculations, and departmental GRE or portfolio policies.',
        sourceUrls: [
          'https://www.ou.edu/gradcollege/apply/before-you-apply',
        ],
      },
      {
        headingEn: 'Global Sooners: study-history tracks, TOEFL iBT & Form I-20',
        audience: 'international',
        bodyEn:
          'OU divides international undergraduate applicants by schooling history (secondary school abroad, U.S. high school on a temporary visa, or university transfer) on `ou.edu/admissions/apply/international/undergraduate-admission`, accepting TOEFL iBT where English testing is required.\n\nFinancial sponsorship records are verified after admission so OU International Student Services can generate SEVIS Form I-20 for F-1 visa interviews. Consular rules shift — check current policies on ou.edu and studyinthestates.dhs.gov prior to acting.',
        sourceUrls: [
          'https://www.ou.edu/admissions/apply/international/undergraduate-admission',
          'https://www.ou.edu/gradcollege/apply/before-you-apply',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate application portals does the University of Oklahoma accept?',
        answerEn:
          'Incoming freshmen can apply to OU through the OU Application, the Common Application, or Apply Coalition with Scoir.',
        sourceUrls: [
          'https://www.ou.edu/admissions/apply/international/undergraduate-admission',
          'https://www.ou.edu/admissions/apply/freshman',
        ],
      },
      {
        questionEn: 'Can international undergraduate applicants submit TOEFL iBT scores to OU?',
        answerEn:
          'Yes. TOEFL iBT is a published English-proficiency option for international undergraduate admission at the University of Oklahoma.',
        sourceUrls: [
          'https://www.ou.edu/admissions/apply/international/undergraduate-admission',
        ],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: [
      'university-of-oklahoma',
      'oklahoma-state-university',
      'university-of-tulsa',
      'university-of-arkansas',
    ],
    relatedGuideSlugs: [
      'common-app-vs-coalition-app',
      'toefl-ibt-test-structure-and-scoring-explained',
      'how-to-apply-to-us-universities-as-an-international-student',
    ],
    sources: [
      { label: 'University of Oklahoma — Institutional History (1890)', url: 'https://www.ou.edu/about/history' },
      { label: 'OU Admissions — International Undergraduate Admission', url: 'https://www.ou.edu/admissions/apply/international/undergraduate-admission' },
      { label: 'OU Graduate College — Before You Apply', url: 'https://www.ou.edu/gradcollege/apply/before-you-apply' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admissions — University of Oklahoma', url: 'https://www.ou.edu/admissions/apply/freshman' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Oklahoma admission guide',
      'OU Norman freshman application',
      'OU School of Computer Science',
      'OU international TOEFL iBT',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-vermont-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Vermont (UVM) Admission Guide: Burlington',
    descriptionEn:
      'Burlington admissions guide for the University of Vermont (UVM): Common App vs Coalition with Scoir, Computer Science, Graduate College requirements, and IELTS/F-1 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Green Mountain setting', value: 'Chartered 1791 overlooking Lake Champlain in Burlington, VT' },
      { label: 'Shared freshman forms', value: 'Common Application or Apply Coalition with Scoir' },
      { label: 'Technical & medical span', value: 'Department of Computer Science plus master’s, PhD & M.D. levels' },
      { label: 'Language check', value: 'IELTS evaluated on UVM’s international undergraduate track' },
    ],
    sections: [
      {
        headingEn: '1791 Burlington hill campus, Computer Science & Common/Coalition',
        bodyEn:
          'Chartered in 1791 between the Adirondacks across Lake Champlain and Vermont’s Green Mountains, the University of Vermont (UVM) integrates liberal arts, environmental/agricultural studies, health sciences, business, and engineering/computing — including the Department of Computer Science — from bachelor’s through PhD and clinical levels.\n\nUndergraduate entrants never use a Vermont-only portal: all freshmen file via Common App or Apply Coalition with Scoir under UVM’s published Early Action or Regular Decision timelines, pairing official secondary transcripts with UVM’s application materials.',
        sourceUrls: [
          'https://www.uvm.edu/about-uvm/uvm-facts',
          'https://www.uvm.edu/admissions/undergraduate/how-apply-international-students',
          'https://catalogue.uvm.edu/undergraduate/admissioninfo/application/',
        ],
      },
      {
        headingEn: 'Common/Coalition materials, Green Mountain tuition & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors submit the Common Application or Apply Coalition with Scoir with official secondary transcripts, checking UVM Student Financial Services schedules for institutional merit scholarships and need-based grants.\n\nVermont residency rules set in-state versus out-of-state tuition eligibility, while domestic families submit the FAFSA for federal grants, loans, and campus financial aid packages.',
        sourceUrls: [
          'https://catalogue.uvm.edu/undergraduate/admissioninfo/application/',
          'https://www.uvm.edu/studentfinancialservices',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Applying to UVM Graduate College in Burlington',
        bodyEn:
          'Master’s and doctoral researchers apply directly at `uvm.edu/graduate/how-apply`, assembling prior university transcripts, three academic references, statements of purpose, and lab-specific writing samples.',
        sourceUrls: [
          'https://www.uvm.edu/graduate/how-apply',
        ],
      },
      {
        headingEn: 'Catamount global entrants: secondary records, IELTS & OIE I-20',
        audience: 'international',
        bodyEn:
          'Overseas freshmen and transfers submit Common App or Coalition alongside official secondary mark sheets, certified translations, and English-fluency scores such as IELTS per `uvm.edu`’s international checklist.\n\nOnce admitted, incoming students upload financial bank verification to UVM’s Office of International Education for SEVIS Form I-20 issuance ahead of F-1 visa scheduling. Immigration rules change — check current guidance on uvm.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.uvm.edu/admissions/undergraduate/how-apply-international-students',
          'https://www.uvm.edu/graduate/how-apply',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platforms are accepted for UVM first-year admission?',
        answerEn:
          'First-year candidates may apply to the University of Vermont using either the Common Application or Apply Coalition with Scoir.',
        sourceUrls: [
          'https://www.uvm.edu/admissions/undergraduate/how-apply-international-students',
          'https://catalogue.uvm.edu/undergraduate/admissioninfo/application/',
        ],
      },
      {
        questionEn: 'Does the University of Vermont accept IELTS from international applicants?',
        answerEn:
          'Yes. UVM accepts IELTS scores under its international undergraduate English-proficiency evaluation policy.',
        sourceUrls: [
          'https://www.uvm.edu/admissions/undergraduate/how-apply-international-students',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-vermont',
      'middlebury-college',
      'norwich-university',
      'university-of-new-hampshire',
    ],
    relatedGuideSlugs: [
      'common-app-vs-coalition-app',
      'early-decision-vs-early-action-explained',
      'merit-aid-strategy-for-international-students',
    ],
    sources: [
      { label: 'University of Vermont — UVM Facts (1791)', url: 'https://www.uvm.edu/about-uvm/uvm-facts' },
      { label: 'UVM Admissions — How to Apply: International Undergraduate Students', url: 'https://www.uvm.edu/admissions/undergraduate/how-apply-international-students' },
      { label: 'UVM Graduate College — How to Apply', url: 'https://www.uvm.edu/graduate/how-apply' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Application and Supporting Materials for Undergraduates — UVM Catalogue', url: 'https://catalogue.uvm.edu/undergraduate/admissioninfo/application/' },
      { label: 'Student Financial Services — University of Vermont', url: 'https://www.uvm.edu/studentfinancialservices' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Vermont admission guide',
      'UVM Burlington Common App Coalition',
      'UVM international IELTS requirements',
      'UVM Graduate College apply',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-wyoming-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Wyoming Admission Guide: Laramie & Awards',
    descriptionEn:
      'Admission guide to the University of Wyoming (UW) in Laramie: UW portal vs Common App, optional SAT/ACT vs award grids, School of Computing, and graduate/F-1 routes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'High-elevation campus', value: 'Land-grant research university in Laramie, WY (est. 1886)' },
      { label: 'Freshman forms', value: 'UW online application or Common App' },
      { label: 'Score nuance', value: 'SAT/ACT optional for admission; check score impact on merit awards' },
      { label: 'Interdisciplinary CS', value: 'School of Computing plus master’s, PhD & professional study' },
    ],
    sections: [
      {
        headingEn: '1886 Laramie Plains campus, School of Computing & two portals',
        bodyEn:
          'Founded in 1886 in Laramie between the Snowy Range and Laramie Mountains, the University of Wyoming (UW) serves as Wyoming’s state four-year public land-grant research university, spanning energy/earth sciences, agriculture, engineering, law, health, and the interdisciplinary School of Computing.\n\nFirst-year entrants submit either UW’s institutional portal or Common App alongside high-school transcripts documenting high-school success coursework across math, science, English, and social studies.',
        sourceUrls: [
          'https://www.uwyo.edu/uwops/uw-campus-master-plan-final-may-2020.pdf',
          'https://www.uwyo.edu/admissions/freshman/index.html',
        ],
      },
      {
        headingEn: 'When optional SAT/ACT scores still help for UW merit awards',
        audience: 'domestic',
        bodyEn:
          'Although SAT and ACT results are optional for general freshman entry at Laramie, `uwyo.edu/admissions/freshman/index.html` highlights how test scores can still unlock higher tiers on out-of-state merit award grids or state scholarship tracks for Wyoming graduates.\n\nWyoming domicile governs resident tuition rates, paired with federal Pell Grants and campus aid via the FAFSA.',
        sourceUrls: [
          'https://www.uwyo.edu/admissions/freshman/index.html',
        ],
      },
      {
        headingEn: 'Master’s & doctoral research applications at uwyo.edu',
        bodyEn:
          'Postgraduate scholars apply through `uwyo.edu/admissions/graduate.html`, confirming departmental mentor availability, GPA thresholds, transcripts, and whether individual labs request GRE scores.',
        sourceUrls: [
          'https://www.uwyo.edu/admissions/graduate.html',
        ],
      },
      {
        headingEn: 'Global Cowboys: overseas transcripts, English proof & I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. freshman and graduate entrants supply official foreign mark sheets, approved English-proficiency scores, and bank statements demonstrating one-year study support on UW’s international checklist.\n\nOnce financially cleared, UW International Students and Scholars issues SEVIS Form I-20 for consular F-1 visa interviews. Federal SEVIS policies evolve — reconfirm rules on uwyo.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.uwyo.edu/admissions/freshman/index.html',
          'https://www.uwyo.edu/admissions/graduate.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Wyoming require SAT or ACT scores from freshmen?',
        answerEn:
          'SAT and ACT scores are optional for general first-year admission at UW, though applicants should review UW’s freshman guidance on whether test scores help qualify for specific merit awards.',
        sourceUrls: [
          'https://www.uwyo.edu/admissions/freshman/index.html',
        ],
      },
      {
        questionEn: 'Can first-year applicants apply to the University of Wyoming via Common App?',
        answerEn:
          'Yes. Incoming freshmen may submit either the University of Wyoming’s institutional application or the Common Application.',
        sourceUrls: [
          'https://www.uwyo.edu/admissions/freshman/index.html',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-wyoming',
      'central-wyoming-college',
      'colorado-state-university',
      'montana-state-university',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'state-scholarships-and-grants-usa',
      'is-test-optional-still-a-thing',
    ],
    sources: [
      { label: 'University of Wyoming — Campus Master Plan & 1886 Establishment', url: 'https://www.uwyo.edu/uwops/uw-campus-master-plan-final-may-2020.pdf' },
      { label: 'UW Admissions — Freshman Admission & Checklist', url: 'https://www.uwyo.edu/admissions/freshman/index.html' },
      { label: 'UW Admissions — Graduate Admissions', url: 'https://www.uwyo.edu/admissions/graduate.html' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Wyoming admission guide',
      'UW Laramie freshman admissions',
      'UW School of Computing',
      'University of Wyoming test optional scholarships',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'sat-act-testing'],
  },
  {
    slug: 'florida-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Florida State Admission Guide: Testing, ED & Tallahassee',
    descriptionEn:
      'Tallahassee admission guide to Florida State University (FSU): Common App Early Decision vs FSU portal, mandatory SAT/ACT/CLT scores, Computer Science, and TOEFL/IELTS rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'State-capital setting', value: 'Public research university in Tallahassee, FL (est. 1851)' },
      { label: 'Portal distinction', value: 'Common App or FSU portal (Early Decision requires Common App)' },
      { label: 'Mandatory exam rule', value: 'SAT, ACT, or Classic Learning Test (CLT) required for freshmen' },
      { label: 'Language testing', value: 'TOEFL iBT or IELTS Academic on FSU’s international route' },
    ],
    sections: [
      {
        headingEn: '1851 Tallahassee campus, Computer Science & ED vs portal choice',
        bodyEn:
          'Tracing its academic heritage in Florida’s capital city of Tallahassee to 1851, Florida State University (FSU) spans undergraduate, master’s, PhD, and clinical/law programmes — including undergraduate and doctoral study in the Department of Computer Science.\n\nProspective freshmen start on either Common App or FSU’s institutional portal, with one critical operational split: binding Early Decision is offered exclusively through Common App. Applicants match their portal checklist with self-reported high-school courses and official test scores.',
        sourceUrls: [
          'https://www.fsu.edu/about',
          'https://www.cs.fsu.edu/department/chairsgreeting/',
          'https://admissions.fsu.edu/first-year/apply',
        ],
      },
      {
        headingEn: 'Florida SAT/ACT/CLT mandate, Sunshine State domicile & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Standard first-year applicants in Florida’s public university system provide SAT, ACT, or CLT scores alongside rigorous secondary coursework in math, natural sciences, English, social studies, and world languages (subject only to narrow published exceptions).\n\nFlorida residency documentation establishes in-state tuition eligibility and state merit scholarship consideration, while families file the FAFSA for Pell Grants and FSU need-based aid.',
        sourceUrls: [
          'https://admissions.fsu.edu/first-year/apply',
        ],
      },
      {
        headingEn: 'Doctoral, specialist & master’s selection at gradschool.fsu.edu',
        bodyEn:
          'Graduate applicants file via `gradschool.fsu.edu`, satisfying both university-wide upper-division GPA expectations and departmental statements, faculty advisor alignment, and entrance exam policies.',
        sourceUrls: [
          'https://gradschool.fsu.edu/prospective-students/graduate-admissions',
        ],
      },
      {
        headingEn: 'Seminole global checklist: SAT/ACT/CLT, TOEFL/IELTS & CGE I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. freshmen follow `admissions.fsu.edu/international/first-year`, pairing overseas secondary records with required SAT, ACT, or CLT results plus TOEFL iBT or IELTS Academic scores when English has not been their primary medium of instruction.\n\nAdmitted students document financial sponsorship through FSU’s Center for Global Engagement to obtain SEVIS Form I-20 ahead of F-1 visa interviews. Consular rules shift — double-check current policies on admissions.fsu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.fsu.edu/international/first-year',
          'https://www.admissions.fsu.edu/international/english-proficiency',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which standardized admission tests does Florida State University accept from freshmen?',
        answerEn:
          'FSU requires first-year undergraduate applicants to submit official scores from the SAT, ACT, or Classic Learning Test (CLT), subject only to published exceptions.',
        sourceUrls: [
          'https://admissions.fsu.edu/first-year/apply',
        ],
      },
      {
        questionEn: 'Which platform is used for binding Early Decision at FSU?',
        answerEn:
          'While general first-year applicants can use either Common App or the FSU portal, Florida State specifies that Early Decision applicants submit through the Common Application.',
        sourceUrls: [
          'https://admissions.fsu.edu/first-year/apply',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: [
      'florida-state-university',
      'university-of-florida',
      'university-of-central-florida',
      'university-of-miami',
    ],
    relatedGuideSlugs: [
      'florida-state-university-system-and-bright-futures',
      'how-to-get-into-university-of-florida',
      'early-decision-vs-early-action-explained',
    ],
    sources: [
      { label: 'Florida State University — About FSU (1851)', url: 'https://www.fsu.edu/about' },
      { label: 'FSU Admissions — First-Year Application & Testing Instructions', url: 'https://admissions.fsu.edu/first-year/apply' },
      { label: 'FSU Admissions — International First-Year Applicants', url: 'https://admissions.fsu.edu/international/first-year' },
      { label: 'FSU Admissions — Undergraduate English Proficiency Options', url: 'https://www.admissions.fsu.edu/international/english-proficiency' },
      { label: 'FSU Graduate School — Graduate Admissions', url: 'https://gradschool.fsu.edu/prospective-students/graduate-admissions' },
      { label: 'FSU Department of Computer Science — Overview', url: 'https://www.cs.fsu.edu/department/chairsgreeting/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Florida State University admission guide',
      'FSU SAT ACT CLT requirement',
      'FSU Early Decision Common App',
      'FSU international English proficiency',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'university-of-central-florida-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Central Florida (UCF) Admission Guide',
    descriptionEn:
      'Orlando-area admission guide to the University of Central Florida (UCF): UCF institutional form vs Common App, agency-sent SAT/ACT/CLT scores, Computer Science, and IELTS/F-1 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Orlando-area site', value: 'Main campus in University, FL with Orlando address (est. 1963)' },
      { label: 'Equal freshman forms', value: 'UCF online application or Common App' },
      { label: 'Agency test rule', value: 'Official SAT, ACT, or CLT scores sent direct from testing body' },
      { label: 'Overseas fluency', value: 'IELTS accepted on UCF’s international undergraduate route' },
    ],
    sections: [
      {
        headingEn: '1963 East Orlando campus, Computer Science & rolling milestones',
        bodyEn:
          'Founded in 1963 near Central Florida’s aerospace and simulation corridor — situated in the Census-designated locality of University, Florida with an Orlando mailing address — the University of Central Florida (UCF) educates students across bachelor’s, master’s, doctoral, and medical/professional tracks, including the Department of Computer Science.\n\nBoth domestic and overseas freshmen pick between UCF’s institutional application and Common App. Because UCF evaluates complete files across progressive autumn/spring milestones rather than a single spring notification day, sending transcripts and agency test scores early keeps summer/autumn intake options open.',
        sourceUrls: [
          'https://www.ucf.edu/about-ucf/',
          'https://map.ucf.edu/directions/',
          'https://www.cs.ucf.edu/aboutus/',
          'https://www.ucf.edu/admissions/undergraduate/freshman/',
        ],
      },
      {
        headingEn: 'Direct-from-agency SAT/ACT/CLT scores, Florida transfers & aid',
        audience: 'domestic',
        bodyEn:
          'Unlike campuses that rely on self-reported exam numbers alone, UCF’s freshman checklist instructs standard applicants to transmit official SAT, ACT, or CLT results straight from the testing agency alongside secondary academic records.\n\nFlorida residency governs lower in-state per-credit tuition and state scholarship eligibility, paired with federal Pell Grants and Knight merit awards via the FAFSA.',
        sourceUrls: [
          'https://www.ucf.edu/admissions/undergraduate/freshman/',
        ],
      },
      {
        headingEn: 'Postgraduate & doctoral admission at graduate.ucf.edu',
        bodyEn:
          'Candidates for master’s, specialist, and PhD degrees apply through the UCF College of Graduate Studies (`graduate.ucf.edu/admissions/`), confirming program-specific GRE policies, referee counts, and research lab fit.',
        sourceUrls: [
          'https://graduate.ucf.edu/admissions/',
        ],
      },
      {
        headingEn: 'Knight overseas checklist: transcript evaluations, IELTS & UCF Global',
        audience: 'international',
        bodyEn:
          'International undergraduates apply via Common App (freshmen) or UCF’s portal (`ucf.edu/admissions/undergraduate/international/`), arranging required credential evaluations for non-U.S. schooling, official SAT/ACT/CLT scores, and IELTS (or another published option) where English proficiency proof applies.\n\nUCF Global reviews financial bank guarantees before issuing Form I-20 for F-1 student visa appointments. Federal SEVIS policies evolve — reconfirm details on ucf.edu and studyinthestates.dhs.gov prior to applying.',
        sourceUrls: [
          'https://www.ucf.edu/admissions/undergraduate/international/',
          'https://graduate.ucf.edu/admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Central Florida require SAT, ACT, or CLT scores from freshmen?',
        answerEn:
          'Yes. Standard first-year undergraduate applicants to UCF must submit official SAT, ACT, or CLT test scores directly from the testing agency, subject to published Florida exceptions.',
        sourceUrls: [
          'https://www.ucf.edu/admissions/undergraduate/freshman/',
        ],
      },
      {
        questionEn: 'Can international first-year students apply to UCF through Common App?',
        answerEn:
          'Yes. Common App is available to international first-year applicants alongside UCF’s own portal, paired with UCF’s international transcript and IELTS/English-proficiency instructions.',
        sourceUrls: [
          'https://www.ucf.edu/admissions/undergraduate/international/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts'],
    relatedCollegeSlugs: [
      'university-of-central-florida',
      'florida-state-university',
      'university-of-florida',
      'university-of-miami',
    ],
    relatedGuideSlugs: [
      'florida-state-university-system-and-bright-futures',
      'how-to-send-official-test-scores-to-us-universities',
      'credential-evaluation-for-us-admission',
    ],
    sources: [
      { label: 'University of Central Florida — About UCF (1963)', url: 'https://www.ucf.edu/about-ucf/' },
      { label: 'UCF Map & Directions — Main Campus Locality & Orlando Address', url: 'https://map.ucf.edu/directions/' },
      { label: 'UCF Admissions — Freshman Undergraduate Application', url: 'https://www.ucf.edu/admissions/undergraduate/freshman/' },
      { label: 'UCF Admissions — International Undergraduate Applicants', url: 'https://www.ucf.edu/admissions/undergraduate/international/' },
      { label: 'UCF College of Graduate Studies — Admissions', url: 'https://graduate.ucf.edu/admissions/' },
      { label: 'UCF Department of Computer Science — About Us', url: 'https://www.cs.ucf.edu/aboutus/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Central Florida admission guide',
      'UCF Orlando freshman SAT ACT CLT',
      'UCF Department of Computer Science',
      'UCF international undergraduate IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'university-of-georgia-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Georgia (UGA) Admission Guide: Athens',
    descriptionEn:
      'Athens admission guide to the University of Georgia (UGA): Common App fall vs UGA spring portal, mandatory SAT or ACT scores, School of Computing, and grad.uga.edu.',
    readMinutes: 6,
    keyFacts: [
      { label: '1785 charter & Athens', value: 'Chartered 1785; Athens, Georgia campus opened in 1801' },
      { label: 'Fall vs spring forms', value: 'Common App for autumn freshmen; UGA portal for spring entry' },
      { label: 'Mandatory testing', value: 'First-year applicants submit official SAT or ACT scores' },
      { label: 'Computing school', value: 'School of Computing plus master’s, PhD & professional tracks' },
    ],
    sections: [
      {
        headingEn: '1785 charter, 1801 Athens campus & fall vs spring portals',
        bodyEn:
          'Chartered by the Georgia General Assembly in 1785 before opening its Athens campus in 1801, the University of Georgia (UGA) offers bachelor’s, master’s, doctoral, and professional degrees, housing computer science and data-intensive fields inside its School of Computing.\n\nUGA separates undergraduate portals by entry semester: autumn first-year candidates apply via Common App, whereas spring first-year candidates use UGA’s institutional online form.',
        sourceUrls: [
          'https://bulletin.uga.edu/UnivInfo/content/university-info-landing.html',
          'https://www.computing.uga.edu/directory/faculty',
          'https://admissions.uga.edu/apply/start-application/',
        ],
      },
      {
        headingEn: 'Recalculated UGA GPA, mandatory SAT/ACT & Georgia residency',
        audience: 'domestic',
        bodyEn:
          'UGA admissions officers recalculate a core academic GPA from core high-school subjects, weigh AP, IB, or dual-enrolment rigour within your high school’s offerings, and require official SAT or ACT scores from all first-year applicants.\n\nGeorgia domicile standards govern resident tuition and state-funded merit programmes, paired with federal Pell Grants and campus aid via the FAFSA.',
        sourceUrls: [
          'https://admissions.uga.edu/apply/start-application/',
          'https://admissions.uga.edu/apply/first-year-applicants/first-year-criteria/',
        ],
      },
      {
        headingEn: 'Master’s & doctoral review through grad.uga.edu',
        bodyEn:
          'Postgraduate scholars apply through the UGA Graduate School (`grad.uga.edu/admissions/`), matching transcripts, referee letters, research statements, and departmental test requirements.',
        sourceUrls: [
          'https://grad.uga.edu/admissions/',
        ],
      },
      {
        headingEn: 'Bulldog overseas entrants: SAT/ACT, IELTS & Athens Form I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. first-year and transfer candidates follow `admissions.uga.edu/apply/other-applicants/international-students/`, sending official foreign transcripts, mandatory SAT or ACT scores (for freshmen), and English-fluency results such as IELTS when required.\n\nUGA Immigration Services verifies financial support prior to issuing SEVIS Form I-20 for F-1 visa interviews. Consular rules change — reconfirm details on admissions.uga.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.uga.edu/apply/other-applicants/international-students/',
          'https://admissions.uga.edu/apply/first-year-applicants/first-year-criteria/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Georgia require SAT or ACT scores for first-year admission?',
        answerEn:
          'Yes. First-year applicants to UGA must submit official scores from either the SAT or the ACT alongside high-school transcripts for holistic academic evaluation.',
        sourceUrls: [
          'https://admissions.uga.edu/apply/first-year-applicants/first-year-criteria/',
        ],
      },
      {
        questionEn: 'Do fall and spring first-year UGA applicants use the same application portal?',
        answerEn:
          'No. UGA directs fall first-year applicants to the Common Application and spring first-year applicants to UGA’s own online application.',
        sourceUrls: [
          'https://admissions.uga.edu/apply/start-application/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts'],
    relatedCollegeSlugs: [
      'university-of-georgia',
      'georgia-tech',
      'emory-university',
      'clemson-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-georgia-tech',
      'how-to-get-into-emory',
      'state-scholarships-and-grants-usa',
    ],
    sources: [
      { label: 'UGA Bulletin — 1785 Charter & Athens Campus Overview', url: 'https://bulletin.uga.edu/UnivInfo/content/university-info-landing.html' },
      { label: 'UGA Admissions — Start Your Application (Fall vs Spring)', url: 'https://admissions.uga.edu/apply/start-application/' },
      { label: 'UGA Admissions — First-Year Criteria & SAT/ACT Policy', url: 'https://admissions.uga.edu/apply/first-year-applicants/first-year-criteria/' },
      { label: 'UGA Admissions — International Undergraduate Students', url: 'https://admissions.uga.edu/apply/other-applicants/international-students/' },
      { label: 'UGA Graduate School — Admissions', url: 'https://grad.uga.edu/admissions/' },
      { label: 'UGA School of Computing — Faculty & Academic Directory', url: 'https://www.computing.uga.edu/directory/faculty' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Georgia admission guide',
      'UGA Athens SAT ACT requirement',
      'UGA Common App fall spring',
      'UGA School of Computing',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'sat-act-testing'],
  },
  {
    slug: 'university-of-notre-dame-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Notre Dame Admission Guide: Supplements',
    descriptionEn:
      'Academic and admissions guide to the University of Notre Dame in Indiana: Common App, Coalition on Scoir & QuestBridge, Writing Supplement, CSE engineering, and IELTS/F-1 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northern Indiana site', value: 'Private research university in Notre Dame, IN (est. 1842)' },
      { label: 'Three entry routes', value: 'Common App, Coalition on Scoir, or QuestBridge Match' },
      { label: 'Mandatory essays', value: 'Notre Dame Writing Supplement + entry-cycle SAT/ACT check' },
      { label: 'Computing & degrees', value: 'Computer Science & Engineering; bachelor’s through PhD' },
    ],
    sections: [
      {
        headingEn: '1842 Indiana campus, CSE & Writing Supplement portals',
        bodyEn:
          'Founded in 1842 north of South Bend in Notre Dame, Indiana, the University of Notre Dame spans arts, sciences, business, architecture, global affairs, law, and engineering — including the Department of Computer Science and Engineering — across bachelor’s, master’s, doctoral, and professional credentials.\n\nUndergraduate entrants apply under Restrictive Early Action or Regular Decision via Common App or Coalition on Scoir paired with the required Notre Dame Writing Supplement, while QuestBridge National College Match finalists follow Notre Dame’s dedicated QuestBridge checklist.',
        sourceUrls: [
          'https://www.nd.edu/about/history/',
          'https://www.nd.edu/academics/programs/',
          'https://catalog.nd.edu/undergraduate/engineering/computer-science-engr/',
          'https://admissions.nd.edu/apply/how-to-apply/',
        ],
      },
      {
        headingEn: 'Restrictive Early Action vs Regular rounds & CSS Profile/FAFSA',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors assemble secondary transcripts, counselor evaluations, and core-subject teacher recommendations, checking Notre Dame’s current SAT/ACT policy for their application year.\n\nFamilies requesting need-based institutional scholarship packages submit both the CSS Profile and the FAFSA ahead of Notre Dame’s priority financial-aid dates.',
        sourceUrls: [
          'https://admissions.nd.edu/apply/how-to-apply/',
        ],
      },
      {
        headingEn: 'Doctoral & master’s tracks at graduateschool.nd.edu',
        bodyEn:
          'Research master’s and PhD applicants file through `graduateschool.nd.edu/admissions/`, whereas professional business, global affairs, architecture, and Juris Doctor degrees run distinct divisional portals.',
        sourceUrls: [
          'https://graduateschool.nd.edu/admissions/',
          'https://www.nd.edu/academics/programs/',
        ],
      },
      {
        headingEn: 'Global applicants: cycle testing, IELTS waivers & SEVIS I-20',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate candidates submit Common App or Coalition on Scoir, reviewing `admissions.nd.edu` for entry-cycle SAT/ACT rules alongside English-fluency tests (including IELTS) and English-medium waiver criteria.\n\nEnrolling international students coordinate financial documentation with International Student and Scholar Affairs to obtain Form I-20 for F-1 visa interviews. Consular rules shift — check current details on admissions.nd.edu and studyinthestates.dhs.gov prior to applying.',
        sourceUrls: [
          'https://admissions.nd.edu/information-for/international-applicants/application-information/',
          'https://graduateschool.nd.edu/admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate application portals does the University of Notre Dame accept?',
        answerEn:
          'Notre Dame accepts the Common Application and the Coalition Application on Scoir (both requiring the Notre Dame Writing Supplement), plus separate instructions for QuestBridge applicants.',
        sourceUrls: [
          'https://admissions.nd.edu/apply/how-to-apply/',
        ],
      },
      {
        questionEn: 'Can international applicants submit IELTS for Notre Dame undergraduate admission?',
        answerEn:
          'Yes. IELTS is listed among Notre Dame’s international undergraduate English-proficiency options for applicants who do not qualify for a language waiver.',
        sourceUrls: [
          'https://admissions.nd.edu/information-for/international-applicants/application-information/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts'],
    relatedCollegeSlugs: [
      'university-of-notre-dame',
      'northwestern-university',
      'vanderbilt-university',
      'georgetown-university',
    ],
    relatedGuideSlugs: [
      'common-app-vs-coalition-app',
      'questbridge-national-college-match-explained',
      'css-profile-explained',
    ],
    sources: [
      { label: 'University of Notre Dame — History & Research Mission (1842)', url: 'https://www.nd.edu/about/history/' },
      { label: 'Notre Dame — Academic Programs Directory', url: 'https://www.nd.edu/academics/programs/' },
      { label: 'Notre Dame Catalog — Computer Science and Engineering', url: 'https://catalog.nd.edu/undergraduate/engineering/computer-science-engr/' },
      { label: 'Notre Dame Admissions — How to Apply (First-Year)', url: 'https://admissions.nd.edu/apply/how-to-apply/' },
      { label: 'Notre Dame Admissions — International Applicants', url: 'https://admissions.nd.edu/information-for/international-applicants/application-information/' },
      { label: 'Notre Dame Graduate School — Admissions', url: 'https://graduateschool.nd.edu/admissions/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Notre Dame admission guide',
      'Notre Dame Writing Supplement',
      'Notre Dame Computer Science and Engineering',
      'Notre Dame international IELTS',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'college-essay-mastery-usa'],
  },
  {
    slug: 'university-of-maryland-baltimore-county-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UMBC Admission Guide: Catonsville, Common App & CSEE',
    descriptionEn:
      'Complete admission guide to the University of Maryland, Baltimore County (UMBC) in Catonsville: Common App checklist, test-optional SAT/ACT rules, CSEE computing, graduate study, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Catonsville campus', value: 'Public Maryland research university opened in 1966 (Baltimore address)' },
      { label: 'Undergraduate portal', value: 'Common Application for domestic and international freshmen' },
      { label: 'SAT / ACT rule', value: 'Optional on international route & for recent U.S. high-school graduates' },
      { label: 'English test choices', value: 'TOEFL, IELTS, or Duolingo English Test (with waiver rules)' },
    ],
    sections: [
      {
        headingEn: 'Catonsville research campus, CSEE & Common App entry',
        bodyEn:
          'Opened in 1966 in Catonsville, Maryland — carrying a Baltimore postal address — the University of Maryland, Baltimore County (UMBC) is a public research university awarding bachelor’s, master’s, and PhD degrees, anchored in computing and engineering by its Department of Computer Science and Electrical Engineering (CSEE).\n\nBoth domestic and international first-year candidates apply via the Common Application under UMBC’s Early Action or Regular Decision timelines, arranging for official secondary-school transcripts to reach UMBC alongside optional recommendations.',
        sourceUrls: [
          'https://umbc.edu/about/facts-and-figures/',
          'https://umbc.edu/about/timeline/',
          'https://umbc.edu/about/visit/directions/',
          'https://umbc.edu/academics/programs/undergraduate/computer-science-electrical-engineering/',
          'https://umbc.edu/admissions/undergraduate/first-year-students/how-to-apply/',
        ],
      },
      {
        headingEn: 'Domestic 3-year test-optional rule, Maryland residency & FAFSA',
        audience: 'domestic',
        bodyEn:
          'On UMBC’s domestic freshman track, SAT and ACT scores are optional for applicants graduating from a U.S. high school within the past three years; candidates outside that window check UMBC’s first-year instructions before filing Early Action or Regular Decision.\n\nUniversity System of Maryland residency policies govern in-state tuition eligibility, while U.S. citizens and permanent residents file the FAFSA for federal grants, Maryland Higher Education Commission aid, and UMBC merit scholars programmes.',
        sourceUrls: [
          'https://umbc.edu/admissions/undergraduate/first-year-students/how-to-apply/',
        ],
      },
      {
        headingEn: 'UMBC Graduate School master’s & doctoral applications',
        bodyEn:
          'Prospective master’s, PhD, and post-baccalaureate certificate students apply online through UMBC’s Graduate School (`umbc.edu/admissions/graduate/apply-now/`), checking programme-specific GRE waivers, letters of reference, and research assistantship deadlines.',
        sourceUrls: [
          'https://umbc.edu/admissions/graduate/apply-now/',
        ],
      },
      {
        headingEn: 'International Retrievers: TOEFL/IELTS/Duolingo, waivers & I-20',
        audience: 'international',
        bodyEn:
          'International first-year candidates complete the Common Application under UMBC’s international checklist, where SAT and ACT scores are optional. Applicants demonstrate English proficiency via TOEFL, IELTS, or the Duolingo English Test unless eligible for a published UMBC waiver.\n\nAdmitted students submit financial sponsorship records to UMBC’s Center for Global Engagement for Form I-20 issuance. Federal visa and SEVIS rules change periodically — confirm current policies on umbc.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://umbc.edu/admissions/undergraduate/international/first-year-international/',
          'https://umbc.edu/admissions/graduate/apply-now/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who qualifies for test-optional freshman admission at UMBC?',
        answerEn:
          'SAT and ACT scores are optional on UMBC’s international first-year route and on the domestic route for students graduating from a U.S. high school within the past three years.',
        sourceUrls: [
          'https://umbc.edu/admissions/undergraduate/first-year-students/how-to-apply/',
          'https://umbc.edu/admissions/undergraduate/international/first-year-international/',
        ],
      },
      {
        questionEn: 'Which English proficiency exams does UMBC accept from international freshmen?',
        answerEn:
          'UMBC lists TOEFL, IELTS, and the Duolingo English Test on its international first-year checklist, alongside published waiver criteria.',
        sourceUrls: [
          'https://umbc.edu/admissions/undergraduate/international/first-year-international/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'university-of-maryland-baltimore-county',
      'university-of-maryland-college-park',
      'johns-hopkins-university',
      'morgan-state-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-university-of-maryland',
      'johns-hopkins-university-admission-guide',
      'toefl-vs-ielts-vs-duolingo-for-us-universities',
    ],
    sources: [
      { label: 'UMBC — Facts and Figures', url: 'https://umbc.edu/about/facts-and-figures/' },
      { label: 'UMBC — Institutional Timeline (1966 Opening)', url: 'https://umbc.edu/about/timeline/' },
      { label: 'UMBC — Campus Directions & Catonsville Locality', url: 'https://umbc.edu/about/visit/directions/' },
      { label: 'UMBC — Computer Science and Electrical Engineering', url: 'https://umbc.edu/academics/programs/undergraduate/computer-science-electrical-engineering/' },
      { label: 'UMBC Admissions — First-Year How to Apply', url: 'https://umbc.edu/admissions/undergraduate/first-year-students/how-to-apply/' },
      { label: 'UMBC Admissions — First-Year International Students', url: 'https://umbc.edu/admissions/undergraduate/international/first-year-international/' },
      { label: 'UMBC Graduate School — Apply Now', url: 'https://umbc.edu/admissions/graduate/apply-now/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'UMBC admission guide',
      'University of Maryland Baltimore County Common App',
      'UMBC CSEE computer science admissions',
      'UMBC international Duolingo IELTS TOEFL',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'stem-majors-deep-dive-usa'],
  },
  {
    slug: 'howard-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Howard University Admission Guide: D.C. & Common App',
    descriptionEn:
      'Washington, D.C. admission guide to Howard University: Common App rounds, 2026–27 test-optional vs joint-degree tracks, EECS engineering, gs.howard.edu, and TOEFL/IELTS rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Federal-capital campus', value: 'Federally chartered private R1 in Washington, D.C. (est. 1867)' },
      { label: 'Exclusive freshman hub', value: 'Common Application (Early Action, Early Decision, Regular)' },
      { label: '2026–27 score split', value: 'SAT/ACT optional for general entry; check joint-degree tracks' },
      { label: 'Overseas language proof', value: 'TOEFL or IELTS with published English-medium waivers' },
    ],
    sections: [
      {
        headingEn: '1867 Northwest D.C. hilltop campus, EECS & Common App entry',
        bodyEn:
          'Chartered in 1867 in Northwest Washington, District of Columbia, Howard University spans undergraduate, master’s, doctoral, and clinical/law divisions — including hardware and software programmes in the Department of Electrical Engineering and Computer Science.\n\nEvery incoming freshman applies via Common App. While general bachelor’s majors share Howard’s standard checklist, candidates pursuing accelerated joint-degree pathways must satisfy earlier cutoffs and programme-specific testing or interview steps.',
        sourceUrls: [
          'https://howard.edu/about/howard-glance',
          'https://cea.howard.edu/academics/departments/department-electrical-engineering-and-computer-science',
          'https://admission.howard.edu/undergraduate/first-year',
        ],
      },
      {
        headingEn: '2026–27 general vs joint-degree testing & FAFSA merit/need aid',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors decide whether to apply test-optional for general 2026–27 entry or submit SAT/ACT scores where required by accelerated dual/joint degrees or competitive scholarship brackets.\n\nSubmitting the FAFSA ahead of Howard’s priority dates unlocks federal Pell Grants, District Tuition Assistance / state portable grants, and institutional Bison awards.',
        sourceUrls: [
          'https://admission.howard.edu/undergraduate/first-year',
        ],
      },
      {
        headingEn: 'Autobiographical & research files at Howard Graduate School',
        bodyEn:
          'M.S., M.A., and PhD candidates assemble transcripts, both an autobiographical sketch and a statement of research interest, three referee letters, and departmental test scores on `gs.howard.edu`, while medicine, dentistry, pharmacy, and law use national CAS portals.',
        sourceUrls: [
          'https://gs.howard.edu/admissions/application-steps-and-required-materials',
        ],
      },
      {
        headingEn: 'Global Bison: secondary evaluations, TOEFL/IELTS & SEVIS I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. freshmen file Common App under `admission.howard.edu/undergraduate/intl-first-year`, providing evaluated secondary-school transcripts alongside TOEFL or IELTS scores unless exempted by prior English-medium schooling.\n\nFinancial sponsorship statements are cleared prior to SEVIS Form I-20 issuance for F-1 consular interviews. Visa regulations evolve — reconfirm details on admission.howard.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admission.howard.edu/undergraduate/intl-first-year',
          'https://gs.howard.edu/admissions/application-steps-and-required-materials',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores required for Howard University freshman admission in 2026–27?',
        answerEn:
          'SAT and ACT scores are optional for general first-year admission in 2026–27, though applicants targeting joint-degree programmes must check separate testing rules on admission.howard.edu.',
        sourceUrls: [
          'https://admission.howard.edu/undergraduate/first-year',
        ],
      },
      {
        questionEn: 'Which English language tests are listed for Howard international freshmen?',
        answerEn:
          'Howard lists TOEFL and IELTS as international first-year English-proficiency exam options, alongside published waiver criteria.',
        sourceUrls: [
          'https://admission.howard.edu/undergraduate/intl-first-year',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: [
      'howard-university',
      'georgetown-university',
      'george-washington-university',
      'university-of-maryland-college-park',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-georgetown',
      'bs-md-combined-medical-programs',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Howard University — Howard at a Glance (1867)', url: 'https://howard.edu/about/howard-glance' },
      { label: 'Howard Admissions — Domestic First-Year Applicants', url: 'https://admission.howard.edu/undergraduate/first-year' },
      { label: 'Howard Admissions — International First-Year Applicants', url: 'https://admission.howard.edu/undergraduate/intl-first-year' },
      { label: 'Howard Graduate School — Application Steps & Materials', url: 'https://gs.howard.edu/admissions/application-steps-and-required-materials' },
      { label: 'Howard CEA — Electrical Engineering and Computer Science', url: 'https://cea.howard.edu/academics/departments/department-electrical-engineering-and-computer-science' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Howard University admission guide',
      'Howard Common App test optional 2026-27',
      'Howard EECS admissions',
      'Howard University international students',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'us-universities'],
  },
  {
    slug: 'temple-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Temple University Admission Guide: Broad Street & EA',
    descriptionEn:
      'North Philadelphia admission guide to Temple University: Common App Early Action vs Regular Decision, self-reported high-school transcript, CIS computing, and TOEFL/IELTS steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Broad Street setting', value: 'Public research institution in Philadelphia, PA (est. 1884)' },
      { label: 'Autumn decision rounds', value: 'Common App under non-binding Early Action or Regular Decision' },
      { label: 'Grade reporting & tests', value: 'Self-reported high-school grades; SAT and ACT optional' },
      { label: 'Computing home', value: 'Department of Computer and Information Sciences (CIS)' },
    ],
    sections: [
      {
        headingEn: '1884 Broad Street Philadelphia campus, CIS & Common App rounds',
        bodyEn:
          'Founded in 1884 along North Broad Street in Philadelphia, Temple University is a public research institution spanning media/arts, business, engineering, clinical health, law, and science & technology — including the Department of Computer and Information Sciences.\n\nProspective autumn freshmen file on Common App under non-binding Early Action or Regular Decision, entering secondary courses and marks via Temple’s self-reported high-school transcript workflow inside the TUportal rather than mailing paper school transcripts during initial review.',
        sourceUrls: [
          'https://bulletin.temple.edu/undergraduate/about-temple-university/',
          'https://bulletin.temple.edu/undergraduate/science-technology/computer-science-ba/',
          'https://admissions.temple.edu/apply/first-year-students',
        ],
      },
      {
        headingEn: 'Commonwealth residency rates, PHEAA grants & test-optional choice',
        audience: 'domestic',
        bodyEn:
          'U.S. seniors decide whether to apply test-optional or include SAT/ACT scores alongside their self-reported grades, sending an official final high-school graduation transcript only upon matriculating.\n\nPennsylvania domicile determines state-related resident tuition rates, while families submit the FAFSA for Pell Grants, Pennsylvania PHEAA state grants, and Owl merit awards.',
        sourceUrls: [
          'https://admissions.temple.edu/apply/first-year-students',
        ],
      },
      {
        headingEn: 'Clinical, law & research degrees at temple.edu/admissions/graduate-professional',
        bodyEn:
          'Postgraduate and professional applicants apply through `temple.edu/admissions/graduate-professional` or national clinical/law CAS hubs, checking audition/portfolio rules in the arts and departmental deadlines across master’s and PhD programmes.',
        sourceUrls: [
          'https://www.temple.edu/admissions/graduate-professional',
        ],
      },
      {
        headingEn: 'Owl global applicants: overseas transcripts, TOEFL iBT/IELTS & ISSS',
        audience: 'international',
        bodyEn:
          'Unlike U.S.-schooled seniors using self-reported grades, international freshmen educated abroad submit official secondary mark sheets alongside Common App plus TOEFL iBT or IELTS scores per `admissions.temple.edu`.\n\nTemple’s International Student and Scholar Services reviews financial bank support prior to issuing Form I-20 for F-1 consular interviews. Visa policies shift — check current details on admissions.temple.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.temple.edu/apply/international-students/first-year-international-students',
          'https://www.temple.edu/admissions/graduate-professional',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Temple University require SAT or ACT scores from first-year applicants?',
        answerEn:
          'No. SAT and ACT scores are optional for first-year undergraduate admission at Temple University on the Common Application.',
        sourceUrls: [
          'https://admissions.temple.edu/apply/first-year-students',
        ],
      },
      {
        questionEn: 'Which English proficiency exams are accepted for Temple international freshmen?',
        answerEn:
          'Temple’s international first-year instructions list TOEFL iBT and IELTS among accepted proof of English proficiency.',
        sourceUrls: [
          'https://admissions.temple.edu/apply/international-students/first-year-international-students',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: [
      'temple-university',
      'drexel-university',
      'university-of-pennsylvania',
      'penn-state-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-penn-state',
      'self-reported-scores-and-srar-explained',
      'early-decision-vs-early-action-explained',
    ],
    sources: [
      { label: 'Temple Bulletin — About Temple University (1884)', url: 'https://bulletin.temple.edu/undergraduate/about-temple-university/' },
      { label: 'Temple Bulletin — Computer and Information Sciences', url: 'https://bulletin.temple.edu/undergraduate/science-technology/computer-science-ba/' },
      { label: 'Temple Admissions — First-Year Students', url: 'https://admissions.temple.edu/apply/first-year-students' },
      { label: 'Temple Admissions — First-Year International Students', url: 'https://admissions.temple.edu/apply/international-students/first-year-international-students' },
      { label: 'Temple Admissions — Graduate and Professional Programs', url: 'https://www.temple.edu/admissions/graduate-professional' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Temple University admission guide',
      'Temple Philadelphia Common App Early Action',
      'Temple test optional SAT ACT',
      'Temple international TOEFL IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'drexel-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Drexel University Admission Guide: University City & SCIS',
    descriptionEn:
      'University City Philadelphia guide to Drexel University: Common App vs Coalition with Scoir, major-level math/science prerequisites, Computing & Information Sciences, and F-1 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'West Philadelphia site', value: 'Private research university in University City, PA (est. 1891)' },
      { label: 'Two freshman hubs', value: 'Common Application or Coalition Application with Scoir' },
      { label: 'Major-specific prep', value: 'Check secondary math/lab prerequisites for your target major' },
      { label: 'Computing school', value: 'School of Computing and Information Sciences (SCIS)' },
    ],
    sections: [
      {
        headingEn: '1891 University City campus, SCIS & major-level prerequisites',
        bodyEn:
          'Founded in 1891 in West Philadelphia’s University City district, Drexel University awards bachelor’s, master’s, PhD, and clinical/law degrees across engineering, business, design, biomedical/health fields, and its School of Computing and Information Sciences.\n\nIncoming freshmen submit either Common App or Coalition with Scoir. Because Drexel admits undergraduates directly into specific academic majors, applicants verify required secondary-school calculus, physics, chemistry, or portfolio prerequisites listed for their chosen curriculum on `drexel.edu`.',
        sourceUrls: [
          'https://drexel.edu/about/history',
          'https://drexel.edu/cci/about/about-the-college/',
          'https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/',
        ],
      },
      {
        headingEn: 'Test-optional scope, CSS Profile institutional grants & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Most Drexel freshman tracks operate test-optional for SAT and ACT scores, with narrow exceptions noted on `drexel.edu` for specialized accelerated cohorts.\n\nTo be evaluated for Drexel need-based grant funding alongside automatic merit review, domestic families file the CSS Profile, adding the FAFSA for federal Pell Grants, federal loans, and state grants.',
        sourceUrls: [
          'https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/',
        ],
      },
      {
        headingEn: 'Quarter/semester graduate programmes via catalog.drexel.edu',
        bodyEn:
          'Master’s, doctoral, and professional candidates browse `catalog.drexel.edu/graduateprograms/` and file through `drexel.edu/admissions/apply/grad-instructions` (or designated medical/law CAS hubs), matching departmental statement, CV, and referee rules.',
        sourceUrls: [
          'https://drexel.edu/admissions/apply/grad-instructions',
          'https://catalog.drexel.edu/graduateprograms/',
        ],
      },
      {
        headingEn: 'Dragon overseas checklist: multi-school records, TOEFL/IELTS & I-20',
        audience: 'international',
        bodyEn:
          'International freshmen send transcripts from each high school attended, following Drexel’s country-specific record instructions and submitting TOEFL or IELTS scores unless exempted under Drexel’s international FAQ rules.\n\nDrexel’s International Students and Scholars Services clears financial bank documentation before issuing SEVIS Form I-20 for F-1 visa interviews. Consular rules change — reconfirm details on drexel.edu and studyinthestates.dhs.gov prior to acting.',
        sourceUrls: [
          'https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/',
          'https://drexel.edu/admissions/apply/undergrad-instructions/international-instructions/faq',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate application portals does Drexel University accept?',
        answerEn:
          'First-year applicants can apply to Drexel University through either the Common Application or the Coalition Application with Scoir.',
        sourceUrls: [
          'https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/',
        ],
      },
      {
        questionEn: 'Are SAT or ACT scores mandatory for Drexel first-year applicants?',
        answerEn:
          'SAT and ACT scores are optional for most first-year applicants at Drexel; candidates should review Drexel’s first-year instructions for any specialized programme exceptions.',
        sourceUrls: [
          'https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: [
      'drexel-university',
      'temple-university',
      'university-of-pennsylvania',
      'northeastern-university',
    ],
    relatedGuideSlugs: [
      'common-app-vs-coalition-app',
      'how-to-get-into-northeastern-university',
      'css-profile-explained',
    ],
    sources: [
      { label: 'Drexel University — Institutional History (1891)', url: 'https://drexel.edu/about/history' },
      { label: 'Drexel — School of Computing and Information Sciences', url: 'https://drexel.edu/cci/about/about-the-college/' },
      { label: 'Drexel Admissions — First-Year Application Instructions', url: 'https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/' },
      { label: 'Drexel Admissions — International Undergraduate FAQ & English Proficiency', url: 'https://drexel.edu/admissions/apply/undergrad-instructions/international-instructions/faq' },
      { label: 'Drexel Admissions — Graduate Application Instructions', url: 'https://drexel.edu/admissions/apply/grad-instructions' },
      { label: 'Drexel Catalog — Graduate & Professional Programs', url: 'https://catalog.drexel.edu/graduateprograms/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Drexel University admission guide',
      'Drexel Common App Coalition Scoir',
      'Drexel School of Computing and Information Sciences',
      'Drexel international TOEFL IELTS',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'stem-majors-deep-dive-usa'],
  },
  {
    slug: 'university-of-pittsburgh-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Pittsburgh Admission Guide: Rolling & STARS',
    descriptionEn:
      'Complete guide to University of Pittsburgh (Pitt) admissions: rolling review via Pitt App or Common App, STARS academic record, Dietrich, Swanson & SCI schools, 16 graduate faculties, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Oakland campus schools', value: 'Public research university in Pittsburgh with 16 campus schools' },
      { label: 'Freshman workflow', value: 'Rolling admission via Pitt Application or Common App + STARS' },
      { label: 'Undergraduate entry units', value: 'Dietrich Arts & Sciences, Swanson Engineering, SCI & Business' },
      { label: 'Language verification', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Oakland Pittsburgh schools, rolling review & STARS record',
        bodyEn:
          'Situated in Pittsburgh, Pennsylvania, the University of Pittsburgh (Pitt) organises academic programmes across 16 Pittsburgh-campus schools — including the Kenneth P. Dietrich School of Arts and Sciences, Swanson School of Engineering, School of Computing and Information (SCI), College of Business Administration, School of Nursing, School of Pharmacy, and School of Education.\n\nFirst-year candidates apply on a rolling basis through either the Pitt Application or the Common Application, complete the Self-reported Transcript and Academic Record System (STARS, formerly SRAR) where applicable, and check the current SAT or ACT testing policy for their chosen Pittsburgh entry school.',
        sourceUrls: [
          'https://www.pitt.edu/about',
          'https://www.pitt.edu/academics',
          'https://admissions.pitt.edu/first-year-student/',
        ],
      },
      {
        headingEn: 'School-by-school SAT/ACT policy, PA residency & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Domestic freshmen verify the current SAT/ACT testing rule for their chosen Pittsburgh entry school (Dietrich, Swanson, SCI, Business, or Nursing) and submit STARS rather than mailing initial high-school transcripts during review.\n\nCommonwealth of Pennsylvania residency rules determine in-state versus out-of-state tuition schedules, while U.S. citizens and permanent residents submit the FAFSA for federal grants, PHEAA state aid, and Pitt merit awards.',
        sourceUrls: [
          'https://admissions.pitt.edu/first-year-student/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s, PhD/doctoral & first-professional admissions across 16 schools',
        bodyEn:
          'Master’s, PhD/doctoral, and first-professional admissions operate through Pitt’s individual schools and graduate faculties — coordinated alongside Pitt Graduate Studies — spanning the Dietrich School of Arts and Sciences, Swanson School of Engineering, School of Computing and Information, Joseph M. Katz Graduate School of Business, Graduate School of Public and International Affairs, and Pitt’s health-science and law schools.',
        sourceUrls: [
          'https://www.gradstudies.pitt.edu/admissions',
          'https://www.pitt.edu/academics',
        ],
      },
      {
        headingEn: 'International Panthers: evaluated credentials, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer candidates file the Pitt Application or Common App, submit secondary or university credentials/evaluations as instructed (rather than STARS when educated outside U.S. curricula), and send TOEFL iBT, IELTS Academic, or Duolingo English Test scores unless exempted.\n\nAdmitted students coordinate financial documentation with Pitt’s Office of International Services to receive Form I-20 for F-1 visa appointments. Visa and SEVIS rules change periodically — verify current guidelines on admissions.pitt.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.pitt.edu/international/',
          'https://www.pitt.edu/academics',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do domestic first-year applicants report high-school grades to Pitt?',
        answerEn:
          'First-year domestic applicants submit the Pitt Application or Common App on rolling review and complete the Self-reported Transcript and Academic Record System (STARS, formerly SRAR), sending final official transcripts upon enrolment.',
        sourceUrls: [
          'https://admissions.pitt.edu/first-year-student/',
        ],
      },
      {
        questionEn: 'Which English proficiency tests does the University of Pittsburgh accept?',
        answerEn:
          'Pitt accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test from international undergraduate applicants who require language verification.',
        sourceUrls: [
          'https://admissions.pitt.edu/international/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'university-of-pittsburgh',
      'carnegie-mellon-university',
      'penn-state-university',
      'chatham-university',
    ],
    relatedGuideSlugs: [
      'self-reported-scores-and-srar-explained',
      'how-to-get-into-carnegie-mellon',
      'how-to-get-into-penn-state',
    ],
    sources: [
      { label: 'University of Pittsburgh — About Pitt', url: 'https://www.pitt.edu/about' },
      { label: 'University of Pittsburgh — 16 Pittsburgh-Campus Schools & Academics', url: 'https://www.pitt.edu/academics' },
      { label: 'Pitt Admissions — First-Year Student Rolling Admissions & STARS', url: 'https://admissions.pitt.edu/first-year-student/' },
      { label: 'Pitt Admissions — International Undergraduate Admissions', url: 'https://admissions.pitt.edu/international/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Graduate Studies Admissions — University of Pittsburgh', url: 'https://www.gradstudies.pitt.edu/admissions' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Pittsburgh admission guide',
      'Pitt rolling admissions STARS',
      'Swanson Engineering SCI Dietrich admissions',
      'Pitt international Duolingo TOEFL IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'professional-school-admissions-usa'],
  },
  {
    slug: 'chatham-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Chatham University Admission Guide: Pittsburgh & 4+1',
    descriptionEn:
      'Official guide to Chatham University in Pittsburgh: Chatham app vs Common App, Integrated 4+1 bachelor’s-to-master’s tracks, Falk ELM & Health Sciences, graduate CAS portals, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Pittsburgh private campus', value: 'Private university in Pittsburgh, Pennsylvania' },
      { label: 'Three academic colleges', value: 'Arts & Sciences, Health Sciences & Falk College of ELM' },
      { label: 'Undergraduate routes', value: 'Chatham online app or Common App + Integrated 4+1 pathways' },
      { label: 'Language verification', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Shadyside & Eden Hall colleges plus Integrated 4+1 pathways',
        bodyEn:
          'Located in Pittsburgh, Pennsylvania, Chatham University organises bachelor’s, master’s, doctoral, and professional education across three colleges: the College of Arts & Sciences, the College of Health Sciences, and the Falk College of Environment, Leadership & Management (ELM).\n\nProspective undergraduates apply via the Chatham online application or the Common Application, with eligible students able to pursue Integrated Degree (4+1 bachelor’s-to-master’s) tracks linking undergraduate majors directly into Chatham graduate study.',
        sourceUrls: [
          'https://www.chatham.edu/about-us/',
          'https://www.chatham.edu/academics/colleges/',
          'https://www.chatham.edu/admission-and-aid/undergraduate/',
        ],
      },
      {
        headingEn: 'Domestic undergraduate review, transfers & institutional aid',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year and transfer students submit official secondary or college transcripts through Chatham Undergraduate Admission and receive automatic evaluation for institutional merit scholarships.\n\nU.S. citizens and permanent residents complete the FAFSA to pair federal Pell Grants, federal loans, and Pennsylvania state grants with Chatham need-based and merit aid packages.',
        sourceUrls: [
          'https://www.chatham.edu/admission-and-aid/',
          'https://www.chatham.edu/admission-and-aid/undergraduate/',
        ],
      },
      {
        headingEn: 'Graduate health-science, Falk sustainability & CAS applications',
        bodyEn:
          'Master’s and clinical/doctoral candidates in Health Sciences, Falk ELM sustainability or business, and Arts & Sciences apply either through Chatham’s graduate portal (`chatham.edu/admission-and-aid/graduate/`) or via the designated Centralized Application Service (CAS) for clinical health professions.',
        sourceUrls: [
          'https://www.chatham.edu/admission-and-aid/graduate/',
        ],
      },
      {
        headingEn: 'International Cougars: credential evaluations, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates submit academic transcripts (with credential evaluations where required), financial support documentation, and TOEFL iBT, IELTS Academic, or Duolingo English Test scores through Chatham Admission & Aid.\n\nAdmitted students complete SEVIS financial steps with Chatham’s international office to obtain Form I-20 for F-1 student visa interviews. Immigration rules change frequently — verify current guidelines on chatham.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://www.chatham.edu/admission-and-aid/',
          'https://www.chatham.edu/admission-and-aid/graduate/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Integrated Degree pathways at Chatham University?',
        answerEn:
          'Chatham offers Integrated Degree (4+1) tracks that allow undergraduates to begin graduate coursework early and earn both a bachelor’s and a master’s degree on an accelerated timeline.',
        sourceUrls: [
          'https://www.chatham.edu/admission-and-aid/undergraduate/',
        ],
      },
      {
        questionEn: 'Which English proficiency tests can international students submit to Chatham?',
        answerEn:
          'Chatham accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test alongside academic transcripts and financial documentation.',
        sourceUrls: [
          'https://www.chatham.edu/admission-and-aid/',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'chatham-university',
      'university-of-pittsburgh',
      'carnegie-mellon-university',
      'drexel-university',
    ],
    relatedGuideSlugs: [
      'double-major-minor-and-dual-degree-explained',
      'physician-assistant-school-admissions-usa',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Chatham University — About Us', url: 'https://www.chatham.edu/about-us/' },
      { label: 'Chatham University — Academic Schools & Colleges', url: 'https://www.chatham.edu/academics/colleges/' },
      { label: 'Chatham University — Admission & Aid Overview', url: 'https://www.chatham.edu/admission-and-aid/' },
      { label: 'Chatham University — Undergraduate Admission & Aid', url: 'https://www.chatham.edu/admission-and-aid/undergraduate/' },
      { label: 'Chatham University — Graduate Admission & Aid', url: 'https://www.chatham.edu/admission-and-aid/graduate/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Chatham University admission guide',
      'Chatham Integrated 4+1 degrees',
      'Falk College of Environment Leadership Management',
      'Chatham Pittsburgh graduate health sciences',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'health-profession-majors-usa'],
  },
  {
    slug: 'university-of-illinois-chicago-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UIC Admission Guide: Chicago Colleges, Honors & GPPA',
    descriptionEn:
      'Step-by-step guide to University of Illinois Chicago (UIC) admissions: Common App first-year vs UIC transfer portal, Honors & GPPA deadlines, test-optional SAT/ACT, clinical schools, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Chicago urban research hub', value: 'Public research university in Chicago across 12+ colleges' },
      { label: 'Undergraduate portals', value: 'Common App for freshmen; UIC web application for transfers' },
      { label: 'Special freshman tracks', value: 'Separate optional Honors College and GPPA professional deadlines' },
      { label: 'Testing & English exams', value: 'Test-optional SAT/ACT; TOEFL iBT, IELTS Academic, or PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Chicago colleges, Common App first-year & UIC transfer routes',
        bodyEn:
          'Located near downtown Chicago, Illinois, the University of Illinois Chicago (UIC) spans the College of Engineering, College of Liberal Arts and Sciences, College of Business Administration, College of Architecture, Design, and the Arts, College of Urban Planning and Public Affairs, and a major academic health and law complex comprising Medicine, Nursing, Pharmacy, Dentistry, Applied Health Sciences, Public Health, and Law.\n\nIncoming freshmen apply via the Common Application — noting separate earlier deadlines for the optional Honors College and GPPA dual-admission professional pathways — whereas transfer students submit directly through the UIC web application.',
        sourceUrls: [
          'https://admissions.uic.edu/undergraduate',
          'https://admissions.uic.edu/graduate-professional',
        ],
      },
      {
        headingEn: 'Test-optional undergraduate review, Illinois residency & MAP aid',
        audience: 'domestic',
        bodyEn:
          'UIC conducts test-optional undergraduate review for SAT and ACT scores, evaluating high-school subject preparation, grade trends, and college-specific readiness criteria.\n\nIllinois statutory residency determines in-state tuition rates, and domestic students file the FAFSA to qualify for federal Pell Grants, Illinois Monetary Award Program (MAP) grants, and UIC campus awards.',
        sourceUrls: [
          'https://admissions.uic.edu/undergraduate',
        ],
      },
      {
        headingEn: 'Graduate, clinical health & UIC Law admissions',
        bodyEn:
          'Master’s and PhD applicants apply by department deadline through UIC’s graduate portal (`admissions.uic.edu/graduate-professional`), while professional candidates in Medicine, Dentistry, Pharmacy, Public Health, and Law submit through their respective national centralized application services alongside UIC supplemental steps.',
        sourceUrls: [
          'https://admissions.uic.edu/graduate-professional',
        ],
      },
      {
        headingEn: 'International Flames: ATA translations, TOEFL/IELTS/PTE & I-20',
        audience: 'international',
        bodyEn:
          'International applicants submit attested, sealed secondary or post-secondary academic records — accompanied by ATA-certified English translations where documents are not issued in English — and satisfy UIC’s English-proficiency rules via TOEFL iBT, IELTS Academic, or PTE Academic.\n\nAdmitted F-1 students complete financial verification with UIC’s Office of International Services to receive Form I-20 for visa interviews. Immigration rules change frequently — verify current requirements on admissions.uic.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.uic.edu/undergraduate/requirements-deadlines/international-requirements',
          'https://admissions.uic.edu/graduate-professional',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do first-year and transfer applicants use the same application portal at UIC?',
        answerEn:
          'No. First-year applicants apply to UIC via the Common Application, whereas transfer candidates apply directly through the UIC web application.',
        sourceUrls: [
          'https://admissions.uic.edu/undergraduate',
        ],
      },
      {
        questionEn: 'What translation standard does UIC specify for non-English international transcripts?',
        answerEn:
          'UIC instructs international applicants to pair attested/sealed non-English transcripts with ATA-certified English translations alongside TOEFL iBT, IELTS Academic, or PTE Academic scores.',
        sourceUrls: [
          'https://admissions.uic.edu/undergraduate/requirements-deadlines/international-requirements',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'pte-academic'],
    relatedCollegeSlugs: [
      'university-of-illinois-chicago',
      'university-of-illinois-urbana-champaign',
      'illinois-institute-of-technology',
      'northwestern-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-uiuc',
      'honors-colleges-at-public-universities-guide',
      'dental-and-pharmacy-school-admissions-usa',
    ],
    sources: [
      { label: 'UIC Admissions — Undergraduate, Transfer & Honors/GPPA', url: 'https://admissions.uic.edu/undergraduate' },
      { label: 'UIC Admissions — International Undergraduate Requirements', url: 'https://admissions.uic.edu/undergraduate/requirements-deadlines/international-requirements' },
      { label: 'UIC Admissions — Graduate & Professional Programs', url: 'https://admissions.uic.edu/graduate-professional' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Illinois Chicago admission guide',
      'UIC Common App Honors GPPA',
      'UIC international ATA translation PTE IELTS TOEFL',
      'UIC graduate health professions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'health-profession-majors-usa'],
  },
  {
    slug: 'illinois-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Illinois Tech Admission Guide: Armour, Computing & Kent',
    descriptionEn:
      'Official guide to Illinois Institute of Technology (Illinois Tech) in Chicago: Common App freshmen, Armour Engineering & Computing, Institute of Design, Chicago-Kent Law, GRE, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Bronzeville tech campus', value: 'Private institute of technology in Chicago, Illinois (est. 1890)' },
      { label: 'Core schools', value: 'Armour Engineering, Computing, Architecture, Design, Stuart & Kent Law' },
      { label: 'Undergraduate entry', value: 'Common App (freshmen) or Illinois Tech portal (transfers) + merit aid' },
      { label: 'Testing & language exams', value: 'Check cycle SAT/ACT & GRE waivers; TOEFL iBT, IELTS, or Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Chicago STEM, Architecture, Design & Law faculties since 1890',
        bodyEn:
          'Tracing its roots in Chicago to 1890, Illinois Institute of Technology (Illinois Tech) spans Armour College of Engineering, the College of Computing, the College of Architecture, the Institute of Design, Stuart School of Business, Chicago-Kent College of Law, and Lewis College of Science and Letters.\n\nFirst-year undergraduates apply through the Common Application — while transfer applicants use the Illinois Tech transfer portal — receiving automatic consideration for institutional merit scholarships and optional review for dual-admission pre-health or pre-law pathways.',
        sourceUrls: [
          'https://www.iit.edu/about',
          'https://www.iit.edu/academics',
          'https://www.iit.edu/admissions-aid/undergraduate-admission',
        ],
      },
      {
        headingEn: 'Domestic freshman preparation, testing policy & financial aid',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors verify secondary mathematics and lab-science preparation for engineering, computing, or architecture majors and check Illinois Tech’s current SAT/ACT submission policy on the undergraduate admission page.\n\nU.S. citizens and permanent residents file the FAFSA to pair federal student aid and Illinois state MAP grants (for Illinois residents) with Illinois Tech’s automatic merit scholarship review.',
        sourceUrls: [
          'https://www.iit.edu/admissions-aid/undergraduate-admission',
        ],
      },
      {
        headingEn: '100+ STEM-aligned graduate tracks & Chicago-Kent J.D. via LSAC',
        bodyEn:
          'Master’s and doctoral candidates across engineering, computing, design, science, and Stuart Business apply through Illinois Tech’s Graduate Admission portal (`iit.edu/admissions-aid/graduate-admission`), checking programme-specific GRE requirements or waivers. Juris Doctor (J.D.) applicants to Chicago-Kent College of Law apply through LSAC.',
        sourceUrls: [
          'https://www.iit.edu/academics',
          'https://www.iit.edu/admissions-aid/graduate-admission',
        ],
      },
      {
        headingEn: 'International Scarlet Hawks: 115+ countries, English tests & I-20',
        audience: 'international',
        bodyEn:
          'Enrolling students from more than 115 countries, Illinois Tech reviews overseas secondary or university transcripts alongside TOEFL iBT, IELTS Academic, or Duolingo English Test scores when English proficiency verification is required.\n\nAdmitted students upload financial support documentation to receive Form I-20 for F-1 student visa appointments and STEM OPT-aligned study planning where applicable. Immigration rules evolve — verify current policies on iit.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.iit.edu/admissions-aid/undergraduate-admission',
          'https://www.iit.edu/admissions-aid/graduate-admission',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are undergraduate applicants automatically considered for Illinois Tech merit scholarships?',
        answerEn:
          'Yes. First-year Common App and transfer applicants to Illinois Tech receive automatic consideration for institutional merit scholarships during admission review.',
        sourceUrls: [
          'https://www.iit.edu/admissions-aid/undergraduate-admission',
        ],
      },
      {
        questionEn: 'How do applicants apply to master’s, PhD, and Chicago-Kent J.D. degrees at Illinois Tech?',
        answerEn:
          'Master’s and doctoral candidates apply via Illinois Tech’s Graduate Admission portal (checking departmental GRE rules), whereas Chicago-Kent J.D. candidates apply through LSAC.',
        sourceUrls: [
          'https://www.iit.edu/admissions-aid/graduate-admission',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'gre', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'illinois-institute-of-technology',
      'university-of-illinois-chicago',
      'stevens-institute-of-technology',
      'rensselaer-polytechnic-institute',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-stevens-institute-of-technology',
      'how-to-get-into-rpi',
      'ms-engineering-cs-admissions-funding-usa',
    ],
    sources: [
      { label: 'Illinois Tech — About Illinois Institute of Technology (1890)', url: 'https://www.iit.edu/about' },
      { label: 'Illinois Tech — Colleges & Academic Disciplines', url: 'https://www.iit.edu/academics' },
      { label: 'Illinois Tech — Undergraduate Admission', url: 'https://www.iit.edu/admissions-aid/undergraduate-admission' },
      { label: 'Illinois Tech — Graduate Admission', url: 'https://www.iit.edu/admissions-aid/graduate-admission' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Illinois Institute of Technology admission guide',
      'Illinois Tech Armour Engineering College of Computing',
      'Chicago-Kent Law Institute of Design',
      'Illinois Tech international STEM masters',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'engineering-disciplines-usa'],
  },
  {
    slug: 'university-of-houston-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Houston Admission Guide: ApplyTexas & Cullen',
    descriptionEn:
      'Complete guide to University of Houston (UH) admissions: ApplyTexas vs Common App, class-rank Assured Admission and test-optional tracks, Cullen Engineering, Bauer Business, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Houston research campus', value: 'Public research university in Houston, Texas (est. 1927)' },
      { label: 'Freshman platforms', value: 'ApplyTexas or the Common Application' },
      { label: 'Undergraduate review', value: 'Class-rank Assured Admission plus holistic/test-optional & major rules' },
      { label: 'Postgraduate & testing', value: 'UH Graduate School (check GRE/GMAT waivers); TOEFL/IELTS/Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Houston colleges, Cullen Engineering, Bauer Business & portals',
        bodyEn:
          'Founded in 1927 in Houston, Texas, the University of Houston (UH) confers bachelor’s, master’s, doctoral, and professional degrees across the Cullen College of Engineering, College of Natural Sciences and Mathematics (including the Department of Computer Science), C.T. Bauer College of Business, Conrad N. Hilton College of Global Hospitality Leadership, Gerald D. Hines College of Architecture and Design, UH Law Center, Kathrine G. McGovern College of the Arts, College of Liberal Arts and Social Sciences, and College of Education.\n\nIncoming freshmen submit either ApplyTexas or the Common Application. Alongside university-wide class-rank Assured Admission and test-optional/holistic SAT or ACT review tracks, competitive majors in Cullen Engineering, Bauer Business, and Hines Architecture enforce additional calculus, GPA, or portfolio standards.',
        sourceUrls: [
          'https://www.uh.edu/about/',
          'https://www.uh.edu/academics/colleges-departments/',
          'https://www.uh.edu/undergraduate-admissions/',
        ],
      },
      {
        headingEn: 'Texas class-rank Assured Admission, residency & FAFSA/TASFA',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors compare their high-school class rank against UH’s published Assured Admission chart — deciding whether submitting SAT or ACT scores accelerates assured placement or merit scholarship review, or whether to proceed under test-optional individual review.\n\nTexas residency governs in-state tuition eligibility, and eligible students submit the FAFSA (or Texas state aid forms) ahead of priority dates for federal Pell Grants, TEXAS Grants, and Cougar scholarships.',
        sourceUrls: [
          'https://www.uh.edu/undergraduate-admissions/',
        ],
      },
      {
        headingEn: 'UH Graduate School portals, GRE/GMAT waivers & Fast Track',
        bodyEn:
          'Master’s and PhD applicants file through the UH Graduate School portal (`uh.edu/graduate-school/admissions/`), verifying programme-specific GRE or GMAT requirements, waiver policies, and Fast Track options, while J.D. and clinical candidates apply via their professional school portals.',
        sourceUrls: [
          'https://www.uh.edu/graduate-school/admissions/',
        ],
      },
      {
        headingEn: 'International Cougars: foreign credentials, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International freshman and transfer candidates apply via ApplyTexas or Common App, while postgraduate candidates use the UH Graduate School portal, submitting official foreign transcripts, TOEFL iBT, IELTS Academic, or Duolingo English Test scores, and financial backing statements.\n\nAdmitted students receive Form I-20 after financial verification for F-1 student visa interviews. Visa and SEVIS rules change periodically — confirm current policies on uh.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.uh.edu/undergraduate-admissions/',
          'https://www.uh.edu/graduate-school/admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Assured Admission work for University of Houston freshmen?',
        answerEn:
          'UH publishes class-rank Assured Admission thresholds alongside individual holistic and SAT/ACT test-optional review tracks, with extra major-specific standards for engineering, business, and architecture.',
        sourceUrls: [
          'https://www.uh.edu/undergraduate-admissions/',
        ],
      },
      {
        questionEn: 'Are GRE or GMAT waivers available for University of Houston graduate programmes?',
        answerEn:
          'Several UH master’s and doctoral programmes publish GRE or GMAT waiver policies or Fast Track options; check your specific department on uh.edu/graduate-school/admissions/.',
        sourceUrls: [
          'https://www.uh.edu/graduate-school/admissions/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'gre', 'gmat', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'university-of-houston',
      'university-of-texas-at-dallas',
      'texas-a-and-m-university',
      'university-of-houston-downtown',
    ],
    relatedGuideSlugs: [
      'applytexas-and-texas-automatic-admission-explained',
      'how-to-get-into-ut-dallas',
      'gre-waiver-trends-us-grad-programs',
    ],
    sources: [
      { label: 'University of Houston — About UH (1927)', url: 'https://www.uh.edu/about/' },
      { label: 'University of Houston — Colleges, Schools & Departments', url: 'https://www.uh.edu/academics/colleges-departments/' },
      { label: 'UH — Undergraduate Admissions', url: 'https://www.uh.edu/undergraduate-admissions/' },
      { label: 'UH Graduate School — Admissions', url: 'https://www.uh.edu/graduate-school/admissions/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Houston admission guide',
      'UH ApplyTexas Assured Admission',
      'Cullen College of Engineering Bauer Business',
      'UH Graduate School GRE GMAT waiver',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'university-of-houston-downtown-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UH-Downtown (UHD) Admission Guide: ApplyTexas & Transfers',
    descriptionEn:
      'Bayou-side downtown Houston guide to the University of Houston-Downtown (UHD): ApplyTexas freshman & community-college articulation, Marilyn Davies Business, master’s study, and TOEFL/IELTS.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Buffalo Bayou setting', value: 'Autonomous public university in downtown Houston, Texas' },
      { label: 'Four colleges', value: 'Marilyn Davies Business, Sciences & Tech, Humanities, Public Service' },
      { label: 'Texas entry hub', value: 'ApplyTexas for first-time freshmen and two-year college transfers' },
      { label: 'Language verification', value: 'TOEFL iBT or IELTS Academic alongside foreign credential checks' },
    ],
    sections: [
      {
        headingEn: 'Downtown Houston autonomous UH-System university & ApplyTexas',
        bodyEn:
          'Standing where Buffalo Bayou meets White Oak Bayou on the northern rim of downtown Houston, the University of Houston-Downtown (UHD) is a distinct degree-granting institution — separate from UH main campus — organised around the Marilyn Davies College of Business, the College of Sciences and Technology, the College of Humanities and Social Sciences, and the College of Public Service.\n\nBoth recent high-school graduates and credit-bearing transfer students start on ApplyTexas, selecting UH-Downtown specifically and requesting sealed transcripts from high schools or prior colleges.',
        sourceUrls: [
          'https://www.uhd.edu/about/index.html',
          'https://www.uhd.edu/admissions/index.html',
        ],
      },
      {
        headingEn: 'Gulf Coast two-year college transfers, Texas domicile & aid',
        audience: 'domestic',
        bodyEn:
          'Transferring sophomores and juniors moving from Gulf Coast community colleges into upper-level accounting, supply chain, data/computing, social work, or teacher-prep tracks verify course equivalencies alongside freshman class-rank/GPA review.\n\nTexas statutory residency governs resident tuition tiers, while households submit the FAFSA (or TASFA state aid forms) for Pell Grants, Texas public grants, and Gator scholarships.',
        sourceUrls: [
          'https://www.uhd.edu/admissions/index.html',
        ],
      },
      {
        headingEn: 'Evening, hybrid & full-time master’s cohorts across UHD',
        bodyEn:
          'Applicants to UHD master’s degrees — such as the Marilyn Davies MBA or specialized M.S./M.A. cohorts in Sciences & Technology, Humanities, and Public Service — apply via `uhd.edu/admissions/index.html`, supplying accredited baccalaureate transcripts, résumés, and programme essays.',
        sourceUrls: [
          'https://www.uhd.edu/about/index.html',
          'https://www.uhd.edu/admissions/index.html',
        ],
      },
      {
        headingEn: 'Gator F-1 checklist: credential evaluations, TOEFL/IELTS & I-20',
        audience: 'international',
        bodyEn:
          'Foreign-educated F-1 bachelor’s and master’s entrants follow `uhd.edu/admissions/international/index.html`, arranging course-by-course foreign credential evaluations, official TOEFL iBT or IELTS Academic scores, and liquid financial sponsor statements.\n\nAfter admission and financial clearance, UHD International Admissions issues SEVIS Form I-20 for U.S. embassy F-1 visa interviews. Immigration regulations shift — reconfirm details on uhd.edu and studyinthestates.dhs.gov prior to applying.',
        sourceUrls: [
          'https://www.uhd.edu/admissions/international/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the University of Houston-Downtown a separate institution from UH main campus?',
        answerEn:
          'Yes. UHD is an independent public university in downtown Houston with its own admissions office, ApplyTexas school selection, tuition schedule, and four academic colleges.',
        sourceUrls: [
          'https://www.uhd.edu/about/index.html',
        ],
      },
      {
        questionEn: 'Which English proficiency exams are listed for UHD international applicants?',
        answerEn:
          'UHD lists TOEFL iBT and IELTS Academic alongside foreign credential evaluations and financial support documentation for F-1 applicants.',
        sourceUrls: [
          'https://www.uhd.edu/admissions/international/index.html',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts'],
    relatedCollegeSlugs: [
      'university-of-houston-downtown',
      'university-of-houston',
      'university-of-texas-at-dallas',
      'texas-a-and-m-university',
    ],
    relatedGuideSlugs: [
      'university-of-houston-admission-guide',
      'applytexas-and-texas-automatic-admission-explained',
      'community-college-to-university-transfer',
    ],
    sources: [
      { label: 'University of Houston-Downtown — About UHD & Academic Colleges', url: 'https://www.uhd.edu/about/index.html' },
      { label: 'UHD — Office of Admissions', url: 'https://www.uhd.edu/admissions/index.html' },
      { label: 'UHD — International Admissions', url: 'https://www.uhd.edu/admissions/international/index.html' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Houston Downtown admission guide',
      'UHD ApplyTexas transfer freshman',
      'Marilyn Davies College of Business admissions',
      'UHD international F-1 TOEFL IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-transfer-and-community-college'],
  },
];
