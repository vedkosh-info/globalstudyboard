// Wave 7A expansion — reviewed programme eligibility profiles for newly guided Wave 6C and peer-destination universities across all 9 destinations.
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-04.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave7a = '2026-12-04';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const mbruMd = 'https://www.mbru.ac.ae/programs/doctor-of-medicine-md/';
const mbruBiomed = 'https://www.mbru.ac.ae/programs/master-of-science-in-biomedical-sciences/';
const cudMba = 'https://www.cud.ac.ae/programs/masters/management/master-of-business-administration';
const cudGradIntake = 'https://www.cud.ac.ae/prospective-students/graduate-programs-intake';
const cudLang = 'https://www.cud.ac.ae/prospective-students/requirements-and-placement-tests';
const gbpT177 = 'https://www.georgebrown.ca/programs/computer-programming-and-analysis-program-t177';
const gbpEng = 'https://www.georgebrown.ca/apply/admission-requirements/english-proficiency';
const kpuAdm = 'https://www.kpu.ca/admission';
const laurentianIntlUg = 'https://laurentian.ca/academics/admissions/international/undergraduate-admissions';
const laurentianLang = 'https://laurentian.ca/academics/admissions/language-requirements';
const uncFirstYear = 'https://admissions.unc.edu/apply/types-of-applications/first-year/';
const wvuFreshmen = 'https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/';
const wvuEng = 'https://www.wvu.edu/admissions/undergraduate/how-to-apply/international-students/english-language-proficiency-requirements/';
const sduIntl = 'https://sdu.edu.kz/en/international-admissions/';
const itmoMasters = 'https://int.itmo.ru/en/masters_programs';
const sapienzaIntl = 'https://www.uniroma1.it/en/pagina/applying-sapienza-international-student';
const coimbraExams = 'https://www.uc.pt/en/studyatuc/international-students/bachelors-and-integrated-masters/outras-provas/';
const coimbraIntl = 'https://www.uc.pt/en/studyatuc/international-students/';
const coimbraStatute = 'https://www.uc.pt/en/applications/international-student/';
const kthCsEntry = 'https://www.kth.se/en/studies/master/computer-science/entry-requirements-computer-science-1.419975';
const lcbBachelor = 'https://www.cordonbleu.edu/new-zealand/bachelor-of-culinary-arts-and-business/en';
const lcbMahm = 'https://www.cordonbleu.edu/new-zealand/master-of-applied-hospitality-management/en';
const upesBtechCse = 'https://www.upes.ac.in/school-of-computer-science/btech-cse';
const bitMesraProc = 'https://bitmesra.ac.in/admission/content/1/20';
const nitukAdm = 'https://nituk.ac.in/admissions';
const glasgowMscCs = 'https://www.gla.ac.uk/postgraduate/taught/computingscience/';
const warwickBscCs = 'https://warwick.ac.uk/study/undergraduate/courses/bsc-computer-science/';
const kyotoIupApply = 'https://www.iup.kyoto-u.ac.jp/apply/';
const kyotoIupElig = 'https://www.iup.kyoto-u.ac.jp/faq/eligibility/';
const kyotoIupEng = 'https://www.iup.kyoto-u.ac.jp/faq/english-language-proficiency/';
const ntuTaiwanIntl = 'https://admissions.ntu.edu.tw/apply/degree-students/international-students/';

