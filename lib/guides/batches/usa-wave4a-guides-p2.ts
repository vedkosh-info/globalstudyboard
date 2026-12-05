import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 4A — Dedicated University Admission Guides for USA (Part 2: 21 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const USA_WAVE4A_GUIDES_P2: Guide[] = [
  {
    slug: 'xavier-university-of-louisiana-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Xavier University of Louisiana (XULA) Admission Guide',
    descriptionEn:
      'Admissions guide to Xavier University of Louisiana (XULA) in New Orleans: Common App and XULA freshman entry, pre-medical Arts & Sciences, College of Pharmacy (PharmD), and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'New Orleans campus', value: 'Private HBCU university in New Orleans, Louisiana' },
      { label: 'Colleges', value: 'College of Arts & Sciences, College of Pharmacy, and Graduate School' },
      { label: 'Undergraduate portals', value: 'Common App or XULA online application (test-optional review)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'New Orleans colleges, pre-medical STEM, Pharmacy & Common App entry',
        bodyEn:
          'Located in New Orleans, Louisiana, Xavier University of Louisiana (XULA) organises instruction across the College of Arts & Sciences (offering undergraduate majors in biological sciences, chemistry, computing, business, and pre-health tracks), the College of Pharmacy, and the Graduate School.\n\nFirst-time freshmen apply via the Common App or XULA’s online application. Undergraduate admission is evaluated under a test-optional policy for SAT and ACT scores alongside official high-school transcripts and secondary academic rigor.',
        sourceUrls: [
          'https://www.xula.edu/academics/collegeprogram.html',
          'https://www.xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html',
        ],
      },
      {
        headingEn: 'Private tuition schedule, merit scholarships & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'As a private institution, XULA charges one undergraduate tuition and residential schedule rather than in-state vs out-of-state tiers, awarding institutional merit scholarships based on secondary academic performance and timely application.\n\nU.S. citizens and permanent residents file the FAFSA to combine federal Pell Grants, Direct Loans, Louisiana TOPS awards (for eligible state residents), and XULA institutional aid.',
        sourceUrls: [
          'https://www.xula.edu/fiscal-services/office-of-student-accounts/office-of-student-accounts-tuition-fees-residential-housing-and-other-costs.html',
          'https://www.xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'College of Pharmacy (PharmD) & XULA Graduate School pathways',
        bodyEn:
          'Candidates seeking the Doctor of Pharmacy (PharmD) apply through PharmCAS and the XULA College of Pharmacy after completing required pre-pharmacy science prerequisites. Master’s and graduate-level health, counseling, public health, and education applicants apply through the XULA Graduate School.',
        sourceUrls: [
          'https://www.xula.edu/graduateschool/index.html',
          'https://www.xula.edu/academics/collegeprogram.html',
        ],
      },
      {
        headingEn: 'International Gold Rush: credential evaluations, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International applicants work with XULA’s Office of Admissions and the Center for Intercultural and International Programs, submitting evaluated foreign academic transcripts and English-proficiency scores from TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students provide certified financial documentation covering XULA’s annual tuition and housing schedule to receive Form I-20 for F-1 visa appointments. Rules change frequently — verify current deadlines and SEVIS requirements on xula.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.xula.edu/international-ed/department-of-center-for-intercultural-and-international-programs/international-students.html',
          'https://www.xula.edu/fiscal-services/office-of-student-accounts/office-of-student-accounts-tuition-fees-residential-housing-and-other-costs.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores required for freshman admission to Xavier University of Louisiana?',
        answerEn:
          'No. XULA reviews first-time freshman applications on a test-optional basis, though students may submit SAT or ACT scores if desired.',
        sourceUrls: ['https://www.xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html'],
      },
      {
        questionEn: 'Which English-language tests are accepted for international admission at XULA?',
        answerEn:
          'XULA’s international student guidelines list TOEFL iBT, IELTS Academic, and the Duolingo English Test among accepted English-proficiency options.',
        sourceUrls: ['https://www.xula.edu/international-ed/department-of-center-for-intercultural-and-international-programs/international-students.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['xavier-university-of-louisiana', 'louisiana-state-university', 'lsu-new-orleans', 'tulane-university'],
    relatedGuideSlugs: ['lsu-new-orleans-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Xavier University of Louisiana — Colleges and Academic Programmes', url: 'https://www.xula.edu/academics/collegeprogram.html' },
      { label: 'XULA Admissions — First-Time Freshmen', url: 'https://www.xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html' },
      { label: 'XULA — International Student Admissions and Support', url: 'https://www.xula.edu/international-ed/department-of-center-for-intercultural-and-international-programs/international-students.html' },
      { label: 'XULA — Graduate School', url: 'https://www.xula.edu/graduateschool/index.html' },
      { label: 'XULA Student Accounts — Tuition, Fees and Residential Costs', url: 'https://www.xula.edu/fiscal-services/office-of-student-accounts/office-of-student-accounts-tuition-fees-residential-housing-and-other-costs.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Xavier University of Louisiana admission guide', 'XULA New Orleans admissions', 'XULA College of Pharmacy', 'XULA international students'],
    tags: ['us-admissions'],
  },

  {
    slug: 'bowdoin-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Bowdoin College Admission Guide: Brunswick, ED & No-Loan Aid',
    descriptionEn:
      'Admissions guide to Bowdoin College in Brunswick, Maine: test-optional pioneer policy, Common App/Coalition/QuestBridge ED I/II & RD rounds, no-loan need-blind aid, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Coastal Maine campus', value: 'Private undergraduate liberal-arts college in Brunswick, Maine' },
      { label: 'Degree focus', value: 'Bachelor of Arts (AB) across 40+ liberal-arts majors & interdisciplinary programmes' },
      { label: 'Application portals', value: 'Common App, Coalition Application, or QuestBridge (ED I, ED II & RD)' },
      { label: 'Testing & English', value: 'Longstanding test-optional SAT/ACT; TOEFL iBT, IELTS, Duolingo, or C1 Advanced' },
    ],
    sections: [
      {
        headingEn: 'Brunswick liberal-arts departments, test-optional heritage & ED/RD rounds',
        bodyEn:
          'Located in coastal Brunswick, Maine, with marine field stations at Schiller Coastal Studies Center and Kent Island, Bowdoin College offers an exclusively undergraduate Bachelor of Arts curriculum spanning natural sciences, mathematics, computer science, social sciences, humanities, arts, and Arctic/environmental studies.\n\nProspective first-year students apply through the Common App, the Coalition Application, or QuestBridge across Early Decision I, Early Decision II, and Regular Decision. Having made SAT and ACT submission optional in 1969, Bowdoin reviews standardized scores only when an applicant chooses to report them.',
        sourceUrls: [
          'https://www.bowdoin.edu/academics/index.html',
          'https://www.bowdoin.edu/computer-science/index.html',
          'https://www.bowdoin.edu/admissions/apply/index.html',
        ],
      },
      {
        headingEn: 'Comprehensive private fee, no-loan financial aid & FAFSA / CSS',
        audience: 'domestic',
        bodyEn:
          'As a private residential college, Bowdoin publishes one comprehensive tuition, housing, and dining fee regardless of state residency, meeting 100% of calculated financial need with grants and campus employment rather than packaged student loans.\n\nU.S. citizens and permanent residents seeking institutional financial aid file both the FAFSA and the CSS Profile alongside tax documentation by their round’s aid deadline.',
        sourceUrls: [
          'https://www.bowdoin.edu/admissions/costs-and-aid/index.html',
          'https://www.bowdoin.edu/admissions/apply/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Undergraduate-only AB focus, dual-degree engineering & transfers',
        bodyEn:
          'Bowdoin confers only the undergraduate Bachelor of Arts degree and does not operate graduate schools. Students interested in engineering can combine a Bowdoin liberal-arts foundation with partner dual-degree engineering pathways, while a small cohort of transfer students is admitted each year via spring transfer review.',
        sourceUrls: [
          'https://www.bowdoin.edu/academics/index.html',
          'https://www.bowdoin.edu/admissions/apply/index.html',
        ],
      },
      {
        headingEn: 'International Polar Bears: English proficiency, need-blind aid & I-20',
        audience: 'international',
        bodyEn:
          'Bowdoin extends need-blind admission and full demonstrated-need grant packages to international first-year applicants on the same basis as domestic applicants (via the CSS Profile). Non-native English speakers educated outside English-medium secondary schools submit TOEFL iBT, IELTS Academic, the Duolingo English Test, or Cambridge C1 Advanced.\n\nEnrolling international students coordinate with Bowdoin’s International Student Advisor to obtain Form I-20 for F-1 student visa processing. Rules change frequently — verify current deadlines and SEVIS rules on bowdoin.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.bowdoin.edu/admissions/apply/international-students/index.html',
          'https://www.bowdoin.edu/admissions/costs-and-aid/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Bowdoin College offer graduate or master’s programmes?',
        answerEn:
          'No. Bowdoin is an exclusively undergraduate residential liberal-arts college conferring the Bachelor of Arts degree.',
        sourceUrls: ['https://www.bowdoin.edu/academics/index.html'],
      },
      {
        questionEn: 'Which English-proficiency exams are accepted for international applicants to Bowdoin?',
        answerEn:
          'Bowdoin accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced when secondary instruction was not in English.',
        sourceUrls: ['https://www.bowdoin.edu/admissions/apply/international-students/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['bowdoin-college', 'university-of-maine', 'university-of-southern-maine', 'middlebury-college'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'fafsa-explained-how-to-apply', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Bowdoin College — Academics and Liberal-Arts Curriculum', url: 'https://www.bowdoin.edu/academics/index.html' },
      { label: 'Bowdoin College — Department of Computer Science', url: 'https://www.bowdoin.edu/computer-science/index.html' },
      { label: 'Bowdoin Admissions — Apply Overview', url: 'https://www.bowdoin.edu/admissions/apply/index.html' },
      { label: 'Bowdoin Admissions — International Students', url: 'https://www.bowdoin.edu/admissions/apply/international-students/index.html' },
      { label: 'Bowdoin Admissions — Costs and Financial Aid', url: 'https://www.bowdoin.edu/admissions/costs-and-aid/index.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Bowdoin College admission guide', 'Bowdoin need-blind international aid', 'Bowdoin Brunswick Maine admissions', 'Bowdoin test-optional'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'university-of-southern-maine-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Southern Maine (USM) Portland Admission Guide',
    descriptionEn:
      'Admissions guide to the University of Southern Maine (USM) in Portland, Gorham & Lewiston: Common App entry, Nursing, Science & Tech, Maine Law affiliation, graduate degrees, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Tri-campus metro hub', value: 'Public University of Maine System campus in Portland, Gorham & Lewiston-Auburn' },
      { label: 'Colleges', value: 'Science & Tech, Nursing & Health, Management & Human Service, Arts/Humanities & Education' },
      { label: 'Application routes', value: 'Common App or University of Maine System application' },
      { label: 'Advanced degrees', value: 'Master’s, graduate certificates, PhD/PsyD/DNP & professional pathways' },
    ],
    sections: [
      {
        headingEn: 'Portland & Gorham colleges, Nursing, STEM & Common App entry',
        bodyEn:
          'Operating campuses in Portland, Gorham, and Lewiston-Auburn, the University of Southern Maine (USM) delivers undergraduate and postgraduate programmes across the College of Science, Technology, and Health (spanning the College of Science and Technology and Nursing and Health Professions), the College of Management and Human Service, and the College of Arts, Humanities, and Social Sciences (including the School of Music and teacher education).\n\nFirst-year and transfer undergraduates apply via the Common App or the University of Maine System application with no application fee, checking USM’s Office of Admissions for test-optional review and competitive prerequisites in Nursing and Music.',
        sourceUrls: [
          'https://catalog.usm.maine.edu/',
          'https://usm.maine.edu/academics/',
          'https://usm.maine.edu/office-of-admissions/',
        ],
      },
      {
        headingEn: 'Maine resident tuition, New England regional rates & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'USM publishes separate per-credit tuition schedules for Maine residents, New England Regional Student Program qualifiers, and out-of-state students, alongside automatic merit scholarship consideration for incoming freshmen.\n\nU.S. citizens and permanent residents submit the FAFSA to combine federal Pell Grants, Direct Loans, Maine State Grant awards, and USM scholarships.',
        sourceUrls: [
          'https://usm.maine.edu/prospective-students/costs-and-financial-aid/',
          'https://usm.maine.edu/office-of-admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate master’s, doctoral & professional degree admissions',
        bodyEn:
          'Postgraduate candidates pursuing master’s degrees (such as MBA, Public Policy, Social Work, Counseling, Cybersecurity, or Nursing), Certificates of Advanced Study, or doctoral degrees apply through USM Graduate Admissions, checking programme listings for transcripts, recommendations, and whether GRE or GMAT scores are waived or optional.',
        sourceUrls: [
          'https://usm.maine.edu/academics/',
          'https://catalog.usm.maine.edu/',
        ],
      },
      {
        headingEn: 'International Huskies: credential evaluation, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow USM’s international admissions checklist, submitting official transcripts (with NACES credential evaluations where specified), English-proficiency documentation, passport copies, and declaration-of-finances forms.\n\nOnce admitted and financially verified, students receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on usm.maine.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://usm.maine.edu/prospective-students/international-students/',
          'https://usm.maine.edu/prospective-students/costs-and-financial-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are University of Southern Maine classes held?',
        answerEn:
          'USM operates three campuses in southern Maine — urban Portland, residential Gorham, and Lewiston-Auburn — alongside online programmes.',
        sourceUrls: ['https://usm.maine.edu/office-of-admissions/', 'https://usm.maine.edu/academics/'],
      },
      {
        questionEn: 'Does USM charge an undergraduate application fee?',
        answerEn:
          'Check USM’s Office of Admissions portal before applying; USM participates in the University of Maine System and Common App undergraduate workflows and publishes fee-waiver / no-fee terms on its admissions page.',
        sourceUrls: ['https://usm.maine.edu/office-of-admissions/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'gre', 'gmat'],
    relatedCollegeSlugs: ['university-of-southern-maine', 'university-of-maine', 'bowdoin-college'],
    relatedGuideSlugs: ['university-of-maine-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'USM Catalog — Academic Colleges and Departments', url: 'https://catalog.usm.maine.edu/' },
      { label: 'USM — Academic Programmes Overview', url: 'https://usm.maine.edu/academics/' },
      { label: 'USM — Office of Admissions', url: 'https://usm.maine.edu/office-of-admissions/' },
      { label: 'USM — International Students Admissions', url: 'https://usm.maine.edu/prospective-students/international-students/' },
      { label: 'USM — Costs and Financial Aid', url: 'https://usm.maine.edu/prospective-students/costs-and-financial-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Southern Maine admission guide', 'USM Portland Maine admissions', 'USM Nursing admissions', 'USM international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'wayne-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Wayne State University Detroit Admission Guide: R1, MD & Law',
    descriptionEn:
      'Admissions guide to Wayne State University in Midtown Detroit, Michigan: Common App and Warrior freshman entry, Engineering & Computing, Ilitch Business, Graduate School, MD/JD/PharmD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Midtown Detroit R1', value: 'Public urban research university in Detroit, Michigan' },
      { label: 'First-year portals', value: 'Wayne State application or Common App (test-optional pathway available)' },
      { label: 'Academic breadth', value: '350+ programmes across Engineering, Ilitch Business, Medicine, Law, Pharmacy & Arts' },
      { label: 'Cross-border note', value: 'Great Lakes / Ontario tuition rates alongside F-1 international pathways' },
    ],
    sections: [
      {
        headingEn: 'Midtown Detroit schools, Engineering, Ilitch Business & freshman entry',
        bodyEn:
          'Located in Midtown Detroit’s cultural and medical district, Wayne State University spans 13 schools and colleges offering bachelor’s through doctoral degrees across Computer Science, Electrical, Mechanical, Chemical, Civil, Industrial, and Biomedical Engineering, Mike Ilitch School of Business Administration, Liberal Arts and Sciences, Fine, Performing and Communication Arts, Education, Nursing, Pharmacy and Health Sciences, Law, and the School of Medicine.\n\nIncoming freshmen apply via Wayne State’s online application or the Common App, submitting official high-school transcripts and choosing whether to include SAT or ACT scores under Wayne State’s first-year testing policy.',
        sourceUrls: [
          'https://wayne.edu/programs',
          'https://wayne.edu/admissions/first-year',
        ],
      },
      {
        headingEn: 'Michigan resident tuition, Wayne State Guarantee & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Wayne State publishes separate tuition schedules for Michigan residents and non-residents (plus Great Lakes regional tuition initiatives for qualifying neighboring-state and Ontario residents).\n\nDomestic students file the FAFSA by Wayne State’s priority deadline to be evaluated for federal Pell Grants, Michigan Achievement Scholarships, the Heart of Detroit / Wayne State Guarantee tuition programmes for eligible residents, and Warrior merit awards.',
        sourceUrls: [
          'https://wayne.edu/admissions',
          'https://wayne.edu/admissions/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s/PhD vs Medicine (MD), Law (JD) & PharmD',
        bodyEn:
          'Master’s and PhD applicants apply through the Wayne State Graduate School portal according to departmental deadlines, transcripts, and research statements. Professional-school candidates for the School of Medicine (MD), Wayne Law (JD/LLM), and Eugene Applebaum College of Pharmacy and Health Sciences (PharmD/DPT) apply through AMCAS, LSAC, or PharmCAS/PTCAS.',
        sourceUrls: [
          'https://gradschool.wayne.edu/',
          'https://wayne.edu/programs',
        ],
      },
      {
        headingEn: 'International Warriors & Canadian commuters: English rules & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow Wayne State’s Office of International Students and Scholars / International Admissions checklist, providing official transcripts, credential evaluations where required, and proof of English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students requiring F-1 status submit financial-statement documentation to obtain Form I-20 (including cross-border Windsor/Ontario commuter F-1 rules where applicable). Rules change frequently — verify current requirements on wayne.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://wayne.edu/admissions/international',
          'https://wayne.edu/admissions/international/english-proficiency',
          'https://gradschool.wayne.edu/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can first-year applicants apply to Wayne State University without SAT or ACT scores?',
        answerEn:
          'Wayne State offers a test-optional first-year admission pathway alongside score-submitted review; check the first-year admissions page for Honours and direct-medical programme rules.',
        sourceUrls: ['https://wayne.edu/admissions/first-year'],
      },
      {
        questionEn: 'Where do master’s and PhD candidates submit Wayne State applications?',
        answerEn:
          'Research master’s and PhD applicants apply via gradschool.wayne.edu, while MD, JD, and PharmD candidates use their respective centralized professional application portals.',
        sourceUrls: ['https://gradschool.wayne.edu/', 'https://wayne.edu/programs'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['wayne-state-university', 'university-of-michigan-ann-arbor', 'michigan-state-university'],
    relatedGuideSlugs: ['how-to-get-into-university-of-michigan', 'how-to-get-into-michigan-state', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Wayne State University — Academic Programmes Inventory', url: 'https://wayne.edu/programs' },
      { label: 'Wayne State Admissions — First-Year Applicants', url: 'https://wayne.edu/admissions/first-year' },
      { label: 'Wayne State Admissions — International Applicants', url: 'https://wayne.edu/admissions/international' },
      { label: 'Wayne State Admissions — International English Proficiency', url: 'https://wayne.edu/admissions/international/english-proficiency' },
      { label: 'Wayne State Admissions — Overview and Affordability', url: 'https://wayne.edu/admissions' },
      { label: 'Wayne State University — Graduate School', url: 'https://gradschool.wayne.edu/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Wayne State University admission guide', 'Wayne State Detroit admissions', 'Mike Ilitch School of Business', 'Wayne State international admissions'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'university-of-st-thomas-minnesota-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of St. Thomas (Minnesota) Admission Guide',
    descriptionEn:
      'Admissions guide to the University of St. Thomas in Saint Paul & Minneapolis, Minnesota: Common App entry, Dougherty Two-Year College, Opus Business, Engineering, Law, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Twin Cities campuses', value: 'Private university in Saint Paul and downtown Minneapolis, Minnesota' },
      { label: 'Degree span', value: 'Associate (Dougherty Family College), bachelor’s, master’s, doctoral & JD' },
      { label: 'Undergraduate review', value: 'Common App or St. Thomas application (test-optional SAT/ACT review)' },
      { label: 'Major schools', value: 'Opus Business, Engineering, Arts & Sciences, Morrison Health, Education & Law' },
    ],
    sections: [
      {
        headingEn: 'Saint Paul & Minneapolis campuses, Opus Business, Engineering & entry',
        bodyEn:
          'Operating campuses in Saint Paul and downtown Minneapolis, Minnesota, the University of St. Thomas organises degree programmes across the College of Arts & Sciences, the Opus College of Business, the School of Engineering, the Morrison Family College of Health (including nursing and social work), the School of Education, the School of Law, and the two-year Dougherty Family College.\n\nFirst-year bachelor’s applicants apply free via the St. Thomas online application or the Common App under Early Action or Regular Decision, with test-optional review for SAT and ACT scores.',
        sourceUrls: [
          'https://www.stthomas.edu/academics/index.html',
          'https://www.stthomas.edu/admissions/undergraduate/index.html',
        ],
      },
      {
        headingEn: 'Private Twin Cities tuition, Dougherty Associate model & FAFSA',
        audience: 'domestic',
        bodyEn:
          'As a private university, St. Thomas charges one bachelor’s tuition schedule regardless of state residency while offering substantial merit scholarships; separately, the Dougherty Family College in Minneapolis provides a low-cost cohort Associate of Arts pathway designed to transition directly into four-year majors.\n\nU.S. citizens and eligible non-citizens file the FAFSA for federal Pell Grants, Minnesota State Grants (for eligible state residents), and institutional need/merit packages.',
        sourceUrls: [
          'https://dfc.stthomas.edu/admissions-tuition/index.html',
          'https://www.stthomas.edu/admissions/undergraduate/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate master’s, doctoral & Minneapolis School of Law (JD)',
        bodyEn:
          'Master’s and doctoral candidates in software/data science, engineering, Opus MBA/business programmes, psychology, and education apply through St. Thomas Graduate Admissions, while Juris Doctor (JD) and LLM candidates apply through LSAC and the School of Law in Minneapolis.',
        sourceUrls: [
          'https://www.stthomas.edu/admissions/graduate/index.html',
          'https://www.stthomas.edu/academics/index.html',
        ],
      },
      {
        headingEn: 'International Tommies: overseas transcripts, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow St. Thomas’s International Admissions instructions, submitting official transcripts, international merit-scholarship materials, and English-proficiency scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced.\n\nAdmitted students verify financial resources with Office of International Students & Scholars to obtain Form I-20 for F-1 visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on stthomas.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.stthomas.edu/admissions/international/index.html',
          'https://www.stthomas.edu/admissions/international/undergraduate/index.html',
          'https://www.stthomas.edu/admissions/international/undergraduate/english-proficiency/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of St. Thomas offer both associate and four-year bachelor’s degrees?',
        answerEn:
          'Yes. The Dougherty Family College on the Minneapolis campus awards two-year Associate of Arts degrees, while the Saint Paul and Minneapolis schools award bachelor’s, master’s, doctoral, and law degrees.',
        sourceUrls: ['https://dfc.stthomas.edu/admissions-tuition/index.html', 'https://www.stthomas.edu/academics/index.html'],
      },
      {
        questionEn: 'Are SAT or ACT scores required for undergraduate admission to St. Thomas?',
        answerEn:
          'No. St. Thomas evaluates first-year undergraduate applications on a test-optional basis.',
        sourceUrls: ['https://www.stthomas.edu/admissions/undergraduate/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced', 'lsat'],
    relatedCollegeSlugs: ['university-of-st-thomas-minnesota', 'university-of-minnesota-twin-cities', 'minnesota-state-university-mankato'],
    relatedGuideSlugs: ['how-to-get-into-university-of-minnesota', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'University of St. Thomas — Academic Schools and Colleges', url: 'https://www.stthomas.edu/academics/index.html' },
      { label: 'St. Thomas — Undergraduate Admissions', url: 'https://www.stthomas.edu/admissions/undergraduate/index.html' },
      { label: 'St. Thomas — International Admissions', url: 'https://www.stthomas.edu/admissions/international/index.html' },
      { label: 'St. Thomas — International Undergraduate Admissions', url: 'https://www.stthomas.edu/admissions/international/undergraduate/index.html' },
      { label: 'St. Thomas — International English-Proficiency Options', url: 'https://www.stthomas.edu/admissions/international/undergraduate/english-proficiency/index.html' },
      { label: 'St. Thomas — Graduate Admissions', url: 'https://www.stthomas.edu/admissions/graduate/index.html' },
      { label: 'Dougherty Family College — Admissions and Tuition', url: 'https://dfc.stthomas.edu/admissions-tuition/index.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of St Thomas Minnesota admission guide', 'Opus College of Business', 'Dougherty Family College', 'St Thomas Twin Cities admissions'],
    tags: ['us-admissions'],
  },

  {
    slug: 'minnesota-state-university-mankato-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Minnesota State University, Mankato Admission Guide',
    descriptionEn:
      'Admissions guide to Minnesota State University, Mankato: guaranteed/holistic freshman entry, Aviation/Engineering/Business & Health programmes, Maverick Global scholarships, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'System flagship', value: 'Public Minnesota State system university in Mankato (plus Twin Cities Edina site)' },
      { label: 'Degree levels', value: 'Associate, bachelor’s, master’s, specialist & applied/professional doctorates' },
      { label: 'International English', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Scholarship model', value: 'Cultural Contribution / Maverick international scholarship reduces non-resident rate' },
    ],
    sections: [
      {
        headingEn: 'Mankato programmes, Engineering, Aviation, Business & freshman entry',
        bodyEn:
          'Located in Mankato, Minnesota, with Twin Cities Metro offerings in Edina, Minnesota State University, Mankato delivers over 130 undergraduate and 85+ graduate programmes across Science, Engineering and Technology (including Iron Range/Twin Cities engineering twins and aviation), Business (including Accounting and Agribusiness), Allied Health and Nursing, Education, and Humanities & Social Sciences.\n\nFirst-year domestic applicants apply through the Minnesota State online portal, qualifying automatically when meeting published class-rank or GPA thresholds without requiring ACT or SAT scores.',
        sourceUrls: [
          'https://www.mnsu.edu/programs/',
          'https://www.mnsu.edu/become-a-student/undergraduate-students/',
        ],
      },
      {
        headingEn: 'Minnesota resident tuition, reciprocity agreements & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Minnesota State Mankato publishes separate tuition bands for Minnesota residents, reciprocity residents (Wisconsin, North Dakota, South Dakota, and Manitoba), Midwest Student Exchange qualifiers, and non-residents.\n\nU.S. citizens and permanent residents file the FAFSA for federal Pell Grants, Minnesota State Grants / North Star Promise (for eligible state residents), and Maverick scholarships.',
        sourceUrls: [
          'https://www.mnsu.edu/paying-for-college/cost-of-attendance/',
          'https://www.mnsu.edu/become-a-student/undergraduate-students/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s, specialist & applied doctoral (EdD, PsyD, DNP) pathways',
        bodyEn:
          'Postgraduate candidates apply through the College of Graduate Studies and Research for master’s degrees, graduate certificates, specialist credentials, and applied doctorates such as School Psychology (PsyD), Educational Leadership (EdD), and Nursing Practice (DNP). Each programme specifies its own GPA, prerequisite, and clinical/licensure requirements.',
        sourceUrls: [
          'https://www.mnsu.edu/find-a-program/graduate-programs/',
          'https://www.mnsu.edu/academic-catalog/',
        ],
      },
      {
        headingEn: 'International Mavericks: English exams, Cultural Scholarship & Form I-20',
        audience: 'international',
        bodyEn:
          'International freshmen apply through Kearney International Center’s undergraduate checklist, submitting secondary transcripts, bank verification, and English-proficiency scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or qualifying SAT/ACT reading scores. Admitted F-1 undergraduates are considered for the International Maverick Cultural Contribution Scholarship.\n\nOnce admitted and financially cleared, students receive Form I-20 for F-1 student visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on mnsu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.mnsu.edu/become-a-student/international-students/',
          'https://www.mnsu.edu/become-a-student/international-students/requirements/international-first-year-students/',
          'https://www.mnsu.edu/paying-for-college/cost-of-attendance/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency exams are accepted for international freshmen at Minnesota State Mankato?',
        answerEn:
          'Minnesota State Mankato’s international first-year requirements accept TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, and qualifying SAT/ACT scores.',
        sourceUrls: ['https://www.mnsu.edu/become-a-student/international-students/requirements/international-first-year-students/'],
      },
      {
        questionEn: 'Do Wisconsin, North Dakota, and South Dakota residents qualify for tuition reciprocity at Mankato?',
        answerEn:
          'Check Minnesota State Mankato’s cost-of-attendance and reciprocity pages; Minnesota maintains interstate reciprocity agreements with Wisconsin, North Dakota, South Dakota, and Manitoba alongside Midwest exchange rates.',
        sourceUrls: ['https://www.mnsu.edu/paying-for-college/cost-of-attendance/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['minnesota-state-university-mankato', 'university-of-minnesota-twin-cities', 'university-of-st-thomas-minnesota'],
    relatedGuideSlugs: ['how-to-get-into-university-of-minnesota', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Minnesota State Mankato — Degree Programmes Directory', url: 'https://www.mnsu.edu/programs/' },
      { label: 'Minnesota State Mankato — Academic Catalog', url: 'https://www.mnsu.edu/academic-catalog/' },
      { label: 'Minnesota State Mankato — Undergraduate Admissions', url: 'https://www.mnsu.edu/become-a-student/undergraduate-students/' },
      { label: 'Minnesota State Mankato — International Students Overview', url: 'https://www.mnsu.edu/become-a-student/international-students/' },
      { label: 'Minnesota State Mankato — International First-Year Requirements', url: 'https://www.mnsu.edu/become-a-student/international-students/requirements/international-first-year-students/' },
      { label: 'Minnesota State Mankato — Graduate Programmes', url: 'https://www.mnsu.edu/find-a-program/graduate-programs/' },
      { label: 'Minnesota State Mankato — Cost of Attendance', url: 'https://www.mnsu.edu/paying-for-college/cost-of-attendance/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Minnesota State University Mankato admission guide', 'MNSU Mankato international students', 'Maverick scholarship MNSU', 'study in Mankato Minnesota'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'mississippi-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Mississippi State University (MSU) Starkville Admission Guide',
    descriptionEn:
      'Admissions guide to Mississippi State University (MSU) in Starkville: Common App and Bulldog freshman entry, Bagley Engineering, Architecture, Vet Med (DVM), Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant R1 campus', value: 'Public land-grant research university in Starkville, Mississippi (plus Meridian)' },
      { label: 'First-year portals', value: 'MSU online application or Common App (test-optional admission review)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Colleges', value: 'Bagley Engineering, Agriculture, Architecture, Business, Arts & Sciences, Vet Med & Nursing' },
    ],
    sections: [
      {
        headingEn: 'Starkville colleges, Bagley Engineering, Architecture & freshman entry',
        bodyEn:
          'Located at Mississippi State / Starkville with a regional campus in Meridian and coastal research facilities, Mississippi State University (MSU) spans the James Worth Bagley College of Engineering, the College of Agriculture and Life Sciences, the College of Forest Resources, the College of Architecture, Art and Design, the College of Arts & Sciences, the College of Business, the College of Education, the School of Nursing, and the College of Veterinary Medicine.\n\nFirst-time freshmen apply via MSU’s institutional portal or the Common App. While general undergraduate admission follows Mississippi IHL college-preparatory GPA pathways without requiring ACT/SAT scores, submitting ACT or SAT scores is strongly encouraged for competitive non-resident and freshman merit scholarships.',
        sourceUrls: [
          'https://www.msstate.edu/academics',
          'https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions',
        ],
      },
      {
        headingEn: 'Mississippi resident vs non-resident tuition, scholarship dates & FAFSA',
        audience: 'domestic',
        bodyEn:
          'MSU publishes distinct cost-of-attendance tables for Mississippi residents and out-of-state students, awarding non-resident tuition scholarships to admitted freshmen who complete MSU’s General Scholarship Application by the autumn priority deadline.\n\nU.S. citizens and permanent residents submit the FAFSA for federal Pell Grants, Direct Loans, Mississippi Office of Student Financial Aid grants (for state residents), and institutional aid.',
        sourceUrls: [
          'https://www.sfa.msstate.edu/cost',
          'https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s/PhD & College of Veterinary Medicine (DVM)',
        bodyEn:
          'Master’s, educational specialist, and PhD candidates apply through the MSU Graduate School according to departmental deadlines and assistantship criteria. Candidates seeking the Doctor of Veterinary Medicine (DVM) apply via VMCAS and MSU’s College of Veterinary Medicine.',
        sourceUrls: [
          'https://www.msstate.edu/academics',
          'https://www.sfa.msstate.edu/cost',
        ],
      },
      {
        headingEn: 'International Bulldogs: English tests, transcript rules & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants follow MSU’s international admission process, submitting official evaluated secondary/post-secondary records and proof of English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students verify financial sponsorship with MSU’s International Services Office to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS requirements on admissions.msstate.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.admissions.msstate.edu/apply/admission-process/international',
          'https://www.sfa.msstate.edu/cost',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are ACT or SAT scores required for admission vs scholarships at Mississippi State?',
        answerEn:
          'General freshman admission can be completed test-optional under MSU’s college-preparatory GPA criteria, but check MSU’s freshman scholarship rules as ACT/SAT scores remain tied to many merit awards.',
        sourceUrls: ['https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions'],
      },
      {
        questionEn: 'Which English-language exams does Mississippi State University accept for international freshmen?',
        answerEn:
          'MSU’s international undergraduate admissions page lists TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
        sourceUrls: ['https://www.admissions.msstate.edu/apply/admission-process/international'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['mississippi-state-university', 'university-of-mississippi', 'jackson-state-university'],
    relatedGuideSlugs: ['university-of-mississippi-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Mississippi State University — Academic Colleges and Schools', url: 'https://www.msstate.edu/academics' },
      { label: 'MSU Admissions — Freshman Admissions Process', url: 'https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions' },
      { label: 'MSU Admissions — International Admissions Process', url: 'https://www.admissions.msstate.edu/apply/admission-process/international' },
      { label: 'MSU Student Financial Aid — Cost of Attendance', url: 'https://www.sfa.msstate.edu/cost' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Mississippi State University admission guide', 'Bagley College of Engineering MSU', 'Mississippi State Starkville admissions', 'MSU international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'jackson-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Jackson State University (JSU) Mississippi Admission Guide',
    descriptionEn:
      'Admissions guide to Jackson State University (JSU) in Jackson, Mississippi: Mississippi IHL freshman entry, Science/Engineering/Tech, Business, Health Sciences, Graduate Studies, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Urban HBCU research hub', value: 'Public HBCU research university in Jackson, Mississippi' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, specialist & research-doctorate (PhD/DrPH/EdD) tracks' },
      { label: 'Testing & English', value: 'Mississippi IHL CPC review (test-optional pathway); TOEFL iBT / IELTS options' },
      { label: 'Colleges', value: 'Science/Engineering/Tech, Business, Health Sciences, Education & Liberal Arts' },
    ],
    sections: [
      {
        headingEn: 'Jackson campus colleges, CSET STEM & undergraduate admission',
        bodyEn:
          'Located in Mississippi’s capital city of Jackson, Jackson State University (JSU) organises degree programmes across the College of Science, Engineering, and Technology (CSET), the College of Business, the College of Health Sciences (including Public Health), the College of Education and Human Development, and the College of Liberal Arts.\n\nFirst-time freshmen apply through JSU’s undergraduate admissions portal under Mississippi Institutions of Higher Learning (IHL) College Preparatory Curriculum rules, checking JSU’s admissions home page for GPA-based test-optional admission vs ACT/SAT placement and merit tiers.',
        sourceUrls: [
          'https://www.jsums.edu/academics/',
          'https://www.jsums.edu/admissions/admissions-home/',
        ],
      },
      {
        headingEn: 'Mississippi resident vs out-of-state tuition & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'JSU assesses separate tuition schedules for Mississippi residents and non-residents, offering out-of-state fee waivers and presidential/academic merit scholarships for qualifying applicants.\n\nU.S. citizens and eligible non-citizens file the FAFSA for federal Pell Grants, Direct Loans, Mississippi state financial aid (for state residents), and JSU scholarships.',
        sourceUrls: [
          'https://www.jsums.edu/admissions/admissions-home/',
          'https://www.jsums.edu/graduateschool/graduate-funding-financial-aid/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Division of Graduate Studies master’s & doctoral programmes',
        bodyEn:
          'Candidates pursuing master’s, specialist, or doctoral degrees (including engineering, computational and data-enabled science, environmental science, chemistry, business, public health, urban planning, and educational administration) apply through JSU’s Division of Graduate Studies according to departmental deadlines and funding/assistantship rules.',
        sourceUrls: [
          'https://www.jsums.edu/graduateschool/',
          'https://www.jsums.edu/graduateschool/graduate-funding-financial-aid/',
        ],
      },
      {
        headingEn: 'International Tigers: evaluated transcripts, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow JSU’s international admissions instructions, submitting evaluated foreign transcripts (such as WES/NACES course-by-course evaluations), official TOEFL iBT or accepted English-proficiency scores, immunization compliance, and certified bank affidavits.\n\nOnce admitted and financially cleared, JSU Global issues Form I-20 for F-1 student visa interviews. Rules change frequently — verify current deadlines and SEVIS requirements on jsums.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.jsums.edu/admissions/international/',
          'https://www.jsums.edu/graduateschool/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What advanced degree levels are awarded by Jackson State University?',
        answerEn:
          'JSU confers bachelor’s, master’s, specialist, and doctoral (PhD, DrPH, EdD) degrees through its five academic colleges and Division of Graduate Studies.',
        sourceUrls: ['https://www.jsums.edu/academics/', 'https://www.jsums.edu/graduateschool/'],
      },
      {
        questionEn: 'What transcript evaluation is expected for international applicants to JSU?',
        answerEn:
          'JSU’s international admissions guidance requires official academic transcripts evaluated into U.S. course/grade equivalents alongside English-proficiency documentation and financial affidavits.',
        sourceUrls: ['https://www.jsums.edu/admissions/international/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'gre', 'gmat'],
    relatedCollegeSlugs: ['jackson-state-university', 'university-of-mississippi', 'mississippi-state-university'],
    relatedGuideSlugs: ['university-of-mississippi-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Jackson State University — Academic Colleges Overview', url: 'https://www.jsums.edu/academics/' },
      { label: 'JSU — Undergraduate Admissions Home', url: 'https://www.jsums.edu/admissions/admissions-home/' },
      { label: 'JSU — International Admissions', url: 'https://www.jsums.edu/admissions/international/' },
      { label: 'JSU — Division of Graduate Studies', url: 'https://www.jsums.edu/graduateschool/' },
      { label: 'JSU Graduate Studies — Funding and Financial Aid', url: 'https://www.jsums.edu/graduateschool/graduate-funding-financial-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Jackson State University admission guide', 'JSU Mississippi admissions', 'JSU College of Science Engineering and Technology', 'JSU international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'missouri-university-of-science-and-technology-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Missouri S&T Rolla Admission Guide: Engineering, Kummer & Grad',
    descriptionEn:
      'Complete admissions guide to Missouri University of Science and Technology (Missouri S&T) in Rolla: test-optional or test-based Common App entry, Engineering & Computing, Kummer College, Graduate PhDs, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Technological R1/STEM hub', value: 'Public University of Missouri System STEM university in Rolla, Missouri' },
      { label: 'Undergraduate portals', value: 'Missouri S&T free application or Common App (test-optional or test-based)' },
      { label: 'English exam options', value: 'TOEFL iBT, IELTS Academic, Duolingo, PTE Academic, or C1 Advanced' },
      { label: 'Colleges', value: 'Engineering & Computing, Kummer Innovation/Business, and Arts, Sciences & Education' },
    ],
    sections: [
      {
        headingEn: 'Rolla STEM colleges, Kummer College & Common App freshman tracks',
        bodyEn:
          'Located in Rolla, Missouri, Missouri University of Science and Technology (Missouri S&T) organises instruction across the College of Engineering and Computing (spanning aerospace, civil, electrical, computer, mechanical, mining, nuclear, ceramic/materials, and chemical engineering plus computer science), the Kummer College of Innovation, Entrepreneurship, and Economic Development, and the College of Arts, Sciences, and Education.\n\nFirst-time freshmen apply via Missouri S&T’s free institutional portal or the Common App, choosing between test-based review (with ACT/SAT scores) and test-optional holistic evaluation based on core math/science coursework and GPA.',
        sourceUrls: [
          'https://www.mst.edu/academics/',
          'https://futurestudents.mst.edu/admissions/first-timefreshmen/',
        ],
      },
      {
        headingEn: 'Missouri resident tuition, Kummer Vanguard / merit awards & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Missouri S&T publishes separate tuition schedules for Missouri residents and out-of-state students, alongside supplemental STEM engineering/science course fees and merit awards such as Groundbreaker and Kummer Vanguard Scholars.\n\nU.S. citizens and permanent residents complete the FAFSA for federal student aid, Access Missouri / Bright Flight state programmes (for state residents), and S&T need/merit packages.',
        sourceUrls: [
          'https://sfs.mst.edu/tuitioncosts/',
          'https://futurestudents.mst.edu/admissions/first-timefreshmen/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s, graduate certificates & engineering/science PhD admissions',
        bodyEn:
          'Graduate candidates seeking MS, ME, MBA, or PhD degrees apply through Missouri S&T Graduate Admissions, checking departmental pages for thesis vs non-thesis options, assistantships, and whether GRE or GMAT scores are required or waived for their discipline.',
        sourceUrls: [
          'https://futurestudents.mst.edu/admissions/graduate/',
          'https://www.mst.edu/academics/',
        ],
      },
      {
        headingEn: 'International Miners: five English exam options, financials & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants submit official academic transcripts and satisfy English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced.\n\nAdmitted students upload passport identification and financial-support statements to receive Form I-20 for F-1 student visa processing (with strong STEM-designated degree coverage for post-completion OPT rules). Rules change frequently — verify current requirements on futurestudents.mst.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://futurestudents.mst.edu/admissions/international/',
          'https://sfs.mst.edu/tuitioncosts/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency exams does Missouri S&T accept for international applicants?',
        answerEn:
          'Missouri S&T accepts TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced.',
        sourceUrls: ['https://futurestudents.mst.edu/admissions/international/'],
      },
      {
        questionEn: 'Can freshmen apply to Missouri S&T without submitting ACT or SAT scores?',
        answerEn:
          'Yes. Incoming freshmen select either test-based or test-optional admission review when applying via the Missouri S&T portal or Common App.',
        sourceUrls: ['https://futurestudents.mst.edu/admissions/first-timefreshmen/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced', 'gre', 'gmat'],
    relatedCollegeSlugs: ['missouri-university-of-science-and-technology', 'university-of-missouri', 'washington-university-in-st-louis'],
    relatedGuideSlugs: ['university-of-missouri-admission-guide', 'how-to-get-into-washu', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Missouri S&T — Academic Colleges Overview', url: 'https://www.mst.edu/academics/' },
      { label: 'Missouri S&T Admissions — First-Time Freshmen', url: 'https://futurestudents.mst.edu/admissions/first-timefreshmen/' },
      { label: 'Missouri S&T Admissions — International Applicants', url: 'https://futurestudents.mst.edu/admissions/international/' },
      { label: 'Missouri S&T Admissions — Graduate Applicants', url: 'https://futurestudents.mst.edu/admissions/graduate/' },
      { label: 'Missouri S&T Student Financial Services — Tuition and Costs', url: 'https://sfs.mst.edu/tuitioncosts/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Missouri S&T admission guide', 'Missouri University of Science and Technology admissions', 'Kummer College Rolla', 'Missouri S&T international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'montana-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Montana State University (MSU) Bozeman Admission Guide',
    descriptionEn:
      'Admissions guide to Montana State University (MSU) in Bozeman: rolling test-optional freshman entry, Norm Asbjornson Engineering, Gallatin College, WUE awards, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Rocky Mountain R1', value: 'Public land-grant R1 research university in Bozeman, Montana' },
      { label: 'Degree span', value: 'Associate (Gallatin College), bachelor’s, master’s, PhD & DNP' },
      { label: 'Undergraduate review', value: 'Rolling MSU online application (ACT/SAT test-optional)' },
      { label: 'Major colleges', value: 'Asbjornson Engineering, Jabs Business, Agriculture, Architecture, Letters & Science' },
    ],
    sections: [
      {
        headingEn: 'Bozeman colleges, Asbjornson Engineering, Gallatin & rolling entry',
        bodyEn:
          'Located in Bozeman, Montana, Montana State University (MSU) organises instruction across the Norm Asbjornson College of Engineering, the Jake Jabs College of Business and Entrepreneurship, the College of Letters & Science, the College of Agriculture, the College of Arts & Architecture, the College of Education, Health & Human Development, the Mark and Robyn Jones College of Nursing, and Gallatin College MSU (two-year associate and workforce programmes).\n\nFirst-year undergraduates apply directly through MSU’s rolling online application without needing ACT or SAT scores for admission or general merit consideration, self-reporting high-school coursework against Montana University System college-preparatory standards.',
        sourceUrls: [
          'https://www.montana.edu/academics/colleges/',
          'https://www.montana.edu/admissions/',
        ],
      },
      {
        headingEn: 'Montana resident tuition, competitive WUE awards & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'MSU publishes separate tuition schedules for Montana residents and non-residents, awarding competitive Western Undergraduate Exchange (WUE) and Achievement scholarships to out-of-state freshmen who apply early in the cycle.\n\nU.S. citizens and permanent residents complete the FAFSA for federal student aid, Montana university grants, and institutional scholarships.',
        sourceUrls: [
          'https://www.montana.edu/ubs/studentaccounts/TuitionFeeCharts/Current-Fall-Spring/tuition.html',
          'https://www.montana.edu/admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'The Graduate School master’s, PhD & Nursing Practice pathways',
        bodyEn:
          'Candidates pursuing master’s, research-doctorate (PhD/EdD), or Doctor of Nursing Practice degrees apply through The Graduate School at Montana State University, following individual departmental deadlines, faculty laboratory matching, and transcript requirements.',
        sourceUrls: [
          'https://www.montana.edu/gradschool/',
          'https://www.montana.edu/academics/colleges/',
        ],
      },
      {
        headingEn: 'International Bobcats: transcripts, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants apply through MSU’s Office of International Programs or The Graduate School, submitting certified academic records, passport copy, financial-support statements, and English-proficiency scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nAdmitted international students receive Form I-20 from International Programs for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS requirements on montana.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.montana.edu/international/admissions/apply.html',
          'https://www.montana.edu/international/admissions/appinstructions.html',
          'https://www.montana.edu/gradschool/policy/admissions_intl.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Montana State University require ACT or SAT scores for freshman admission?',
        answerEn:
          'No. MSU Bozeman evaluates undergraduate applications on a rolling, test-optional basis.',
        sourceUrls: ['https://www.montana.edu/admissions/'],
      },
      {
        questionEn: 'Does Montana State University offer two-year associate pathways alongside R1 bachelor’s and PhDs?',
        answerEn:
          'Yes. Gallatin College MSU delivers two-year associate degrees and certificates on the Bozeman campus alongside MSU’s bachelor’s, master’s, and doctoral colleges.',
        sourceUrls: ['https://www.montana.edu/academics/colleges/', 'https://www.montana.edu/gradschool/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['montana-state-university', 'university-of-montana', 'montana-tech'],
    relatedGuideSlugs: ['university-of-montana-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Montana State University — Academic Colleges and Departments', url: 'https://www.montana.edu/academics/colleges/' },
      { label: 'MSU Bozeman — Undergraduate Admissions', url: 'https://www.montana.edu/admissions/' },
      { label: 'MSU International Programs — Apply Overview', url: 'https://www.montana.edu/international/admissions/apply.html' },
      { label: 'MSU International Programs — Application Instructions', url: 'https://www.montana.edu/international/admissions/appinstructions.html' },
      { label: 'MSU Graduate School — International Admission and English Policy', url: 'https://www.montana.edu/gradschool/policy/admissions_intl.html' },
      { label: 'MSU Bozeman — The Graduate School', url: 'https://www.montana.edu/gradschool/' },
      { label: 'MSU Student Accounts — Tuition and Fee Charts', url: 'https://www.montana.edu/ubs/studentaccounts/TuitionFeeCharts/Current-Fall-Spring/tuition.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Montana State University admission guide', 'MSU Bozeman admissions', 'Norm Asbjornson College of Engineering', 'MSU Bozeman WUE'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'montana-tech-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Montana Technological University (Montana Tech) Admission Guide',
    descriptionEn:
      'Admissions guide to Montana Technological University (Montana Tech) in Butte: Lance College of Mines & Engineering, Sherry Lesar Nursing, WUE scholarships, Graduate School, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Special-focus STEM campus', value: 'Public engineering & science university in Butte, Montana' },
      { label: 'Colleges', value: 'Lance College of Mines & Engineering, Letters/Sciences, Sherry Lesar Nursing & Highlands' },
      { label: 'Testing & English', value: 'Test-optional undergraduate review; TOEFL iBT or IELTS Academic for international' },
      { label: 'Postgraduate tracks', value: 'MS and PhD programmes in materials, earth science & engineering' },
    ],
    sections: [
      {
        headingEn: 'Butte STEM campus, Lance Mines & Engineering & first-year entry',
        bodyEn:
          'Located in Butte, Montana, as the state’s designated science and engineering institution within the Montana University System, Montana Technological University (Montana Tech) organises degree study across the Lance College of Mines & Engineering (mining, petroleum, metallurgical/materials, geological, civil, mechanical, electrical, and computer science/software), the College of Letters, Sciences & Professional Studies, the Sherry Lesar School of Nursing, and Highlands College.\n\nFirst-year applicants apply online through Montana Tech’s undergraduate portal on a test-optional basis for ACT and SAT scores, submitting secondary transcripts verifying college-preparatory mathematics and laboratory science.',
        sourceUrls: [
          'https://www.mtech.edu/academics/index.html',
          'https://mtech.edu/admissions-aid/undergraduate-admission/first-year/',
        ],
      },
      {
        headingEn: 'Montana resident tuition, WUE regional awards & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'Montana Tech publishes separate tuition schedules for Montana residents, Western Undergraduate Exchange (WUE) recipients from Western partner states, and non-residents.\n\nU.S. citizens and permanent residents complete the FAFSA alongside Montana Tech’s scholarship application for federal Pell Grants, Direct Loans, and Oredigger merit scholarships.',
        sourceUrls: [
          'https://www.mtech.edu/financial-aid/index.html',
          'https://mtech.edu/admissions-aid/undergraduate-admission/first-year/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s & materials / earth-science PhDs',
        bodyEn:
          'Candidates pursuing Master of Science, Master of Engineering, or PhD degrees (such as Materials Science or Earth Science and Engineering) apply through the Montana Tech Graduate School, submitting official transcripts, recommendation letters, and departmental research statements.',
        sourceUrls: [
          'https://www.mtech.edu/gradschool/index.html',
          'https://www.mtech.edu/academics/index.html',
        ],
      },
      {
        headingEn: 'International Orediggers: TOEFL/IELTS, transcripts & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants follow Montana Tech’s international admissions checklist, submitting official transcripts, English-proficiency scores from TOEFL iBT or IELTS Academic where required, and certified financial statements.\n\nOnce admitted and financially cleared, Montana Tech issues Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS requirements on mtech.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.mtech.edu/admissions-aid/undergraduate-admission/international/index.html',
          'https://www.mtech.edu/financial-aid/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which engineering disciplines anchor Montana Tech’s Lance College?',
        answerEn:
          'The Lance College of Mines & Engineering covers mining, metallurgical/materials, petroleum, geological, civil, mechanical, and electrical engineering alongside computer science and occupational safety.',
        sourceUrls: ['https://www.mtech.edu/academics/index.html'],
      },
      {
        questionEn: 'Which English-language tests are listed for international undergraduate admission at Montana Tech?',
        answerEn:
          'Montana Tech’s international undergraduate admission page accepts TOEFL iBT and IELTS Academic.',
        sourceUrls: ['https://www.mtech.edu/admissions-aid/undergraduate-admission/international/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'gre'],
    relatedCollegeSlugs: ['montana-tech', 'montana-state-university', 'university-of-montana', 'south-dakota-mines'],
    relatedGuideSlugs: ['university-of-montana-admission-guide', 'how-to-get-into-colorado-school-of-mines', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Montana Tech — Academic Colleges and Schools', url: 'https://www.mtech.edu/academics/index.html' },
      { label: 'Montana Tech — First-Year Undergraduate Admission', url: 'https://mtech.edu/admissions-aid/undergraduate-admission/first-year/' },
      { label: 'Montana Tech — International Undergraduate Admission', url: 'https://www.mtech.edu/admissions-aid/undergraduate-admission/international/index.html' },
      { label: 'Montana Tech — Graduate School', url: 'https://www.mtech.edu/gradschool/index.html' },
      { label: 'Montana Tech — Financial Aid and Costs', url: 'https://www.mtech.edu/financial-aid/index.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Montana Tech admission guide', 'Montana Technological University Butte', 'Lance College of Mines and Engineering', 'Montana Tech international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-nebraska-at-omaha-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Nebraska at Omaha (UNO) Admission Guide',
    descriptionEn:
      'Admissions guide to the University of Nebraska at Omaha (UNO): assured Nebraska Regents admission, Information Science & Tech, Business, Omaha Urban Rate tuition, Graduate Studies, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Metropolitan campus', value: 'Public University of Nebraska research campus in Omaha, Nebraska' },
      { label: 'Colleges', value: 'Information Science & Tech, Business, Arts & Sciences, Public Affairs, Education & Media' },
      { label: 'Regional tuition', value: 'Omaha Urban Rate (OUR) reduced tuition for 11 neighboring/Midwest states' },
      { label: 'Postgraduate entry', value: 'UNO Office of Graduate Studies master’s, EdD & PhD programmes' },
    ],
    sections: [
      {
        headingEn: 'Dodge & Scott campuses, Information Science & assured freshman entry',
        bodyEn:
          'Operating across its Dodge and Scott campuses in Omaha, Nebraska, the University of Nebraska at Omaha (UNO) organises instruction across the College of Information Science & Technology, the College of Business Administration, the College of Arts and Sciences, the College of Public Affairs and Community Service (including Aviation), the College of Education, Health, and Human Sciences, and the College of Communication, Fine Arts and Media.\n\nFirst-year applicants apply through UNO’s online portal under University of Nebraska assured-admission requirements — qualifying via 16 core high-school units plus cumulative GPA, class rank, or ACT/SAT score.',
        sourceUrls: [
          'https://www.unomaha.edu/academics/colleges.php',
          'https://www.unomaha.edu/undergraduate-admissions/index.php',
          'https://catalog.unomaha.edu/undergraduate/admissions/',
        ],
      },
      {
        headingEn: 'Nebraska resident tuition, Omaha Urban Rate (OUR) & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'UNO publishes separate tuition schedules for Nebraska residents, eligible residents of neighboring/Midwest states qualifying for the Omaha Urban Rate (OUR) or Midwest Student Exchange, and general non-residents.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Nebraska Promise tuition coverage (for income-eligible Nebraska residents), and Regent/Chancellor merit awards.',
        sourceUrls: [
          'https://www.unomaha.edu/admissions/cost-and-aid.php',
          'https://www.unomaha.edu/undergraduate-admissions/index.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Office of Graduate Studies master’s & doctoral admissions',
        bodyEn:
          'Candidates pursuing master’s, graduate-certificate, or doctoral degrees (including Information Technology, Biomedical Informatics, Criminology and Criminal Justice, Public Administration, Psychology, and Educational Leadership) apply through UNO’s Office of Graduate Studies, checking programme pages for TOEFL/IELTS, GRE, or GMAT requirements.',
        sourceUrls: [
          'https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php',
          'https://www.unomaha.edu/academics/colleges.php',
        ],
      },
      {
        headingEn: 'International Mavericks: transcripts, English proficiency & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow UNO’s International Admissions instructions, uploading official transcripts, English-proficiency scores (such as TOEFL iBT, IELTS, or UNO Intensive English / ILUNO pathway where applicable), and passport copies.\n\nAdmitted students submit financial documentation to UNO International Advising to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on unomaha.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.unomaha.edu/undergraduate-admissions/international-students/index.php',
          'https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do incoming freshmen qualify for assured admission at UNO?',
        answerEn:
          'Under University of Nebraska assured-admission rules, freshmen complete the 16-unit core high-school curriculum and meet UNO’s published GPA, class-rank, or ACT/SAT performance standard.',
        sourceUrls: ['https://catalog.unomaha.edu/undergraduate/admissions/', 'https://www.unomaha.edu/undergraduate-admissions/index.php'],
      },
      {
        questionEn: 'Where do master’s and PhD applicants submit UNO applications?',
        answerEn:
          'Postgraduate applicants apply through UNO’s Office of Graduate Studies portal according to their specific department’s deadline and test checklist.',
        sourceUrls: ['https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'gre', 'gmat'],
    relatedCollegeSlugs: ['university-of-nebraska-at-omaha', 'university-of-nebraska-lincoln', 'creighton-university'],
    relatedGuideSlugs: ['university-of-nebraska-lincoln-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'UNO — Academic Colleges Overview', url: 'https://www.unomaha.edu/academics/colleges.php' },
      { label: 'UNO — Undergraduate Admissions', url: 'https://www.unomaha.edu/undergraduate-admissions/index.php' },
      { label: 'UNO Undergraduate Catalog — Admissions Standards', url: 'https://catalog.unomaha.edu/undergraduate/admissions/' },
      { label: 'UNO — International Undergraduate Students', url: 'https://www.unomaha.edu/undergraduate-admissions/international-students/index.php' },
      { label: 'UNO Office of Graduate Studies — How to Apply', url: 'https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php' },
      { label: 'UNO Admissions — Cost and Aid', url: 'https://www.unomaha.edu/admissions/cost-and-aid.php' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UNO admission guide', 'University of Nebraska at Omaha admissions', 'UNO Information Science and Technology', 'Omaha Urban Rate tuition'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-nevada-las-vegas-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UNLV Admission Guide: Hospitality, Engineering, Law & MD',
    descriptionEn:
      'Complete admissions guide to the University of Nevada, Las Vegas (UNLV): Common App and Rebel freshman entry, Harrah Hospitality, Howard Hughes Engineering, Boyd Law, Kerkorian MD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Urban R1 campus', value: 'Public R1 research university in Las Vegas, Nevada' },
      { label: 'First-year portals', value: 'UNLV online application or Common App (core GPA or ACT/SAT route)' },
      { label: 'Professional schools', value: 'Kirk Kerkorian Medicine (MD), School of Dental Medicine & Boyd School of Law (JD)' },
      { label: 'Graduate entry', value: 'UNLV Graduate College portal for master’s & doctoral degrees' },
    ],
    sections: [
      {
        headingEn: 'Las Vegas colleges, Hospitality, Engineering & Common App entry',
        bodyEn:
          'Located minutes from the Las Vegas Resort Corridor in Paradise/Las Vegas, Nevada, the University of Nevada, Las Vegas (UNLV) spans the William F. Harrah College of Hospitality, the Howard R. Hughes College of Engineering, the Lee Business School, Sciences, Liberal Arts, Fine Arts, Education, Integrated Health Sciences, Nursing, the William S. Boyd School of Law, the School of Dental Medicine, and the Kirk Kerkorian School of Medicine at UNLV.\n\nFirst-year applicants apply via UNLV’s online portal or the Common App, qualifying through core high-school GPA (3.0 weighted core GPA), a Nevada Advanced Diploma, or qualifying ACT/SAT scores.',
        sourceUrls: [
          'https://www.unlv.edu/academics',
          'https://www.unlv.edu/admissions/undergraduate/first-year',
        ],
      },
      {
        headingEn: 'Nevada resident tuition, WUE Plus scholarships & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'UNLV publishes separate per-credit tuition rates for Nevada residents, Western Undergraduate Exchange (WUE) qualifiers from Western partner states, and non-residents, with priority FAFSA and admission filing required for UNLV Tuition+ and Rebel merit consideration.\n\nU.S. citizens and permanent residents complete the FAFSA (or UNLV Alternate Need Form where eligible) for federal and institutional aid.',
        sourceUrls: [
          'https://www.unlv.edu/admissions/paying-for-college',
          'https://www.unlv.edu/admissions/undergraduate/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate College master’s/PhD vs Boyd Law, Dental & Kerkorian MD',
        bodyEn:
          'Master’s and PhD applicants apply through the UNLV Graduate College Grad Rebel Gateway according to departmental deadlines. First-professional candidates for the JD (Boyd School of Law), DMD/DDS (School of Dental Medicine), and MD (Kirk Kerkorian School of Medicine) apply via LSAC, AADSAS, and AMCAS respectively.',
        sourceUrls: [
          'https://www.unlv.edu/graduatecollege',
          'https://www.unlv.edu/academics',
        ],
      },
      {
        headingEn: 'International Rebels: foreign credential review, English proof & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow UNLV’s international admission steps, submitting official secondary/college records (with NACES credential evaluations where required) and proving English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nAdmitted students complete financial-certification steps with UNLV’s Office of International Students and Scholars to receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on unlv.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.unlv.edu/admissions/international/undergraduate',
          'https://www.unlv.edu/admissions/international/graduate/english-proficiency',
          'https://www.unlv.edu/admissions/paying-for-college',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can first-year applicants qualify for UNLV admission without ACT or SAT scores?',
        answerEn:
          'Yes. Incoming freshmen who meet UNLV’s weighted core high-school GPA threshold or hold an eligible Nevada Advanced Diploma qualify without submitting ACT or SAT scores.',
        sourceUrls: ['https://www.unlv.edu/admissions/undergraduate/first-year'],
      },
      {
        questionEn: 'Which professional health and law schools sit within UNLV?',
        answerEn:
          'UNLV houses the Kirk Kerkorian School of Medicine (MD), the School of Dental Medicine, and the William S. Boyd School of Law (JD) alongside its Graduate College.',
        sourceUrls: ['https://www.unlv.edu/academics', 'https://www.unlv.edu/graduatecollege'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'mcat', 'lsat', 'dat'],
    relatedCollegeSlugs: ['university-of-nevada-las-vegas', 'university-of-nevada-reno', 'nevada-state-university'],
    relatedGuideSlugs: ['university-of-nevada-reno-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'UNLV — Academic Colleges and Professional Schools', url: 'https://www.unlv.edu/academics' },
      { label: 'UNLV Admissions — First-Year Undergraduate Requirements', url: 'https://www.unlv.edu/admissions/undergraduate/first-year' },
      { label: 'UNLV Admissions — International Undergraduate Applicants', url: 'https://www.unlv.edu/admissions/international/undergraduate' },
      { label: 'UNLV Admissions — International English-Proficiency Options', url: 'https://www.unlv.edu/admissions/international/graduate/english-proficiency' },
      { label: 'UNLV — Graduate College', url: 'https://www.unlv.edu/graduatecollege' },
      { label: 'UNLV Admissions — Paying for College', url: 'https://www.unlv.edu/admissions/paying-for-college' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UNLV admission guide', 'University of Nevada Las Vegas admissions', 'UNLV Hospitality admissions', 'UNLV international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-new-hampshire-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of New Hampshire (UNH) Durham Admission Guide',
    descriptionEn:
      'Admissions guide to the University of New Hampshire (UNH) in Durham: Common App Early Action & Regular Decision, Engineering, Paul Business, Franklin Pierce Law, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land, sea & space grant', value: 'Public R1 flagship in Durham, New Hampshire (plus Manchester & Concord Law)' },
      { label: 'First-year portal', value: 'Common App (Early Action & Regular Decision; test-optional SAT/ACT)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Colleges', value: 'Engineering & Physical Sciences, Paul Business, Life Sciences, Health, Liberal Arts & Law' },
    ],
    sections: [
      {
        headingEn: 'Durham flagship colleges, Paul Business, CEPS & Common App entry',
        bodyEn:
          'Headquartered in Durham, New Hampshire, with an urban campus in Manchester, the College of Professional Studies online/adult division, and the Franklin Pierce School of Law in Concord, the University of New Hampshire (UNH) spans the College of Engineering and Physical Sciences (CEPS), the Peter T. Paul College of Business and Economics, the College of Life Sciences and Agriculture (including Thompson School two-year associate degrees), the College of Health and Human Services, and the College of Liberal Arts.\n\nFirst-year candidates apply exclusively through the Common App under Early Action or Regular Decision, with test-optional consideration for SAT and ACT scores.',
        sourceUrls: [
          'https://www.unh.edu/academics/areas-study',
          'https://admissions.unh.edu/apply/first-year',
        ],
      },
      {
        headingEn: 'New Hampshire resident rates, Granite Guarantee & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'UNH publishes separate tuition schedules for New Hampshire residents, New England Regional Student Program qualifiers, and out-of-state students, offering the Granite Guarantee tuition-coverage initiative for Pell-eligible New Hampshire residents.\n\nU.S. citizens and permanent residents submit the FAFSA alongside UNH priority dates for federal aid and Wildcat merit awards.',
        sourceUrls: [
          'https://www.unh.edu/admissions-aid/access-affordability',
          'https://admissions.unh.edu/apply/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UNH Graduate School & Franklin Pierce School of Law (JD/IP)',
        bodyEn:
          'Master’s and PhD candidates in ocean/earth sciences, engineering, computing, business, and humanities apply through the UNH Graduate School, while Juris Doctor (JD) and Intellectual Property LLM candidates apply through LSAC and the UNH Franklin Pierce School of Law in Concord.',
        sourceUrls: [
          'https://www.unh.edu/academics/areas-study',
          'https://www.unh.edu/programs-of-study?level=Undergraduate',
        ],
      },
      {
        headingEn: 'International Wildcats: four English exam options, transcripts & I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants apply via the Common App, submitting official transcripts with certified English translations and proving English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nEnrolling students submit financial certification to UNH’s Office of International Students and Scholars to obtain Form I-20 for F-1 visa interviews. Rules change frequently — verify current requirements on admissions.unh.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.unh.edu/apply/international-students',
          'https://www.unh.edu/admissions-aid/access-affordability',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language exams does UNH accept for international undergraduate admission?',
        answerEn:
          'UNH’s international admissions page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://admissions.unh.edu/apply/international-students'],
      },
      {
        questionEn: 'Does UNH require SAT or ACT scores on the Common App?',
        answerEn:
          'No. UNH evaluates first-year Common App submissions under a test-optional policy.',
        sourceUrls: ['https://admissions.unh.edu/apply/first-year'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'lsat'],
    relatedCollegeSlugs: ['university-of-new-hampshire', 'dartmouth-college', 'plymouth-state-university'],
    relatedGuideSlugs: ['how-to-get-into-dartmouth', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'University of New Hampshire — Academic Areas of Study and Colleges', url: 'https://www.unh.edu/academics/areas-study' },
      { label: 'UNH Admissions — First-Year Applicants', url: 'https://admissions.unh.edu/apply/first-year' },
      { label: 'UNH Admissions — International Students', url: 'https://admissions.unh.edu/apply/international-students' },
      { label: 'UNH — Access and Affordability', url: 'https://www.unh.edu/admissions-aid/access-affordability' },
      { label: 'UNH — Programmes of Study', url: 'https://www.unh.edu/programs-of-study?level=Undergraduate' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of New Hampshire admission guide', 'UNH Durham admissions', 'Peter T Paul College of Business', 'UNH Franklin Pierce Law'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'plymouth-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Plymouth State University (PSU) New Hampshire Admission Guide',
    descriptionEn:
      'Admissions guide to Plymouth State University (PSU) in New Hampshire: Common App rolling entry, Integrated Clusters model, Meteorology/Science, Business, Health, graduate degrees, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'White Mountains campus', value: 'Public University System of New Hampshire university in Plymouth, NH' },
      { label: 'Schools', value: 'Science & Technology, Business, Education, Health, Human/Public Service & Liberal Arts' },
      { label: 'Undergraduate portal', value: 'Common App or PSU Panther application (rolling, test-optional)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Plymouth cluster-learning schools, Science & Common App entry',
        bodyEn:
          'Located between New Hampshire’s Lakes Region and White Mountains, Plymouth State University (PSU) organises interdisciplinary cluster-based learning across the School of Science and Technology (including meteorology, environmental science, and computing), the School of Business, the School of Education, the School of Health (including nursing and athletic training), the School of Human and Public Service, and the School of Integrated Liberal Arts.\n\nFirst-year and transfer undergraduates apply on a rolling basis via the Common App or PSU’s online application, with Nursing enforcing earlier priority review.',
        sourceUrls: [
          'https://www.plymouth.edu/academics',
          'https://www.plymouth.edu/apply',
        ],
      },
      {
        headingEn: 'New Hampshire resident vs out-of-state tuition & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'PSU publishes separate tuition and mandatory fee schedules for New Hampshire residents, New England Regional Student Program qualifiers, and out-of-state students, automatically reviewing incoming freshmen for merit scholarships.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Direct Loans, Granite Guarantee / state aid (for eligible NH residents), and PSU awards.',
        sourceUrls: [
          'https://www.plymouth.edu/student-financial-services/billing-information/tuition-fees',
          'https://www.plymouth.edu/apply',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s, CAGS & Physical Therapy / Education doctoral tracks',
        bodyEn:
          'Graduate candidates pursuing master’s degrees, Certificates of Advanced Graduate Study (CAGS), Doctor of Education (EdD), or Doctor of Physical Therapy (DPT via PTCAS) apply through PSU Graduate Admissions according to programme prerequisites and start terms.',
        sourceUrls: [
          'https://www.plymouth.edu/academics',
          'https://www.plymouth.edu/apply',
        ],
      },
      {
        headingEn: 'International Panthers: English tests, financial proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants submit secondary transcripts (with English translations), passport copy, financial declaration, and English-proficiency scores from TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students coordinate with PSU’s Global Engagement Office to receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on plymouth.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.plymouth.edu/admissions/undergraduate/international-students',
          'https://www.plymouth.edu/student-financial-services/billing-information/tuition-fees',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency tests are accepted for international undergraduates at Plymouth State?',
        answerEn:
          'Plymouth State University accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test for international undergraduate admission.',
        sourceUrls: ['https://www.plymouth.edu/admissions/undergraduate/international-students'],
      },
      {
        questionEn: 'Which application platforms can first-year students use for Plymouth State University?',
        answerEn:
          'First-year applicants can apply through the Common App or Plymouth State University’s online application.',
        sourceUrls: ['https://www.plymouth.edu/apply'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['plymouth-state-university', 'university-of-new-hampshire', 'dartmouth-college'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Plymouth State University — Academic Schools Overview', url: 'https://www.plymouth.edu/academics' },
      { label: 'Plymouth State University — Apply Overview', url: 'https://www.plymouth.edu/apply' },
      { label: 'Plymouth State Admissions — International Undergraduate Students', url: 'https://www.plymouth.edu/admissions/undergraduate/international-students' },
      { label: 'Plymouth State Student Financial Services — Tuition and Fees', url: 'https://www.plymouth.edu/student-financial-services/billing-information/tuition-fees' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Plymouth State University admission guide', 'PSU New Hampshire admissions', 'Plymouth State meteorology admissions', 'PSU international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'new-mexico-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'New Mexico State University (NMSU) Las Cruces Admission Guide',
    descriptionEn:
      'Admissions guide to New Mexico State University (NMSU) in Las Cruces: Aggie freshman GPA/ACT/SAT pathways, Engineering, Agriculture, Border/WUE discounts, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant HSI campus', value: 'Public land-grant space-grant university in Las Cruces, New Mexico' },
      { label: 'Degree span', value: 'Community-college associate, bachelor’s, master’s & doctoral degrees' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Regional affordability', value: 'NM Opportunity/Lottery for residents plus WUE & 135-mile/competitive out-of-state waivers' },
    ],
    sections: [
      {
        headingEn: 'Las Cruces colleges, Engineering, HEST & Aggie freshman entry',
        bodyEn:
          'Headquartered in Las Cruces, New Mexico, with two-year branch colleges in Doña Ana, Alamogordo, and Grants, New Mexico State University (NMSU) spans Engineering, Agricultural, Consumer and Environmental Sciences, Arts and Sciences, Business, and Health, Education and Social Transformation (HEST).\n\nFirst-time freshmen apply through NMSU’s Aggie admissions portal, qualifying via cumulative high-school GPA without test scores or by submitting ACT/SAT results.',
        sourceUrls: [
          'https://www.nmsu.edu/academics/index.html',
          'https://admissions.nmsu.edu/how-to-apply/first-time-freshmen/index.html',
        ],
      },
      {
        headingEn: 'NM Opportunity Scholarship, WUE / out-of-state waivers & FAFSA',
        audience: 'domestic',
        bodyEn:
          'New Mexico residents who meet credit-load and residency rules can combine the New Mexico Opportunity and Legislative Lottery Scholarships toward in-state tuition, while out-of-state students are evaluated for Western Undergraduate Exchange (WUE), Texas 135-mile, and competitive non-resident tuition discounts.\n\nU.S. citizens and eligible residents submit the FAFSA for federal Pell Grants, Direct Loans, and NMSU Scholar Dollar$ awards.',
        sourceUrls: [
          'https://admissions.nmsu.edu/pay-for-school/',
          'https://admissions.nmsu.edu/how-to-apply/first-time-freshmen/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Community-college associate tracks & NMSU Graduate School',
        bodyEn:
          'NMSU’s branch campuses confer open-access associate degrees and technical certificates that articulate into Las Cruces bachelor’s programmes, while master’s, MFA, EdD, DNP, and PhD candidates apply through the NMSU Graduate School portal according to departmental deadlines.',
        sourceUrls: [
          'https://www.nmsu.edu/academics/index.html',
          'https://gradschool.nmsu.edu/',
        ],
      },
      {
        headingEn: 'International Aggies: TOEFL/IELTS/Duolingo, transcripts & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants submit official academic records in the original language with English translations and prove English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students complete financial verification with NMSU International Student & Scholar Services to receive Form I-20 for F-1 visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on admissions.nmsu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.nmsu.edu/how-to-apply/international/index.html',
          'https://admissions.nmsu.edu/pay-for-school/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language exams are accepted for international admission at NMSU?',
        answerEn:
          'NMSU’s international admission page accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
        sourceUrls: ['https://admissions.nmsu.edu/how-to-apply/international/index.html'],
      },
      {
        questionEn: 'Do qualifying New Mexico residents have access to state tuition scholarships at NMSU?',
        answerEn:
          'Yes. Eligible New Mexico residents verify current credit-hour and GPA rules for the New Mexico Opportunity and Legislative Lottery Scholarships on NMSU’s Pay for School page.',
        sourceUrls: ['https://admissions.nmsu.edu/pay-for-school/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['new-mexico-state-university', 'university-of-new-mexico', 'new-mexico-tech'],
    relatedGuideSlugs: ['university-of-new-mexico-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'New Mexico State University — Academic Colleges and Graduate School', url: 'https://www.nmsu.edu/academics/index.html' },
      { label: 'NMSU Admissions — First-Time Freshmen', url: 'https://admissions.nmsu.edu/how-to-apply/first-time-freshmen/index.html' },
      { label: 'NMSU Admissions — International Applicants', url: 'https://admissions.nmsu.edu/how-to-apply/international/index.html' },
      { label: 'NMSU — Graduate School', url: 'https://gradschool.nmsu.edu/' },
      { label: 'NMSU Admissions — Pay for School and Scholarships', url: 'https://admissions.nmsu.edu/pay-for-school/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['New Mexico State University admission guide', 'NMSU Las Cruces admissions', 'NMSU engineering admissions', 'NMSU international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'new-mexico-tech-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'New Mexico Tech (NMT) Socorro Admission Guide: STEM & Mining',
    descriptionEn:
      'Admissions guide to New Mexico Institute of Mining and Technology (New Mexico Tech) in Socorro: STEM freshman entry, Earth/Materials/Petroleum/Cyber departments, Center for Graduate Studies, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'STEM research institute', value: 'Public science and engineering institute in Socorro, New Mexico' },
      { label: 'Degree levels', value: 'Associate, bachelor’s, master’s, and PhD across science & engineering' },
      { label: 'Testing & English', value: 'Test-optional freshman option; TOEFL iBT, IELTS, Duolingo, PTE, or C1 Advanced' },
      { label: 'Signature fields', value: 'Earth/Atmospheric, Materials, Mechanical, Petroleum, Physics, CS & Energetic Materials' },
    ],
    sections: [
      {
        headingEn: 'Socorro STEM departments & entering-freshman requirements',
        bodyEn:
          'Located in Socorro, New Mexico — adjacent to national radio-astronomy, geoscience, and energetic-materials research facilities — New Mexico Institute of Mining and Technology (New Mexico Tech / NMT) focuses on STEM departments including Mechanical, Materials and Metallurgical, Petroleum and Natural Gas, Civil/Environmental, Chemical, Mineral, and Electrical Engineering, Computer Science & Cybersecurity, Physics, Earth & Environmental Science, Mathematics, Chemistry, and Biology.\n\nEntering freshmen submit NMT’s online application and official high-school transcripts, qualifying either with ACT/SAT scores or through NMT’s test-optional GPA and math/science preparation review.',
        sourceUrls: [
          'https://www.nmt.edu/academics/index.php',
          'https://www.nmt.edu/admission/entering-freshmen.php',
        ],
      },
      {
        headingEn: 'NM Opportunity / Lottery aid, WUE / Colorado reciprocity & FAFSA',
        audience: 'domestic',
        bodyEn:
          'New Mexico Tech publishes separate resident and non-resident tuition tables, participating in New Mexico’s Opportunity and Legislative Lottery Scholarships for state residents alongside WUE, Colorado reciprocity, and competitive non-resident tuition scholarships.\n\nDomestic students submit the FAFSA for federal grants, loans, work-study, and NMT merit scholarships.',
        sourceUrls: [
          'https://www.nmt.edu/finaid/index.php',
          'https://www.nmt.edu/admission/entering-freshmen.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Center for Graduate Studies MS & PhD research admissions',
        bodyEn:
          'Master’s and PhD candidates in astrophysics, geophysics, hydrology, materials engineering, petroleum engineering, computer science, and energetic materials apply through NMT’s Center for Graduate Studies, submitting transcripts, recommendations, and research statements for assistantship consideration.',
        sourceUrls: [
          'https://www.nmt.edu/gradstudies/',
          'https://www.nmt.edu/academics/index.php',
        ],
      },
      {
        headingEn: 'International Miners: five English exam options, finances & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants provide official academic records with certified English translations and satisfy English proficiency through TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced.\n\nAdmitted students submit financial certification to NMT’s Office of International Programs to receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on nmt.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.nmt.edu/studentaffairs/intlprograms/intlstudents/',
          'https://www.nmt.edu/finaid/index.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency exams are accepted for international students at New Mexico Tech?',
        answerEn:
          'New Mexico Tech’s international student guidelines accept TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced.',
        sourceUrls: ['https://www.nmt.edu/studentaffairs/intlprograms/intlstudents/'],
      },
      {
        questionEn: 'Where do master’s and PhD candidates apply at New Mexico Tech?',
        answerEn:
          'Graduate applicants apply directly through New Mexico Tech’s Center for Graduate Studies at nmt.edu/gradstudies/.',
        sourceUrls: ['https://www.nmt.edu/gradstudies/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced', 'gre'],
    relatedCollegeSlugs: ['new-mexico-tech', 'university-of-new-mexico', 'new-mexico-state-university', 'colorado-school-of-mines'],
    relatedGuideSlugs: ['university-of-new-mexico-admission-guide', 'how-to-get-into-colorado-school-of-mines', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'New Mexico Tech — Academic Departments Overview', url: 'https://www.nmt.edu/academics/index.php' },
      { label: 'New Mexico Tech Admission — Entering Freshmen', url: 'https://www.nmt.edu/admission/entering-freshmen.php' },
      { label: 'New Mexico Tech — International Programs and Admissions', url: 'https://www.nmt.edu/studentaffairs/intlprograms/intlstudents/' },
      { label: 'New Mexico Tech — Center for Graduate Studies', url: 'https://www.nmt.edu/gradstudies/' },
      { label: 'New Mexico Tech — Office of Financial Aid', url: 'https://www.nmt.edu/finaid/index.php' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['New Mexico Tech admission guide', 'NMT Socorro admissions', 'New Mexico Institute of Mining and Technology', 'NMT international admission'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'north-dakota-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'North Dakota State University (NDSU) Fargo Admission Guide',
    descriptionEn:
      'Admissions guide to North Dakota State University (NDSU) in Fargo: test-optional first-year entry, Engineering, Agriculture, PharmD/Nursing, reciprocity/WUE/MSEP tuition, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant R1 campus', value: 'Public R1 land-grant research university in Fargo, North Dakota' },
      { label: 'Undergraduate review', value: 'Rolling NDSU application (ACT/SAT test-optional)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Colleges', value: 'Engineering, Agriculture/Food, Arts & Sciences, Business & Health/Human Sciences (PharmD/DNP)' },
    ],
    sections: [
      {
        headingEn: 'Fargo academic colleges, Engineering, Agriculture & first-year entry',
        bodyEn:
          'Located in Fargo, North Dakota, North Dakota State University (NDSU) organises instruction across the College of Engineering (including Architecture and Computer Science), the College of Agriculture, Food Systems, and Natural Resources, the College of Arts and Sciences, the College of Business, and the College of Health and Human Sciences (including Pharmacy, Nursing, and Public Health).\n\nFirst-year applicants apply online through NDSU’s rolling admission portal on a test-optional basis for ACT and SAT scores, submitting official secondary-school transcripts covering North Dakota University System core courses.',
        sourceUrls: [
          'https://www.ndsu.edu/academics',
          'https://www.ndsu.edu/admission/first-year',
        ],
      },
      {
        headingEn: 'ND resident, Minnesota reciprocity, WUE / MSEP & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'NDSU publishes multi-tier tuition schedules covering North Dakota residents, Minnesota reciprocity students, Western Undergraduate Exchange (WUE) and Midwest Student Exchange Program (MSEP) qualifiers, and general U.S. non-residents.\n\nU.S. citizens and permanent residents complete the FAFSA for federal student aid, North Dakota state grants, and NDSU guaranteed/competitive freshman scholarships.',
        sourceUrls: [
          'https://www.ndsu.edu/admission/cost-aid',
          'https://www.ndsu.edu/admission/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'NDSU Graduate School master’s/PhD & PharmD / Nursing doctorates',
        bodyEn:
          'Candidates pursuing master’s and research-doctorate degrees apply through the NDSU Graduate School according to departmental deadlines and assistantship funding cycles, while Doctor of Pharmacy (PharmD) and Doctor of Nursing Practice (DNP) applicants follow professional health-science admission rules.',
        sourceUrls: [
          'https://www.ndsu.edu/graduate-school',
          'https://www.ndsu.edu/academics',
        ],
      },
      {
        headingEn: 'International Bison: four English exams, credentials & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants apply via NDSU’s international portal, submitting official transcripts (or NACES credential evaluations where required) and proving English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nAdmitted students upload bank statements verifying first-year support to receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on ndsu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.ndsu.edu/international/apply',
          'https://www.ndsu.edu/admission/cost-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are ACT or SAT scores required for first-year admission to NDSU?',
        answerEn:
          'No. NDSU evaluates first-year undergraduate applications on a test-optional basis focused on high-school GPA and core coursework.',
        sourceUrls: ['https://www.ndsu.edu/admission/first-year'],
      },
      {
        questionEn: 'Which English-language tests are accepted for international admission at NDSU?',
        answerEn:
          'NDSU’s international application guidelines accept TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://www.ndsu.edu/international/apply'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['north-dakota-state-university', 'university-of-north-dakota', 'minot-state-university'],
    relatedGuideSlugs: ['university-of-north-dakota-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'North Dakota State University — Academic Colleges', url: 'https://www.ndsu.edu/academics' },
      { label: 'NDSU Admission — First-Year Students', url: 'https://www.ndsu.edu/admission/first-year' },
      { label: 'NDSU — International Admissions Apply', url: 'https://www.ndsu.edu/international/apply' },
      { label: 'NDSU — Graduate School', url: 'https://www.ndsu.edu/graduate-school' },
      { label: 'NDSU Admission — Cost and Financial Aid', url: 'https://www.ndsu.edu/admission/cost-aid' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['North Dakota State University admission guide', 'NDSU Fargo admissions', 'NDSU engineering and pharmacy', 'NDSU international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'minot-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Minot State University Admission Guide: Single-Rate Tuition',
    descriptionEn:
      'Admissions guide to Minot State University in North Dakota: single in-state tuition rate for all students worldwide, associate/bachelor’s/master’s degrees, English exams, and F-1/Canadian entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus', value: 'Public North Dakota University System university in Minot, North Dakota' },
      { label: 'Degree levels', value: 'Associate, bachelor’s, graduate certificates & master’s/EdS degrees' },
      { label: 'Tuition policy', value: 'Published single in-state-equivalent tuition rate across residency categories' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Minot academic schools, Nursing, Business & undergraduate entry',
        bodyEn:
          'Located in Minot, North Dakota, Minot State University organises study across the School of Business, Math, and Technology, the School of Science and Health (including Nursing and Communication Sciences & Disorders), the School of Education and Behavioral Sciences, and the School of Arts, Humanities, and Social Sciences.\n\nProspective associate and bachelor’s students apply through Minot State’s online portal, submitting high-school or transfer transcripts under North Dakota University System core coursework standards and checking entry-year ACT/SAT policies.',
        sourceUrls: [
          'https://www.minotstateu.edu/academics.shtml',
          'https://www.minotstateu.edu/enroll/apply.shtml',
        ],
      },
      {
        headingEn: 'Single-rate tuition model, automatic four-year awards & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Minot State is known within the North Dakota University System for charging a single published in-state tuition rate regardless of whether an undergraduate comes from North Dakota or another U.S. state, supplemented by automatic GPA-based merit awards.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Direct Loans, North Dakota state grants (for state residents), and institutional aid.',
        sourceUrls: [
          'https://www.minotstateu.edu/enroll/cost.shtml',
          'https://www.minotstateu.edu/enroll/apply.shtml',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School master’s & specialist degree programmes',
        bodyEn:
          'Minot State confers associate, bachelor’s, graduate-certificate, master’s (such as Speech-Language Pathology, Management, Information Systems, Education, and Sports Management), and Education Specialist degrees; it does not confer research doctorates. Postgraduate applicants apply via the Minot State Graduate School.',
        sourceUrls: [
          'https://www.minotstateu.edu/graduate/index.shtml',
          'https://www.minotstateu.edu/academics.shtml',
        ],
      },
      {
        headingEn: 'International & Canadian Beavers: English exams, finances & I-20',
        audience: 'international',
        bodyEn:
          'International applicants — including a large Canadian student community alongside global F-1 applicants — follow the Undergraduate Catalog’s international admission requirements, providing evaluated transcripts, financial certification, and English-proficiency scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic where required.\n\nAdmitted students receive Form I-20 for F-1 status (Canadian citizens present Form I-20 and SEVIS fee receipt at the U.S. port of entry, while visa-required nationals attend a U.S. consular interview). Rules change frequently — verify current rules on minotstateu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://catalog.minotstateu.edu/undergraduate/admissions/internationalstudentadmissionrequirements/',
          'https://www.minotstateu.edu/enroll/cost.shtml',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree levels does Minot State University award?',
        answerEn:
          'Minot State awards associate, bachelor’s, graduate-certificate, master’s, and specialist degrees; it does not offer doctoral degrees.',
        sourceUrls: ['https://www.minotstateu.edu/academics.shtml', 'https://www.minotstateu.edu/graduate/index.shtml'],
      },
      {
        questionEn: 'Which English-language exams are accepted for international admission at Minot State?',
        answerEn:
          'Minot State’s Undergraduate Catalog accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://catalog.minotstateu.edu/undergraduate/admissions/internationalstudentadmissionrequirements/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['minot-state-university', 'university-of-north-dakota', 'north-dakota-state-university'],
    relatedGuideSlugs: ['university-of-north-dakota-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Minot State University — Academic Schools and Departments', url: 'https://www.minotstateu.edu/academics.shtml' },
      { label: 'Minot State Enroll — How to Apply', url: 'https://www.minotstateu.edu/enroll/apply.shtml' },
      { label: 'Minot State Catalog — International Student Admission Requirements', url: 'https://catalog.minotstateu.edu/undergraduate/admissions/internationalstudentadmissionrequirements/' },
      { label: 'Minot State — Graduate School Overview', url: 'https://www.minotstateu.edu/graduate/index.shtml' },
      { label: 'Minot State Enroll — Tuition and Cost', url: 'https://www.minotstateu.edu/enroll/cost.shtml' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Minot State University admission guide', 'Minot State single tuition rate', 'Minot State Canadian students', 'Minot North Dakota admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-cincinnati-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Cincinnati (UC) Admission Guide: Co-op, CCM & R1',
    descriptionEn:
      'Complete admissions guide to the University of Cincinnati (UC) in Ohio: Common App Early Action, mandatory cooperative education (co-op), DAAP/Engineering/Lindner/CCM, Graduate/MD/Law, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Co-op founder & R1', value: 'Public urban R1 research university in Cincinnati, Ohio (+ Blue Ash & Clermont)' },
      { label: 'First-year portal', value: 'Common App (November 1 Early Action priority for scholarships & selective majors)' },
      { label: 'Signature model', value: 'Alternating paid cooperative education (co-op) rotations in Engineering, DAAP, IT & Business' },
      { label: 'Degree span', value: 'Associate (regional campuses), bachelor’s, master’s, PhD, MD, JD & PharmD' },
    ],
    sections: [
      {
        headingEn: 'Cincinnati co-op heritage, Uptown colleges, CCM & Common App EA',
        bodyEn:
          'Founded as the birthplace of cooperative education (co-op) in Cincinnati, Ohio, the University of Cincinnati (UC) spans the College of Engineering and Applied Science, the College of Design, Architecture, Art, and Planning (DAAP), the Carl H. Lindner College of Business, the College of Arts and Sciences, the College-Conservatory of Music (CCM), the College of Nursing, Allied Health, Pharmacy, the College of Medicine, and the College of Law, plus two-year regional campuses at UC Blue Ash and UC Clermont.\n\nFirst-year Uptown applicants apply exclusively through the Common App. Meeting UC’s Early Action deadline (November 1, with decisions released in December) is critical for Cincinnatus scholarship consideration and space-limited majors in Engineering, Nursing, DAAP, and CCM (which also requires prescreening/auditions); UC evaluates SAT and ACT scores under a test-optional policy for most majors.',
        sourceUrls: [
          'https://www.uc.edu/co-op.html',
          'https://www.uc.edu/majors-programs.html',
          'https://www.admissions.uc.edu/apply',
        ],
      },
      {
        headingEn: 'Ohio Tuition Guarantee, Metro reciprocity & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'UC’s Tuition Guarantee locks undergraduate instructional and general fee rates across a cohort’s standard degree length, with separate schedules for Ohio residents, Indiana/Kentucky Metropolitan Rate qualifiers, and out-of-state students.\n\nU.S. citizens and permanent residents submit the FAFSA alongside Early Action admission to qualify for federal Pell Grants, Choose Ohio First STEM awards, Cincinnatus scholarships, and need-based aid.',
        sourceUrls: [
          'https://www.uc.edu/scholarships-financial-aid.html',
          'https://www.admissions.uc.edu/apply',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Regional associate pathways, Graduate School & Medicine / Law',
        bodyEn:
          'Students seeking open-access associate pathways can enrol at UC Blue Ash or UC Clermont and transition to Uptown bachelor’s programmes. Master’s and PhD applicants apply through the UC Graduate School, while MD, JD (Cincinnati Law), and PharmD candidates apply through AMCAS, LSAC, and PharmCAS respectively.',
        sourceUrls: [
          'https://www.admissions.uc.edu/apply/graduate/requirements.html',
          'https://www.law.uc.edu/',
          'https://www.nursing.uc.edu/',
        ],
      },
      {
        headingEn: 'International Bearcats: Uptown F-1 rules, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International freshmen and graduate candidates submit academic transcripts and satisfy English-proficiency requirements via TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic (or conditional English pathway where eligible), competing for UC International Outreach Awards on the Uptown campus.\n\nAdmitted students complete financial verification with UC International Services to obtain Form I-20 (and later coordinate Curricular Practical Training for mandatory co-op terms). Rules change frequently — verify current rules on admissions.uc.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.admissions.uc.edu/information/international.html',
          'https://www.admissions.uc.edu/information/international/requirements.html',
          'https://www.admissions.uc.edu/apply/graduate/requirements.html',
          'https://www.uc.edu/scholarships-financial-aid.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why is the Early Action deadline especially important at the University of Cincinnati?',
        answerEn:
          'UC uses its November 1 Early Action Common App deadline for Cincinnatus and International Outreach scholarship consideration as well as priority seating in competitive Engineering, Nursing, DAAP, and CCM majors.',
        sourceUrls: ['https://www.admissions.uc.edu/apply', 'https://www.uc.edu/scholarships-financial-aid.html'],
      },
      {
        questionEn: 'Can international F-1 students participate in UC’s cooperative education (co-op) rotations?',
        answerEn:
          'Check UC’s co-op and UC International Services guidance; F-1 students enrolled in curricular co-op majors obtain proper Curricular Practical Training (CPT) authorization before starting any off-campus co-op placement.',
        sourceUrls: ['https://www.uc.edu/co-op.html', 'https://studyinthestates.dhs.gov/students'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['university-of-cincinnati', 'ohio-state-university', 'case-western-reserve-university'],
    relatedGuideSlugs: ['how-to-get-into-ohio-state-university', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'University of Cincinnati — Majors and Programmes', url: 'https://www.uc.edu/majors-programs.html' },
      { label: 'University of Cincinnati — Cooperative Education (Co-op)', url: 'https://www.uc.edu/co-op.html' },
      { label: 'UC Admissions — Apply Overview', url: 'https://www.admissions.uc.edu/apply' },
      { label: 'UC Admissions — International Undergraduate Admissions', url: 'https://www.admissions.uc.edu/information/international.html' },
      { label: 'UC Admissions — International Application Requirements', url: 'https://www.admissions.uc.edu/information/international/requirements.html' },
      { label: 'UC Admissions — Graduate Requirements and English Proficiency', url: 'https://www.admissions.uc.edu/apply/graduate/requirements.html' },
      { label: 'University of Cincinnati — College of Law', url: 'https://www.law.uc.edu/' },
      { label: 'University of Cincinnati — College of Nursing', url: 'https://www.nursing.uc.edu/' },
      { label: 'UC — Scholarships and Financial Aid', url: 'https://www.uc.edu/scholarships-financial-aid.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Cincinnati admission guide', 'UC co-op admissions', 'DAAP and CCM Cincinnati admissions', 'UC Bearcats international admission'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'case-western-reserve-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Case Western Reserve University (CWRU) Admission Guide',
    descriptionEn:
      'Complete admissions guide to Case Western Reserve University (CWRU) in Cleveland, Ohio: single-door undergraduate admission via Common App/Coalition, Case Engineering, Weatherhead, PPSP/MD/Law, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'University Circle R1', value: 'Private R1 research university in Cleveland, Ohio' },
      { label: 'First-year portals', value: 'Common App or Coalition Application (EA, ED I, ED II, RD & PPSP)' },
      { label: 'Single-door model', value: 'Undergraduates admitted to CWRU as a whole with open access across majors (except Music audition)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Cleveland single-door undergraduate model, Case Engineering & rounds',
        bodyEn:
          'Located in Cleveland’s University Circle district, Case Western Reserve University (CWRU) integrates undergraduate and graduate study across the Case School of Engineering, the College of Arts and Sciences, the Weatherhead School of Management, the Frances Payne Bolton School of Nursing, the School of Medicine, the School of Dental Medicine, the School of Law, and the Mandel School of Applied Social Sciences.\n\nCWRU uses a single-door undergraduate admission policy: admitted first-year students can declare majors across engineering, arts and sciences, management, and nursing without separate college caps (only Music BA requires an audition). Applicants apply via Common App or Coalition across Early Action, Early Decision I, Early Decision II, Regular Decision, or earlier Pre-Professional Scholars Program (PPSP) medicine/dental deadlines under CWRU’s test-optional SAT/ACT policy.',
        sourceUrls: [
          'https://case.edu/academics/',
          'https://case.edu/admission/apply/first-year-applicants',
        ],
      },
      {
        headingEn: 'Private Cleveland tuition, 100% demonstrated-need aid & FAFSA / CSS',
        audience: 'domestic',
        bodyEn:
          'As a private research university, CWRU charges one undergraduate tuition and residential fee schedule regardless of state residency, awarding automatic merit scholarships alongside meeting 100% of demonstrated financial need for admitted students.\n\nU.S. citizens and permanent residents seeking need-based aid submit both the FAFSA and the CSS Profile by their chosen admission plan’s deadline.',
        sourceUrls: [
          'https://case.edu/admission/cost-and-aid/tuition-and-costs',
          'https://case.edu/admission/apply/first-year-applicants',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'School of Graduate Studies vs Medicine (MD), Dental & Law routes',
        bodyEn:
          'Research master’s and PhD candidates apply through CWRU’s School of Graduate Studies, while professional MBA/specialized masters, MD (including Cleveland Clinic Lerner College of Medicine tracks), DMD, JD, and MSN/DNP candidates apply through Weatherhead, AMCAS, AADSAS, LSAC, or Bolton Nursing portals.',
        sourceUrls: [
          'https://case.edu/gradstudies/',
          'https://case.edu/academics/',
        ],
      },
      {
        headingEn: 'International Spartans: four English exam options, aid & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year applicants follow the same Common App or Coalition rounds, submitting secondary school reports and demonstrating English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic. International candidates requesting need-based institutional aid must indicate aid intent on the admission application and submit the CSS Profile.\n\nEnrolling students work with CWRU Visa and Immigration Services to obtain Form I-20 for F-1 visa processing. Rules change frequently — verify current policies on case.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://case.edu/admission/apply/international-applicants',
          'https://case.edu/admission/cost-and-aid/tuition-and-costs',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do CWRU freshmen have to apply separately to the Case School of Engineering or Nursing?',
        answerEn:
          'No. Under CWRU’s single-door undergraduate admission model, admitted freshmen have open access to majors across Engineering, Arts & Sciences, Management, and Nursing (with a separate music audition only for Music BA).',
        sourceUrls: ['https://case.edu/admission/apply/first-year-applicants'],
      },
      {
        questionEn: 'Which English-language exams does Case Western Reserve accept for international applicants?',
        answerEn:
          'CWRU’s international applicants page lists TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
        sourceUrls: ['https://case.edu/admission/apply/international-applicants'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'mcat', 'lsat', 'dat'],
    relatedCollegeSlugs: ['case-western-reserve-university', 'ohio-state-university', 'university-of-cincinnati', 'carnegie-mellon-university'],
    relatedGuideSlugs: ['how-to-get-into-carnegie-mellon', 'common-app-vs-coalition-app', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Case Western Reserve University — Schools and Academic Programmes', url: 'https://case.edu/academics/' },
      { label: 'CWRU Undergraduate Admission — First-Year Applicants', url: 'https://case.edu/admission/apply/first-year-applicants' },
      { label: 'CWRU Undergraduate Admission — International Applicants', url: 'https://case.edu/admission/apply/international-applicants' },
      { label: 'CWRU — School of Graduate Studies', url: 'https://case.edu/gradstudies/' },
      { label: 'CWRU Admission — Tuition and Costs', url: 'https://case.edu/admission/cost-and-aid/tuition-and-costs' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Case Western Reserve University admission guide', 'CWRU single-door admission', 'Case School of Engineering', 'CWRU international admission'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },
];
