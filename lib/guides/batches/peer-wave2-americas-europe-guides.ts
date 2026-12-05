import type { Guide } from '@/lib/guides';

const DHS_I20 = 'https://studyinthestates.dhs.gov/students/prepare/students-and-the-form-i-20';
const IRCC_STUDY_PERMIT =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html';
const IRCC_PGWP =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html';
const CANADA_PROVINCIAL_AID =
  'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/province-apply.html';
const ONTARIO_COLLEGES_APPLY = 'https://www.ontariocolleges.ca/en/applying/how-to-apply';
const ALBERTA_STUDENT_AID = 'https://studentaid.alberta.ca/';
const STUDENTAID_BC = 'https://studentaidbc.ca/';
const SPAIN_CONSULAR_SERVICES =
  'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx';
const SPAIN_UNEDASISS = 'https://unedasiss.uned.es/home';
const GERMANY_HOCHSCHULSTART = 'https://www.hochschulstart.de/';
const GERMANY_UNI_ASSIST = 'https://www.uni-assist.de/en/';
const GERMANY_VISA =
  'https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/visa';
const BERLIN_RESIDENCE_PERMIT = 'https://service.berlin.de/dienstleistung/305244/en/';
const NETHERLANDS_STUDIELINK = 'https://www.studielink.nl/en/';
const NETHERLANDS_DUO = 'https://duo.nl/particulier/student-finance/';
const NETHERLANDS_IND = 'https://ind.nl/en/residence-permits/study';

