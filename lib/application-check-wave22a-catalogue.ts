// Wave 22A expansion — reviewed programme eligibility profiles for all 16 Wave 21B institutions
// plus University of Wollongong (Australia & NZ), University of Canterbury (Australia & NZ),
// and Skoltech (Russia & CIS) for 9/9 destination parity (19 routes total: 324 -> 343 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave22a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const cumbriaHowToApply = 'https://www.cumbria.ac.uk/study/how-to-apply/';
const cumbriaIntlFees = 'https://www.cumbria.ac.uk/study/international-students/fees-and-finance/';
const lmcHe = 'https://www.lmc.ac.uk/courses/higher-education';
const lmcApprentice = 'https://www.lmc.ac.uk/courses/apprenticeship';
const csMscAi = 'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence';
const csMscDsba = 'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics';
const enspsMasterFile = 'https://ens-paris-saclay.fr/en/application/master-admission-file';
const enspsIntl = 'https://ens-paris-saclay.fr/en/application-international-students';
const laureaJoint = 'https://www.laurea.fi/en/education/apply-to-laurea/joint-application/';
const laureaFees = 'https://www.laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/';
const metropoliaApplying = 'https://www.metropolia.fi/en/study-at-metropolia/applying';
const metropoliaFees = 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees';
const cnaAdm = 'https://www.cna.nl.ca/admissions/';
const cnaIntl = 'https://www.cna.nl.ca/admissions/international-students';
const hctAdm = 'https://hct.ac.ae/en/admissions/';
const hctAlAin = 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/';
const rutgersApply = 'https://admissions.rutgers.edu/apply';
const rutgersNewarkNumbers = 'https://www.newark.rutgers.edu/meet-rutgers-newark/newark-numbers';
const essexEnroll = 'https://www.essex.edu/enrollment/';
const essexIntl = 'https://www.essex.edu/international-students/';
const sjccApply = 'https://www.sjcc.edu/admissions-records/apply.aspx';
const sjccFees = 'https://www.sjcc.edu/admissions-records/fees-refunds.aspx';
const evcApply = 'https://www.evc.edu/services/admissions/apply.html';
const evcAdm = 'https://www.evc.edu/services/admissions/index.html';
const sjtuUgChinese = 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/387';
const sjtuGrad = 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/267';
const nyushAdm = 'https://shanghai.nyu.edu/admissions';
const nyushUgAdm = 'https://shanghai.nyu.edu/undergraduate-admissions';
const plakshaDom = 'https://plaksha.edu.in/admissions/undergraduate/domestic';
const plakshaIntl = 'https://plaksha.edu.in/admissions/undergraduate/international';
const amityPbUg = 'https://mohali.amity.edu/ug-programe.aspx';
const amityPbFees = 'https://mohali.amity.edu/fee-structure.aspx';
const uowApply = 'https://www.uow.edu.au/study/international/apply/';
const uowExc = 'https://www.uow.edu.au/study/scholarships/international/university-excellence-scholarships/';
const ucAdm = 'https://www.canterbury.ac.nz/study/getting-started/admission-and-enrolment';
const ucFees = 'https://www.canterbury.ac.nz/study/getting-started/study-and-living-costs/study-costs/international-tuition-fees';
const skoltechAdm = 'https://www.skoltech.ru/en/admissions/';
const skoltechMsc = 'https://www.skoltech.ru/en/msc-studies';

