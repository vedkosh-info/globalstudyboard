import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 4A — Dedicated University Admission Guides for USA (Part 1: 22 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const USA_WAVE4A_GUIDES_P1: Guide[] = [
  {
    slug: 'uc-merced-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UC Merced Admission Guide: UC App, STEM & Graduate Division',
    descriptionEn:
      'Complete admissions guide to the University of California, Merced: UC Application first-year and transfer routes, Engineering and Natural Sciences schools, Graduate Division, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'San Joaquin Valley campus', value: 'Public UC research university in Merced, California (opened 2005)' },
      { label: 'Undergraduate application', value: 'Shared University of California (UC) online application — select Merced' },
      { label: 'English proficiency options', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test for freshmen' },
      { label: 'Postgraduate admissions', value: 'UC Merced Graduate Division portal by programme deadline' },
    ],
    sections: [
      {
        headingEn: 'Merced academic schools & University of California application',
        bodyEn:
          'Opened for undergraduate instruction in 2005 in Merced, California, the University of California, Merced organises degree study across the School of Engineering (including Computer Science and Engineering), the School of Natural Sciences, and the School of Social Sciences, Humanities and Arts.\n\nProspective first-year and transfer students apply through the systemwide University of California application and select Merced alongside an intended major. Applicants confirm open intakes and campus filing dates on UC Merced’s dates-and-deadlines calendar before submitting academic history and Personal Insight Questions.',
        sourceUrls: [
          'https://www.ucmerced.edu/history',
          'https://www.ucmerced.edu/academics',
          'https://admissions.ucmerced.edu/apply',
          'https://www.ucmerced.edu/dates-and-deadlines',
        ],
      },
      {
        headingEn: 'California resident preparation, transfer pathways & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Domestic freshmen complete the UC college-preparatory subject pattern, while California Community College and inter-campus transfer applicants align lower-division major preparation published on UC Merced’s transfer requirements page prior to entry.\n\nTuition and cost-of-attendance schedules distinguish California residents from non-residents. U.S. citizens, permanent residents, and eligible California students apply for federal Pell Grants, Cal Grants, and institutional scholarships through the FAFSA or California Dream Act application.',
        sourceUrls: [
          'https://admissions.ucmerced.edu/transfer/requirements',
          'https://financialaid.ucmerced.edu/cost-attendance',
          'https://admission.universityofcalifornia.edu/campuses-majors/merced/first-year-admit-data.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate Division master’s & doctoral research admissions',
        bodyEn:
          'Master’s and PhD applicants apply directly through the UC Merced Graduate Division online portal rather than the undergraduate UC application. Each interdisciplinary graduate group and engineering or science department sets its own deadlines, faculty advisor matching expectations, statement prompts, and academic transcript requirements.',
        sourceUrls: [
          'https://graduatedivision.ucmerced.edu/admissions/prospective-students/apply-now/requirements',
          'https://www.ucmerced.edu/academics',
        ],
      },
      {
        headingEn: 'International Bobcats: overseas coursework, English exams & Form I-20',
        audience: 'international',
        bodyEn:
          'Applicants educated outside the United States enter secondary and post-secondary grades in the UC application using their home grading scale without self-converting GPAs. First-year applicants required to document English proficiency can submit TOEFL iBT, IELTS Academic, or the Duolingo English Test, while Graduate Division candidates follow graduate English-proficiency and certified-translation rules.\n\nAdmitted international students pay non-resident supplemental tuition and submit financial verification to receive Form I-20 for F-1 visa processing. Rules change frequently — verify current SEVIS and visa instructions on admissions.ucmerced.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.ucmerced.edu/international/requirements',
          'https://admissions.ucmerced.edu/international/english-language-proficiency',
          'https://graduatedivision.ucmerced.edu/admissions/prospective-students/apply-now/international-applicants',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests does UC Merced accept for first-year admission?',
        answerEn:
          'UC Merced accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test as first-year English-proficiency options when prior English-medium schooling does not waive testing.',
        sourceUrls: ['https://admissions.ucmerced.edu/international/english-language-proficiency'],
      },
      {
        questionEn: 'Where do master’s and PhD applicants submit UC Merced applications?',
        answerEn:
          'Postgraduate candidates apply through the UC Merced Graduate Division portal, checking both the Graduate Division checklist and their specific graduate programme’s requirements.',
        sourceUrls: ['https://graduatedivision.ucmerced.edu/admissions/prospective-students/apply-now/requirements'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['uc-merced', 'uc-riverside', 'uc-santa-cruz', 'uc-davis'],
    relatedGuideSlugs: [
      'university-of-california-system-and-application-guide',
      'how-to-get-into-a-uc-campus',
      'uc-transfer-admission-guarantee-tag-explained',
    ],
    sources: [
      { label: 'UC Merced — Campus History and Opening (2005)', url: 'https://www.ucmerced.edu/history' },
      { label: 'UC Merced — Academic Schools and Programmes', url: 'https://www.ucmerced.edu/academics' },
      { label: 'UC Merced Admissions — How to Apply', url: 'https://admissions.ucmerced.edu/apply' },
      { label: 'UC Merced — Application Dates and Deadlines', url: 'https://www.ucmerced.edu/dates-and-deadlines' },
      { label: 'UC Merced Admissions — Transfer Requirements', url: 'https://admissions.ucmerced.edu/transfer/requirements' },
      { label: 'UC Merced Admissions — International Requirements', url: 'https://admissions.ucmerced.edu/international/requirements' },
      { label: 'UC Merced Admissions — Undergraduate English Language Proficiency', url: 'https://admissions.ucmerced.edu/international/english-language-proficiency' },
      { label: 'UC Merced Graduate Division — Prospective Student Requirements', url: 'https://graduatedivision.ucmerced.edu/admissions/prospective-students/apply-now/requirements' },
      { label: 'UC Merced Graduate Division — International Applicants', url: 'https://graduatedivision.ucmerced.edu/admissions/prospective-students/apply-now/international-applicants' },
      { label: 'UC Merced Financial Aid — Cost of Attendance', url: 'https://financialaid.ucmerced.edu/cost-attendance' },
      { label: 'UC Admissions — Merced First-Year Admit Data', url: 'https://admission.universityofcalifornia.edu/campuses-majors/merced/first-year-admit-data.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UC Merced admission guide', 'University of California Merced international admission', 'UC Merced Graduate Division', 'UC Merced engineering admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'auburn-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Auburn University Admission Guide: Ginn, Harbert & Grad',
    descriptionEn:
      'Step-by-step admissions guide to Auburn University in Alabama: Common App and Auburn first-year rounds, Ginn Engineering, Harbert Business, Graduate School, PharmD/DVM tracks, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & status', value: 'Public land-grant research university in Auburn, Alabama' },
      { label: 'First-year portals', value: 'Auburn institutional application or the Common App' },
      { label: 'Testing & English', value: 'Entry-year SAT/ACT policy; TOEFL iBT, IELTS Academic, or PTE Academic' },
      { label: 'Advanced degrees', value: 'Graduate School master’s/doctoral programmes plus PharmD and DVM' },
    ],
    sections: [
      {
        headingEn: 'Auburn colleges, Ginn Engineering & first-year application rounds',
        bodyEn:
          'Located in Auburn, Alabama, Auburn University spans the Samuel Ginn College of Engineering, the Raymond J. Harbert College of Business, the College of Agriculture, the College of Architecture, Design & Construction, the College of Sciences and Mathematics, the College of Liberal Arts, the College of Education, the College of Nursing, the Harrison College of Pharmacy, and the College of Veterinary Medicine.\n\nIncoming freshmen apply through Auburn’s own online application or the Common App across published Early Action and Regular Decision rounds. Applicants confirm Auburn’s current entry-year SAT and ACT policy on the freshman admissions page before filing official high-school transcripts.',
        sourceUrls: [
          'https://bulletin.auburn.edu/undergraduate/',
          'https://auburn.edu/admissions/prospective-students/freshmen/index.php',
          'https://ir.auburn.edu/common-data-set/2025/section-c.php',
        ],
      },
      {
        headingEn: 'Alabama resident vs non-resident tuition, merit timelines & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Auburn publishes distinct cost-of-attendance estimates for Alabama residents and out-of-state undergraduates, and first-year merit scholarship consideration is tied to meeting priority admission and scholarship deadlines in the autumn of senior year.\n\nU.S. citizens and eligible non-citizens file the FAFSA alongside Auburn’s financial-aid dates to be evaluated for federal grants, loans, work-study, and need-informed institutional support.',
        sourceUrls: [
          'https://www.auburn.edu/administration/finaid/cost/estimates.php',
          'https://auburn.edu/admissions/prospective-students/freshmen/index.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s, PhD & PharmD / Veterinary Medicine tracks',
        bodyEn:
          'Master’s and research-doctorate candidates apply through the Auburn University Graduate School according to departmental requirements for transcripts, recommendations, and programme-specific entrance tests. Professional-practice applicants targeting the Harrison College of Pharmacy (PharmD) or the College of Veterinary Medicine (DVM) follow centralized professional-cas and college-level admissions schedules published in the Auburn Bulletin.',
        sourceUrls: [
          'https://bulletin.auburn.edu/thegraduateschool/graduatedegreesoffered/',
          'https://bulletin.auburn.edu/undergraduate/',
        ],
      },
      {
        headingEn: 'International Tigers: English proficiency, overseas records & F-1 visas',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants follow Auburn’s dedicated international freshman or transfer instructions, submitting certified academic transcripts and demonstrating English proficiency through TOEFL iBT, IELTS Academic, or PTE Academic where required.\n\nAfter admission, international students provide financial-support documentation covering non-resident tuition and living estimates to obtain Form I-20 for F-1 student visa issuance. Rules change frequently — verify current requirements on auburn.edu and official U.S. government guidance at studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://auburn.edu/admissions/prospective-students/international/index.php',
          'https://www.auburn.edu/administration/finaid/cost/estimates.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can first-year applicants apply to Auburn University through the Common App?',
        answerEn:
          'Yes. Prospective freshmen may submit either Auburn University’s institutional application or the Common App, checking the freshman page for Early Action, scholarship, and Regular Decision dates.',
        sourceUrls: ['https://auburn.edu/admissions/prospective-students/freshmen/index.php'],
      },
      {
        questionEn: 'Which English-proficiency exams are accepted for international undergraduate entry at Auburn?',
        answerEn:
          'Auburn’s international undergraduate admissions guidance lists TOEFL iBT, IELTS Academic, and PTE Academic among accepted English-language proficiency options.',
        sourceUrls: ['https://auburn.edu/admissions/prospective-students/international/index.php'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'pte-academic'],
    relatedCollegeSlugs: ['auburn-university', 'university-of-alabama', 'university-of-alabama-at-birmingham'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Auburn University Bulletin — Undergraduate Colleges and Programmes', url: 'https://bulletin.auburn.edu/undergraduate/' },
      { label: 'Auburn Admissions — Prospective Freshmen', url: 'https://auburn.edu/admissions/prospective-students/freshmen/index.php' },
      { label: 'Auburn Admissions — International Undergraduate Students', url: 'https://auburn.edu/admissions/prospective-students/international/index.php' },
      { label: 'Auburn Bulletin — Graduate Degrees Offered', url: 'https://bulletin.auburn.edu/thegraduateschool/graduatedegreesoffered/' },
      { label: 'Auburn Financial Aid — Cost and Affordability Estimates', url: 'https://www.auburn.edu/administration/finaid/cost/estimates.php' },
      { label: 'Auburn Institutional Research — 2025 Common Data Set Section C', url: 'https://ir.auburn.edu/common-data-set/2025/section-c.php' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Auburn University admission guide', 'Samuel Ginn College of Engineering admissions', 'Harbert College of Business', 'Auburn international admissions'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'university-of-alabama-at-birmingham-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UAB Admission Guide: Heersink Health, Collat & Engineering',
    descriptionEn:
      'Admissions guide to the University of Alabama at Birmingham (UAB): freshman and transfer routes, Heersink Medicine and health schools, Collat Business, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Urban medical & R1 hub', value: 'Public research university and academic health centre in Birmingham, Alabama' },
      { label: 'Undergraduate entry', value: 'UAB freshman and transfer admissions portals with rolling/priority dates' },
      { label: 'International English options', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Graduate & clinical tracks', value: 'UAB Graduate School plus Medicine, Dentistry, Optometry & Nursing' },
    ],
    sections: [
      {
        headingEn: 'Birmingham campus schools: Arts & Sciences, Engineering, Collat & Health',
        bodyEn:
          'Situated in Birmingham, Alabama, the University of Alabama at Birmingham (UAB) combines undergraduate, graduate, and clinical study across the College of Arts and Sciences, the School of Engineering, the Collat School of Business, the School of Education and Human Sciences, the Heersink School of Medicine, the School of Dentistry, the School of Optometry, the School of Nursing, the School of Public Health, and the School of Health Professions.\n\nFirst-time freshmen apply through UAB’s undergraduate admissions workflow, submitting official high-school transcripts and checking UAB’s freshman admissions page for test-optional or score-submission pathways and honours/pre-nursing prerequisites.',
        sourceUrls: [
          'https://www.uab.edu/home/academics-at-uab',
          'https://www.uab.edu/admissions/apply/freshman',
        ],
      },
      {
        headingEn: 'Alabama in-state tuition, community-college transfers & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'UAB assesses separate tuition rates for Alabama residents and out-of-state students, while transfer applicants use UAB’s transfer credit equivalency resources to map prior post-secondary coursework.\n\nDomestic applicants complete the FAFSA alongside UAB’s cost-and-aid schedule for federal Pell Grants, Direct Loans, work-study, and merit or departmental scholarships.',
        sourceUrls: [
          'https://www.uab.edu/cost-aid/',
          'https://www.uab.edu/admissions/apply/freshman',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UAB Graduate School vs Medicine, Dentistry & Optometry admissions',
        bodyEn:
          'Master’s and PhD applicants in biomedical sciences, engineering, computing, public health, and business apply through the UAB Graduate School according to programme-level deadlines and credential rules. First-professional clinical degrees in the Heersink School of Medicine (MD), School of Dentistry (DMD), and School of Optometry (OD) operate separate centralized application services and interview cycles.',
        sourceUrls: [
          'https://www.uab.edu/graduate/',
          'https://www.uab.edu/home/academics-at-uab',
        ],
      },
      {
        headingEn: 'International Blazers: English proficiency, English-translated records & I-20',
        audience: 'international',
        bodyEn:
          'International freshmen submit an online application, official English-language transcripts, and proof of English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test unless exempted by qualifying English-medium education. Applicants already studying in the United States also upload current immigration documentation.\n\nAdmitted F-1 candidates verify financial resources against UAB’s cost-of-attendance figures to obtain Form I-20. Rules change frequently — verify current immigration and admission steps on uab.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.uab.edu/admissions/apply/international',
          'https://www.uab.edu/admissions/apply/international/freshman',
          'https://www.uab.edu/cost-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are listed for international freshmen applying to UAB?',
        answerEn:
          'UAB’s international freshman instructions accept TOEFL iBT, IELTS Academic, and the Duolingo English Test as proof of English proficiency.',
        sourceUrls: ['https://www.uab.edu/admissions/apply/international/freshman'],
      },
      {
        questionEn: 'How are research master’s/PhD and clinical MD/DMD applications separated at UAB?',
        answerEn:
          'Research master’s and doctoral candidates apply via the UAB Graduate School, while MD, DMD, and OD candidates apply through their respective professional schools and national application services.',
        sourceUrls: ['https://www.uab.edu/graduate/', 'https://www.uab.edu/home/academics-at-uab'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test', 'mcat', 'dat'],
    relatedCollegeSlugs: ['university-of-alabama-at-birmingham', 'university-of-alabama', 'auburn-university'],
    relatedGuideSlugs: ['us-f1-student-visa-guide', 'fafsa-explained-how-to-apply', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'UAB — Academics, Schools and Colleges Overview', url: 'https://www.uab.edu/home/academics-at-uab' },
      { label: 'UAB Undergraduate Admissions — Freshman Applicants', url: 'https://www.uab.edu/admissions/apply/freshman' },
      { label: 'UAB Undergraduate Admissions — International Applicants', url: 'https://www.uab.edu/admissions/apply/international' },
      { label: 'UAB Undergraduate Admissions — International Freshman Requirements', url: 'https://www.uab.edu/admissions/apply/international/freshman' },
      { label: 'UAB Graduate School — Admissions Overview', url: 'https://www.uab.edu/graduate/' },
      { label: 'UAB — Cost and Aid Overview', url: 'https://www.uab.edu/cost-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UAB admission guide', 'University of Alabama at Birmingham admissions', 'UAB Heersink School of Medicine', 'UAB international freshman'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'university-of-alaska-anchorage-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Alaska Anchorage (UAA) Admission Guide',
    descriptionEn:
      'Admissions guide to the University of Alaska Anchorage (UAA): open-access associate and bachelor’s routes, Engineering and Health colleges, Graduate School, WUE tuition, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus network', value: 'Public university in Anchorage, Alaska, with community campuses statewide' },
      { label: 'Degree span', value: 'Occupational certificates, associate, bachelor’s, master’s & doctoral tracks' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Postgraduate entry', value: 'UAA Graduate School application by individual programme deadline' },
    ],
    sections: [
      {
        headingEn: 'Anchorage colleges, associate-to-bachelor’s pathways & admissions',
        bodyEn:
          'Based in Anchorage with community campuses on the Kenai Peninsula, Kodiak, Matanuska-Susitna, and Prince William Sound, the University of Alaska Anchorage (UAA) organises instruction across the College of Arts and Sciences, the College of Engineering, the College of Health, the School of Education, and its business and technical divisions.\n\nUAA offers both two-year associate degrees and four-year bachelor’s programmes through its central undergraduate admissions portal. Selective professional and clinical majors — such as nursing and upper-division engineering — require secondary departmental screening beyond general university admission.',
        sourceUrls: [
          'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/',
          'https://www.uaa.alaska.edu/admissions/',
        ],
      },
      {
        headingEn: 'Alaska resident tuition, WUE regional eligibility & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'UAA distinguishes Alaska resident tuition from non-resident rates, and eligible undergraduates from participating Western Interstate Commission for Higher Education states can verify Western Undergraduate Exchange (WUE) consideration on UAA’s admissions and financial-aid pages.\n\nU.S. citizens and permanent residents complete the FAFSA to qualify for federal student aid, Alaska Performance Scholarship or Alaska Education Grant programmes (for state residents), and UAA institutional scholarships.',
        sourceUrls: [
          'https://www.uaa.alaska.edu/students/financial-aid/',
          'https://www.uaa.alaska.edu/admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UAA Graduate School master’s, doctoral & professional degrees',
        bodyEn:
          'Candidates pursuing master’s, graduate-certificate, research-doctorate, or professional health degrees apply through the UAA Graduate School. Each graduate department sets its own prerequisite coursework, GPA expectations, recommendation letters, and intake availability (fall-only vs fall/spring admission).',
        sourceUrls: [
          'https://www.uaa.alaska.edu/academics/graduate-school/',
          'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/',
        ],
      },
      {
        headingEn: 'International Seawolves: English tests, F-1 campus rules & Form I-20',
        audience: 'international',
        bodyEn:
          'International applicants seeking F-1 status follow UAA’s international admissions checklist, submitting official transcripts, credential evaluations where required, and proof of English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic. Note that F-1 visa holders must enrol in qualifying in-person Anchorage degree programmes that meet federal full-course-of-study rules.\n\nFinancial documentation covering tuition and Anchorage living expenses is required before UAA issues Form I-20. Rules change frequently — verify current deadlines and SEVIS requirements on uaa.alaska.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.uaa.alaska.edu/admissions/apply/international.cshtml',
          'https://www.uaa.alaska.edu/students/financial-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency tests are accepted by UAA for international admission?',
        answerEn:
          'UAA’s international admissions page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic when English proficiency documentation is required.',
        sourceUrls: ['https://www.uaa.alaska.edu/admissions/apply/international.cshtml'],
      },
      {
        questionEn: 'Does the University of Alaska Anchorage award both associate and bachelor’s degrees?',
        answerEn:
          'Yes. UAA awards associate, bachelor’s, master’s, doctoral, and professional credentials across its Anchorage campus and regional community campuses.',
        sourceUrls: ['https://www.uaa.alaska.edu/admissions/', 'https://www.uaa.alaska.edu/academics/graduate-school/'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-alaska-anchorage', 'university-of-alaska-fairbanks', 'university-of-alaska-southeast'],
    relatedGuideSlugs: ['university-of-alaska-fairbanks-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'UAA Office of Academic Affairs — Academic Colleges and Schools', url: 'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/' },
      { label: 'UAA Admissions — Apply to UAA', url: 'https://www.uaa.alaska.edu/admissions/' },
      { label: 'UAA Admissions — International Student Requirements', url: 'https://www.uaa.alaska.edu/admissions/apply/international.cshtml' },
      { label: 'UAA — Graduate School Overview', url: 'https://www.uaa.alaska.edu/academics/graduate-school/' },
      { label: 'UAA — Office of Financial Aid', url: 'https://www.uaa.alaska.edu/students/financial-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UAA admission guide', 'University of Alaska Anchorage admissions', 'UAA international students', 'study in Anchorage Alaska'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'university-of-alaska-southeast-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Alaska Southeast (UAS) Juneau Admission Guide',
    descriptionEn:
      'Admissions guide to the University of Alaska Southeast (UAS) in Juneau: associate, bachelor’s and master’s programmes, Alaska Unlocked tuition, TOEFL/IELTS rules, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Coastal campuses', value: 'Public university headquartered in Juneau with Sitka and Ketchikan campuses' },
      { label: 'Degree levels', value: 'Associate, bachelor’s, and master’s degrees (especially education & marine/environmental)' },
      { label: 'Testing & English', value: 'Test-optional undergraduate review; TOEFL iBT or IELTS Academic for international entry' },
      { label: 'Tuition initiative', value: 'Alaska Unlocked in-state equivalent tuition programme for eligible out-of-state students' },
    ],
    sections: [
      {
        headingEn: 'Juneau coastal campus, academic schools & test-optional entry',
        bodyEn:
          'Headquartered along Auke Lake in Juneau with regional campuses in Ketchikan and Sitka, the University of Alaska Southeast (UAS) structures academic instruction across the School of Arts & Sciences, the School of Education, and the School of Career Education.\n\nProspective associate and bachelor’s applicants apply through the UAS online application portal, selecting their campus and degree level. Undergraduate review is test-optional for SAT and ACT scores, though placement assessments or transcripts may be used for mathematics and writing course placement.',
        sourceUrls: [
          'https://uas.alaska.edu/contacts/departments.html',
          'https://uas.alaska.edu/apply/',
        ],
      },
      {
        headingEn: 'Alaska resident rates, Alaska Unlocked tuition & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Alongside standard Alaska resident tuition, UAS administers the Alaska Unlocked initiative, allowing eligible out-of-state undergraduates studying on campus in Southeast Alaska to qualify for resident-equivalent tuition rates under published programme rules.\n\nDomestic degree-seeking students submit the FAFSA to access federal Pell Grants, Direct Loans, state of Alaska awards for residents, and UAS institutional scholarships.',
        sourceUrls: [
          'https://uas.alaska.edu/financial_aid/ak-unlocked.html',
          'https://uas.alaska.edu/apply/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Associate technical tracks & School of Education master’s degrees',
        bodyEn:
          'UAS serves three credential tiers — associate degrees and workforce certificates through the School of Career Education, liberal-arts and marine/environmental bachelor’s degrees in the School of Arts & Sciences, and master’s degrees and teacher licensure endorsements through the Alaska College of Education / UAS School of Education. UAS does not confer doctoral degrees; master’s applicants submit official bachelor’s transcripts and educator-programme materials through the UAS admissions portal.',
        sourceUrls: [
          'https://uas.alaska.edu/contacts/departments.html',
          'https://uas.alaska.edu/apply/',
        ],
      },
      {
        headingEn: 'International applicants: Juneau F-1 eligibility, TOEFL/IELTS & I-20',
        audience: 'international',
        bodyEn:
          'International students applying for F-1 student status follow UAS’s step-by-step international admission checklist, submitting official evaluated academic records, passport documentation, and TOEFL iBT or IELTS Academic scores when English is not their native language. Because F-1 regulations require full-time in-person study, international applicants confirm that their chosen UAS major is offered residentially on the Juneau campus rather than purely online.\n\nFinancial-support verification is required prior to Form I-20 issuance. Rules change frequently — verify current international deadlines and F-1 rules on uas.alaska.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://uas.alaska.edu/apply/steps/international.html',
          'https://uas.alaska.edu/financial_aid/ak-unlocked.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree levels are offered at the University of Alaska Southeast?',
        answerEn:
          'UAS confers associate, bachelor’s, and master’s degrees (alongside occupational endorsements and certificates); it does not award doctoral degrees.',
        sourceUrls: ['https://uas.alaska.edu/apply/', 'https://uas.alaska.edu/contacts/departments.html'],
      },
      {
        questionEn: 'Which English-language exams does UAS list for international admission?',
        answerEn:
          'UAS’s international application steps specify TOEFL iBT or IELTS Academic scores for non-native English speakers.',
        sourceUrls: ['https://uas.alaska.edu/apply/steps/international.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['university-of-alaska-southeast', 'university-of-alaska-fairbanks', 'university-of-alaska-anchorage'],
    relatedGuideSlugs: ['university-of-alaska-fairbanks-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'UAS — Academic Schools and Departments Directory', url: 'https://uas.alaska.edu/contacts/departments.html' },
      { label: 'UAS Admissions — Apply to UAS', url: 'https://uas.alaska.edu/apply/' },
      { label: 'UAS Admissions — International Student Steps', url: 'https://uas.alaska.edu/apply/steps/international.html' },
      { label: 'UAS Financial Aid — Alaska Unlocked Tuition Initiative', url: 'https://uas.alaska.edu/financial_aid/ak-unlocked.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UAS Juneau admission guide', 'University of Alaska Southeast admissions', 'Alaska Unlocked tuition', 'UAS international students'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'university-of-arizona-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Arizona Admission Guide: Tucson, Eller & Optics',
    descriptionEn:
      'Complete admissions guide to the University of Arizona in Tucson: Common App and Wildcat first-year entry, Wyant Optical Sciences, Eller Management, Graduate College, Law/MD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Flagship campus', value: 'Public land-grant R1 research university in Tucson, Arizona' },
      { label: 'First-year portals', value: 'Common App or University of Arizona online application' },
      { label: 'English exam options', value: 'TOEFL iBT, IELTS Academic, Duolingo, PTE Academic, or C1 Advanced' },
      { label: 'Graduate & professional', value: 'Graduate College plus Tucson/Phoenix MD, Rogers Law (JD), PharmD & DVM' },
    ],
    sections: [
      {
        headingEn: 'Tucson colleges, Wyant Optical Sciences, Eller & first-year entry',
        bodyEn:
          'Located in Tucson, Arizona, the University of Arizona spans the College of Engineering, the College of Information Science, the Wyant College of Optical Sciences, the College of Science, the Eller College of Management, the College of Architecture, Planning & Landscape Architecture, the James E. Rogers College of Law, the Colleges of Medicine in Tucson and Phoenix, the R. Ken Coit College of Pharmacy, the College of Veterinary Medicine, the College of Nursing, the College of Humanities, and the College of Education.\n\nFirst-year applicants apply via the Common App or Arizona’s institutional application, reporting core secondary coursework across Arizona Board of Regents competency subjects and checking entry-year SAT/ACT score use for admission or merit awards.',
        sourceUrls: [
          'https://www.arizona.edu/academics/colleges-schools',
          'https://www.arizona.edu/admissions/undergraduate/first-year',
        ],
      },
      {
        headingEn: 'Arizona resident vs non-resident tuition, merit tables & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Tuition and aid schedules differentiate Arizona residents from non-resident undergraduates, and first-year merit scholarship review relies on unweighted core coursework and timely admission filing.\n\nU.S. citizens and permanent residents file the FAFSA to combine federal Pell Grants, Direct Loans, and Arizona institutional aid.',
        sourceUrls: [
          'https://www.arizona.edu/admissions/undergraduate/tuition-aid',
          'https://www.arizona.edu/admissions/undergraduate/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate College degrees vs Law, Medicine, Pharmacy & Veterinary entry',
        bodyEn:
          'Master’s and PhD applicants apply through the University of Arizona Graduate College portal, where individual departments set deadlines, GRE/GMAT policies, and higher English thresholds for graduate assistantships. Candidates for the JD (Rogers College of Law), MD (Tucson or Phoenix), PharmD, or DVM apply through the respective national professional-school application systems and college admissions offices.',
        sourceUrls: [
          'https://www.arizona.edu/admissions/graduate',
          'https://www.arizona.edu/academics/colleges-schools',
        ],
      },
      {
        headingEn: 'International Wildcats: five English exam options, transcripts & F-1 visas',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants submit official secondary/university records in their original language with English translations, and satisfy English proficiency through TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced (noting higher minimums for direct entry to select colleges such as Engineering, Nursing, or Eller).\n\nAdmitted international students submit a Financial Guarantee Form to receive Form I-20 for F-1 visa processing. Rules change frequently — verify current requirements on arizona.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.arizona.edu/admissions/undergraduate/international',
          'https://www.arizona.edu/admissions/undergraduate/tuition-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency tests are accepted for University of Arizona undergraduate admission?',
        answerEn:
          'Arizona’s international undergraduate admissions page accepts TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced, with higher score expectations for select competitive colleges.',
        sourceUrls: ['https://www.arizona.edu/admissions/undergraduate/international'],
      },
      {
        questionEn: 'Can first-year applicants apply to the University of Arizona using Common App?',
        answerEn:
          'Yes. Incoming freshmen can submit either the Common App or the University of Arizona’s own online application.',
        sourceUrls: ['https://www.arizona.edu/admissions/undergraduate/first-year'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['university-of-arizona', 'arizona-state-university', 'northern-arizona-university'],
    relatedGuideSlugs: ['how-to-get-into-arizona-state-university', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'University of Arizona — Colleges and Schools', url: 'https://www.arizona.edu/academics/colleges-schools' },
      { label: 'University of Arizona — First-Year Undergraduate Admissions', url: 'https://www.arizona.edu/admissions/undergraduate/first-year' },
      { label: 'University of Arizona — International Undergraduate Admissions', url: 'https://www.arizona.edu/admissions/undergraduate/international' },
      { label: 'University of Arizona — Graduate Admissions', url: 'https://www.arizona.edu/admissions/graduate' },
      { label: 'University of Arizona — Tuition and Financial Aid', url: 'https://www.arizona.edu/admissions/undergraduate/tuition-aid' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Arizona admission guide', 'Eller College of Management admissions', 'Wyant College of Optical Sciences', 'UArizona international admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'northern-arizona-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Northern Arizona University (NAU) Flagstaff Admission Guide',
    descriptionEn:
      'Admissions guide to Northern Arizona University (NAU) in Flagstaff: core coursework review, Sanghi Engineering, Franke Business, Forestry, WUE tuition, Graduate Studies, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Mountain campus', value: 'Public research university in Flagstaff, Arizona, plus statewide/online sites' },
      { label: 'Undergraduate review', value: 'Core high-school competency coursework via NAU’s first-year portal' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Graduate & doctoral', value: 'Office of Graduate and Professional Studies master’s, PhD & clinical doctorates' },
    ],
    sections: [
      {
        headingEn: 'Flagstaff academic colleges, Sanghi Engineering & Franke Business',
        bodyEn:
          'Located at high elevation in Flagstaff, Arizona, Northern Arizona University (NAU) delivers degree programmes through The Steve Sanghi College of Engineering, The W. A. Franke College of Business, the College of the Environment, Forestry, and Natural Sciences, the College of Health and Human Services, the Maria and Steve Sanghi College of Nursing, the College of Education, the College of Social and Behavioral Sciences, and the College of Arts and Letters.\n\nFirst-year applicants apply online through NAU’s undergraduate portal and self-report or submit secondary-school coursework across the 16 Arizona core academic subjects, checking NAU’s first-year page for optional SAT/ACT submission.',
        sourceUrls: [
          'https://nau.edu/undergraduate-degrees/',
          'https://nau.edu/how-to-apply/first-year/',
        ],
      },
      {
        headingEn: 'Arizona resident tuition, WUE regional rates & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'NAU publishes distinct tuition schedules for Arizona residents, Western Undergraduate Exchange (WUE) qualifying students from Western partner states, and out-of-state enrollees.\n\nDomestic applicants submit the FAFSA alongside NAU priority dates to be considered for federal student aid, Arizona state grants, and Lumberjack / merit tuition scholarships.',
        sourceUrls: [
          'https://nau.edu/financial-aid/',
          'https://nau.edu/how-to-apply/first-year/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Office of Graduate and Professional Studies master’s & doctoral tracks',
        bodyEn:
          'Master’s, research-doctorate (PhD/EdD), and clinical professional-doctorate (such as Doctor of Physical Therapy or Occupational Therapy) applicants apply through NAU’s Office of Graduate and Professional Studies, observing programme-specific deadlines, prerequisite courses, and clinical/faculty review requirements.',
        sourceUrls: [
          'https://nau.edu/office-graduate-professional-studies/',
          'https://nau.edu/undergraduate-degrees/',
        ],
      },
      {
        headingEn: 'International Lumberjacks: English tests, transcript rules & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow NAU’s international application steps, uploading official academic transcripts and demonstrating English proficiency through TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nAdmitted students submit a passport copy and financial guarantee documentation to receive Form I-20 for F-1 student visa interviews. Rules change frequently — verify current requirements on nau.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://nau.edu/how-to-apply/international/apply-steps/',
          'https://nau.edu/financial-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language exams are accepted for international admission at NAU?',
        answerEn:
          'NAU’s international admission steps accept TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://nau.edu/how-to-apply/international/apply-steps/'],
      },
      {
        questionEn: 'Where do graduate and clinical-doctorate candidates apply at Northern Arizona University?',
        answerEn:
          'Postgraduate candidates apply through NAU’s Office of Graduate and Professional Studies according to their target department’s deadline and prerequisite checklist.',
        sourceUrls: ['https://nau.edu/office-graduate-professional-studies/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['northern-arizona-university', 'arizona-state-university', 'university-of-arizona'],
    relatedGuideSlugs: ['how-to-get-into-arizona-state-university', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'NAU — Undergraduate Degrees and Academic Colleges', url: 'https://nau.edu/undergraduate-degrees/' },
      { label: 'NAU Admissions — First-Year Application Steps', url: 'https://nau.edu/how-to-apply/first-year/' },
      { label: 'NAU Admissions — International Application Steps', url: 'https://nau.edu/how-to-apply/international/apply-steps/' },
      { label: 'NAU — Office of Graduate and Professional Studies', url: 'https://nau.edu/office-graduate-professional-studies/' },
      { label: 'NAU — Office of Scholarships and Financial Aid', url: 'https://nau.edu/financial-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NAU admission guide', 'Northern Arizona University Flagstaff admissions', 'Franke College of Business NAU', 'NAU international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'arkansas-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Arkansas State University (A-State) Jonesboro Admission Guide',
    descriptionEn:
      'Admissions guide to Arkansas State University (A-State) in Jonesboro: associate and bachelor’s entry, Neil Griffin Business, Beck Sciences, Graduate School, and international F-1 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus', value: 'Public research university in Jonesboro, Arkansas' },
      { label: 'Degree levels', value: 'Associate, bachelor’s, master’s, research-doctorate & professional degrees' },
      { label: 'Testing & English', value: 'Entry-year ACT/SAT policy; TOEFL iBT, IELTS Academic, Duolingo, or PTE Academic' },
      { label: 'Academic structure', value: 'Griffin Business, Beck Sciences, Engineering & CS, Agriculture, Nursing & Grad School' },
    ],
    sections: [
      {
        headingEn: 'Jonesboro academic colleges, Griffin Business & undergraduate entry',
        bodyEn:
          'Located in Jonesboro, Arkansas, Arkansas State University (A-State) organises degree programmes across the Neil Griffin College of Business, the Beck College of Sciences & Mathematics, Engineering & Computer Science, Agriculture, Nursing & Health Professions, Education & Behavioral Science, and Liberal Arts & Communication.\n\nFirst-time freshmen and associate-degree seekers apply through A-State’s undergraduate admissions portal, submitting high-school transcripts and checking entry-year ACT/SAT requirements for general admission, placement, and institutional scholarships.',
        sourceUrls: [
          'https://www.astate.edu/academics/',
          'https://www.astate.edu/admissions-and-aid/undergraduate-admissions/',
        ],
      },
      {
        headingEn: 'Arkansas resident tuition, regional rates & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'A-State publishes separate tuition and mandatory fee schedules for Arkansas residents and out-of-state students, alongside merit scholarship tiers tied to secondary GPA and test scores where applicable.\n\nU.S. citizens and permanent residents submit the FAFSA to access federal Pell Grants, Direct Loans, Arkansas Academic Challenge Scholarships (for eligible state residents), and institutional aid.',
        sourceUrls: [
          'https://www.astate.edu/admissions-and-aid/tuition-and-fees/',
          'https://www.astate.edu/admissions-and-aid/undergraduate-admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s, doctoral & professional health pathways',
        bodyEn:
          'Postgraduate candidates pursuing master’s, specialist, research-doctorate, or clinical professional degrees apply through A-State’s Graduate School and programme-specific admissions workflows, providing official collegiate transcripts and any required entrance test scores or clinical licensure prerequisites.',
        sourceUrls: [
          'https://www.astate.edu/academics/',
          'https://www.astate.edu/admissions-and-aid/tuition-and-fees/',
        ],
      },
      {
        headingEn: 'International Red Wolves: English exams, bank statements & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants apply via A-State’s International Student Admission office, submitting official transcripts, passport identification, and English-proficiency scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nConfirmed financial support covering A-State’s international cost estimate is required before Form I-20 is issued for F-1 visa interviews. Rules change frequently — verify current documentation and SEVIS rules on astate.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.astate.edu/admissions-and-aid/international-student-admission/',
          'https://www.astate.edu/admissions-and-aid/tuition-and-fees/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency exams does Arkansas State University accept?',
        answerEn:
          'A-State’s international student admission page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://www.astate.edu/admissions-and-aid/international-student-admission/'],
      },
      {
        questionEn: 'Does Arkansas State University offer associate degrees alongside bachelor’s and graduate degrees?',
        answerEn:
          'Yes. A-State confers associate, bachelor’s, master’s, research-doctorate, and professional degrees across its Jonesboro colleges.',
        sourceUrls: ['https://www.astate.edu/academics/', 'https://www.astate.edu/admissions-and-aid/undergraduate-admissions/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['arkansas-state-university', 'university-of-arkansas', 'university-of-arkansas-at-little-rock'],
    relatedGuideSlugs: ['university-of-arkansas-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Arkansas State University — Academic Colleges Overview', url: 'https://www.astate.edu/academics/' },
      { label: 'A-State — Undergraduate Admissions', url: 'https://www.astate.edu/admissions-and-aid/undergraduate-admissions/' },
      { label: 'A-State — International Student Admission', url: 'https://www.astate.edu/admissions-and-aid/international-student-admission/' },
      { label: 'A-State — Tuition and Fees', url: 'https://www.astate.edu/admissions-and-aid/tuition-and-fees/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Arkansas State University admission guide', 'A-State Jonesboro admissions', 'Neil Griffin College of Business', 'A-State international admission'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'university-of-connecticut-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Connecticut (UConn) Storrs Admission Guide',
    descriptionEn:
      'Complete admissions guide to the University of Connecticut (UConn): Common App and Coalition entry, Storrs and regional campuses, Engineering, Neag Education, Grad/Law/MD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Flagship campus', value: 'Public land-grant research university at Storrs plus four regional campuses' },
      { label: 'Undergraduate portals', value: 'Common App or Coalition Application (test-optional review)' },
      { label: 'Academic breadth', value: '14 schools/colleges including Engineering, Business, Neag, Law, Medicine & Dental' },
      { label: 'Graduate admissions', value: 'The Graduate School at UConn plus separate Law, MD, DMD & PharmD routes' },
    ],
    sections: [
      {
        headingEn: 'Storrs & regional campuses, 14 schools & Common App / Coalition entry',
        bodyEn:
          'Headquartered in Storrs with regional campuses in Hartford, Stamford, Waterbury, and Avery Point, the University of Connecticut (UConn) spans the College of Engineering, the College of Liberal Arts and Sciences, the School of Business, the College of Agriculture, Health and Natural Resources (including the Ratcliffe Hicks two-year associate division), the Neag School of Education, the School of Fine Arts, the Elisabeth DeLuca School of Nursing, the School of Pharmacy and Pharmaceutical Sciences, the School of Law, the School of Medicine, and the School of Dental Medicine.\n\nFirst-year applicants apply through either the Common App or the Coalition Application, ranking campus preference and checking UConn’s test-optional SAT/ACT policy and priority dates for special programmes (such as Nursing, Engineering, or Special Programs in Medicine/Law/Dental Medicine).',
        sourceUrls: [
          'https://uconn.edu/academics/schools-and-colleges/',
          'https://admissions.uconn.edu/apply/first-year/',
        ],
      },
      {
        headingEn: 'Connecticut resident tuition, New England regional rates & FAFSA',
        audience: 'domestic',
        bodyEn:
          'UConn sets distinct tuition schedules for Connecticut residents, New England Regional Student Program qualifiers in approved majors, and out-of-state students, with separate residential vs regional-campus budgets.\n\nDomestic students submit the FAFSA by UConn’s published priority date for federal student aid, state of Connecticut grants, and institutional merit/need packages.',
        sourceUrls: [
          'https://uconn.edu/admissions/tuition-and-costs/',
          'https://admissions.uconn.edu/apply/first-year/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'The Graduate School vs UConn Health (MD/DMD) & School of Law',
        bodyEn:
          'Master’s and PhD applicants apply through The Graduate School at UConn according to departmental deadlines, transcripts, and faculty research fit. Professional-degree seekers targeting UConn Law in Hartford (JD/LLM) or UConn Health in Farmington (MD and DMD) apply through LSAC, AMCAS, or AADSAS respectively.',
        sourceUrls: [
          'https://grad.uconn.edu/prospective-student/',
          'https://uconn.edu/academics/schools-and-colleges/',
        ],
      },
      {
        headingEn: 'International Huskies: overseas credentials, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year, transfer, and graduate candidates submit official secondary/university records in the original language with certified English translations and satisfy UConn’s English-proficiency standards (with UConn admissions and The Graduate School accepting TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic — verify level-specific score minimums before applying).\n\nAdmitted F-1 students complete financial-declaration documentation to receive Form I-20 from UConn’s international student services. Rules change frequently — verify current requirements on admissions.uconn.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.uconn.edu/apply/international/',
          'https://grad.uconn.edu/admissions/requirements/',
          'https://uconn.edu/admissions/tuition-and-costs/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate application platforms does UConn accept?',
        answerEn:
          'UConn accepts both the Common App and the Coalition Application for first-year undergraduate admission.',
        sourceUrls: ['https://admissions.uconn.edu/apply/first-year/'],
      },
      {
        questionEn: 'How are UConn Graduate School applications separated from Law and Medicine?',
        answerEn:
          'Research master’s and PhD candidates apply through The Graduate School at UConn, whereas JD, MD, and DMD applicants apply through UConn’s dedicated professional-school portals and national services.',
        sourceUrls: ['https://grad.uconn.edu/prospective-student/', 'https://uconn.edu/academics/schools-and-colleges/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['university-of-connecticut', 'yale-university', 'wesleyan-university'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'UConn — Schools and Colleges Directory', url: 'https://uconn.edu/academics/schools-and-colleges/' },
      { label: 'UConn Undergraduate Admissions — First-Year Applicants', url: 'https://admissions.uconn.edu/apply/first-year/' },
      { label: 'UConn Undergraduate Admissions — International Applicants', url: 'https://admissions.uconn.edu/apply/international/' },
      { label: 'UConn Graduate School — Prospective Students', url: 'https://grad.uconn.edu/prospective-student/' },
      { label: 'UConn Graduate School — Admission and English Requirements', url: 'https://grad.uconn.edu/admissions/requirements/' },
      { label: 'UConn — Tuition and Costs Overview', url: 'https://uconn.edu/admissions/tuition-and-costs/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UConn admission guide', 'University of Connecticut Storrs admissions', 'Neag School of Education', 'UConn international admissions'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'wesleyan-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Wesleyan University Admission Guide: ED, Common App & Aid',
    descriptionEn:
      'Admissions guide to Wesleyan University in Middletown, Connecticut: Early Decision I/II and Regular Decision via Common App or Coalition, open curriculum, graduate sciences, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Institution type', value: 'Private liberal-arts university in Middletown, Connecticut' },
      { label: 'First-year portals', value: 'Common App or Coalition Application (ED I, ED II & Regular Decision)' },
      { label: 'Testing & English', value: 'Test-optional SAT/ACT; TOEFL iBT, IELTS Academic, Duolingo, or C1 Advanced' },
      { label: 'Graduate offerings', value: 'Selective BA/MA, master’s, and PhD programmes in sciences & ethnomusicology' },
    ],
    sections: [
      {
        headingEn: 'Middletown interdisciplinary colleges, open curriculum & ED/RD rounds',
        bodyEn:
          'Located in Middletown, Connecticut, Wesleyan University combines a flexible open-curriculum liberal-arts education with interdisciplinary majors including the College of Letters, the College of Social Studies, the College of Science and Technology Studies, and the College of Design and Engineering Studies.\n\nFirst-year candidates apply via the Common App or the Coalition Application (plus QuestBridge for eligible finalists) across Early Decision I, Early Decision II, and Regular Decision cycles. Wesleyan conducts holistic, test-optional review of SAT and ACT scores alongside secondary transcripts and teacher recommendations.',
        sourceUrls: [
          'https://www.wesleyan.edu/academics/areas-of-study/',
          'https://www.wesleyan.edu/admission/undergraduate-admission/first-year.html',
        ],
      },
      {
        headingEn: 'Private tuition structure, need-based financial aid & FAFSA / CSS',
        audience: 'domestic',
        bodyEn:
          'As a private university, Wesleyan charges a single comprehensive tuition and residential fee schedule regardless of state residency, meeting demonstrated financial need for admitted domestic undergraduates through institutional grants.\n\nU.S. citizens and permanent residents seeking need-based aid submit both the FAFSA and institutional financial-aid forms (such as the CSS Profile) by their chosen admission round’s aid deadline.',
        sourceUrls: [
          'https://www.wesleyan.edu/admission/affordability-and-aid/',
          'https://www.wesleyan.edu/admission/undergraduate-admission/first-year.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate science, mathematics & liberal-studies degree pathways',
        bodyEn:
          'Unlike undergraduate-only liberal-arts colleges, Wesleyan maintains focused graduate programmes conferring master’s and PhD degrees in select natural sciences, mathematics, computer science, and ethnomusicology, alongside Graduate Liberal Studies. Graduate applicants apply directly through Wesleyan’s Office of Graduate Student Services according to departmental timelines.',
        sourceUrls: [
          'https://www.wesleyan.edu/academics/graduate-academics.html',
          'https://www.wesleyan.edu/academics/areas-of-study/',
        ],
      },
      {
        headingEn: 'International Cardinals: English proficiency, aid policy & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year applicants follow the same Common App or Coalition deadlines, submitting official school reports and demonstrating English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or Cambridge C1 Advanced when English is not their primary language of instruction. Note that international applicants requesting institutional financial aid must declare aid intent at the time of application.\n\nEnrolling international students submit financial certification to receive Form I-20 for F-1 student visa processing. Rules change frequently — verify current policies on wesleyan.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.wesleyan.edu/admission/undergraduate-admission/international/',
          'https://www.wesleyan.edu/admission/affordability-and-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Wesleyan University require SAT or ACT scores for first-year applicants?',
        answerEn:
          'No. Wesleyan evaluates first-year applications under a test-optional policy; students choose whether to self-report SAT or ACT scores.',
        sourceUrls: ['https://www.wesleyan.edu/admission/undergraduate-admission/first-year.html'],
      },
      {
        questionEn: 'Which English-language tests can international applicants submit to Wesleyan?',
        answerEn:
          'Wesleyan’s international undergraduate admissions page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced.',
        sourceUrls: ['https://www.wesleyan.edu/admission/undergraduate-admission/international/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['wesleyan-university', 'yale-university', 'university-of-connecticut', 'middlebury-college'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'fafsa-explained-how-to-apply', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Wesleyan University — Academic Areas of Study', url: 'https://www.wesleyan.edu/academics/areas-of-study/' },
      { label: 'Wesleyan Admission — First-Year Applicants', url: 'https://www.wesleyan.edu/admission/undergraduate-admission/first-year.html' },
      { label: 'Wesleyan Admission — International Applicants', url: 'https://www.wesleyan.edu/admission/undergraduate-admission/international/' },
      { label: 'Wesleyan University — Graduate Academics', url: 'https://www.wesleyan.edu/academics/graduate-academics.html' },
      { label: 'Wesleyan Admission — Affordability and Financial Aid', url: 'https://www.wesleyan.edu/admission/affordability-and-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Wesleyan University admission guide', 'Wesleyan Middletown CT admissions', 'Wesleyan open curriculum', 'Wesleyan international admission'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'delaware-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Delaware State University (DSU) Dover Admission Guide',
    descriptionEn:
      'Admissions guide to Delaware State University (DSU) in Dover: undergraduate application and Coalition options, Aviation/STEM and Wesley Health colleges, graduate degrees, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus', value: 'Public 1890 land-grant HBCU research university in Dover, Delaware' },
      { label: 'Undergraduate portals', value: 'DSU online application, Common Black College Application, or Coalition' },
      { label: 'Testing & English', value: 'Test-optional undergraduate review; TOEFL iBT or IELTS Academic for international' },
      { label: 'Graduate studies', value: 'School of Graduate, Adult and Extended Studies master’s & PhD tracks' },
    ],
    sections: [
      {
        headingEn: 'Dover academic colleges, Wesley Health & undergraduate entry',
        bodyEn:
          'Headquartered in Dover, Delaware, with its downtown Dover Wesley campus and Wilmington site, Delaware State University (DSU) organises degree programmes across the College of Agriculture, Science & Technology, the College of Business (including aviation programmes), the College of Humanities, Education & Social Sciences, the Wesley College of Health & Behavioral Sciences, and the School of Graduate, Adult and Extended Studies.\n\nIncoming freshmen and associate/transfer students apply via DSU’s undergraduate portal or Coalition Application, submitting official high-school transcripts and checking DSU’s test-optional SAT/ACT policy for admission and scholarship placement.',
        sourceUrls: [
          'https://www.desu.edu/academics',
          'https://www.desu.edu/admissions/undergraduate-students',
        ],
      },
      {
        headingEn: 'Delaware in-state vs out-of-state tuition, INSPIRE aid & FAFSA',
        audience: 'domestic',
        bodyEn:
          'DSU publishes separate tuition schedules for Delaware residents and out-of-state students, with eligible Delaware high-school graduates also reviewed for state-funded INSPIRE scholarship criteria.\n\nDomestic applicants complete the FAFSA alongside DSU’s financial-aid dates to qualify for federal Pell Grants, Direct Loans, work-study, and institutional awards.',
        sourceUrls: [
          'https://www.desu.edu/admissions/financial-aid',
          'https://www.desu.edu/admissions/undergraduate-students',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'School of Graduate, Adult and Extended Studies master’s & PhD routes',
        bodyEn:
          'Candidates pursuing master’s or doctoral degrees (such as optics, neuroscience, applied chemistry, Interdisciplinary Applied Mathematics, or educational leadership) apply through DSU’s School of Graduate, Adult and Extended Studies, submitting official transcripts, recommendation letters, and programme-specific statements.',
        sourceUrls: [
          'https://www.desu.edu/academics',
          'https://www.desu.edu/admissions/undergraduate-students',
        ],
      },
      {
        headingEn: 'International Hornets: credential evaluation, TOEFL/IELTS & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants follow DSU’s international student checklist, providing course-by-course credential evaluations of non-U.S. transcripts and English-proficiency scores from TOEFL iBT or IELTS Academic where required.\n\nAdmitted international students submit an affidavit of financial support and bank verification to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on desu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.desu.edu/admissions/other-admissions-types/international-students',
          'https://www.desu.edu/admissions/financial-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are listed for international admission at Delaware State University?',
        answerEn:
          'DSU’s international admissions guidance lists TOEFL iBT and IELTS Academic scores when proof of English proficiency is required.',
        sourceUrls: ['https://www.desu.edu/admissions/other-admissions-types/international-students'],
      },
      {
        questionEn: 'Which division manages master’s and doctoral degrees at DSU?',
        answerEn:
          'Postgraduate degrees at Delaware State University are administered through the School of Graduate, Adult and Extended Studies.',
        sourceUrls: ['https://www.desu.edu/academics'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['delaware-state-university', 'university-of-delaware', 'wilmington-university'],
    relatedGuideSlugs: ['university-of-delaware-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Delaware State University — Academic Colleges and Graduate Studies', url: 'https://www.desu.edu/academics' },
      { label: 'DSU Admissions — Undergraduate Students', url: 'https://www.desu.edu/admissions/undergraduate-students' },
      { label: 'DSU Admissions — International Students', url: 'https://www.desu.edu/admissions/other-admissions-types/international-students' },
      { label: 'DSU Admissions — Financial Aid Overview', url: 'https://www.desu.edu/admissions/financial-aid' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Delaware State University admission guide', 'DSU Dover admissions', 'Wesley College of Health DSU', 'DSU international students'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'wilmington-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Wilmington University (WilmU) Delaware Admission Guide',
    descriptionEn:
      'Admissions guide to Wilmington University (WilmU) in New Castle, Delaware: open-access undergraduate entry, block scheduling, School of Law (JD), graduate degrees, and F-1 rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution type', value: 'Private career-focused doctoral university in New Castle, Delaware' },
      { label: 'Degree span', value: 'Associate, bachelor’s, master’s, doctoral & School of Law (JD)' },
      { label: 'Undergraduate model', value: 'Rolling open-access undergraduate admission with no SAT/ACT requirement' },
      { label: 'International English', value: 'TOEFL iBT, IELTS Academic, or PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'New Castle campus, flexible block courses & rolling undergraduate entry',
        bodyEn:
          'Headquartered in New Castle, Delaware, Wilmington University (WilmU) delivers associate, bachelor’s, graduate, and law programmes across the College of Business and Technology, the College of Nursing and Health Sciences, the College of Education and Liberal Arts, the College of Social and Behavioral Sciences, the College of Professional and Continuing Education, and the Wilmington University School of Law.\n\nUndergraduate admission operates on a rolling, open-access basis without requiring SAT or ACT scores for general associate or bachelor’s entry; applicants submit the WilmU online application and official secondary or transfer transcripts, with nursing and select clinical tracks applying programme-specific prerequisites.',
        sourceUrls: [
          'https://www.wilmu.edu/academics/index.aspx',
          'https://www.wilmu.edu/business/indexb.aspx',
          'https://www.wilmu.edu/health/indexh.aspx',
          'https://www.wilmu.edu/admission/index.aspx',
        ],
      },
      {
        headingEn: 'Per-credit private tuition, transfer credit policies & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'As a private institution, Wilmington University publishes per-credit tuition rates that do not charge an out-of-state surcharge, alongside generous prior-learning and community-college credit transfer policies.\n\nU.S. citizens and eligible non-citizens file the FAFSA to access federal Pell Grants, Direct Loans, employer tuition partnerships, and WilmU scholarships.',
        sourceUrls: [
          'https://www.wilmu.edu/tuition-and-aid/index.aspx',
          'https://www.wilmu.edu/admission/index.aspx',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s, doctoral (DBA/EdD/DNP) & School of Law JD admissions',
        bodyEn:
          'Graduate applicants pursuing master’s or doctoral degrees apply through WilmU’s graduate admissions portal, checking programme pages for resume, interview, or optional GRE/GMAT criteria. Candidates for the Juris Doctor (JD) apply separately through the Wilmington University School of Law admissions process.',
        sourceUrls: [
          'https://www.wilmu.edu/programs/graduate.aspx',
          'https://www.wilmu.edu/academics/index.aspx',
        ],
      },
      {
        headingEn: 'International Wildcats: F-1 face-to-face eligibility, English tests & I-20',
        audience: 'international',
        bodyEn:
          'Prospective F-1 students follow WilmU’s international admission process, submitting NACES-member credential evaluations of foreign transcripts and proof of English proficiency via TOEFL iBT, IELTS Academic, or PTE Academic. International applicants verify that their chosen degree offers sufficient in-person New Castle coursework to maintain full-time F-1 status.\n\nFinancial affidavits and bank statements are reviewed prior to Form I-20 issuance. Rules change frequently — verify current international deadlines and F-1 rules on wilmu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.wilmu.edu/international/international-admission-process.aspx',
          'https://www.wilmu.edu/tuition-and-aid/index.aspx',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Wilmington University charge different tuition for out-of-state domestic students?',
        answerEn:
          'No. As a private university, WilmU publishes per-credit tuition schedules by degree level rather than resident vs non-resident state tiers.',
        sourceUrls: ['https://www.wilmu.edu/tuition-and-aid/index.aspx'],
      },
      {
        questionEn: 'Which English-language tests are accepted for international admission at WilmU?',
        answerEn:
          'WilmU’s international admission process accepts TOEFL iBT, IELTS Academic, and PTE Academic.',
        sourceUrls: ['https://www.wilmu.edu/international/international-admission-process.aspx'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'pte-academic', 'lsat'],
    relatedCollegeSlugs: ['wilmington-university', 'university-of-delaware', 'delaware-state-university'],
    relatedGuideSlugs: ['university-of-delaware-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Wilmington University — Academic Colleges and Programmes', url: 'https://www.wilmu.edu/academics/index.aspx' },
      { label: 'Wilmington University — College of Business and Technology', url: 'https://www.wilmu.edu/business/indexb.aspx' },
      { label: 'Wilmington University — College of Nursing and Health Sciences', url: 'https://www.wilmu.edu/health/indexh.aspx' },
      { label: 'Wilmington University — Admissions Overview', url: 'https://www.wilmu.edu/admission/index.aspx' },
      { label: 'Wilmington University — International Admission Process', url: 'https://www.wilmu.edu/international/international-admission-process.aspx' },
      { label: 'Wilmington University — Graduate Programmes', url: 'https://www.wilmu.edu/programs/graduate.aspx' },
      { label: 'Wilmington University — Tuition and Financial Aid', url: 'https://www.wilmu.edu/tuition-and-aid/index.aspx' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Wilmington University admission guide', 'WilmU New Castle Delaware', 'Wilmington University School of Law', 'WilmU international students'],
    tags: ['us-admissions'],
  },

  {
    slug: 'university-of-hawaii-at-hilo-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Hawaiʻi at Hilo (UH Hilo) Admission Guide',
    descriptionEn:
      'Admissions guide to the University of Hawaiʻi at Hilo (UH Hilo): UH system freshman entry, Marine/Natural Sciences, Daniel K. Inouye Pharmacy, WUE tuition, and F-1 student visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Big Island campus', value: 'Public University of Hawaiʻi campus in Hilo, Hawaiʻi' },
      { label: 'Colleges', value: 'Arts & Sciences, Natural & Health Sciences, Business, Agriculture, Hawaiian Language & Pharmacy' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Postgraduate tracks', value: 'Graduate Division master’s/doctoral degrees plus Daniel K. Inouye PharmD' },
    ],
    sections: [
      {
        headingEn: 'Hilo academic colleges, Inouye Pharmacy & UH freshman application',
        bodyEn:
          'Located on Hawaiʻi Island, the University of Hawaiʻi at Hilo (UH Hilo) organises academic programmes across the College of Arts and Sciences, the College of Natural and Health Sciences (including astronomy and marine science), the College of Business and Economics, the College of Agriculture, Forestry, and Natural Resource Management, Ka Haka ʻUla O Keʻelikōlani (College of Hawaiian Language), and the Daniel K. Inouye College of Pharmacy.\n\nIncoming freshmen apply through the UH online application portal, submitting official high-school transcripts and checking UH Hilo’s freshman admissions page for college-preparatory course expectations and optional SAT/ACT submission.',
        sourceUrls: [
          'https://hilo.hawaii.edu/academics/',
          'https://hilo.hawaii.edu/admissions/freshman.php',
        ],
      },
      {
        headingEn: 'Hawaiʻi resident rates, WUE tuition & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'UH Hilo’s tuition schedule separates Hawaiʻi resident rates, Western Undergraduate Exchange (WUE) 150%-of-resident tuition for eligible Western-state students, and general non-resident tuition.\n\nU.S. citizens and eligible non-citizens file the FAFSA to qualify for federal student aid, Hawaiʻi state grants, and UH System scholarships.',
        sourceUrls: [
          'https://hilo.hawaii.edu/uhh/bo/cashier/tuition_schedule.php/',
          'https://hilo.hawaii.edu/admissions/freshman.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate Division degrees & Daniel K. Inouye College of Pharmacy',
        bodyEn:
          'Postgraduate candidates pursuing master’s or doctoral programmes (such as Tropical Conservation Biology and Environmental Science, Counseling Psychology, Hawaiian and Indigenous Language Revitalization, Nursing Practice, or Pharmaceutical Sciences) apply through UH Hilo’s Graduate Division, while Doctor of Pharmacy (PharmD) applicants apply via PharmCAS and the Daniel K. Inouye College of Pharmacy.',
        sourceUrls: [
          'https://hilo.hawaii.edu/academics/graduate/',
          'https://hilo.hawaii.edu/academics/',
        ],
      },
      {
        headingEn: 'International Vulcans: English proficiency, financial form & F-1 visas',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants follow UH Hilo’s international application instructions, submitting official transcripts with English translations, the supplementary International Student Information Form, and TOEFL iBT, IELTS Academic, or Duolingo English Test scores when required.\n\nVerified financial statements covering tuition and island living expenses are required to issue Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on hilo.hawaii.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://hilo.hawaii.edu/admissions/international_instructions.php',
          'https://hilo.hawaii.edu/uhh/bo/cashier/tuition_schedule.php/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency exams are accepted for international undergraduates at UH Hilo?',
        answerEn:
          'UH Hilo’s international instructions accept TOEFL iBT, IELTS Academic, and the Duolingo English Test (alongside approved ESL pathway exemptions).',
        sourceUrls: ['https://hilo.hawaii.edu/admissions/international_instructions.php'],
      },
      {
        questionEn: 'Does UH Hilo offer professional health degrees alongside master’s programmes?',
        answerEn:
          'Yes. Alongside Graduate Division master’s and research doctorates, UH Hilo houses the Daniel K. Inouye College of Pharmacy (PharmD) and Doctor of Nursing Practice pathways.',
        sourceUrls: ['https://hilo.hawaii.edu/academics/', 'https://hilo.hawaii.edu/academics/graduate/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['university-of-hawaii-at-hilo', 'university-of-hawaii-at-manoa', 'hawaii-pacific-university'],
    relatedGuideSlugs: ['university-of-hawaii-at-manoa-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'UH Hilo — Academic Colleges and Divisions', url: 'https://hilo.hawaii.edu/academics/' },
      { label: 'UH Hilo — Freshman Admissions', url: 'https://hilo.hawaii.edu/admissions/freshman.php' },
      { label: 'UH Hilo — International Undergraduate Instructions', url: 'https://hilo.hawaii.edu/admissions/international_instructions.php' },
      { label: 'UH Hilo — Graduate Programmes Overview', url: 'https://hilo.hawaii.edu/academics/graduate/' },
      { label: 'UH Hilo Cashier’s Office — Tuition Schedule', url: 'https://hilo.hawaii.edu/uhh/bo/cashier/tuition_schedule.php/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UH Hilo admission guide', 'University of Hawaii at Hilo admissions', 'Daniel K Inouye College of Pharmacy', 'UH Hilo international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'hawaii-pacific-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Hawaiʻi Pacific University (HPU) Honolulu Admission Guide',
    descriptionEn:
      'Admissions guide to Hawaiʻi Pacific University (HPU) in Honolulu: associate and bachelor’s entry, Nursing, Marine/Computational Sciences, graduate & clinical doctorates, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Waterfront campus', value: 'Private university at Aloha Tower Marketplace in downtown Honolulu, Hawaiʻi' },
      { label: 'Degree span', value: 'Associate, bachelor’s, master’s, and professional doctorates (DPT, OTD, DNP)' },
      { label: 'English entry options', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Tuition structure', value: 'Single private tuition schedule with Hawaiʻi/merit scholarship tiers' },
    ],
    sections: [
      {
        headingEn: 'Downtown Honolulu colleges, Nursing, Marine Science & freshman entry',
        bodyEn:
          'Headquartered at Aloha Tower Marketplace in Honolulu with marine laboratory facilities at Makapuʻu, Hawaiʻi Pacific University (HPU) organises instruction across the College of Business, the College of Natural and Computational Sciences, the College of Liberal Arts, the College of Professional Studies, and the School of Nursing.\n\nFirst-year and associate-degree applicants apply via HPU’s online portal or Common App, submitting secondary transcripts and checking HPU’s first-year page for priority merit-review dates and nursing prerequisites.',
        sourceUrls: [
          'https://www.hpu.edu/academics/',
          'https://www.hpu.edu/undergraduate-admissions/first-year/index.html',
        ],
      },
      {
        headingEn: 'Private Honolulu tuition, Hawaiʻi commitment awards & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'As a private university, HPU charges one base undergraduate tuition schedule rather than state resident vs out-of-state rates, supplementing it with merit scholarships, California/Mainland and Hawaiʻi high-school awards, and military tuition-assistance options.\n\nU.S. citizens and permanent residents complete the FAFSA to combine federal Pell Grants, Direct Loans, and HPU institutional grants.',
        sourceUrls: [
          'https://www.hpu.edu/undergraduate-admissions/first-year/index.html',
          'https://www.hpu.edu/military-and-veterans/tuition-assistance/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate master’s & clinical professional doctorates (DPT, OTD, DNP)',
        bodyEn:
          'Postgraduate candidates apply through HPU Graduate Admissions for master’s programmes in business, marine science, sustainability, public health, and education, or through centralized health-profession portals (such as PTCAS and OTCAS) for HPU’s professional clinical doctorates in Physical Therapy, Occupational Therapy, and Nursing Practice.',
        sourceUrls: [
          'https://www.hpu.edu/graduate-admissions/index.html',
          'https://www.hpu.edu/academics/',
        ],
      },
      {
        headingEn: 'International Sharks: English entry levels, transcripts & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow HPU’s international admission checklist, submitting academic records and satisfying English entry levels via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or qualifying SAT/ACT verbal scores.\n\nAdmitted F-1 students submit passport and financial-support verification to receive Form I-20 for visa processing. Rules change frequently — verify current requirements on hpu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.hpu.edu/undergraduate-admissions/international/index.html',
          'https://www.hpu.edu/undergraduate-admissions/international/proof-of-english.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted on HPU’s proof-of-english page?',
        answerEn:
          'Hawaiʻi Pacific University lists TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic (as well as qualifying SAT/ACT English-reading scores) among its accepted proof-of-English options.',
        sourceUrls: ['https://www.hpu.edu/undergraduate-admissions/international/proof-of-english.html'],
      },
      {
        questionEn: 'What advanced degrees does Hawaiʻi Pacific University offer?',
        answerEn:
          'HPU awards master’s degrees and professional clinical doctorates (such as Doctor of Physical Therapy, Doctor of Occupational Therapy, and Doctor of Nursing Practice) alongside associate and bachelor’s degrees.',
        sourceUrls: ['https://www.hpu.edu/graduate-admissions/index.html', 'https://www.hpu.edu/academics/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['hawaii-pacific-university', 'university-of-hawaii-at-manoa', 'university-of-hawaii-at-hilo'],
    relatedGuideSlugs: ['university-of-hawaii-at-manoa-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'HPU — Academic Colleges and Schools', url: 'https://www.hpu.edu/academics/' },
      { label: 'HPU — First-Year Undergraduate Admissions', url: 'https://www.hpu.edu/undergraduate-admissions/first-year/index.html' },
      { label: 'HPU — International Undergraduate Admissions', url: 'https://www.hpu.edu/undergraduate-admissions/international/index.html' },
      { label: 'HPU — Proof of English Entry Levels', url: 'https://www.hpu.edu/undergraduate-admissions/international/proof-of-english.html' },
      { label: 'HPU — Graduate Admissions Overview', url: 'https://www.hpu.edu/graduate-admissions/index.html' },
      { label: 'HPU — Military and Tuition Assistance', url: 'https://www.hpu.edu/military-and-veterans/tuition-assistance/index.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Hawaii Pacific University admission guide', 'HPU Honolulu admissions', 'HPU School of Nursing', 'HPU international English requirements'],
    tags: ['us-admissions'],
  },

  {
    slug: 'boise-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Boise State University Admission Guide: Engineering, WUE & Grad',
    descriptionEn:
      'Admissions guide to Boise State University in Idaho: Common App and Bronco first-year admission, Engineering and Business colleges, WUE scholarship deadlines, Graduate College, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Capital-city R2 campus', value: 'Public metropolitan research university in Boise, Idaho' },
      { label: 'Undergraduate portals', value: 'Boise State application or Common App (test-optional review)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo, PTE Academic, or C1 Advanced' },
      { label: 'Graduate studies', value: 'Boise State Graduate College master’s, PhD & DNP programmes' },
    ],
    sections: [
      {
        headingEn: 'Boise River colleges, Engineering, Business & test-optional entry',
        bodyEn:
          'Located along the Boise River in Idaho’s capital, Boise State University organises degree programmes across the College of Engineering (including Micron School of Materials Science and Computer Science), the College of Business and Economics, the College of Arts and Sciences, the College of Health Sciences, and the College of Education and Public Service.\n\nIncoming freshmen apply through Boise State’s online application or the Common App. Undergraduate review is test-optional for SAT and ACT scores, with priority non-resident scholarship consideration requiring complete admission and transcript submission by Boise State’s published winter priority date.',
        sourceUrls: [
          'https://www.boisestate.edu/coen/',
          'https://www.boisestate.edu/cobe/',
          'https://www.boisestate.edu/admissions/',
        ],
      },
      {
        headingEn: 'Idaho resident tuition, WUE / Gem non-resident awards & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Boise State sets distinct tuition schedules for Idaho residents and non-residents, automatically evaluating timely out-of-state applicants for Western Undergraduate Exchange (WUE), Treasure, and Gem non-resident tuition scholarships.\n\nDomestic students submit the FAFSA alongside Boise State’s financial-aid calendar to qualify for federal Pell Grants, Direct Loans, Idaho Opportunity Scholarships (for state residents), and institutional aid.',
        sourceUrls: [
          'https://www.boisestate.edu/admissions/cost-aid/',
          'https://www.boisestate.edu/admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Boise State Graduate College master’s, PhD & professional tracks',
        bodyEn:
          'Candidates pursuing master’s, graduate-certificate, research-doctorate (such as computing, materials science, biomedical engineering, or geophysics), or Doctor of Nursing Practice degrees apply through the Boise State Graduate College portal according to programme-specific deadlines and assistantship cycles.',
        sourceUrls: [
          'https://www.boisestate.edu/graduatecollege/',
          'https://www.boisestate.edu/coas/',
        ],
      },
      {
        headingEn: 'International Broncos: five English test options, transcripts & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants apply through International Admissions, submitting official academic transcripts and meeting English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced.\n\nAdmitted students provide passport copies and financial documentation covering one academic year of non-resident tuition and living costs to receive Form I-20 for F-1 student visa interviews. Rules change frequently — verify current requirements on boisestate.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.boisestate.edu/global-international/apply/ia-international-first-year-admission/',
          'https://www.boisestate.edu/admissions/cost-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted for international freshmen at Boise State?',
        answerEn:
          'Boise State’s international first-year admission page accepts TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced.',
        sourceUrls: ['https://www.boisestate.edu/global-international/apply/ia-international-first-year-admission/'],
      },
      {
        questionEn: 'Are SAT or ACT scores required for general freshman admission at Boise State?',
        answerEn:
          'No. Boise State reviews first-year applications on a test-optional basis; students check the admissions and cost-aid pages for priority scholarship deadlines.',
        sourceUrls: ['https://www.boisestate.edu/admissions/', 'https://www.boisestate.edu/admissions/cost-aid/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['boise-state-university', 'university-of-idaho', 'idaho-state-university'],
    relatedGuideSlugs: ['university-of-idaho-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Boise State University — College of Engineering', url: 'https://www.boisestate.edu/coen/' },
      { label: 'Boise State University — College of Business and Economics', url: 'https://www.boisestate.edu/cobe/' },
      { label: 'Boise State University — College of Arts and Sciences', url: 'https://www.boisestate.edu/coas/' },
      { label: 'Boise State Admissions — Undergraduate Overview', url: 'https://www.boisestate.edu/admissions/' },
      { label: 'Boise State — International First-Year Admission', url: 'https://www.boisestate.edu/global-international/apply/ia-international-first-year-admission/' },
      { label: 'Boise State — Graduate College', url: 'https://www.boisestate.edu/graduatecollege/' },
      { label: 'Boise State Admissions — Cost and Aid', url: 'https://www.boisestate.edu/admissions/cost-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Boise State University admission guide', 'Boise State WUE scholarship', 'Boise State international admissions', 'Boise State Graduate College'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'idaho-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Idaho State University (ISU) Pocatello Admission Guide',
    descriptionEn:
      'Admissions guide to Idaho State University (ISU) in Pocatello: associate and bachelor’s routes, Skaggs Pharmacy & Health Professions, Science & Engineering, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Health-sciences flagship', value: 'Public research university in Pocatello with Meridian, Idaho Falls & Twin Falls sites' },
      { label: 'Degree span', value: 'Technical certificates, associate, bachelor’s, master’s, PhD & PharmD/health doctorates' },
      { label: 'International English', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Health colleges', value: 'L.S. Skaggs Pharmacy & Health Professions plus Nursing, Rehab & Human Health' },
    ],
    sections: [
      {
        headingEn: 'Pocatello & Meridian colleges, Skaggs Pharmacy & Bengal entry',
        bodyEn:
          'Headquartered in Pocatello with health-sciences expansion in Meridian and regional centres in Idaho Falls and Twin Falls, Idaho State University (ISU) serves as Idaho’s designated health-professions lead alongside the College of Science and Engineering, the College of Business, the College of Technology (career-technical associate and bachelor’s tracks), the College of Humanities, Education and Social Science, the L.S. Skaggs College of Pharmacy and Health Professions, and the College of Nursing, Rehabilitation and Human Health.\n\nUndergraduate applicants create an account in ISU’s Bengal application portal, submitting official secondary or transfer transcripts and checking entry-year SAT/ACT placement and competitive health-programme prerequisites.',
        sourceUrls: [
          'https://www.isu.edu/academics/',
          'https://www.isu.edu/apply/',
        ],
      },
      {
        headingEn: 'Idaho resident tuition, WUE regional savings & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'ISU publishes separate tuition schedules for Idaho residents, Western Undergraduate Exchange (WUE) recipients from Western partner states, and non-resident students.\n\nU.S. citizens and permanent residents file the FAFSA to be evaluated for federal Pell Grants, Direct Loans, Idaho state scholarships, and ISU Bengal merit awards.',
        sourceUrls: [
          'https://www.isu.edu/tuition/',
          'https://www.isu.edu/apply/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'ISU Graduate School & clinical PharmD / rehabilitation doctorates',
        bodyEn:
          'Master’s and PhD applicants apply through the ISU Graduate School, while candidates for first-professional clinical degrees — including Doctor of Pharmacy (PharmD), Doctor of Physical Therapy, Doctor of Audiology, Physician Assistant Studies, and Doctor of Nursing Practice — complete centralized CAS applications alongside ISU supplemental requirements.',
        sourceUrls: [
          'https://www.isu.edu/graduate/',
          'https://www.isu.edu/academics/',
        ],
      },
      {
        headingEn: 'International Bengals: IPO requirements, English tests & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply through ISU’s International Programs Office (IPO) workflow, submitting official transcripts, passport documentation, and proof of English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test (or Intensive English Institute conditional pathway where eligible).\n\nFinancial-support affidavits matching ISU’s estimated annual budget are required before Form I-20 issuance. Rules change frequently — verify current deadlines and F-1 rules on isu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.isu.edu/apply/international/',
          'https://www.isu.edu/ipo/admissions/undergraduate-students/',
          'https://www.isu.edu/tuition/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency tests are accepted by Idaho State University’s International Programs Office?',
        answerEn:
          'ISU’s international undergraduate admission requirements accept TOEFL iBT, IELTS Academic, and the Duolingo English Test (as well as qualifying SAT/ACT English scores or IEI completion).',
        sourceUrls: ['https://www.isu.edu/ipo/admissions/undergraduate-students/'],
      },
      {
        questionEn: 'Does Idaho State University offer career-technical associate degrees?',
        answerEn:
          'Yes. ISU’s College of Technology delivers career-technical certificates and associate degrees alongside ISU’s bachelor’s, graduate, and clinical-doctorate programmes.',
        sourceUrls: ['https://www.isu.edu/academics/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['idaho-state-university', 'university-of-idaho', 'boise-state-university'],
    relatedGuideSlugs: ['university-of-idaho-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Idaho State University — Academic Colleges and Schools', url: 'https://www.isu.edu/academics/' },
      { label: 'ISU Admissions — Apply Overview', url: 'https://www.isu.edu/apply/' },
      { label: 'ISU Admissions — International Application Process', url: 'https://www.isu.edu/apply/international/' },
      { label: 'ISU International Programs Office — Undergraduate Admission Requirements', url: 'https://www.isu.edu/ipo/admissions/undergraduate-students/' },
      { label: 'ISU — Graduate School', url: 'https://www.isu.edu/graduate/' },
      { label: 'ISU — Tuition and Fees', url: 'https://www.isu.edu/tuition/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Idaho State University admission guide', 'ISU Pocatello admissions', 'Skaggs College of Pharmacy ISU', 'ISU international admission'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'iowa-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Iowa State University Admission Guide: RAI, STEM & Vet Med',
    descriptionEn:
      'Complete admissions guide to Iowa State University in Ames: Regent Admission Index (RAI) and Common App entry, Engineering and Agriculture, Graduate College, DVM, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant R1 campus', value: 'Public science and technology research university in Ames, Iowa' },
      { label: 'Undergraduate review', value: 'Iowa Regent Admission Index (RAI) or test-optional course/GPA review' },
      { label: 'Application portals', value: 'Iowa State online application or Common App' },
      { label: 'Advanced degrees', value: 'Graduate College master’s/PhD programmes plus College of Veterinary Medicine (DVM)' },
    ],
    sections: [
      {
        headingEn: 'Ames colleges, Engineering, Agriculture & Regent Admission Index',
        bodyEn:
          'Located in Ames, Iowa, Iowa State University of Science and Technology organises study across Engineering, Agriculture and Life Sciences, Business, Design, Human Sciences, Liberal Arts and Sciences, the College of Veterinary Medicine, and the Graduate College.\n\nFirst-year applicants apply via Iowa State’s direct online application or the Common App, self-reporting high-school core courses and grades. Iowa State evaluates applicants either with ACT/SAT scores through the Iowa Regent Admission Index (RAI) formula or through its test-optional high-school GPA and core-course review.',
        sourceUrls: [
          'https://www.iastate.edu/academics',
          'https://www.iastate.edu/admission-and-aid/admissions/first-year-students',
        ],
      },
      {
        headingEn: 'Iowa resident vs non-resident tuition, differential rates & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Iowa State publishes separate tuition schedules for Iowa residents and out-of-state students, with upper-division differential tuition in high-cost fields such as engineering, business, architecture, and computer science.\n\nDomestic students submit the FAFSA alongside Iowa State’s OneApp scholarship portal for federal aid, Iowa Tuition/State grants, and Cyclone merit scholarships.',
        sourceUrls: [
          'https://www.iastate.edu/admission-and-aid/tuition-and-fees',
          'https://www.iastate.edu/admission-and-aid/admissions/first-year-students',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate College master’s/PhD vs Doctor of Veterinary Medicine (DVM)',
        bodyEn:
          'Master’s and PhD applicants in engineering, agricultural sciences, computing, statistics, and liberal arts apply through the Iowa State Graduate College according to individual graduate-major deadlines. Candidates seeking the Doctor of Veterinary Medicine (DVM) apply through the Veterinary Medical College Application Service (VMCAS) and the College of Veterinary Medicine.',
        sourceUrls: [
          'https://www.iastate.edu/academics/graduate-college',
          'https://www.iastate.edu/academics',
        ],
      },
      {
        headingEn: 'International Cyclones: overseas records, English rules & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow Iowa State’s international admissions guidance, uploading official academic records in the original language with English translations and meeting Iowa State’s English-proficiency standard.\n\nAdmitted F-1 candidates upload bank statements matching Iowa State’s international cost estimate to obtain Form I-20. Rules change frequently — verify current requirements on iastate.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.iastate.edu/admission-and-aid/admissions/international-students',
          'https://www.iastate.edu/admission-and-aid/tuition-and-fees',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Iowa State University require ACT or SAT scores for first-year applicants?',
        answerEn:
          'No. First-year applicants may choose test-optional review based on high-school GPA and core coursework or submit ACT/SAT scores for Regent Admission Index (RAI) calculation.',
        sourceUrls: ['https://www.iastate.edu/admission-and-aid/admissions/first-year-students'],
      },
      {
        questionEn: 'How do Doctor of Veterinary Medicine applications differ from PhD applications at Iowa State?',
        answerEn:
          'Research master’s and PhD candidates apply via the Iowa State Graduate College, whereas DVM applicants apply through VMCAS and the College of Veterinary Medicine.',
        sourceUrls: ['https://www.iastate.edu/academics/graduate-college', 'https://www.iastate.edu/academics'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['iowa-state-university', 'university-of-iowa', 'grinnell-college'],
    relatedGuideSlugs: ['university-of-iowa-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Iowa State University — Academic Colleges and Programmes', url: 'https://www.iastate.edu/academics' },
      { label: 'Iowa State Admissions — First-Year Students', url: 'https://www.iastate.edu/admission-and-aid/admissions/first-year-students' },
      { label: 'Iowa State Admissions — International Students', url: 'https://www.iastate.edu/admission-and-aid/admissions/international-students' },
      { label: 'Iowa State — Graduate College', url: 'https://www.iastate.edu/academics/graduate-college' },
      { label: 'Iowa State — Tuition and Fees', url: 'https://www.iastate.edu/admission-and-aid/tuition-and-fees' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Iowa State University admission guide', 'Regent Admission Index Iowa State', 'Iowa State Engineering admissions', 'Iowa State international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'grinnell-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Grinnell College Admission Guide: Open Curriculum, ED & Aid',
    descriptionEn:
      'Admissions guide to Grinnell College in Iowa: individually advised open curriculum, Common App and QuestBridge Early Decision & Regular Decision, need-blind domestic aid, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution type', value: 'Private residential undergraduate liberal-arts college in Grinnell, Iowa' },
      { label: 'Degree focus', value: 'Bachelor of Arts (BA) across 40+ majors & concentrations (undergraduate-only)' },
      { label: 'Application portals', value: 'Common App or QuestBridge (Early Decision I, Early Decision II & Regular Decision)' },
      { label: 'Testing & English', value: 'Test-optional SAT/ACT; TOEFL iBT, IELTS Academic, Duolingo, or C1 Advanced' },
    ],
    sections: [
      {
        headingEn: 'Individually advised curriculum, majors & Common App ED/RD rounds',
        bodyEn:
          'Located in Grinnell, Iowa, Grinnell College is an undergraduate-only residential liberal-arts institution known for its individually advised curriculum — aside from the First-Year Tutorial and major requirements, students build their course plan directly with a faculty advisor across divisions spanning Science (including Computer Science, Mathematics, and Neuroscience), Social Studies (including Economics and Political Science), and Humanities.\n\nFirst-year candidates apply with no application fee via the Common App or QuestBridge across Early Decision I, Early Decision II, and Regular Decision. Grinnell evaluates SAT and ACT scores under a test-optional policy.',
        sourceUrls: [
          'https://www.grinnell.edu/academics/majors-concentrations',
          'https://www.grinnell.edu/admission/apply/first-year/requirements',
        ],
      },
      {
        headingEn: 'Single private fee, no-loan need-based financial aid & FAFSA / CSS',
        audience: 'domestic',
        bodyEn:
          'As a private residential college, Grinnell charges one comprehensive tuition, room, and board schedule rather than state resident vs out-of-state tiers, and practices need-blind admission for U.S. citizens and permanent residents while meeting 100% of demonstrated financial need without packaging loans.\n\nDomestic aid applicants file both the FAFSA and the CSS Profile by their chosen admission round’s financial-aid deadline.',
        sourceUrls: [
          'https://www.grinnell.edu/admission/financial-aid',
          'https://www.grinnell.edu/admission/apply/first-year/requirements',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Undergraduate-only BA structure, 3-2 engineering & transfer entry',
        bodyEn:
          'Grinnell confers only the Bachelor of Arts degree and does not operate graduate or professional schools; students interested in engineering, law, medicine, or business combine liberal-arts majors with Career Pathways advising or cooperative 3-2 engineering partnerships. Transfer applicants apply separately for autumn entry using Common App college reports and collegiate transcripts.',
        sourceUrls: [
          'https://www.grinnell.edu/academics/majors-concentrations',
          'https://www.grinnell.edu/after-grinnell/graduate-outcomes',
        ],
      },
      {
        headingEn: 'International Pioneers: English exams, need-aware aid & Form I-20',
        audience: 'international',
        bodyEn:
          'International applicants apply through the Common App or QuestBridge, submitting secondary transcripts and demonstrating English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or Cambridge C1 Advanced when English has not been their primary language of instruction. Admission for non-U.S. citizens is need-aware, so international applicants requiring institutional financial aid must submit the CSS Profile at the time of application.\n\nEnrolling students verify financial support to obtain Form I-20 for F-1 student visa issuance. Rules change frequently — verify current deadlines and visa rules on grinnell.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.grinnell.edu/admission/apply/international',
          'https://www.grinnell.edu/admission/financial-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Grinnell College offer master’s or doctoral programmes?',
        answerEn:
          'No. Grinnell College is exclusively an undergraduate liberal-arts college awarding the Bachelor of Arts degree.',
        sourceUrls: ['https://www.grinnell.edu/academics/majors-concentrations'],
      },
      {
        questionEn: 'Which English-proficiency exams can international applicants submit to Grinnell?',
        answerEn:
          'Grinnell’s international admission guidelines accept TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced.',
        sourceUrls: ['https://www.grinnell.edu/admission/apply/international'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['grinnell-college', 'university-of-iowa', 'iowa-state-university', 'bowdoin-college'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'fafsa-explained-how-to-apply', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Grinnell College — Majors and Concentrations', url: 'https://www.grinnell.edu/academics/majors-concentrations' },
      { label: 'Grinnell Admission — First-Year Application Requirements', url: 'https://www.grinnell.edu/admission/apply/first-year/requirements' },
      { label: 'Grinnell Admission — International Applicants', url: 'https://www.grinnell.edu/admission/apply/international' },
      { label: 'Grinnell Admission — Financial Aid Overview', url: 'https://www.grinnell.edu/admission/financial-aid' },
      { label: 'Grinnell College — Graduate and Career Outcomes', url: 'https://www.grinnell.edu/after-grinnell/graduate-outcomes' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Grinnell College admission guide', 'Grinnell open curriculum', 'Grinnell international financial aid', 'Grinnell Iowa admissions'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'kansas-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Kansas State University (K-State) Manhattan Admission Guide',
    descriptionEn:
      'Admissions guide to Kansas State University (K-State) in Manhattan: Common App and K-State freshman entry, Ice Engineering, Architecture, Agriculture, DVM/Graduate tracks, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant campus', value: 'Public research university in Manhattan, Kansas, plus Salina & Olathe campuses' },
      { label: 'First-year portals', value: 'K-State online application or Common App with automatic general scholarship review' },
      { label: 'Degree span', value: 'Associate, bachelor’s, master’s, research-doctorate & Doctor of Veterinary Medicine' },
      { label: 'Priority dates', value: 'Autumn priority admission and scholarship filing window for incoming freshmen' },
    ],
    sections: [
      {
        headingEn: 'Manhattan & Salina colleges, Ice Engineering & Common App entry',
        bodyEn:
          'Headquartered in Manhattan, Kansas, with aerospace and technology programmes in Salina and graduate bioscience facilities in Olathe, Kansas State University (K-State) spans the Carl R. Ice College of Engineering, the College of Business Administration, the College of Arts and Sciences, the College of Architecture, Planning and Design, the College of Agriculture, the College of Health and Human Sciences, the College of Education, and the College of Veterinary Medicine.\n\nIncoming freshmen apply via K-State’s online portal or the Common App; submitting the admission application by K-State’s priority date automatically triggers consideration for general university merit awards without a separate general scholarship essay.',
        sourceUrls: [
          'https://engg.k-state.edu/',
          'https://apdesign.k-state.edu/',
          'https://www.k-state.edu/admissions/undergrad/manhattan/apply/incoming-freshmen/',
        ],
      },
      {
        headingEn: 'Kansas resident tuition, Midwest / out-of-state waivers & FAFSA',
        audience: 'domestic',
        bodyEn:
          'K-State publishes separate tuition rates for Kansas residents and non-residents, offering regional tuition programs (including Missouri/Midwest and heritage waivers where eligible) to reduce out-of-state costs.\n\nU.S. citizens and eligible non-citizens file the FAFSA alongside K-State’s priority dates for federal Pell Grants, Direct Loans, Kansas Comprehensive Grants, and K-State scholarship stacking.',
        sourceUrls: [
          'https://www.k-state.edu/sfa/cost/',
          'https://www.k-state.edu/admissions/undergrad/manhattan/apply/incoming-freshmen/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Associate aviation tracks, Graduate School & Veterinary Medicine',
        bodyEn:
          'Alongside bachelor’s degrees and applied associate pathways at K-State Salina, postgraduate candidates apply through the K-State Graduate School for master’s and PhD degrees, while Doctor of Veterinary Medicine (DVM) applicants apply through VMCAS and K-State’s College of Veterinary Medicine.',
        sourceUrls: [
          'https://www.k-state.edu/academics/',
          'https://cba.k-state.edu/',
        ],
      },
      {
        headingEn: 'International Wildcats: step-by-step transcripts, ELP & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants follow K-State’s step-by-step international guide, submitting official secondary and post-secondary transcripts in both the original language and certified English translation, passport copy, and an Affidavit of Financial Support. Non-native English speakers satisfy K-State’s undergraduate English-proficiency requirement via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced (or enrol in K-State’s English Language Program pathway).\n\nOnce admitted and financially verified, students receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on k-state.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/guide.html',
          'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/english-proficiency.html',
          'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/transcripts.html',
          'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/elp.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does applying to Kansas State University automatically review freshmen for general scholarships?',
        answerEn:
          'Yes. Submitting the undergraduate admission application (via K-State’s portal or Common App) by the published priority date triggers automatic review for general university merit scholarships.',
        sourceUrls: ['https://www.k-state.edu/admissions/undergrad/manhattan/apply/incoming-freshmen/'],
      },
      {
        questionEn: 'How must non-English academic transcripts be submitted to K-State?',
        answerEn:
          'K-State requires official transcripts for all secondary and post-secondary coursework in the original language accompanied by an official English translation.',
        sourceUrls: ['https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/transcripts.html'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['kansas-state-university', 'university-of-kansas', 'wichita-state-university'],
    relatedGuideSlugs: ['university-of-kansas-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Kansas State University — Academic Programmes Overview', url: 'https://www.k-state.edu/academics/' },
      { label: 'K-State — Carl R. Ice College of Engineering', url: 'https://engg.k-state.edu/' },
      { label: 'K-State — College of Architecture, Planning and Design', url: 'https://apdesign.k-state.edu/' },
      { label: 'K-State — College of Business Administration', url: 'https://cba.k-state.edu/' },
      { label: 'K-State Admissions — Incoming Freshmen', url: 'https://www.k-state.edu/admissions/undergrad/manhattan/apply/incoming-freshmen/' },
      { label: 'K-State Admissions — Step-by-Step International Guide', url: 'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/guide.html' },
      { label: 'K-State Admissions — International English-Proficiency Options', url: 'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/english-proficiency.html' },
      { label: 'K-State Admissions — International Transcript Submission', url: 'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/transcripts.html' },
      { label: 'K-State Admissions — English Language Program (ELP)', url: 'https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/elp.html' },
      { label: 'K-State Student Financial Assistance — Cost of Attendance', url: 'https://www.k-state.edu/sfa/cost/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Kansas State University admission guide', 'K-State Manhattan admissions', 'Carl R Ice College of Engineering', 'K-State international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'wichita-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Wichita State University (WSU) Admission Guide: Aero & Barton',
    descriptionEn:
      'Admissions guide to Wichita State University (WSU) in Kansas: qualified undergraduate admission, Aerospace/Engineering, Barton Business, Health Professions, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Aerospace-hub R2', value: 'Public urban research university in Wichita, Kansas' },
      { label: 'Undergraduate rule', value: 'Kansas Board of Regents qualified admission (GPA or ACT/SAT pathway)' },
      { label: 'English exam options', value: 'TOEFL iBT, IELTS Academic, Duolingo, PTE Academic, or C1 Advanced' },
      { label: 'Colleges', value: 'Engineering, Barton Business, Health Professions, Fine Arts, Innovation & Education' },
    ],
    sections: [
      {
        headingEn: 'Wichita colleges, Aerospace Engineering, Barton Business & entry',
        bodyEn:
          'Located in Wichita, Kansas — a major North American aviation manufacturing hub — Wichita State University organises study across the College of Engineering, the W. Frank Barton School of Business, the College of Health Professions, the College of Applied Studies / Education, the College of Fine Arts, the Fairmount College of Liberal Arts and Sciences, and the College of Innovation and Design.\n\nUndergraduate freshmen apply through WSU’s admissions portal under Kansas Board of Regents qualified-admission standards, qualifying via cumulative high-school GPA without test scores or by submitting ACT/SAT results (with engineering and select majors applying additional mathematics readiness benchmarks).',
        sourceUrls: [
          'https://www.wichita.edu/academics/index.php',
          'https://catalog.wichita.edu/undergraduate/admission/undergraduate-admission/',
        ],
      },
      {
        headingEn: 'Kansas resident rates, Shocker City / corridor discounts & FAFSA',
        audience: 'domestic',
        bodyEn:
          'WSU publishes distinct tuition schedules for Kansas residents, qualifying regional/metro corridor non-residents (such as Oklahoma/Texas/Missouri Shocker tuition initiatives where eligible), and general out-of-state students.\n\nU.S. citizens and permanent residents file the FAFSA alongside WSU’s net-price and scholarship tools for federal Pell Grants, Direct Loans, work-study, and Shocker merit scholarships.',
        sourceUrls: [
          'https://www.wichita.edu/administration/financial_aid/netprice.php',
          'https://catalog.wichita.edu/undergraduate/admission/undergraduate-admission/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Associate, master’s, PhD & clinical health-profession pathways',
        bodyEn:
          'WSU awards associate, bachelor’s, master’s, research-doctorate (including aerospace, mechanical, industrial, and electrical engineering and psychology), and clinical doctorates (such as Physical Therapy, Audiology, and Nursing Practice) through the WSU Graduate School and centralized health-profession portals.',
        sourceUrls: [
          'https://www.wichita.edu/academics/index.php',
          'https://www.wichita.edu/admissions/undergraduate/transfertowsu/index.php',
        ],
      },
      {
        headingEn: 'International Shockers: five English tests, financials & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates follow the WSU Undergraduate Catalog’s international admission requirements, providing official secondary/post-secondary transcripts and demonstrating English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced (or Intensive English Language Center completion).\n\nFinancial certification matching WSU’s estimated annual expenses is required before Form I-20 is issued for F-1 student visa interviews. Rules change frequently — verify current thresholds and SEVIS rules on wichita.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://catalog.wichita.edu/undergraduate/admission/international-student-admission/',
          'https://www.wichita.edu/administration/financial_aid/netprice.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted for international undergraduate admission at Wichita State?',
        answerEn:
          'WSU’s Undergraduate Catalog lists TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced among accepted English-proficiency options.',
        sourceUrls: ['https://catalog.wichita.edu/undergraduate/admission/international-student-admission/'],
      },
      {
        questionEn: 'Are ACT or SAT scores mandatory for all freshmen applying to Wichita State University?',
        answerEn:
          'No. Under Kansas qualified-admission rules, freshmen meeting the published high-school GPA threshold qualify on a test-optional basis, though test scores may be used for placement or select scholarships.',
        sourceUrls: ['https://catalog.wichita.edu/undergraduate/admission/undergraduate-admission/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['wichita-state-university', 'university-of-kansas', 'kansas-state-university'],
    relatedGuideSlugs: ['university-of-kansas-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Wichita State University — Academic Colleges Overview', url: 'https://www.wichita.edu/academics/index.php' },
      { label: 'WSU Undergraduate Catalog — Undergraduate Admission', url: 'https://catalog.wichita.edu/undergraduate/admission/undergraduate-admission/' },
      { label: 'WSU Undergraduate Catalog — International Student Admission', url: 'https://catalog.wichita.edu/undergraduate/admission/international-student-admission/' },
      { label: 'WSU Admissions — Transfer to WSU', url: 'https://www.wichita.edu/admissions/undergraduate/transfertowsu/index.php' },
      { label: 'WSU Financial Aid — Net Price and Cost Resources', url: 'https://www.wichita.edu/administration/financial_aid/netprice.php' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Wichita State University admission guide', 'W Frank Barton School of Business', 'Wichita State aerospace engineering', 'WSU international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-louisville-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Louisville (UofL) Admission Guide: Speed & Health',
    descriptionEn:
      'Admissions guide to the University of Louisville (UofL) in Kentucky: Common App and Take Flight freshman entry, Speed Engineering co-op, Graduate School, MD/DMD/JD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Metropolitan R1', value: 'Public research university in Louisville, Kentucky' },
      { label: 'First-year portals', value: 'UofL Take Flight portal or Common App' },
      { label: 'English exam options', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Professional schools', value: 'Medicine (MD), Dentistry (DMD), Brandeis Law (JD), Nursing, Music & Engineering' },
    ],
    sections: [
      {
        headingEn: 'Louisville schools, Speed Engineering co-op & Common App entry',
        bodyEn:
          'Located in Louisville, Kentucky, the University of Louisville (UofL) encompasses the J.B. Speed School of Engineering (known for integrated cooperative-education terms), the College of Arts & Sciences, the College of Business, the College of Education & Human Development, the School of Music, the School of Nursing, the School of Public Health & Information Sciences, the Kent School of Social Work & Family Science, the Brandeis School of Law, the School of Medicine, and the School of Dentistry.\n\nIncoming freshmen apply through UofL’s Take Flight application portal or the Common App. Selective units — including Speed Engineering, Nursing, Business, and Music (audition required) — publish unit-specific GPA, math readiness, or test-optional / score-submission criteria.',
        sourceUrls: [
          'https://louisville.edu/academics/colleges-schools-departments',
          'https://louisville.edu/admissions/apply',
        ],
      },
      {
        headingEn: 'Kentucky resident vs non-resident tuition, border awards & FAFSA',
        audience: 'domestic',
        bodyEn:
          'UofL sets separate tuition rates for Kentucky residents and out-of-state students, offering regional and merit tuition scholarships for qualifying non-resident freshmen who apply by UofL’s scholarship deadlines.\n\nU.S. citizens and permanent residents file the FAFSA to access federal Pell Grants, Direct Loans, Kentucky KEES/CAP awards (for state residents), and UofL institutional aid.',
        sourceUrls: [
          'https://louisville.edu/cost-aid',
          'https://louisville.edu/admissions/apply',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s/PhD vs Medicine, Dentistry & Law routes',
        bodyEn:
          'Master’s and PhD candidates apply through the UofL Graduate School according to departmental deadlines, transcripts, and test rules. First-professional applicants targeting the School of Medicine (MD), School of Dentistry (DMD), or Brandeis School of Law (JD) apply via AMCAS, AADSAS, or LSAC respectively.',
        sourceUrls: [
          'https://graduate.louisville.edu/admission',
          'https://louisville.edu/academics/colleges-schools-departments',
        ],
      },
      {
        headingEn: 'International Cardinals: credential evaluation, English tests & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants submit evaluated academic transcripts and demonstrate English proficiency through TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nAdmitted international students complete financial-support documentation with UofL’s International Center to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current requirements on louisville.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://louisville.edu/admissions/apply/undergraduate-international-application-requirements',
          'https://louisville.edu/cost-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted for international undergraduate entry at UofL?',
        answerEn:
          'UofL’s undergraduate international requirements page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://louisville.edu/admissions/apply/undergraduate-international-application-requirements'],
      },
      {
        questionEn: 'Can freshmen apply to the University of Louisville through the Common App?',
        answerEn:
          'Yes. Prospective freshmen can apply via either the Common App or UofL’s institutional Take Flight portal.',
        sourceUrls: ['https://louisville.edu/admissions/apply'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'mcat', 'lsat', 'dat'],
    relatedCollegeSlugs: ['university-of-louisville', 'university-of-kentucky', 'berea-college'],
    relatedGuideSlugs: ['university-of-kentucky-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'University of Louisville — Colleges, Schools and Departments', url: 'https://louisville.edu/academics/colleges-schools-departments' },
      { label: 'UofL Admissions — Apply Overview', url: 'https://louisville.edu/admissions/apply' },
      { label: 'UofL Admissions — Undergraduate International Requirements', url: 'https://louisville.edu/admissions/apply/undergraduate-international-application-requirements' },
      { label: 'UofL Graduate School — Admission Overview', url: 'https://graduate.louisville.edu/admission' },
      { label: 'UofL — Cost and Aid', url: 'https://louisville.edu/cost-aid' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Louisville admission guide', 'Speed School of Engineering co-op', 'UofL international admission', 'Louisville Kentucky admissions'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'berea-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Berea College Admission Guide: Tuition Promise & Work Program',
    descriptionEn:
      'Admissions guide to Berea College in Kentucky: No-Tuition Promise financial eligibility, Work College campus labor model, undergraduate BA/BS checklist, English exams, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Work College model', value: 'Private undergraduate liberal-arts Work College in Berea, Kentucky' },
      { label: 'Financial requirement', value: 'Admission restricted to students meeting Berea’s financial-need threshold' },
      { label: 'Tuition model', value: 'Tuition Promise Scholarship covers 100% of tuition for every admitted student' },
      { label: 'International tests', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, ACT, or SAT' },
    ],
    sections: [
      {
        headingEn: 'Berea undergraduate departments, Work Program & financial-need gate',
        bodyEn:
          'Located in Berea, Kentucky, Berea College is an undergraduate-only federally recognized Work College offering Bachelor of Arts and Bachelor of Science degrees across Computer Science, Biology, Chemistry, Agriculture and Natural Resources, Economics and Business, Engineering Technologies and Applied Design, Nursing, Education Studies, Communication, and Art and Art History.\n\nUnlike typical colleges, Berea admits only students who demonstrate high academic promise alongside strict financial need. Every enrolled student receives Berea’s Tuition Promise Scholarship (covering 100% of tuition) and participates in the mandatory Student Labor Program working on campus at least 10 hours per week.',
        sourceUrls: [
          'https://www.berea.edu/academics',
          'https://www.berea.edu/fullyfunded',
          'https://www.berea.edu/admissions/admission-information/apply/checklist-items',
        ],
      },
      {
        headingEn: 'Domestic financial eligibility, Early Action I/II & mandatory FAFSA',
        audience: 'domestic',
        bodyEn:
          'Because financial eligibility is an admission prerequisite at Berea, domestic U.S. citizens and permanent residents must submit the FAFSA so Berea can verify that their Student Aid Index / family income falls within Berea’s published eligibility cap (with special recruitment emphasis across Appalachia alongside nationwide access).\n\nDomestic freshmen apply free of charge via Berea’s online application across Early Action I, Early Action II, or rolling space-available review, submitting transcripts, counselor/teacher evaluations, and optional or placement ACT/SAT scores.',
        sourceUrls: [
          'https://www.berea.edu/fullyfunded',
          'https://www.berea.edu/admissions/admission-information/apply/checklist-items',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Undergraduate-only curriculum & transfer admission rules',
        bodyEn:
          'Berea College confers only bachelor’s degrees and does not offer master’s, doctoral, or post-baccalaureate programmes — applicants who have already completed a bachelor’s degree elsewhere are ineligible for admission. Transfer applicants without a prior four-year degree submit collegiate transcripts, financial-need documentation, and good-standing verification.',
        sourceUrls: [
          'https://www.berea.edu/academics',
          'https://www.berea.edu/admissions/admission-information/apply/checklist-items',
        ],
      },
      {
        headingEn: 'International admission cohort: single autumn intake, exams & F-1 visas',
        audience: 'international',
        bodyEn:
          'Berea admits a highly selective cohort of international freshmen once per year for the autumn term, providing comprehensive funding alongside on-campus labor earnings. International candidates submit Berea’s free online application, secondary records, essays, financial-circumstance questionnaires, and at least one official test score from TOEFL iBT, IELTS Academic, the Duolingo English Test, SAT, or ACT.\n\nAdmitted international students receive Form I-20 support from Berea’s Center for International Education for F-1 visa interviews. Rules change frequently — verify current international deadlines and F-1 rules on berea.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.berea.edu/admissions/admission-information/apply/checklist-items/international-faqs',
          'https://www.berea.edu/fullyfunded',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students who already hold a bachelor’s degree or do not have financial need attend Berea College?',
        answerEn:
          'No. Berea is an undergraduate-only Work College whose charter restricts admission to first-degree undergraduates who meet Berea’s verified financial-need eligibility requirement.',
        sourceUrls: ['https://www.berea.edu/fullyfunded', 'https://www.berea.edu/admissions/admission-information/apply/checklist-items'],
      },
      {
        questionEn: 'Which standardized tests satisfy Berea College’s international application requirement?',
        answerEn:
          'Berea’s international admission FAQs state that international applicants submit official scores from at least one of TOEFL iBT, IELTS Academic, Duolingo English Test, ACT, or SAT.',
        sourceUrls: ['https://www.berea.edu/admissions/admission-information/apply/checklist-items/international-faqs'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['berea-college', 'university-of-kentucky', 'university-of-louisville'],
    relatedGuideSlugs: ['university-of-kentucky-admission-guide', 'fafsa-explained-how-to-apply', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Berea College — Academic Departments and Work College Overview', url: 'https://www.berea.edu/academics' },
      { label: 'Berea College — Tuition Promise and Financial Eligibility', url: 'https://www.berea.edu/fullyfunded' },
      { label: 'Berea Admissions — Application Checklist Items', url: 'https://www.berea.edu/admissions/admission-information/apply/checklist-items' },
      { label: 'Berea Admissions — International Applicant FAQs', url: 'https://www.berea.edu/admissions/admission-information/apply/checklist-items/international-faqs' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Berea College admission guide', 'Berea Tuition Promise scholarship', 'Berea College international admission', 'Work College Kentucky'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },
];
