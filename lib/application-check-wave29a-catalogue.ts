// Wave 29A expansion — reviewed programme eligibility profiles for all 16 Wave 28B institutions
// plus University of Strathclyde (UK & Ireland), University of Copenhagen (Europe),
// University of Windsor (Canada), Massey University (Australia & NZ),
// University of Doha for Science and Technology (Middle East), and
// North-Western State Medical University named after I.I. Mechnikov (Russia & CIS)
// for 9/9 destination parity (22 net-new routes total: 466 -> 488 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-15.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave29a = '2026-12-15';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 28B (16 institutions — QA-verified live HTTP 200 official URLs in wave29a-consolidated-provenance.json)
const uatAdm = 'https://www.uat.edu/admissions-requirements';
const sonoranAdm = 'https://www.sonoran.edu/admissions/';
const sonoranReq = 'https://www.sonoran.edu/admissions/requirements/';
const madisonAdm = 'https://madisoncollege.edu/get-started/admissions';
const herzingMadison = 'https://www.herzing.edu/madison';
const herzingAdm = 'https://www.herzing.edu/admissions';
const mtcAdm = 'https://www.midlandstech.edu/admissions';
const southCol = 'https://www.southuniversity.edu/columbia';
const southAdm = 'https://www.southuniversity.edu/admissions';
const hfutProfile = 'https://en.hfut.edu.cn/ABOUT_HFUT/Profile.htm';
const hfutSchools = 'https://en.hfut.edu.cn/SCHOOLS.htm';
const hfuProgs = 'https://www.hfuu.edu.cn/english/wrograms/list.htm';
const hfuDepts = 'https://www.hfuu.edu.cn/english/wepartments/list.htm';
const juAcad = 'https://www.jammuuniversity.ac.in/academics/academics-ju';
const clujAbout = 'https://clujammu.ac.in/v1/about-us.php';
const cusAbout = 'https://www.cusrinagar.edu.in/Home/AboutCUS';
const cusPg = 'https://www.cusrinagar.edu.in/DepartmentDetails/PGDepartments';
const skimsAdm = 'https://www.skims.ac.in/index.php/academics/admissions.html';
const skimsGrad = 'https://www.skims.ac.in/index.php/academics/training/graduate-courses.html';
const kuuUg = 'https://kuu.ac.in/syllabus-ug/';
const kuuSf = 'https://kuu.ac.in/admission-for-self-finance/';
const pmecAdm = 'https://pmec.ac.in/admission-2/';
const pmecReg = 'https://pmec.ac.in/academic-regulation/';
const kgpUg = 'https://kharagpurcollege.ac.in/UG-course.aspx';
const kgpPg = 'https://kharagpurcollege.ac.in/PG-course.aspx';
const hijliNorms = 'https://hijlicollege.ac.in/Admission-norms.aspx';
const hijliPortal = 'https://hijlicollege.ac.in/admission/index.aspx';

// 6 Peer Destination Institutions (UK & Ireland, Europe, Canada, Australia & NZ, Middle East, Russia & CIS)
const strathUgApply = 'https://www.strath.ac.uk/studywithus/undergraduate/howtoapply/';
const strathPgApply = 'https://www.strath.ac.uk/studywithus/postgraduatetaught/howtoapply/';
const kuMasters = 'https://www.ku.dk/studies/admission/masters';
const kuFees = 'https://www.ku.dk/studies/admission/application-and-tuition-fees';
const uwindsorIntl = 'https://future.uwindsor.ca/apply-international';
const uwindsorGrad = 'https://www.uwindsor.ca/graduate-studies/346/admission-requirements';
const masseyChecklist =
  'https://www.massey.ac.nz/study/admission-and-enrolment/application-checklists-for-international-students/';
const masseyEntry =
  'https://www.massey.ac.nz/study/entry-requirements-to-study-at-massey/entry-requirements-for-international-students/';
const udstAdm = 'https://www.udst.edu.qa/admissions';
const udstAnnual = 'https://www.udst.edu.qa/international-student-annual-fees';
const szgmuSubmit =
  'https://szgmu.ru/eng/m/614/when_and_how_can_you_submit_your_documents_for_admission_to_north-western_state_medical_university_n.html';

