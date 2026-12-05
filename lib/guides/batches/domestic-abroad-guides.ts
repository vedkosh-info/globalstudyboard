import type { Guide } from '@/lib/guides';

const canGrants = 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans.html';
const osapUrl = 'https://www.ontario.ca/page/osap-ontario-student-assistance-program';
const bcAid = 'https://studentaidbc.ca/explore/grants-scholarships';
const abAid = 'https://studentaid.alberta.ca/';

const govUkFinance = 'https://www.gov.uk/student-finance';
const saasUrl = 'https://www.saas.gov.uk/';
const caoUrl = 'https://www.cao.ie/';
const susiUrl = 'https://www.susi.ie/';

const duoUrl = 'https://duo.nl/particulier/student-finance/';
const suUrl = 'https://www.su.dk/english/';
const csnUrl = 'https://www.csn.se/languages/english/the-right-to-swedish-student-finance.html';

const cspUrl = 'https://www.studyassist.gov.au/financial-and-study-support/commonwealth-supported-places-csps';
const hecsUrl = 'https://www.studyassist.gov.au/financial-and-study-support/hecs-help';
const uacUrl = 'https://www.uac.edu.au/future-applicants/how-to-apply-for-uni';
const studyLinkUrl = 'https://www.studylink.govt.nz/';
const feesFreeUrl = 'https://www.feesfree.govt.nz/';

const gia11Url = 'https://obrnadzor.gov.ru/gia/gia-11/';
const vuzOnlineUrl = 'https://www.gosuslugi.ru/vuzonline';

const uaeuAdm = 'https://www.uaeu.ac.ae/en/admission/';
const kuUg = 'https://www.ku.ac.ae/undergraduate-admissions';
const kuPg = 'https://www.ku.ac.ae/postgraduate-admissions';
const squHeac = 'https://www.squ.edu.om/admissions/Admissions/ADMISSION-THROUGH-HEAC';

const hkeaaRep = 'https://www.hkeaa.edu.hk/en/hkdse/assessment/the_reporting_system/';
const hkuJupas = 'https://admissions.hku.hk/apply/jupas';
const sgMoeAdm = 'https://www.moe.gov.sg/post-secondary/admissions';
const sgTuitionGrant = 'https://www.moe.gov.sg/financial-matters/tuition-grant-scheme';

