import type { Guide } from '@/lib/guides';

export const ANZ_PROCESS_GUIDES: Guide[] = [
  {
    slug: 'new-zealand-studylink-student-allowance-and-loan-explained',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'NZ StudyLink Guide: Student Allowance, Student Loan & Fees Free',
    descriptionEn:
      'How domestic students in New Zealand finance tertiary study through StudyLink: weekly non-repayable Student Allowance vs repayable Student Loan (fees, course costs & living costs) and final-year Fees Free ending 31 Dec 2026.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Student Allowance', value: 'Weekly non-repayable living payment (typically ages 18–65, full-time)' },
      { label: 'Student Loan covers', value: 'Compulsory course fees, course-related materials & weekly living costs' },
      { label: 'Standard residency rule', value: 'NZ citizen or residence-class visa holder ordinarily resident ≥ 3 years' },
      { label: 'Final-year Fees Free window', value: 'Final year started ≥ 1 Jan 2025 & completed by 31 Dec 2026 via myIR' },
    ],
    sections: [
      {
        headingEn: 'Student Allowance vs Student Loan: what you repay and what you keep',
        bodyEn:
          'Administered by the Ministry of Social Development, StudyLink runs two separate domestic support streams in New Zealand. A Student Allowance is a weekly payment toward living expenses that you do not have to pay back, generally requiring full-time enrolment at an approved provider between ages 18 and 65 (with specific provisions for ages 16–17 or approved limited full-time study) and means-testing against personal, spousal, or parental income.\n\nA Student Loan, by contrast, must be repaid through Inland Revenue and breaks into three components: compulsory tuition/course fees paid directly to the provider, course-related costs (such as books or a computer), and weekly Student Loan living costs for students who do not receive a full Student Allowance. StudyLink notes that a Student Loan cannot be used to pay lump-sum hostel or hall-of-residence accommodation charges.',
        sourceUrls: [
          'https://www.studylink.govt.nz/products/a-z-products/student-allowance/index.html',
          'https://www.studylink.govt.nz/products/a-z-products/student-loan/index.html',
        ],
      },
      {
        headingEn: 'Three-year residency rule, 2-EFTS course cap & RealMe filing',
        bodyEn:
          'To qualify for either a Student Allowance or a Student Loan, most applicants must be a New Zealand citizen or ordinarily resident in New Zealand while having both lived in New Zealand for at least three years and held a residence class visa for at least three years (separate refugee and protected-person categories exist on studylink.govt.nz).\n\nYour qualification must be approved by the Tertiary Education Commission, and a Student Loan covers study loads up to 2 EFTS per year (roughly 240 points or credits). First-time applicants verify their identity via a RealMe login in MyStudyLink and submit supporting identity and bank evidence well ahead of semester start.',
        sourceUrls: [
          'https://www.studylink.govt.nz/products/a-z-products/student-allowance/index.html',
          'https://www.studylink.govt.nz/products/a-z-products/student-loan/index.html',
        ],
      },
      {
        headingEn: 'How final-year Fees Free works through Inland Revenue until 31 December 2026',
        bodyEn:
          'Unlike first-year fee waivers in past cycles, New Zealand’s final-year Fees Free scheme is claimed retrospectively through Inland Revenue (myIR) only after you finish your first eligible qualification or work-based programme — meaning students still arrange upfront payment or a StudyLink Student Loan when enrolling.\n\nInland Revenue specifies that to claim final-year Fees Free, you must have started your final year on or after 1 January 2025 and must complete the qualification on or before 31 December 2026; if you hold a Student Loan, the entitlement is credited directly toward your loan balance. Always verify current residency and cut-off dates on studylink.govt.nz and feesfree.govt.nz.',
        sourceUrls: ['https://www.feesfree.govt.nz/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a New Zealand Student Loan pay lump-sum university hall of residence deposits?',
        answerEn:
          'No. StudyLink states that the Student Loan covers compulsory course fees, course-related materials, and weekly living costs, and does not cover lump-sum hostel or hall-of-residence accommodation bills.',
        sourceUrls: ['https://www.studylink.govt.nz/products/a-z-products/student-loan/index.html'],
      },
      {
        questionEn: 'When does New Zealand’s final-year Fees Free scheme end?',
        answerEn:
          'Per Inland Revenue (feesfree.govt.nz), eligible first-time learners must start their final year on or after 1 January 2025 and finish their qualification or programme by 31 December 2026, then claim via myIR.',
        sourceUrls: ['https://www.feesfree.govt.nz/'],
      },
    ],
    relatedExamSlugs: ['ucat-anz'],
    relatedCollegeSlugs: ['university-of-auckland', 'university-of-otago', 'university-of-canterbury', 'ara-institute-of-canterbury'],
    relatedGuideSlugs: [
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      'direct-application-to-new-zealand-universities-explained',
      'ird-number-and-student-tax-in-new-zealand-guide',
    ],
    sources: [
      { label: 'StudyLink NZ — Student Allowance Eligibility & Residency', url: 'https://www.studylink.govt.nz/products/a-z-products/student-allowance/index.html' },
      { label: 'StudyLink NZ — Student Loan Components & 2-EFTS Cap', url: 'https://www.studylink.govt.nz/products/a-z-products/student-loan/index.html' },
      { label: 'New Zealand Inland Revenue — Final-Year Fees Free (Ending 31 Dec 2026)', url: 'https://www.feesfree.govt.nz/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['StudyLink New Zealand Student Allowance', 'NZ Student Loan living costs', 'Fees Free New Zealand 2026'],
    tags: ['anz-tuition-scholarships', 'scholarships-and-funding-anz-in-depth', 'scholarships'],
  },
  {
    slug: 'acer-isat-and-stat-admission-tests-australia-explained',
    category: 'exam-prep',
    region: 'australia-nz',
    titleEn: 'ACER ISAT & STAT Explained: Admissions Tests in Australia',
    descriptionEn:
      'Side-by-side breakdown of ACER’s two reasoning tests for Australian university entry: the 3-hour International Student Admissions Test (ISAT) for medicine/health and the Skills for Tertiary Admissions Test (STAT) for non-Year-12 domestic pathways.',
    readMinutes: 5,
    keyFacts: [
      { label: 'ISAT target group', value: 'International medicine, dentistry, vet & allied-health applicants (3 hrs, 100 MCQs, A$440)' },
      { label: 'ISAT score currency', value: 'Current for 2 years; 12-month minimum wait before re-sitting' },
      { label: 'STAT target group', value: 'Domestic mature-age / alternative-entry tertiary applicants (100–200 scale)' },
      { label: 'STAT format & currency', value: 'Multiple Choice (120 min, A$250) & Written English (60 min, A$230); valid 3 years' },
    ],
    sections: [
      {
        headingEn: 'Why ACER runs both ISAT and STAT — and who takes which test',
        bodyEn:
          'Although both tests are developed by the Australian Council for Educational Research (ACER) and measure verbal/critical and quantitative reasoning rather than memorised school syllabi, ISAT and STAT serve completely different applicant cohorts.\n\nThe International Student Admissions Test (ISAT) is required specifically for international student-visa applicants targeting competitive undergraduate or direct-entry clinical degrees — including medicine, dentistry, veterinary medicine, occupational therapy, and speech therapy — at participating universities in Australia (and selected partners in Ireland and Europe). By contrast, the Skills for Tertiary Admissions Test (STAT — formerly the Special Tertiary Admissions Test) provides an alternative aptitude rank for domestic mature-age, VET, or non-ATAR applicants applying via state Tertiary Admissions Centres.',
        sourceUrls: ['https://isat.acer.org/', 'https://stat.acer.org/au'],
      },
      {
        headingEn: 'ISAT structure: 100 questions, four annual windows & 12-month resit rule',
        audience: 'international',
        bodyEn:
          'ISAT runs as a three-hour, 100-question online multiple-choice test proctored remotely via ProctorU across four annual windows (January, April–May, July–August, and October–November in the 2027 schedule, with the final two days of each window reserved for resits). Questions split across Critical Reasoning (humanities and social-science passages) and Quantitative Reasoning (scientific and mathematical problem solving).\n\nRegistration costs A$440, results are released within two weeks of the window closing, and scores remain current for two years — with a strict rule that candidates cannot re-sit ISAT until 12 months have passed since their previous attempt.',
        sourceUrls: ['https://isat.acer.org/', 'https://isat.acer.org/results'],
      },
      {
        headingEn: 'STAT Multiple Choice vs Written English, 100–200 scoring & TAC rules',
        audience: 'domestic',
        bodyEn:
          'STAT offers two separate online components that applicants take individually or together depending on course prerequisites: STAT Multiple Choice (120 minutes, A$250) and STAT Written English (60 minutes, two short essays, A$230). Candidates living in metropolitan Perth book STAT through Western Australia’s Tertiary Institutions Service Centre (TISC), whereas regional WA and interstate candidates book online via ACER.\n\nScores are reported on a 100–200 scale with a mean of 150 (no pass/fail cutoff) and carry a three-year ACER validity from date of issue, though individual universities may set shorter recency rules.',
        sourceUrls: ['https://stat.acer.org/au', 'https://stat.acer.org/au/results'],
      },
    ],
    faqs: [
      {
        questionEn: 'Should international medical applicants to Australia sit UCAT ANZ or ISAT?',
        answerEn:
          'Check each medical school’s international admissions guide carefully: some Australian universities require ISAT for international undergraduate medicine/dentistry applicants (such as UNSW Sydney and Monash), while others accept UCAT ANZ or GAMSAT depending on degree structure.',
        sourceUrls: ['https://isat.acer.org/'],
      },
      {
        questionEn: 'How long are ISAT and STAT scores valid?',
        answerEn:
          'ACER considers ISAT results current for two years (with a 12-month resit gap) and STAT results valid for three years from issue, subject to any shorter university-specific limit.',
        sourceUrls: ['https://isat.acer.org/results', 'https://stat.acer.org/au/results'],
      },
    ],
    relatedExamSlugs: ['isat', 'stat', 'ucat-anz', 'gamsat'],
    relatedCollegeSlugs: ['unsw-sydney', 'university-of-western-australia', 'university-of-sydney', 'flinders-university'],
    relatedGuideSlugs: [
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      'how-to-shortlist-universities-and-courses-australia-new-zealand',
      'amc-assessment-for-international-medical-graduates-australia',
    ],
    sources: [
      { label: 'ACER — International Student Admissions Test (ISAT)', url: 'https://isat.acer.org/' },
      { label: 'ACER — ISAT Results & Two-Year Currency', url: 'https://isat.acer.org/results' },
      { label: 'ACER — Skills for Tertiary Admissions Test (STAT)', url: 'https://stat.acer.org/au' },
      { label: 'ACER — STAT Scoring & Three-Year Validity', url: 'https://stat.acer.org/au/results' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['ISAT vs STAT Australia', 'ACER ISAT medicine Australia', 'Skills for Tertiary Admissions Test STAT'],
    tags: ['anz-admissions', 'health-and-medical-professions-anz-in-depth', 'exam-preparation'],
  },
];