export const WAVE22A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — University of Cumbria (Lancaster) ──────────────────
  {
    id: 'cumbria-undergraduate-postgraduate-routes',
    collegeSlug: 'university-of-cumbria',
    university: 'University of Cumbria',
    name: 'Undergraduate, Postgraduate & PGCE Routes (Lancaster Campus)',
    region: 'uk-ireland',
    officialUrl: cumbriaHowToApply,
    scope: 'Course-level application routing and 2026/27–2027/28 international tuition schedules at the University of Cumbria.',
    intake: '2026/27 & 2027/28 Intakes',
    reviewed: reviewedWave22a,
    rules: [
      ...from(cumbriaHowToApply, [
        {
          id: 'cumbria-course-level-routing',
          kind: 'confirm',
          title: 'Select your course level (Undergraduate, Postgraduate, PGCE, or RPL)',
          detail: 'University of Cumbria separates application procedures by course level across Undergraduate, Postgraduate, PGCE / PGCE with QTS, and Recognition of Prior Learning (RPL) pathways.',
          action: 'Follow the course-level application route on cumbria.ac.uk/study/how-to-apply/',
        },
      ]),
      ...from(cumbriaIntlFees, [
        {
          id: 'cumbria-2027-intl-fees',
          kind: 'prepare',
          title: 'Budget for published 2027/28 international annual tuition bands',
          detail: 'For 2027/28 entry, University of Cumbria publishes international annual tuition of GBP 16,800 for full-time BA, BSc, BEng, LLB, DipHE, CertHE, and foundation-degree courses (2026/27: GBP 16,000), GBP 18,245 for Social Work and pre-registration health degrees (2026/27: GBP 17,800), and GBP 16,800 for full-time taught Master’s such as MA Education and MSc Forest Science.',
          action: 'Confirm your exact course fee and payment rules on cumbria.ac.uk/study/international-students/fees-and-finance/',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — Lancaster & Morecambe College (Lancaster) ──────────
  {
    id: 'lmc-higher-education-and-apprenticeships',
    collegeSlug: 'lancaster-and-morecambe-college',
    university: 'Lancaster & Morecambe College',
    name: 'Pearson Higher Education (HNC/HND) & Apprenticeship Pathways',
    region: 'uk-ireland',
    officialUrl: lmcHe,
    scope: 'Pearson-awarded Higher Education courses (delivered in partnership with The Lakes College) and employer-linked Apprenticeships at Lancaster & Morecambe College.',
    intake: 'Academic & Apprenticeship Intakes',
    reviewed: reviewedWave22a,
    rules: [
      ...from(lmcHe, [
        {
          id: 'lmc-he-pearson-lakes',
          kind: 'confirm',
          title: 'Confirm Pearson-awarded Higher Education (Level 4+ HNC) partnership delivery',
          detail: 'Lancaster & Morecambe College delivers its Higher Education programmes in partnership with The Lakes College, with Pearson as the awarding body across Level 4 HNC routes such as Public Services and Community Sport & Physical Activity.',
          action: 'Review active Higher Education courses and published tuition on lmc.ac.uk/courses/higher-education',
        },
      ]),
      ...from(lmcApprentice, [
        {
          id: 'lmc-apprenticeship-employer-match',
          kind: 'prepare',
          title: 'Apply to an apprenticeship programme or listed employer vacancy',
          detail: 'Apprenticeship applicants can either apply for a listed apprenticeship course so LMC’s Engagement Team can match them with a local employer, or apply directly to an advertised employer vacancy for Day Release / Block Release delivery.',
          action: 'Explore active apprenticeship routes and vacancies on lmc.ac.uk/courses/apprenticeship',
        },
      ]),
    ],
  },

  // ── 3. Europe — CentraleSupélec (Gif-sur-Yvette / Paris-Saclay) ──────────
  {
    id: 'centralesupelec-msc-ai-and-dsba',
    collegeSlug: 'centralesupelec',
    university: 'CentraleSupélec',
    name: 'MSc in Artificial Intelligence & MSc in DataSciences and Business Analytics',
    region: 'europe',
    officialUrl: csMscAi,
    scope: 'English-taught MSc admissions at CentraleSupélec, including M1 degree eligibility, EUR 100 application fee, and accepted English proficiency tests.',
    intake: 'Annual Round-Based Admissions',
    reviewed: reviewedWave22a,
    rules: [
      ...from(csMscAi, [
        {
          id: 'cs-msc-ai-degree-fee-english',
          kind: 'confirm',
          title: 'Meet M1 degree prerequisites, EUR 100 fee, and English B2 minimum scores',
          detail: 'MSc in Artificial Intelligence (M1 entry) accepts candidates holding an L3 in science, a 3- or 4-year Bachelor of Science, Business School degree, BUT, or LAS, with a non-refundable EUR 100 application fee and English proficiency of TOEFL iBT 95 (or 5/6 on the post-January 2026 scale) or IELTS Academic / IELTS Online 6.5 (exempt if completing an English-taught degree within the last three years).',
          action: 'Confirm current M1/M2 eligibility and application rounds on centralesupelec.fr/en/programmes/master-science-artificial-intelligence',
        },
      ]),
      ...from(csMscDsba, [
        {
          id: 'cs-msc-dsba-online-submission',
          kind: 'prepare',
          title: 'Complete all documents before locking your round-based online file',
          detail: 'CentraleSupélec reviews MSc in DataSciences and Business Analytics applications across multiple admission rounds; once submitted online, an application cannot be edited and is evaluated holistically by the admission committee.',
          action: 'Check current DSBA round deadlines and document checklists on centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics',
        },
      ]),
    ],
  },

  // ── 4. Europe — École normale supérieure Paris-Saclay (Gif-sur-Yvette) ───
  {
    id: 'ens-paris-saclay-master-file-international',
    collegeSlug: 'ens-paris-saclay',
    university: 'École normale supérieure Paris-Saclay',
    name: 'ENS Paris-Saclay Diploma (Normalien-Student Admission on File)',
    region: 'europe',
    officialUrl: enspsMasterFile,
    scope: 'Application-on-file recruitment to the ENS Paris-Saclay diploma (normalien-student status) across L2/L3 entry levels and French-language requirements for international candidates.',
    intake: 'Annual Department Recruitment Cycle',
    reviewed: reviewedWave22a,
    rules: [
      ...from(enspsMasterFile, [
        {
          id: 'ensps-normalien-student-l2-l3',
          kind: 'confirm',
          title: 'Verify L2 (1st-year) or L3 (2nd-year) enrolment for normalien-student file review',
          detail: 'ENS Paris-Saclay recruits normalien-students on the basis of academic record and, where required, an oral admission test; applicants must be enrolled in an L2 (or equivalent) programme for 1st-year recruitment or an L3 (or equivalent) programme for 2nd-year recruitment across Basic and Engineering Sciences, Saphire, or Humanities and Social Sciences (SHS).',
          action: 'Confirm department calendars and oral-test requirements on ens-paris-saclay.fr/en/application/master-admission-file',
        },
      ]),
      ...from(enspsIntl, [
        {
          id: 'ensps-french-proficiency-check',
          kind: 'prepare',
          title: 'Confirm French language readiness for French-taught ENS coursework',
          detail: 'ENS Paris-Saclay advises international applicants that sufficient proficiency in French is imperative to follow courses taught in French, and that exchange students must apply through their home institution rather than individually.',
          action: 'Check individual vs. exchange international steps on ens-paris-saclay.fr/en/application-international-students',
        },
      ]),
    ],
  },

  // ── 5. Europe — Laurea University of Applied Sciences (Espoo) ────────────
  {
    id: 'laurea-english-bachelor-master-joint',
    collegeSlug: 'laurea-university-of-applied-sciences',
    university: 'Laurea University of Applied Sciences',
    name: 'English-Taught Bachelor’s & Master’s Degrees (Joint Application)',
    region: 'europe',
    officialUrl: laureaJoint,
    scope: 'Joint Application routes and published non-EU/EEA annual tuition rates at Laurea University of Applied Sciences.',
    intake: 'Joint & Separate Application Cycles',
    reviewed: reviewedWave22a,
    rules: [
      ...from(laureaJoint, [
        {
          id: 'laurea-joint-programmes',
          kind: 'confirm',
          title: 'Match your degree track to Laurea’s Joint Application or Separate Application',
          detail: 'Laurea routes English-taught Bachelor’s degrees (including Business Information Technology tracks in Cyber Security and Developing Digital Services, Nursing, Social Services, and Safety, Security and Risk Management) and Master School programmes through Finland’s Joint Application or International Separate Application.',
          action: 'Verify current application periods on laurea.fi/en/education/apply-to-laurea/joint-application/',
        },
      ]),
      ...from(laureaFees, [
        {
          id: 'laurea-non-eu-tuition-registration',
          kind: 'prepare',
          title: 'Plan for EUR 9,500 (Bachelor’s) or EUR 11,000 (Master’s) annual non-EU/EEA tuition',
          detail: 'For students admitted from autumn 2024 onwards (study entitlement starting 1 January 2025 or later), Laurea sets non-EU/EEA tuition at EUR 9,500 per academic year (EUR 4,750/semester) for Bachelor’s degrees (normal duration 3.5 years) and EUR 11,000 per academic year (EUR 5,500/semester) for Master’s degrees (normal duration 1.5–2.5 years); tuition-liable students must pay tuition before registering as present each academic year.',
          action: 'Verify tuition liability, exemptions, and payment terms on laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/',
        },
      ]),
    ],
  },

  // ── 6. Europe — Metropolia University of Applied Sciences – Karamalmi ────
  {
    id: 'metropolia-karamalmi-joint-application',
    collegeSlug: 'metropolia-university-of-applied-sciences-karamalmi',
    university: 'Metropolia University of Applied Sciences – Karamalmi',
    name: 'English-Taught Bachelor’s & Master’s Degrees (Spring Joint Application)',
    region: 'europe',
    officialUrl: metropoliaApplying,
    scope: 'Metropolia’s Spring Joint Application (7–21 January 2027), post-July 2027 non-EU/EEA annual tuition schedule, and statutory exemption rules.',
    intake: 'Spring Joint (7–21 Jan 2027)',
    reviewed: reviewedWave22a,
    rules: [
      ...from(metropoliaApplying, [
        {
          id: 'metropolia-spring-joint-2027',
          kind: 'confirm',
          title: 'Apply during the Spring Joint Application (7–21 January 2027)',
          detail: 'Metropolia publishes its Spring Joint Application window as 7–21 January 2027 for Bachelor’s and Master’s degree programmes, and grants scholarships based on a Finnish language level test completed during the academic year.',
          action: 'Confirm Karamalmi campus programme delivery and application steps on metropolia.fi/en/study-at-metropolia/applying',
        },
      ]),
      ...from(metropoliaFees, [
        {
          id: 'metropolia-2027-tuition-exemptions',
          kind: 'prepare',
          title: 'Review post-31 July 2027 tuition (EUR 11,500–12,500/yr) and Dec 2024 permit rules',
          detail: 'For non-EU/EEA students whose study right starts after 31 July 2027, Metropolia publishes annual fees of EUR 11,500 for most Bachelor’s (e.g., Information Technology, Robotics Engineering, Smart Automation), EUR 12,000 for 3D Game Art, Game Design, XR Design, and Sustainable Fashion Business Management, and EUR 12,500 for Master’s degrees; under Universities of Applied Sciences Act changes effective 1 December 2024, students whose first Finnish residence permit was granted for studying remain tuition-liable even if later holding a Type A permit.',
          action: 'Upload any fee-exemption document and verify rates on metropolia.fi/en/study-at-metropolia/tuition-fees',
        },
      ]),
    ],
  },

  // ── 7. Canada — College of the North Atlantic – St. John’s ───────────────
  {
    id: 'cna-st-johns-diploma-certificate-routes',
    collegeSlug: 'college-of-the-north-atlantic-st-johns',
    university: 'College of the North Atlantic – St. John’s (Prince Philip Drive)',
    name: 'Career Diplomas, Certificates & Applied Credentials',
    region: 'canada',
    officialUrl: cnaAdm,
    scope: 'Domestic and international admissions, study-permit updates, and PayMyTuition payment workflows at College of the North Atlantic.',
    intake: 'Published Term Intakes',
    reviewed: reviewedWave22a,
    rules: [
      ...from(cnaAdm, [
        {
          id: 'cna-campus-delivery-options',
          kind: 'confirm',
          title: 'Choose in-person, blended, or online delivery and confirm Prince Philip Drive availability',
          detail: 'College of the North Atlantic offers credentials ranging from academic upgrading to career-focused diplomas and bachelor’s-level pathways across onsite, blended, and online formats.',
          action: 'Confirm programme admission requirements and campus availability on cna.nl.ca/admissions/',
        },
      ]),
      ...from(cnaIntl, [
        {
          id: 'cna-intl-ircc-paymytuition',
          kind: 'prepare',
          title: 'Review IRCC updates, age/language criteria, and PayMyTuition fee payment',
          detail: 'International applicants must satisfy CNA’s published eligibility, age, and language requirements, track Immigration, Refugees and Citizenship Canada (IRCC) study-permit updates, and review CNA’s PayMyTuition and refund policies before paying deposits.',
          action: 'Follow the international checklist and IRCC notices on cna.nl.ca/admissions/international-students',
        },
      ]),
    ],
  },

  // ── 8. Middle East — Higher Colleges of Technology – Al Ain Campuses ─────
  {
    id: 'hct-al-ain-applied-degree-admissions',
    collegeSlug: 'higher-colleges-of-technology-al-ain',
    university: 'Higher Colleges of Technology – Al Ain Campuses',
    name: 'Applied Bachelor’s & Diploma Programmes (Al Ain)',
    region: 'middle-east',
    officialUrl: hctAdm,
    scope: 'Admissions divisions and Al Ain campus availability across Higher Colleges of Technology’s applied faculties.',
    intake: 'Published Academic Year Intakes',
    reviewed: reviewedWave22a,
    rules: [
      ...from(hctAdm, [
        {
          id: 'hct-admissions-divisions',
          kind: 'confirm',
          title: 'Confirm domestic vs. international admission route and faculty prerequisites',
          detail: 'Higher Colleges of Technology publishes separate Entry Requirements and International Admissions guidance across its Applied Media, Business, Computer Information Science, Education, Engineering Technology & Science, and Health Sciences faculties.',
          action: 'Check active entry requirements and intake windows on hct.ac.ae/en/admissions/',
        },
      ]),
      ...from(hctAlAin, [
        {
          id: 'hct-al-ain-campus-check',
          kind: 'prepare',
          title: 'Verify programme availability at HCT-Al Ain Campuses',
          detail: 'HCT operates dedicated Al Ain campuses within its UAE campus network; applicants should confirm that their chosen degree concentration and delivery format are offered at Al Ain during the target intake.',
          action: 'Confirm Al Ain campus facilities and offerings on hct.ac.ae/en/campuses/hct-al-ain-campuses/',
        },
      ]),
    ],
  },

  // ── 9. USA — Rutgers University–Newark ───────────────────────────────────
  {
    id: 'rutgers-newark-undergraduate-admissions',
    collegeSlug: 'rutgers-university-newark',
    university: 'Rutgers University–Newark',
    name: 'Undergraduate First-Year & Transfer Admissions',
    region: 'usa',
    officialUrl: rutgersApply,
    scope: 'First-year (Common App or Rutgers Application) and transfer (Rutgers Application only) routes plus typical 2025–2026 Rutgers–Newark tuition figures.',
    intake: 'Early Action, Regular & Transfer',
    reviewed: reviewedWave22a,
    rules: [
      ...from(rutgersApply, [
        {
          id: 'rutgers-single-platform-holistic',
          kind: 'confirm',
          title: 'Submit via ONE platform (Common App or Rutgers Application; transfers use Rutgers Application)',
          detail: 'First-year applicants who have never enrolled in a Rutgers degree programme choose either the Common App or the Rutgers Application (never both), while transfer applicants must use the Rutgers Application; applications undergo holistic review covering academic strength, essay, extracurriculars, and school choice.',
          action: 'Confirm deadlines and required credentials on admissions.rutgers.edu/apply',
        },
      ]),
      ...from(rutgersNewarkNumbers, [
        {
          id: 'rutgers-newark-2025-26-costs',
          kind: 'prepare',
          title: 'Budget typical Newark tuition (USD 14,933 in-state / USD 35,758 out-of-state)',
          detail: 'Rutgers–Newark publishes typical 2025–2026 undergraduate tuition-only figures of USD 14,933 (in-state) and USD 35,758 (out-of-state), alongside total tuition, fees, room, and board estimates of USD 23,983–33,444 (in-state) and USD 44,763–54,269 (out-of-state).',
          action: 'Verify current academic-year Newark tuition and aid on newark.rutgers.edu/meet-rutgers-newark/newark-numbers',
        },
      ]),
    ],
  },

  // ── 10. USA — Essex County College (Newark) ──────────────────────────────
  {
    id: 'essex-county-college-associate-f1',
    collegeSlug: 'essex-county-college',
    university: 'Essex County College',
    name: 'Associate Degrees, Certificates & F-1 International Admissions',
    region: 'usa',
    officialUrl: essexEnroll,
    scope: 'Open-access enrolment services and F-1 international student admission requirements at Essex County College in Newark, New Jersey.',
    intake: 'Fall & Spring (No Summer F-1)',
    reviewed: reviewedWave22a,
    rules: [
      ...from(essexEnroll, [
        {
          id: 'essex-enrollment-divisions',
          kind: 'confirm',
          title: 'Complete Essex County College enrolment steps and division advising',
          detail: 'Essex County College coordinates onboarding through Enrollment Services across academic divisions including Biology, Chemistry & Physics, Math Engineering Technology & Computer Science, Humanities & Bilingual Studies, and Educational Opportunity Fund (EOF) support.',
          action: 'Review enrolment onboarding and advising steps on essex.edu/enrollment/',
        },
      ]),
      ...from(essexIntl, [
        {
          id: 'essex-f1-intl-documentation',
          kind: 'prepare',
          title: 'Submit F-1 international admission credentials and financial proof',
          detail: 'Prospective F-1 visa students must follow Essex County College’s International Students admissions process for Fall (May 1 deadline) or Spring (August 1 deadline) — international applications are not accepted for Summer Sessions and F-1 students may not enroll in summer-only programs — including foreign credential evaluation, English proficiency checks, and required financial support documentation for Form I-20 issuance.',
          action: 'Verify active F-1 deadlines, bank-proof amounts, and checklists on essex.edu/international-students/',
        },
      ]),
    ],
  },

  // ── 11. USA — San José City College (San José, California) ───────────────
  {
    id: 'sjcc-open-access-associate-transfer',
    collegeSlug: 'san-jose-city-college',
    university: 'San José City College',
    name: 'Associate Degrees, Transfer & Certificates',
    region: 'usa',
    officialUrl: sjccApply,
    scope: 'San José City College admissions onboarding, Self-Guided Placement, and district fee/refund rules.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave22a,
    rules: [
      ...from(sjccApply, [
        {
          id: 'sjcc-admissions-placement',
          kind: 'confirm',
          title: 'Complete online admission and Assessment & Self-Guided Placement',
          detail: 'New students apply through San José City College’s Admissions & Records onboarding flow (with separate Concurrent/Dual Enrollment guidance for high schoolers) and complete Assessment & Self-Guided Placement before course registration.',
          action: 'Follow the Get Started admission checklist on sjcc.edu/admissions-records/apply.aspx',
        },
      ]),
      ...from(sjccFees, [
        {
          id: 'sjcc-fees-refund-deadlines',
          kind: 'prepare',
          title: 'Check California resident vs. non-resident tuition, payment plans, and refund deadlines',
          detail: 'San José City College publishes per-unit enrolment and non-resident tuition schedules, payment-plan rules, and strict census-day refund and drop-for-nonpayment policies through Admissions & Records.',
          action: 'Verify current per-unit fees and refund dates on sjcc.edu/admissions-records/fees-refunds.aspx',
        },
      ]),
    ],
  },

  // ── 12. USA — Evergreen Valley College (San José, California) ────────────
  {
    id: 'evc-cccapply-associate-transfer',
    collegeSlug: 'evergreen-valley-college',
    university: 'Evergreen Valley College',
    name: 'Five-Step CCCApply Associate & Transfer Admissions',
    region: 'usa',
    officialUrl: evcApply,
    scope: 'Five-step CCCApply admission workflow, returning-student reactivation, and dual-enrolment/international routing at Evergreen Valley College.',
    intake: 'Intersession & Spring (See Calendar)',
    reviewed: reviewedWave22a,
    rules: [
      ...from(evcApply, [
        {
          id: 'evc-cccapply-five-steps',
          kind: 'confirm',
          title: 'Follow EVC’s 5-step admission process (or reactivate CCCApply if away > 1 year)',
          detail: 'Evergreen Valley College uses a five-step onboarding sequence starting with Apply for Admission via CCCApply; returning students away for more than one year must reactivate their CCCApply account, while high school dual-enrolment, non-resident/international, and free noncredit ESL/digital-literacy applicants follow dedicated application paths.',
          action: 'Start the 5-step admission workflow on evc.edu/services/admissions/apply.html',
        },
      ]),
      ...from(evcAdm, [
        {
          id: 'evc-transcripts-ap-drop-dates',
          kind: 'prepare',
          title: 'Submit transcripts/AP score evaluations and watch non-payment drop dates',
          detail: 'Admissions & Records handles transcript evaluation, AP score credit, residency-change petitions, and term calendar milestones including intersession start dates and Spring drop-for-non-payment deadlines.',
          action: 'Check academic calendar deadlines and admissions forms on evc.edu/services/admissions/index.html',
        },
      ]),
    ],
  },

  // ── 13. East & SE Asia — Shanghai Jiao Tong University (Shanghai) ────────
  {
    id: 'sjtu-international-ug-and-grad',
    collegeSlug: 'shanghai-jiao-tong-university',
    university: 'Shanghai Jiao Tong University',
    name: '2027 International Undergraduate (Chinese-Taught) & Graduate Degrees',
    region: 'east-southeast-asia',
    officialUrl: sjtuGrad,
    scope: 'SJTU’s 2027 international graduate timeline (Nov 5, 2026–May 31, 2027), RMB 800 application fee, supervision letters, and 2027 Chinese-taught undergraduate three-round calendar.',
    intake: '2027 Academic Year',
    reviewed: reviewedWave22a,
    rules: [
      ...from(sjtuGrad, [
        {
          id: 'sjtu-2027-grad-timeline-fee',
          kind: 'confirm',
          title: 'Submit via apply.sjtu.edu.cn with RMB 800 fee, passport (12+ mo), and school deadlines',
          detail: 'For 2027 international Master’s (2–3 years) and PhD (4 years) entry, applications open 5 November 2026 with deadlines of 15 December 2026 (CSC Round 1), 15 February 2027 (CSC final), 31 March 2027 (Shanghai Government & SJTU Scholarships), and 31 May 2027 (self-funded); requirements include a non-refundable RMB 800 fee, foreign ordinary passport valid 12+ months from enrolment, degree verification report, and a Letter of Intent for Supervision for listed STEM/engineering schools.',
          action: 'Verify your school’s supervision and 2027 catalog requirements on global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/267',
        },
      ]),
      ...from(sjtuUgChinese, [
        {
          id: 'sjtu-2027-ug-rounds-tuition',
          kind: 'prepare',
          title: 'Track 2027 Chinese-taught UG rounds, CSCA deadline, and RMB 50,000/yr tuition',
          detail: 'SJTU’s 2027 Chinese-taught international undergraduate route runs across three rounds (Round 1: 18 Nov 2026–5 Jan 2027; Round 2: 6 Jan–28 Feb 2027; Round 3: 1–31 Mar 2027), with conditionally pre-admitted candidates submitting CSCA scores by 30 June 2027, published tuition of RMB 50,000 per academic year, and mandatory RMB 800/year Group Comprehensive Insurance.',
          action: 'Confirm undergraduate application rounds and scholarship options on global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/387',
        },
      ]),
    ],
  },

  // ── 14. East & SE Asia — NYU Shanghai (Shanghai) ─────────────────────────
  {
    id: 'nyu-shanghai-undergraduate-admissions',
    collegeSlug: 'nyu-shanghai',
    university: 'NYU Shanghai',
    name: 'Undergraduate Liberal Arts & Sciences (Sino-American Degree)',
    region: 'east-southeast-asia',
    officialUrl: nyushUgAdm,
    scope: 'Undergraduate admission routes, Early Decision, Chinese-heritage considerations, and financial aid planning at NYU Shanghai.',
    intake: 'Early Decision & Annual UG Cycles',
    reviewed: reviewedWave22a,
    rules: [
      ...from(nyushUgAdm, [
        {
          id: 'nyush-ug-ed-heritage-check',
          kind: 'confirm',
          title: 'Confirm Early Decision procedures and Chinese-heritage eligibility rules',
          detail: 'NYU Shanghai operates as a Sino-American joint-venture university awarding an NYU degree; undergraduate applicants should review Early Decision procedures, Additional Considerations for Chinese Heritage Applicants, and Cost of Attendance / Financial Aid instructions prior to applying.',
          action: 'Review undergraduate application instructions on shanghai.nyu.edu/undergraduate-admissions',
        },
      ]),
      ...from(nyushAdm, [
        {
          id: 'nyush-admissions-aid-sessions',
          kind: 'prepare',
          title: 'Review admissions hub links for financial aid, decision access, and first-year preparation',
          detail: 'NYU Shanghai’s central admissions portal coordinates undergraduate information sessions, Applying for Financial Aid guidance, admissions decision access, and first-year enrolment preparation.',
          action: 'Check current admissions announcements and aid deadlines on shanghai.nyu.edu/admissions',
        },
      ]),
    ],
  },

  // ── 15. India — Plaksha University (Mohali, Punjab) ──────────────────────
  {
    id: 'plaksha-btech-domestic-international',
    collegeSlug: 'plaksha-university',
    university: 'Plaksha University',
    name: 'BTech Undergraduate Admissions (Aug 2027 Domestic & International)',
    region: 'india',
    officialUrl: plakshaDom,
    scope: 'August 2027 first-year BTech tuition schedules for Indian/NRI domestic applicants and Foreign National/OCI/PIO international applicants at Plaksha University in Mohali.',
    intake: 'August 2027 Intake',
    reviewed: reviewedWave22a,
    rules: [
      ...from(plakshaDom, [
        {
          id: 'plaksha-domestic-2027-fees',
          kind: 'confirm',
          title: 'Review Aug 2027 domestic BTech tuition (INR 8,82,000/yr) and residential charges',
          detail: 'For Indian Citizens and NRIs entering the August 2027 BTech intake (first year, nine-month monsoon and spring semesters), Plaksha publishes annual tuition of INR 8,82,000, hostel fee of INR 1,63,000, meal plan of INR 75,000, one-time admission fee of INR 55,000, and one-time security deposit of INR 50,000 (subject to 5%–8% annual inflation revision).',
          action: 'Verify round deadlines and domestic eligibility on plaksha.edu.in/admissions/undergraduate/domestic',
        },
      ]),
      ...from(plakshaIntl, [
        {
          id: 'plaksha-intl-2027-supplementary',
          kind: 'prepare',
          title: 'Account for the INR 1,50,000 international supplementary fee (Foreign / OCI / PIO)',
          detail: 'Foreign Nationals including OCI and PIO applicants entering the August 2027 BTech intake pay the same base annual tuition (INR 8,82,000), hostel (INR 1,63,000), meal plan (INR 75,000), one-time admission fee (INR 55,000), and refundable deposit (INR 50,000) plus an annual INR 1,50,000 Supplementary Fee for international academic and administrative support.',
          action: 'Confirm international credential and fee rules on plaksha.edu.in/admissions/undergraduate/international',
        },
      ]),
    ],
  },

  // ── 16. India — Amity University Punjab (Mohali) ─────────────────────────
  {
    id: 'amity-punjab-mohali-ug-pg-admissions',
    collegeSlug: 'amity-university-punjab',
    university: 'Amity University Punjab',
    name: 'Undergraduate & Postgraduate Programmes Across 12+ Schools (Mohali)',
    region: 'india',
    officialUrl: amityPbUg,
    scope: 'Academic school selection and per-semester tuition structure at Amity University Punjab in Mohali.',
    intake: 'Annual Admissions Cycle',
    reviewed: reviewedWave22a,
    rules: [
      ...from(amityPbUg, [
        {
          id: 'amity-pb-schools-ug',
          kind: 'confirm',
          title: 'Identify your school and programme across Amity University Punjab’s undergraduate faculties',
          detail: 'Amity University Punjab offers undergraduate degrees across schools including Engineering and Technology, Business Administration, Architecture and Planning, Biological Sciences, Chemical Sciences, Forensic Sciences, Health Sciences, Pharmacy, Languages and Culture, Physical Sciences, Social Sciences, and Earth & Environmental Sciences.',
          action: 'Verify programme-level eligibility on mohali.amity.edu/ug-programe.aspx',
        },
      ]),
      ...from(amityPbFees, [
        {
          id: 'amity-pb-semester-fees',
          kind: 'prepare',
          title: 'Check per-semester fee tables before enrolling (published per semester, not per year)',
          detail: 'Amity University Punjab publishes its Mohali fee schedules on a per-semester basis across undergraduate, integrated, and postgraduate degrees.',
          action: 'Confirm exact per-semester tuition for your chosen degree on mohali.amity.edu/fee-structure.aspx',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ (Peer) — University of Wollongong ─────────────────
  {
    id: 'uow-international-coursework-and-hdr',
    collegeSlug: 'university-of-wollongong',
    university: 'University of Wollongong',
    name: 'International Bachelor, Postgraduate Coursework & HDR Admissions',
    region: 'australia-nz',
    officialUrl: uowApply,
    scope: 'International application timelines (4-month coursework lead time, May HDR scholarship close) and automatic 30% University Excellence Scholarships at UOW.',
    intake: '2027 Session Intakes',
    reviewed: reviewedWave22a,
    rules: [
      ...from(uowApply, [
        {
          id: 'uow-coursework-hdr-timelines',
          kind: 'confirm',
          title: 'Apply at least 4 months before intake for coursework (or by May prior year for HDR scholarships)',
          detail: 'UOW recommends submitting Bachelor and Postgraduate Coursework applications no later than 4 months before the preferred intake (subject to any fixed course closing date on Course Finder); Higher Degree Research (HDR) applications run year-round, but international HDR scholarship applications close in May of the year prior to commencement.',
          action: 'Check course closing dates and document checklists on uow.edu.au/study/international/apply/',
        },
      ]),
      ...from(uowExc, [
        {
          id: 'uow-auto-excellence-exclusions',
          kind: 'prepare',
          title: 'Check automatic 30% University Excellence Scholarship eligibility and excluded degrees',
          detail: 'International full-time applicants to eligible Australian-campus UOW undergraduate degrees are automatically assessed (no separate form) for a 30% tuition reduction for the minimum course duration (minimum WAM 50 to retain), excluding Psychology, Social Work, Education, Nutrition/Dietetics, and Exercise Science degrees.',
          action: 'Confirm 2027 eligible courses and exclusions on uow.edu.au/study/scholarships/international/university-excellence-scholarships/',
        },
      ]),
    ],
  },

  // ── 18. Australia & NZ (Peer) — University of Canterbury ─────────────────
  {
    id: 'uc-canterbury-international-admission-enrolment',
    collegeSlug: 'university-of-canterbury',
    university: 'University of Canterbury',
    name: 'Undergraduate, Master’s & Doctoral Admissions (Christchurch)',
    region: 'australia-nz',
    officialUrl: ucAdm,
    scope: 'Domestic and international admission pathways, English proficiency, and advance tuition/SSF/insurance rules at the University of Canterbury.',
    intake: '2027 & 2028 Academic Years',
    reviewed: reviewedWave22a,
    rules: [
      ...from(ucAdm, [
        {
          id: 'uc-enrolment-english-identity',
          kind: 'confirm',
          title: 'Prepare academic pathway records, English proficiency, and identity/citizenship evidence',
          detail: 'University of Canterbury publishes distinct enrolment tracks for domestic students (including StudyLink), international students (visa and insurance steps), and doctoral degrees (PhD, DMA, EdD, DHSc), requiring verified identity/citizenship records and written/spoken English proficiency for international entrants.',
          action: 'Follow your student-type enrolment checklist on canterbury.ac.nz/study/getting-started/admission-and-enrolment',
        },
      ]),
      ...from(ucFees, [
        {
          id: 'uc-intl-fee-payment-ssf-insurance',
          kind: 'prepare',
          title: 'Budget advance tuition payment (for visa evidence), SSF, and mandatory international insurance',
          detail: 'International students (other than NZ/Australian citizens/residents, formal exchange students, or onshore PhD candidates) typically pay the GST-inclusive Offer of Place tuition estimate in advance for New Zealand student visa evidence, alongside the mandatory Student Services Fee (SSF) and international student insurance.',
          action: 'Check qualification-level NZD fee bands and payment rules on University of Canterbury’s international tuition fees page',
        },
      ]),
    ],
  },

  // ── 19. Russia & CIS (Peer) — Skoltech (Moscow) ──────────────────────────
  {
    id: 'skoltech-english-msc-and-phd',
    collegeSlug: 'skoltech',
    university: 'Skolkovo Institute of Science and Technology (Skoltech)',
    name: 'English-Taught MSc (120 ECTS) & PhD Admissions',
    region: 'russia',
    officialUrl: skoltechAdm,
    scope: 'Competitive English-taught MSc and PhD admission cycles, monthly merit stipends, and 120-ECTS curriculum structure at Skoltech.',
    intake: '2027 Start (Opens in Autumn)',
    reviewed: reviewedWave22a,
    rules: [
      ...from(skoltechAdm, [
        {
          id: 'skoltech-2027-window-stipend',
          kind: 'confirm',
          title: 'Track the autumn opening for 2027 MSc/PhD admission and competitive stipend bands',
          detail: 'Skoltech conducts all instruction and communication in English and opens its 2027 Master’s and PhD intake cycle in autumn; admitted students selected competitively receive monthly scholarships starting at RUB 40,000/month (MSc) and RUB 75,000/month (PhD) for highest-scoring applicants, with international students covered by insurance under local Skoltech policies.',
          action: 'Subscribe for 2027 intake openings and deadlines on skoltech.ru/en/admissions/',
        },
      ]),
      ...from(skoltechMsc, [
        {
          id: 'skoltech-120-ects-structure',
          kind: 'prepare',
          title: 'Select from 14 two-year (120 ECTS) MSc tracks balancing theory and Year 2 research',
          detail: 'Each two-year Skoltech MSc comprises 120 ECTS credits organized into Learning Outcomes Framework streams (Year 1 focused on theoretical foundations and Year 2 predominantly on research) across 14 programmes including AI and Machine Learning, AI Robotics, Photonics & Quantum Materials, Materials Science, Life Sciences, and Petroleum Engineering.',
          action: 'Compare the 14 MSc tracks and credit streams on skoltech.ru/en/msc-studies',
        },
      ]),
    ],
  },
];