export const DOMESTIC_ABROAD_GUIDES: Guide[] = [
  {
    slug: 'applying-to-canadian-universities-as-a-domestic-student',
    category: 'admissions',
    region: 'canada',
    audience: 'domestic',
    titleEn: 'Applying to Canadian Universities as a Domestic Student',
    descriptionEn:
      'How Canadian citizens, permanent residents and protected persons apply to provincial universities, verify domestic tuition status and navigate federal and provincial student aid.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Who qualifies as a domestic applicant in Canada',
        bodyEn:
          'At Canadian public universities, domestic tuition and admission pools generally cover Canadian citizens, permanent residents and protected persons. Because education is governed at the provincial and territorial level, several provinces also distinguish between in-province residents and out-of-province Canadian applicants when setting tuition schedules or seat priorities in regulated faculties.\n\nNo study permit is required for Canadian citizens or permanent residents. Universities still ask for proof of citizenship or permanent-resident status — such as a Canadian passport, birth certificate or Permanent Resident Card — before applying domestic fee rates. Rules change by institution, so confirm documentation deadlines on each university’s registrar website.',
        sourceUrls: [canGrants],
      },
      {
        headingEn: 'Provincial application portals vs direct university portals',
        bodyEn:
          'How you submit undergraduate applications depends on the province of the universities you target rather than where your high school is located. Ontario universities use the Ontario Universities’ Application Centre (OUAC), while British Columbia, Alberta and Quebec operate provincial hubs alongside direct institutional portals in Atlantic and Prairie provinces.\n\nHigh school transcripts are often transmitted electronically when you apply within your home province, whereas out-of-province Canadian applicants may need to authorize transcript transfers or upload interim grade reports through each university’s applicant portal.',
        sourceUrls: [osapUrl, bcAid, abAid],
      },
      {
        headingEn: 'Integrated federal and provincial student aid',
        bodyEn:
          'Domestic students apply for government grants and loans through their province or territory of residence — such as OSAP in Ontario, StudentAid BC in British Columbia, or Alberta Student Aid — which assesses eligibility for both provincial support and the Canada Student Financial Assistance Program in a single application. Grants do not need to be repaid, while loans become repayable after you finish or leave full-time studies.\n\nEmployment and Social Development Canada (ESDC) introduced major institution-eligibility updates effective August 1, 2026: students starting at private, for-profit international schools no longer qualify for federal student aid, and most full-time students attending private, for-profit schools within Canada are no longer eligible for the Canada Student Grant for Full-Time Students (Ontario also paused OSAP eligibility for private postsecondary institutions for 2025–26 and 2026–27). Verify school designation before enrolling.',
        sourceUrls: [canGrants, osapUrl, bcAid, abAid],
      },
      {
        headingEn: 'Filing timelines and income verification',
        bodyEn:
          'Provincial aid offices require verified tax-year income details for you and, where applicable, your parents or spouse before disbursing funds. Alberta Student Aid, for example, advises applying at least 60 days ahead of your study start date and notes that manual reviews can take 30 to 45 days or longer during peak intake periods. Always check your provincial aid portal early in the spring before a September intake.',
        sourceUrls: [abAid, bcAid],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I apply separately for Canada Student Grants and provincial aid?',
        answerEn:
          'In most participating provinces and territories, submitting your provincial student aid application automatically assesses you for Canada Student Grants and Loans.',
        sourceUrls: [canGrants],
      },
      {
        questionEn: 'Do private career colleges qualify for the same grants as public universities?',
        answerEn:
          'Not necessarily. From August 1, 2026, most full-time students at private, for-profit institutions in Canada are ineligible for the Canada Student Grant for Full-Time Students, and Ontario paused OSAP for private postsecondary institutions in 2025–26 and 2026–27. Check your province’s designated-institution list.',
        sourceUrls: [canGrants, osapUrl],
      },
    ],
    relatedExamSlugs: ['casper', 'mcat', 'lsat'],
    relatedCollegeSlugs: ['university-of-toronto', 'university-of-british-columbia', 'mcgill-university', 'university-of-alberta'],
    relatedGuideSlugs: ['osap-and-provincial-student-aid', 'cost-of-living-in-canada-for-students'],
    sources: [
      { label: 'Government of Canada — Canada Student Grants and Loans (2026 rules)', url: canGrants },
      { label: 'Government of Ontario — OSAP: Ontario Student Assistance Program', url: osapUrl },
      { label: 'StudentAid BC — Grants, scholarships and financial supports', url: bcAid },
      { label: 'Alberta Student Aid — Application timelines and income verification', url: abAid },
    ],
    lastVerified: '2026-11-29',
    keywords: [
      'domestic student admission Canada',
      'Canada Student Grants and Loans 2026',
      'StudentAid BC',
      'Alberta Student Aid',
      'OSAP domestic students',
    ],
    tags: ['application-and-funding-essentials-canada'],
  },
  {
    slug: 'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'UK & Ireland Home-Student Admissions: UCAS, CAO & Fee Status',
    descriptionEn:
      'How domestic undergraduate applicants apply through UCAS in the UK and the CAO in Ireland, confirm Home or Free Fees status, and link statutory tuition and maintenance support.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'UK undergraduate entry and Home fee assessment',
        bodyEn:
          'Domestic applicants across England, Scotland, Wales and Northern Ireland submit undergraduate applications through UCAS, selecting up to five courses (with earlier October deadlines for Oxford, Cambridge and most medicine, dentistry and veterinary courses). Nationality alone does not automatically guarantee Home fee status: UK universities assess both immigration status and ordinary residence in the UK and Islands before the course start date.\n\nIf your fee status is borderline — for example, if you are a British or Irish citizen who has lived outside the UK and Ireland in recent years — complete the university’s fee-status questionnaire carefully and verify eligibility rules on GOV.UK or SAAS before accepting an offer.',
        sourceUrls: [govUkFinance, saasUrl],
      },
      {
        headingEn: 'Linking UK Student Finance or SAAS to your course',
        bodyEn:
          'Eligible undergraduates in England apply through Student Finance on GOV.UK for a Tuition Fee Loan (paid directly to the university or college) and a means-tested Maintenance Loan (paid into your bank account toward living costs), with separate devolved agencies in Wales and Northern Ireland. Loan repayments begin only after you finish or leave your course and your income exceeds the statutory repayment threshold.\n\nStudents ordinarily resident in Scotland apply instead through the Student Awards Agency Scotland (SAAS), which administers tuition-fee support and bursaries/loans under Scottish residence rules. Apply as soon as your nation’s student finance window opens — you do not need a confirmed exam result before submitting your initial finance application.',
        sourceUrls: [govUkFinance, saasUrl],
      },
      {
        headingEn: 'Ireland: the CAO application timetable and access routes',
        bodyEn:
          'In Ireland, the Central Applications Office (CAO) processes undergraduate applications on behalf of Irish Higher Education Institutions (HEIs), while admissions decisions remain with the institutions themselves. For the 2027 CAO cycle, online applicants who register before 20 January pay a reduced €35 fee, and the normal closing date for applications is 1 February at 17:00.\n\nDomestic applicants should also check whether they qualify for national access pathways listed by the CAO — including the Disability Access Route to Education (DARE), the Higher Education Access Route (HEAR), QQI FET links, or mature-applicant assessment — each of which carries strict supporting-document deadlines in the CAO Handbook.',
        sourceUrls: [caoUrl],
      },
      {
        headingEn: 'SUSI grants and Ireland’s Free Fees Initiative',
        bodyEn:
          'Student Universal Support Ireland (SUSI) is Ireland’s national awarding authority for further and higher education grants. Eligible domestic and qualifying EU/EEA students register in the SUSI student portal to be assessed for student contribution support and maintenance grants.\n\nSUSI applications operate on an annual timetable separate from your CAO preferences; check SUSI’s Eligibility Indicator and submit before the published priority closing date for your academic year.',
        sourceUrls: [susiUrl, caoUrl],
      },
    ],
    faqs: [
      {
        questionEn: 'When does the normal CAO application window close for 2027 entry?',
        answerEn:
          'The CAO lists an early-bird online application fee of €35 before 20 January and a normal closing date of 1 February at 17:00 for 2027 entry. Always confirm restricted-course and change-of-mind dates in the current CAO Handbook.',
        sourceUrls: [caoUrl],
      },
      {
        questionEn: 'Are UK Tuition Fee Loans paid to the student or to the university?',
        answerEn:
          'GOV.UK states that Tuition Fee Loans are paid directly to your university or college, while Maintenance Loans are paid into your bank account.',
        sourceUrls: [govUkFinance],
      },
    ],
    relatedExamSlugs: ['a-levels', 'esat', 'tmua', 'ucat', 'lnat', 'hpat'],
    relatedCollegeSlugs: ['university-of-oxford', 'university-of-cambridge', 'trinity-college-dublin', 'university-college-dublin', 'university-of-edinburgh'],
    relatedGuideSlugs: [
      'uk-student-finance-loans-explained-tuition-and-maintenance',
      'saas-student-funding-in-scotland-explained',
      'ireland-free-fees-initiative-and-susi-grants-explained',
      'ucas-application-process-explained',
    ],
    sources: [
      { label: 'GOV.UK — Student finance for undergraduates: overview', url: govUkFinance },
      { label: 'Student Awards Agency Scotland (SAAS)', url: saasUrl },
      { label: 'Central Applications Office (CAO) — 2027 dates and fees', url: caoUrl },
      { label: 'SUSI — Student Universal Support Ireland', url: susiUrl },
    ],
    lastVerified: '2026-11-29',
    keywords: [
      'UK home student UCAS guide',
      'CAO 2027 Ireland application',
      'UK Student Finance and SAAS',
      'SUSI grant Ireland',
      'Home fee status UK university',
    ],
    tags: ['applying-to-uk-ireland-in-depth'],
  },
  {
    slug: 'eu-and-domestic-student-finance-duo-su-and-csn-explained',
    category: 'scholarships',
    region: 'europe',
    audience: 'domestic',
    titleEn: 'European Domestic & EU Student Finance: DUO, SU & CSN Guide',
    descriptionEn:
      'How national student-finance agencies in Europe — including DUO in the Netherlands, SU in Denmark and CSN in Sweden — support citizens and eligible EU/EEA residents.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'How statutory student finance works in Europe',
        bodyEn:
          'Unlike international merit scholarships, domestic student finance in European Union and EEA states is administered by national statutory agencies under citizenship, permanent-residence or EU worker/family equal-status rules. Public universities in many EU countries charge either zero tuition (for example in Denmark and Sweden for domestic and EU/EEA students) or regulated statutory tuition fees (as in the Netherlands), paired with monthly living-cost grants and loans.\n\nEach country sets its own age limits, study-progress requirements and repayment conversions. Always verify your exact nationality or equal-status category on the national agency’s official portal before relying on state support.',
        sourceUrls: [duoUrl, suUrl, csnUrl],
      },
      {
        headingEn: 'Netherlands: DUO student finance components',
        bodyEn:
          'In the Netherlands, Dienst Uitvoering Onderwijs (DUO) administers student finance for Dutch nationals and non-Dutch students who hold equal rights under EU/EEA or residence rules (students who do not meet full nationality rules may still check eligibility for a tuition fees loan). For university (WO) and higher professional education (HBO) students, entitlement begins as soon as the programme starts — even if the student is under 18 — and is paid monthly.\n\nDUO student finance comprises modular components that you select yourself: the basic grant, the parental-income-tested supplementary grant (which DUO recommends always applying for once so entitlement is recalculated annually), the student travel product, an interest-bearing loan, and the tuition fees loan. Performance-related components convert into a gift only if graduation rules are met within the statutory window.',
        sourceUrls: [duoUrl],
      },
      {
        headingEn: 'Denmark: State Educational Grant and Loan Scheme (SU) and the 2027 reform',
        bodyEn:
          'Tuition at Danish public higher-education institutions is free for Danish citizens and EU/EEA students. Danish citizens aged 18 and over — and foreign citizens who meet specific EU/EEA worker or residence equal-status rules — can apply for the State Educational Grant and Loan Scheme (SU), which is taxable monthly income with tax deducted automatically at payment.\n\nDenmark adopted a major higher-education SU reform taking effect on 1 January 2027 for students who started a new higher-education programme (including starting a master’s degree after a bachelor’s) on or after 1 July 2025. Under the reformed rules, higher-education support is capped at a maximum of 70 educational grant portions (rammen); consult your university’s SU office when planning bachelor-to-master transitions.',
        sourceUrls: [suUrl],
      },
      {
        headingEn: 'Sweden: CSN grants and loans',
        bodyEn:
          'In Sweden, Centrala studiestödsnämnden (CSN) administers study grants and repayable student loans for studies in Sweden and, under specific rules, accredited study abroad. Swedish citizens qualify under domestic study-progress and age rules, while foreign citizens must establish a qualifying right to Swedish student finance through permanent residence, EU/EEA work or family connection before applying in Mina sidor.',
        sourceUrls: [csnUrl],
      },
    ],
    faqs: [
      {
        questionEn: 'Can an EU/EEA citizen studying in the Netherlands or Denmark automatically claim domestic maintenance grants?',
        answerEn:
          'EU/EEA citizens pay statutory or zero EU tuition rates, but monthly maintenance grants from DUO, SU or CSN require meeting specific non-national equal-status criteria (such as qualifying local employment or long-term residence). Verify on duo.nl, su.dk or csn.se.',
        sourceUrls: [duoUrl, suUrl, csnUrl],
      },
      {
        questionEn: 'Who is affected by Denmark’s 70-portion SU cap from January 2027?',
        answerEn:
          'According to su.dk, the reformed SU rules effective 1 January 2027 apply to students starting a new higher-education programme — including a master’s programme following a bachelor’s degree — on 1 July 2025 or later.',
        sourceUrls: [suUrl],
      },
    ],
    relatedExamSlugs: ['international-baccalaureate', 'testdaf', 'testas'],
    relatedCollegeSlugs: ['tu-delft', 'university-of-amsterdam', 'kth-royal-institute', 'aarhus-university'],
    relatedGuideSlugs: ['studielink-application-process-netherlands-explained', 'free-tuition-universities-europe'],
    sources: [
      { label: 'DUO (Netherlands) — Overview of student finance', url: duoUrl },
      { label: 'SU (Denmark) — State Educational Grant and Loan Scheme and 2027 reform', url: suUrl },
      { label: 'CSN (Sweden) — Right to Swedish student finance', url: csnUrl },
    ],
    lastVerified: '2026-11-29',
    keywords: [
      'DUO student finance Netherlands',
      'Denmark SU grant 2027 reform',
      'CSN student finance Sweden',
      'EU domestic student funding',
    ],
    tags: ['europe-scholarships-in-depth', 'applying-and-living-in-europe'],
  },
  {
    slug: 'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    category: 'admissions',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'Australia & NZ Domestic Study: CSPs, HECS-HELP & StudyLink',
    descriptionEn:
      'How Australian and New Zealand citizens and eligible residents apply through TACs or directly, fund Commonwealth Supported Places with HECS-HELP, and use StudyLink.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Australian undergraduate entry through Tertiary Admissions Centres (TACs)',
        bodyEn:
          'Australian domestic school leavers (Year 12) and many non-school-leaver undergraduate applicants apply through state-based Tertiary Admissions Centres — such as UAC in New South Wales and the ACT, VTAC in Victoria, QTAC in Queensland, SATAC in South Australia and the Northern Territory, and TISC in Western Australia. Selection commonly uses the Australian Tertiary Admission Rank (ATAR) alongside subject prerequisites, portfolio/test rules (such as UCAT ANZ for medicine and dentistry) and equity or early-offer schemes like UAC’s Educational Access Scheme (EAS) and Schools Recommendation Scheme (SRS).',
        sourceUrls: [uacUrl],
      },
      {
        headingEn: 'Commonwealth Supported Places (CSPs) and HECS-HELP loans',
        bodyEn:
          'Most domestic undergraduate places at Australian public universities are Commonwealth Supported Places (CSPs). In a CSP, the Australian Government pays a direct subsidy toward the cost of your education — which is not a loan and does not have to be repaid — while the student is responsible only for the remaining "student contribution amount" set by subject band.\n\nEligible citizens and qualifying permanent humanitarian/New Zealand Special Category Visa holders who meet residency rules can defer their student contribution amount through a HECS-HELP loan. To receive HECS-HELP, you must hold a Unique Student Identifier (USI), a Tax File Number (TFN), sufficient Student Learning Entitlement (SLE) and HELP balance, and submit your Request for Commonwealth support and HECS-HELP form to your university by the census date. Repayments are income-contingent through the tax system.',
        sourceUrls: [cspUrl, hecsUrl],
      },
      {
        headingEn: 'New Zealand domestic entry and StudyLink support',
        bodyEn:
          'In New Zealand, domestic students (New Zealand citizens and qualifying residence-class visa holders, plus Australian citizens/permanent residents living in New Zealand under domestic fee rules) apply directly to each university once they meet NCEA University Entrance or equivalent standards.\n\nGovernment financial support is administered by StudyLink (Ministry of Social Development) using a RealMe login. StudyLink provides the Student Loan (covering compulsory course fees, course-related costs and borrowing for living costs) and the means-tested Student Allowance (a weekly payment that does not have to be repaid for eligible students).',
        sourceUrls: [studyLinkUrl],
      },
      {
        headingEn: 'Important update: New Zealand Fees Free ends 31 December 2026',
        bodyEn:
          'Inland Revenue’s Fees Free scheme shifted from first-year to final-year reimbursement — paid through myIR only after finishing an eligible first tertiary qualification or work-based programme started in its final year on or after 1 January 2025. On 17 September 2026, the New Zealand Government confirmed that Fees Free ends on 31 December 2026 without transitional arrangements: qualifications must be completed by 31 December 2026 to qualify. Students enrolling for 2027 onwards should budget using domestic university fees and StudyLink rather than Fees Free.',
        sourceUrls: [feesFreeUrl, studyLinkUrl],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a Commonwealth Supported Place (CSP) subsidy part of my HECS-HELP debt?',
        answerEn:
          'No. StudyAssist confirms that the government subsidy in a CSP is not a loan and does not need to be repaid; HECS-HELP covers only your remaining student contribution amount if you choose to defer it.',
        sourceUrls: [cspUrl, hecsUrl],
      },
      {
        questionEn: 'Can students starting a degree in New Zealand in 2027 claim Fees Free?',
        answerEn:
          'No. Inland Revenue (feesfree.govt.nz) states that Fees Free ends on 31 December 2026 with no transitional arrangements, and requires eligible qualifications to be completed by 31 December 2026.',
        sourceUrls: [feesFreeUrl],
      },
    ],
    relatedExamSlugs: ['ucat-anz', 'gamsat', 'stat', 'lantite', 'casper'],
    relatedCollegeSlugs: ['university-of-melbourne', 'university-of-sydney', 'unsw-sydney', 'australian-national-university', 'university-of-auckland'],
    relatedGuideSlugs: [
      'new-zealand-studylink-student-allowance-and-loan-explained',
      'acer-isat-and-stat-admission-tests-australia-explained',
      'postgraduate-research-funding-australia-new-zealand',
    ],
    sources: [
      { label: 'Australian Government StudyAssist — Commonwealth supported places (CSPs)', url: cspUrl },
      { label: 'Australian Government StudyAssist — HECS-HELP eligibility', url: hecsUrl },
      { label: 'Universities Admissions Centre (UAC) — How to get started', url: uacUrl },
      { label: 'StudyLink (New Zealand Ministry of Social Development)', url: studyLinkUrl },
      { label: 'New Zealand Inland Revenue — Fees Free (ending 31 December 2026)', url: feesFreeUrl },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: [
      'Commonwealth Supported Places CSP',
      'HECS-HELP Australia',
      'UAC ATAR domestic admission',
      'StudyLink New Zealand student loan',
      'NZ Fees Free ending 2026',
    ],
    tags: ['application-and-money-logistics-anz', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'russia-domestic-university-admission-ege-and-gosuslugi-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'domestic',
    titleEn: 'Russia Domestic University Admission: EGE & Gosuslugi Guide',
    descriptionEn:
      'How Russian school graduates and eligible CIS compatriots sit GIA-11 / the Unified State Exam (EGE) and apply for state-funded budget places through Gosuslugi VuzOnline.',
    readMinutes: 4,
    sections: [
      {
        headingEn: 'State Final Attestation (GIA-11) and the Unified State Exam (EGE)',
        bodyEn:
          'For students completing state-accredited general secondary education (Grade 11) in the Russian Federation, State Final Attestation (GIA-11) — conducted primarily through the Unified State Exam (EGE / ЕГЭ) — is mandatory and serves simultaneously as school-leaving certification and the competitive admission score for Russian bachelor’s and specialist degrees.\n\nRosobrnadzor (the Federal Service for Supervision in Education and Science) administers GIA-11 jointly with regional education authorities across Russia and at designated examination points abroad. All examination subjects except foreign languages are conducted in Russian, preceded by the qualifying final essay (or summary) required for admission to GIA-11.',
        sourceUrls: [gia11Url],
      },
      {
        headingEn: 'Subject combinations and university internal tests',
        bodyEn:
          'Russian universities publish their required EGE subject combinations and minimum qualifying thresholds each autumn ahead of the next admission campaign. Russian Language is compulsory across degree tracks, paired with profile subjects (such as Profile Mathematics, Physics, Informatics, Chemistry, Biology, History or Social Studies) set by the target faculty.\n\nCertain leading universities with special statutory status (such as Lomonosov Moscow State University and St Petersburg State University) as well as creative and specialist programmes may conduct an additional internal entrance examination (DVI) alongside EGE scores, while winners and prize-winners of approved Russian Council of School Olympiads competitions may qualify for preferential admission rules.',
        sourceUrls: [gia11Url, vuzOnlineUrl],
      },
      {
        headingEn: 'Applying via the Gosuslugi VuzOnline superservice',
        bodyEn:
          'Domestic applicants can submit documents online to participating Russian universities through the federal Gosuslugi portal’s "Postuplenie v vuz onlain" (VuzOnline) service without visiting admissions offices in person. Applicants compete either for state-funded "budget" seats (free tuition plus a state academic stipend for qualifying full-time students) or fee-paying contract seats.\n\nMonitor original-document / electronic-consent deadlines closely in VuzOnline during late July and early August, as budget seats are filled strictly in ranked priority waves.',
        sourceUrls: [vuzOnlineUrl],
      },
    ],
    faqs: [
      {
        questionEn: 'In what language are GIA-11 / EGE exams conducted?',
        answerEn:
          'Rosobrnadzor confirms that GIA-11 examinations across all school subjects except foreign-language papers are conducted in Russian.',
        sourceUrls: [gia11Url],
      },
      {
        questionEn: 'Do domestic students use the Rossotrudnichestvo quota portal or Gosuslugi?',
        answerEn:
          'Russian citizens applying to domestic budget and contract seats apply through Gosuslugi VuzOnline or university portals using EGE/internal exam results, whereas the Rossotrudnichestvo education-in-russia portal serves foreign nationals applying under the international government quota.',
        sourceUrls: [vuzOnlineUrl],
      },
    ],
    relatedExamSlugs: ['torfl'],
    relatedCollegeSlugs: ['lomonosov-moscow-state-university', 'saint-petersburg-state-university', 'higher-school-of-economics', 'moscow-institute-of-physics-and-technology'],
    relatedGuideSlugs: ['state-vs-private-universities-in-russia-cis', 'how-to-study-in-russia-complete-guide'],
    sources: [
      { label: 'Rosobrnadzor — State Final Attestation (GIA-11 / EGE)', url: gia11Url },
      { label: 'Gosuslugi — Postuplenie v vuz onlain (VuzOnline federal admission portal)', url: vuzOnlineUrl },
    ],
    lastVerified: '2026-11-29',
    keywords: [
      'Unified State Exam EGE Russia',
      'GIA-11 Rosobrnadzor',
      'Gosuslugi VuzOnline university admission',
      'budget places Russian universities',
    ],
    tags: ['russian-higher-education-system-and-degrees-explained'],
  },
  {
    slug: 'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    category: 'admissions',
    region: 'middle-east',
    audience: 'domestic',
    titleEn: 'Gulf Citizen & Resident Admissions: UAE, Oman & State Grants',
    descriptionEn:
      'How UAE, Omani and GCC citizens and local secondary graduates apply through national portals and public universities, meet English/math testing rules, and access citizen funding.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Citizen vs resident domestic pathways in the Gulf',
        bodyEn:
          'Higher education across the Gulf Cooperation Council (GCC) separates public national universities — where host-country citizens often qualify for state-funded undergraduate study or dedicated citizen scholarship tiers — from fee-charging international branch campuses and private accredited universities.\n\nExpatriate students who complete secondary school inside the UAE, Qatar, Saudi Arabia, Oman, Bahrain or Kuwait apply without needing overseas travel for entrance sittings, must often obtain local Ministry of Education high-school equivalency for non-ministry curricula (such as British, IB, American or CBSE boards), and compete for merit scholarships rather than citizen-only state tuition exemptions.',
        sourceUrls: [uaeuAdm, kuUg, squHeac],
      },
      {
        headingEn: 'UAE federal and research universities: UAEU and Khalifa University',
        bodyEn:
          'In the United Arab Emirates, UAE nationals and qualifying applicants apply to federal institutions such as United Arab Emirates University (UAEU) and research universities such as Khalifa University using accredited secondary transcripts alongside required English and quantitative benchmarks.\n\nKhalifa University’s undergraduate admissions accept IELTS Academic or TOEFL iBT alongside mathematics readiness demonstrated through curriculum prerequisites or tests such as SAT Math, AP, IB or A-Level Mathematics, while postgraduate applicants submit degree transcripts, references, a statement of purpose, and programme-specific GRE, EmSAT or test-centre English scores (Khalifa notes that TOEFL iBT Home Edition and GRE Home Edition are not accepted).',
        sourceUrls: [uaeuAdm, kuUg, kuPg],
      },
      {
        headingEn: 'Oman: centralised undergraduate placement via HEAC',
        bodyEn:
          'In Oman, Omani students holding the General Education Diploma (or a recognized equivalent secondary qualification) apply for public undergraduate seats — including at Sultan Qaboos University — through the national Higher Education Admission Center (HEAC) electronic preference system rather than submitting separate undergraduate forms to each public college.\n\nNon-Omani residents and international students instead apply through each university’s fee-based or scholarship track (such as Sultan Qaboos University’s Deanship of Admissions and Registration). Always verify annual subject prerequisites and portal deadlines on the national ministry and university websites.',
        sourceUrls: [squHeac],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Omani high-school graduates apply to Sultan Qaboos University?',
        answerEn:
          'Sultan Qaboos University confirms that Omani students holding the General Education Diploma or equivalent apply for undergraduate admission centrally through Oman’s Higher Education Admission Center (HEAC).',
        sourceUrls: [squHeac],
      },
      {
        questionEn: 'Does Khalifa University accept at-home TOEFL or GRE scores for graduate admission?',
        answerEn:
          'No. Khalifa University’s postgraduate admissions page specifies IELTS Academic or test-centre TOEFL iBT and states that TOEFL iBT Home Edition and GRE Home Edition are not accepted.',
        sourceUrls: [kuPg],
      },
    ],
    relatedExamSlugs: ['emsat', 'ielts', 'toefl', 'sat', 'gre'],
    relatedCollegeSlugs: ['united-arab-emirates-university', 'khalifa-university', 'sultan-qaboos-university', 'qatar-university'],
    relatedGuideSlugs: ['are-gulf-universities-tuition-free', 'school-certificate-equivalency-for-gulf-universities'],
    sources: [
      { label: 'United Arab Emirates University — Undergraduate & graduate admissions', url: uaeuAdm },
      { label: 'Khalifa University — Undergraduate admissions', url: kuUg },
      { label: 'Khalifa University — Postgraduate admissions', url: kuPg },
      { label: 'Sultan Qaboos University — Undergraduate admission through HEAC', url: squHeac },
    ],
    lastVerified: '2026-11-29',
    keywords: [
      'UAE national university admission',
      'Oman HEAC university admission',
      'Khalifa University domestic admission',
      'Gulf citizen university tuition',
    ],
    tags: ['gulf-scholarships-and-fees-in-depth', 'uae-national-and-private-universities-in-depth'],
  },
  {
    slug: 'hong-kong-jupas-and-singapore-domestic-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'domestic',
    titleEn: 'Hong Kong JUPAS & Singapore Domestic University Admissions',
    descriptionEn:
      'How local students in Hong Kong (JUPAS with HKDSE) and Singapore (MOE post-secondary pathways and the Tuition Grant Scheme) apply and fund undergraduate degrees.',
    readMinutes: 5,
    sections: [
      {
        headingEn: 'Hong Kong local students: JUPAS and the 332A HKDSE baseline',
        bodyEn:
          'In Hong Kong, local students taking the Hong Kong Diploma of Secondary Education Examination (HKDSE) apply to University Grants Committee (UGC)-funded bachelor’s programmes and participating self-financing programmes through the Joint University Programmes Admissions System (JUPAS) rather than the direct Non-JUPAS international portal.\n\nUnder the optimised senior-secondary curriculum documented by the HKEAA, the Heads of Universities Committee (HUCOM) revised the general core entrance baseline from the 2024/25 intake onward to "332A": Level 3 in Chinese Language, Level 3 in English Language, Level 2 in Mathematics Compulsory Part, and "Attained" in Citizenship and Social Development, alongside two or three Category A/B/C electives weighted by each university faculty.',
        sourceUrls: [hkeaaRep, hkuJupas],
      },
      {
        headingEn: 'JUPAS vs Non-JUPAS for local residents with international curricula',
        bodyEn:
          'Hong Kong permanent residents who study IB Diploma, GCE A-Levels or SAT/AP curricula instead of HKDSE apply as local students through each university’s Non-JUPAS admissions portal (enjoying local UGC tuition rates while being assessed on international school qualifications). Confirm the exact JUPAS vs Non-JUPAS eligibility definition on target universities such as HKU, CUHK and HKUST before opening an application.',
        sourceUrls: [hkuJupas],
      },
      {
        headingEn: 'Singapore local pathways and the 2027 Post-Secondary Admissions Exercise',
        bodyEn:
          'In Singapore, local students progress to autonomous universities (such as NUS, NTU, SMU, SUTD, SIT and SUSS) primarily with Singapore-Cambridge GCE A-Level certificates, polytechnic diplomas, NUS High School diplomas or IB diplomas, applying through each autonomous university’s local admissions window after results release.\n\nFor secondary students moving into pre-university and polytechnic feeders, Singapore’s Ministry of Education (MOE) notes that students sitting the new Secondary Education Certificate (SEC) from 2027 onward participate in the unified Post-Secondary Admissions Exercise (PSE) for entry to junior colleges, Millennia Institute, polytechnics and ITE.',
        sourceUrls: [sgMoeAdm],
      },
      {
        headingEn: 'Singapore’s MOE Tuition Grant Scheme for Citizens vs PRs',
        bodyEn:
          'The MOE Tuition Grant Scheme subsidises full-time undergraduate and diploma tuition at Singapore’s autonomous universities and polytechnics. Eligible Singapore Citizens who have not previously taken a Tuition Grant at the same level receive the grant automatically without a post-graduation service bond, paying the lowest Citizen subsidised fee tier.\n\nSingapore Permanent Residents (and eligible international students) who opt to take the MOE Tuition Grant receive a subsidized tuition rate but must sign a Tuition Grant Agreement committing to work for a Singapore-based entity for three years after graduation. Verify current subsidy eligibility and Post-Secondary Education Account (PSEA) / CPF Education Loan options on moe.gov.sg.',
        sourceUrls: [sgTuitionGrant],
      },
    ],
    faqs: [
      {
        questionEn: 'What does "332A" mean for HKDSE JUPAS applicants in Hong Kong?',
        answerEn:
          'Per HKEAA, HUCOM’s general entrance baseline from the 2024/25 intake is Level 3 in Chinese Language, Level 3 in English Language, Level 2 in Mathematics Compulsory Part, and "Attained (A)" in Citizenship and Social Development, plus faculty-specific elective requirements.',
        sourceUrls: [hkeaaRep],
      },
      {
        questionEn: 'Do Singapore Citizens have to serve a three-year bond for the MOE Tuition Grant?',
        answerEn:
          'No. Eligible Singapore Citizens receive the MOE Tuition Grant without a service obligation, whereas Permanent Residents and international students who take the grant sign a three-year work bond.',
        sourceUrls: [sgTuitionGrant],
      },
    ],
    relatedExamSlugs: ['hkdse', 'singapore-a-level', 'a-levels', 'international-baccalaureate'],
    relatedCollegeSlugs: ['university-of-hong-kong', 'hong-kong-university-of-science-and-technology', 'chinese-university-of-hong-kong', 'national-university-of-singapore', 'nanyang-technological-university'],
    relatedGuideSlugs: ['non-jupas-application-route-for-hong-kong-universities-explained', 'national-university-of-singapore-admission-guide', 'university-of-hong-kong-admission-guide'],
    sources: [
      { label: 'HKEAA — HKDSE reporting system and 332A university baseline', url: hkeaaRep },
      { label: 'University of Hong Kong — JUPAS admissions', url: hkuJupas },
      { label: 'Singapore Ministry of Education — Post-secondary admissions exercises (PSE from 2027)', url: sgMoeAdm },
      { label: 'Singapore Ministry of Education — Tuition Grant Scheme', url: sgTuitionGrant },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-01',
    keywords: [
      'JUPAS Hong Kong HKDSE 332A',
      'Singapore local university admission',
      'MOE Tuition Grant Scheme Singapore Citizens',
      'Post-Secondary Admissions Exercise PSE 2027',
    ],
    tags: ['hong-kong-fields-and-student-life-in-depth', 'asia-intakes-deadlines-and-application-planning'],
  },
];
