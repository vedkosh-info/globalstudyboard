import type { Guide } from '@/lib/guides';

const DHS_I20 = 'https://studyinthestates.dhs.gov/students/prepare/students-and-the-form-i-20';

export const USA_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'how-to-get-into-upenn',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into UPenn: Four Schools, Testing & Aid Guide',
    descriptionEn:
      'Step-by-step guide to University of Pennsylvania admissions across its four undergraduate schools, coordinated dual degrees, SAT/ACT requirements, financial aid and graduate schools.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Pick a home school or coordinated dual-degree programme first',
        bodyEn:
          'First-year candidates do not apply to the University of Pennsylvania at large — you select one of Penn’s four undergraduate schools on the Philadelphia campus as your degree-granting home base: the College of Arts & Sciences, Penn Engineering, the Wharton School, or Penn Nursing (or a named coordinated dual-degree track).\n\nAll four schools sit within walking distance on one campus and permit cross-school electives, so your application essays should explain why your chosen home school’s curriculum fits your academic plan.',
        sourceUrls: [
          'https://admissions.upenn.edu/academics/four-schools',
          'https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements',
        ],
      },
      {
        headingEn: 'Domestic first-year & transfer routes, SAT/ACT rule and aid',
        audience: 'domestic',
        bodyEn:
          'Penn accepts applications via the Common App, Coalition Application, or QuestBridge National College Match under binding Early Decision or non-binding Regular Decision. Every first-year and transfer applicant — domestic, homeschooled, or QuestBridge — must submit SAT or ACT scores (with self-reported scores accepted at application time and a hardship waiver available when testing is genuinely inaccessible).\n\nU.S. citizens and permanent residents seeking need-based grant aid submit both the FAFSA and CSS Profile; Penn meets 100% of demonstrated financial need with grant-based packages.',
        sourceUrls: [
          'https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements',
          'https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing',
        ],
      },
      {
        headingEn: 'Graduate and professional school admissions across Penn',
        bodyEn:
          'Graduate and professional admissions at Penn are decentralized across its twelve schools — including Wharton MBA/doctoral programmes, Penn Engineering master’s and Ph.D. tracks, Carey Law School (via LSAC), Perelman School of Medicine (via AMCAS), School of Dental Medicine (via AADSAS), and Graduate Arts & Sciences.\n\nDeadlines, GRE/GMAT policies and funding packages are set individually by each graduate division rather than a single central office.',
        sourceUrls: ['https://admissions.upenn.edu/academics/four-schools'],
      },
      {
        headingEn: 'International applicants: SAT/ACT, English proficiency and I-20',
        audience: 'international',
        bodyEn:
          'International first-year applicants follow the same Early Decision and Regular Decision deadlines, school-specific selection, and mandatory SAT/ACT policy as domestic candidates, and provide TOEFL, IELTS Academic, or Duolingo English Test scores if English is not their primary language of instruction.\n\nPenn’s International Student and Scholar Services (ISSS) supports admitted students with Form I-20 / DS-2019 sponsorship once enrollment and financial documentation are finalized. Visa and SEVIS rules change periodically — verify current F-1 student visa requirements on official U.S. government sites before applying.',
        sourceUrls: [
          'https://admissions.upenn.edu/how-to-apply/international-applicants',
          'https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Penn require SAT or ACT scores for first-year admission?',
        answerEn:
          'Yes. Penn requires SAT or ACT scores from all first-year and transfer applicants (domestic, international and QuestBridge), allowing self-reported scores during review and offering a formal testing hardship waiver only when documented barriers prevent testing.',
        sourceUrls: ['https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing'],
      },
      {
        questionEn: 'Can undergraduates take courses outside their home school at Penn?',
        answerEn:
          'Yes. While you apply to and graduate from one of the four undergraduate schools (or a coordinated dual-degree programme), Penn’s single-campus model lets undergraduates take electives across the other schools.',
        sourceUrls: ['https://admissions.upenn.edu/academics/four-schools'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['university-of-pennsylvania', 'princeton-university', 'yale-university'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'early-decision-vs-early-action-explained', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Penn Admissions — The Four Undergraduate Schools', url: 'https://admissions.upenn.edu/academics/four-schools' },
      { label: 'Penn Admissions — First-Year Application Requirements', url: 'https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements' },
      { label: 'Penn Admissions — Standardized Testing Policy', url: 'https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing' },
      { label: 'Penn Admissions — International Applicants', url: 'https://admissions.upenn.edu/how-to-apply/international-applicants' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into UPenn', 'Penn four schools admissions', 'UPenn SAT ACT policy', 'UPenn international students'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-cornell',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Cornell: Contract Colleges, ED & Testing',
    descriptionEn:
      'Navigate Cornell University admissions across its endowed and New York State contract colleges, reinstated SAT/ACT testing requirement, Early Decision and financial aid.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Endowed vs New York State contract colleges in Ithaca',
        bodyEn:
          'Cornell University combines privately endowed undergraduate colleges (such as Arts and Sciences, Engineering, Architecture, Art and Planning, and the SC Johnson College of Business) with four statutory “contract colleges” operated under contract with New York State, including the College of Agriculture and Life Sciences (CALS) and Industrial and Labor Relations.\n\nEvery first-year applicant applies directly to a specific undergraduate college or school, and architecture, art or design applicants face earlier portfolio/design supplement deadlines.',
        sourceUrls: [
          'https://www.cornell.edu/academics/colleges.cfm',
          'https://admissions.cornell.edu/how-to-apply/first-year-applicants',
        ],
      },
      {
        headingEn: 'Domestic plans: Early Decision, SAT/ACT mandate & NY tuition',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application under binding Early Decision (November 1 application and portfolio deadline) or Regular Decision. Following its Task Force on Standardized Testing study, Cornell requires SAT or ACT scores from first-year applicants, permitting self-reported scores on the Common App or Cornell Applicant Portal during review.\n\nNew York State residents admitted to Cornell’s contract colleges qualify for statutory in-state tuition rates, and U.S. citizens/eligible non-citizens file the FAFSA and CSS Profile annually for need-based aid.',
        sourceUrls: [
          'https://admissions.cornell.edu/how-to-apply/first-year-applicants',
          'https://admissions.cornell.edu/policies/standardized-testing-policy',
          'https://finaid.cornell.edu/apply-for-aid',
        ],
      },
      {
        headingEn: 'Research, clinical and professional degrees across campuses',
        bodyEn:
          'Beyond Ithaca, Cornell operates Cornell Tech and Weill Cornell Medicine in New York City. Doctoral, master’s and professional admissions run separately through the Graduate School in Ithaca, Cornell Tech, Cornell Law School, Johnson Graduate School of Management, College of Veterinary Medicine, and Weill Cornell Medical College.',
        sourceUrls: ['https://www.cornell.edu/academics/colleges.cfm'],
      },
      {
        headingEn: 'International students: English proficiency, aid forms and F-1',
        audience: 'international',
        bodyEn:
          'International first-year applicants submit the Common Application, official secondary transcripts, mandatory SAT or ACT scores, and TOEFL, IELTS, Duolingo English Test or Cambridge C1/C2 results unless they qualify for Cornell’s English-proficiency exemption.\n\nSeparate international financial aid instructions and deadlines apply on Cornell’s Financial Aid portal — check them before submitting because aid applications are tied to citizenship and admission plan. Enrolling students receive Form I-20 documentation after admission; always confirm current F-1 visa rules on official U.S. government sources.',
        sourceUrls: [
          'https://admissions.cornell.edu/policies/standardized-testing-policy',
          'https://finaid.cornell.edu/apply-for-aid',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores required for Cornell first-year applicants?',
        answerEn:
          'Yes. Cornell has reinstituted required SAT or ACT score submission for first-year undergraduate applicants; candidates may self-report scores on the Common Application or Applicant Portal during admissions review.',
        sourceUrls: ['https://admissions.cornell.edu/policies/standardized-testing-policy'],
      },
      {
        questionEn: 'What are Cornell’s New York State contract colleges?',
        answerEn:
          'Cornell operates four undergraduate/graduate colleges under statutory contract with New York State alongside its privately endowed colleges; college fit and statutory mission are weighed directly in each unit’s holistic review.',
        sourceUrls: ['https://www.cornell.edu/academics/colleges.cfm'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['cornell-university', 'university-of-pennsylvania', 'university-of-rochester'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'css-profile-explained', 'in-state-vs-out-of-state-admission-and-tuition'],
    sources: [
      { label: 'Cornell University — Colleges & Schools (Endowed and Contract)', url: 'https://www.cornell.edu/academics/colleges.cfm' },
      { label: 'Cornell Undergraduate Admissions — First-Year Applicants', url: 'https://admissions.cornell.edu/how-to-apply/first-year-applicants' },
      { label: 'Cornell Undergraduate Admissions — Standardized Testing Policy', url: 'https://admissions.cornell.edu/policies/standardized-testing-policy' },
      { label: 'Cornell Financial Aid — Apply for Aid (U.S. & International)', url: 'https://finaid.cornell.edu/apply-for-aid' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Cornell', 'Cornell contract colleges', 'Cornell SAT ACT policy', 'Cornell Early Decision'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-brown',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Brown: Open Curriculum, Testing & Aid',
    descriptionEn:
      'Complete guide to Brown University admissions: Open Curriculum essays, Early Decision vs Regular Decision, reinstated SAT/ACT superscoring, full-need aid and Graduate School entry.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'The Open Curriculum, Sc.B./A.B. concentrations and PLME',
        bodyEn:
          'At Brown University, undergraduates enter The College — known for its Open Curriculum without general distribution mandates — and design concentration pathways across the humanities, sciences, School of Engineering, computing, and public health (as well as selective dual pathways such as the Program in Liberal Medical Education or Brown-RISD Dual Degree).',
        sourceUrls: ['https://admission.brown.edu/first-year'],
      },
      {
        headingEn: 'Domestic first-year plans, SAT/ACT superscoring and 100% need aid',
        audience: 'domestic',
        bodyEn:
          'First-year candidates submit the Common Application with Brown’s member questions under binding Early Decision (November 1 deadline) or Regular Decision (January 5 deadline). Brown requires either SAT or ACT scores for first-year admission and superscores both exams, while keeping the SAT Essay, ACT Writing, and ACT Science sections optional.\n\nBrown meets 100% of every admitted undergraduate’s demonstrated financial need; domestic applicants file financial aid materials according to their admission round and citizenship category.',
        sourceUrls: [
          'https://admission.brown.edu/first-year',
          'https://admission.brown.edu/first-year/standardized-tests',
          'https://finaid.brown.edu/apply',
        ],
      },
      {
        headingEn: 'Doctoral, MFA and master’s admissions in the Graduate School',
        bodyEn:
          'Admission to Brown’s Graduate School for doctoral, MFA and master’s study is evaluated at the academic-programme level with Graduate School oversight, alongside separate professional processes for the Warren Alpert Medical School and School of Public Health. Individual departments set GRE policies, writing samples and application deadlines; graduate admission decisions at Brown are final with no appeals process.',
        sourceUrls: ['https://graduateschool.brown.edu/admissions'],
      },
      {
        headingEn: 'International applicants: non-agent rule, translations and F-1',
        audience: 'international',
        bodyEn:
          'International first-year candidates complete the same Common Application and required SAT/ACT testing as U.S. students, submitting official English translations alongside original-language school records where needed; Brown explicitly states that it does not endorse or work with commercial admissions agents. Non-native English speakers are strongly encouraged to submit TOEFL, IELTS, Duolingo English Test, PTE or Cambridge English results.\n\nBrown meets 100% of demonstrated need for admitted undergraduates — check international aid deadlines on Financial Aid before applying, and verify current F-1 Form I-20 and visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://admission.brown.edu/international/application-process',
          'https://finaid.brown.edu/apply',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Brown require the ACT Science or Writing section?',
        answerEn:
          'No. Brown requires SAT or ACT scores from first-year applicants and superscores both exams, but SAT Essay, ACT Writing, and ACT Science remain optional.',
        sourceUrls: ['https://admission.brown.edu/first-year/standardized-tests'],
      },
      {
        questionEn: 'Does Brown work with private international admissions agents?',
        answerEn:
          'No. Brown states on its international admissions portal that it does not endorse or partner with commercial third-party agents (outside official government or EducationUSA/non-profit advising bodies).',
        sourceUrls: ['https://admission.brown.edu/international/application-process'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'gre', 'mcat'],
    relatedCollegeSlugs: ['brown-university', 'yale-university', 'dartmouth-college'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'need-blind-vs-need-aware-admissions', 'phd-in-usa-funding-and-admission'],
    sources: [
      { label: 'Brown Undergraduate Admission — First-Year Applicants', url: 'https://admission.brown.edu/first-year' },
      { label: 'Brown Undergraduate Admission — Standardized Tests Policy', url: 'https://admission.brown.edu/first-year/standardized-tests' },
      { label: 'Brown Undergraduate Admission — International Application Process', url: 'https://admission.brown.edu/international/application-process' },
      { label: 'Brown Undergraduate Financial Aid — Apply for Aid', url: 'https://finaid.brown.edu/apply' },
      { label: 'Brown Graduate School — Admissions Criteria & Process', url: 'https://graduateschool.brown.edu/admissions' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Brown', 'Brown Open Curriculum admissions', 'Brown SAT ACT superscore', 'Brown international admissions'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-dartmouth',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Dartmouth: D-Plan, Testing & Aid Guide',
    descriptionEn:
      'Step-by-step guide to Dartmouth College undergraduate admissions, contextualized testing policy (SAT/ACT and international national-exam alternatives), peer recommendations and graduate schools.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Liberal arts core paired with Thayer, Tuck, Geisel and Guarini',
        bodyEn:
          'Located in Hanover, New Hampshire, Dartmouth College pairs a close-knit undergraduate School of Arts and Sciences and flexible year-round quarter calendar (the D-Plan) with four graduate and professional schools: the Thayer School of Engineering, Tuck School of Business, Geisel School of Medicine, and the Guarini School of Graduate and Advanced Studies.',
        sourceUrls: [
          'https://home.dartmouth.edu/education',
          'https://admissions.dartmouth.edu/apply/apply-dartmouth',
        ],
      },
      {
        headingEn: 'Domestic undergraduate checklist, peer letter and SAT/ACT rule',
        audience: 'domestic',
        bodyEn:
          'U.S. first-year candidates apply via the Common Application or QuestBridge under binding Early Decision or Regular Decision, completing Dartmouth’s writing supplement alongside counselor and two teacher evaluations — plus Dartmouth’s distinctive optional Peer Recommendation.\n\nStandardized testing (SAT or ACT) is a required element of Dartmouth’s holistic undergraduate review for applicants attending high school inside the United States, evaluated in the context of each applicant’s secondary school environment.',
        sourceUrls: [
          'https://admissions.dartmouth.edu/apply/apply-dartmouth',
          'https://admissions.dartmouth.edu/apply/testing-policy',
        ],
      },
      {
        headingEn: 'Guarini graduate programmes, Thayer, Tuck MBA and Geisel MD',
        bodyEn:
          'Postgraduate candidates apply directly to the relevant school: Ph.D. and M.S. arts-and-sciences candidates apply through the Guarini School of Graduate and Advanced Studies, engineering graduate candidates through Thayer, MBA candidates through Tuck, and M.D. candidates through Geisel via AMCAS.',
        sourceUrls: [
          'https://graduate.dartmouth.edu/admissions/applying-dartmouth/admissions-information',
          'https://home.dartmouth.edu/education',
        ],
      },
      {
        headingEn: 'International testing flexibility, English proficiency and F-1',
        audience: 'international',
        bodyEn:
          'Dartmouth’s required-testing policy gives an important option to students attending secondary school outside the United States: they may fulfill standardized testing either with SAT/ACT scores or with predicted/final results from standardized national or international examinations such as AP, IB, A-Levels, or equivalent national leaving exams.\n\nApplicants whose first language is not English and whose secondary instruction was not delivered in English for at least two years also submit TOEFL, IELTS, Duolingo or Cambridge English results. Enrolling international students receive SEVIS Form I-20 guidance — verify current F-1 visa regulations on official U.S. government sites before applying.',
        sourceUrls: [
          'https://admissions.dartmouth.edu/apply/testing-policy',
          'https://graduate.dartmouth.edu/admissions/applying-dartmouth/admissions-information',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international high-school students submit IB or A-Levels instead of SAT/ACT at Dartmouth?',
        answerEn:
          'Yes. While standardized testing is mandatory for all Dartmouth first-year applicants, students attending secondary school outside the United States may satisfy the testing requirement using AP, IB, A-Level or national leaving exam results instead of SAT or ACT.',
        sourceUrls: ['https://admissions.dartmouth.edu/apply/testing-policy'],
      },
      {
        questionEn: 'What is Dartmouth’s Peer Recommendation?',
        answerEn:
          'Dartmouth invites first-year applicants to submit an optional Peer Recommendation written by a classmate, teammate, sibling or friend who can share personal perspective alongside formal teacher and counselor letters.',
        sourceUrls: ['https://admissions.dartmouth.edu/apply/apply-dartmouth'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'gmat', 'mcat'],
    relatedCollegeSlugs: ['dartmouth-college', 'brown-university', 'yale-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'questbridge-national-college-match-explained', 'need-blind-vs-need-aware-admissions'],
    sources: [
      { label: 'Dartmouth College — Undergraduate & Graduate Schools', url: 'https://home.dartmouth.edu/education' },
      { label: 'Dartmouth Admissions — Apply to Dartmouth', url: 'https://admissions.dartmouth.edu/apply/apply-dartmouth' },
      { label: 'Dartmouth Admissions — Standardized Testing Guidelines', url: 'https://admissions.dartmouth.edu/apply/testing-policy' },
      { label: 'Guarini School of Graduate and Advanced Studies — Admissions Information', url: 'https://graduate.dartmouth.edu/admissions/applying-dartmouth/admissions-information' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Dartmouth', 'Dartmouth testing policy IB A-Levels', 'Dartmouth peer recommendation', 'Dartmouth Guarini admissions'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-caltech',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Caltech: STEM Admissions, Testing & Aid',
    descriptionEn:
      'Apply to the California Institute of Technology: Calculus/Physics/Chemistry preparation, STEM + humanities teacher letters, required SAT/ACT subscores, full-need aid and Ph.D. admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six research divisions and intensive core STEM preparation',
        bodyEn:
          'In Pasadena, California, the California Institute of Technology (Caltech) organizes small-cohort science and engineering education across six academic divisions — Biology and Biological Engineering; Chemistry and Chemical Engineering; Engineering & Applied Science; Geological & Planetary Sciences; Humanities and Social Sciences; and Physics, Mathematics and Astronomy.\n\nEvery undergraduate completes Caltech’s rigorous math, physics, chemistry, biology and humanities core before specializing in an option.',
        sourceUrls: [
          'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements',
          'https://www.gradoffice.caltech.edu/admissions/applyonline',
        ],
      },
      {
        headingEn: 'Domestic first-year checklist: paired letters & ACT subscore rule',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common App or QuestBridge Application (under Restrictive Early Action or Regular Decision) and must provide two specific teacher evaluations: one from a math or science teacher (Calculus or higher, Chemistry, Physics, or Biology) and one from a humanities or social-science teacher (English, History, Government, or Economics).\n\nCaltech requires SAT or ACT scores; for ACT takers, Caltech evaluates individual Math, English, and Reading subscores rather than the composite score, and keeps ACT Science and Writing optional. Domestic aid applicants submit FAFSA and CSS Profile for 100%-demonstrated-need packages.',
        sourceUrls: [
          'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements',
          'https://www.admissions.caltech.edu/apply/first-year-applicants/standardized-tests',
          'https://www.finaid.caltech.edu/applying',
        ],
      },
      {
        headingEn: 'Doctoral-focused graduate options through the Graduate Studies Office',
        bodyEn:
          'Graduate admissions at Caltech run online through the Graduate Studies Office and focus predominantly on research doctorates (Ph.D.) across its six academic divisions, with research fellowships and assistantships supporting admitted doctoral scholars.',
        sourceUrls: ['https://www.gradoffice.caltech.edu/admissions/applyonline'],
      },
      {
        headingEn: 'International applicants: need-aware 100% aid, English & I-20',
        audience: 'international',
        bodyEn:
          'Caltech defines international first-year applicants as non-U.S. citizens/permanent residents attending secondary school outside the United States. All materials must be submitted or translated into English, and non-exempt applicants submit Duolingo English Test, IELTS, or TOEFL scores alongside required SAT/ACT testing.\n\nCaltech is need-aware when reviewing international financial aid applicants, but meets 100% of demonstrated financial need for every international student it admits. Confirm current F-1 Form I-20 and visa requirements on official U.S. government portals before applying.',
        sourceUrls: [
          'https://www.admissions.caltech.edu/apply/first-year-applicants/international-applicants',
          'https://www.finaid.caltech.edu/applying',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two teacher recommendations does Caltech require?',
        answerEn:
          'Caltech requires one evaluation from a STEM teacher (Calculus or beyond, Physics, Chemistry, or Biology) and one from a humanities or social-sciences teacher (English, History, Government, or Economics).',
        sourceUrls: ['https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements'],
      },
      {
        questionEn: 'How does Caltech evaluate ACT scores without the ACT Science section?',
        answerEn:
          'Caltech evaluates individual ACT Math, English and Reading subscores directly rather than the ACT composite score, keeping ACT Science and Writing optional.',
        sourceUrls: ['https://www.admissions.caltech.edu/apply/first-year-applicants/standardized-tests'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['california-institute-of-technology', 'massachusetts-institute-of-technology', 'stanford-university'],
    relatedGuideSlugs: ['how-to-get-into-mit', 'how-to-get-into-stanford', 'need-blind-vs-need-aware-admissions'],
    sources: [
      { label: 'Caltech Undergraduate Admissions — First-Year Application Requirements', url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements' },
      { label: 'Caltech Undergraduate Admissions — Standardized Tests Policy', url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/standardized-tests' },
      { label: 'Caltech Undergraduate Admissions — International Applicants', url: 'https://www.admissions.caltech.edu/apply/first-year-applicants/international-applicants' },
      { label: 'Caltech Financial Aid Office — Applying for Aid', url: 'https://www.finaid.caltech.edu/applying' },
      { label: 'Caltech Graduate Studies Office — Apply Online', url: 'https://www.gradoffice.caltech.edu/admissions/applyonline' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Caltech', 'Caltech SAT ACT requirement', 'Caltech teacher recommendations', 'Caltech international financial aid'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-uchicago',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into UChicago: ED/EA Plans, Essays & Aid Guide',
    descriptionEn:
      'Understand University of Chicago admissions: four undergraduate decision plans (ED I, EA, ED II, RD), test-optional review, Uncommon essays, financial aid and UChicagoGRAD rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'The College Core, Molecular Engineering and research divisions',
        bodyEn:
          'At the University of Chicago, all undergraduates enter The College — anchored by UChicago’s Core Curriculum across humanities, social sciences, biological/physical sciences and civilization studies — while connecting directly with graduate research divisions, the Pritzker School of Molecular Engineering, Chicago Booth, the Law School, and the Pritzker School of Medicine.',
        sourceUrls: [
          'https://collegeadmissions.uchicago.edu/apply/application/',
          'https://www.uchicago.edu/en/academics/schools-and-divisions',
        ],
      },
      {
        headingEn: 'Four first-year plans (ED I, EA, ED II, RD) & test-optional policy',
        audience: 'domestic',
        bodyEn:
          'UChicago offers first-year applicants four decision plans via the Common App, Coalition Application, or QuestBridge: binding Early Decision I, non-binding Early Action, binding Early Decision II, and Regular Decision (with defined windows to convert an Early Action or Regular Decision file to Early Decision I or II).\n\nFirst-year admission is test-optional for SAT and ACT scores, and UChicago’s distinctive supplemental extended essay prompts play a central role in holistic evaluation. Domestic aid applicants apply through College Aid for no-loan, need-based grant packages.',
        sourceUrls: [
          'https://collegeadmissions.uchicago.edu/apply/application/',
          'https://financialaid.uchicago.edu/undergraduate',
        ],
      },
      {
        headingEn: 'Graduate divisions and professional schools across UChicago',
        bodyEn:
          'Doctoral, master’s and first-professional admissions at the University of Chicago are administered separately by each graduate division and professional school — spanning Physical Sciences, Biological Sciences, Social Sciences, Arts & Humanities, Pritzker Molecular Engineering, Harris Public Policy, Chicago Booth, the Law School, and the Pritzker School of Medicine — with division-specific GRE/GMAT and English-proficiency policies.',
        sourceUrls: ['https://www.uchicago.edu/en/academics/schools-and-divisions'],
      },
      {
        headingEn: 'International students: school-context review, aid & F-1 I-20',
        audience: 'international',
        bodyEn:
          'UChicago reads every first-year application in the context of where you attended secondary school, while classifying non-U.S. citizens/non-permanent residents as international for financial aid. First-year international candidates are eligible for both need-based and merit aid and may self-report scores from any English proficiency exam if they choose (UChicago offers no ESL programme, so strong English fluency must be evident in the file).\n\nAdmitted students requiring visa sponsorship coordinate Form I-20 or DS-2019 issuance after enrollment; verify current F-1/J-1 rules on official U.S. government sources.',
        sourceUrls: [
          'https://collegeadmissions.uchicago.edu/apply/international-applicants/',
          'https://financialaid.uchicago.edu/undergraduate',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the four first-year decision plans at the University of Chicago?',
        answerEn:
          'UChicago offers binding Early Decision I, non-binding Early Action, binding Early Decision II, and non-binding Regular Decision (plus QuestBridge Match for eligible students).',
        sourceUrls: ['https://collegeadmissions.uchicago.edu/apply/application/'],
      },
      {
        questionEn: 'Do first-year international applicants have to submit a formal English test score to UChicago?',
        answerEn:
          'UChicago invites international first-year applicants to self-report scores from any English proficiency exam if helpful, while noting that formal scores are not mandatory when superior English mastery is demonstrated across the application (UChicago offers no ESL track).',
        sourceUrls: ['https://collegeadmissions.uchicago.edu/apply/international-applicants/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['university-of-chicago', 'northwestern-university', 'university-of-illinois-chicago'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'questbridge-national-college-match-explained'],
    sources: [
      { label: 'UChicago College Admissions — Application & Decision Plans', url: 'https://collegeadmissions.uchicago.edu/apply/application/' },
      { label: 'UChicago College Admissions — International Applicants', url: 'https://collegeadmissions.uchicago.edu/apply/international-applicants/' },
      { label: 'UChicago Financial Aid — Undergraduate Aid', url: 'https://financialaid.uchicago.edu/undergraduate' },
      { label: 'University of Chicago — Academic Schools and Divisions', url: 'https://www.uchicago.edu/en/academics/schools-and-divisions' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into UChicago', 'UChicago ED1 ED2 EA RD', 'UChicago test optional', 'UChicago international aid'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-duke',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Duke: Trinity vs Pratt, ED & Aid Guide',
    descriptionEn:
      'Step-by-step guide to Duke University admissions: choosing Trinity College vs Pratt School of Engineering, Early Decision vs Regular Decision, test-optional policy, financial aid and Graduate School.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Trinity College of Arts & Sciences vs Pratt School of Engineering',
        bodyEn:
          'Every undergraduate applicant to Duke University in Durham, North Carolina selects one of two entering schools: Trinity College of Arts & Sciences (liberal arts, natural sciences, computing, economics, public policy via Sanford, and environmental sciences via Nicholas) or the Pratt School of Engineering.\n\nAt the graduate and professional level, Duke’s secular academic divisions span The Graduate School, Fuqua School of Business, Duke Law School, School of Medicine, School of Nursing, Sanford School of Public Policy, and Nicholas School of the Environment.',
        sourceUrls: [
          'https://admissions.duke.edu/apply/',
          'https://duke.edu/academics/',
        ],
      },
      {
        headingEn: 'Domestic Early Decision & Regular Decision, testing and aid',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application or QuestBridge Application under binding Early Decision (early November deadline) or Regular Decision (early January deadline); transfer candidates apply by mid-March through the Duke Transfer Application or Coalition on Scoir.\n\nDuke operates test-optionally for SAT/ACT in the 2026–2027 undergraduate cycle. U.S. citizens and permanent residents complete the FAFSA and CSS Profile to be evaluated for Duke’s need-blind, 100%-demonstrated-need financial aid.',
        sourceUrls: [
          'https://admissions.duke.edu/apply/',
          'https://financialaid.duke.edu/undergraduate-applicants/',
        ],
      },
      {
        headingEn: 'Ph.D., master’s and professional admissions at Duke',
        bodyEn:
          'Research Ph.D. and master’s applications are managed through The Graduate School at Duke (with separate professional admissions offices for Fuqua MBA/MMS, Pratt M.Eng., Duke Law, and Duke Medicine). Departmental GRE policies, English waivers and doctoral fellowship funding are published per programme.',
        sourceUrls: ['https://gradschool.duke.edu/admissions/'],
      },
      {
        headingEn: 'International students: English tests, CSS Profile and F-1 status',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates use the same Common App / QuestBridge rounds and choose Trinity or Pratt; English proficiency scores (TOEFL, IELTS, Duolingo, PTE Academic or Cambridge C1/C2) are recommended for non-native English speakers at the undergraduate level and required unless waived at The Graduate School.\n\nInternational undergraduates requesting need-based financial aid must file the CSS Profile by the round deadline because institutional international aid is limited and competitive. Admitted students receive Form I-20 / DS-2019 sponsorship support — verify current F-1 visa rules on official U.S. government sites.',
        sourceUrls: [
          'https://admissions.duke.edu/apply/',
          'https://financialaid.duke.edu/undergraduate-applicants/',
          'https://gradschool.duke.edu/admissions/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Duke first-year applicants apply to a specific major or to Trinity vs Pratt?',
        answerEn:
          'First-year applicants choose between Trinity College of Arts & Sciences and the Pratt School of Engineering when applying, rather than locking into a binding departmental major on day one.',
        sourceUrls: ['https://admissions.duke.edu/apply/'],
      },
      {
        questionEn: 'Which transfer platforms does Duke accept?',
        answerEn:
          'Transfer candidates apply using either the Duke Transfer Application or the Coalition Application powered by Scoir by the mid-March deadline.',
        sourceUrls: ['https://admissions.duke.edu/apply/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['duke-university', 'university-of-north-carolina-at-chapel-hill', 'north-carolina-state-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'css-profile-explained', 'need-blind-vs-need-aware-admissions'],
    sources: [
      { label: 'Duke Undergraduate Admissions — Apply (First-Year & Transfer)', url: 'https://admissions.duke.edu/apply/' },
      { label: 'Duke University — Academic Schools & Divisions', url: 'https://duke.edu/academics/' },
      { label: 'Duke Karsh Office of Undergraduate Financial Support — Applicants', url: 'https://financialaid.duke.edu/undergraduate-applicants/' },
      { label: 'Duke University — The Graduate School Admissions', url: 'https://gradschool.duke.edu/admissions/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Duke', 'Duke Trinity vs Pratt', 'Duke Early Decision', 'Duke international financial aid'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-northwestern',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Northwestern: Quarter System, ED & Aid',
    descriptionEn:
      'Guide to Northwestern University admissions across six undergraduate schools (Weinberg, McCormick, Medill, Bienen, Communication, SESP), QuestBridge/ED/RD rounds, aid and TGS graduate rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six undergraduate schools and the Evanston/Chicago quarter calendar',
        bodyEn:
          'Northwestern University runs on an academic quarter calendar (enabling double majors, minors and interdisciplinary certificates across schools) and admits undergraduates into six schools: Weinberg College of Arts and Sciences, McCormick School of Engineering and Applied Science, Medill School of Journalism, School of Communication, Bienen School of Music (which includes audition requirements), and the School of Education and Social Policy.',
        sourceUrls: ['https://admissions.northwestern.edu/apply/'],
      },
      {
        headingEn: 'Domestic deadlines (QuestBridge, ED, RD, Transfer) & aid codes',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants apply via the Common Application or QuestBridge across QuestBridge Match (October 1), binding Early Decision (November 1), or Regular Decision (January 4), while transfer candidates have Early Decision (March 1) and Regular Decision (April 1, or January 4 priority for Bienen Music). SAT and ACT scores are optional.\n\nDomestic students requesting need-based financial aid check the aid box on their admission form and submit both the FAFSA (School Code 001739) and the CSS Profile.',
        sourceUrls: [
          'https://admissions.northwestern.edu/apply/',
          'https://undergradaid.northwestern.edu/apply-for-aid/',
        ],
      },
      {
        headingEn: 'The Graduate School (TGS), Kellogg, Pritzker Law and Feinberg MD',
        bodyEn:
          'The Graduate School (TGS) oversees Ph.D. and master’s admissions across more than 70 disciplines — note TGS’s strict rule that you may submit only one application to one TGS programme per academic year, with most departments admitting for fall quarter only. Kellogg MBA, Pritzker Law, Feinberg Medicine and McCormick professional master’s programmes run their own admissions portals.',
        sourceUrls: [
          'https://www.tgs.northwestern.edu/admission/',
          'https://www.tgs.northwestern.edu/admission/international/',
        ],
      },
      {
        headingEn: 'International students: English rules, aid intent at application & F-1',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants whose primary language or secondary instruction was not English submit TOEFL iBT, IELTS, or Duolingo English Test scores, and MUST indicate whether they are applying for institutional financial aid at the time of admission (filing the CSS Profile by the round’s aid deadline). At TGS, graduate applicants without a degree taught in English submit TOEFL or IELTS.\n\nAdmitted students needing F-1 or J-1 sponsorship coordinate Form I-20 / DS-2019 issuance after accepting an offer — always verify current U.S. student visa rules on official `.gov` websites.',
        sourceUrls: [
          'https://undergradaid.northwestern.edu/apply-for-aid/',
          'https://www.tgs.northwestern.edu/admission/international/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply to two Ph.D. or master’s programmes in Northwestern’s Graduate School at once?',
        answerEn:
          'No. Northwestern’s Graduate School (TGS) allows only one application to one TGS programme per academic year; additional TGS submissions are not reviewed.',
        sourceUrls: ['https://www.tgs.northwestern.edu/admission/international/'],
      },
      {
        questionEn: 'Does Northwestern offer Early Decision for transfer applicants as well as first-years?',
        answerEn:
          'Yes. Alongside QuestBridge, First-Year Early Decision and First-Year Regular Decision, Northwestern offers both an Early Decision Transfer round (March 1) and a Regular Decision Transfer round (April 1).',
        sourceUrls: ['https://admissions.northwestern.edu/apply/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['northwestern-university', 'university-of-chicago', 'university-of-illinois-urbana-champaign'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'fafsa-explained-how-to-apply', 'css-profile-explained'],
    sources: [
      { label: 'Northwestern Undergraduate Admissions — Apply & Deadlines', url: 'https://admissions.northwestern.edu/apply/' },
      { label: 'Northwestern Undergraduate Financial Aid — Apply for Aid', url: 'https://undergradaid.northwestern.edu/apply-for-aid/' },
      { label: 'Northwestern University — The Graduate School (TGS) Admissions', url: 'https://www.tgs.northwestern.edu/admission/' },
      { label: 'Northwestern TGS — Admissions & International FAQs', url: 'https://www.tgs.northwestern.edu/admission/international/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Northwestern', 'Northwestern 6 undergraduate schools', 'Northwestern ED transfer', 'Northwestern TGS admissions'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-carnegie-mellon',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Carnegie Mellon: CS, Engineering & Arts',
    descriptionEn:
      'Navigate Carnegie Mellon University admissions in Pittsburgh: college-specific testing rules (CS SAT/ACT requirement vs test-flexible vs Fine Arts), portfolios, domestic aid and no-aid international policy.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Direct-college admission across CS, Engineering, Business and Fine Arts',
        bodyEn:
          'Carnegie Mellon University (CMU) in Pittsburgh admits undergraduates directly into distinct colleges and interdisciplinary programmes — including the Kenneth C. Griffin School of Computer Science, College of Engineering, Mellon College of Science, Tepper School of Business, Dietrich College of Humanities & Social Sciences, and the College of Fine Arts (Architecture, Art, Design, Drama and Music, which carry portfolio or audition requirements).',
        sourceUrls: ['https://www.cmu.edu/admission/admission/apply'],
      },
      {
        headingEn: 'Common App exclusively, college-by-college testing & domestic aid',
        audience: 'domestic',
        bodyEn:
          'CMU accepts the Common Application exclusively. Standardized testing rules depend on the college you select: the Griffin School of Computer Science requires an SAT or ACT score; Engineering, Dietrich, Mellon Science, Information Systems and Tepper Business follow a test-flexible policy (accepting SAT, ACT, AP, IB, A-Level or French Baccalaureate scores); and the College of Fine Arts is test-optional. CMU superscores the SAT but does not superscore the ACT.\n\nCMU meets 100% of demonstrated financial need for U.S. citizens and permanent residents through FAFSA and CSS Profile review.',
        sourceUrls: [
          'https://www.cmu.edu/admission/admission/apply',
          'https://www.cmu.edu/admission/admission/standardized-testing',
          'https://www.cmu.edu/sfs/financial-aid/undergraduate/index.html',
        ],
      },
      {
        headingEn: 'Decentralized master’s and Ph.D. admissions across seven schools',
        bodyEn:
          'Graduate applications at CMU are handled directly by individual departments and schools (such as SCS machine learning/robotics/CS, ECE, Heinz College public policy and information systems, and Tepper MBA) rather than a single university-wide graduate portal.',
        sourceUrls: ['https://www.cmu.edu/graduate/admissions/index.html'],
      },
      {
        headingEn: 'International students: zero undergraduate financial aid & F-1 rules',
        audience: 'international',
        bodyEn:
          'International undergraduates make up roughly one-fifth of CMU’s student body and follow the same Common App deadlines and college-specific testing rules, plus TOEFL, IELTS, Duolingo English Test or Cambridge English scores if English is not their native language.\n\nPlan your budget carefully before applying: Carnegie Mellon states explicitly that non-U.S. citizens/non-permanent residents are not eligible for institutional, federal or state undergraduate financial aid, so international undergraduates must document full funding. Admitted students work with CMU’s Office of International Education for Form I-20 / DS-2019 issuance; verify current F-1 visa rules on official U.S. government portals.',
        sourceUrls: [
          'https://www.cmu.edu/admission/admission/international-applicants',
          'https://www.cmu.edu/sfs/financial-aid/undergraduate/index.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Carnegie Mellon’s School of Computer Science require SAT or ACT scores?',
        answerEn:
          'Yes. The Griffin School of Computer Science requires an SAT or ACT score, whereas most other CMU colleges are test-flexible and the College of Fine Arts is test-optional.',
        sourceUrls: ['https://www.cmu.edu/admission/admission/standardized-testing'],
      },
      {
        questionEn: 'Does Carnegie Mellon offer financial aid to international undergraduates?',
        answerEn:
          'No. Carnegie Mellon states that it does not offer undergraduate financial aid to international students who are neither U.S. citizens nor U.S. permanent residents.',
        sourceUrls: ['https://www.cmu.edu/admission/admission/international-applicants'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat'],
    relatedCollegeSlugs: ['carnegie-mellon-university', 'university-of-pittsburgh', 'georgia-tech'],
    relatedGuideSlugs: ['ms-in-computer-science-usa-admissions', 'direct-admit-and-selective-major-admission-explained', 'need-blind-vs-need-aware-admissions'],
    sources: [
      { label: 'CMU Undergraduate Admission — Apply', url: 'https://www.cmu.edu/admission/admission/apply' },
      { label: 'CMU Undergraduate Admission — Standardized Testing by College', url: 'https://www.cmu.edu/admission/admission/standardized-testing' },
      { label: 'CMU Undergraduate Admission — International Applicants', url: 'https://www.cmu.edu/admission/admission/international-applicants' },
      { label: 'CMU Student Financial Services — Undergraduate Financial Aid', url: 'https://www.cmu.edu/sfs/financial-aid/undergraduate/index.html' },
      { label: 'CMU Office of Graduate and Postdoctoral Affairs — Prospective Students', url: 'https://www.cmu.edu/graduate/admissions/index.html' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Carnegie Mellon', 'CMU School of Computer Science SAT', 'CMU test flexible', 'CMU international students aid'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'stem-majors-deep-dive-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-rice-university',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Rice University: ED Rounds, Aid & Schools',
    descriptionEn:
      'Step-by-step guide to Rice University admissions in Houston: residential college system, ED I / ED II / Regular Decision timelines, portfolio/audition tracks and international requirements.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Academic divisions and Houston’s residential college community',
        bodyEn:
          'Located adjacent to Houston’s Texas Medical Center and Museum District, Rice University combines a residential college system with academic schools spanning the George R. Brown School of Engineering and Computing, Wiess School of Natural Sciences, Virani Undergraduate School of Business, School of Humanities, School of Social Sciences, School of Architecture, and Shepherd School of Music.',
        sourceUrls: [
          'https://admission.rice.edu/apply/first-year-domestic-applicants',
          'https://admission.rice.edu/apply/transfer-applicants',
        ],
      },
      {
        headingEn: 'Domestic plans: Early Decision I & II, Regular Decision & supplements',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year candidates apply via the Common Application (or QuestBridge) under Early Decision I, Early Decision II, or Regular Decision (January 4 deadline), submitting official high school transcripts, counselor and two teacher recommendations, and Rice’s writing supplement. Architecture candidates submit a required portfolio and Shepherd School of Music candidates follow music audition timelines; SAT or ACT submission is recommended within Rice’s holistic review.',
        sourceUrls: ['https://admission.rice.edu/apply/first-year-domestic-applicants'],
      },
      {
        headingEn: 'Transfer and graduate admissions pathways at Rice',
        bodyEn:
          'Undergraduate transfer candidates apply through Rice’s transfer process for fall entry, while master’s, professional MBA (Jones Graduate School of Business) and doctoral Ph.D. candidates apply directly to their respective Rice graduate department with programme-specific deadlines and fellowship consideration.',
        sourceUrls: ['https://admission.rice.edu/apply/transfer-applicants'],
      },
      {
        headingEn: 'International applicants: Financial Statement, English & F-1 I-20',
        audience: 'international',
        bodyEn:
          'International first-year applicants follow the same Early Decision I, Early Decision II and Regular Decision rounds on the Common Application, providing official secondary transcripts in English (or certified translations), counselor and two teacher evaluations, demonstration of English proficiency, and Rice’s International Student Financial Statement.\n\nInternational first-year applicants requesting need-based aid are evaluated on a need-aware basis while Rice meets 100% of demonstrated need for those admitted. Enrolling students coordinate SEVIS Form I-20 sponsorship — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://admission.rice.edu/apply/first-year-international-applicants',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Rice undergraduate programmes require portfolios or auditions?',
        answerEn:
          'Applicants to the Rice School of Architecture must submit a design portfolio, and applicants to the Shepherd School of Music complete music prescreening/audition steps on dedicated timelines.',
        sourceUrls: ['https://admission.rice.edu/apply/first-year-domestic-applicants'],
      },
      {
        questionEn: 'What additional form do international first-year applicants submit to Rice?',
        answerEn:
          'Alongside English-language transcripts and proof of English proficiency, international first-year candidates submit Rice’s International Student Financial Statement.',
        sourceUrls: ['https://admission.rice.edu/apply/first-year-international-applicants'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat'],
    relatedCollegeSlugs: ['rice-university', 'university-of-texas-at-austin', 'university-of-houston'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'questbridge-national-college-match-explained', 'need-blind-vs-need-aware-admissions'],
    sources: [
      { label: 'Rice Office of Admission — First-Year Domestic Applicants', url: 'https://admission.rice.edu/apply/first-year-domestic-applicants' },
      { label: 'Rice Office of Admission — First-Year International Applicants', url: 'https://admission.rice.edu/apply/first-year-international-applicants' },
      { label: 'Rice Office of Admission — Transfer Applicants', url: 'https://admission.rice.edu/apply/transfer-applicants' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Rice University', 'Rice ED1 ED2 Regular Decision', 'Rice international student financial statement', 'Rice Architecture portfolio'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-vanderbilt',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Vanderbilt: ED Rounds, Testing & Aid',
    descriptionEn:
      'Apply to Vanderbilt University in Nashville: Common App/Coalition/QuestBridge rounds, SAT/ACT timeline (optional for 2027–2028, required from fall 2029), Opportunity Vanderbilt aid and international rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four undergraduate schools and Nashville research campus',
        bodyEn:
          'Vanderbilt University in Nashville, Tennessee admits first-year students across its four undergraduate schools — the College of Arts and Science, School of Engineering, Peabody College of education and human development, and Blair School of Music — alongside secular graduate and professional divisions in Graduate Studies, Owen Graduate School of Management, Law, Medicine, and Nursing.',
        sourceUrls: [
          'https://admissions.vanderbilt.edu/apply/first-year-process/',
          'https://gradschool.vanderbilt.edu/admissions/application/',
        ],
      },
      {
        headingEn: 'Domestic plans, fall 2027–2029 testing rule & Opportunity Vanderbilt',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application, Coalition on Scoir, or QuestBridge under binding Early Decision I, binding Early Decision II, or Regular Decision, submitting high school transcripts, a counselor letter and two academic teacher letters. Note Vanderbilt’s published multi-year testing schedule: SAT/ACT scores remain optional for fall 2027 and fall 2028 entry, and will become required starting with fall 2029 entry.\n\nFor U.S. citizens and eligible non-citizens, Vanderbilt is need-blind and meets 100% of demonstrated need without loans through FAFSA and CSS Profile review, alongside signature merit scholarships.',
        sourceUrls: [
          'https://admissions.vanderbilt.edu/apply/first-year-process/',
          'https://www.vanderbilt.edu/financialaid/',
        ],
      },
      {
        headingEn: 'Graduate School Ph.D./master’s and professional admissions',
        bodyEn:
          'Research master’s and Ph.D. applications run through the Vanderbilt Graduate School online portal, while M.D. (AMCAS), J.D. (LSAC), MBA (Owen), M.Ed. (Peabody) and M.S.N. (Nursing) programmes maintain dedicated school admissions timelines.',
        sourceUrls: ['https://gradschool.vanderbilt.edu/admissions/application/'],
      },
      {
        headingEn: 'International students: need-aware first-year aid & transfer rule',
        audience: 'international',
        bodyEn:
          'Vanderbilt offers need-based scholarships to a limited number of first-year international undergraduates on a need-aware basis (reviewing aid-seeking international candidates within the international aid pool). Pay close attention if you are a transfer student: Vanderbilt states that it has zero need-based aid for international transfer applicants, and international transfer applications requesting financial aid are withdrawn upon receipt.\n\nEnrolling international students coordinate SEVIS Form I-20 / DS-2019 sponsorship — verify current F-1 student visa rules on official U.S. government websites before applying.',
        sourceUrls: [
          'https://admissions.vanderbilt.edu/affordability/international-costs-and-finances/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do SAT or ACT scores become mandatory at Vanderbilt?',
        answerEn:
          'Vanderbilt states on its first-year application page that SAT or ACT scores remain optional for fall 2027 and fall 2028 entry and will be required beginning with fall 2029 entry.',
        sourceUrls: ['https://admissions.vanderbilt.edu/apply/first-year-process/'],
      },
      {
        questionEn: 'Can international transfer applicants apply for need-based aid at Vanderbilt?',
        answerEn:
          'No. Vanderbilt offers need-aware aid only to first-year international undergraduates; international transfer applicants are ineligible for need-based aid, and transfer files requesting financial aid are withdrawn upon receipt.',
        sourceUrls: ['https://admissions.vanderbilt.edu/affordability/international-costs-and-finances/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['vanderbilt-university', 'duke-university', 'emory-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'need-blind-vs-need-aware-admissions', 'css-profile-explained'],
    sources: [
      { label: 'Vanderbilt Undergraduate Admissions — First-Year Application Process', url: 'https://admissions.vanderbilt.edu/apply/first-year-process/' },
      { label: 'Vanderbilt Undergraduate Admissions — International Costs and Finances', url: 'https://admissions.vanderbilt.edu/affordability/international-costs-and-finances/' },
      { label: 'Vanderbilt University — Office of Student Financial Aid and Scholarships', url: 'https://www.vanderbilt.edu/financialaid/' },
      { label: 'Vanderbilt Graduate School — Application Process', url: 'https://gradschool.vanderbilt.edu/admissions/application/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Vanderbilt', 'Vanderbilt SAT ACT fall 2029', 'Opportunity Vanderbilt aid', 'Vanderbilt international transfer aid'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-washu',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into WashU: ED, Early Action & Aid Guide',
    descriptionEn:
      'Apply to Washington University in St. Louis: newly added Early Action alongside Early Decision I/II and Regular Decision, undergraduate divisions, financial aid and graduate studies.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Undergraduate divisions and cross-school flexibility in St. Louis',
        bodyEn:
          'Washington University in St. Louis (WashU) admits undergraduates into Arts & Sciences, the McKelvey School of Engineering, Olin Business School, and the Sam Fox School of Design & Visual Arts (Architecture and Art), encouraging students to combine majors and minors across divisions while connecting with WashU’s medical, social work, public health and law schools.',
        sourceUrls: [
          'https://admissions.washu.edu/how-to-apply/first-year-us-applicants/',
          'https://gradstudies.artsci.wustl.edu/admissions',
        ],
      },
      {
        headingEn: 'Domestic first-year rounds: new Early Action plus ED I/II & RD',
        audience: 'domestic',
        bodyEn:
          'Alongside binding Early Decision I, binding Early Decision II, and Regular Decision (plus QuestBridge Match), WashU now offers a non-binding Early Action round for first-year applicants via the Common App or Coalition Application.\n\nU.S. citizen and permanent-resident first-year and transfer students seeking need-based financial aid apply through WashU Financial Aid (FAFSA and CSS Profile), where WashU meets 100% of demonstrated financial need.',
        sourceUrls: [
          'https://admissions.washu.edu/how-to-apply/first-year-us-applicants/',
          'https://financialaid.washu.edu/apply-for-aid/',
        ],
      },
      {
        headingEn: 'Graduate Arts & Sciences, McKelvey, Olin, Law and WashU Medicine',
        bodyEn:
          'Postgraduate admissions at WashU are administered per school — including the Office of Graduate Studies in Arts & Sciences, McKelvey Engineering graduate admissions, Olin Business School, Brown School (social work and public health), WashU Law, and Washington University School of Medicine.',
        sourceUrls: ['https://gradstudies.artsci.wustl.edu/admissions'],
      },
      {
        headingEn: 'International first-year & transfer applicants, aid and F-1 visa',
        audience: 'international',
        bodyEn:
          'Citizens of countries outside the United States who will study on a temporary visa apply through the same Early Decision, Early Action, and Regular Decision rounds, submitting official secondary transcripts and English-proficiency scores where required.\n\nWashU publishes dedicated need-based aid application instructions for international first-year and transfer students on its Financial Aid portal — check deadlines early before applying, and confirm current F-1 Form I-20 and visa requirements on official U.S. government websites.',
        sourceUrls: [
          'https://admissions.washu.edu/how-to-apply/first-year-international-applicants/',
          'https://financialaid.washu.edu/apply-for-aid/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does WashU offer non-binding Early Action as well as Early Decision?',
        answerEn:
          'Yes. WashU has added a non-binding Early Action option alongside its binding Early Decision rounds and Regular Decision for both domestic and international first-year applicants.',
        sourceUrls: ['https://admissions.washu.edu/how-to-apply/first-year-us-applicants/'],
      },
      {
        questionEn: 'Who counts as a first-year international applicant at WashU?',
        answerEn:
          'WashU classifies non-U.S. citizens/non-permanent residents who will study in the United States on a temporary visa and have never enrolled full-time in an undergraduate degree programme as first-year international applicants.',
        sourceUrls: ['https://admissions.washu.edu/how-to-apply/first-year-international-applicants/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['washington-university-in-st-louis', 'northwestern-university', 'vanderbilt-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'common-app-vs-coalition-app', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'WashU Undergraduate Admissions — First-Year U.S. Applicants', url: 'https://admissions.washu.edu/how-to-apply/first-year-us-applicants/' },
      { label: 'WashU Undergraduate Admissions — First-Year International Applicants', url: 'https://admissions.washu.edu/how-to-apply/first-year-international-applicants/' },
      { label: 'WashU Financial Aid — Apply for Aid', url: 'https://financialaid.washu.edu/apply-for-aid/' },
      { label: 'WashU Office of Graduate Studies in Arts & Sciences — Admissions', url: 'https://gradstudies.artsci.wustl.edu/admissions' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into WashU', 'WashU Early Action vs Early Decision', 'Washington University in St Louis admissions', 'WashU international aid'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-georgetown',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Georgetown: Early Action, Schools & Aid',
    descriptionEn:
      'Step-by-step guide to Georgetown University admissions in Washington, D.C.: Georgetown App vs Common App, restrictive non-binding Early Action, SAT/ACT rules, aid and graduate schools.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Direct entry into undergraduate schools in Washington, D.C.',
        bodyEn:
          'Located in Washington, D.C., Georgetown University requires first-year candidates to apply directly to one of its undergraduate schools — including Georgetown College of Arts & Sciences, the Walsh School of Foreign Service, the McDonough School of Business, the School of Health, the School of Nursing, or the joint business-global affairs track.',
        sourceUrls: ['https://uadmissions.georgetown.edu/apply/first-year-applicants/'],
      },
      {
        headingEn: 'Georgetown App or Common App, non-binding Early Action & aid',
        audience: 'domestic',
        bodyEn:
          'First-year applicants apply using either the Georgetown Application or the Common Application across two rounds: non-binding Early Action (November 1) or Regular Decision (January 1). Under Georgetown’s Early Action policy, Early Action candidates may not concurrently apply to binding Early Decision programmes elsewhere. Check Georgetown’s SAT/ACT testing requirement carefully, as Georgetown maintains mandatory standardized testing for U.S.-schooled applicants.\n\nU.S. citizens and permanent residents are reviewed need-blind and file the FAFSA and CSS Profile (recommended priority deadline February 1) for 100%-demonstrated-need aid.',
        sourceUrls: [
          'https://uadmissions.georgetown.edu/apply/first-year-applicants/',
          'https://finaid.georgetown.edu/how-to-apply/',
        ],
      },
      {
        headingEn: 'Policy, foreign service, business, law and medical graduate study',
        bodyEn:
          'Graduate and professional admissions at Georgetown span the Graduate School of Arts & Sciences, Walsh School of Foreign Service master’s degrees, McCourt School of Public Policy, McDonough School of Business, Georgetown Law (Capitol Hill campus), and School of Medicine, each operating its own application portal and deadlines.',
        sourceUrls: ['https://www.georgetown.edu/admissions/graduate-admissions/'],
      },
      {
        headingEn: 'International students: school-context review, limited aid & F-1',
        audience: 'international',
        bodyEn:
          'International undergraduates follow the same November 1 Early Action and January 1 Regular Decision deadlines and are evaluated within the context of their secondary school curriculum; Georgetown notes that citizenship itself does not alter academic review, though institutional need-based scholarships for international students are limited (via CSS Profile). Check Georgetown’s international testing exception rules if SAT/ACT centres are unavailable in your country.\n\nAdmitted students requiring F-1 or J-1 status coordinate Form I-20 / DS-2019 sponsorship after enrollment — always verify current U.S. visa rules on official `.gov` websites.',
        sourceUrls: [
          'https://uadmissions.georgetown.edu/apply/international-applicants/',
          'https://finaid.georgetown.edu/how-to-apply/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Georgetown now accept the Common Application as well as the Georgetown Application?',
        answerEn:
          'Yes. Georgetown’s first-year admissions page confirms that applicants may apply using either the Georgetown Application or the Common Application for Early Action (November 1) or Regular Decision (January 1).',
        sourceUrls: ['https://uadmissions.georgetown.edu/apply/first-year-applicants/'],
      },
      {
        questionEn: 'Is Georgetown’s Early Action round binding?',
        answerEn:
          'No. Georgetown’s Early Action plan is non-binding (giving admitted students until May 1 to decide), though Early Action applicants may not simultaneously apply to binding Early Decision plans at other institutions.',
        sourceUrls: ['https://uadmissions.georgetown.edu/apply/first-year-applicants/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['georgetown-university', 'university-of-pennsylvania', 'duke-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'fafsa-explained-how-to-apply', 'css-profile-explained'],
    sources: [
      { label: 'Georgetown Undergraduate Admissions — First-Year Applicants', url: 'https://uadmissions.georgetown.edu/apply/first-year-applicants/' },
      { label: 'Georgetown Undergraduate Admissions — International Applicants', url: 'https://uadmissions.georgetown.edu/apply/international-applicants/' },
      { label: 'Georgetown Office of Student Financial Aid — How to Apply', url: 'https://finaid.georgetown.edu/how-to-apply/' },
      { label: 'Georgetown University — Graduate Admissions Overview', url: 'https://www.georgetown.edu/admissions/graduate-admissions/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Georgetown', 'Georgetown Early Action policy', 'Georgetown Common App', 'Walsh School of Foreign Service admissions'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-emory',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Emory: Emory vs Oxford College & Aid',
    descriptionEn:
      'Guide to Emory University admissions in Atlanta: applying to Emory College, Oxford College or both, test-optional review, business/nursing progression, financial aid and Laney Graduate School.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Two distinct first-year entry points: Emory College and Oxford College',
        bodyEn:
          'Uniquely among major U.S. research universities, Emory University lets first-year applicants apply to Emory College of Arts and Sciences (on the main Atlanta campus), Oxford College (an intensive two-year liberal-arts campus 38 miles east where all students transition to Atlanta as juniors), or both simultaneously on one application — before continuing in Arts & Sciences or transitioning into Goizueta Business School or the Nell Hodgson Woodruff School of Nursing.',
        sourceUrls: [
          'https://apply.emory.edu/apply/first-year',
          'https://apply.emory.edu/financial-aid/apply.html',
        ],
      },
      {
        headingEn: 'Domestic plans (ED I, ED II, RD), test-optional rule & aid forms',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application or QuestBridge across binding Early Decision I, binding Early Decision II, or Regular Decision (with an earlier November deadline for Emory Scholars merit consideration). Emory remains test-optional for SAT and ACT in the 2026–2027 cycle.\n\nDomestic undergraduates in Emory College, Oxford College, Goizueta Business, or Nursing submit both the FAFSA and CSS Profile plus tax records to qualify for 100%-demonstrated-need institutional aid.',
        sourceUrls: [
          'https://apply.emory.edu/apply/first-year',
          'https://apply.emory.edu/financial-aid/apply.html',
        ],
      },
      {
        headingEn: 'Laney Graduate School, Rollins Public Health, Goizueta, Law & MD',
        bodyEn:
          'The Laney Graduate School administers more than 40 doctoral and master’s programmes across biomedical sciences, natural sciences, data/technology, humanities and social sciences (honoring the Council of Graduate Schools April 15 funding resolution), alongside Rollins School of Public Health, Goizueta MBA, Emory Law, and Emory School of Medicine.',
        sourceUrls: ['https://gs.emory.edu/admissions/index.html'],
      },
      {
        headingEn: 'International students: English fluency, financial certification & F-1',
        audience: 'international',
        bodyEn:
          'International first-year candidates complete the same Common App / QuestBridge rounds (choosing Emory College, Oxford College, or both) and additionally submit proof of English proficiency (TOEFL, IELTS, or Duolingo English Test unless exempted) plus Emory’s financial certification documentation (or CSS Profile if applying for limited need-aware international aid).\n\nEnrolling students coordinate SEVIS Form I-20 / DS-2019 sponsorship after admission — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://apply.emory.edu/apply/international',
          'https://apply.emory.edu/financial-aid/apply.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply to both Emory College and Oxford College with one application?',
        answerEn:
          'Yes. First-year applicants can choose Emory College in Atlanta, Oxford College in Oxford, Georgia, or both on the same application for separate admission decisions.',
        sourceUrls: ['https://apply.emory.edu/apply/first-year'],
      },
      {
        questionEn: 'Are SAT or ACT scores required at Emory for the 2026–2027 cycle?',
        answerEn:
          'No. Emory’s first-year holistic review is test-optional for SAT and ACT scores in the 2026–2027 cycle, emphasizing secondary course rigor and classroom grades.',
        sourceUrls: ['https://apply.emory.edu/apply/first-year'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['emory-university', 'georgia-tech', 'morehouse-school-of-medicine'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'fafsa-explained-how-to-apply', 'mph-admissions-and-funding-usa'],
    sources: [
      { label: 'Emory Undergraduate Admissions — First-Year Applicants', url: 'https://apply.emory.edu/apply/first-year' },
      { label: 'Emory Undergraduate Admissions — International Applicants', url: 'https://apply.emory.edu/apply/international' },
      { label: 'Emory Office of Financial Aid — Apply for Financial Aid', url: 'https://apply.emory.edu/financial-aid/apply.html' },
      { label: 'Emory University — Laney Graduate School Admissions', url: 'https://gs.emory.edu/admissions/index.html' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Emory', 'Emory College vs Oxford College', 'Emory Scholars deadline', 'Laney Graduate School admissions'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-tufts',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Tufts: ED Rounds, Tuition Pact & Grad',
    descriptionEn:
      'Step-by-step guide to Tufts University admissions: Arts & Sciences, Engineering and SMFA BFA tracks, ED I / ED II / Regular Decision, Tufts Tuition Pact ($150k U.S. threshold) and Fletcher/clinical schools.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Arts & Sciences, School of Engineering and SMFA at Tufts',
        bodyEn:
          'Straddling Medford/Somerville and Boston, Massachusetts, Tufts University admits undergraduates into the School of Arts and Sciences, the School of Engineering, or the School of the Museum of Fine Arts at Tufts (SMFA BFA and five-year combined degree), alongside graduate and professional divisions including The Fletcher School (global affairs), Medicine, Dental Medicine, Friedman Nutrition, and Cummings Veterinary Medicine.',
        sourceUrls: [
          'https://admissions.tufts.edu/apply/first-year-students/',
          'https://asegrad.tufts.edu/admissions',
        ],
      },
      {
        headingEn: 'Domestic plans (ED I, ED II, RD), test-optional & Tuition Pact',
        audience: 'domestic',
        bodyEn:
          'Tufts accepts the Common App, Coalition on Scoir, and QuestBridge with no platform preference across binding Early Decision I, binding Early Decision II, and Regular Decision, and remains test-optional for SAT/ACT.\n\nTufts meets 100% of demonstrated need for all admitted undergraduates, and under the Tufts Tuition Pact (beginning fall 2026 entry), U.S. undergraduates from families with annual income below $150,000 and typical assets attend tuition-free via FAFSA, CSS Profile and IDOC verification.',
        sourceUrls: [
          'https://admissions.tufts.edu/apply/first-year-students/',
          'https://admissions.tufts.edu/tuition-and-aid/applying-for-aid/',
        ],
      },
      {
        headingEn: 'Graduate Arts & Sciences, Engineering, Fletcher & health schools',
        bodyEn:
          'Master’s and doctoral applications in Arts & Sciences and Engineering run through the ASE Graduate Admissions portal, while Fletcher (MALD/MIB/Ph.D.), Tufts Medical (AMCAS), Tufts Dental (AADSAS), and Cummings Veterinary Medicine (VMCAS) manage separate professional admissions cycles.',
        sourceUrls: ['https://asegrad.tufts.edu/admissions'],
      },
      {
        headingEn: 'International students: mandatory aid election on day one & F-1',
        audience: 'international',
        bodyEn:
          'International first-year candidates apply through the same ED I, ED II and RD rounds (submitting TOEFL iBT, IELTS Academic or Duolingo English Test scores where required) and Tufts meets 100% of demonstrated need for every admitted international student — HOWEVER, Tufts states a critical rule: if you do not indicate intent to apply for financial aid on your initial admission application, you cannot apply for institutional aid in later undergraduate years.\n\nAdmitted students coordinate Form I-20 / DS-2019 sponsorship through the Tufts International Center; verify current F-1 visa rules on official U.S. government sites.',
        sourceUrls: [
          'https://admissions.tufts.edu/tuition-and-aid/applying-for-aid/',
          'https://asegrad.tufts.edu/admissions',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Tufts Tuition Pact for U.S. undergraduates?',
        answerEn:
          'Starting with the fall 2026 entering class, U.S. undergraduates whose annual family income is under $150,000 (with typical assets) attend Tufts tuition-free under its 100%-demonstrated-need financial aid policy.',
        sourceUrls: ['https://admissions.tufts.edu/tuition-and-aid/applying-for-aid/'],
      },
      {
        questionEn: 'Can an international student skip financial aid when applying to Tufts and request it in year two?',
        answerEn:
          'No. Tufts requires applicants who need institutional aid to indicate financial aid intent on their admission application; students who do not apply for aid at admission are ineligible in subsequent years (absent rare, documented unforeseen family hardship).',
        sourceUrls: ['https://admissions.tufts.edu/tuition-and-aid/applying-for-aid/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'mcat', 'dat'],
    relatedCollegeSlugs: ['tufts-university', 'boston-university', 'northeastern-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'need-blind-vs-need-aware-admissions', 'veterinary-and-optometry-school-admissions-usa'],
    sources: [
      { label: 'Tufts Undergraduate Admissions — Applying to Tufts (First-Year)', url: 'https://admissions.tufts.edu/apply/first-year-students/' },
      { label: 'Tufts Undergraduate Admissions — Applying for Aid & Tufts Tuition Pact', url: 'https://admissions.tufts.edu/tuition-and-aid/applying-for-aid/' },
      { label: 'Tufts Graduate School of Arts & Sciences and Engineering — Admissions', url: 'https://asegrad.tufts.edu/admissions' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into Tufts', 'Tufts Tuition Pact 150000', 'Tufts ED1 ED2', 'SMFA at Tufts admissions'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-georgia-tech',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Georgia Tech: EA1/EA2, SAT/ACT & Computing',
    descriptionEn:
      'Step-by-step guide to Georgia Institute of Technology admissions in Atlanta: Georgia Early Action 1 vs non-Georgia Early Action 2, mandatory SAT/ACT, USG English rules and graduate programmes.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six colleges led by Engineering, Computing and Scheller Business',
        bodyEn:
          'In midtown Atlanta, the Georgia Institute of Technology (Georgia Tech) organizes bachelor’s, master’s and doctoral education across six colleges: the College of Engineering, College of Computing, College of Sciences, Scheller College of Business, College of Design, and Ivan Allen College of Liberal Arts.',
        sourceUrls: [
          'https://www.gatech.edu/academics/colleges-and-schools',
          'https://admission.gatech.edu/first-year',
        ],
      },
      {
        headingEn: 'Domestic Early Action 1 (GA) vs Early Action 2, SAT/ACT & HOPE/Zell',
        audience: 'domestic',
        bodyEn:
          'Georgia Tech splits non-binding Early Action by high school location: Early Action 1 serves Georgia students, Early Action 2 serves non-Georgia applicants, and Regular Decision serves all applicants via the Common Application. Under University System of Georgia rules, every first-year applicant must submit at least one SAT or ACT score (self-reported scores are accepted during review, and optional ACT Writing / SAT Essay are not required).\n\nEligible Georgia residents pair the FAFSA with Georgia’s GSFAPPS form for HOPE and Zell Miller Scholarship consideration alongside institutional aid.',
        sourceUrls: [
          'https://admission.gatech.edu/first-year',
          'https://admission.gatech.edu/first-year/standardized-tests',
        ],
      },
      {
        headingEn: 'On-campus and online master’s & Ph.D. admissions at Tech',
        bodyEn:
          'Graduate Education at Georgia Tech administers research Ph.D. and master’s admissions across Atlanta, global instructional sites and online degrees (including OMSCS, OMSA and OMS Cybersecurity). Note Tech’s strict graduate English proficiency rule: non-exempt international graduate candidates must submit TOEFL iBT or IELTS Academic — Duolingo and PTE are not accepted.',
        sourceUrls: [
          'https://grad.gatech.edu/admissions',
          'https://grad.gatech.edu/english-proficiency',
        ],
      },
      {
        headingEn: 'International students: school-location context, no DET & F-1 I-20',
        audience: 'international',
        bodyEn:
          'Georgia Tech evaluates first-year applications within the geographic context of the secondary school attended (regardless of passport) and requires SAT or ACT scores from all international first-year applicants. Pay close attention to English proficiency: international undergraduates must satisfy a University System of Georgia approved method, and the Duolingo English Test does not meet USG requirements (an optional unscripted video interview may also be submitted).\n\nAs a public state institute, Tech does not offer need-based financial aid to non-U.S. citizens/non-permanent residents. Admitted students receive Form I-20 / DS-2019 guidance; verify current F-1 visa regulations on official U.S. government portals.',
        sourceUrls: [
          'https://admission.gatech.edu/international/first-year',
          'https://admission.gatech.edu/first-year/standardized-tests',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Georgia Tech accept the Duolingo English Test for undergraduate or graduate admission?',
        answerEn:
          'No. Neither undergraduate admission (under University System of Georgia policy) nor Graduate Education at Georgia Tech accepts the Duolingo English Test to satisfy English proficiency.',
        sourceUrls: [
          'https://admission.gatech.edu/international/first-year',
          'https://grad.gatech.edu/english-proficiency',
        ],
      },
      {
        questionEn: 'Are SAT or ACT scores mandatory at Georgia Tech?',
        answerEn:
          'Yes. Every first-year applicant — domestic and international — must submit at least one SAT or ACT result for an application to be complete.',
        sourceUrls: ['https://admission.gatech.edu/first-year/standardized-tests'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'gre', 'gmat'],
    relatedCollegeSlugs: ['georgia-tech', 'emory-university', 'carnegie-mellon-university'],
    relatedGuideSlugs: ['in-state-vs-out-of-state-admission-and-tuition', 'ms-in-computer-science-usa-admissions', 'early-decision-vs-early-action-explained'],
    sources: [
      { label: 'Georgia Tech — Colleges and Schools', url: 'https://www.gatech.edu/academics/colleges-and-schools' },
      { label: 'Georgia Tech Undergraduate Admission — First-Year Admission', url: 'https://admission.gatech.edu/first-year' },
      { label: 'Georgia Tech Undergraduate Admission — Standardized Tests Policy', url: 'https://admission.gatech.edu/first-year/standardized-tests' },
      { label: 'Georgia Tech Undergraduate Admission — International First-Year', url: 'https://admission.gatech.edu/international/first-year' },
      { label: 'Georgia Tech Graduate Education — Admissions', url: 'https://grad.gatech.edu/admissions' },
      { label: 'Georgia Tech Graduate Education — English Proficiency Requirements', url: 'https://grad.gatech.edu/english-proficiency' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Georgia Tech', 'Georgia Tech EA1 vs EA2', 'Georgia Tech SAT requirement', 'Georgia Tech Duolingo policy'],
    tags: ['us-admissions', 'us-public-university-admissions', 'stem-majors-deep-dive-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-uc-san-diego',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into UC San Diego: Eight Colleges, Majors & PIQs',
    descriptionEn:
      'Apply to UC San Diego: ranking the eight residential colleges, selective Jacobs Engineering and Halıcıoğlu Data Science majors, test-free review, Scripps/Rady graduate tracks and international rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ranking UC San Diego’s undergraduate colleges alongside your major',
        bodyEn:
          'When applying to the University of California, San Diego (UCSD) in La Jolla, first-year and transfer candidates rank UCSD’s undergraduate residential colleges in order of preference. Your residential college determines general-education breadth and housing community — any major in Jacobs Engineering, Biological Sciences, Halıcıoğlu Data Science and Computing, Physical Sciences, Social Sciences or Arts and Humanities can be paired with any UCSD college.',
        sourceUrls: [
          'https://admissions.ucsd.edu/first-year/application-requirements.html',
          'https://ucsd.edu/academics/',
        ],
      },
      {
        headingEn: 'Domestic UC Nov 30 filing, selective majors, test-free & Cal Grant',
        audience: 'domestic',
        bodyEn:
          'First-year and transfer candidates apply through the UC Application during the autumn filing window (closing November 30), completing UC’s A-G college-preparatory subjects (at least 11 of 15 finished before grade 12) and four Personal Insight Questions. UCSD does not consider SAT or ACT scores in admissions.\n\nIf you choose a capped/selective major (such as engineering, computer science, data science or biological sciences), list an uncapped alternate major on the UC form because admission to the campus does not guarantee direct entry into a selective major. California residents file the FAFSA or California Dream Act Application for Cal Grant and Blue and Gold Opportunity Plan consideration.',
        sourceUrls: ['https://admissions.ucsd.edu/first-year/application-requirements.html'],
      },
      {
        headingEn: 'Scripps Oceanography, Rady, GPS, Jacobs, Pharmacy & Medicine',
        bodyEn:
          'Postgraduate admissions run through UCSD’s Division of Graduate Education and Postdoctoral Affairs across 100+ degrees — including Scripps Institution of Oceanography, Rady School of Management, School of Global Policy and Strategy, Wertheim Public Health, Skaggs School of Pharmacy, and UCSD School of Medicine.',
        sourceUrls: [
          'https://grad.ucsd.edu/admissions/requirements/index.html',
          'https://ucsd.edu/academics/',
        ],
      },
      {
        headingEn: 'International students: un-converted grades, English & F-1 I-20',
        audience: 'international',
        bodyEn:
          'UCSD instructs international applicants to report secondary grades exactly as printed on home-country academic records — never convert grades to a 4.0 GPA yourself. Non-native English speakers demonstrate proficiency via TOEFL, IELTS, Duolingo English Test, or qualifying AP/IB English scores at the undergraduate level (and TOEFL, IELTS, DET or PTE Academic for graduate admission).\n\nNon-resident undergraduates pay UC Nonresident Supplemental Tuition without institutional need-based aid. Enrolling students request Form I-20 / DS-2019 through the International Students & Programs Office; verify current F-1 visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://admissions.ucsd.edu/international/index.html',
          'https://grad.ucsd.edu/admissions/requirements/international-students/english-proficiency.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does my choice of residential college at UC San Diego restrict my major?',
        answerEn:
          'No. Students in any UCSD undergraduate residential college can pursue any academic major; college rankings affect general-education curriculum and campus residence rather than major eligibility.',
        sourceUrls: ['https://admissions.ucsd.edu/first-year/application-requirements.html'],
      },
      {
        questionEn: 'Should international applicants convert home-country marks to a U.S. GPA on the UC form?',
        answerEn:
          'No. UCSD explicitly instructs international candidates to enter grades and marks exactly as shown on their official transcripts so admissions evaluators can assess them under that country’s grading scale.',
        sourceUrls: ['https://admissions.ucsd.edu/international/index.html'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'gre', 'gmat', 'mcat'],
    relatedCollegeSlugs: ['uc-san-diego', 'ucla', 'uc-berkeley'],
    relatedGuideSlugs: ['ucla-first-year-admissions', 'uc-berkeley-first-year-admissions', 'direct-admit-and-selective-major-admission-explained'],
    sources: [
      { label: 'UC San Diego — Academic Schools & Divisions', url: 'https://ucsd.edu/academics/' },
      { label: 'UCSD Undergraduate Admissions — First-Year Application Requirements', url: 'https://admissions.ucsd.edu/first-year/application-requirements.html' },
      { label: 'UCSD Undergraduate Admissions — International Students', url: 'https://admissions.ucsd.edu/international/index.html' },
      { label: 'UCSD Graduate Division — Admissions Requirements', url: 'https://grad.ucsd.edu/admissions/requirements/index.html' },
      { label: 'UCSD Graduate Division — International English Proficiency', url: 'https://grad.ucsd.edu/admissions/requirements/international-students/english-proficiency.html' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into UC San Diego', 'UCSD college ranking', 'UCSD selective majors', 'UCSD international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-uc-davis',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into UC Davis: A-G, TAG Transfer, Vet & Grad',
    descriptionEn:
      'Step-by-step guide to UC Davis admissions across its four undergraduate colleges, California Community College TAG pathway, Weill Veterinary Medicine and international requirements.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four undergraduate colleges and six professional schools in Davis',
        bodyEn:
          'Set just west of Sacramento, the University of California, Davis organizes undergraduate majors across four colleges — Agricultural and Environmental Sciences, Biological Sciences, Engineering, and Letters and Science — alongside six graduate and professional schools including the Weill School of Veterinary Medicine, School of Medicine, School of Law, Nursing, Education, and Graduate School of Management.',
        sourceUrls: [
          'https://www.ucdavis.edu/academics/colleges-and-schools',
          'https://www.ucdavis.edu/admissions/undergraduate/first-year',
        ],
      },
      {
        headingEn: 'Domestic first-year review, California TAG transfers & state aid',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year applicants submit the test-free UC Application (October–November filing period) with A-G coursework and four Personal Insight Questions. For transfer students attending a California Community College, UC Davis participates in the UC Transfer Admission Guarantee (TAG) for eligible non-excluded majors when TAG GPA and course sequences are met in September.\n\nIn-state students submit the FAFSA or California Dream Act Application by California’s priority spring deadline for Cal Grant, Middle Class Scholarship and UC institutional grants.',
        sourceUrls: ['https://www.ucdavis.edu/admissions/undergraduate/first-year'],
      },
      {
        headingEn: 'Veterinary medicine (DVM), health, law and graduate studies',
        bodyEn:
          'Doctor of Veterinary Medicine (DVM) applicants apply through VMCAS to the UC Davis Weill School of Veterinary Medicine, M.D. candidates through AMCAS, J.D. candidates through LSAC, MBA candidates through the Graduate School of Management, and M.S./Ph.D. research candidates through UC Davis Graduate Studies.',
        sourceUrls: ['https://www.ucdavis.edu/academics/colleges-and-schools'],
      },
      {
        headingEn: 'International first-year vs transfer boundary, English & F-1 I-20',
        audience: 'international',
        bodyEn:
          'UC Davis enforces a strict first-year vs transfer rule for international students: if you enroll in any university or college coursework after graduating secondary school, you must apply as a transfer applicant and disclose that record. International first-year candidates satisfy UC English-language proficiency via TOEFL iBT, IELTS Academic, Duolingo English Test, or qualifying AP/IB English results.\n\nInternational undergraduates pay Nonresident Supplemental Tuition and must verify full funding for Services for International Students and Scholars (SISS) Form I-20 issuance; check current F-1 visa regulations on official U.S. government websites.',
        sourceUrls: [
          'https://www.ucdavis.edu/admissions/undergraduate/international',
          'https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/english-language-proficiency.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UC Davis participate in the UC Transfer Admission Guarantee (TAG)?',
        answerEn:
          'Yes. Eligible California Community College students can secure guaranteed transfer admission to participating UC Davis majors through the September TAG filing window before submitting the November UC Application.',
        sourceUrls: ['https://www.ucdavis.edu/admissions/undergraduate/first-year'],
      },
      {
        questionEn: 'If I took one semester at a university outside the U.S. after high school, am I a first-year at UC Davis?',
        answerEn:
          'No. UC Davis states that completing any post-secondary college or university coursework after secondary graduation requires applying as a transfer student and reporting all post-secondary transcripts.',
        sourceUrls: ['https://www.ucdavis.edu/admissions/undergraduate/international'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['uc-davis', 'uc-berkeley', 'uc-san-diego'],
    relatedGuideSlugs: ['uc-transfer-admission-guarantee-tag-explained', 'veterinary-and-optometry-school-admissions-usa', 'uc-berkeley-first-year-admissions'],
    sources: [
      { label: 'UC Davis — Colleges and Schools', url: 'https://www.ucdavis.edu/academics/colleges-and-schools' },
      { label: 'UC Davis — First-Year Undergraduate Admission', url: 'https://www.ucdavis.edu/admissions/undergraduate/first-year' },
      { label: 'UC Davis — International Undergraduate Admission', url: 'https://www.ucdavis.edu/admissions/undergraduate/international' },
      { label: 'UC Admissions — First-Year English Language Proficiency', url: 'https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/english-language-proficiency.html' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into UC Davis', 'UC Davis TAG transfer', 'UC Davis Veterinary Medicine admissions', 'UC Davis international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-uc-irvine',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into UC Irvine: CS/Engineering, TAG & Grad Guide',
    descriptionEn:
      'Navigate UC Irvine admissions across 15 schools (including the standalone Bren School of Information & Computer Sciences), test-free scholarship/admission review, TAG and Graduate Division rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Fifteen schools including a standalone Computing school in Orange County',
        bodyEn:
          'Unlike many universities that house computing inside engineering or arts, the University of California, Irvine (UCI) operates a standalone Donald Bren School of Information and Computer Sciences alongside the Samueli School of Engineering, Charlie Dunlop Biological Sciences, Paul Merage Business, Sue & Bill Gross Nursing, Physical Sciences, Social Sciences, Humanities, Arts, Law, and Medicine.',
        sourceUrls: [
          'https://uci.edu/academics/schools-and-units.php',
          'https://admissions.uci.edu/apply/first-year-students/index.php',
        ],
      },
      {
        headingEn: 'Domestic UC review, test-free scholarships, Dance/Music & TAG',
        audience: 'domestic',
        bodyEn:
          'UCI admits first-year applicants by major through the November 30 UC Application using A-G coursework, unweighted/weighted UC GPA, Personal Insight Questions and extracurricular context; SAT and ACT scores are not used for either admission or scholarship selection. Dance and Music majors carry additional audition requirements, and eligible California Community College students can use UCI’s Transfer Admission Guarantee (TAG) in non-excluded majors.\n\nCalifornia residents file the FAFSA or California Dream Act Application for state and UC grant packages.',
        sourceUrls: ['https://admissions.uci.edu/apply/first-year-students/index.php'],
      },
      {
        headingEn: 'Over 120 Graduate Division programmes & single-level rule',
        bodyEn:
          'UCI’s Graduate Division manages applications to more than 120 master’s and doctoral programmes (separate from J.D. Law and M.D. Medicine). Keep UCI’s Graduate Division rule in mind before applying: candidates cannot apply simultaneously to both the Master’s and Ph.D. degree levels within the same academic programme.',
        sourceUrls: ['https://grad.uci.edu/admissions/'],
      },
      {
        headingEn: 'International students: undergrad vs grad English tests & I-20',
        audience: 'international',
        bodyEn:
          'Undergraduate international candidates demonstrate English proficiency via TOEFL, IELTS, Duolingo English Test, or qualifying AP/IB/SAT/ACT English subscores; at the Graduate Division level, non-exempt international applicants submit TOEFL or IELTS scores.\n\nInternational undergraduates pay UC Nonresident Supplemental Tuition without state/federal need-based aid and submit financial documentation to UCI’s International Center for Form I-20 / DS-2019 sponsorship — verify current F-1 visa rules on official U.S. government sites.',
        sourceUrls: [
          'https://admissions.uci.edu/apply/international-students.php',
          'https://grad.uci.edu/admissions/information-for-international-applicants/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UC Irvine consider SAT or ACT scores for merit scholarships?',
        answerEn:
          'No. UCI states that SAT and ACT scores are not considered for either undergraduate admission decisions or scholarship selection.',
        sourceUrls: ['https://admissions.uci.edu/apply/first-year-students/index.php'],
      },
      {
        questionEn: 'Can I apply to both the M.S. and Ph.D. in the same UCI department?',
        answerEn:
          'No. UCI’s Graduate Division specifies that applicants cannot apply to different degree levels (Master’s and Ph.D.) within the same graduate programme in one cycle.',
        sourceUrls: ['https://grad.uci.edu/admissions/'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['uc-irvine', 'ucla', 'uc-san-diego'],
    relatedGuideSlugs: ['uc-transfer-admission-guarantee-tag-explained', 'ucla-first-year-admissions', 'ms-in-computer-science-usa-admissions'],
    sources: [
      { label: 'UC Irvine — 15 Academic Schools and Units', url: 'https://uci.edu/academics/schools-and-units.php' },
      { label: 'UCI Office of Undergraduate Admissions — First-Year Students', url: 'https://admissions.uci.edu/apply/first-year-students/index.php' },
      { label: 'UCI Office of Undergraduate Admissions — International Students', url: 'https://admissions.uci.edu/apply/international-students.php' },
      { label: 'UCI Graduate Division — Applying to UCI', url: 'https://grad.uci.edu/admissions/' },
      { label: 'UCI Graduate Division — Information for International Applicants', url: 'https://grad.uci.edu/admissions/information-for-international-applicants/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into UC Irvine', 'UCI Bren School Computer Science', 'UCI TAG transfer', 'UCI Graduate Division admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-uc-santa-barbara',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into UC Santa Barbara: Letters, Engineering & CCS',
    descriptionEn:
      'Apply to UC Santa Barbara across Letters & Science, Mehrabian Engineering and the College of Creative Studies (CCS), plus international English minimums and Bren/Gevirtz graduate tracks.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Letters & Science, Mehrabian Engineering and Creative Studies (CCS)',
        bodyEn:
          'On California’s central coast, the University of California, Santa Barbara (UCSB) admits undergraduates into three distinct colleges: the large College of Letters & Science, the selective Robert Mehrabian College of Engineering (where major capacity is tight and changing into engineering later is severely restricted), and the specialized College of Creative Studies (CCS — an intensive studio/research college for advanced undergraduates that requires a separate CCS supplemental application alongside the UC form).',
        sourceUrls: [
          'https://www.ucsb.edu/academics',
          'https://admissions.sa.ucsb.edu/freshman',
        ],
      },
      {
        headingEn: 'Domestic UC application, pre-majors, TAG & California financial aid',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year candidates submit the test-free UC Application by November 30; note that several UCSB Letters & Science departments (such as Economics, Psychological & Brain Sciences, Biology and Communication) admit students into a pre-major requiring specific UCSB GPA benchmarks before full major entry. California Community College transfers can use UCSB’s TAG for eligible Letters & Science majors (Engineering and CCS are excluded from TAG).\n\nCalifornia residents file the FAFSA or California Dream Act Application for state and UC grant aid.',
        sourceUrls: ['https://admissions.sa.ucsb.edu/freshman'],
      },
      {
        headingEn: 'Graduate Division, Bren Environmental School & Gevirtz Education',
        bodyEn:
          'UCSB’s Graduate Division administers Ph.D. and master’s admissions across physics, materials, marine science, engineering, humanities, the Gevirtz Graduate School of Education, and the Bren School of Environmental Science & Management.',
        sourceUrls: ['https://www.graddiv.ucsb.edu/admissions'],
      },
      {
        headingEn: 'International students: published TOEFL/IELTS/DET floors & I-20',
        audience: 'international',
        bodyEn:
          'UCSB publishes explicit minimum English-proficiency thresholds for international first-year applicants whose instruction was not in English: TOEFL iBT minimum 80 (for tests before January 2026) or 4.5 on the updated TOEFL scale, IELTS Academic minimum 6.5, or Duolingo English Test minimum 115.\n\nInternational undergraduates pay UC Nonresident Supplemental Tuition without state need-based aid and coordinate Form I-20 / DS-2019 sponsorship through UCSB’s Office of International Students & Scholars — verify current F-1 visa regulations on official U.S. government portals.',
        sourceUrls: [
          'https://admissions.sa.ucsb.edu/international-freshman-eligibility-selection',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English test scores does UCSB require from international freshmen?',
        answerEn:
          'UCSB requires non-exempt international first-year applicants to present at least 4.5 on the updated TOEFL iBT scale (80 for tests taken before January 2026), 6.5 on IELTS Academic, or 115 on the Duolingo English Test.',
        sourceUrls: ['https://admissions.sa.ucsb.edu/international-freshman-eligibility-selection'],
      },
      {
        questionEn: 'Does UCSB’s College of Creative Studies require an extra application?',
        answerEn:
          'Yes. Applicants to the College of Creative Studies submit both the November 30 UC Application and a separate CCS supplemental application with work samples, transcripts and letters.',
        sourceUrls: ['https://www.ucsb.edu/academics'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['uc-santa-barbara', 'ucla', 'cal-poly-san-luis-obispo'],
    relatedGuideSlugs: ['uc-transfer-admission-guarantee-tag-explained', 'ucla-first-year-admissions', 'direct-admit-and-selective-major-admission-explained'],
    sources: [
      { label: 'UC Santa Barbara — Undergraduate Colleges & Graduate Schools', url: 'https://www.ucsb.edu/academics' },
      { label: 'UCSB Undergraduate Admissions — First-Year Applicants', url: 'https://admissions.sa.ucsb.edu/freshman' },
      { label: 'UCSB Undergraduate Admissions — International Freshman Eligibility & Selection', url: 'https://admissions.sa.ucsb.edu/international-freshman-eligibility-selection' },
      { label: 'UCSB Graduate Division — Graduate Admissions', url: 'https://www.graddiv.ucsb.edu/admissions' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into UCSB', 'UCSB College of Creative Studies', 'UCSB engineering admission', 'UCSB TOEFL IELTS Duolingo'],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-cal-poly-slo',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Cal Poly SLO: Cal State Apply & Major Review',
    descriptionEn:
      'Step-by-step guide to California Polytechnic State University (San Luis Obispo): Learn by Doing direct-major selection on Cal State Apply, no-essays/no-transcripts filing, deadlines and English minimums.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Direct-major competition across six Learn by Doing colleges',
        bodyEn:
          'California Polytechnic State University (Cal Poly) in San Luis Obispo is a polytechnic campus of the California State University system, spanning Engineering, Architecture and Environmental Design, Orfalea Business, Agriculture, Food and Environmental Sciences, Science and Mathematics, and Liberal Arts.\n\nEvery applicant must declare a major on day one, and Cal Poly evaluates candidates strictly against other applicants seeking that exact same major.',
        sourceUrls: [
          'https://www.calpoly.edu/admissions/first-year-student/selection-criteria',
          'https://catalog.calpoly.edu/colleges-departments/',
        ],
      },
      {
        headingEn: 'Oct 1–Nov 30 Cal State Apply window & self-reported selection',
        audience: 'domestic',
        bodyEn:
          'First-year and transfer candidates apply via Cal State Apply between October 1 and November 30 (11:59 p.m. PT; late applications are not accepted), with admission decisions released by April 1. Unlike UC or Common App schools, Cal Poly uses an objective, test-free review of self-reported 9th–11th grade weighted college-prep coursework and extracurricular/work hours — do not mail official transcripts or recommendation letters unless specifically requested.\n\nDomestic students file the FAFSA or California Dream Act Application starting October 1 for priority financial aid.',
        sourceUrls: [
          'https://www.calpoly.edu/admissions/first-year-student/selection-criteria',
          'https://www.calpoly.edu/admissions/first-year-student/dates-and-deadlines',
        ],
      },
      {
        headingEn: 'Master’s and Blended 4+1 graduate deadlines by college',
        bodyEn:
          'Graduate applicants at Cal Poly apply via Cal State Apply to master’s and credential programmes across Engineering, Architecture, Business, Agriculture, Science and Liberal Arts; filing deadlines are set individually by each degree programme rather than a single campus-wide graduate date.',
        sourceUrls: ['https://www.calpoly.edu/admissions/graduate-student/dates-and-deadlines'],
      },
      {
        headingEn: 'International students: TOEFL 4.5/80, IELTS 6.5 or DET 115 & I-20',
        audience: 'international',
        bodyEn:
          'International applicants whose native language is not English must present official scores taken within two years meeting Cal Poly’s published minimums: TOEFL iBT 80 (if taken before January 21, 2026) or 4.5 (if taken January 21, 2026 or later; institution code 4038), IELTS 6.5, or Duolingo English Test 115 (some graduate programmes set higher bars).\n\nNon-resident international students pay CSU non-resident tuition per unit without state need-based aid and coordinate Form I-20 issuance after admission — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://www.calpoly.edu/admissions/international-student/selection-criteria/english-exam-requirements',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Cal Poly SLO read essays, recommendation letters or SAT/ACT scores?',
        answerEn:
          'No. Cal Poly SLO is test-free and evaluates first-year applicants by declared major using self-reported coursework, 9th–11th weighted college-prep GPA and structured Cal State Apply activity fields (with portfolios only where required by specific arts/design majors).',
        sourceUrls: ['https://www.calpoly.edu/admissions/first-year-student/selection-criteria'],
      },
      {
        questionEn: 'What is Cal Poly SLO’s updated TOEFL iBT minimum from January 21, 2026?',
        answerEn:
          'Cal Poly requires a minimum TOEFL iBT score of 4.5 for tests taken on or after January 21, 2026 (or 80 for tests taken prior to January 21, 2026), IELTS 6.5, or Duolingo English Test 115.',
        sourceUrls: ['https://www.calpoly.edu/admissions/international-student/selection-criteria/english-exam-requirements'],
      },
    ],
    relatedExamSlugs: ['ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['cal-poly-san-luis-obispo', 'san-jose-state-university', 'uc-santa-barbara'],
    relatedGuideSlugs: ['california-state-university-system-and-cal-state-apply', 'self-reported-scores-and-srar-explained', 'direct-admit-and-selective-major-admission-explained'],
    sources: [
      { label: 'Cal Poly Academic Catalog — Colleges & Departments', url: 'https://catalog.calpoly.edu/colleges-departments/' },
      { label: 'Cal Poly Admissions — First-Year Selection Criteria', url: 'https://www.calpoly.edu/admissions/first-year-student/selection-criteria' },
      { label: 'Cal Poly Admissions — First-Year Dates and Deadlines', url: 'https://www.calpoly.edu/admissions/first-year-student/dates-and-deadlines' },
      { label: 'Cal Poly Admissions — International English Exam Requirements', url: 'https://www.calpoly.edu/admissions/international-student/selection-criteria/english-exam-requirements' },
      { label: 'Cal Poly Admissions — Graduate Dates and Deadlines', url: 'https://www.calpoly.edu/admissions/graduate-student/dates-and-deadlines' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into Cal Poly SLO', 'Cal Poly SLO selection criteria', 'Cal State Apply Nov 30', 'Cal Poly English proficiency'],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-virginia-tech',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Virginia Tech: Common App, Engineering & Vet',
    descriptionEn:
      'Apply to Virginia Tech in Blacksburg and the D.C. Innovation Campus: Common App, test-optional policy through fall 2028, General Engineering entry, DVM/MD clinical schools and graduate admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Blacksburg land-grant colleges and the Northern Virginia Innovation Campus',
        bodyEn:
          'Virginia Polytechnic Institute and State University (Virginia Tech) spans undergraduate and graduate colleges in Engineering, Science, Pamplin Business, Architecture, Arts, and Design, Agriculture and Life Sciences, Liberal Arts and Human Sciences, and Natural Resources and Environment — plus the Virginia-Maryland College of Veterinary Medicine, Virginia Tech Carilion School of Medicine in Roanoke, and the graduate Innovation Campus in Alexandria.',
        sourceUrls: [
          'https://www.vt.edu/academics/depts-colleges.html',
          'https://www.vt.edu/admissions/undergraduate/apply.html',
        ],
      },
      {
        headingEn: 'Common App, test-optional through fall 2028 & STARS academic record',
        audience: 'domestic',
        bodyEn:
          'Undergraduate first-year and transfer candidates apply via the Common Application across Early Action and Regular Decision, completing the Self-Reported Academic Record (SRAR/STARS) and Virginia Tech’s short Ut Prosim supplemental prompts rather than sending initial high school transcripts or recommendation letters.\n\nVirginia Tech remains test-optional for SAT and ACT scores for first-year entry through fall 2028. Virginia residents qualify for in-state tuition and state grant consideration via the FAFSA.',
        sourceUrls: [
          'https://www.vt.edu/admissions/undergraduate/apply.html',
          'https://www.vt.edu/admissions/frequently-asked-questions/test-optional.html',
        ],
      },
      {
        headingEn: 'Graduate School, Carilion MD and Virginia-Maryland DVM routes',
        bodyEn:
          'Master’s and Ph.D. candidates apply online through the Virginia Tech Graduate School ($75 application fee unless waived), while Doctor of Veterinary Medicine candidates apply via VMCAS and Carilion M.D. candidates apply via AMCAS with research-intensive secondary reviews.',
        sourceUrls: [
          'https://graduateschool.vt.edu/admissions/how-to-apply.html',
          'https://dvm.vetmed.vt.edu/dvm-admissions/steps-to-apply.html',
          'https://medicine.vtc.vt.edu/admissions/application-process.html',
        ],
      },
      {
        headingEn: 'International students: English proficiency, non-resident costs & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates follow the same Common App or Graduate School portals, submitting TOEFL, IELTS, or PTE/Duolingo scores where required by Undergraduate Admissions or the Graduate School.\n\nInternational undergraduates pay out-of-state tuition without federal/state need-based aid and work with the Cranwell International Center (Blacksburg) or Northern Virginia international services for SEVIS Form I-20 issuance — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://www.vt.edu/admissions/undergraduate/apply.html',
          'https://graduateschool.vt.edu/admissions/how-to-apply.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Through which entry year is Virginia Tech test-optional for SAT/ACT?',
        answerEn:
          'Virginia Tech’s published test-optional FAQ confirms that SAT and ACT scores remain optional for first-year applicants entering through fall 2028.',
        sourceUrls: ['https://www.vt.edu/admissions/frequently-asked-questions/test-optional.html'],
      },
      {
        questionEn: 'How do prospective veterinary and medical students apply to Virginia Tech?',
        answerEn:
          'DVM applicants apply to the Virginia-Maryland College of Veterinary Medicine via VMCAS, and M.D. applicants apply to the Virginia Tech Carilion School of Medicine via AMCAS.',
        sourceUrls: [
          'https://dvm.vetmed.vt.edu/dvm-admissions/steps-to-apply.html',
          'https://medicine.vtc.vt.edu/admissions/application-process.html',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'gre', 'mcat'],
    relatedCollegeSlugs: ['virginia-tech', 'georgia-tech', 'north-carolina-state-university'],
    relatedGuideSlugs: ['self-reported-scores-and-srar-explained', 'in-state-vs-out-of-state-admission-and-tuition', 'veterinary-and-optometry-school-admissions-usa'],
    sources: [
      { label: 'Virginia Tech — Colleges & Academic Units', url: 'https://www.vt.edu/academics/depts-colleges.html' },
      { label: 'Virginia Tech Undergraduate Admissions — Applying for Admission', url: 'https://www.vt.edu/admissions/undergraduate/apply.html' },
      { label: 'Virginia Tech Undergraduate Admissions — Test-Optional Policy (Through Fall 2028)', url: 'https://www.vt.edu/admissions/frequently-asked-questions/test-optional.html' },
      { label: 'Virginia Tech Graduate School — How to Apply', url: 'https://graduateschool.vt.edu/admissions/how-to-apply.html' },
      { label: 'Virginia-Maryland College of Veterinary Medicine — DVM Steps to Apply', url: 'https://dvm.vetmed.vt.edu/dvm-admissions/steps-to-apply.html' },
      { label: 'Virginia Tech Carilion School of Medicine — Application Process', url: 'https://medicine.vtc.vt.edu/admissions/application-process.html' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Virginia Tech', 'Virginia Tech test optional 2028', 'Virginia Tech Engineering admissions', 'Virginia Tech DVM VMCAS'],
    tags: ['us-admissions', 'us-public-university-admissions', 'engineering-disciplines-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-nc-state',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into NC State: Engineering, GPA Testing & Grad',
    descriptionEn:
      'Step-by-step guide to North Carolina State University admissions in Raleigh: UNC System 2.8 weighted GPA testing rule, international SAT/ACT exemption, studio Design early deadline and Graduate School.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Research Triangle STEM, Design, Textiles, Agriculture and Business',
        bodyEn:
          'Anchored in Raleigh’s Research Triangle alongside Centennial Campus, North Carolina State University (NC State) admits undergraduates across its College of Engineering, Poole College of Management, College of Sciences, College of Design, Wilson College of Textiles, College of Agriculture and Life Sciences, Natural Resources, Education, and Humanities and Social Sciences.',
        sourceUrls: [
          'https://provost.ncsu.edu/colleges-units-centers-institutes-and-programs/',
          'https://admissions.ncsu.edu/apply/first-year/',
        ],
      },
      {
        headingEn: 'Domestic Early Action, studio Nov 1 deadline & UNC 2.8 GPA testing rule',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application across Early Action (November 1 — mandatory for studio-based majors in the College of Design, which also require a 10-piece portfolio) and Regular Decision. Under UNC System policy, first-year applicants at U.S. high schools with a weighted GPA of 2.8 or higher may choose whether to submit SAT, ACT or CLT scores, whereas eligible applicants with a weighted GPA below 2.8 must submit SAT or ACT scores.\n\nNorth Carolina residents establish in-state tuition via North Carolina’s Residency Determination Service (RDS) and file the FAFSA for state and Pack Assist aid.',
        sourceUrls: [
          'https://admissions.ncsu.edu/apply/first-year/',
          'https://admissions.ncsu.edu/apply/first-year/application-review/',
        ],
      },
      {
        headingEn: 'The Graduate School and Veterinary Medicine in Raleigh',
        bodyEn:
          'Master’s and Ph.D. candidates apply through NC State’s Graduate School portal (consulting department-specific priority funding deadlines), while Doctor of Veterinary Medicine candidates apply to NC State’s College of Veterinary Medicine via VMCAS.',
        sourceUrls: ['https://grad.ncsu.edu/admissions/'],
      },
      {
        headingEn: 'International students: SAT/ACT exemption, English proof & F-1 I-20',
        audience: 'international',
        bodyEn:
          'NC State notes a clear distinction for international first-year candidates attending secondary school outside the United States: they are exempt from the UNC System SAT/ACT testing requirement, and instead submit official secondary transcripts/exam certificates plus proof of English proficiency (TOEFL, IELTS, or Duolingo English Test unless waived) and financial clearance.\n\nInternational undergraduates pay non-resident tuition without state need-based grants and coordinate Form I-20 issuance through the Office of International Services — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://admissions.ncsu.edu/apply/international/first-year/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the UNC System 2.8 GPA rule affect SAT/ACT testing at NC State?',
        answerEn:
          'U.S. high school applicants with a weighted GPA of 2.8 or above may optionally submit SAT, ACT or CLT scores, while eligible applicants below 2.8 weighted GPA must submit SAT or ACT scores; international applicants schooled outside the U.S. are exempt from the admissions-testing requirement.',
        sourceUrls: [
          'https://admissions.ncsu.edu/apply/first-year/application-review/',
          'https://admissions.ncsu.edu/apply/international/first-year/',
        ],
      },
      {
        questionEn: 'Can studio-based Design majors apply in Regular Decision at NC State?',
        answerEn:
          'No. Studio-based majors in NC State’s College of Design require applying by the November 1 Early Action deadline together with a portfolio review.',
        sourceUrls: ['https://admissions.ncsu.edu/apply/first-year/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['north-carolina-state-university', 'duke-university', 'virginia-tech'],
    relatedGuideSlugs: ['in-state-vs-out-of-state-admission-and-tuition', 'direct-admit-and-selective-major-admission-explained', 'early-decision-vs-early-action-explained'],
    sources: [
      { label: 'NC State Provost — Colleges, Units, Centers & Institutes', url: 'https://provost.ncsu.edu/colleges-units-centers-institutes-and-programs/' },
      { label: 'NC State Undergraduate Admissions — First-Year Applicants', url: 'https://admissions.ncsu.edu/apply/first-year/' },
      { label: 'NC State Undergraduate Admissions — First-Year Application Review', url: 'https://admissions.ncsu.edu/apply/first-year/application-review/' },
      { label: 'NC State Undergraduate Admissions — International First-Year Applicants', url: 'https://admissions.ncsu.edu/apply/international/first-year/' },
      { label: 'NC State University — The Graduate School Admissions', url: 'https://grad.ncsu.edu/admissions/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into NC State', 'NC State 2.8 GPA SAT rule', 'NC State College of Design Nov 1', 'NC State international admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'engineering-disciplines-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-cu-boulder',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into CU Boulder: Aerospace, EA/RD & Aid Guide',
    descriptionEn:
      'Apply to the University of Colorado Boulder: November 15 Early Action vs January 15 Regular Decision, direct Engineering/Leeds admission, test-optional policy, CU Promise and Graduate School.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Boulder schools led by Engineering, Leeds Business & Sciences',
        bodyEn:
          'At the foot of the Rocky Mountains, the University of Colorado Boulder (CU Boulder) offers bachelor’s and advanced degrees across the College of Engineering and Applied Science (including Aerospace Engineering Sciences and Computer Science), Leeds School of Business, College of Arts and Sciences, College of Media, Communication and Information, Environmental Design, Music, Education, and Colorado Law.',
        sourceUrls: [
          'https://www.colorado.edu/admissions/process/first-year/apply',
          'https://www.colorado.edu/graduateschool/admissions',
        ],
      },
      {
        headingEn: 'Domestic Nov 15 Early Action, Jan 15 RD, test-optional & CU Promise',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application ($65 domestic fee or waiver) by November 15 for non-binding Early Action or January 15 for Regular Decision (with October 1 for spring entry). Under Colorado law, SAT and ACT submission is optional for CU Boulder undergraduate review. Note that competitive applicants not directly admitted to Engineering or Leeds Business may be offered Exploratory Studies with internal intra-university transfer pathways.\n\nColorado residents file the FAFSA annually for state grants and CU Promise consideration.',
        sourceUrls: [
          'https://www.colorado.edu/admissions/process/first-year/apply',
          'https://www.colorado.edu/financialaid/',
        ],
      },
      {
        headingEn: '150+ master’s, doctoral and law programmes in Boulder',
        bodyEn:
          'CU Boulder’s Graduate School coordinates admissions across 150 master’s, doctoral and professional programmes ( permitting unofficial transcripts during initial review in most departments), while Colorado Law admits J.D. candidates via LSAC.',
        sourceUrls: ['https://www.colorado.edu/graduateschool/admissions'],
      },
      {
        headingEn: 'International students: $70 Common App fee, transcripts & F-1 I-20',
        audience: 'international',
        bodyEn:
          'Students requiring a U.S. visa apply through the Common Application ($70 international fee) on the same November 15 Early Action and January 15 Regular Decision schedule, submitting official native-language and English-translated transcripts plus proof of English proficiency (TOEFL, IELTS, or Duolingo English Test unless exempted).\n\nInternational undergraduates pay non-resident tuition without federal/Colorado need-based aid and coordinate SEVIS Form I-20 issuance with International Student and Scholar Services — verify current F-1 visa regulations on official U.S. government sites.',
        sourceUrls: [
          'https://www.colorado.edu/admissions/international',
          'https://www.colorado.edu/admissions/process/first-year/apply',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are CU Boulder’s fall first-year Early Action and Regular Decision deadlines?',
        answerEn:
          'CU Boulder’s non-binding Early Action deadline for fall and summer entry is November 15, and its Regular Decision deadline is January 15.',
        sourceUrls: ['https://www.colorado.edu/admissions/process/first-year/apply'],
      },
      {
        questionEn: 'Are SAT or ACT scores required at the University of Colorado Boulder?',
        answerEn:
          'No. CU Boulder is test-optional for SAT and ACT scores in first-year undergraduate admission.',
        sourceUrls: ['https://www.colorado.edu/admissions/process/first-year/apply'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'lsat'],
    relatedCollegeSlugs: ['university-of-colorado-boulder', 'colorado-school-of-mines', 'university-of-washington'],
    relatedGuideSlugs: ['in-state-vs-out-of-state-admission-and-tuition', 'direct-admit-and-selective-major-admission-explained', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'CU Boulder Admissions — First-Year Apply & Deadlines', url: 'https://www.colorado.edu/admissions/process/first-year/apply' },
      { label: 'CU Boulder Admissions — International Applicants', url: 'https://www.colorado.edu/admissions/international' },
      { label: 'CU Boulder Office of Financial Aid — Apply & CU Promise', url: 'https://www.colorado.edu/financialaid/' },
      { label: 'CU Boulder Graduate School — Admissions', url: 'https://www.colorado.edu/graduateschool/admissions' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into CU Boulder', 'CU Boulder Early Action Nov 15', 'CU Boulder Aerospace Engineering', 'CU Promise financial aid'],
    tags: ['us-admissions', 'us-public-university-admissions', 'engineering-disciplines-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-michigan-state',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Michigan State: Priority Feb 1, Aid & Grad',
    descriptionEn:
      'Step-by-step guide to Michigan State University admissions in East Lansing: Early Action/February 1 priority timeline, Broad Business & Engineering entry, decentralized Graduate School and international scholarships.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Big Ten land-grant colleges and residential colleges in East Lansing',
        bodyEn:
          'Michigan State University (MSU) in East Lansing spans Broad College of Business, Engineering, Natural Science, Agriculture and Natural Resources, Communication Arts and Sciences, Social Science, Education, Nursing, Music, plus three residential liberal-arts colleges (James Madison College for public affairs, Lyman Briggs College for sciences, and the Residential College in the Arts and Humanities) and three medical schools (Human Medicine MD, Osteopathic Medicine DO, and Veterinary Medicine DVM).',
        sourceUrls: [
          'https://admissions.msu.edu/apply/first-year',
          'https://grad.msu.edu/apply',
        ],
      },
      {
        headingEn: 'Domestic Early Action, Feb 1 priority deadline & test-optional rule',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year students apply via the MSU application or Common App: November 1 serves Early Action and maximum merit-scholarship consideration, February 1 is the priority admission deadline (delivering a decision by March 31), and April 1 is the final fall application date. MSU reviews first-year applicants test-optionally for SAT/ACT.\n\nDual U.S. citizens living abroad still apply as U.S. first-year applicants, and domestic students file the FAFSA for Michigan Achievement Scholarship, Spartan Tuition Advantage and federal aid.',
        sourceUrls: ['https://admissions.msu.edu/apply/first-year'],
      },
      {
        headingEn: 'Decentralized Graduate School (two-major limit) & MD/DO/DVM portals',
        bodyEn:
          'Graduate admissions at MSU are decentralized to individual academic departments — note MSU’s rule that you may submit up to two graduate major applications per semester, each with a complete document packet. Clinical applicants apply through AMCAS (College of Human Medicine MD), AACOMAS (College of Osteopathic Medicine DO), or VMCAS (Veterinary Medicine DVM).',
        sourceUrls: ['https://grad.msu.edu/apply'],
      },
      {
        headingEn: 'International students: merit awards, English proficiency & F-1 I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. citizens/non-permanent residents needing a temporary U.S. visa apply as international first-year candidates by the November 1 early / February 1 priority / April 1 final schedule, submitting official transcripts, proof of English proficiency (TOEFL, IELTS, Duolingo, PTE or MSU English options), and financial proof. International freshmen are automatically reviewed for MSU international merit scholarships when applying early.\n\nAdmitted students coordinate Form I-20 / DS-2019 sponsorship with the Office for International Students and Scholars; verify current F-1 visa rules on official U.S. government sites.',
        sourceUrls: [
          'https://admissions.msu.edu/apply/international',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How should dual U.S. citizens attending high school outside the United States apply to MSU?',
        answerEn:
          'MSU’s international admissions page specifies that dual U.S. citizens must apply as U.S. domestic first-year students even if they live and attend school abroad.',
        sourceUrls: ['https://admissions.msu.edu/apply/international'],
      },
      {
        questionEn: 'How many graduate majors can I apply to in one semester at Michigan State?',
        answerEn:
          'MSU’s Graduate School permits up to two applications to different graduate majors per semester, each accompanied by its own complete set of supporting documents.',
        sourceUrls: ['https://grad.msu.edu/apply'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'gre', 'gmat', 'mcat'],
    relatedCollegeSlugs: ['michigan-state-university', 'university-of-michigan-ann-arbor', 'ohio-state-university'],
    relatedGuideSlugs: ['how-to-get-into-university-of-michigan', 'in-state-vs-out-of-state-admission-and-tuition', 'veterinary-and-optometry-school-admissions-usa'],
    sources: [
      { label: 'Michigan State University Admissions — First-Year Applicants', url: 'https://admissions.msu.edu/apply/first-year' },
      { label: 'Michigan State University Admissions — International Applicants', url: 'https://admissions.msu.edu/apply/international' },
      { label: 'Michigan State University Graduate School — Apply', url: 'https://grad.msu.edu/apply' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Michigan State', 'MSU priority deadline Feb 1', 'MSU Broad Business admissions', 'MSU DO MD DVM'],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-university-of-rochester',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into University of Rochester: Curriculum & Eastman',
    descriptionEn:
      'Apply to the University of Rochester: cluster-based open curriculum, separate Eastman School of Music portal, test-optional review, fee waivers for all citizenships and financial aid.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Rochester’s open cluster curriculum vs the Eastman School of Music',
        bodyEn:
          'At the University of Rochester, undergraduates in Arts, Sciences & Engineering design their own academic trajectory without traditional general-education mandates (completing one major plus two three-course thematic clusters across humanities, social sciences and natural sciences/engineering).\n\nPay close attention if you are applying solely for a Bachelor of Music at the Eastman School of Music: you must apply directly through the Eastman application rather than submitting the Common App or Coalition App.',
        sourceUrls: [
          'https://admissions.rochester.edu/applying/first-year/',
          'https://admissions.rochester.edu/applying/',
        ],
      },
      {
        headingEn: 'Common App or Coalition, ED I/II & RD, test-optional & aid',
        audience: 'domestic',
        bodyEn:
          'Arts, Sciences & Engineering first-year applicants apply via the Common Application or Coalition Application across binding Early Decision I, binding Early Decision II, or Regular Decision (with combined-degree tracks such as Rochester Early Medical Scholars REMS carrying earlier deadlines). URochester is test-optional for SAT/ACT.\n\nDomestic students seeking need-based aid submit the FAFSA and CSS Profile alongside merit scholarship consideration.',
        sourceUrls: [
          'https://admissions.rochester.edu/applying/first-year/',
          'https://www.rochester.edu/financial-aid/undergraduate/',
        ],
      },
      {
        headingEn: 'Simon Business, Hajim Engineering, Warner, Eastman & SMD graduate tracks',
        bodyEn:
          'Graduate and professional admissions run per school across Arts, Sciences & Engineering (Hajim Engineering, Optics, Data Science), Simon Business School, School of Medicine and Dentistry (AMCAS and biomedical Ph.D.s), School of Nursing, Warner School of Education, and Eastman graduate music auditions.',
        sourceUrls: ['https://admissions.rochester.edu/applying/'],
      },
      {
        headingEn: 'International students: citizenship-neutral fee waiver, aid & F-1',
        audience: 'international',
        bodyEn:
          'URochester enrolls more than 3,000 international students and scholars; notably, its undergraduate Application Fee Waiver Request Form ($50 fee) is explicitly open to all first-year and transfer students experiencing financial hardship regardless of citizenship. International applicants submit secondary transcripts, English-proficiency scores (TOEFL, IELTS or Duolingo English Test unless waived), and the CSS Profile / International Financial Support Form.\n\nEnrolling students coordinate Form I-20 / DS-2019 sponsorship with the International Services Office — verify current F-1 visa regulations on official U.S. government websites.',
        sourceUrls: [
          'https://admissions.rochester.edu/applying/first-year/',
          'https://admissions.rochester.edu/applying/international-students/',
          'https://www.rochester.edu/financial-aid/undergraduate/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should Eastman School of Music Bachelor of Music applicants use the Common App?',
        answerEn:
          'No. Students applying solely to the Eastman School of Music for a Bachelor of Music apply directly through the Eastman application and should not submit the Common or Coalition Application.',
        sourceUrls: ['https://admissions.rochester.edu/applying/first-year/'],
      },
      {
        questionEn: 'Can international undergraduate applicants request a University of Rochester fee waiver?',
        answerEn:
          'Yes. URochester states that its undergraduate Application Fee Waiver Request Form is open to all first-year and transfer students facing financial hardship, regardless of citizenship.',
        sourceUrls: ['https://admissions.rochester.edu/applying/first-year/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat'],
    relatedCollegeSlugs: ['university-of-rochester', 'cornell-university', 'rensselaer-polytechnic-institute'],
    relatedGuideSlugs: ['common-app-vs-coalition-app', 'guaranteed-and-dual-admission-programs-explained', 'css-profile-explained'],
    sources: [
      { label: 'University of Rochester Admissions — How to Apply', url: 'https://admissions.rochester.edu/applying/' },
      { label: 'University of Rochester Admissions — First-Year Students & Eastman Note', url: 'https://admissions.rochester.edu/applying/first-year/' },
      { label: 'University of Rochester Admissions — International Students', url: 'https://admissions.rochester.edu/applying/international-students/' },
      { label: 'URochester Financial Aid & Scholarships — Undergraduate Aid', url: 'https://www.rochester.edu/financial-aid/undergraduate/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into University of Rochester', 'Rochester cluster curriculum', 'Eastman School of Music application', 'REMS Rochester'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-university-of-miami',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into University of Miami: ED/EA Plans & Premier Aid',
    descriptionEn:
      'Step-by-step guide to University of Miami admissions in Coral Gables: November 1 ED I & EA Premier Scholarship window, January 5 ED II & RD, Frost Music/Architecture tracks, aid and Graduate School.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Coral Gables schools, Rosenstiel Marine Science & Frost Music',
        bodyEn:
          'The University of Miami (UM) admits undergraduates across Arts and Sciences, Miami Herbert Business School, Engineering, Rosenstiel School of Marine, Atmospheric, and Earth Science, Architecture, Communication, Nursing and Health Studies, Education and Human Development, and the Frost School of Music (which includes audition requirements), alongside Miller Medicine and Miami Law.',
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/application-process/index.html',
          'https://www.grad.miami.edu/apply/index.html',
        ],
      },
      {
        headingEn: 'Four first-year rounds: Nov 1 ED I / EA Premier Scholarship rule',
        audience: 'domestic',
        bodyEn:
          'UM offers four Common Application plans for first-year students: binding Early Decision I (November 1), non-binding Early Action (November 1), binding Early Decision II (January 5), and Regular Decision (January 5). Applying by November 1 under Early Decision I or Early Action is critical if you want consideration for UM’s full-tuition Premier Scholarships alongside general merit scholarships.\n\nUM meets 100% of demonstrated financial need for admitted domestic undergraduates who submit both the FAFSA and CSS Profile by their admission round’s financial aid deadline.',
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html',
          'https://admissions.miami.edu/undergraduate/financial-aid/index.html',
        ],
      },
      {
        headingEn: 'On-campus and online master’s, Ph.D., Law and Miller MD admissions',
        bodyEn:
          'Doctoral and master’s applications run through UM’s Graduate School portal (or specialized CAS systems for physical therapy, public health and nursing), while Miller School of Medicine uses AMCAS and Miami Law uses LSAC.',
        sourceUrls: ['https://www.grad.miami.edu/apply/index.html'],
      },
      {
        headingEn: 'International students: credential evaluations, CSS Profile & F-1',
        audience: 'international',
        bodyEn:
          'International first-year candidates follow the same November 1 (ED I / EA) and January 5 (ED II / RD) deadlines, submitting secondary records/evaluations, TOEFL, IELTS or Duolingo English Test scores where required, and the CSS Profile if applying for institutional need-based aid alongside merit scholarships.\n\nEnrolling students coordinate SEVIS Form I-20 sponsorship with International Student and Scholar Services — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html',
          'https://admissions.miami.edu/undergraduate/financial-aid/index.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which deadline qualifies first-year applicants for University of Miami Premier Scholarships?',
        answerEn:
          'First-year candidates who apply by November 1 under either Early Decision I or Early Action are considered for UM’s Premier Scholarships in addition to general merit awards.',
        sourceUrls: ['https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html'],
      },
      {
        questionEn: 'What are University of Miami’s Early Decision II and Regular Decision dates?',
        answerEn:
          'Both Early Decision II (binding) and Regular Decision (non-binding) share a January 5 application and financial aid filing deadline.',
        sourceUrls: ['https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['university-of-miami', 'university-of-florida', 'emory-university'],
    relatedGuideSlugs: ['early-decision-vs-early-action-explained', 'css-profile-explained', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'University of Miami Undergraduate Admission — Application Process', url: 'https://admissions.miami.edu/undergraduate/application-process/index.html' },
      { label: 'University of Miami Undergraduate Admission — Plans and Deadlines', url: 'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html' },
      { label: 'University of Miami Undergraduate Admission — Tuition & Financial Aid', url: 'https://admissions.miami.edu/undergraduate/financial-aid/index.html' },
      { label: 'University of Miami Graduate School — Apply On-Campus and Online', url: 'https://www.grad.miami.edu/apply/index.html' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into University of Miami', 'UM Premier Scholarships Nov 1', 'University of Miami ED1 EA ED2 RD', 'Rosenstiel Frost admissions'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-rpi',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into RPI: STEM Admissions, B.S./M.D. & Aid Guide',
    descriptionEn:
      'Apply to Rensselaer Polytechnic Institute in Troy, New York: ED I/EA/ED II/RD and Nov 1 Physician-Scientist B.S./M.D. deadlines, Rensselaer Medal, domestic aid and $20k international merit cap.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'America’s oldest technological research university & The Arch',
        bodyEn:
          'Founded in 1824 in Troy, New York, Rensselaer Polytechnic Institute (RPI) offers more than 145 programmes across five interdisciplinary schools — Engineering, Science, Lally School of Management, Architecture, and Humanities, Arts, and Social Sciences (including Games and Simulation Arts and Sciences) — anchored by The Arch summer-junior experiential curriculum.',
        sourceUrls: [
          'https://admissions.rpi.edu/undergraduate',
          'https://admissions.rpi.edu/graduate',
        ],
      },
      {
        headingEn: 'Domestic plans (ED I, EA, ED II, RD), Nov 1 B.S./M.D. & aid forms',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common App or the RPI Application across Early Decision I (early November), non-binding Early Action (December 1), Early Decision II (early January), Regular Decision (January 15), or the accelerated Physician-Scientist B.S./M.D. track with Albany Medical College (strict November 1 deadline; domestic U.S. citizens/permanent residents only).\n\nDomestic students seeking need-based aid submit both the FAFSA and CSS Profile alongside automatic merit consideration (including the Rensselaer Medal for nominated high-school juniors).',
        sourceUrls: [
          'https://admissions.rpi.edu/undergraduate/deadlines',
          'https://admissions.rpi.edu/aid',
        ],
      },
      {
        headingEn: '50+ master’s, Ph.D. and Co-Terminal programmes at RPI',
        bodyEn:
          'Graduate Admissions administers master’s and Ph.D. applications across over 50 STEM, architecture, management and cognitive/media disciplines, while enrolled RPI undergraduates can also apply to the Co-Terminal accelerated master’s programme.',
        sourceUrls: ['https://admissions.rpi.edu/graduate'],
      },
      {
        headingEn: 'International students: B.S./M.D. exclusion, $20k merit cap & I-20',
        audience: 'international',
        bodyEn:
          'RPI admits international undergraduates into every programme EXCEPT the Physician-Scientist (B.S./M.D.) track, requiring exact passport-name matching across transcripts/scores and English-proficiency testing where applicable.\n\nBudget transparently: RPI states that international undergraduates are not eligible for need-based aid, though limited merit scholarships up to $20,000 per year are available, so non-U.S. citizens/permanent residents must document full remaining Cost of Attendance for Form I-20 issuance. Always verify current F-1 student visa rules on official U.S. government sites.',
        sourceUrls: [
          'https://admissions.rpi.edu/undergraduate/international',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students eligible for RPI’s Physician-Scientist B.S./M.D. programme?',
        answerEn:
          'No. RPI accepts international applicants into all undergraduate programmes except the seven-year Physician-Scientist (B.S./M.D.) programme, which is restricted to U.S. citizens and permanent residents.',
        sourceUrls: ['https://admissions.rpi.edu/undergraduate/international'],
      },
      {
        questionEn: 'What scholarship funding does RPI offer international undergraduates?',
        answerEn:
          'RPI offers limited undergraduate international merit scholarships of up to $20,000 per year, while requiring international students to fund the remaining Cost of Attendance.',
        sourceUrls: ['https://admissions.rpi.edu/undergraduate/international'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['rensselaer-polytechnic-institute', 'stevens-institute-of-technology', 'university-of-rochester'],
    relatedGuideSlugs: ['guaranteed-and-dual-admission-programs-explained', 'early-decision-vs-early-action-explained', 'css-profile-explained'],
    sources: [
      { label: 'RPI Undergraduate Admissions — Overview & Five Schools', url: 'https://admissions.rpi.edu/undergraduate' },
      { label: 'RPI Undergraduate Admissions — Application Options & Deadlines', url: 'https://admissions.rpi.edu/undergraduate/deadlines' },
      { label: 'RPI Undergraduate Admissions — International Applicants', url: 'https://admissions.rpi.edu/undergraduate/international' },
      { label: 'RPI Office of Financial Aid — FAFSA & CSS Profile Filing', url: 'https://admissions.rpi.edu/aid' },
      { label: 'RPI Graduate Admissions — Master’s & Ph.D. Programmes', url: 'https://admissions.rpi.edu/graduate' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into RPI', 'RPI BS MD deadline Nov 1', 'Rensselaer Polytechnic Institute admissions', 'RPI international merit scholarship'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'engineering-disciplines-usa', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-pomona-college',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Pomona College: Claremont Consortium & Aid',
    descriptionEn:
      'Step-by-step guide to Pomona College admissions in Claremont, California: Common App/Coalition/QuestBridge paths, ED I/II & RD, 5C Claremont Colleges cross-registration and 100%-need no-loan aid.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Founding liberal-arts member of the Claremont Colleges (5Cs)',
        bodyEn:
          'Located 35 miles east of Los Angeles in Claremont, California, Pomona College is an undergraduate-only liberal-arts institution and founding member of the Claremont Colleges consortium — enabling Pomona students to cross-register for thousands of courses and share facilities across Claremont McKenna, Harvey Mudd, Scripps and Pitzer while studying in intimate seminar classes.',
        sourceUrls: [
          'https://www.pomona.edu/admissions/apply/how-apply',
          'https://www.pomona.edu/admissions/apply/international-applicants',
        ],
      },
      {
        headingEn: 'Three equal platforms (Common, Coalition, QuestBridge), ED & no-loan aid',
        audience: 'domestic',
        bodyEn:
          'Pomona accepts the Common Application, Apply Coalition on Scoir, and the QuestBridge Application with zero platform preference across Early Decision (ED I and ED II) and Regular Decision. Supporting school transcripts and teacher letters may arrive slightly after the student submission deadline without penalty, though prompt submission is encouraged.\n\nPomona is need-blind for domestic applicants (including DACA/undocumented U.S. high school graduates) and meets 100% of demonstrated financial need without loans via FAFSA and CSS Profile (School Code 4607).',
        sourceUrls: [
          'https://www.pomona.edu/admissions/apply/how-apply',
          'https://www.pomona.edu/financial-aid',
        ],
      },
      {
        headingEn: 'Undergraduate research, 3-2 engineering and fellowship outcomes',
        bodyEn:
          'Because Pomona focuses exclusively on Bachelor of Arts education (with no graduate teaching assistants leading seminars), undergraduates work directly with faculty through funded Summer Undergraduate Research Programs (SURP), the Pomona College Internship Program, and combined engineering pathways.',
        sourceUrls: ['https://www.pomona.edu/admissions/apply/international-applicants'],
      },
      {
        headingEn: 'International students: 100% demonstrated need, CSS fee alternative & I-20',
        audience: 'international',
        bodyEn:
          'Pomona meets 100% of demonstrated financial need with loan-free grant packages for every international student it admits. International aid applicants submit the CSS Profile (School Code 4607) — and if the CSS Profile fee poses a financial hardship, Pomona allows completing the free Pomona College International Financial Aid Application instead.\n\nNon-native English speakers submit TOEFL, IELTS or Duolingo English Test scores where required, and enrolling students coordinate Form I-20 sponsorship — verify current F-1 student visa rules on official U.S. government websites.',
        sourceUrls: [
          'https://www.pomona.edu/admissions/apply/international-applicants',
          'https://www.pomona.edu/financial-aid',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What if an international applicant cannot afford the CSS Profile fee at Pomona College?',
        answerEn:
          'Pomona’s Financial Aid page states that international applicants facing financial hardship with the CSS Profile fee may submit the Pomona College International Financial Aid Application instead.',
        sourceUrls: ['https://www.pomona.edu/financial-aid'],
      },
      {
        questionEn: 'Does Pomona prefer the Common App over Coalition on Scoir or QuestBridge?',
        answerEn:
          'No. Pomona accepts Apply Coalition on Scoir, the Common Application and the QuestBridge Application equally with no admissions preference.',
        sourceUrls: ['https://www.pomona.edu/admissions/apply/how-apply'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'international-baccalaureate', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['pomona-college', 'occidental-college', 'stanford-university'],
    relatedGuideSlugs: ['questbridge-national-college-match-explained', 'need-blind-vs-need-aware-admissions', 'css-profile-explained'],
    sources: [
      { label: 'Pomona College Admissions — Paths to Apply', url: 'https://www.pomona.edu/admissions/apply/how-apply' },
      { label: 'Pomona College Admissions — International Applicants', url: 'https://www.pomona.edu/admissions/apply/international-applicants' },
      { label: 'Pomona College — Need-Based Financial Aid & International Aid Form', url: 'https://www.pomona.edu/financial-aid' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Pomona College', 'Claremont Colleges admissions', 'Pomona international financial aid', 'Pomona QuestBridge'],
    tags: ['us-admissions', 'ivy-and-elite-admissions-deep-dive', 'choosing-and-comparing-us-colleges', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-into-colorado-school-of-mines',
    category: 'admissions',
    region: 'usa',
    titleEn: 'How to Get into Colorado School of Mines: STEM & Energy Guide',
    descriptionEn:
      'Apply to Colorado School of Mines in Golden: specialized public STEM/earth/energy engineering admissions, test-optional review, Golden Application vs Common App, merit aid and graduate research.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Specialized public engineering, earth, energy and computing focus in Golden',
        bodyEn:
          'Situated in Golden, Colorado (15 miles west of Denver), Colorado School of Mines is a specialized public R1 research university dedicated almost entirely to engineering, applied science, computing, quantitative economics, materials, space resources, geophysics, mining and sustainable energy.',
        sourceUrls: [
          'https://www.mines.edu/undergraduate-admissions/first-year-applicants/',
          'https://www.mines.edu/graduate-admissions/',
        ],
      },
      {
        headingEn: 'Domestic Golden App or Common App, Nov 1 priority & test-optional rule',
        audience: 'domestic',
        bodyEn:
          'First-year candidates apply via the Common Application or Mines’ own Golden Application (meeting the November 1 priority deadline for earliest decisions and merit scholarship consideration), with strong preparation in pre-calculus/calculus, physics and chemistry weighed heavily. Under Colorado state law, Mines reviews first-year applicants test-optionally for SAT and ACT.\n\nColorado residents qualify for in-state College Opportunity Fund (COF) stipends and file the FAFSA for federal, state and Mines grant aid.',
        sourceUrls: ['https://www.mines.edu/undergraduate-admissions/first-year-applicants/'],
      },
      {
        headingEn: 'Thesis master’s, non-thesis master’s and Ph.D. admissions at Mines',
        bodyEn:
          'Mines’ Office of Graduate Admissions manages non-thesis professional master’s, thesis M.S., and Ph.D. applications across applied mathematics, computer science, mechanical/electrical/chemical/civil engineering, metallurgy, petroleum, geology, hydrology and space resources.',
        sourceUrls: ['https://www.mines.edu/graduate-admissions/'],
      },
      {
        headingEn: 'International students: STEM transcripts, English proficiency & F-1 I-20',
        audience: 'international',
        bodyEn:
          'Mines enrolls students from more than 80 countries; international undergraduate and graduate applicants submit official secondary/university records (with English translations), TOEFL iBT, IELTS or Duolingo English Test scores unless exempted, and financial support documentation.\n\nInternational undergraduates are automatically evaluated for Mines international merit scholarships (though non-citizens are ineligible for federal/state need-based aid) and coordinate Form I-20 / DS-2019 sponsorship through International Student and Scholar Services — verify current F-1 visa regulations on official U.S. government portals.',
        sourceUrls: [
          'https://www.mines.edu/undergraduate-admissions/international-students/',
          'https://www.mines.edu/graduate-admissions/',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores required at Colorado School of Mines?',
        answerEn:
          'No. Under Colorado law, Colorado School of Mines is test-optional for SAT and ACT scores in undergraduate holistic review, focusing on STEM coursework rigor and grades.',
        sourceUrls: ['https://www.mines.edu/undergraduate-admissions/first-year-applicants/'],
      },
      {
        questionEn: 'What makes Colorado School of Mines distinct from comprehensive state universities?',
        answerEn:
          'Mines is a specialized public STEM university focused specifically on engineering, computing, applied sciences, earth sciences, materials and energy rather than broad liberal-arts faculties.',
        sourceUrls: ['https://www.mines.edu/graduate-admissions/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'toefl', 'ielts', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['colorado-school-of-mines', 'university-of-colorado-boulder', 'georgia-tech'],
    relatedGuideSlugs: ['in-state-vs-out-of-state-admission-and-tuition', 'ms-engineering-cs-admissions-funding-usa'],
    sources: [
      { label: 'Colorado School of Mines — First-Year Admission Requirements', url: 'https://www.mines.edu/undergraduate-admissions/first-year-applicants/' },
      { label: 'Colorado School of Mines — International Student Admissions & Life', url: 'https://www.mines.edu/undergraduate-admissions/international-students/' },
      { label: 'Colorado School of Mines — Graduate Admissions', url: 'https://www.mines.edu/graduate-admissions/' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['how to get into Colorado School of Mines', 'Mines Golden Application', 'Colorado School of Mines STEM admissions', 'Mines graduate engineering'],
    tags: ['us-admissions', 'us-public-university-admissions', 'engineering-disciplines-usa', 'university-specific-admissions'],
  },
];