export const WAVE29A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — University of Advancing Technology (UAT) ──────────────────────
  {
    id: 'uat-tempe-fastapp-undergraduate-and-masters',
    collegeSlug: 'university-of-advancing-technology',
    university: 'University of Advancing Technology (UAT)',
    name: 'Undergraduate FastApp & Master’s Technology Admission Pathways',
    region: 'usa',
    officialUrl: uatAdm,
    scope:
      'UAT Tempe year-round FastApp undergraduate academic-history options, accredited bachelor’s entry for master’s degrees, and international admissions steps.',
    intake: 'Rolling Year-Round (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(uatAdm, [
        {
          id: 'uat-fastapp-ug-and-academic-history',
          kind: 'prepare',
          title: 'Submit UAT FastApp with high school history and essay responses',
          detail:
            'Undergraduate applicants apply online year-round via UAT’s FastApp with at least four semesters at an accredited high school, one or more academic history records (cumulative GPA, SAT/ACT score, GED, or college transcripts with at least 12 credits), essay responses, and major of interest.',
          action: 'Review undergraduate FastApp requirements on uat.edu/admissions-requirements',
        },
        {
          id: 'uat-masters-and-international-pathway',
          kind: 'confirm',
          title: 'Confirm bachelor’s credential for master’s or international Tempe steps',
          detail:
            'Master’s applicants in emerging technologies, technology management, video game production, advancing computer science, or information systems security and assurance must hold a bachelor’s degree in any field from an accredited university. International students planning to study on the Tempe campus work with Admissions (admissions@uat.edu) and review financial documentation and official U.S. student visa rules before enrolling.',
          action: 'Check master’s and international steps on uat.edu/admissions-requirements',
        },
      ]),
    ],
  },

  // ── 2. USA — Sonoran University of Health Sciences ─────────────────────────
  {
    id: 'sonoran-university-nd-and-graduate-health-sciences',
    collegeSlug: 'sonoran-university-of-health-sciences',
    university: 'Sonoran University of Health Sciences',
    name: 'Doctor of Naturopathic Medicine (ND) & Graduate Clinical Nutrition',
    region: 'usa',
    officialUrl: sonoranAdm,
    scope:
      'Sonoran University Tempe graduate health sciences admissions for ND and online MS in Applied Clinical Nutrition (MSACN) tracks.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(sonoranReq, [
        {
          id: 'sonoran-nd-and-msacn-criteria',
          kind: 'prepare',
          title: 'Prepare GPAs, recommendation letters, and CV for ND or MSACN review',
          detail:
            'Doctor of Naturopathic Medicine (ND) admissions evaluate GPAs, recommendation letters, CVs, and applicant readiness for naturopathic medical study. The MS in Applied Clinical Nutrition (MSACN) is delivered 100% online for Certified Nutrition Specialist educational preparation.',
          action: 'Check ND and MSACN criteria on sonoran.edu/admissions/requirements/',
        },
      ]),
      ...from(sonoranAdm, [
        {
          id: 'sonoran-online-application-and-tuition-review',
          kind: 'confirm',
          title: 'Review programme tuition schedules and apply via Sonoran Admissions',
          detail:
            'Prospective domestic and international graduate students review programme-specific admission requirements and tuition schedules on sonoran.edu/admissions/ and submit their online application directly through Sonoran University Admissions.',
          action: 'Start your graduate application review on sonoran.edu/admissions/',
        },
      ]),
    ],
  },

  // ── 3. USA — Madison Area Technical College (Madison College) ──────────────
  {
    id: 'madison-college-admissions-placement-and-international',
    collegeSlug: 'madison-area-technical-college',
    university: 'Madison Area Technical College (Madison College)',
    name: 'Degree, Diploma, Placement Testing & International Education Admissions',
    region: 'usa',
    officialUrl: madisonAdm,
    scope:
      'Madison College online admissions offices, placement testing, financial services, and International Education ESL steps in Madison, Wisconsin.',
    intake: 'Published Terms (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(madisonAdm, [
        {
          id: 'madison-college-admissions-offices',
          kind: 'prepare',
          title: 'Apply online and coordinate placement testing and enrollment services',
          detail:
            'Madison College supports incoming applicants through Recruiters (getstarted@madisoncollege.edu), Placement Testing (testing@madisoncollege.edu), Enrollment Services (enrollmentservices@madisoncollege.edu), and Financial Services (financialaid@madisoncollege.edu).',
          action: 'Begin your admissions checklist on madisoncollege.edu/get-started/admissions',
        },
        {
          id: 'madison-college-international-esl-pathway',
          kind: 'confirm',
          title: 'Coordinate International Education placement testing and ESL steps',
          detail:
            'International applicants coordinate through Madison College’s International Education and admissions teams and complete placement testing and English as a Second Language (ESL) steps where required, verifying current U.S. F-1 visa requirements on official government channels.',
          action: 'Verify international admissions steps on madisoncollege.edu/get-started/admissions',
        },
      ]),
    ],
  },

  // ── 4. USA — Herzing University – Madison ──────────────────────────────────
  {
    id: 'herzing-university-madison-nursing-ug-and-graduate',
    collegeSlug: 'herzing-university-madison',
    university: 'Herzing University – Madison',
    name: 'Madison On-Campus Nursing, Undergraduate & Graduate Admissions',
    region: 'usa',
    officialUrl: herzingAdm,
    scope:
      'Herzing University – Madison on-campus Practical Nursing and BSN routes plus associate, bachelor’s, master’s, and doctoral nursing/behavioral health admissions.',
    intake: 'Published Terms (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(herzingMadison, [
        {
          id: 'herzing-madison-ug-campus-tracks',
          kind: 'prepare',
          title: 'Select Madison on-campus Practical Nursing, BSN, or undergraduate tracks',
          detail:
            'Undergraduate applicants apply directly online for on-campus Practical Nursing or Bachelor of Science in Nursing (BSN) study in Madison alongside associate, bachelor’s, diploma, and certificate tracks.',
          action: 'Review Madison campus options on herzing.edu/madison',
        },
      ]),
      ...from(herzingAdm, [
        {
          id: 'herzing-graduate-and-doctoral-admissions',
          kind: 'confirm',
          title: 'Apply directly via Herzing Admissions for master’s or doctoral degrees',
          detail:
            'Graduate applicants apply directly through Herzing Admissions for master’s degrees (MSN, MBA, MS Business Analytics, MS Cybersecurity, MSW, MS Healthcare Administration) and doctoral nursing or behavioral health programmes.',
          action: 'Confirm admissions requirements on herzing.edu/admissions',
        },
      ]),
    ],
  },

  // ── 5. USA — Midlands Technical College (MTC) ──────────────────────────────
  {
    id: 'midlands-technical-college-credit-quickjobs-and-intl',
    collegeSlug: 'midlands-technical-college',
    university: 'Midlands Technical College (MTC)',
    name: 'Credit Degrees, QuickJobs Training & International Student Admissions',
    region: 'usa',
    officialUrl: mtcAdm,
    scope:
      'Midlands Technical College online application for associate degrees, diplomas, academic certificates, non-credit QuickJobs registration, and international lawful-presence verification.',
    intake: 'Published Terms (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(mtcAdm, [
        {
          id: 'mtc-credit-vs-quickjobs-route',
          kind: 'prepare',
          title: 'Use MTC’s online application for credit programmes or direct QuickJobs registration',
          detail:
            'Students enrolling in credit-bearing associate degrees, diplomas, or academic certificates (in-class, hybrid, virtual, or online) apply through MTC’s online application system, while non-credit QuickJobs training students register directly from programme pages.',
          action: 'Choose credit or QuickJobs entry on midlandstech.edu/admissions',
        },
        {
          id: 'mtc-international-lawful-presence-and-testing',
          kind: 'confirm',
          title: 'Confirm international lawful-presence, placement testing, and enrolment steps',
          detail:
            'International applicants follow MTC’s dedicated International Student admissions pathway and confirm lawful-presence documentation, placement testing, and enrolment steps with Admissions (admissions@midlandstech.edu), alongside official U.S. student visa checks.',
          action: 'Check international student admission steps on midlandstech.edu/admissions',
        },
      ]),
    ],
  },

  // ── 6. USA — South University, Columbia ────────────────────────────────────
  {
    id: 'south-university-columbia-admissions-and-clinical-tracks',
    collegeSlug: 'south-university-columbia',
    university: 'South University, Columbia',
    name: 'Three-Step Online Application, Columbia Campus & International Entry',
    region: 'usa',
    officialUrl: southAdm,
    scope:
      'South University three-step admissions workflow (apply.southuniversity.edu), Financial Aid Advisor support, and Columbia campus clinical/practicum verification.',
    intake: 'Published Quarters (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(southAdm, [
        {
          id: 'south-university-three-step-workflow',
          kind: 'prepare',
          title: 'Complete South University’s three-step admissions and aid workflow',
          detail:
            'Applicants complete South University’s three-step admissions workflow by requesting information, reviewing degree options with an admissions representative, and applying online via apply.southuniversity.edu with Financial Aid Advisor support.',
          action: 'Follow the three-step admissions process on southuniversity.edu/admissions',
        },
        {
          id: 'south-university-international-and-clinical-checks',
          kind: 'confirm',
          title: 'Verify international admissions, clinical field experiences, and licensure notes',
          detail:
            'International applicants follow South University’s International Students admissions workflow and verify U.S. visa requirements through official government channels; applicants should also note that certain programmes carry clinical, practicum, and externship field-experience requirements, separate CASPA/PharmCAS procedures where applicable, and that completion does not guarantee professional licensure.',
          action: 'Check international requirements on southuniversity.edu/admissions',
        },
      ]),
      ...from(southCol, [
        {
          id: 'south-columbia-campus-programme-alignment',
          kind: 'confirm',
          title: 'Confirm Columbia Campus-Clinical Programs and state licensure determinations',
          detail:
            'Prospective students targeting on-campus study in Columbia review the South University, Columbia page to confirm active Campus-Clinical Programs and check South University’s State Professional Licensure Determination disclosures for programmes leading to state licensure.',
          action: 'Review active Columbia campus programmes on southuniversity.edu/columbia',
        },
      ]),
    ],
  },

  // ── 7. East & Southeast Asia — Hefei University of Technology (HFUT) ───────
  {
    id: 'hfut-hefei-ug-pg-doctoral-and-international',
    collegeSlug: 'hefei-university-of-technology',
    university: 'Hefei University of Technology (HFUT)',
    name: 'Undergraduate, Master’s, Doctoral & International Study Pathways',
    region: 'east-southeast-asia',
    officialUrl: hfutProfile,
    scope:
      'Hefei University of Technology Ministry of Education Double First-Class degree structure across Hefei and Xuancheng campuses, schools directory, and international student enrolment.',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(hfutProfile, [
        {
          id: 'hfut-campuses-and-international-body',
          kind: 'prepare',
          title: 'Confirm campus placement and national or international entry cycle',
          detail:
            'As a Ministry of Education national key university and Double First-Class institution, HFUT enrols undergraduate, master’s, and doctoral students across its Hefei and Xuancheng campuses and hosts hundreds of international students from over 50 countries and regions. Verify current intake deadlines, language criteria, and Chinese X1/X2 student visa rules directly on hfut.edu.cn and official consular portals.',
          action: 'Review HFUT degree structure on en.hfut.edu.cn/ABOUT_HFUT/Profile.htm',
        },
      ]),
      ...from(hfutSchools, [
        {
          id: 'hfut-schools-and-academic-unit-selection',
          kind: 'confirm',
          title: 'Match your intended major to HFUT’s published schools directory',
          detail:
            'Applicants confirm their target school across HFUT’s published English schools directory (20 listed entries across pages, including Software, Microelectronics, Electronic Science and Applied Physics, Mathematics, Civil Engineering, Traffic and Transportation Engineering, Biotechnology and Food Engineering, and Foreign Languages) before submitting formal admission materials.',
          action: 'Check HFUT schools and faculties on en.hfut.edu.cn/SCHOOLS.htm',
        },
      ]),
    ],
  },

  // ── 8. East & Southeast Asia — Hefei University (HFU) ──────────────────────
  {
    id: 'hefei-university-bachelors-masters-and-sie-international',
    collegeSlug: 'hefei-university',
    university: 'Hefei University (HFU)',
    name: 'Bachelor’s, Professional Master’s & School of International Education Entry',
    region: 'east-southeast-asia',
    officialUrl: hfuProgs,
    scope:
      'Hefei University bachelor’s and professional master’s programmes (including Chinese-German and Sino-ROK cooperative tracks) and School of International Education entry.',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(hfuProgs, [
        {
          id: 'hfu-degree-and-cooperative-programmes',
          kind: 'prepare',
          title: 'Select from HFU’s bachelor’s, master’s, and cooperative degree tracks',
          detail:
            'Hefei University delivers bachelor’s and professional master’s programmes across engineering, computing, design, biological and food sciences, economics, foreign languages, and journalism, including Chinese-German and Sino-ROK cooperative tracks.',
          action: 'Browse HFU English programme listings on hfuu.edu.cn/english/wrograms/list.htm',
        },
      ]),
      ...from(hfuDepts, [
        {
          id: 'hfu-sie-international-admissions',
          kind: 'confirm',
          title: 'Confirm School of International Education intake and language requirements',
          detail:
            'International applicants coordinate through Hefei University’s School of International Education and the English Admission section, verifying active intake deadlines, language prerequisites, and official Chinese student visa rules directly with HFU and consular authorities.',
          action: 'Verify schools and international office on hfuu.edu.cn/english/wepartments/list.htm',
        },
      ]),
    ],
  },

  // ── 9. India — University of Jammu ─────────────────────────────────────────
  {
    id: 'university-of-jammu-ug-pg-mba-law-phd-and-intl',
    collegeSlug: 'university-of-jammu',
    university: 'University of Jammu',
    name: 'UG, PG, MBA (2026–27), B.A. LL.B., Ph.D. & International Portals',
    region: 'india',
    officialUrl: juAcad,
    scope:
      'University of Jammu official Academics admission portals (UG, PG, MBA 2026–27, BA LLB, B.Ed., Ph.D.), NEP/ABC ID registration, and International Students section.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave29a,
    rules: [
      ...from(juAcad, [
        {
          id: 'ju-domestic-academic-portals-and-abc',
          kind: 'prepare',
          title: 'Apply through the matching University of Jammu portal with ABC ID',
          detail:
            'Domestic applicants use the University of Jammu’s official UG Admission, PG Admission, MBA Admission (2026–27), BA LLB, B.Ed., and Ph.D. portals linked on jammuuniversity.ac.in/academics/academics-ju (helpdesk@jammuuniversity.ac.in), alongside NEP and Academic Bank of Credits (ABC) registration.',
          action: 'Open the matching admission portal on jammuuniversity.ac.in/academics/academics-ju',
        },
        {
          id: 'ju-international-students-section',
          kind: 'confirm',
          title: 'Follow the International Students section for foreign-national entry',
          detail:
            'International applicants follow the dedicated Admission: International Students section on jammuuniversity.ac.in and confirm credential equivalence, eligibility, and Indian student visa requirements directly with the university and official Indian diplomatic missions.',
          action: 'Check International Students guidance on jammuuniversity.ac.in/academics/academics-ju',
        },
      ]),
    ],
  },

  // ── 10. India — Cluster University of Jammu ────────────────────────────────
  {
    id: 'cluster-university-of-jammu-fyugp-samarth-and-clujet',
    collegeSlug: 'cluster-university-of-jammu',
    university: 'Cluster University of Jammu',
    name: 'FYUGP (Non-CUET Samarth), CLUJET PG/Integrated, ITEP & Ph.D.',
    region: 'india',
    officialUrl: clujAbout,
    scope:
      'Cluster University of Jammu FYUGP 2026–27 Non-CUET 10+2 merit admission via Samarth eGov + ABC ID and CLUJET entrance test for PG/Integrated tracks.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave29a,
    rules: [
      ...from(clujAbout, [
        {
          id: 'cluj-fyugp-samarth-and-abc-id',
          kind: 'prepare',
          title: 'Apply for FYUGP 2026–27 via Samarth eGov with DigiLocker ABC ID',
          detail:
            'Four-Year Undergraduate Programme (FYUGP 2026–27) admissions in Jammu & Kashmir Government Degree Colleges use the Non-CUET (10+2 Merit-Based) admission system via the Samarth eGov portal alongside Academic Bank of Credits (ABC) ID registration on DigiLocker.',
          action: 'Check FYUGP Samarth notices via clujammu.ac.in/v1/about-us.php',
        },
        {
          id: 'cluj-clujet-pg-itep-phd',
          kind: 'confirm',
          title: 'Follow CLUJET entrance test and ITEP/Ph.D. selection notices',
          detail:
            'Postgraduate and Integrated programme admissions run through the university’s CLUJET entrance test (clujet@clujammu.ac.in), alongside separate ITEP and Ph.D. selection notifications published on clujammu.ac.in.',
          action: 'Confirm CLUJET, ITEP, and Ph.D. notices on clujammu.ac.in/v1/about-us.php',
        },
      ]),
    ],
  },

  // ── 11. India — Cluster University Srinagar ────────────────────────────────
  {
    id: 'cluster-university-srinagar-ug-integrated-and-pg-2026',
    collegeSlug: 'cluster-university-srinagar',
    university: 'Cluster University Srinagar',
    name: 'Undergraduate, Integrated (50/50 Aptitude) & P.G. Admissions-2026',
    region: 'india',
    officialUrl: cusAbout,
    scope:
      'Cluster University Srinagar undergraduate Class 12 merit, integrated 50% Class 10/12 + 50% General Aptitude Test model, and 20-department Directorate of Admissions P.G. Admissions-2026.',
    intake: 'Academic Session 2026',
    reviewed: reviewedWave29a,
    rules: [
      ...from(cusAbout, [
        {
          id: 'cus-ug-and-integrated-selection',
          kind: 'prepare',
          title: 'Confirm Class 12 merit or 50/50 integrated General Aptitude Test rules',
          detail:
            'CUS’s About page notes undergraduate admission based on Class 12 marks and integrated-programme admission weighted 50% on combined Class 10 and Class 12 marks plus 50% on the General Aptitude Test (General English, Reasoning, and Basic Mathematics). Confirm active 2026 NEP UG and Integrated notices on cusrinagar.edu.in.',
          action: 'Verify active UG and Integrated admission notices on cusrinagar.edu.in/Home/AboutCUS',
        },
      ]),
      ...from(cusPg, [
        {
          id: 'cus-pg-directorate-20-departments',
          kind: 'confirm',
          title: 'Apply through Directorate of Admissions (P.G. Admissions-2026)',
          detail:
            'Postgraduate and Ph.D. applicants apply through the Directorate of Admissions (P.G. Admissions-2026) on cusrinagar.edu.in across Cluster University Srinagar’s 20 listed postgraduate departments.',
          action: 'Check the 20 PG departments on cusrinagar.edu.in/DepartmentDetails/PGDepartments',
        },
      ]),
    ],
  },

  // ── 12. India — Sher-i-Kashmir Institute of Medical Sciences (SKIMS) ───────
  {
    id: 'skims-srinagar-medical-pg-superspecialty-and-bsc',
    collegeSlug: 'skims-srinagar',
    university: 'Sher-i-Kashmir Institute of Medical Sciences (SKIMS), Srinagar',
    name: 'B.Sc. Nursing/Technology, MD/MS, DM/M.Ch./DrNB & M.Sc. Notices',
    region: 'india',
    officialUrl: skimsAdm,
    scope:
      'SKIMS Srinagar official Academics Admissions notices for undergraduate nursing/technology, paramedical internships, postgraduate MD/MS/M.Sc., and super-specialty DM/M.Ch./DrNB joining.',
    intake: 'Published Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(skimsGrad, [
        {
          id: 'skims-graduate-nursing-and-technology-tracks',
          kind: 'prepare',
          title: 'Review M.B.B.S., B.Sc. Nursing, and six B.Sc. Technology tracks',
          detail:
            'SKIMS lists undergraduate healthcare programmes under Graduate Courses spanning M.B.B.S., B.Sc. Nursing, and six B.Sc. Technology tracks (Radiation Technology, Radiology and Imaging Technology, Anesthesia/Critical Care and Operation Theater Technology, Medical Lab Technology, Medical Technology, and Perfusionist Technology).',
          action: 'Review undergraduate programme outlines on skims.ac.in/index.php/academics/training/graduate-courses.html',
        },
      ]),
      ...from(skimsAdm, [
        {
          id: 'skims-active-admission-and-joining-notices',
          kind: 'confirm',
          title: 'Track official SKIMS admission, registration, and joining notices',
          detail:
            'SKIMS publishes active admission, registration, and joining notices for 4-year B.Sc. Nursing, 3-year B.Sc. Technology, Paramedical Internship, MD/MS/Diploma, DM/M.Ch./DrNB, M.Sc. Nursing, and M.Sc. Technology programmes under Academics Admissions. Confirm the active cycle notice before applying.',
          action: 'Monitor active notices on skims.ac.in/index.php/academics/admissions.html',
        },
      ]),
    ],
  },

  // ── 13. India — Khallikote Unitary University, Berhampur ───────────────────
  {
    id: 'khallikote-unitary-university-ug-and-self-finance-2026',
    collegeSlug: 'khallikote-unitary-university-berhampur',
    university: 'Khallikote Unitary University, Berhampur',
    name: 'Regular UG Honours & Self-Financing Online Admissions (2026–27)',
    region: 'india',
    officialUrl: kuuSf,
    scope:
      'Khallikote Unitary University undergraduate Science, Arts, Commerce Honours syllabi and 2026–27 Self-Financing online application procedure.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave29a,
    rules: [
      ...from(kuuUg, [
        {
          id: 'kuu-ug-honours-and-sf-subjects',
          kind: 'prepare',
          title: 'Review Honours and Self-Financing undergraduate subject streams',
          detail:
            'Undergraduate syllabi at Khallikote Unitary University span Science, Arts, Commerce Honours, and Self-Financing (B.Ed., B.Sc. ETC, BBA) subjects; confirm active regular undergraduate admission notifications on kuu.ac.in.',
          action: 'Check undergraduate streams on kuu.ac.in/syllabus-ug/',
        },
      ]),
      ...from(kuuSf, [
        {
          id: 'kuu-self-finance-2026-online-steps',
          kind: 'confirm',
          title: 'Complete the 2026–27 Self-Financing online application and fee deposit',
          detail:
            'For Self-Financing programmes (2026–27), applicants follow the online application procedure on kuu.ac.in/admission-for-self-finance/ by reviewing the prospectus, depositing the prescribed application fee, uploading required documents, and retaining the confirmation receipt before the published deadline.',
          action: 'Follow 2026–27 Self-Financing steps on kuu.ac.in/admission-for-self-finance/',
        },
      ]),
    ],
  },

  // ── 14. India — Parala Maharaja Engineering College (PMEC), Berhampur ──────
  {
    id: 'pmec-berhampur-jee-main-ojee-btech-and-bput-norms',
    collegeSlug: 'parala-maharaja-engineering-college-berhampur',
    university: 'Parala Maharaja Engineering College (PMEC), Berhampur',
    name: 'B.Tech. (JEE Main), Lateral Entry (OJEE) & BPUT Academic Norms',
    region: 'india',
    officialUrl: pmecAdm,
    scope:
      'PMEC Berhampur regular B.Tech. admission via JEE Main, Lateral Entry via OJEE under BPUT Odisha norms, regular annual fee disclosure, and attendance/grading regulations.',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(pmecAdm, [
        {
          id: 'pmec-jee-main-and-ojee-counselling',
          kind: 'prepare',
          title: 'Qualify via JEE Main for regular B.Tech. or OJEE for Lateral Entry',
          detail:
            'Regular undergraduate B.Tech. admissions at PMEC Berhampur are conducted through JEE Main only and Lateral Entry through OJEE, following BPUT Odisha and OJEE brochure eligibility and reservation rules. Regular B.Tech./M.Tech. annual tuition is published as INR 12,000 per annum within an INR 33,400 regular fee structure.',
          action: 'Review JEE Main/OJEE entry and fee table on pmec.ac.in/admission-2/',
        },
      ]),
      ...from(pmecReg, [
        {
          id: 'pmec-bput-grading-and-attendance',
          kind: 'confirm',
          title: 'Note BPUT 10-point SGPA/CGPA grading and 75% attendance standard',
          detail:
            'Academic progression follows BPUT’s 10-point SGPA/CGPA grading system across two semesters per year (85 net instruction days per semester), requiring at least 75% attendance in theory and practical classes and two internal tests.',
          action: 'Confirm academic regulations on pmec.ac.in/academic-regulation/',
        },
      ]),
    ],
  },

  // ── 15. India — Kharagpur College ──────────────────────────────────────────
  {
    id: 'kharagpur-college-ug-honours-and-pg-admissions',
    collegeSlug: 'kharagpur-college',
    university: 'Kharagpur College',
    name: 'Undergraduate Honours/General & 2-Year Postgraduate (Bengali, English, History)',
    region: 'india',
    officialUrl: kgpUg,
    scope:
      'Kharagpur College 16 undergraduate Honours subjects plus General streams under Vidyasagar University norms and 2-year postgraduate intakes in Bengali (58), English (60), and History (55).',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(kgpUg, [
        {
          id: 'kharagpur-college-ug-16-honours',
          kind: 'prepare',
          title: 'Select from 16 UG Honours subjects or General streams under Vidyasagar norms',
          detail:
            'Undergraduate offerings span 16 Honours subjects across B.A., B.Sc., BCA, and B.Com. Accountancy plus B.A., B.Sc. (Pure and Bio Science), and B.Com. General streams under Vidyasagar University affiliation norms.',
          action: 'Review undergraduate subject combinations on kharagpurcollege.ac.in/UG-course.aspx',
        },
      ]),
      ...from(kgpPg, [
        {
          id: 'kharagpur-college-pg-seat-matrix',
          kind: 'confirm',
          title: 'Check published 2-year PG seat capacities in Bengali, English, and History',
          detail:
            'Kharagpur College conducts 2-year postgraduate courses in Bengali (58 seats), English (60 seats), and History (55 seats) with NPTEL/UGC MOOC elective integration.',
          action: 'Verify PG intakes and details on kharagpurcollege.ac.in/PG-course.aspx',
        },
      ]),
    ],
  },

  // ── 16. India — Hijli College, Kharagpur ───────────────────────────────────
  {
    id: 'hijli-college-kharagpur-ug-online-merit-admissions',
    collegeSlug: 'hijli-college-kharagpur',
    university: 'Hijli College, Kharagpur',
    name: 'Undergraduate Online Merit Admissions (Vidyasagar University Norms)',
    region: 'india',
    officialUrl: hijliNorms,
    scope:
      'Hijli College online undergraduate application portal, Vidyasagar University eligibility regulations, subject merit lists, reservation rules, and mandatory original document verification.',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(hijliNorms, [
        {
          id: 'hijli-merit-lists-and-doc-verification',
          kind: 'prepare',
          title: 'Follow Vidyasagar University eligibility, merit lists, and original verification',
          detail:
            'Undergraduate admissions follow Vidyasagar University regulations with published subject merit lists, applicable government reservation rules, and mandatory verification of original documents before final confirmation.',
          action: 'Read admission norms on hijlicollege.ac.in/Admission-norms.aspx',
        },
      ]),
      ...from(hijliPortal, [
        {
          id: 'hijli-online-admission-portal',
          kind: 'confirm',
          title: 'Submit applications through the Hijli College online admission portal',
          detail:
            'Prospective undergraduate students submit online applications and track active merit-list notices directly through the Hijli College online admission portal.',
          action: 'Access the admission portal at hijlicollege.ac.in/admission/index.aspx',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — University of Strathclyde (Peer Destination) ────────
  {
    id: 'university-of-strathclyde-ug-ucas-and-pg-pegasus',
    collegeSlug: 'university-of-strathclyde',
    university: 'University of Strathclyde',
    name: 'Undergraduate (UCAS / Direct) & Postgraduate Taught (Pegasus Portal)',
    region: 'uk-ireland',
    officialUrl: strathPgApply,
    scope:
      'University of Strathclyde undergraduate UCAS vs international Direct Applications, postgraduate taught online Pegasus portal, 10-working-day target decision timeline, and PGDE via UCAS.',
    intake: '2027 Entry & Published Cycles',
    reviewed: reviewedWave29a,
    rules: [
      ...from(strathUgApply, [
        {
          id: 'strathclyde-ug-ucas-or-direct',
          kind: 'prepare',
          title: 'Apply via UCAS (or Direct Applications for eligible international entrants)',
          detail:
            'UK undergraduate applicants apply through UCAS, while international undergraduate applicants can apply via UCAS or Direct Applications (and may apply directly to Year 2 or Year 3 depending on qualifications). Strathclyde aims to issue decisions by the end of March for applications submitted by the January UCAS deadline; students not meeting direct entry can consider the International Study Centre.',
          action: 'Check undergraduate application steps on strath.ac.uk/studywithus/undergraduate/howtoapply/',
        },
      ]),
      ...from(strathPgApply, [
        {
          id: 'strathclyde-pg-pegasus-and-pgde-exception',
          kind: 'confirm',
          title: 'Submit taught Master’s via Pegasus (or UCAS Undergraduate for PGDE)',
          detail:
            'Most postgraduate taught applications are submitted online by clicking Apply on the course page to enter the Pegasus portal and uploading degree certificates and academic transcripts. Departments typically target a decision in around 10 working days; postgraduate teacher training (such as PGDE) must instead be submitted via the UCAS undergraduate website. International entrants should verify UKVI Student visa rules on gov.uk.',
          action: 'Review postgraduate application steps on strath.ac.uk/studywithus/postgraduatetaught/howtoapply/',
        },
      ]),
    ],
  },

  // ── 18. Europe — University of Copenhagen (Peer Destination) ───────────────
  {
    id: 'university-of-copenhagen-masters-portal-and-fee-rules',
    collegeSlug: 'university-of-copenhagen',
    university: 'University of Copenhagen',
    name: 'Full-Degree Master’s Admissions (Non-EU/EEA vs EU/EEA/Swiss Deadlines)',
    region: 'europe',
    officialUrl: kuMasters,
    scope:
      'University of Copenhagen Master’s portal deadlines (15 January non-EU/EEA vs 1 March EU/EEA/Swiss for September entry), DKK 1,120 application fee, and first-year 60 ECTS tuition pre-payment.',
    intake: 'September (and Feb Legal Right)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(kuMasters, [
        {
          id: 'ucph-masters-citizenship-deadlines',
          kind: 'prepare',
          title: 'Meet the 15 January (non-EU/EEA) or 1 March (EU/EEA/Swiss) deadline',
          detail:
            'For September Master’s study start, fee-paying citizens from outside the EU, EEA, and Switzerland apply between 15 November and 15 January (23:59 CET; replies by 12 March). Fee-exempt EU, EEA, and Swiss citizens apply between 16 January (12 noon) and 1 March (23:59 CET; replies by 14 May). February starts are restricted to programmes for applicants with a legal right of admission (15 August–15 October).',
          action: 'Check Master’s deadlines and portal access on ku.dk/studies/admission/masters',
        },
      ]),
      ...from(kuFees, [
        {
          id: 'ucph-dkk-1120-fee-and-60-ects-prepayment',
          kind: 'confirm',
          title: 'Pay the DKK 1,120 application fee (non-EU/EEA) and plan first-year tuition',
          detail:
            'Non-EU/EEA/Swiss Master’s applicants pay a single DKK 1,120 (approx. EUR 150) application fee in DKK through the UCPH webshop covering up to three programmes in the same round, and upload the receipt (or exemption documentation) with each application. Admitted fee-paying students must pay the first study year (60 ECTS; or full 75 ECTS for 75 ECTS programmes) before studies begin and verify Danish residence permit rules on official immigration channels.',
          action: 'Verify application fee and tuition rules on ku.dk/studies/admission/application-and-tuition-fees',
        },
      ]),
    ],
  },

  // ── 19. Canada — University of Windsor (Peer Destination) ──────────────────
  {
    id: 'university-of-windsor-international-ug-and-graduate',
    collegeSlug: 'university-of-windsor',
    university: 'University of Windsor',
    name: 'International Undergraduate (Direct / OUAC) & Graduate Studies Entry',
    region: 'canada',
    officialUrl: uwindsorIntl,
    scope:
      'University of Windsor Direct vs OUAC undergraduate routes, recommended term deadlines (May 1 / Sept 1 / Jan 1), UWinsite uploads, and CAD 125 graduate application fee and referee rules.',
    intake: 'Fall, Winter & Spring (2026–2027)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(uwindsorIntl, [
        {
          id: 'uwindsor-intl-ug-direct-vs-ouac',
          kind: 'prepare',
          title: 'Choose Direct UWindsor or OUAC and meet recommended international dates',
          detail:
            'International undergraduate applicants outside Canada and the USA applying solely to UWindsor (with no Ontario secondary or North American post-secondary study) may apply directly to UWindsor; applicants applying to multiple Ontario universities use OUAC. Recommended deadlines are May 1 (Fall), September 1 (Winter), and January 1 (Spring); within five business days of applying, activate UWinsite Student to upload diplomas and transcripts and check official IRCC Canadian study permit timelines.',
          action: 'Check direct vs OUAC steps on future.uwindsor.ca/apply-international',
        },
      ]),
      ...from(uwindsorGrad, [
        {
          id: 'uwindsor-graduate-fee-and-referees',
          kind: 'confirm',
          title: 'Budget the CAD 125 graduate fee and 2–3 confidential referees (with exceptions)',
          detail:
            'Graduate Studies charges a CAD 125 application fee (credit card with CVD, or Interac Online for Canadian banks) and advises international candidates to apply at least six months ahead. Two to three referees are contacted upon submission for all graduate programmes except International MASc in Automotive Engineering, MEng programmes, and Master of Management (MM); unofficial transcripts with grading scales are uploaded after submitting.',
          action: 'Verify graduate application rules on uwindsor.ca/graduate-studies/346/admission-requirements',
        },
      ]),
    ],
  },

  // ── 20. Australia & NZ — Massey University (Peer Destination) ──────────────
  {
    id: 'massey-university-international-checklist-and-english',
    collegeSlug: 'massey-university',
    university: 'Massey University',
    name: 'International Qualification Application, English Scores & Enrolment Steps',
    region: 'australia-nz',
    officialUrl: masseyChecklist,
    scope:
      'Massey University 7-step international admission-to-enrolment workflow (Offer of Place, fee payment, course enrolment) and recognised 2-year-valid English proficiency benchmarks.',
    intake: '2026–2027 Intakes',
    reviewed: reviewedWave29a,
    rules: [
      ...from(masseyChecklist, [
        {
          id: 'massey-seven-step-international-workflow',
          kind: 'prepare',
          title: 'Follow Massey’s 7-step admission, Offer of Place, and course-enrolment sequence',
          detail:
            'New international students apply online for a qualification (acknowledgement typically within 1 week), receive and accept an Offer of Place, pay fees to obtain an International Receipt of Payment letter for Immigration New Zealand visa processing (verify current visa rules on immigration.govt.nz), and then separately enrol in individual courses (papers) to receive Confirmation of Enrolment.',
          action: 'Review the full international checklist on massey.ac.nz/study/admission-and-enrolment/application-checklists-for-international-students/',
        },
      ]),
      ...from(masseyEntry, [
        {
          id: 'massey-recognised-english-exams-and-validity',
          kind: 'confirm',
          title: 'Verify Academic IELTS (6.0 UG / 6.5 PG) or recognised 2-year English scores',
          detail:
            'Massey accepts English test scores valid for 2 years from test date across Academic IELTS (minimum 6.0 overall / 5.5 bands for Undergraduate; 6.5 overall / 6.0 bands for sub-doctoral Postgraduate), TOEFL iBT, Cambridge English, NZCEL, PTE Academic, LanguageCert, Duolingo English Test, and MET, plus EAP pathway options where direct thresholds are not yet met.',
          action: 'Check recognised English thresholds on massey.ac.nz/study/entry-requirements-to-study-at-massey/entry-requirements-for-international-students/',
        },
      ]),
    ],
  },

  // ── 21. Middle East — University of Doha for Science and Technology (UDST) ─
  {
    id: 'udst-doha-fall-2027-ug-masters-and-international',
    collegeSlug: 'university-of-doha-for-science-and-technology',
    university: 'University of Doha for Science and Technology (UDST)',
    name: 'Fall 2027 Undergraduate, Master’s & International Admissions Pathway',
    region: 'middle-east',
    officialUrl: udstAdm,
    scope:
      'UDST Fall 2027 single-intake notice (no Winter 2027 intake), online application account rules, placement tests, and published international annual tuition estimates across 5 colleges.',
    intake: 'Fall 2027 (No Winter 2027 Intake)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(udstAdm, [
        {
          id: 'udst-fall-2027-intake-and-portal-rules',
          kind: 'prepare',
          title: 'Plan for Fall 2027 entry and use the right UDST application login',
          detail:
            'UDST’s Admissions portal confirms there is no Winter 2027 intake and applications are open for Fall 2027 only across its 80+ diploma, bachelor’s, and master’s programmes. First-time applicants create a new online application account, while previous applicants or students log in with their existing UDST ID (recovering forgotten IDs via ithelpdesk@udst.edu.qa). International applicants outside Qatar follow earlier deadlines and check official Qatar student visa procedures.',
          action: 'Start your Fall 2027 pathway check on udst.edu.qa/admissions',
        },
      ]),
      ...from(udstAnnual, [
        {
          id: 'udst-international-annual-budget-and-deposit',
          kind: 'confirm',
          title: 'Review college annual tuition averages and self-funded advance deposit',
          detail:
            'UDST publishes international average annual tuition by college ranging from QAR 45,353 to QAR 52,461 for Bachelor’s degrees and QAR 34,556 to QAR 50,414 for Master’s degrees, alongside QAR 3,800/month shared accommodation (including three daily meals and campus transport) and an advance tuition deposit requirement for unsponsored self-paying international applicants.',
          action: 'Check annual tuition and deposit details on udst.edu.qa/international-student-annual-fees',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — NWSMU named after I.I. Mechnikov (Peer Destination) ─
  {
    id: 'nwsmu-mechnikov-specialist-bachelor-master-admissions',
    collegeSlug: 'north-western-state-medical-university',
    university: 'North-Western State Medical University named after I.I. Mechnikov',
    name: 'Specialist (General Medicine/Dentistry), Bachelor’s & Master’s Admissions',
    region: 'russia',
    officialUrl: szgmuSubmit,
    scope:
      'NWSMU (St. Petersburg) 20 June submission start, four submission channels (including international Applicant Personal Account), required document list including SEMD-196, and USE subject combinations.',
    intake: '2026–2027 Cycle (Opens 20 June)',
    reviewed: reviewedWave29a,
    rules: [
      ...from(szgmuSubmit, [
        {
          id: 'nwsmu-june-20-submission-and-channels',
          kind: 'prepare',
          title: 'Submit from 20 June via Admission Online, Personal Account, in person, or post',
          detail:
            'Document submission for university admission begins on 20 June via the Admission to University Online service, electronically through the Applicant’s Personal Account (for international applicants), in person or via an authorised representative at the Admissions Office, or by public postal operator. Programmes span 6-year General Medicine, Medical Preventive Care, Pediatrics, and Medical Cybernetics; 5-year Dentistry and Osteopathy; 4/4.5-year Nursing; and 2-year Public Health and Nursing Management.',
          action: 'Check submission methods and programmes on szgmu.ru/eng/m/614/',
        },
        {
          id: 'nwsmu-required-documents-and-use-subjects',
          kind: 'confirm',
          title: 'Prepare passport, transcripts, SEMD-196 medical form, and USE subjects',
          detail:
            'Required admission documents include the application form, passport, school certificate or university diploma with transcript, electronic medical certificate (form SEMD-196), and (where applicable) credential recognition and migration/visa papers (verify current Russian student visa rules with official consular authorities). USE admission subjects are Chemistry, Biology, and Russian Language (plus Biology/Advanced Mathematics and Computer Science for Medical Cybernetics).',
          action: 'Verify full document list and USE subjects on szgmu.ru/eng/m/614/',
        },
      ]),
    ],
  },
];