export const PEER_WAVE2_AMERICAS_EUROPE_GUIDES: Guide[] = [
  // ─────────────────────────────── UNITED STATES (4) ───────────────────────────
  {
    slug: 'johns-hopkins-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Johns Hopkins Admission Guide: ED, Testing & Peabody',
    descriptionEn:
      'Step-by-step admissions guide to Johns Hopkins University in Baltimore: Homewood Krieger and Whiting entry, mandatory SAT/ACT testing, Peabody Conservatory auditions, graduate schools, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Homewood undergraduate divisions', value: 'Krieger Arts & Sciences and Whiting Engineering (Baltimore, est. 1876)' },
      { label: 'Application platforms', value: 'Common App, Coalition on Scoir, or QuestBridge National College Match' },
      { label: 'Standardised testing rule', value: 'SAT or ACT required for incoming freshmen' },
      { label: 'Conservatory route', value: 'Peabody Institute separate audition-based review & Dual Degree option' },
    ],
    sections: [
      {
        headingEn: 'Homewood Krieger & Whiting schools alongside Peabody Conservatory',
        bodyEn:
          'Established in 1876 in Baltimore, Maryland, Johns Hopkins University centres undergraduate arts, humanities, social sciences, natural sciences, and engineering on its Homewood campus across the Zanvyl Krieger School of Arts and Sciences and the Whiting School of Engineering.\n\nProspective undergraduates do not face rigid departmental barriers across Krieger and Whiting, with Biomedical Engineering serving as the single Homewood major requiring separate major-level confirmation at admission. Musicians and dancers pursuing conservatory training apply through the Peabody Institute in Mount Vernon, which conducts prescreening and live or recorded auditions, including a coordinated five-year Dual Degree track pairing Homewood academics with a Bachelor of Music.',
        sourceUrls: [
          'https://apply.jhu.edu/academics/',
          'https://apply.jhu.edu/how-to-apply/',
        ],
      },
      {
        headingEn: 'Domestic freshman plans: ED I, ED II, Regular Decision & SAT/ACT rule',
        audience: 'domestic',
        bodyEn:
          'Secondary-school seniors apply via the Common Application, Coalition on Scoir, or QuestBridge under binding Early Decision I, binding Early Decision II, or non-binding Regular Decision (January 2 filing cutoff for ED II and Regular Decision). Applicants who have completed fewer than 12 post-graduation semester college credits remain in the freshman pool.\n\nJohns Hopkins requires SAT (Math plus Evidence-Based Reading and Writing) or ACT (Math, Reading, and English) scores for freshman consideration, evaluated alongside course rigour, school context, and optional AP or IB results. U.S. citizens and permanent residents seeking need-based institutional grants file the FAFSA and CSS Profile.',
        sourceUrls: [
          'https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/',
          'https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/standardized-testing/',
          'https://apply.jhu.edu/tuition-aid/',
        ],
      },
      {
        headingEn: 'Decentralised graduate & professional admissions across Baltimore and D.C.',
        bodyEn:
          'Postgraduate admissions at Hopkins operate through independent divisional offices rather than one unified graduate school. Separate portals, GRE/GMAT/MCAT expectations, and funding timelines govern graduate departments in Krieger and Whiting, the Bloomberg School of Public Health, School of Medicine, School of Nursing, Carey Business School, School of Education, and the School of Advanced International Studies (SAIS) in Washington, D.C.',
        sourceUrls: [
          'https://apply.jhu.edu/academics/',
          'https://apply.jhu.edu/how-to-apply/',
        ],
      },
      {
        headingEn: 'International freshmen: translated records, SAT/ACT & SEVIS Form I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. citizens without permanent residency use the exact same Common App or Coalition application, Early Decision or Regular Decision rounds, and mandatory SAT/ACT testing policy as domestic freshmen. Official secondary transcripts issued in languages other than English must carry verified English translations, accompanied by English proficiency scores where English has not been the primary medium of instruction.\n\nEnrolling students work with Hopkins international student services to document financial sponsorship and obtain Form I-20 for F-1 visa interviews. Federal immigration and SEVIS rules change periodically — verify current student visa requirements on official U.S. government portals before applying.',
        sourceUrls: [
          'https://apply.jhu.edu/international-applicants/',
          'https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/standardized-testing/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores mandatory for freshman admission to Johns Hopkins?',
        answerEn:
          'Yes. Johns Hopkins requires freshman applicants to submit either SAT or ACT scores for holistic review alongside high school transcripts and curriculum rigour.',
        sourceUrls: [
          'https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/standardized-testing/',
        ],
      },
      {
        questionEn: 'Is there a separate application form for international undergraduate applicants at Hopkins?',
        answerEn:
          'No. International candidates submit the same Common App or Coalition on Scoir application under Early Decision I, Early Decision II, or Regular Decision, adding verified English translations for non-English transcripts.',
        sourceUrls: ['https://apply.jhu.edu/international-applicants/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'mcat'],
    relatedCollegeSlugs: [
      'johns-hopkins-university',
      'university-of-maryland-college-park',
      'university-of-maryland-baltimore-county',
    ],
    relatedGuideSlugs: [
      'common-app-vs-coalition-app',
      'early-decision-vs-early-action-explained',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'Johns Hopkins Undergraduate Admissions — How to Apply', url: 'https://apply.jhu.edu/how-to-apply/' },
      {
        label: 'Johns Hopkins Undergraduate Admissions — Deadlines & Requirements',
        url: 'https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/',
      },
      {
        label: 'Johns Hopkins Undergraduate Admissions — Standardized Testing Policy',
        url: 'https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/standardized-testing/',
      },
      { label: 'Johns Hopkins Undergraduate Admissions — Academics', url: 'https://apply.jhu.edu/academics/' },
      { label: 'Johns Hopkins Undergraduate Admissions — Tuition & Aid', url: 'https://apply.jhu.edu/tuition-aid/' },
      {
        label: 'Johns Hopkins Undergraduate Admissions — International Applicants',
        url: 'https://apply.jhu.edu/international-applicants/',
      },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Johns Hopkins University admission guide',
      'JHU SAT ACT testing requirement',
      'Krieger Whiting Peabody admissions',
      'apply.jhu.edu deadlines',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'university-specific-admissions'],
  },
  {
    slug: 'san-diego-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'San Diego State Admission Guide: Cal State Apply & ADT',
    descriptionEn:
      'Complete guide to San Diego State University (SDSU) admissions: Oct 1–Nov 30 Cal State Apply filing, CSU A–G coursework, California ADT transfers, two-step graduate review, and F-1 requirements.',
    readMinutes: 6,
    keyFacts: [
      { label: 'System & location', value: 'California State University research campus in San Diego (est. 1897)' },
      { label: 'Autumn filing window', value: 'Cal State Apply opens Aug 1; submit Oct 1–Nov 30 (no late filings)' },
      { label: 'Freshman testing rule', value: 'Test-blind — SAT and ACT scores excluded from CSU admission review' },
      { label: 'Graduate workflow', value: 'Cal State Apply + my.SDSU transcripts + programme materials' },
    ],
    sections: [
      {
        headingEn: 'Direct-major admission across SDSU’s San Diego academic colleges',
        bodyEn:
          'Founded in 1897, San Diego State University (SDSU) is a public research campus of the California State University system organised around Engineering, the Fowler College of Business, Sciences (including Computer Science), Health and Human Services, Arts and Letters, Professional Studies and Fine Arts, and Education.\n\nEvery undergraduate candidate declares a specific intended major on Cal State Apply because SDSU evaluates freshmen and upper-division transfers directly against preparation standards and seat capacity in that chosen discipline.',
        sourceUrls: [
          'https://www.sdsu.edu/about/facts-mission-and-history',
          'https://admissions.sdsu.edu/first-years',
          'https://admissions.sdsu.edu/transfers',
        ],
      },
      {
        headingEn: 'Domestic CSU A–G review, test-free rule & California ADT transfers',
        audience: 'domestic',
        bodyEn:
          'Freshmen and transfer applicants submit through Cal State Apply during the October 1 to November 30 autumn filing window (after preparation opens August 1). Freshman evaluation weighs college-preparatory A–G subject completion and grades without considering SAT or ACT scores.\n\nUpper-division transfers from California Community Colleges strengthen major readiness through Associate Degrees for Transfer (ADT — AA-T or AS-T) alongside CSU Golden Four general-education completion and major-specific prerequisite courses. Domestic students pursue federal Pell Grants and Cal Grants through the FAFSA or California state aid application.',
        sourceUrls: [
          'https://admissions.sdsu.edu/first-years',
          'https://admissions.sdsu.edu/transfers',
        ],
      },
      {
        headingEn: 'Multi-step graduate & doctoral filing via Cal State Apply and my.SDSU',
        bodyEn:
          'Prospective master’s, doctoral, and credential students begin on Cal State Apply (paying the published non-refundable CSU application fee), activate their SDSUid to track university-level transcripts inside my.SDSU, and upload departmental letters, statements, or clinical packets (such as PTCAS for Physical Therapy) according to each programme’s published sequence and deadline. Application fees and filing dates change each cycle — verify current schedules on Cal State Apply and SDSU Graduate Admissions before acting.',
        sourceUrls: ['https://admissions.sdsu.edu/graduate/steps-apply'],
      },
      {
        headingEn: 'International Aztecs: English exams, translated records & F-1 status',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates submit through Cal State Apply, providing full secondary or post-secondary attendance histories with certified English translations whenever records are issued in another language. Accepted English-proficiency options include TOEFL iBT, IELTS, Duolingo English Test, Pearson Test of English (PTE), or SDSU American Language Institute (ALI) completion.\n\nAdmitted F-1 students submit financial statements for Form I-20 issuance and pay CSU non-resident tuition per unit alongside campus fees. U.S. visa regulations change frequently — verify current F-1 rules on official U.S. government websites before acting.',
        sourceUrls: [
          'https://admissions.sdsu.edu/international/first-years/steps-apply',
          'https://admissions.sdsu.edu/international/graduate/steps-apply',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does San Diego State University use SAT or ACT scores for freshman admission?',
        answerEn:
          'No. Following California State University policy, SDSU excludes SAT and ACT scores from undergraduate admission decisions and evaluates A–G college-preparatory coursework and GPA.',
        sourceUrls: ['https://admissions.sdsu.edu/first-years'],
      },
      {
        questionEn: 'Which English language tests does SDSU accept from international freshmen?',
        answerEn:
          'SDSU’s international checklist lists TOEFL, IELTS, Duolingo English Test, Pearson Test of English (PTE), and SDSU American Language Institute (ALI) examinations.',
        sourceUrls: ['https://admissions.sdsu.edu/international/first-years/steps-apply'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'gre'],
    relatedCollegeSlugs: [
      'san-diego-state-university',
      'cal-poly-san-luis-obispo',
      'cal-state-long-beach',
      'uc-san-diego',
    ],
    relatedGuideSlugs: [
      'california-state-university-system-and-cal-state-apply',
      'how-to-get-into-cal-poly-slo',
      'federal-pell-grant-fseog-and-work-study-explained',
    ],
    sources: [
      { label: 'SDSU — Facts, Mission and History (1897)', url: 'https://www.sdsu.edu/about/facts-mission-and-history' },
      { label: 'SDSU Admissions — Freshman Steps & Criteria', url: 'https://admissions.sdsu.edu/first-years' },
      { label: 'SDSU Admissions — Transfer Admission & Major Prep', url: 'https://admissions.sdsu.edu/transfers' },
      { label: 'SDSU Admissions — Graduate Steps to Apply', url: 'https://admissions.sdsu.edu/graduate/steps-apply' },
      {
        label: 'SDSU Admissions — International Freshman Checklist',
        url: 'https://admissions.sdsu.edu/international/first-years/steps-apply',
      },
      {
        label: 'SDSU Admissions — International Graduate Checklist',
        url: 'https://admissions.sdsu.edu/international/graduate/steps-apply',
      },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'San Diego State University admission guide',
      'SDSU Cal State Apply Nov 30',
      'SDSU ADT transfer requirements',
      'SDSU international English proficiency',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa'],
  },
  {
    slug: 'george-mason-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'George Mason Admission Guide: Common App & Transfer',
    descriptionEn:
      'Official guide to George Mason University in Fairfax, Virginia: Common App vs Mason online application, score-optional review, CS/Engineering maths benchmarks, Virginia transfers, Scalia Law, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Virginia R1 campuses', value: 'Fairfax, Mason Square (Arlington), and SciTech (Manassas), est. 1957' },
      { label: 'Freshman portals', value: 'Common Application or George Mason University online application' },
      { label: 'Testing & STEM rule', value: 'Score-optional SAT/ACT; extra high-school maths rules for direct CS & Engineering' },
      { label: 'Tuition residency', value: 'Code of Virginia domicile rules govern in-state vs out-of-state rates' },
    ],
    sections: [
      {
        headingEn: 'Northern Virginia colleges across Fairfax, Arlington & SciTech',
        bodyEn:
          'Tracing its origins to 1957 and independent Virginia university status in 1972, George Mason University operates in Fairfax alongside Mason Square in Arlington and the Science and Technology Campus in Manassas. Major academic units include the College of Engineering and Computing, Costello College of Business, College of Science, College of Public Health, Carter School for Peace and Conflict Resolution, Schar School of Policy and Government, College of Humanities and Social Sciences, and Antonin Scalia Law School.\n\nWhile general university admission and major placement normally happen together, direct freshman entry into Computer Science and Engineering inside the College of Engineering and Computing requires four years of secondary mathematics beyond Algebra II plus either Grades of B or higher through Algebra II or SAT Math 550 / ACT Math 24 (admitted students still building that threshold begin in CEC Undeclared).',
        sourceUrls: [
          'https://www.gmu.edu/about',
          'https://www.gmu.edu/academics/colleges-and-schools',
          'https://www.gmu.edu/freshman/requirements/selective-majors',
        ],
      },
      {
        headingEn: 'Domestic Common App or Mason Exclusive, Virginia transfers & domicile',
        audience: 'domestic',
        bodyEn:
          'Freshman applicants submit through either the Common App or George Mason’s own online application and may elect score-optional review without SAT or ACT results (check Homeschool and scholarship exceptions on Mason’s score-optional page).\n\nOver a third of incoming undergraduates join Mason as transfers — including Northern Virginia Community College students utilising structured Virginia transfer and co-enrollment pathways such as ADVANCE. Eligibility for in-state Virginia tuition depends on establishing 12 months of statutory domicile under the Code of Virginia, reviewed through the Office of the University Registrar alongside FAFSA federal aid.',
        sourceUrls: [
          'https://www.gmu.edu/freshman/apply',
          'https://www.gmu.edu/freshman/requirements/score-optional',
          'https://www.gmu.edu/transfer',
          'https://registrar.gmu.edu/students/domicile/',
        ],
      },
      {
        headingEn: 'Graduate admissions directory and separate Scalia Law JD track',
        bodyEn:
          'Master’s, graduate-certificate, and doctoral applicants apply through George Mason’s central graduate portal according to college-specific deadlines and portfolio or test rules. Candidates for the three-year Juris Doctor apply separately to the Antonin Scalia Law School in Arlington via LSAC.',
        sourceUrls: [
          'https://www.gmu.edu/graduate/apply',
          'https://www.law.gmu.edu/admissions/jd/how_apply_jd/',
        ],
      },
      {
        headingEn: 'International Patriots: credential evaluation, English waivers & I-20',
        audience: 'international',
        bodyEn:
          'International freshman, transfer, and graduate applicants submit secondary or university transcripts with certified translations and satisfy Mason’s published English-proficiency policy via accepted exams or qualifying prior English-medium study waivers.\n\nNon-immigrant F-1 students are classified at out-of-state tuition rates under Virginia domicile statutes and submit financial sponsorship documents to receive Form I-20 after admission. Immigration and SEVIS regulations shift periodically — verify current student visa rules on official U.S. government websites before applying.',
        sourceUrls: [
          'https://www.gmu.edu/international',
          'https://www.gmu.edu/international/english-language-requirements',
          'https://registrar.gmu.edu/students/domicile/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What mathematics preparation is needed for direct freshman entry to Mason Computer Science or Engineering?',
        answerEn:
          'Direct placement into College of Engineering and Computing majors requires four years of high-school mathematics including a course beyond Algebra II, plus either B or higher grades across maths through Algebra II or at least 550 Math SAT / 24 Math ACT.',
        sourceUrls: ['https://www.gmu.edu/freshman/requirements/selective-majors'],
      },
      {
        questionEn: 'Can freshmen apply to George Mason without submitting SAT or ACT scores?',
        answerEn:
          'Yes. George Mason offers score-optional admission review for freshmen, though students targeting direct CS/Engineering entry without the B-grade maths alternative or certain cohorts should verify testing details on gmu.edu.',
        sourceUrls: [
          'https://www.gmu.edu/freshman/requirements/score-optional',
          'https://www.gmu.edu/freshman/requirements/selective-majors',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'lsat'],
    relatedCollegeSlugs: [
      'george-mason-university',
      'virginia-tech',
      'university-of-virginia',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-virginia-tech',
      'in-state-vs-out-of-state-admission-and-tuition',
      'fafsa-explained-how-to-apply',
    ],
    sources: [
      { label: 'George Mason University — About Mason', url: 'https://www.gmu.edu/about' },
      { label: 'George Mason University — Colleges and Schools', url: 'https://www.gmu.edu/academics/colleges-and-schools' },
      { label: 'George Mason University — Admissions & Aid Overview', url: 'https://www.gmu.edu/admissions-aid' },
      { label: 'George Mason University — Apply as a Freshman', url: 'https://www.gmu.edu/freshman/apply' },
      { label: 'George Mason University — Score-Optional Policy', url: 'https://www.gmu.edu/freshman/requirements/score-optional' },
      {
        label: 'George Mason University — Direct Entry CS & Engineering Requirements',
        url: 'https://www.gmu.edu/freshman/requirements/selective-majors',
      },
      { label: 'George Mason University — Transfer Admissions', url: 'https://www.gmu.edu/transfer' },
      { label: 'George Mason University — Graduate Application', url: 'https://www.gmu.edu/graduate/apply' },
      { label: 'George Mason University — International Admissions', url: 'https://www.gmu.edu/international' },
      {
        label: 'George Mason University — English Language Requirements',
        url: 'https://www.gmu.edu/international/english-language-requirements',
      },
      { label: 'Antonin Scalia Law School — How to Apply (JD)', url: 'https://www.law.gmu.edu/admissions/jd/how_apply_jd/' },
      { label: 'George Mason Registrar — Virginia Domicile', url: 'https://registrar.gmu.edu/students/domicile/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'George Mason University admission guide',
      'GMU score optional Computer Science',
      'GMU Northern Virginia transfer ADVANCE',
      'George Mason international English requirements',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-transfer-and-community-college'],
  },
  {
    slug: 'uc-santa-cruz-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UC Santa Cruz Admission Guide: PIQs, TAG & 10 Colleges',
    descriptionEn:
      'Guide to University of California, Santa Cruz (UCSC) admissions: Oct 1–Nov 30 UC Application, Personal Insight Questions, California TAG transfer pathway, 10 residential colleges, Baskin Engineering, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Academic & residential model', value: 'Five academic divisions + 10 themed residential colleges (est. 1965)' },
      { label: 'UC filing window', value: 'October 1–November 30 on the shared University of California application' },
      { label: 'Transfer TAG window', value: 'Sept 1–30 TAG filing for eligible California Community College juniors' },
      { label: 'Testing policy', value: 'Test-free — SAT/ACT excluded from admission; PIQs & 13 UC review factors used' },
    ],
    sections: [
      {
        headingEn: 'Baskin Engineering, coastal sciences & UCSC’s 10 residential colleges',
        bodyEn:
          'Opened in 1965 overlooking Monterey Bay, the University of California, Santa Cruz (UCSC) organises degree study across the Baskin School of Engineering (including Computer Science and Engineering), Physical and Biological Sciences, Social Sciences, Humanities, and Arts.\n\nEvery UCSC undergraduate affiliates with one of 10 residential colleges — Cowell, Stevenson, Crown, Merrill, Porter, Kresge, Oakes, Rachel Carson, College Nine, or John R. Lewis — regardless of declared major. College preference is ranked after admission rather than functioning as a separate admissions gate, though screening majors such as Computer Science require specific selection on the UC application.',
        sourceUrls: [
          'https://www.ucsc.edu/academics/',
          'https://colleges.ucsc.edu/',
          'https://admissions.ucsc.edu/first-year-student',
        ],
      },
      {
        headingEn: 'Domestic UC Application, 13 review criteria, PIQs & California TAG',
        audience: 'domestic',
        bodyEn:
          'Freshman applicants select Santa Cruz on the systemwide UC Application (submitted October 1–November 30), completing at least 15 A–G college-preparatory courses (11 finished before senior year) and four Personal Insight Questions evaluated under UCSC’s 13 faculty-approved holistic review criteria without SAT or ACT scores.\n\nJunior-level transfers from California Community Colleges receive priority review and can file a UCSC TAG application in September (followed by the November UC Application) for participating majors once required transferable units and major-prep GPAs are met.',
        sourceUrls: [
          'https://admissions.ucsc.edu/first-year-student',
          'https://admissions.ucsc.edu/posts/dates-deadlines',
          'https://admissions.ucsc.edu/transfer-students',
          'https://admissions.ucsc.edu/transfer-admission-guarantee-tag',
        ],
      },
      {
        headingEn: 'Graduate Division master’s and doctoral applications',
        bodyEn:
          'Postgraduate candidates apply directly through the UCSC Division of Graduate Studies portal to individual master’s, MFA, and Ph.D. programmes across Baskin Engineering, marine and physical sciences, humanities, arts, and social sciences, checking each department’s GRE rule and autumn deadline.',
        sourceUrls: [
          'https://www.ucsc.edu/academics/',
          'https://graduateadmissions.ucsc.edu/help-for-applicants/international-applicant-information/',
        ],
      },
      {
        headingEn: 'International Banana Slugs: external exam reporting, English & I-20',
        audience: 'international',
        bodyEn:
          'Applicants educated outside the United States enter secondary coursework and external national examination grades exactly as printed on home-country records without converting them to a 4.0 scale, and satisfy UCSC’s English-proficiency rule via TOEFL iBT, IELTS, Duolingo English Test, or qualifying English-taught schooling.\n\nInternational undergraduates pay UC Nonresident Supplemental Tuition in addition to systemwide charges and request Form I-20 after submitting financial documentation. Federal visa policies change regularly — verify current F-1 student visa rules on official U.S. government sites before applying.',
        sourceUrls: [
          'https://admissions.ucsc.edu/international-first-year-students-admissions-requirements',
          'https://admissions.ucsc.edu/posts/english-proficiency-requirement',
          'https://graduateadmissions.ucsc.edu/help-for-applicants/international-applicant-information/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does choosing a UCSC residential college affect my chances of admission to a major?',
        answerEn:
          'No. All 10 UCSC residential colleges welcome undergraduates from every academic division and major; admitted students submit housing and college affiliation preferences after receiving an offer.',
        sourceUrls: ['https://colleges.ucsc.edu/', 'https://admissions.ucsc.edu/first-year-student'],
      },
      {
        questionEn: 'Who can use the TAG transfer pathway to UC Santa Cruz?',
        answerEn:
          'Junior-level students transferring directly from a California Community College who satisfy UCSC’s transferable unit, GPA, and major-preparation coursework rules may submit a UCSC TAG filing in September for participating majors.',
        sourceUrls: ['https://admissions.ucsc.edu/transfer-admission-guarantee-tag'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['uc-santa-cruz', 'uc-davis', 'uc-santa-barbara', 'san-jose-state-university'],
    relatedGuideSlugs: [
      'uc-transfer-admission-guarantee-tag-explained',
      'how-to-get-into-uc-davis',
      'in-state-vs-out-of-state-admission-and-tuition',
    ],
    sources: [
      { label: 'UC Santa Cruz — Academic Divisions & Majors', url: 'https://www.ucsc.edu/academics/' },
      { label: 'UC Santa Cruz — The 10 Residential Colleges', url: 'https://colleges.ucsc.edu/' },
      { label: 'UCSC Admissions — Applying as an Incoming Freshman', url: 'https://admissions.ucsc.edu/first-year-student' },
      { label: 'UCSC Admissions — Important Dates and Deadlines', url: 'https://admissions.ucsc.edu/posts/dates-deadlines' },
      { label: 'UCSC Admissions — Transfer Admission', url: 'https://admissions.ucsc.edu/transfer-students' },
      { label: 'UCSC Admissions — TAG Transfer Pathway', url: 'https://admissions.ucsc.edu/transfer-admission-guarantee-tag' },
      {
        label: 'UCSC Admissions — International Freshman Requirements',
        url: 'https://admissions.ucsc.edu/international-first-year-students-admissions-requirements',
      },
      {
        label: 'UCSC Admissions — Undergraduate English Proficiency',
        url: 'https://admissions.ucsc.edu/posts/english-proficiency-requirement',
      },
      {
        label: 'UCSC Graduate Division — International Applicant Information',
        url: 'https://graduateadmissions.ucsc.edu/help-for-applicants/international-applicant-information/',
      },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'UC Santa Cruz admission guide',
      'UCSC 10 residential colleges',
      'UCSC Baskin Engineering Computer Science',
      'UCSC TAG transfer requirements',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa'],
  },

  // ────────────────────────────────── CANADA (6) ───────────────────────────────
  {
    slug: 'trent-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Trent University Admission Guide: OUAC & Five Colleges',
    descriptionEn:
      'Admissions guide to Trent University in Peterborough and Oshawa (Durham GTA): Symons riverside colleges, Forensic Science & Environment, MyTrent OUAC steps, ESL/English rules, and study visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Two Ontario locations', value: 'Symons/Traill in Peterborough & Thornton Road in Oshawa (Durham GTA)' },
      { label: 'Residential communities', value: 'Champlain, Lady Eaton, Catharine Parr Traill, Otonabee & Gzowski (1964)' },
      { label: 'Central portal', value: 'OUAC submission paired with MyTrent checklist tracking' },
      { label: 'Postgraduate test rule', value: 'Trent SGS accepts IELTS, TOEFL, CAEL, PTE or Cambridge (never Duolingo)' },
    ],
    sections: [
      {
        headingEn: 'Otonabee River collegiate architecture & Oshawa’s Durham GTA site',
        bodyEn:
          'Chartered in 1964 along the Otonabee River in Peterborough, Trent University pairs Ron Thom riverside architecture on Symons Campus and downtown Catharine Parr Traill College with an urban commuter-and-residence campus on Thornton Road North in Oshawa (Trent Durham GTA). Every Peterborough learner affiliates with Champlain, Lady Eaton, Traill, Otonabee, or Peter Gzowski College.\n\nDistinctive academic units span the Trent School of the Environment (Water Quality Centre, Conservation Biology), Chanie Wenjack School for Indigenous Studies, Forensic Science (with dedicated crime-scene facilities), Trent/Fleming Nursing, Computing and Information Systems, Business, Child & Youth Studies, and the Teacher Education Stream.',
        sourceUrls: [
          'https://www.trentu.ca/about/',
          'https://www.trentu.ca/colleges/',
          'https://www.trentu.ca/durham/',
        ],
      },
      {
        headingEn: 'High-school & transfer filing on OUAC, MyTrent tasks & OSAP',
        audience: 'domestic',
        bodyEn:
          'Secondary-school seniors and post-secondary transfers select distinct Peterborough or Durham GTA programme codes on the Ontario Universities’ Application Centre (OUAC), then sign in to MyTrent to submit transcripts or nursing Casper assessments. Entrance scholarships trigger automatically from secondary grade averages, while Ontario residents coordinate OSAP aid.',
        sourceUrls: [
          'https://www.trentu.ca/futurestudents/',
          'https://www.trentu.ca/futurestudents/apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Research & course-based Master’s or PhDs at Traill College',
        bodyEn:
          'Anchored historically at Catharine Parr Traill College, Trent’s School of Graduate Studies reviews OUAC submissions for Master’s and doctoral tracks in Environmental & Life Sciences, Materials Science, Applied Modelling & Quantitative Methods, Big Data Analytics, Forensic Science, Bioenvironmental Monitoring, and Public Texts.',
        sourceUrls: [
          'https://www.trentu.ca/graduatestudies/admissions/how-apply/international-applicants',
        ],
      },
      {
        headingEn: 'Undergraduate vs graduate English exams, Trent ESL & federal visas',
        audience: 'international',
        bodyEn:
          'Foreign secondary-school entrants satisfy language rules with IELTS, TOEFL iBT, CAEL, PTE, Cambridge, Duolingo, or conditional Trent-ESL Foundations for University; however, graduate candidates must supply IELTS, TOEFL, CAEL, PTE, or Cambridge because Trent’s School of Graduate Studies excludes Duolingo.\n\nAdmitted visa students arrange provincial attestation paperwork and submit federal study-authorisation and post-graduation work inquiries through IRCC. Federal border policies shift — verify latest rules on official canada.ca pages prior to applying.',
        sourceUrls: [
          'https://www.trentu.ca/futurestudents/admissions/admission-requirements/international-students/english-proficiency',
          'https://www.trentu.ca/graduatestudies/admissions/how-apply/international-applicants',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can graduate candidates submit Duolingo scores to Trent University?',
        answerEn:
          'No. Duolingo is restricted to undergraduate entry at Trent; School of Graduate Studies applicants submit IELTS, TOEFL, CAEL, PTE, or Cambridge results unless exempt through qualifying English-medium study.',
        sourceUrls: [
          'https://www.trentu.ca/futurestudents/admissions/admission-requirements/international-students/english-proficiency',
          'https://www.trentu.ca/graduatestudies/admissions/how-apply/international-applicants',
        ],
      },
      {
        questionEn: 'Do Peterborough and Durham GTA share the same OUAC codes?',
        answerEn:
          'No. Peterborough Symons Campus and Oshawa’s Trent Durham GTA list separate OUAC codes so candidates may apply to one or both.',
        sourceUrls: ['https://www.trentu.ca/futurestudents/apply', 'https://www.trentu.ca/durham/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['trent-university', 'ontario-tech-university', 'carleton-university', 'university-of-guelph'],
    relatedGuideSlugs: [
      'how-to-fill-the-ouac-application-step-by-step',
      'comparing-major-ontario-universities',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'About Trent University (Founded 1964)', url: 'https://www.trentu.ca/about/' },
      { label: 'The Five Colleges of Trent University', url: 'https://www.trentu.ca/colleges/' },
      { label: 'Trent University Durham Greater Toronto Area', url: 'https://www.trentu.ca/durham/' },
      { label: 'Future Students Hub — Trent University', url: 'https://www.trentu.ca/futurestudents/' },
      { label: 'Apply to Trent University (OUAC)', url: 'https://www.trentu.ca/futurestudents/apply' },
      {
        label: 'Undergraduate English Proficiency — Trent University',
        url: 'https://www.trentu.ca/futurestudents/admissions/admission-requirements/international-students/english-proficiency',
      },
      {
        label: 'Graduate International Admissions & English Tests — Trent SGS',
        url: 'https://www.trentu.ca/graduatestudies/admissions/how-apply/international-applicants',
      },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Trent University admission guide',
      'Trent Peterborough Durham GTA OUAC',
      'Trent Forensic Science Environment',
      'Trent graduate Duolingo policy',
    ],
    tags: ['canada-admissions', 'canada-universities', 'ontario-universities-and-ouac-in-depth'],
  },
  {
    slug: 'northern-alberta-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'NAIT Edmonton Admission Guide: ApplyAlberta & Trades',
    descriptionEn:
      'Admissions guide to Northern Alberta Institute of Technology (NAIT) in Edmonton: Kingsway, Patricia & Souch campuses, JR Shaw Business, DMIT, Red Seal apprenticeships, ApplyAlberta, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Edmonton sites', value: 'Kingsway Main, Patricia, Souch & Spruce Grove campuses (est. 1962)' },
      { label: 'Signature schools', value: 'JR Shaw Business, Media & IT (DMIT), Manufacturing, Energy, Construction, Health' },
      { label: 'Portal workflow', value: 'ApplyAlberta submission linked to MyNAIT & Brightspace checklists' },
      { label: 'Apprenticeship rule', value: 'Employer indenture & Alberta Apprenticeship registration required for trade blocks' },
    ],
    sections: [
      {
        headingEn: 'Kingsway Main, Patricia & Souch campuses and Red Seal trades',
        bodyEn:
          'Opened in 1962 in central Edmonton (connected via Metro Line LRT to Kingsway Main Campus alongside industrial labs at Patricia Campus, Souch Campus, and Spruce Grove), the Northern Alberta Institute of Technology (NAIT) houses the Productivity and Innovation Centre and Feltham Centre. Teaching spans the JR Shaw School of Business, School of Media and Information Technology (Digital Media and IT, Radio and Television, Game Programming), School of Manufacturing and Automation, School of Energy and Natural Resources (Forest Technology, Geomatics, Chemical Technology), School of Construction and Building Sciences, Hokanson Culinary Arts, and School of Health and Life Sciences (Respiratory Therapy, Diagnostic Imaging, Biomedical Engineering Technology, Dental Assisting).\n\nNAIT awards BBA and Bachelor of Technology credentials, applied degrees, technology diplomas, and Red Seal apprenticeship classroom periods.',
        sourceUrls: [
          'https://www.nait.ca/nait/about/our-vision/history',
          'https://www.nait.ca/nait/schools-programs',
          'https://www.nait.ca/nait/schools-programs/office-of-apprenticeship',
        ],
      },
      {
        headingEn: 'ApplyAlberta transcripts, MyNAIT status & clinical interview screening',
        audience: 'domestic',
        bodyEn:
          'Domestic learners file through ApplyAlberta, authorising automated Alberta Education transcript pulls, and track to-do items in MyNAIT. Technology and JR Shaw Business programmes admit chronologically as prerequisites clear, whereas Diagnostic Imaging, Respiratory Therapy, and allied-health cohorts score structured video interviews alongside biology, chemistry, and physics marks. Residents fund studies via Alberta Student Aid.',
        sourceUrls: [
          'https://www.nait.ca/nait/admissions',
          'https://www.nait.ca/nait/admissions/applying-to-nait/how-to-apply',
          ALBERTA_STUDENT_AID,
        ],
      },
      {
        headingEn: 'Seven accepted English exams (including MET) & federal visa rules',
        audience: 'international',
        bodyEn:
          'Overseas candidates choose open Edmonton degree or diploma intakes (registered Alberta apprenticeship periods require a Canadian employer contract rather than a study visa) and document English proficiency through IELTS, TOEFL iBT, Duolingo, CAEL, PTE, Cambridge, or the Michigan English Test (MET).\n\nConfirm Edmonton tuition deposits, Alberta attestation letters, and federal post-study work occupational categories directly on official Government of Canada immigration pages prior to enrolling.',
        sourceUrls: [
          'https://www.nait.ca/nait/international',
          'https://www.nait.ca/nait/admissions/applying-to-nait/entrance-requirements/english-language-proficiency',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NAIT accept the Michigan English Test (MET) for language proficiency?',
        answerEn:
          'Yes. NAIT’s English Language Proficiency chart accepts MET alongside IELTS, TOEFL iBT, Duolingo, CAEL, PTE, and Cambridge exams.',
        sourceUrls: [
          'https://www.nait.ca/nait/admissions/applying-to-nait/entrance-requirements/english-language-proficiency',
        ],
      },
      {
        questionEn: 'Why are NAIT apprenticeship blocks closed to overseas study-permit applicants?',
        answerEn:
          'Alberta apprenticeship technical training is reserved for indentured apprentices employed under a provincial trade contract with valid Canadian work authorisation.',
        sourceUrls: [
          'https://www.nait.ca/nait/schools-programs/office-of-apprenticeship',
          'https://www.nait.ca/nait/international',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: [
      'northern-alberta-institute-of-technology',
      'southern-alberta-institute-of-technology',
      'university-of-alberta',
      'macewan-university',
    ],
    relatedGuideSlugs: [
      'applyalberta-application-guide',
      'sait-calgary-admission-guide',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'NAIT History (Founded 1962)', url: 'https://www.nait.ca/nait/about/our-vision/history' },
      { label: 'Schools & Programs — NAIT', url: 'https://www.nait.ca/nait/schools-programs' },
      {
        label: 'Office of Apprenticeship — NAIT',
        url: 'https://www.nait.ca/nait/schools-programs/office-of-apprenticeship',
      },
      { label: 'Admissions Hub — NAIT', url: 'https://www.nait.ca/nait/admissions' },
      { label: 'How to Apply — NAIT', url: 'https://www.nait.ca/nait/admissions/applying-to-nait/how-to-apply' },
      { label: 'International Students — NAIT', url: 'https://www.nait.ca/nait/international' },
      {
        label: 'English Language Proficiency Requirements — NAIT',
        url: 'https://www.nait.ca/nait/admissions/applying-to-nait/entrance-requirements/english-language-proficiency',
      },
      { label: 'Alberta Student Aid — Official Portal', url: ALBERTA_STUDENT_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'NAIT Edmonton admission guide',
      'NAIT Kingsway Patricia Souch',
      'NAIT JR Shaw DMIT apprenticeship',
      'NAIT MET English proficiency',
    ],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'sheridan-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Sheridan College Admission Guide: OCAS & Portfolios',
    descriptionEn:
      'Guide to Sheridan College in Oakville, Brampton & Mississauga: Trafalgar Animation/Illustration/Game Design portfolios, Pilon Business at Hazel McCallion, Davis engineering/health, OCAS, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Halton & Peel sites', value: 'Trafalgar (Oakville), Davis (Brampton) & Hazel McCallion (Mississauga)' },
      { label: 'Studio & business schools', value: 'Animation, Arts & Design (FAAD) and Pilon School of Business (1967)' },
      { label: 'OCAS priority date', value: 'February 1 submission on ontariocolleges.ca for autumn studio & health seats' },
      { label: 'Creative evaluation', value: 'Life drawing, storyboarding, character layout or music-theatre auditions' },
    ],
    sections: [
      {
        headingEn: 'Trafalgar studio arts, Mississauga Pilon Business & Brampton Davis labs',
        bodyEn:
          'Opened in 1967 across Halton and Peel regions west of Toronto, Sheridan College anchors creative media at its lakeside Trafalgar Road Campus in Oakville — home to the Faculty of Animation, Arts and Design (FAAD) covering Animation, Illustration, Game Design, Interaction Design, Craft & Design, Music Theatre Performance, and Film & Television alongside Screen Industries Research and Training (SIRT).\n\nIn downtown Mississauga near Square One, the LEED-gold Hazel McCallion Campus (HMC) houses the Pilon School of Business and architectural studios, while Davis Campus on McLaughlin Road in Brampton hosts Magna Skilled Trades, chemical/mechanical/electrical engineering labs, Kinesiology, Practical Nursing, and Early Childhood Leadership.',
        sourceUrls: [
          'https://www.sheridancollege.ca/about',
          'https://www.sheridancollege.ca/about/faculties',
          'https://www.sheridancollege.ca/about/campus-locations',
        ],
      },
      {
        headingEn: 'OCAS Feb 1 deadline, FAAD drawing scorecards & Art Fundamentals bridge',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants file via ontariocolleges.ca (OCAS) by February 1 for competitive autumn studios, then log in to myStudentCentre to retrieve custom portfolio prompts. FAAD bachelor’s selectors grade observational figure drawing, perspective room layouts, character rotation sheets, and original storyboards (or vocal/dance callbacks for Music Theatre); students building a studio dossier often start in Sheridan’s one-year Art Fundamentals certificate. Ontario learners coordinate OSAP support.',
        sourceUrls: [
          'https://www.sheridancollege.ca/admissions',
          'https://www.sheridancollege.ca/admissions/how-to-apply',
          ONTARIO_COLLEGES_APPLY,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Overseas portal, ESL pathways & Canadian immigration checks',
        audience: 'international',
        bodyEn:
          'Foreign nationals submit directly to Sheridan rather than OCAS, supplying secondary or university transcripts and English scores (IELTS, TOEFL iBT, Duolingo, CAEL, PTE, or Cambridge, or Sheridan ESL conditional entry) calibrated to bachelor’s, diploma, or post-graduate levels.\n\nReview Ontario attestation allocation and federal post-graduation work eligibility rules per credential directly on official canada.ca immigration pages before remitting deposits.',
        sourceUrls: [
          'https://www.sheridancollege.ca/admissions/how-to-apply',
          'https://www.sheridancollege.ca/admissions/how-to-apply/admission-requirements/english-language',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Sheridan’s Pilon School of Business located?',
        answerEn:
          'Pilon School of Business operates at the Hazel McCallion Campus (HMC) on Duke of York Boulevard in Mississauga, whereas FAAD sits at Trafalgar Road in Oakville and engineering/health labs sit at Davis Campus in Brampton.',
        sourceUrls: ['https://www.sheridancollege.ca/about/campus-locations'],
      },
      {
        questionEn: 'How are Sheridan Animation and Illustration applicants evaluated?',
        answerEn:
          'After meeting Grade 12 English and academic course minimums on OCAS, candidates submit a digital portfolio graded on observational drawing, perspective, storytelling, and layout.',
        sourceUrls: ['https://www.sheridancollege.ca/admissions/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['sheridan-college', 'ocad-university', 'seneca-polytechnic', 'conestoga-college'],
    relatedGuideSlugs: [
      'seneca-polytechnic-admission-guide',
      'canadian-college-credentials-explained',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'About Sheridan College (Founded 1967)', url: 'https://www.sheridancollege.ca/about' },
      { label: 'Academic Faculties — Sheridan College', url: 'https://www.sheridancollege.ca/about/faculties' },
      {
        label: 'Oakville, Brampton & Mississauga Campuses — Sheridan College',
        url: 'https://www.sheridancollege.ca/about/campus-locations',
      },
      { label: 'Admissions Overview — Sheridan College', url: 'https://www.sheridancollege.ca/admissions' },
      { label: 'How to Apply — Sheridan College', url: 'https://www.sheridancollege.ca/admissions/how-to-apply' },
      {
        label: 'English Language Proficiency — Sheridan College',
        url: 'https://www.sheridancollege.ca/admissions/how-to-apply/admission-requirements/english-language',
      },
      { label: 'How to Apply — Ontario Colleges (OCAS)', url: ONTARIO_COLLEGES_APPLY },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Sheridan College admission guide',
      'Sheridan Trafalgar Animation portfolio',
      'Sheridan Hazel McCallion Pilon Business',
      'Sheridan Davis Campus Brampton',
    ],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'design-arts-media'],
  },
  {
    slug: 'conestoga-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Conestoga College Admission Guide: Degrees, Co-op & OCAS',
    descriptionEn:
      'Admissions guide to Conestoga College across Kitchener, Waterloo, Cambridge & Guelph: CEAB-accredited BEng degrees, Cowan Health Sciences, Woodworking & Trades, co-op streams, OCAS, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Grand River corridor', value: 'Kitchener Doon/Downtown, Waterloo, Cambridge, Guelph, Brantford & Milton' },
      { label: 'Engineering milestone', value: 'CEAB-accredited BEng in Mechanical, Electronic, Building & Power Systems' },
      { label: 'Registrar tools', value: 'OCAS filing + PLAR prior-learning assessment & Tuition Estimator' },
      { label: 'Experiential co-op', value: 'Alternating paid work terms across Waterloo-region tech & manufacturing' },
    ],
    sections: [
      {
        headingEn: 'Kitchener Doon, Cambridge Fountain Street engineering & Guelph trades',
        bodyEn:
          'Founded in 1967 in Waterloo Region, Conestoga College spans Kitchener (Doon and Downtown), Waterloo University Avenue, Cambridge Fountain Street (engineering, robotics, and food processing), Guelph Speedvale, Brantford, Milton, and Stratford. Academic schools cover Applied Computer Science & IT, Engineering & Technology, Cowan Health Sciences, Business, Creative Industries, Hospitality & Culinary Arts, and the Woodworking Centre of Ontario.\n\nUnusually among Ontario colleges, Conestoga delivers Canadian Engineering Accreditation Board (CEAB) accredited Bachelor of Engineering degrees (Mechanical Systems, Electronic Systems, Building Systems, Power Systems, and Sustainable Design) alongside computing, interior design, public health, and nursing degrees.',
        sourceUrls: [
          'https://www.conestogac.on.ca/policies/grading-appendix-b-historic-grading-standards',
          'https://www.conestogac.on.ca/about/corporate-information/academic-schools',
        ],
      },
      {
        headingEn: 'OCAS co-op selection, PLAR credit transfer & Registrar milestones',
        audience: 'domestic',
        bodyEn:
          'Canadian residents apply on ontariocolleges.ca (OCAS) ahead of February 1 for high-demand BEng, Paramedic, Respiratory Therapy, and paid co-op streams. Returning learners can petition Conestoga’s Office of the Registrar for Prior Learning Assessment and Recognition (PLAR) or external credit transfer and budget via the Tuition & Fees Estimator alongside OSAP.',
        sourceUrls: [
          'https://www.conestogac.on.ca/admissions',
          'https://www.conestogac.on.ca/admissions/applying-to-conestoga',
          ONTARIO_COLLEGES_APPLY,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'International admissions portal, co-op work authorisation & federal rules',
        audience: 'international',
        bodyEn:
          'Non-Canadian applicants submit through Conestoga International with secondary or undergraduate transcripts and IELTS, TOEFL iBT, Duolingo, CAEL, or PTE scores matching the chosen credential tier.\n\nMandatory co-op curricula require an IRCC co-op work authorisation alongside a PAL-supported study permit, and non-degree credentials must be checked against federal post-study work occupation lists. Immigration policies change — verify current rules on canada.ca prior to applying.',
        sourceUrls: [
          'https://www.conestogac.on.ca/international',
          'https://www.conestogac.on.ca/international/apply-to-conestoga/admission-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which engineering degrees at Conestoga hold CEAB accreditation?',
        answerEn:
          'Conestoga’s School of Engineering & Technology runs accredited Bachelor of Engineering curricula in Mechanical Systems, Electronic Systems, Building Systems, and Power Systems Engineering at Cambridge Fountain Street.',
        sourceUrls: ['https://www.conestogac.on.ca/about/corporate-information/academic-schools'],
      },
      {
        questionEn: 'What is PLAR at Conestoga’s Office of the Registrar?',
        answerEn:
          'Prior Learning Assessment and Recognition (PLAR) lets applicants with documented workplace or post-secondary mastery earn course exemptions toward a Conestoga credential.',
        sourceUrls: ['https://www.conestogac.on.ca/admissions/applying-to-conestoga'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: [
      'conestoga-college',
      'university-of-waterloo',
      'wilfrid-laurier-university',
      'university-of-guelph',
    ],
    relatedGuideSlugs: [
      'canadian-college-credentials-explained',
      'applied-fields-at-canadian-colleges',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      {
        label: 'Conestoga Institutional Record (1967)',
        url: 'https://www.conestogac.on.ca/policies/grading-appendix-b-historic-grading-standards',
      },
      {
        label: 'Academic Schools Directory — Conestoga College',
        url: 'https://www.conestogac.on.ca/about/corporate-information/academic-schools',
      },
      { label: 'Admissions Hub — Conestoga College', url: 'https://www.conestogac.on.ca/admissions' },
      {
        label: 'Applying to Conestoga — Office of the Registrar',
        url: 'https://www.conestogac.on.ca/admissions/applying-to-conestoga',
      },
      { label: 'Conestoga International Overview', url: 'https://www.conestogac.on.ca/international' },
      {
        label: 'International Admission & English Requirements — Conestoga',
        url: 'https://www.conestogac.on.ca/international/apply-to-conestoga/admission-requirements',
      },
      { label: 'How to Apply — Ontario Colleges (OCAS)', url: ONTARIO_COLLEGES_APPLY },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Conestoga College admission guide',
      'Conestoga CEAB Bachelor of Engineering',
      'Conestoga Doon Cambridge Fountain Street',
      'Conestoga PLAR co-op OCAS',
    ],
    tags: [
      'canada-admissions',
      'canadian-college-diploma-programs-in-depth',
      'co-op-and-experiential-learning-canada-in-depth',
    ],
  },
  {
    slug: 'thompson-rivers-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Thompson Rivers Admission Guide: Kamloops & Open Learning',
    descriptionEn:
      'Guide to Thompson Rivers University (TRU) in Kamloops, BC: EducationPlannerBC campus entry, TRU Open Learning distance degrees, Law JD, StudentAid BC, TRU World English rules, and IRCC study permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'BC statutory mandate', value: 'Kamloops & Williams Lake campuses + TRU Open Learning (est. 1970)' },
      { label: 'Domestic BC portal', value: 'EducationPlannerBC for on-campus degrees, diplomas & trades' },
      { label: 'Professional & PG degrees', value: 'Faculty of Law JD, Gaglardi MBA, MSc Data/Environmental Science & MEd' },
      { label: 'Master’s English rule', value: 'IELTS, TOEFL or PTE accepted (Duolingo not accepted for TRU Master’s)' },
    ],
    sections: [
      {
        headingEn: 'Kamloops campus faculties, Faculty of Law & TRU Open Learning',
        bodyEn:
          'Founded in 1970 in Kamloops in British Columbia’s Thompson-Okanagan interior (with a regional campus in Williams Lake), Thompson Rivers University (TRU) holds a provincial mandate combining research and professional faculties — Science, Bob Gaglardi School of Business and Economics, Faculty of Law, Nursing, Arts, Education and Social Work, Adventure, Culinary Arts and Tourism, and Trades and Technology — with TRU Open Learning.\n\nTRU Open Learning enables learners across Canada and abroad to complete self-paced or paced online courses, certificates, diplomas, and full bachelor’s degrees or transfer credits into campus programmes.',
        sourceUrls: [
          'https://www.tru.ca/about.html',
          'https://www.tru.ca/programs/schools.html',
          'https://www.tru.ca/distance.html',
        ],
      },
      {
        headingEn: 'Canadian applicants on EducationPlannerBC, Law JD & StudentAid BC',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates applying to on-campus undergraduate degrees, diplomas, or trades in Kamloops submit through EducationPlannerBC, noting the difference between fixed-deadline limited-enrolment cohorts (such as Nursing, Respiratory Therapy, Animal Health Technology, and Education) and rolling-intake Arts, Science, or Business tracks. Juris Doctor candidates apply directly to TRU Law with LSAT scores and transcripts.\n\nBritish Columbia residents apply for integrated provincial and federal funding through StudentAid BC.',
        sourceUrls: [
          'https://www.tru.ca/future.html',
          'https://www.tru.ca/future/admissions.html',
          STUDENTAID_BC,
        ],
      },
      {
        headingEn: 'Master’s degrees & TRU World international English and IRCC rules',
        audience: 'international',
        bodyEn:
          'International students apply through TRU World for Kamloops undergraduate, post-baccalaureate diploma, and master’s intakes. Undergraduate direct entry accepts IELTS Academic, TOEFL iBT, PTE Academic, CAEL, Duolingo English Test, MET, or Cambridge C1/C2, whereas TRU Master’s programmes require IELTS, TOEFL, or PTE (plus CAEL on specified tracks) and do not accept Duolingo.\n\nNote that pure distance study via Open Learning from outside Canada does not warrant a Canadian Study Permit, and international students planning Post-Graduation Work Permit (PGWP) eligibility must follow IRCC in-person Kamloops study and British Columbia PAL rules. Verify current rules on canada.ca before acting.',
        sourceUrls: [
          'https://www.tru.ca/truworld/new-students/before-you-leave-home/english-requirements.html',
          'https://www.tru.ca/future/admissions/graduate-admission/admission-requirements.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Thompson Rivers University accept Duolingo for Master’s admission?',
        answerEn:
          'No. TRU accepts Duolingo English Test scores for undergraduate direct entry, while Master’s applicants must submit IELTS Academic, TOEFL iBT, PTE Academic, or (for designated programmes) CAEL.',
        sourceUrls: [
          'https://www.tru.ca/truworld/new-students/before-you-leave-home/english-requirements.html',
        ],
      },
      {
        questionEn: 'How does TRU Open Learning differ from Kamloops on-campus admission?',
        answerEn:
          'Kamloops campus programmes follow semester intakes via EducationPlannerBC (or TRU World) and qualify eligible in-person international students for study permits, whereas TRU Open Learning offers flexible online courses and degrees year-round.',
        sourceUrls: ['https://www.tru.ca/distance.html', 'https://www.tru.ca/future/admissions.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'lsat'],
    relatedCollegeSlugs: [
      'thompson-rivers-university',
      'university-of-northern-british-columbia',
      'simon-fraser-university',
      'university-of-victoria',
    ],
    relatedGuideSlugs: [
      'educationplannerbc-application-guide',
      'bcit-admission-guide',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'About Thompson Rivers University (1970)', url: 'https://www.tru.ca/about.html' },
      { label: 'Faculties, Schools & Departments — TRU', url: 'https://www.tru.ca/programs/schools.html' },
      { label: 'Future Students Portal — TRU', url: 'https://www.tru.ca/future.html' },
      { label: 'Campus Admissions & EducationPlannerBC — TRU', url: 'https://www.tru.ca/future/admissions.html' },
      { label: 'TRU Open Learning — Online & Distance Degrees', url: 'https://www.tru.ca/distance.html' },
      {
        label: 'TRU World — Undergraduate & Master’s English Requirements',
        url: 'https://www.tru.ca/truworld/new-students/before-you-leave-home/english-requirements.html',
      },
      {
        label: 'Graduate Admission Requirements — TRU',
        url: 'https://www.tru.ca/future/admissions/graduate-admission/admission-requirements.html',
      },
      { label: 'StudentAid BC — Provincial Student Assistance', url: STUDENTAID_BC },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Thompson Rivers University admission guide',
      'TRU Kamloops EducationPlannerBC',
      'TRU Open Learning vs campus',
      'TRU World Master English requirements',
    ],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'lakehead-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Lakehead University Admission Guide: OUAC, Eng & Law',
    descriptionEn:
      'Guide to Lakehead University in Thunder Bay & Orillia: summer Engineering diploma-to-BEng transition, Bora Laskin Integrated Practice Law JD, Forestry & Paleo-DNA sciences, OUAC, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Lake Superior & Simcoe', value: 'Thunder Bay (Lake Tamblyn) & Orillia + Lakehead-Georgian in Barrie (1965)' },
      { label: 'Diploma-to-BEng bridge', value: 'Summer make-up session placing technology graduates into Year 3 Engineering' },
      { label: 'Bora Laskin Law IPC', value: 'Three-year JD embedding Law Society skills placements without separate articling' },
      { label: 'Portals', value: 'OUAC / OLSAS (undergraduate & JD) and myInfo / Romeo graduate portals' },
    ],
    sections: [
      {
        headingEn: 'Thunder Bay Lake Tamblyn, Orillia Simcoe & Engineering summer bridge',
        bodyEn:
          'Chartered in 1965 around Lake Tamblyn and the McIntyre River in Thunder Bay with a second campus in Orillia (plus STEM/computing delivery with Georgian College in Barrie), Lakehead University spans Engineering, Natural Resources Management (Forestry), Science and Environmental Studies (Geoarchaeology, Paleo-DNA, Water Resource Science, Computer Science), Outdoor Recreation/Parks & Tourism, Health and Behavioural Sciences, Business, Education, and the Bora Laskin Faculty of Law.\n\nLakehead’s signature college-transfer engineering model invites holders of Canadian three-year or two-year engineering technology diplomas to complete July–August transition courses and enter third-year CEAB-accredited Chemical, Civil, Electrical, Mechanical, or Software BEng classes (with an optional concurrent MBA).',
        sourceUrls: [
          'https://www.lakeheadu.ca/55',
          'https://www.lakeheadu.ca/programs/faculties',
          'https://www.lakeheadu.ca/about/orillia-campus',
          'https://www.lakeheadu.ca/programs/departments/law',
        ],
      },
      {
        headingEn: 'OUAC & myInfo tasks, OLSAS Bora Laskin JD & northern awards',
        audience: 'domestic',
        bodyEn:
          'Secondary-school seniors and college-bridge candidates apply via OUAC and monitor transcript or nursing consent tasks in Lakehead’s myInfo portal (Academic Support Access Program pathways also assist non-traditional entrants). Law applicants file via OLSAS to Bora Laskin Law, whose Integrated Practice Curriculum satisfies Law Society of Ontario experiential licensing inside the three-year curriculum alongside Indigenous and natural-resources law mandates. Ontario learners access OSAP.',
        sourceUrls: [
          'https://www.lakeheadu.ca/admissions',
          'https://www.lakeheadu.ca/studentcentral/applying',
          'https://www.lakeheadu.ca/programs/departments/law',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Graduate research, Academic English Program & northern visa checks',
        audience: 'international',
        bodyEn:
          'Postgraduate thesis and course-based applicants apply directly to Lakehead Graduate Studies, whereas overseas undergraduates use OUAC or Lakehead International. Both levels accept IELTS, TOEFL iBT, Duolingo, CAEL, PTE, Cambridge, MET, or Lakehead’s Academic English Program (AEP).\n\nConfirm Ontario attestation documents, IRCC study-authorisation timelines, and post-graduation work rules directly on canada.ca prior to travel.',
        sourceUrls: [
          'https://www.lakeheadu.ca/programs/graduate',
          'https://www.lakeheadu.ca/international',
          'https://www.lakeheadu.ca/studentcentral/applying/english-language-proficiency-requirements',
          'https://www.lakeheadu.ca/programs/graduate/Graduate-english-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do engineering technologists enter Year 3 of a Lakehead BEng?',
        answerEn:
          'Graduates of recognised Canadian engineering technology diplomas complete Lakehead’s summer engineering transition session in Thunder Bay (or Barrie electrical stream) before joining third-year accredited BEng cohorts.',
        sourceUrls: ['https://www.lakeheadu.ca/programs/faculties', 'https://www.lakeheadu.ca/studentcentral/applying'],
      },
      {
        questionEn: 'Does Bora Laskin Law require a separate ten-month articling term after graduation?',
        answerEn:
          'Bora Laskin’s Integrated Practice Curriculum (IPC) weaves clinical practice placements across the three-year JD in Thunder Bay to fulfil Ontario’s experiential licensing component.',
        sourceUrls: ['https://www.lakeheadu.ca/programs/departments/law'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'lsat'],
    relatedCollegeSlugs: [
      'lakehead-university',
      'laurentian-university',
      'algoma-university',
      'nipissing-university',
    ],
    relatedGuideSlugs: [
      'how-to-fill-the-ouac-application-step-by-step',
      'p-eng-licensing-for-internationally-trained-engineers-canada',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'Lakehead University 1965 Charter Milestone', url: 'https://www.lakeheadu.ca/55' },
      { label: 'Academic Faculties — Lakehead University', url: 'https://www.lakeheadu.ca/programs/faculties' },
      { label: 'Orillia Campus Overview — Lakehead University', url: 'https://www.lakeheadu.ca/about/orillia-campus' },
      { label: 'Admissions Hub — Lakehead University', url: 'https://www.lakeheadu.ca/admissions' },
      { label: 'Undergraduate Applying Guide — Lakehead Student Central', url: 'https://www.lakeheadu.ca/studentcentral/applying' },
      { label: 'Bora Laskin Faculty of Law — Lakehead University', url: 'https://www.lakeheadu.ca/programs/departments/law' },
      { label: 'Graduate Programs — Lakehead University', url: 'https://www.lakeheadu.ca/programs/graduate' },
      { label: 'Lakehead International', url: 'https://www.lakeheadu.ca/international' },
      {
        label: 'Undergraduate English Proficiency — Lakehead University',
        url: 'https://www.lakeheadu.ca/studentcentral/applying/english-language-proficiency-requirements',
      },
      {
        label: 'Graduate English Proficiency — Lakehead University',
        url: 'https://www.lakeheadu.ca/programs/graduate/Graduate-english-requirements',
      },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Lakehead University admission guide',
      'Lakehead Engineering summer transition BEng',
      'Bora Laskin Integrated Practice JD',
      'Lakehead Thunder Bay Orillia myInfo',
    ],
    tags: ['canada-admissions', 'canada-universities', 'ontario-universities-and-ouac-in-depth'],
  },

  // ────────────────────────────────── EUROPE (5) ───────────────────────────────
  {
    slug: 'complutense-university-of-madrid-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Complutense Madrid Admission Guide: EvAU, UNED & Visas',
    descriptionEn:
      'Admissions guide to Complutense University of Madrid (UCM): 26 faculties at Moncloa & Somosaguas, Madrid PAU/EvAU pre-enrolment, UNEDasiss foreign diploma credentials, Master’s/PhD rules, and Spanish study visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Madrid campuses', value: 'Ciudad Universitaria (Moncloa) & Somosaguas across 26 faculties (est. 1499)' },
      { label: 'Spanish/EU Grado route', value: 'Madrid public-university pre-enrolment via PAU/EvAU or UNEDasiss credential' },
      { label: 'Instruction languages', value: 'Primarily Spanish (DELE/SIELE B2+) + bilingual & Erasmus Mundus tracks' },
      { label: 'Postgraduate benchmark', value: 'EHEA degree or UCM non-EHEA equivalence check (300 ECTS incl. 60 MSc for PhD)' },
    ],
    sections: [
      {
        headingEn: 'Twenty-six faculties across Madrid’s Moncloa and Somosaguas campuses',
        bodyEn:
          'Tracing its royal charter to 1499, Universidad Complutense de Madrid (UCM) teaches across Ciudad Universitaria (Moncloa) and Somosaguas in 26 faculties covering Medicine, Dentistry, Pharmacy, Veterinary Medicine, Nursing/Physiotherapy/Podiatry, Optics and Optometry, Computer Science and Engineering, Mathematical, Physical, Chemical, Geological and Biological Sciences, Law, Economics and Business, Political Science and Sociology, Psychology, Media & Communication, Fine Arts, Geography and History, Philosophy, Philology, and Education.\n\nSpanish serves as the main teaching language for Grado (Bachelor’s) degrees, supplemented by bilingual tracks (such as English groups in Economics, Business, Psychology, or Computer Science) and international joint or Erasmus Mundus Master’s degrees.',
        sourceUrls: [
          'https://www.ucm.es/english/History',
          'https://www.ucm.es/english/faculties-departments-faculties',
          'https://www.ucm.es/english/study-with-us',
          'https://www.ucm.es/english/international-degree-programmes',
        ],
      },
      {
        headingEn: 'Spanish PAU/EvAU pre-enrolment & EU/bilateral UNEDasiss credentials',
        audience: 'domestic',
        bodyEn:
          'Applicants completing the Spanish Bachillerato or higher Formación Profesional apply through the single-district Community of Madrid public-university pre-enrolment portal, ranked by their PAU/EvAU (Selectividad) admission score out of 14 points (combining general phase and optional subject weightings).\n\nStudents holding EU Baccalaureates, International Baccalaureates, or secondary diplomas from EU/EEA and bilateral-agreement systems obtain an official UNEDasiss accreditation (and PCE subject competencies where needed to raise cut-off marks) before lodging Madrid pre-enrolment.',
        sourceUrls: [
          'https://www.ucm.es/admision-a-grado',
          'https://www.ucm.es/english/eu-students-and-non-eu-international-students-from-coutnries-with-bilateral-agreement-with-spain',
          SPAIN_UNEDASISS,
        ],
      },
      {
        headingEn: 'Non-EHEA degree verification, Master’s/PhD entry & Spanish study visas',
        audience: 'international',
        bodyEn:
          'Applicants from non-EU secondary systems without a bilateral treaty require Spanish Ministry of Education homologation alongside UNEDasiss PCE testing for Grado entry. For Master’s Oficiales and PhD programmes, graduates outside the European Higher Education Area (EHEA) undergo UCM’s equivalence check confirming bachelor’s-level (or 300 ECTS including 60 Master’s ECTS for doctoral entry) training, legalised/apostilled transcripts, and Spanish B2 (DELE/SIELE) or English proof.\n\nNon-EU admittees apply for a national Spanish long-stay study visa at their home-country Spanish consulate and obtain a TIE foreigner identity card after arrival. Consular rules change frequently — verify current requirements on exteriores.gob.es before acting.',
        sourceUrls: [
          'https://www.ucm.es/english/pg-entry-requirements',
          'https://www.ucm.es/english/eu-students-and-non-eu-international-students-from-coutnries-with-bilateral-agreement-with-spain',
          SPAIN_UNEDASISS,
          SPAIN_CONSULAR_SERVICES,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do non-EHEA Master’s applicants need full Spanish Ministry homologation to study at UCM?',
        answerEn:
          'For admission to most non-regulated Master’s Oficiales, UCM can verify that an apostilled foreign university degree matches Spanish graduate entry standards without full professional homologation, though regulated professions (such as practising law, medicine, or psychology) follow statutory ministry rules.',
        sourceUrls: ['https://www.ucm.es/english/pg-entry-requirements'],
      },
      {
        questionEn: 'How do EU or IB diploma holders calculate a Madrid Grado admission score?',
        answerEn:
          'Candidates request an official UNEDasiss credential converting their secondary diploma to the 10-point Spanish scale and can sit optional PCE subject exams to reach Madrid’s 14-point scale for high-cutoff faculties.',
        sourceUrls: [
          'https://www.ucm.es/english/eu-students-and-non-eu-international-students-from-coutnries-with-bilateral-agreement-with-spain',
          SPAIN_UNEDASISS,
        ],
      },
    ],
    relatedExamSlugs: ['dele', 'siele', 'international-baccalaureate', 'ielts', 'toefl'],
    relatedCollegeSlugs: [
      'complutense-university-of-madrid',
      'universidad-autonoma-de-madrid',
      'universidad-carlos-iii-de-madrid',
      'universitat-autonoma-de-barcelona',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-spain-complete-guide',
      'dele-vs-siele-spanish-test-explained',
      'spain-nie-and-tie-residence-card-guide',
    ],
    sources: [
      { label: 'Complutense University of Madrid — English Portal', url: 'https://www.ucm.es/english' },
      { label: 'UCM History (Founded 1499)', url: 'https://www.ucm.es/english/History' },
      { label: 'Faculties Directory — UCM', url: 'https://www.ucm.es/english/faculties-departments-faculties' },
      { label: 'Study with Us — UCM', url: 'https://www.ucm.es/english/study-with-us' },
      {
        label: 'International Degree Programmes — UCM',
        url: 'https://www.ucm.es/english/international-degree-programmes',
      },
      { label: 'Admisión a Grado Universitario — UCM', url: 'https://www.ucm.es/admision-a-grado' },
      {
        label: 'Foreign Educational Systems Undergraduate Entry — UCM',
        url: 'https://www.ucm.es/english/eu-students-and-non-eu-international-students-from-coutnries-with-bilateral-agreement-with-spain',
      },
      { label: 'Postgraduate Entry Requirements — UCM', url: 'https://www.ucm.es/english/pg-entry-requirements' },
      { label: 'UNEDasiss — Foreign Student Accreditation Service', url: SPAIN_UNEDASISS },
      {
        label: 'Ministry of Foreign Affairs of Spain — Consular & Visa Services',
        url: SPAIN_CONSULAR_SERVICES,
      },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Complutense University of Madrid admission guide',
      'UCM Madrid UNEDasiss EvAU',
      'Universidad Complutense Master PhD non-EHEA',
      'study at UCM Moncloa Spain',
    ],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'karlsruhe-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'KIT Karlsruhe Admission Guide: Studienkolleg & Master’s',
    descriptionEn:
      'Step-by-step guide to Karlsruhe Institute of Technology (KIT): five Helmholtz/university STEM divisions, KIT direct portal & Hochschulstart, Studienkolleg T-course, Baden-Württemberg non-EU fees, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Institutional model', value: 'Merged technical university & Helmholtz research centre in Karlsruhe (est. 1825)' },
      { label: 'Application channel', value: 'KIT online portal directly (not uni-assist) + Hochschulstart DoSV where NC' },
      { label: 'Preparatory bridge', value: 'KIT Studienkolleg T-courses (technical/STEM) & TestDaF D-courses' },
      { label: 'Baden-Württemberg rule', value: 'Statutory state non-EU tuition fee per semester (with exemptions; verify rate)' },
    ],
    sections: [
      {
        headingEn: 'Five STEM & economics divisions plus English Mechanical BSc & MScs',
        bodyEn:
          'Tracing its roots to 1825 in Baden-Württemberg and formed by merging Universität Karlsruhe with the Helmholtz Forschungszentrum Karlsruhe, the Karlsruhe Institute of Technology (KIT) structures academics across five divisions: Biology/Chemistry/Process Engineering, Informatics/Economics/Society, Mechanical and Electrical Engineering, Natural and Built Environment (Architecture & Civil Engineering), and Physics and Mathematics.\n\nMost Bachelor’s degrees at KIT are taught in German (with Mechanical Engineering International offered in English), whereas graduate study includes numerous English-taught MSc tracks in optics/photonics, energy, computer science, materials, and engineering.',
        sourceUrls: [
          'https://www.kit.edu/kit/english/index.php',
          'https://www.kit.edu/kit/english/divisions.php',
          'https://www.sle.kit.edu/english/vorstudium/index.php',
        ],
      },
      {
        headingEn: 'German & EU applicants on KIT’s portal, Hochschulstart & semester fees',
        audience: 'domestic',
        bodyEn:
          'Applicants holding a German Abitur or EU/EEA citizenship apply directly on KIT’s online application portal (linking a Hochschulstart BID/BAN identifier where Dialogue-Oriented Service Procedure Numerus Clausus caps apply, while several foundational STEM BSc subjects run unrestricted).\n\nGerman and EU/EEA nationals are exempt from Baden-Württemberg’s international tuition charge, paying the standard semester contribution and applying for BAföG where eligible.',
        sourceUrls: [
          'https://www.sle.kit.edu/english/',
          'https://www.sle.kit.edu/english/vorstudium/index.php',
          GERMANY_HOCHSCHULSTART,
        ],
      },
      {
        headingEn: 'Direct international filing, KIT Studienkolleg, B-W tuition & German visa',
        audience: 'international',
        bodyEn:
          'Unlike universities that route foreign files through uni-assist, KIT reviews international Bachelor’s and Master’s applications directly on its own portal. Secondary-school leavers whose foreign diploma requires a preparatory technical year sit the German/mathematics entrance test for KIT’s on-campus Studienkolleg T-course (culminating in the Feststellungsprüfung), while direct German-track entrants submit DSH-2 or TestDaF 4x4 (and B1 German is typically needed to enter Studienkolleg).\n\nUnder Baden-Württemberg state higher-education fee legislation, non-EU/EEA degree students pay the state’s statutory per-semester international tuition fee alongside the standard semester contribution unless covered by an exemption. Admitted third-country nationals apply for a German national study visa with blocked-account solvency; tuition schedules and visa rules change frequently — verify current official figures on KIT and make-it-in-germany.com before acting.',
        sourceUrls: [
          'https://www.intl.kit.edu/istudies/',
          'https://www.stk.kit.edu/english/',
          'https://www.sle.kit.edu/english/vorstudium/index.php',
          GERMANY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international applicants use uni-assist to apply to KIT in Karlsruhe?',
        answerEn:
          'No. KIT operates its own online application portal through International Students Office (IStO) and Studierendenservice rather than using uni-assist.',
        sourceUrls: ['https://www.intl.kit.edu/istudies/', 'https://www.sle.kit.edu/english/vorstudium/index.php'],
      },
      {
        questionEn: 'What does the Studienkolleg at KIT offer for technical degree candidates?',
        answerEn:
          'KIT’s Studienkolleg runs two-semester technical preparatory T-courses preparing international STEM applicants for the Feststellungsprüfung university qualification exam, alongside TestDaF D-courses.',
        sourceUrls: ['https://www.stk.kit.edu/english/'],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas', 'ielts', 'toefl', 'gre'],
    relatedCollegeSlugs: [
      'karlsruhe-institute-of-technology',
      'university-of-freiburg',
      'heidelberg-university',
      'rwth-aachen-university',
    ],
    relatedGuideSlugs: [
      'studienkolleg-do-i-need-it',
      'numerus-clausus-and-hochschulstart-germany-explained',
      'bafoeg-german-federal-student-aid-grants-and-loans',
    ],
    sources: [
      { label: 'Karlsruhe Institute of Technology — Overview (1825)', url: 'https://www.kit.edu/kit/english/index.php' },
      { label: 'KIT Organization — Five Academic Divisions', url: 'https://www.kit.edu/kit/english/divisions.php' },
      { label: 'SLE Studying & Teaching — KIT', url: 'https://www.sle.kit.edu/english/' },
      { label: 'Before Your Studies & Application — KIT', url: 'https://www.sle.kit.edu/english/vorstudium/index.php' },
      { label: 'Studienkolleg at KIT (T-Courses & Feststellungsprüfung)', url: 'https://www.stk.kit.edu/english/' },
      { label: 'International Students Office (IStO) — KIT', url: 'https://www.intl.kit.edu/istudies/' },
      { label: 'Hochschulstart — Central German Admissions', url: GERMANY_HOCHSCHULSTART },
      { label: 'Make it in Germany — Official Student Visa Portal', url: GERMANY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Karlsruhe Institute of Technology admission guide',
      'KIT Studienkolleg T-course',
      'KIT Baden-Wuerttemberg international tuition',
      'KIT direct portal vs uni-assist',
    ],
    tags: ['europe-admissions', 'europe-universities', 'germany-admissions-systems-in-depth'],
  },
  {
    slug: 'university-of-freiburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Freiburg Admission Guide: HISinOne & UCF',
    descriptionEn:
      'Admissions guide to the University of Freiburg: 11 faculties, English four-year Liberal Arts & Sciences BA at University College Freiburg (UCF), HISinOne & Hochschulstart, Baden-Württemberg fees, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Upper Rhine university', value: 'Comprehensive research faculties in Freiburg im Breisgau (est. 1457)' },
      { label: 'English undergraduate BA', value: 'Four-year Liberal Arts and Sciences (LAS) at University College Freiburg' },
      { label: 'Campus portal', value: 'HISinOne online portal (+ Hochschulstart for Medicine, Dentistry, Pharmacy)' },
      { label: 'Non-EU state fee', value: 'Statutory per-semester fee under Baden-Württemberg Higher Education Fees Act' },
    ],
    sections: [
      {
        headingEn: 'Freiburg’s faculties & University College Freiburg’s English LAS degree',
        bodyEn:
          'Founded in 1457 in the Black Forest and Upper Rhine tri-border region, the University of Freiburg encompasses Biology, Chemistry and Pharmacy, Economics and Behavioural Sciences, Engineering (Computer Science, Microsystems, Sustainable Systems), Environment and Natural Resources, Humanities, Philology, Law, Mathematics and Physics, and Medicine.\n\nAlongside German-medium Bachelor’s and Staatsexamen degrees and English-taught MSc programmes, University College Freiburg (UCF) delivers a four-year, 240-ECTS English-taught Bachelor of Arts / Bachelor of Science in Liberal Arts and Sciences (LAS) structured around Governance, Earth & Environmental Sciences, Life Sciences, and Culture & History majors.',
        sourceUrls: [
          'https://uni-freiburg.de/en/university/the-university-at-a-glance/',
          'https://uni-freiburg.de/en/university/faculties/',
          'https://uni-freiburg.de/ucf/',
        ],
      },
      {
        headingEn: 'German & EU applicants on HISinOne and Hochschulstart quotas',
        audience: 'domestic',
        bodyEn:
          'German and EU/EEA applicants submit Bachelor’s, Master’s, and Law applications directly inside Freiburg’s HISinOne campus management system, while federal Staatsexamen seats in Medicine, Dentistry, and Pharmacy for EU/EEA candidates route centrally through Hochschulstart.\n\nEU and EEA nationals pay Freiburg’s semester contribution without the state international tuition fee.',
        sourceUrls: [
          'https://uni-freiburg.de/en/studies/',
          'https://uni-freiburg.de/en/studies/degree-programmes/',
          'https://uni-freiburg.de/en/studies/applying/',
          GERMANY_HOCHSCHULSTART,
        ],
      },
      {
        headingEn: 'Non-EU HISinOne applications, Baden-Württemberg tuition rules & visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants apply directly via Freiburg’s HISinOne portal (including non-EU quotas for Medicine/Dentistry/Pharmacy, UCF’s English LAS assessment, and consecutive Master’s degrees), presenting C1 German (DSH-2 / TestDaF 4) for German-taught study or B2/C1 English for English-medium programmes, plus a Freiburg/Baden-Württemberg Orientation Test certificate on undergraduate tracks.\n\nUnder Section 4 (1) of the Baden-Württemberg State Higher Education Fees Act, non-EU/EEA students in Bachelor’s, consecutive Master’s, and Staatsexamen degrees pay the state’s statutory per-semester international tuition charge plus the regular semester contribution (continuing-education Master’s, doctoral students, and statutory exemption categories are excluded). Non-EU admittees apply for a German national study visa; tuition rates and visa rules change frequently — verify current schedules on Freiburg’s official fees page and make-it-in-germany.com before acting.',
        sourceUrls: [
          'https://uni-freiburg.de/en/studies/applying/',
          'https://uni-freiburg.de/en/studies/during-your-studies/tuition-fees-international-students/',
          GERMANY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international undergraduates study entirely in English at the University of Freiburg?',
        answerEn:
          'Yes. University College Freiburg (UCF) teaches a four-year interdisciplinary Bachelor’s programme in Liberal Arts and Sciences (LAS) in English, alongside English-taught Master’s programmes across Engineering, Environment, and Sciences.',
        sourceUrls: ['https://uni-freiburg.de/ucf/', 'https://uni-freiburg.de/en/studies/degree-programmes/'],
      },
      {
        questionEn: 'Which students pay the Baden-Württemberg international tuition fee at Freiburg?',
        answerEn:
          'Under the Baden-Württemberg State Higher Education Fees Act, non-EU/EEA students enrolling in a Bachelor’s, consecutive Master’s, or State Examination programme pay the statutory per-semester international tuition fee in addition to the semester contribution, unless covered by a statutory exemption (verify current fee schedules on Freiburg’s official portal before applying).',
        sourceUrls: ['https://uni-freiburg.de/en/studies/during-your-studies/tuition-fees-international-students/'],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas', 'ielts', 'toefl'],
    relatedCollegeSlugs: [
      'university-of-freiburg',
      'karlsruhe-institute-of-technology',
      'heidelberg-university',
      'university-of-bonn',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-germany-complete-guide',
      'numerus-clausus-and-hochschulstart-germany-explained',
      'how-to-get-admission-in-university-of-bonn',
    ],
    sources: [
      {
        label: 'University of Freiburg — At a Glance (1457)',
        url: 'https://uni-freiburg.de/en/university/the-university-at-a-glance/',
      },
      { label: 'Faculties — University of Freiburg', url: 'https://uni-freiburg.de/en/university/faculties/' },
      { label: 'Studies Overview — University of Freiburg', url: 'https://uni-freiburg.de/en/studies/' },
      {
        label: 'Degree Programmes Directory — University of Freiburg',
        url: 'https://uni-freiburg.de/en/studies/degree-programmes/',
      },
      { label: 'Applying via HISinOne — University of Freiburg', url: 'https://uni-freiburg.de/en/studies/applying/' },
      { label: 'University College Freiburg — English LAS Bachelor', url: 'https://uni-freiburg.de/ucf/' },
      {
        label: 'Tuition Fees for International Students — University of Freiburg',
        url: 'https://uni-freiburg.de/en/studies/during-your-studies/tuition-fees-international-students/',
      },
      { label: 'Hochschulstart — Central German Admissions', url: GERMANY_HOCHSCHULSTART },
      { label: 'Make it in Germany — Official Student Visa Portal', url: GERMANY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'University of Freiburg admission guide',
      'University College Freiburg LAS English',
      'Freiburg HISinOne application',
      'Freiburg Baden-Wuerttemberg international tuition',
    ],
    tags: ['europe-admissions', 'europe-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'charite-berlin-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Charité Berlin Admission Guide: Medicine, Nursing & MSc',
    descriptionEn:
      'Admissions guide to Charité – Universitätsmedizin Berlin: Modellstudiengang Medizin & Dentistry via Hochschulstart vs uni-assist, Nursing & Midwifery dual BScs, English Master’s, and Berlin visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Berlin medical faculty', value: 'Joint clinical institution of FU Berlin & HU Berlin across 4 campuses (est. 1710)' },
      { label: 'EU/EEA Medicine & Dentistry', value: 'Central Hochschulstart Staatsexamen quota (+ TMS medical aptitude test)' },
      { label: 'Non-EU clinical route', value: 'uni-assist evaluation + C1 German (DSH-2 / TestDaF) for Medicine & Dentistry' },
      { label: 'English postgraduate MSc', value: 'Medical Neurosciences, Molecular Medicine & International Health' },
    ],
    sections: [
      {
        headingEn: 'Four Berlin clinical campuses, Modellstudiengang Medizin & health BScs',
        bodyEn:
          'Tracing its clinical origins to 1710 and operating as the shared medical faculty of Freie Universität Berlin and Humboldt-Universität zu Berlin across Campus Charité Mitte, Campus Virchow-Klinikum, Campus Benjamin Franklin, and Campus Berlin Buch, Charité – Universitätsmedizin Berlin is dedicated wholly to medicine, dentistry, and health sciences.\n\nGerman-taught clinical and undergraduate tracks encompass the integrated Modellstudiengang Medizin (Human Medicine Staatsexamen), Dentistry (Staatsexamen), the Bachelor’s in Health Sciences, and dual practice-integrated Bachelor’s degrees in Nursing Care and Applied Midwifery, paired with international English-taught postgraduate degrees in Medical Neurosciences, Molecular Medicine, International Health, and Epidemiology.',
        sourceUrls: [
          'https://www.charite.de/en/charite/about_us/history/',
          'https://www.charite.de/en/teaching_learning/',
          'https://www.charite.de/en/teaching_learning/degree_programs/',
        ],
      },
      {
        headingEn: 'German & EU/EEA Medicine via Hochschulstart, TMS & dual nursing tracks',
        audience: 'domestic',
        bodyEn:
          'German citizens, EU/EEA nationals, and Bildungsinländer (holders of a German Abitur) apply for Human Medicine and Dentistry solely through Hochschulstart’s central allocation quotas, where Charité weights the Test für Medizinische Studiengänge (TMS) and relevant clinical vocational training alongside Abitur grades.\n\nUndergraduate Health Sciences, Nursing Care, and Applied Midwifery follow Charité’s direct campus application rules (including clinical training contracts for dual Nursing and Midwifery). Berlin charges no general undergraduate tuition fees beyond semester contributions.',
        sourceUrls: [
          'https://www.charite.de/en/teaching_learning/application_admission/',
          GERMANY_HOCHSCHULSTART,
        ],
      },
      {
        headingEn: 'Non-European clinical entry via uni-assist, English MScs & Berlin permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants without a German Abitur apply for Human Medicine and Dentistry through Charité’s non-European quota via uni-assist, requiring HZB equivalence (or medical M-course Studienkolleg) and C1 German proficiency (such as DSH-2 or TestDaF 4x4) by deadline. Conversely, international biomedical graduates apply directly to Charité’s English-taught Master’s and doctoral tracks in Medical Neurosciences, Molecular Medicine, or International Health with IELTS/TOEFL and research credentials.\n\nThird-country students obtain a German national study visa before travel and register their residence permit in Berlin via the Landesamt für Einwanderung (LEA). Rules change frequently — verify current visa and registration procedures on make-it-in-germany.com and service.berlin.de before acting.',
        sourceUrls: [
          'https://www.charite.de/en/teaching_learning/application_admission/',
          GERMANY_UNI_ASSIST,
          GERMANY_VISA,
          BERLIN_RESIDENCE_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study Human Medicine (MBBS equivalent) in English at Charité Berlin?',
        answerEn:
          'No. Charité’s State Examination programmes in Human Medicine and Dentistry and its undergraduate Nursing/Health BScs are taught in German and require advanced German certification; English-medium teaching at Charité is offered at Master’s and PhD level (such as Medical Neurosciences and Molecular Medicine).',
        sourceUrls: [
          'https://www.charite.de/en/teaching_learning/degree_programs/',
          'https://www.charite.de/en/teaching_learning/application_admission/',
        ],
      },
      {
        questionEn: 'Which portal handles Medicine applications to Charité?',
        answerEn:
          'German, EU/EEA, and German-Abitur applicants apply via Hochschulstart, whereas non-European applicants with foreign secondary diplomas apply via uni-assist.',
        sourceUrls: [
          'https://www.charite.de/en/teaching_learning/application_admission/',
          GERMANY_HOCHSCHULSTART,
          GERMANY_UNI_ASSIST,
        ],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas', 'ielts', 'toefl'],
    relatedCollegeSlugs: [
      'charite-berlin',
      'free-university-of-berlin',
      'technical-university-of-berlin',
      'heidelberg-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-free-university-of-berlin',
      'numerus-clausus-and-hochschulstart-germany-explained',
      'uni-assist-application-guide',
    ],
    sources: [
      { label: 'Charité Berlin — History (1710)', url: 'https://www.charite.de/en/charite/about_us/history/' },
      { label: 'Teaching & Learning — Charité Berlin', url: 'https://www.charite.de/en/teaching_learning/' },
      {
        label: 'Degree Programs Overview — Charité Berlin',
        url: 'https://www.charite.de/en/teaching_learning/degree_programs/',
      },
      {
        label: 'Application & Admission (EU/Non-European/Master’s) — Charité Berlin',
        url: 'https://www.charite.de/en/teaching_learning/application_admission/',
      },
      { label: 'Hochschulstart — Central German Medical Quotas', url: GERMANY_HOCHSCHULSTART },
      { label: 'uni-assist — International Applications Service', url: GERMANY_UNI_ASSIST },
      { label: 'Make it in Germany — Official Student Visa Portal', url: GERMANY_VISA },
      { label: 'ServicePortal Berlin — Residence Permit for Study (LEA)', url: BERLIN_RESIDENCE_PERMIT },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Charite Berlin admission guide',
      'Modellstudiengang Medizin Hochschulstart uni-assist',
      'Charite Medical Neurosciences Molecular Medicine',
      'study medicine Berlin German requirements',
    ],
    tags: ['europe-admissions', 'medicine-and-health-degrees-in-europe-in-depth', 'mbbs-and-medicine-in-europe'],
  },
  {
    slug: 'vrije-universiteit-amsterdam-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'VU Amsterdam Admission Guide: Studielink, VASVU & IND',
    descriptionEn:
      'Step-by-step admissions guide to Vrije Universiteit Amsterdam (VU): Zuidas campus faculties, ACTA dentistry, Studielink + VU Dashboard, Jan 15 Numerus Fixus rules, VASVU foundation year, and IND permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & profile', value: 'Single Zuidas campus in southern Amsterdam + ACTA dentistry (est. 1880)' },
      { label: 'Enrolment workflow', value: 'Studielink registration + VU Dashboard credential & language upload' },
      { label: 'Key Bachelor’s dates', value: '15 Jan (Numerus Fixus); 1 Apr (non-EU visa); 1 May (Dutch/EU regular)' },
      { label: 'Preparatory pathway', value: 'VASVU one-year international foundation programme at VU Amsterdam' },
    ],
    sections: [
      {
        headingEn: 'Amsterdam Zuidas faculties, ACTA dentistry & English/Dutch degree tracks',
        bodyEn:
          'Founded in 1880 and concentrated on an urban campus in Amsterdam’s Zuidas district, Vrije Universiteit Amsterdam (VU) spans the Faculty of Science (Artificial Intelligence, Computer Science, Biomedical Sciences), School of Business and Economics, Faculty of Behavioural and Movement Sciences (Psychology), Faculty of Social Sciences and Humanities, Law, Faculty of Medicine (Amsterdam UMC), and the joint Academisch Centrum Tandheelkunde Amsterdam (ACTA) dental school.\n\nVU delivers a substantial catalogue of English-taught Bachelor’s and Master’s programmes alongside Dutch-medium tracks (including Medicine and Dentistry, which require NT2 Dutch fluency) plus Pre-Master’s bridging semesters.',
        sourceUrls: [
          'https://vu.nl/en/about-vu/more-about/history',
          'https://vu.nl/en/about-vu/more-about/faculties-vrije-universiteit-amsterdam',
          'https://vu.nl/en/education',
        ],
      },
      {
        headingEn: 'Dutch VWO & EU/EEA enrolment on Studielink, Jan 15 Fixus & DUO finance',
        audience: 'domestic',
        bodyEn:
          'Holders of a Dutch VWO diploma (or qualifying HBO propedeuse) and EU/EEA applicants register via Studielink and complete tasks on their personal VU Dashboard. Capacity-capped Numerus Fixus Bachelor’s tracks — such as Artificial Intelligence, Psychology, Biomedical Sciences, Computer Science, International Business Administration, Medicine, and Dentistry — enforce a strict 15 January Studielink deadline followed by VU selection assessments and 15 April ranking numbers, whereas non-fixus tracks close 1 May with VU Study Choice Check matching.\n\nDutch and qualifying EU/EEA students pay the statutory Dutch tuition tariff and apply for student finance via DUO.',
        sourceUrls: [
          'https://vu.nl/en/education/bachelor',
          'https://vu.nl/en/education/more-about/selection-procedure-numerus-fixus',
          NETHERLANDS_STUDIELINK,
          NETHERLANDS_DUO,
        ],
      },
      {
        headingEn: 'Foreign diploma evaluation, VASVU foundation year & IND MVV sponsorship',
        audience: 'international',
        bodyEn:
          'International Bachelor’s and Master’s candidates register in Studielink and upload transcripts, syllabus descriptions, and IELTS or TOEFL scores on the VU Dashboard (by 1 April for non-EU visa-seeking applicants on regular autumn intakes, or 15 January for Numerus Fixus). Applicants whose secondary-school certificate falls just short of direct Dutch VWO equivalence or subject prerequisites can apply to VASVU, VU Amsterdam’s own one-year preparatory foundation programme.\n\nAs an IND-recognised sponsor, VU Amsterdam submits MVV entry-visa and VVR student residence permit applications to the Dutch Immigration and Naturalisation Service (IND) once tuition and living-cost proof are received. Immigration rules change frequently — verify current requirements on ind.nl before acting.',
        sourceUrls: [
          'https://vu.nl/en/education/master',
          'https://vu.nl/en/education/more-about/foundation-year-for-international-students-vasvu',
          'https://vu.nl/en/education/more-about/visa-and-residence-permit',
          NETHERLANDS_IND,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Numerus Fixus deadline at Vrije Universiteit Amsterdam?',
        answerEn:
          'All Numerus Fixus Bachelor’s programmes at VU Amsterdam require registration in Studielink and completion of initial VU Dashboard steps by 15 January (23:59 CET), with ranking numbers issued on 15 April via Studielink.',
        sourceUrls: ['https://vu.nl/en/education/more-about/selection-procedure-numerus-fixus'],
      },
      {
        questionEn: 'What is the VASVU programme at VU Amsterdam?',
        answerEn:
          'VASVU is Vrije Universiteit Amsterdam’s in-house one-year academic and subject-bridging foundation year designed for international students whose secondary diploma is not directly equivalent to a Dutch VWO certificate.',
        sourceUrls: ['https://vu.nl/en/education/more-about/foundation-year-for-international-students-vasvu'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'international-baccalaureate', 'gmat', 'gre'],
    relatedCollegeSlugs: [
      'vrije-universiteit-amsterdam',
      'university-of-amsterdam',
      'utrecht-university',
      'leiden-university',
    ],
    relatedGuideSlugs: [
      'studielink-application-process-netherlands-explained',
      'numerus-fixus-selection-procedure-netherlands',
      'netherlands-student-visa-and-residence-permit',
    ],
    sources: [
      { label: 'VU Amsterdam — History (Founded 1880)', url: 'https://vu.nl/en/about-vu/more-about/history' },
      {
        label: 'Faculties of Vrije Universiteit Amsterdam',
        url: 'https://vu.nl/en/about-vu/more-about/faculties-vrije-universiteit-amsterdam',
      },
      { label: 'Education Overview — VU Amsterdam', url: 'https://vu.nl/en/education' },
      { label: 'Bachelor’s Programmes — VU Amsterdam', url: 'https://vu.nl/en/education/bachelor' },
      { label: 'Master’s & Pre-Master’s Programmes — VU Amsterdam', url: 'https://vu.nl/en/education/master' },
      {
        label: 'Selection Procedure (Numerus Fixus) — VU Amsterdam',
        url: 'https://vu.nl/en/education/more-about/selection-procedure-numerus-fixus',
      },
      {
        label: 'VASVU Foundation Year for International Students — VU Amsterdam',
        url: 'https://vu.nl/en/education/more-about/foundation-year-for-international-students-vasvu',
      },
      {
        label: 'Visa & Residence Permit Procedures — VU Amsterdam',
        url: 'https://vu.nl/en/education/more-about/visa-and-residence-permit',
      },
      { label: 'Studielink — Official Dutch University Enrolment Portal', url: NETHERLANDS_STUDIELINK },
      { label: 'DUO — Dutch Student Finance', url: NETHERLANDS_DUO },
      { label: 'IND — Study Residence Permits in the Netherlands', url: NETHERLANDS_IND },
    ],
    lastVerified: '2026-12-01',
    keywords: [
      'Vrije Universiteit Amsterdam admission guide',
      'VU Amsterdam Numerus Fixus Jan 15',
      'VASVU foundation year VU Amsterdam',
      'VU Dashboard Studielink IND visa',
    ],
    tags: ['europe-admissions', 'europe-universities', 'netherlands-admissions-in-depth'],
  },
];