export const WAVE7A_PROGRAMMES: CheckProgramme[] = [
  // ── Middle East ───────────────────────────────────────────────────────────
  {
    id: 'mbru-dubai-md-6-year',
    collegeSlug: 'mohammed-bin-rashid-university-of-medicine-and-health-sciences',
    university: 'Mohammed Bin Rashid University of Medicine and Health Sciences',
    name: 'Doctor of Medicine (MD) – 6 Years',
    region: 'middle-east',
    officialUrl: mbruMd,
    scope: '2027–28 entry into MBRU’s six-year undergraduate MD in Dubai Healthcare City. Applications and English test reports close 18 January 2027; no transfer credit is accepted.',
    intake: '2027–28 (Deadline 18 Jan 2027)',
    reviewed: reviewedWave7a,
    validThrough: '2027-01-18',
    rules: from(mbruMd, [
      {
        id: 'science-grades-and-ece',
        kind: 'confirm',
        title: 'Secondary science grades (or 3.0 university cGPA) plus ECE & UAE MOE equivalency',
        detail: 'High-school thresholds include UAE Elite 85% / Advanced or ATHS 90% overall and across 3 sciences, British 6 IGCSEs (3 sciences B/5+, 4 subjects A/7+) plus 3 B grades at AS/A-Level in sciences, American 90% or 3.5/4.0 cGPA (90% in 3 sciences), IB 29 excluding bonus points (min 5 in 3 sciences incl. Math, 2 at HL), or CBSE/ICSE 85% overall and in 3 sciences. Non-UAE diplomas require an ECE evaluation when applying and UAE Ministry of Education equivalency.',
        action: 'Match your curriculum and science grades against MBRU’s MD table and order ECE evaluation if educated outside the UAE',
        ways: [{
          id: 'university-graduate-entry-year-one',
          title: 'University student or bachelor’s graduate route (starts in Year 1)',
          detail: 'University students (minimum 3.0/4.0 cGPA meeting school rules) and bachelor’s graduates in basic or life/health sciences (minimum 3.0/4.0 cGPA or UK 2:1) may apply, starting from Year 1 of the integrated six-year curriculum with no transfer credits.',
          sourceUrl: mbruMd,
          checked: reviewedWave7a,
          action: 'Check MBRU’s university-student and graduate criteria if applying with tertiary credits',
        }],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'Mandatory IELTS Academic 6.0 (min 5.5 per skill) or TOEFL iBT 80 by 18 January 2027',
        detail: 'MBRU requires every MD applicant—regardless of medium of instruction or nationality—to submit a single valid IELTS Academic certificate (6.0 overall, no skill below 5.5; One Skill Retake accepted; IELTS Indicator excluded) or TOEFL iBT 80 (MyBest and PBT excluded) taken within the last two years.',
        action: 'Submit a single-sitting IELTS Academic 6.0 (min 5.5) or TOEFL iBT 80 report by 18 January 2027',
        ielts: { overall: 6, eachBand: 5.5 },
      },
      {
        id: 'entrance-exam-and-mmi',
        kind: 'prepare',
        title: '120-minute MBRU Admissions Test (13 Feb 2027) and Multiple Mini Interviews (19–21 Mar 2027)',
        detail: 'Shortlisted candidates sit an 80-question computer-based multiple-choice science exam (Biology, Chemistry, Physics and Mathematics; calculators not permitted; online for international applicants) on 13 February 2027, followed by 10–15 station Multiple Mini Interviews on 19–21 March 2027.',
        action: 'Prepare secondary-level Biology, Chemistry, Physics and Maths for the 13 February 2027 MBRU Entrance Exam and March MMI',
      },
    ]),
  },
  {
    id: 'mbru-dubai-msc-biomedical-sciences',
    collegeSlug: 'mohammed-bin-rashid-university-of-medicine-and-health-sciences',
    university: 'Mohammed Bin Rashid University of Medicine and Health Sciences',
    name: 'Master of Science in Biomedical Sciences',
    region: 'middle-east',
    officialUrl: mbruBiomed,
    scope: '2027–28 full-time two-year on-campus research master’s in genomics, OMICs, CRISPR and cell biology at MBRU Dubai. Closes 12 July 2027.',
    intake: '2027–28 (Deadline 12 Jul 2027)',
    reviewed: reviewedWave7a,
    validThrough: '2027-07-12',
    rules: from(mbruBiomed, [
      {
        id: 'biological-sciences-bachelor',
        kind: 'confirm',
        title: 'Biological sciences bachelor’s degree (3.00/4.00 cGPA) and ECE evaluation if outside UAE',
        detail: 'Applicants need a bachelor’s degree in a biological sciences discipline (such as biology, biochemistry or microbiology) with at least a 3.00/4.00 cGPA. Degrees earned outside the UAE require an ECE General with Grade Average evaluation at application and UAE Ministry of Education attestation/equivalency.',
        action: 'Verify your biological-sciences cGPA and arrange an ECE General with Grade Average evaluation if graduated outside the UAE',
        ways: [{
          id: 'conditional-cgpa-route',
          title: 'Conditional admission consideration for 2.50–2.99 cGPA',
          detail: 'MBRU states that applicants with a cGPA between 2.5 and 2.99 (or equivalent) may be considered for conditional admission, capped at 9 credit hours during the conditional period in which a 3.0/4.0 cGPA must be achieved.',
          sourceUrl: mbruBiomed,
          checked: reviewedWave7a,
          action: 'Review MBRU’s 9-credit conditional admission rule if your cGPA is between 2.50 and 2.99',
        }],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'Mandatory IELTS Academic 6.0 (min 5.5) or TOEFL iBT 80 by 12 July 2027',
        detail: 'All applicants—regardless of prior study medium or nationality—must submit IELTS Academic 6.0 overall (no skill below 5.5; One Skill Retake accepted; IELTS Indicator excluded) or TOEFL iBT 80 (MyBest and PBT excluded) taken within the last two years, before interviews around 19 July 2027.',
        action: 'Upload a valid IELTS Academic 6.0 (min 5.5) or TOEFL iBT 80 certificate before 12 July 2027',
        ielts: { overall: 6, eachBand: 5.5 },
      },
    ]),
  },
  {
    id: 'cud-dubai-mba',
    collegeSlug: 'canadian-university-dubai',
    university: 'Canadian University Dubai',
    name: 'Master of Business Administration (MBA)',
    region: 'middle-east',
    officialUrl: cudMba,
    scope: '36-credit UAE Ministry of Education-accredited MBA at City Walk Dubai across General Management, Finance, Digital Marketing and Talent Management Leadership.',
    intake: 'September, January or May',
    reviewed: reviewedWave7a,
    rules: [
      ...from(cudGradIntake, [{
        id: 'revolving-intake-and-interview',
        kind: 'prepare',
        title: 'Revolving online application (cudportal) and Pre-MBA interview screening',
        detail: 'CUD runs three MBA intakes annually—Fall (September), Spring (January) and Summer (May)—processed on a revolving basis with initial feedback typically within 3–4 working days. Any need for Pre-MBA foundation courses is determined during the admissions interview.',
        action: 'Submit your CUD online graduate application early for your target September, January or May intake',
      }]),
      ...from(cudLang, [{
        id: 'english-proficiency',
        kind: 'confirm',
        title: 'Recognised IELTS, TOEFL, PTE-A or CUD on-campus placement assessment',
        detail: 'All graduate programmes at Canadian University Dubai require English proficiency evidence via IELTS, TOEFL or PTE Academic (PTE-A), alongside UAE degree attestation/equivalency rules.',
        action: 'Check your IELTS, TOEFL or PTE-A validity for CUD graduate admission',
        ways: [{
          id: 'on-campus-cud-testing',
          title: 'On-campus IELTS (CES) or Institutional TOEFL sitting at CUD',
          detail: 'CUD’s Language Placement Tests page notes that prospective students can register for on-campus IELTS sittings (with the Center for Examination Services) or CUD’s Institutional TOEFL service.',
          sourceUrl: cudLang,
          checked: reviewedWave7a,
          action: 'Check CUD’s published on-campus Institutional TOEFL and IELTS test dates if you need a sitting in Dubai',
        }],
      }]),
    ],
  },

  // ── Canada ────────────────────────────────────────────────────────────────
  {
    id: 'george-brown-t177-computer-programming',
    collegeSlug: 'george-brown-polytechnic',
    university: 'George Brown Polytechnic',
    name: 'Computer Programming and Analysis Advanced Diploma (T177)',
    region: 'canada',
    officialUrl: gbpT177,
    scope: 'Three-year (6-semester) Ontario College Advanced Diploma at Casa Loma Campus in Toronto (January and September starts; January entrants study Semester 2 May–August).',
    intake: 'Fall 2027 / Winter 2028',
    reviewed: reviewedWave7a,
    rules: [
      ...from(gbpT177, [{
        id: 'ossd-english-and-math',
        kind: 'confirm',
        title: 'OSSD (or equivalent) with Grade 12 English (C/U) and Grade 11/12 Math, via OCAS or International Portal',
        detail: 'Applicants require an Ontario Secondary School Diploma (or country-specific international equivalent) including Grade 12 English (C or U) and Grade 11 Math (C, M or U) or Grade 12 Math (C or U). Domestic students apply via Ontario Colleges (OCAS); international students apply directly through George Brown’s Online Application System.',
        action: 'Confirm Grade 12 English and Grade 11/12 Math equivalence and select OCAS (domestic) or George Brown’s International Portal',
        ways: [{
          id: 'mature-student-assessment',
          title: 'Mature student (19+) English and Math Admissions Assessment or upgrading',
          detail: 'Applicants aged 19 or older without an OSSD may sit George Brown’s Admissions Assessment for English and Math or complete academic upgrading credits.',
          sourceUrl: gbpT177,
          checked: reviewedWave7a,
          action: 'Check George Brown’s Mature Student Admissions Assessment or upgrading courses if you are 19+ without an OSSD',
        }],
      }]),
      ...from(gbpEng, [{
        id: 'english',
        kind: 'ielts',
        title: 'Diploma-tier English proficiency: IELTS Academic 6.0 (min 5.5) or equivalent',
        detail: 'Where English proficiency testing is required for diploma entry (valid within 2 years of start), George Brown accepts IELTS Academic 6.0 (no band below 5.5), TOEFL iBT 80 (min 20), Duolingo 110 (90 production), PTE Academic 54 (min 50), CAEL 60 or Cambridge 169 (min 162).',
        action: 'Verify your IELTS 6.0 (min 5.5) or equivalent diploma-tier test score within the 2-year window',
        ielts: { overall: 6, eachBand: 5.5 },
        ways: [{
          id: 'gbp-eap-level-8',
          title: 'George Brown English for Academic Purposes (EAP) Level 8 pathway',
          detail: 'Applicants who do not yet meet direct diploma test thresholds can satisfy the language requirement by completing Level 8 of George Brown Polytechnic’s EAP programme.',
          sourceUrl: gbpEng,
          checked: reviewedWave7a,
          action: 'Review George Brown EAP Level 8 entry dates if you need pre-diploma English preparation',
        }],
      }]),
    ],
  },
  {
    id: 'kpu-undergraduate-studies',
    collegeSlug: 'kwantlen-polytechnic-university',
    university: 'Kwantlen Polytechnic University',
    name: 'Open-Intake Undergraduate Degree & Diploma Studies',
    region: 'canada',
    officialUrl: kpuAdm,
    scope: 'Undergraduate admission across KPU’s Surrey, Richmond, Langley, Cloverdale (KPU Tech) and Civic Plaza campuses in Metro Vancouver.',
    intake: 'Fall, Spring or Summer',
    reviewed: reviewedWave7a,
    rules: from(kpuAdm, [
      {
        id: 'before-and-after-apply-steps',
        kind: 'prepare',
        title: 'Online KPU application, official transcripts and confirmation deposit',
        detail: 'Prospective undergraduate, vocational and preparatory applicants follow KPU’s three-stage Admission Guide—preparing secondary/post-secondary records and checking intake dates before applying, submitting official transcripts after applying, and paying the confirmation deposit upon offer acceptance.',
        action: 'Check open vs limited-intake deadlines for your KPU faculty on kpu.ca/admission and prepare official transcripts',
        ways: [{
          id: 'preparatory-and-trades-entry',
          title: 'Preparatory / upgrading studies and Trades Foundation routes',
          detail: 'KPU’s Admission Guide provides dedicated entry tracks for preparatory/upgrading studies and Trades Foundation or Apprenticeship programmes alongside undergraduate degrees.',
          sourceUrl: kpuAdm,
          checked: reviewedWave7a,
          action: 'Explore KPU’s Preparatory or Trades Admission tracks if you are upgrading prerequisites first',
        }],
      },
      {
        id: 'english-requirement-check',
        kind: 'confirm',
        title: 'Undergraduate English proficiency (secondary English, post-secondary credits or approved test)',
        detail: 'All undergraduate, vocational and preparatory applicants must satisfy KPU’s English language proficiency requirement for their area of study before their intake document deadline.',
        action: 'Confirm how you meet KPU’s Undergraduate English Proficiency Requirement before your intake document deadline',
      },
    ]),
  },
  {
    id: 'laurentian-international-undergraduate',
    collegeSlug: 'laurentian-university',
    university: 'Laurentian University',
    name: 'International Undergraduate Degree Admission (English or French)',
    region: 'canada',
    officialUrl: laurentianIntlUg,
    scope: 'Full-time international bachelor’s entry at Laurentian University in Greater Sudbury, Ontario across English- and French-taught degree programmes.',
    intake: 'September, January or May',
    reviewed: reviewedWave7a,
    rules: [
      ...from(laurentianIntlUg, [{
        id: 'country-and-curriculum-credential',
        kind: 'confirm',
        title: 'Country-specific secondary credential plus programme subject prerequisites',
        detail: 'Published cross-regional baselines include British Pattern (5 unique GCE/IGCSE subjects with at least 2 A-Levels, or 4 AS + 1 O-Level, minimum C/4 in each), American High School Diploma (B average), IB full Diploma (minimum 24 points with 3 HL subjects), WASSCE/NECO (C4+), and Indian CBSE/ISC/State XII (minimum 50%), plus required subjects for your chosen faculty.',
        action: 'Check your country or curriculum row and faculty subject prerequisites on Laurentian’s International Undergraduate page',
        ways: [{
          id: 'ib-and-ap-transfer-credit',
          title: 'IB HL/SL (up to 24 credits) and AP 4+ (up to 12 credits) advanced standing',
          detail: 'Laurentian grants up to 18 transfer credits for IB HL subjects at grade 5+ (plus up to 6 SL credits with a 28+ IB Diploma, capped at 24 total) and up to 12 credits for AP exams scored 4 or higher.',
          sourceUrl: laurentianIntlUg,
          checked: reviewedWave7a,
          action: 'Order official IB or AP transcripts to Laurentian Admissions if eligible for transfer credit',
        }],
      }]),
      ...from(laurentianLang, [{
        id: 'english-or-french-proficiency',
        kind: 'confirm',
        title: 'English or French proficiency matched to your programme’s language of instruction',
        detail: 'Applicants prove proficiency in either English (via 3 years full-time English-medium study, IB English A 4+, O-Level English C+, AS/A-Levels in English, or an approved test within 2 years) or French (via approved tests such as TCF, TEF or DALF for French-taught programmes).',
        action: 'Verify whether your chosen Laurentian degree is taught in English or French and match the 2-year test or exemption rule',
        ways: [{
          id: 'laurentian-eap-pathway',
          title: 'English for Academic Preparation (EAP) pathway',
          detail: 'Laurentian’s language policy provides an English Academic Preparation (EAP) route for academically qualified English-stream applicants who do not yet hold an exempting credential or direct-entry test score.',
          sourceUrl: laurentianLang,
          checked: reviewedWave7a,
          action: 'Check Laurentian’s EAP option if you need language preparation before degree courses',
        }],
      }]),
    ],
  },

  // ── United States ─────────────────────────────────────────────────────────
  {
    id: 'unc-chapel-hill-first-year',
    collegeSlug: 'university-of-north-carolina-at-chapel-hill',
    university: 'University of North Carolina at Chapel Hill',
    name: 'First-Year Undergraduate Admission',
    region: 'usa',
    officialUrl: uncFirstYear,
    scope: 'First-year undergraduate entry via the Common Application. Non-binding Early Action closes 15 October; Regular Decision closes 15 January; enrollment confirmation is 1 May.',
    intake: 'Fall 2027 (RD 15 Jan 2027)',
    reviewed: reviewedWave7a,
    validThrough: '2027-01-15',
    rules: from(uncFirstYear, [
      {
        id: 'common-app-and-school-materials',
        kind: 'prepare',
        title: 'Common Application, Personal Essay, Official Transcript, School Report and Recommendation',
        detail: 'Submit the Common Application with UNC’s supplement, your personal essay, extracurricular record, $85 fee (or waiver), official high-school transcript, School Report, and a teacher Letter of Recommendation by 15 October (Early Action) or 15 January (Regular Decision). North Carolina residents must also confirm residency via the Residency Determination Service (RDS).',
        action: 'Complete the Common Application and request your School Report, transcript and recommendation before your UNC deadline',
      },
      {
        id: 'unc-gpa-testing-rule',
        kind: 'confirm',
        title: 'UNC System 2.8 weighted GPA rule on SAT or ACT submission',
        detail: 'UNC-Chapel Hill’s first-year page states that SAT or ACT scores are optional for applicants holding a weighted GPA of 2.8 or above on a 4.0 scale; applicants below that threshold or without a qualifying GPA check UNC’s testing policy.',
        action: 'Confirm whether your weighted GPA is 2.8+ on a 4.0 scale or register to send official SAT/ACT scores',
      },
    ]),
  },
  {
    id: 'wvu-first-time-freshman',
    collegeSlug: 'west-virginia-university',
    university: 'West Virginia University',
    name: 'First-Time Freshman Undergraduate Admission (Morgantown)',
    region: 'usa',
    officialUrl: wvuFreshmen,
    scope: 'Rolling year-round freshman admission to WVU Morgantown via the WVU Application or Common Application (Fall materials cutoff 1 August; Spring cutoff 1 December).',
    intake: 'Fall 2027 (Rolling to 1 Aug)',
    reviewed: reviewedWave7a,
    validThrough: '2027-08-01',
    rules: [
      ...from(wvuFreshmen, [{
        id: 'rolling-application-and-transcripts',
        kind: 'prepare',
        title: 'WVU App or Common App, transcripts and rolling capacity check (no essay required)',
        detail: 'Apply via the WVU Application or Common Application ($20 WV resident, $65 out-of-state, $75 international fee) and submit secondary transcripts. General freshman review requires no essay or recommendation letters and is test-optional for SAT/ACT (superscored if sent), though capacity-restricted majors and certain scholarships encourage early filing or test scores.',
        action: 'Submit your WVU or Common Application early for selective majors and upload your high-school transcript',
      }]),
      ...from(wvuEng, [{
        id: 'english',
        kind: 'ielts',
        title: 'International freshman English: IELTS Academic 6.5 (or TOEFL 79/4.0, DET 105, PTE 53)',
        detail: 'Where not exempt by citizenship or curriculum, international freshmen meet regular undergraduate English proficiency—with no sub-score minimums—via Academic IELTS 6.5, TOEFL iBT 79 (or 4.0 after January 2026; Home Edition accepted), Duolingo 105, PTE Academic 53, SAT EBRW 570 or ACT English 24.',
        action: 'Check WVU’s qualifying-country exemption list or submit IELTS 6.5 / TOEFL / DET 105 / PTE 53',
        ielts: { overall: 6.5 },
        ways: [{
          id: 'curriculum-or-credit-exemption',
          title: 'Exemption via qualifying nationality, IB Diploma, GCSE English C/4+ or 24+ English credits',
          detail: 'WVU exempts citizens of listed countries (including Canada, UK, Australia, NZ, Ireland, India, Nigeria, Ghana and Kenya) as well as holders of an IB Diploma, GCSE/GCE English grade C/4+, or 24+ transferable English-medium university credits.',
          sourceUrl: wvuEng,
          checked: reviewedWave7a,
          action: 'Verify whether your citizenship, IB/GCSE English or transfer credits waive English testing at WVU',
        }],
      }]),
    ],
  },

  // ── Russia & CIS ──────────────────────────────────────────────────────────
  {
    id: 'sdu-kazakhstan-international-admission',
    collegeSlug: 'sdu-university',
    university: 'SDU University',
    name: 'International Undergraduate Admission (ECTS Programmes)',
    region: 'russia',
    officialUrl: sduIntl,
    scope: 'Three-step international admission to SDU University in Kaskelen (Almaty Region, Kazakhstan), where 70% of the 61 ECTS programmes are taught in English.',
    intake: 'Fall (31 Jul) / Spring (30 Nov)',
    reviewed: reviewedWave7a,
    rules: from(sduIntl, [
      {
        id: 'portal-dossier-and-fee',
        kind: 'prepare',
        title: 'Step 1 online portal dossier and USD 200 Student Fee receipt',
        detail: 'Upload scanned copies of your passport, school diploma and transcript, teacher/employer recommendation letter, motivational letter, 3×4 cm electronic photo, and receipt for the USD 200 Student Fee by 31 July (Fall) or 30 November (Spring), followed by original documents after acceptance and mandatory first-semester Kazakhstan Order №600 nostrification.',
        action: 'Prepare your diploma, transcript, recommendation, motivation letter and USD 200 fee receipt for SDU’s portal',
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS 5.5 (min 5.0 per section) waiver or SDU English Placement Test + coordinator interview',
        detail: 'Step 2 requires passing SDU’s English Placement Test followed by an online interview with the speciality coordinator; uploading IELTS 5.5 overall (with at least 5.0 in each section) or an SDU Extension Center (min B1 level) certificate waives the Placement Test.',
        action: 'Upload IELTS 5.5 (min 5.0 each band) to waive SDU’s Placement Test, or prepare for the test and coordinator interview',
        ielts: { overall: 5.5, eachBand: 5 },
        ways: [{
          id: 'sdu-foundation-or-language-course',
          title: 'SDU language course or University Foundation programme',
          detail: 'SDU’s international admissions page recommends its language course or University Foundation programme for applicants whose language proficiency does not yet meet direct degree criteria.',
          sourceUrl: sduIntl,
          checked: reviewedWave7a,
          action: 'Review SDU’s University Foundation programme if your language score is below direct entry',
        }],
      },
    ]),
  },
  {
    id: 'itmo-international-masters',
    collegeSlug: 'itmo-university',
    university: 'ITMO University',
    name: 'Master’s Degree Programmes for International Students',
    region: 'russia',
    officialUrl: itmoMasters,
    scope: 'International master’s admission in St. Petersburg across IT & Control, Optics & Photonics, Food Processing and Innovations (up to 5 specializations per application).',
    intake: 'September (June–August window)',
    reviewed: reviewedWave7a,
    rules: from(itmoMasters, [
      {
        id: 'legalized-russian-translated-documents',
        kind: 'prepare',
        title: 'Legalized degree & transcript with notarized Russian translations',
        detail: 'Applicants upload their passport, bachelor’s/educational diploma with full subject-and-grade transcript, and notarized Russian translations (unless the original document is already fully duplicated in Russian), legalized per Russian Federation rules or treaty exemptions.',
        action: 'Arrange legalization and notarized Russian translations of your passport, degree certificate and transcript',
      },
      {
        id: 'online-entrance-exam-and-track',
        kind: 'confirm',
        title: 'Online entrance examination (min 50 points) or competition, plus Russian/English track fit',
        detail: 'Foreign citizens qualify via online ITMO entrance examinations (minimum 50 points published on the guide) or international entrance competitions, selecting up to five specializations; citizens of Belarus, Kazakhstan, Kyrgyzstan, Tajikistan and CIS compatriots may also compete directly for tuition-free places alongside Russian citizens.',
        action: 'Check whether your chosen ITMO Master’s track is Russian- or English-taught and register for the online exam or competition',
        ways: [{
          id: 'itmo-9-month-foundation',
          title: '9-month intensive Russian Foundation Program',
          detail: 'Because most ITMO Master’s tracks are taught in Russian (alongside dedicated International Master’s Programmes in English), ITMO offers an intensive 9-month Russian Foundation Program prior to degree study.',
          sourceUrl: itmoMasters,
          checked: reviewedWave7a,
          action: 'Consider ITMO’s 9-month Foundation Program if targeting a Russian-medium Master’s track',
        }],
      },
    ]),
  },

  // ── Europe ────────────────────────────────────────────────────────────────
  {
    id: 'sapienza-rome-english-degrees',
    collegeSlug: 'sapienza-university-of-rome',
    university: 'Sapienza University of Rome',
    name: 'English-Taught Bachelor’s & Master’s Pre-Selection Route',
    region: 'europe',
    officialUrl: sapienzaIntl,
    scope: 'International pre-selection evaluation for Sapienza’s 8 English-taught First-Cycle Bachelor’s and 45 English-taught Second-Cycle Master’s degree programmes in Rome.',
    intake: '2027–2028 Academic Year',
    reviewed: reviewedWave7a,
    rules: from(sapienzaIntl, [
      {
        id: 'online-preselection-and-passport-track',
        kind: 'prepare',
        title: 'Online pre-selection application from home plus EU vs non-EU visa procedure',
        detail: 'Candidates targeting any of Sapienza’s 8 English-taught Bachelor’s or 45 English-taught Master’s degrees (plus 9 Master’s degrees even when choosing their Italian curriculum) must first pass Sapienza’s online pre-selection evaluation before following EU, non-EU resident, or non-EU visa-applicant enrolment steps (Italian citizens with foreign diplomas also follow international qualification rules).',
        action: 'Check your target Sapienza programme’s pre-selection call, required entrance test (TOLC/CEnT-S/SAT/IMAT) and deadline',
        ways: [{
          id: 'sapienza-foundation-year',
          title: 'Sapienza University Foundation Year (held in Italian)',
          detail: 'Students who do not yet meet Italy’s statutory minimum years of schooling or who need structured preparation for Italian state university admission exams can apply to the Sapienza University Foundation Year.',
          sourceUrl: sapienzaIntl,
          checked: reviewedWave7a,
          action: 'Review the Sapienza Foundation Year if your secondary schooling has fewer than 12 years',
        }],
      },
      {
        id: 'language-rule-by-medium',
        kind: 'confirm',
        title: 'Programme English proficiency (or certified B2 Italian for Italian-taught visa tracks)',
        detail: 'English-taught calls verify English proficiency and programme prerequisites during pre-selection, whereas non-EU visa-seeking applicants to Italian-taught degrees must hold at least a certified B2 level in Italian.',
        action: 'Confirm the exact English certificate or test rule in your Sapienza degree’s annual call',
      },
    ]),
  },
  {
    id: 'coimbra-international-undergraduate',
    collegeSlug: 'university-of-coimbra',
    university: 'University of Coimbra',
    name: '1st Cycle Bachelor’s & Integrated Master’s (International Student Statute)',
    region: 'europe',
    officialUrl: coimbraExams,
    scope: 'Non-EU/EEA international undergraduate admission to the University of Coimbra in Portugal (Portuguese citizens—even dual nationals—must apply via Portugal’s DGES National Contest instead).',
    intake: '2026/2027–2027/2028 Cycle',
    reviewed: reviewedWave7a,
    rules: [
      ...from(coimbraStatute, [{
        id: 'non-eu-international-statute',
        kind: 'confirm',
        title: 'Eligibility under Portugal’s International Student Statute',
        detail: 'This special contest is reserved for applicants holding neither Portuguese nationality nor EU/EEA equivalent status (dual EU + non-EU foreign nationals must choose one status for their entire study cycle and cannot switch mid-degree).',
        action: 'Confirm whether you qualify under Coimbra’s International Student Statute or Portugal’s DGES National Contest',
        ways: [{
          id: 'coimbra-foundation-year-zero',
          title: 'Foundation Year / Year Zero and Learn Portuguese courses',
          detail: 'Coimbra offers one-year pre-university Introductory Courses (Foundation Year / Year Zero) and Portuguese language courses for international students building language and subject readiness before 1st Cycle entry.',
          sourceUrl: coimbraIntl,
          checked: reviewedWave7a,
          action: 'Check Coimbra’s Foundation Year / Year Zero if you need Portuguese language or subject preparation',
        }],
      }]),
      ...from(coimbraExams, [{
        id: 'recognized-international-exam',
        kind: 'confirm',
        title: 'Recognised international school-leaving or entrance exam (ENEM, SAT/AP/CLEP, IB, A-Levels, Gaokao)',
        detail: 'Coimbra accepts Portuguese national entrance exams, Brazil’s ENEM, IB Diploma, GCE A-Levels, US SAT, AP Exams and CLEP, China’s Gaokao/Liankao, Macao JAE, Chile’s PAES, Colombia’s Saber 11°, and Cape Verde’s PGI under Resolution No. 619/2026 (with Academic Management Services review for unlisted systems).',
        action: 'Verify how your ENEM, SAT, AP, IB, A-Level or national exam maps to your Coimbra course’s subject weights',
      }]),
    ],
  },
  {
    id: 'kth-msc-computer-science',
    collegeSlug: 'kth-royal-institute',
    university: 'KTH Royal Institute of Technology',
    name: 'MSc in Computer Science (120 ECTS)',
    region: 'europe',
    officialUrl: kthCsEntry,
    scope: 'Two-year English-taught Master’s in Computer Science in Stockholm starting August 2027 (University Admissions application closes 15 January 2027; documents & fee due 1 February 2027).',
    intake: 'August 2027 (Apply by 15 Jan)',
    reviewed: reviewedWave7a,
    validThrough: '2027-01-15',
    rules: from(kthCsEntry, [
      {
        id: 'math-and-cs-ects-courses',
        kind: 'courses',
        title: '180 ECTS bachelor’s including 28.5 ECTS across 4 Maths areas and 22.5 ECTS across 3 CS areas',
        detail: 'KTH requires a bachelor’s degree (180 ECTS, or final-year standing / 150 Swedish credits by 1 February) containing at least 28.5 ECTS across four distinct mathematics subjects (one-variable calculus, linear algebra, probability theory & statistics, discrete mathematics) and 22.5 ECTS across three CS subjects (object-oriented programming, algorithms & data structures, and an in-depth course in algorithmic complexity).',
        action: 'Map your transcript credits onto KTH’s 28.5 ECTS Maths and 22.5 ECTS CS prerequisite subjects',
        courses: {
          options: [
            'Calculus in one variable',
            'Linear algebra',
            'Probability theory & statistics',
            'Discrete mathematics',
            'Object-oriented programming',
            'Algorithms & data structures',
            'Algorithmic complexity (in-depth)',
          ],
          groups: [
            ['Calculus in one variable'],
            ['Linear algebra'],
            ['Probability theory & statistics'],
            ['Discrete mathematics'],
            ['Object-oriented programming'],
            ['Algorithms & data structures'],
            ['Algorithmic complexity (in-depth)'],
          ],
        },
        ways: [{
          id: 'kth-recognition-prior-learning',
          title: 'Recognition of prior learning if a formal course requirement is missing',
          detail: 'KTH’s entry page notes that applicants who partially or formally lack a listed course requirement but possess equivalent knowledge may apply for recognition of prior learning.',
          sourceUrl: kthCsEntry,
          checked: reviewedWave7a,
          action: 'Read KTH’s recognition of prior learning guidance if your syllabus uses non-standard course titles',
        }],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'Swedish English 6 / Level 2 equivalence (e.g. IELTS 6.5 overall or TOEFL 4.5)',
        detail: 'Applicants meet English 6 / English Level 2 via an approved test—such as IELTS Academic 6.5 overall or TOEFL 4.5—or qualifying upper-secondary/university studies listed on University Admissions in Sweden.',
        action: 'Verify your IELTS, TOEFL or country-of-study exemption against University Admissions in Sweden rules',
        ielts: { overall: 6.5 },
      },
      {
        id: 'summary-sheet-motivation-and-refs',
        kind: 'prepare',
        title: 'Separate KTH CS Summary Sheet link, CV, <500-word motivation letter and 2 references',
        detail: 'Submit the mandatory Computer Science Summary Sheet via KTH’s separate form link (do not upload it on universityadmissions.se), alongside an English CV, an English motivation letter under 500 words, and two letters of recommendation (full merit rating scale 1–75; 2026 acceptance rate was 8%, 63 admitted of 762 qualified).',
        action: 'Complete KTH’s online CS Summary Sheet, <500-word motivation letter, CV and 2 recommendations by 1 February 2027',
      },
    ]),
  },

  // ── Australia & New Zealand ───────────────────────────────────────────────
  {
    id: 'cordon-bleu-nz-bachelor-culinary-business',
    collegeSlug: 'le-cordon-bleu-new-zealand',
    university: 'Le Cordon Bleu New Zealand',
    name: 'Bachelor of Culinary Arts and Business (NZQF Level 7)',
    region: 'australia-nz',
    officialUrl: lcbBachelor,
    scope: 'Three-year (360-credit) Level 7 degree in central Wellington with Food Entrepreneurship and Hospitality Management pathways (February and August intakes).',
    intake: 'February or August 2027',
    reviewed: reviewedWave7a,
    rules: from(lcbBachelor, [
      {
        id: 'age-and-nz-ue-equivalence',
        kind: 'minimum',
        title: 'Minimum age 17 and New Zealand University Entrance equivalence',
        detail: 'Applicants must be at least 17 years old (no upper age limit) and provide academic evidence equivalent to New Zealand University Entrance.',
        action: 'Confirm you will be 17+ at start and hold New Zealand University Entrance or an international equivalent',
        minimum: { question: 'Age at programme start', value: 17, unit: 'years' },
        ways: [{
          id: 'domestic-over-20-direct-entry',
          title: 'Direct adult entry for domestic New Zealand students aged 20+',
          detail: 'The programme entry requirements state that domestic students over the age of 20 are eligible for direct entry.',
          sourceUrl: lcbBachelor,
          checked: reviewedWave7a,
          action: 'Check Le Cordon Bleu New Zealand’s domestic 20+ direct-entry route if applying without formal UE',
        }],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.0 overall (no band lower than 5.5)',
        detail: 'If English is not your first language, Le Cordon Bleu New Zealand requires IELTS Academic 6.0 overall with no band score lower than 5.5 (or an NZQA-approved test equivalent within two years).',
        action: 'Check your IELTS Academic 6.0 (min 5.5 per band) or approved equivalent score',
        ielts: { overall: 6, eachBand: 5.5 },
      },
    ]),
  },
  {
    id: 'cordon-bleu-nz-master-hospitality',
    collegeSlug: 'le-cordon-bleu-new-zealand',
    university: 'Le Cordon Bleu New Zealand',
    name: 'Master of Applied Hospitality Management (MAHM — NZQF Level 9)',
    region: 'australia-nz',
    officialUrl: lcbMahm,
    scope: '18-month (180-credit) NZQF Level 9 Master’s in Wellington combining two 16-week taught semesters with a final industry-placement semester.',
    intake: '9 Feb 2027 / 9 Aug 2027',
    reviewed: reviewedWave7a,
    rules: from(lcbMahm, [
      {
        id: 'related-bachelors-b-minus',
        kind: 'confirm',
        title: 'Bachelor’s degree in business, management or hospitality with at least a B- average at Level 7+',
        detail: 'Standard MAHM entry requires a bachelor’s degree (or equivalent) in business, management or a related hospitality area with at least a B- grade average at NZQF Level 7 or higher.',
        action: 'Check whether your Level 7+ bachelor’s degree is in business/management/hospitality with a B- average or better',
        ways: [{
          id: 'unrelated-degree-plus-supervisory-experience',
          title: 'Non-related bachelor’s degree plus 3+ years supervisory hospitality experience',
          detail: 'The MAHM page states that degrees in other disciplines may be considered if the applicant holds at least three years of relevant hospitality experience at a supervisory level (or equivalent).',
          sourceUrl: lcbMahm,
          checked: reviewedWave7a,
          action: 'Document 3+ years of supervisory hospitality experience if your bachelor’s degree is in another field',
        }],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall (no band below 6.0)',
        detail: 'Non-native English speakers require Academic IELTS 6.5 overall with no band score below 6.0 (or an approved NZQA Level 9 equivalent).',
        action: 'Confirm IELTS Academic 6.5 overall with at least 6.0 in every band for Level 9 MAHM entry',
        ielts: { overall: 6.5, eachBand: 6 },
      },
    ]),
  },

  // ── India ─────────────────────────────────────────────────────────────────
  {
    id: 'upes-btech-computer-science',
    collegeSlug: 'upes-dehradun',
    university: 'UPES',
    name: 'B.Tech. Computer Science and Engineering (CSE)',
    region: 'india',
    officialUrl: upesBtechCse,
    scope: 'Four-year B.Tech. CSE at UPES School of Computer Science in Dehradun across Cloud Computing, AI, Cyber Security, DevSecOps, Big Data and Full Stack streams.',
    intake: '2026–2027 / 2027–2028 Cycle',
    reviewed: reviewedWave7a,
    rules: from(upesBtechCse, [
      {
        id: 'class-10-12-and-pcm-50',
        kind: 'minimum',
        title: 'Minimum 50% marks in Class X, Class XII, and Physics, Chemistry & Mathematics (PCM)',
        detail: 'UPES requires at least 50% aggregate marks in Class X and Class XII as well as a minimum of 50% marks across Physics, Chemistry and Mathematics (PCM) in Class XII.',
        action: 'Verify at least 50% marks in Class X, Class XII overall, and Class XII PCM',
        minimum: { question: 'Your Class XII Physics, Chemistry & Maths (PCM) percentage', value: 50, unit: '%' },
      },
      {
        id: 'upeseat-or-national-exam',
        kind: 'confirm',
        title: 'Selection via UPESEAT, JEE Main, Board Merit, SAT or CUET',
        detail: 'UPES evaluates B.Tech. CSE candidates through its own UPESEAT examination or accepted non-examination pathways using JEE (Main), Class XII Board Merit, SAT or CUET scores.',
        action: 'Choose your strongest qualifying route among UPESEAT, JEE Main, Board Merit, SAT or CUET on upes.ac.in',
      },
    ]),
  },
  {
    id: 'bit-mesra-bpharm',
    collegeSlug: 'bit-mesra',
    university: 'Birla Institute of Technology, Mesra',
    name: 'Bachelor of Pharmacy (B.Pharm. — 4 Years)',
    region: 'india',
    officialUrl: bitMesraProc,
    scope: 'Four-year PCI/AICTE-aligned B.Pharm. in the Department of Pharmaceutical Sciences & Technology at BIT Mesra, Ranchi.',
    intake: '2026–2027 / 2027–2028 Cycle',
    reviewed: reviewedWave7a,
    rules: from(bitMesraProc, [
      {
        id: 'jee-or-neet-60-40-merit',
        kind: 'confirm',
        title: 'Valid JEE (Main) or NEET-UG score weighted 60:40 with Class 12 marks',
        detail: 'BIT Mesra’s Admission Procedures table specifies that B.Pharm. merit lists combine 60% weightage to total marks obtained in JEE (Main) or NEET-UG with 40% weightage to Class 12 (or equivalent qualifying examination) marks.',
        action: 'Ensure you hold a valid JEE (Main) or NEET-UG score report alongside your Class 12 mark sheet for BIT Mesra B.Pharm.',
      },
      {
        id: 'institute-application-window',
        kind: 'prepare',
        title: 'Separate BIT Mesra online B.Pharm. application (distinct from JoSAA/CSAB)',
        detail: 'Unlike 4-year B.Tech. and 5-year Integrated M.Sc. seats filled via CSAB/JoSAA, 4-year B.Pharm. uses BIT Mesra’s direct institute admission notification and online counselling portal.',
        action: 'Track BIT Mesra’s B.Pharm. admission notification on bitmesra.ac.in rather than waiting for JoSAA rounds',
      },
    ]),
  },
  {
    id: 'nit-uttarakhand-btech',
    collegeSlug: 'nit-uttarakhand',
    university: 'National Institute of Technology, Uttarakhand',
    name: 'Bachelor of Technology (B.Tech. — Civil, CSE, ECE, EEE & Mechanical)',
    region: 'india',
    officialUrl: nitukAdm,
    scope: 'Four-year B.Tech. admission at NIT Uttarakhand (Srinagar, Pauri Garhwal) across JoSAA/CSAB domestic counselling and DASA / Study in India international routes.',
    intake: '2026–2027 / 2027–2028 Cycle',
    reviewed: reviewedWave7a,
    rules: from(nitukAdm, [
      {
        id: 'josaa-csab-or-overseas-route',
        kind: 'confirm',
        title: 'JEE (Main) via JoSAA/CSAB (domestic) or DASA / Study in India SAT route (overseas)',
        detail: 'Domestic Class 12 PCM candidates enter NIT Uttarakhand’s five B.Tech. branches via JEE (Main) ranks in JoSAA/CSAB counselling, whereas Foreign Nationals, PIOs, OCIs and NRIs apply via DASA or the Study in India (SII) category.',
        action: 'Confirm whether you apply through JoSAA/CSAB (JEE Main), DASA, or Study in India (SAT)',
        ways: [{
          id: 'sii-sat-65-pcm-route',
          title: 'Study in India (SII) B.Tech. route: 65% in 10+2 PCM (or Diploma) + valid SAT',
          detail: 'NIT Uttarakhand’s Admissions page states that Study in India B.Tech. applicants qualify with 10+2 in Physics, Chemistry and Mathematics (or a relevant branch Diploma) with at least 65% marks plus a valid SAT score.',
          sourceUrl: nitukAdm,
          checked: reviewedWave7a,
          action: 'Check Study in India deadlines and submit your valid SAT score plus 65%+ PCM/Diploma transcripts',
        }],
      },
      {
        id: 'institute-physical-reporting',
        kind: 'prepare',
        title: 'Institute physical reporting forms, certificates and semester fee schedule',
        detail: 'Candidates allotted a seat through JoSAA/CSAB or DASA/SII complete NIT Uttarakhand’s published 1st-year admission forms, certificate verification formats, and fee payment instructions during institute reporting.',
        action: 'Download NIT Uttarakhand’s 1st-year reporting checklist and certificate formats before physical reporting',
      },
    ]),
  },

  // ── United Kingdom & Ireland ──────────────────────────────────────────────
  {
    id: 'glasgow-msc-computing-science',
    collegeSlug: 'university-of-glasgow',
    university: 'University of Glasgow',
    name: 'MSc in Computing Science (12 Months Full-Time)',
    region: 'uk-ireland',
    officialUrl: glasgowMscCs,
    scope: 'September 2027 12-month taught MSc at Gilmorehill campus for Computing-major graduates (not open to recent University of Glasgow Computing Science or Software Engineering UG graduates).',
    intake: 'September 2027',
    reviewed: reviewedWave7a,
    rules: from(glasgowMscCs, [
      {
        id: 'uk-2-1-with-50-percent-computing',
        kind: 'confirm',
        title: '2:1 Honours degree (or equivalent) with >= 50% credit-bearing modules in Computing/Programming',
        detail: 'Glasgow requires a UK 2.1 Honours degree (or non-UK equivalent) with Computing as a major subject and at least 50% of credit-bearing modules in Computing and/or Advanced Programming passed at an average grade of pass. Submit online within 42 days of starting the form alongside transcripts, one headed reference letter, and passport photo page (GBP 2,000 deposit applies to International & EU offers).',
        action: 'Verify that at least 50% of your undergraduate credits are in accepted Computing and Programming modules',
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall (6.5 Writing & 6.0 others, OR 6.0 Writing & 6.5 others)',
        detail: 'Single-test English requirement within 2 years 5 months of start: IELTS Academic/UKVI/Online 6.5 overall with 6.5 Writing and 6.0+ in other subtests (or 6.0 Writing and 6.5+ in all other subtests; One Skill Retake accepted), or TOEFL iBT 92 from 21 Jan 2026 (5 in Writing and 4.5+ others, or 5 Listening and 4.5+ others), PTE Academic test-centre 65, or Duolingo 120.',
        action: 'Check your single-sitting IELTS, TOEFL, PTE (test centre) or Duolingo subscores against Glasgow’s MSc Computing rule',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'glasgow-eas-presessional',
          title: 'University of Glasgow EAS or BALEAP-accredited pre-sessional English',
          detail: 'Glasgow accepts successful completion (valid 2 years) of its English for Academic Study (EAS) Unit pre-sessional courses—or listed BALEAP partner pre-sessionals—for direct entry without retaking IELTS.',
          sourceUrl: glasgowMscCs,
          checked: reviewedWave7a,
          action: 'Review Glasgow’s EAS Pre-sessional English entry dates if your subtest is slightly below direct entry',
        }],
      },
    ]),
  },
  {
    id: 'warwick-bsc-computer-science',
    collegeSlug: 'university-of-warwick',
    university: 'University of Warwick',
    name: 'BSc Computer Science (G400)',
    region: 'uk-ireland',
    officialUrl: warwickBscCs,
    scope: 'Three-year BCS-accredited BSc (UCAS code G400) starting 27 September 2027 at Warwick; optional year in industry or study abroad between Years 2 and 3.',
    intake: '27 September 2027',
    reviewed: reviewedWave7a,
    rules: from(warwickBscCs, [
      {
        id: 'ucas-and-mandatory-tmua',
        kind: 'prepare',
        title: 'UCAS G400 application plus mandatory TMUA sitting (unless Contextual Offer eligible)',
        detail: 'All standard applicants must sit the Test of Mathematics for University Admissions (TMUA); applicants who are not eligible for a Contextual Offer and do not sit TMUA may not be considered for an offer. Warwick does not typically interview G400 applicants.',
        action: 'Register for a TMUA sitting alongside your UCAS G400 application unless you qualify for a Warwick Contextual Offer',
        ways: [{
          id: 'warwick-contextual-tmua-exemption',
          title: 'Contextual Offer route (A*AA incl. A in Maths / IB 38 incl. 6 HL Maths AA; TMUA exempt)',
          detail: 'Eligible UK widening-participation candidates meeting Warwick’s contextual criteria are exempt from the mandatory TMUA requirement and receive a typical contextual offer of A*AA (including A in Maths) or IB 38 (including 6 in HL Maths Analysis & Approaches).',
          sourceUrl: warwickBscCs,
          checked: reviewedWave7a,
          action: 'Check Warwick’s Contextual Offers eligibility page if you attended an eligible UK school or widening-participation scheme',
        }],
      },
      {
        id: 'top-three-grades-with-maths',
        kind: 'confirm',
        title: 'A*A*A including A* in Maths (top 3 A-levels only) or IB 39 with 7 in HL Maths AA',
        detail: 'Standard offers are A*A*A across your top three A-levels including A* in Mathematics (a fourth A-level is not counted; GCSE English and Maths at 4/C+ with mostly 7–9/A–A* grades) or 39 IB points with 7, 6, 6 at HL including 7 in HL Mathematics: Analysis and Approaches, plus Band A English.',
        action: 'Compare your predicted Maths and top-three A-level or IB HL Analysis & Approaches grades with Warwick’s G400 standard',
        ways: [{
          id: 'warwick-ifp-pathway',
          title: 'Warwick International Foundation Programme (IFP) pathway',
          detail: 'Warwick’s G400 FAQ notes that students completing the Warwick International Foundation Programme (IFP) and applying via UCAS receive a conditional offer under Warwick’s published IFP progression terms.',
          sourceUrl: warwickBscCs,
          checked: reviewedWave7a,
          action: 'Check Warwick’s International Foundation Programme (IFP) if your national school diploma requires a foundation year',
        }],
      },
    ]),
  },

  // ── East & Southeast Asia ─────────────────────────────────────────────────
  {
    id: 'kyoto-iup-international-undergraduate',
    collegeSlug: 'kyoto-university',
    university: 'Kyoto University',
    name: 'Kyoto International Undergraduate Program (Kyoto iUP — 4.5 Years)',
    region: 'east-southeast-asia',
    officialUrl: kyotoIupApply,
    scope: '4.5-year bilingual route (6-month Preparatory Course + 4-year bachelor’s degree; no prior Japanese required at application, no transfer entry; non-Japanese citizens obtaining Student status).',
    intake: 'October Enrollment (Nov–Dec window)',
    reviewed: reviewedWave7a,
    rules: [
      ...from(kyotoIupElig, [{
        id: 'non-japanese-12-year-schooling',
        kind: 'confirm',
        title: 'Non-Japanese citizenship and MEXT-recognised 12-year schooling (or Eligibility Screening)',
        detail: 'Applicants must hold non-Japanese citizenship (dual nationals check Guidelines; Student residence status required at enrollment) and complete a 12-year non-Japanese formal curriculum (or MEXT-recognised equivalent). Candidates from <12-year curricula or unsure cases must complete the prior Eligibility Screening Process.',
        action: 'Check Kyoto iUP’s Eligibility Requirements and file prior Eligibility Screening if your curriculum is under 12 years',
      }]),
      ...from(kyotoIupEng, [{
        id: 'toefl-or-ielts-or-form-c',
        kind: 'confirm',
        title: 'TOEFL or IELTS Academic (typical admitted: TOEFL iBT 90 / IELTS 6.5) or native-speaker Form C',
        detail: 'Kyoto iUP accepts only TOEFL (iBT/PBT) or IELTS taken after the date in the Application Guidelines; while there is no fixed cutoff, Kyoto iUP cites TOEFL iBT 90 and IELTS Academic 6.5 as typical scores of successful candidates.',
        action: 'Prepare a valid TOEFL iBT or IELTS Academic report (benchmark ~90 / 6.5) alongside standardized test and school forms',
        ways: [{
          id: 'native-english-form-c',
          title: 'Form C (English Proficiency Evaluation Form) for native English speakers',
          detail: 'Kyoto iUP’s English FAQ states that native speakers of English may submit Form C (English Proficiency Evaluation Form) instead of a TOEFL or IELTS result.',
          sourceUrl: kyotoIupEng,
          checked: reviewedWave7a,
          action: 'Download Form C from Kyoto iUP’s Apply page if you qualify as a native speaker of English',
        }],
      }]),
    ],
  },
  {
    id: 'ntu-taiwan-international-degree',
    collegeSlug: 'national-taiwan-university',
    university: 'National Taiwan University',
    name: 'International Undergraduate & Graduate Degree Admissions (2nd Round)',
    region: 'east-southeast-asia',
    officialUrl: ntuTaiwanIntl,
    scope: '2027 September Entry (2nd Round open 1 December 2026 to 28 January 2027, 4 PM Taiwan time) across ~300 undergraduate and graduate departments/institutes (select up to 5).',
    intake: 'September 2027 (Close 28 Jan 2027)',
    reviewed: reviewedWave7a,
    validThrough: '2027-01-28',
    rules: from(ntuTaiwanIntl, [
      {
        id: 'international-status-and-up-to-5-depts',
        kind: 'confirm',
        title: 'MOE international student status check and up to 5 department selections',
        detail: 'Verify eligibility as an International Student (distinct from Overseas Chinese, Hong Kong/Macao, and Mainland Chinese routes) and select up to five departments or graduate institutes in NTU’s online portal before 28 January 2027 (4 PM); applicants receiving multiple offers may enroll in one.',
        action: 'Confirm your International Student nationality status and shortlist up to 5 NTU departments before 28 January 2027',
      },
      {
        id: 'eligibility-and-committee-uploads',
        kind: 'prepare',
        title: 'Graduation/enrollment certificate, transcripts, language proof, references & financial statement',
        detail: 'Upload your diploma (or provisional graduation/enrollment certificate), full transcripts, proof of nationality, NTU and department-required English/Chinese proficiency certificates, recommendation letters, Declaration & Authorization Form, financial statement, and application fee receipt.',
        action: 'Assemble your transcripts, language certificates, recommendations and financial statement for NTU’s online portal',
      },
    ]),
  },
];
