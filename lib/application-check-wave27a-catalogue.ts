// Wave 27A expansion — reviewed programme eligibility profiles for all 16 Wave 26B institutions
// plus Lancaster University (UK & Ireland), Politecnico di Milano (Europe), Toronto Metropolitan University (Canada),
// Bond University (Australia & NZ), Weizmann Institute of Science (Middle East), and
// Samara University (Russia & CIS) for 9/9 destination parity (22 net-new routes total: 423 -> 445 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave27a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 26B (16 institutions — QA-verified official URLs from wave27a-consolidated-provenance.json)
const cnmApply = 'https://www.cnm.edu/students/apply-to-cnm';
const cnmAdm = 'https://www.cnm.edu/depts/enrollment/admissions';
const sipiApply = 'https://www.sipi.edu/apps/pages/apply';
const sipiProgs = 'https://www.sipi.edu/apps/pages/programs';
const mecaAdm = 'https://meca.edu/admissions/';
const mecaUgFees = 'https://meca.edu/student-financial-services/tuition-and-costs-for-undergraduates/';
const mainelawJd = 'https://mainelaw.edu/admissions/jd/';
const mainelawEng = 'https://mainelaw.edu/admissions/english-language-proficiency-requirement/';
const mainelawFees = 'https://mainelaw.edu/admissions/financing-your-education/tuition-and-fees/';
const jctcStart = 'https://jefferson.kctcs.edu/admissions/start-your-application/index.aspx';
const sullivanAdm = 'https://www.sullivan.edu/admissions';
const sullivanIntl = 'https://www.sullivan.edu/admissions/international';
const tccApply = 'https://www.tulsacc.edu/admission/apply';
const outulsaApply = 'https://www.ou.edu/tulsa/admissions/apply';
const qcuRet = 'https://qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/';
const qcuColleges = 'https://qcu.edu.ph/academics/colleges-and-courses-offered/';
const feuFresh = 'https://feudiliman.edu.ph/freshmen';
const feuTrans = 'https://feudiliman.edu.ph/transferees';
const kufosAdm = 'https://kufos.ac.in/admission-2025-26/';
const maharajasAuto = 'https://maharajas.ac.in/index.php/content/index/autonomy';
const spmvvSoet = 'https://www.spmvv.ac.in/school-of-engineering-technology/home/';
const spmvvNurs = 'https://www.spmvv.ac.in/school-of-nursing/';
const spmvvIntl = 'https://www.spmvv.ac.in/international/';
const svuProf = 'https://svuniversity.edu.in/professional-courses/';
const svuIntl = 'https://svuniversity.edu.in/dean-international-relations/';
const ravenshawPhd = 'https://ravenshawuniversity.ac.in/phd26/index.php';
const mluNotice = 'https://mlu.ac.in/admission-notice';

// 6 Peer Destination Institutions (UK & Ireland, Europe, Canada, Australia & NZ, Middle East, Russia & CIS)
const lancasterHow = 'https://www.lancaster.ac.uk/study/undergraduate/how-to-apply/';
const lancasterSchol =
  'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/undergraduate-international-excellence-scholarship/';
const polimiHow = 'https://www.polimi.it/en/prospective-students/how-to-apply';
const polimiFees = 'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/tuition-fees';
const polimiDsu =
  'https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/university-financial-aid-diritto-allo-studio-universitario-dsu';
const tmuApply = 'https://www.torontomu.ca/admissions/undergraduate/apply/';
const tmuSchol = 'https://www.torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/';
const bondHow = 'https://bond.edu.au/entry-to-bond/how-to-apply';
const bondSchol = 'https://bond.edu.au/scholarship/international-undergraduate-excellence-scholarship';
const weizmannHow = 'https://www.weizmann.ac.il/wsos/admissions/how-apply';
const weizmannMsc = 'https://www.weizmann.ac.il/wsos/fellowship-aid/msc-students';
const ssauProc = 'https://ssau.ru/english/education/admission_policy/procedure';
const ssauEng = 'https://ssau.ru/english/education/english_program';

export const WAVE27A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Central New Mexico Community College (Albuquerque, NM) ────────
  {
    id: 'cnm-albuquerque-open-admission-and-pathways',
    collegeSlug: 'central-new-mexico-community-college',
    university: 'Central New Mexico Community College (CNM)',
    name: 'Associate Degrees, Certificates, Adult Basic Education & CNM eCollege',
    region: 'usa',
    officialUrl: cnmApply,
    scope:
      'CNM term-based online admission pathways including Adult Basic Education (GED/HiSET), CNM eCollege seven-week online courses, and CNM My Way.',
    intake: 'Academic Term Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(cnmApply, [
        {
          id: 'cnm-term-application-pathways',
          kind: 'prepare',
          title: 'Select your starting term and pathway on the CNM application portal',
          detail:
            'Apply by choosing your target starting term on the CNM portal, selecting the appropriate track for general credit courses, Adult Basic Education (learn English, build college skills, or earn a GED or HiSET), CNM eCollege accelerated seven-week online courses, or CNM My Way for working adults, then follow next steps for scholarships and advising.',
          action: 'Choose your starting term and application pathway on cnm.edu/students/apply-to-cnm',
        },
      ]),
      ...from(cnmAdm, [
        {
          id: 'cnm-admissions-next-steps',
          kind: 'confirm',
          title: 'Confirm your CNM applicant category, degree vs non-degree status, and required forms',
          detail:
            'Review CNM’s admissions requirements by student category (Beginning Freshmen, Transfer Students, International Students, Non-Traditional Students, Students Under 18, or Return and Reapplication), confirm Certificate/Degree Status versus Non-Degree Status (non-degree students generally cannot receive financial aid), and check Dual Credit forms or non-credit program rules if applicable.',
          action: 'Verify your CNM applicant category and degree-status rules on cnm.edu/depts/enrollment/admissions',
        },
      ]),
    ],
  },

  // ── 2. USA — Southwestern Indian Polytechnic Institute (Albuquerque, NM) ───
  {
    id: 'sipi-albuquerque-tribal-eligibility-and-degrees',
    collegeSlug: 'southwestern-indian-polytechnic-institute',
    university: 'Southwestern Indian Polytechnic Institute (SIPI)',
    name: 'Associate Degrees & Certificate Programs (National Indian Community College)',
    region: 'usa',
    officialUrl: sipiApply,
    scope:
      'SIPI tribal-affiliation eligibility criteria, required application packet (CIB, transcripts, immunization, age 17+/18+ residential), and associate/certificate offerings.',
    intake: 'Trimester Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(sipiApply, [
        {
          id: 'sipi-tribal-affiliation-packet',
          kind: 'confirm',
          title: 'Verify tribal affiliation eligibility and submit the complete SIPI application packet',
          detail:
            'Admission is open to American Indian and Alaskan Native applicants meeting one of three tribal affiliation criteria (enrolled member of a Federally Recognized Tribe, at least 1/4 degree Indian blood from Federally Recognized Tribes, or parent/grandparent descendancy). Submit the SIPI application with Verification of Tribal Affiliation (CIB), official high school or college transcripts, immunization record, and DD 214 if claiming veteran status (minimum age 17; 18 for residential lodges).',
          action: 'Review SIPI eligibility documentation and deadlines on sipi.edu/apps/pages/apply',
        },
      ]),
      ...from(sipiProgs, [
        {
          id: 'sipi-program-selection',
          kind: 'prepare',
          title: 'Select your target SIPI associate degree or certificate program',
          detail:
            'Confirm your intended A.A., A.S., A.A.S., or certificate program (or High School Equivalency prep track) from SIPI’s published program lineup.',
          action: 'Confirm active degree and certificate tracks on sipi.edu/apps/pages/programs',
        },
      ]),
    ],
  },

  // ── 3. USA — Maine College of Art & Design (Portland, ME) ─────────────────
  {
    id: 'meca-portland-bfa-and-graduate-studio-admissions',
    collegeSlug: 'maine-college-of-art-and-design',
    university: 'Maine College of Art & Design (MECA&D)',
    name: 'BFA, MFA in Studio Art, MAT, Salt Graduate Certificate & Online Graduate Programs',
    region: 'usa',
    officialUrl: mecaAdm,
    scope:
      'BFA Common App entry (12–20 portfolio works) and graduate portal entry (MFA, MAT, Salt, Online MAEd), plus published 2026–2027 annual tuition rates.',
    intake: 'Fall & Program Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(mecaAdm, [
        {
          id: 'meca-bfa-common-app-portfolio',
          kind: 'prepare',
          title: 'BFA applicants: Common App, essay, 12–20 work portfolio, transcripts, and recommendation',
          detail:
            'Apply for the BFA via Common App with a Common App essay, a portfolio of 12–20 recent works, an official high school transcript or GED/HiSET, any college transcripts, and at least one recommendation; applicants are reviewed for admission and scholarship consideration simultaneously.',
          action: 'Prepare your BFA portfolio and Common App checklist on meca.edu/admissions/',
        },
        {
          id: 'meca-graduate-portal-portfolio',
          kind: 'prepare',
          title: 'Graduate applicants: MECA&D Applicant Portal and MFA portfolio requirements',
          detail:
            'Apply for the MFA in Studio Art, MAT, Salt Graduate Certificate in Documentary Studies, Online MAEd, and online graduate certificates through the Maine College of Art & Design Applicant Portal; MFA applicants submit a portfolio of 10–20 images or up to 15 minutes of time-based work.',
          action: 'Review graduate program admission checklists on meca.edu/admissions/',
        },
      ]),
      ...from(mecaUgFees, [
        {
          id: 'meca-2026-27-tuition-budget',
          kind: 'confirm',
          title: 'Confirm 2026–2027 full-time undergraduate tuition (USD 44,760/year) and fees',
          detail:
            'Published 2026–2027 full-time undergraduate tuition stands at USD 44,760 per year (USD 22,380 per semester; part-time USD 1,865 per credit hour), alongside mandatory fees such as USD 750 annual Technology & Services Fee and USD 3,550 estimated fall mandatory health insurance (waivable with valid coverage).',
          action: 'Verify 2026–2027 tuition and cost worksheets on meca.edu/student-financial-services/tuition-and-costs-for-undergraduates/',
        },
      ]),
    ],
  },

  // ── 4. USA — University of Maine School of Law (Portland, ME) ─────────────
  {
    id: 'maine-law-portland-jd-llm-and-english-rules',
    collegeSlug: 'university-of-maine-school-of-law',
    university: 'University of Maine School of Law',
    name: 'Juris Doctor (J.D.), LL.M. & J.S.D. Law Programs',
    region: 'usa',
    officialUrl: mainelawJd,
    scope:
      'Three-year J.D. (including flex-time options), bar character/fitness verification, TOEFL/IELTS/LSAT English rules, and published annual residency/LL.M. tuition rates.',
    intake: 'Fall Entry (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(mainelawJd, [
        {
          id: 'mainelaw-jd-bar-fitness',
          kind: 'confirm',
          title: 'J.D. curriculum options and jurisdiction-specific bar qualification checks',
          detail:
            'Apply for the three-year J.D. curriculum (including flex-time study options, fellowships, internships, and externships for credit); verify bar examination, character, and fitness qualifications for each intended U.S. jurisdiction through the relevant agency or the National Conference of Bar Examiners.',
          action: 'Review J.D. admission steps and flex-time options on mainelaw.edu/admissions/jd/',
        },
      ]),
      ...from(mainelawEng, [
        {
          id: 'mainelaw-english-proficiency',
          kind: 'ielts',
          title: 'English language proficiency for non-native English speakers (IELTS 6.5 / TOEFL)',
          detail:
            'Non-native English speakers whose undergraduate degree was not taught primarily in English submit TOEFL (550 or above paper, 79 or above internet-based, or 213 or above computer-based) or IELTS (6.5 or higher); J.D. applicants may satisfy proficiency through an LSAT score approved by the Admissions Committee, while LL.M./J.S.D. applicants have an exceptional-circumstance writing sample and interview option.',
          action: 'Confirm accepted TOEFL, IELTS, or LSAT proficiency routes on mainelaw.edu/admissions/english-language-proficiency-requirement/',
          ielts: { overall: 6.5 },
        },
      ]),
      ...from(mainelawFees, [
        {
          id: 'mainelaw-residency-llm-tuition',
          kind: 'confirm',
          title: 'Verify residency tuition tier (USD 27,150–39,600/yr J.D.; USD 35,016/yr LL.M.)',
          detail:
            'Published annual tuition rates (based on 30 credits in 1L year for J.D.) are USD 27,150 for Maine and Alaskan residents and Canadian citizens, USD 34,320 under the New England Regional Program (Vermont & Rhode Island), USD 39,600 for Non-Maine Residents, and USD 35,016 for LL.M. students, plus per-credit Unified (USD 65) and Technology (USD 7) fees.',
          action: 'Check current residency rates and mandatory fees on mainelaw.edu/admissions/financing-your-education/tuition-and-fees/',
        },
      ]),
    ],
  },

  // ── 5. USA — Jefferson Community & Technical College (Louisville, KY) ─────
  {
    id: 'jctc-louisville-kctcs-online-application',
    collegeSlug: 'jefferson-community-and-technical-college',
    university: 'Jefferson Community & Technical College (JCTC)',
    name: 'Associate Degrees, Diplomas & Technical Certificates (KCTCS)',
    region: 'usa',
    officialUrl: jctcStart,
    scope:
      'Online admission through the JCTC / Kentucky Community & Technical College System application portal with prior school records.',
    intake: 'Fall, Spring & Summer Terms (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(jctcStart, [
        {
          id: 'jctc-online-portal-application',
          kind: 'prepare',
          title: 'Start and save your online JCTC / KCTCS admissions application',
          detail:
            'Submit an online application through the JCTC / Kentucky Community & Technical College System admissions portal using an active email address and the names and addresses of high schools and any colleges previously attended; applications can be saved and completed later.',
          action: 'Start your online JCTC application on jefferson.kctcs.edu/admissions/start-your-application/index.aspx',
        },
      ]),
    ],
  },

  // ── 6. USA — Sullivan University (Louisville, KY) ─────────────────────────
  {
    id: 'sullivan-university-louisville-admissions-and-international',
    collegeSlug: 'sullivan-university',
    university: 'Sullivan University',
    name: 'Career-Focused Associate, Bachelor’s, Master’s, Pharmacy & PA Programs',
    region: 'usa',
    officialUrl: sullivanAdm,
    scope:
      'Online application with admissions advisor and official transcripts across domestic, transfer, military, Pharmacy/PA, and international tracks.',
    intake: 'Academic Term Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(sullivanAdm, [
        {
          id: 'sullivan-advisor-transcripts-tracks',
          kind: 'prepare',
          title: 'Apply online, connect with an advisor, and submit official transcripts',
          detail:
            'Complete the online application, work with an admissions advisor, and submit official transcripts across tracks for high schoolers, adult learners, transfers, returning students, military students, and specialized health programs (Pharmacy and Physician Assistant); check full program requirements in the Academic Catalog.',
          action: 'Review program admission requirements and Academic Catalog on sullivan.edu/admissions',
        },
      ]),
      ...from(sullivanIntl, [
        {
          id: 'sullivan-international-advising',
          kind: 'confirm',
          title: 'International applicants: coordinate directly with International Admissions',
          detail:
            'Sullivan University enrolls students from over 70 countries and provides international advising Monday through Thursday (8:00 a.m.–5:00 p.m. EST) through its International Admissions Office (noting NAFSA and AIRC affiliations).',
          action: 'Confirm international admission documents and visa guidance on sullivan.edu/admissions/international',
        },
      ]),
    ],
  },

  // ── 7. USA — Tulsa Community College (Tulsa, OK) ──────────────────────────
  {
    id: 'tcc-tulsa-open-admission-placement-and-orientation',
    collegeSlug: 'tulsa-community-college',
    university: 'Tulsa Community College (TCC)',
    name: 'Open-Admission Associate Degrees & Certificates',
    region: 'usa',
    officialUrl: tccApply,
    scope:
      'Free 15-minute open-admission online application with no minimum GPA or test score for general entry, transcript/placement steps, FAFSA code 009763, and orientation.',
    intake: 'Fall, Spring & Summer Terms (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(tccApply, [
        {
          id: 'tcc-open-admission-application',
          kind: 'prepare',
          title: 'Submit the free 15-minute TCC online application and official transcripts',
          detail:
            'TCC is an open-admission institution with a free 15-minute online application and no minimum GPA or test score requirement for general entry; submit final high school or equivalency transcripts (GED, HiSET, TASC) and any prior college transcripts.',
          action: 'Complete the free TCC admission application on tulsacc.edu/admission/apply',
        },
        {
          id: 'tcc-placement-fafsa-orientation',
          kind: 'confirm',
          title: 'Submit ACT/SAT or take free TCC Course Placement Test, file FAFSA (009763), and attend orientation',
          detail:
            'Provide ACT or SAT scores or take the free TCC Course Placement Test for course placement, complete the FAFSA (school code 009763) if eligible for U.S. federal aid, and attend mandatory New Student Orientation.',
          action: 'Review placement testing and New Student Orientation steps on tulsacc.edu/admission/apply',
        },
      ]),
    ],
  },

  // ── 8. USA — University of Oklahoma-Tulsa (Tulsa, OK) ─────────────────────
  {
    id: 'ou-tulsa-norman-and-health-campus-admissions',
    collegeSlug: 'university-of-oklahoma-tulsa',
    university: 'University of Oklahoma-Tulsa (OU-Tulsa)',
    name: 'Upper-Division Undergraduate, Graduate & Health Sciences Programs',
    region: 'usa',
    officialUrl: outulsaApply,
    scope:
      'Campus affiliation check (Norman Campus vs OU Health Campus) and published Norman-affiliated undergraduate Fall/Spring deadlines.',
    intake: 'Fall & Spring Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(outulsaApply, [
        {
          id: 'outulsa-campus-affiliation-deadlines',
          kind: 'confirm',
          title: 'Confirm Norman Campus vs OU Health Campus affiliation and undergraduate deadlines',
          detail:
            'Before applying, confirm whether your Tulsa program is affiliated with the Norman Campus or the OU Health Campus. Published Norman-affiliated undergraduate dates open August 1 for Fall (March 1 priority scholarship, June 1 deadline, July 1 documents) and June 1 for Spring (October 1 priority scholarship, November 1 deadline — Information Science & Technology and Social Work only), while Nursing (BSN) follows separate OU Health Campus dates.',
          action: 'Verify your program affiliation and active deadlines on ou.edu/tulsa/admissions/apply',
        },
      ]),
    ],
  },

  // ── 9. East & SE Asia — Quezon City University (Quezon City, Philippines) ─
  {
    id: 'qcu-quezon-city-colleges-and-registrar-procedures',
    collegeSlug: 'quezon-city-university',
    university: 'Quezon City University (QCU)',
    name: 'Undergraduate Degree Programs & Student Returnee Admissions',
    region: 'east-southeast-asia',
    officialUrl: qcuColleges,
    scope:
      'QCU published undergraduate college/course lineup and Office of the Registrar San Bartolome procedures for returning students.',
    intake: 'Academic Semester Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(qcuColleges, [
        {
          id: 'qcu-verify-program-offerings',
          kind: 'prepare',
          title: 'Confirm your target QCU college and undergraduate degree program',
          detail:
            'Verify your intended degree program across QCU’s published academic colleges before checking the active admissions schedule for freshmen or transferees.',
          action: 'Review QCU colleges and degree programs on qcu.edu.ph/academics/colleges-and-courses-offered/',
        },
      ]),
      ...from(qcuRet, [
        {
          id: 'qcu-returnees-clearances',
          kind: 'confirm',
          title: 'Returning QCU students: online registration, clearances, and college advising',
          detail:
            'Old students of QCU who were officially dropped (OD) or not enrolled in the preceding semester register online, obtain Accounting, SASD, Guidance (where applicable), and Medical clearances, and complete college advising at San Bartolome (673 Quirino Highway, Novaliches, Quezon City) prior to registration.',
          action: 'Confirm returnee and registrar clearance steps on qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — FEU Diliman (Quezon City, Philippines) ───────────
  {
    id: 'feu-diliman-quezon-city-freshmen-and-transferees',
    collegeSlug: 'feu-diliman',
    university: 'FEU Diliman',
    name: 'Undergraduate Freshmen & Transferee Admissions (FEUCAT / FEU CORE)',
    region: 'east-southeast-asia',
    officialUrl: feuFresh,
    scope:
      'FEU CORE registration, Php 500 FEUCAT fee, exam schedule booking, and bank-partner enrollment for freshmen and transferees.',
    intake: 'Academic Term Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(feuFresh, [
        {
          id: 'feu-diliman-freshmen-core-feucat',
          kind: 'prepare',
          title: 'Freshmen: register on FEU CORE, pay Php 500 FEUCAT fee, and book exam schedule',
          detail:
            'Senior high graduates register via FEU CORE, pay the Php 500 FEUCAT fee through published payment channels, email proof of payment to book the exam schedule, and pay the enrollment fee through bank partners with admission requirements after receiving credentials.',
          action: 'Follow the step-by-step freshmen checklist on feudiliman.edu.ph/freshmen',
        },
      ]),
      ...from(feuTrans, [
        {
          id: 'feu-diliman-transferee-requirements',
          kind: 'confirm',
          title: 'Transferees: review transfer admission steps and required academic records',
          detail:
            'College transfer applicants follow FEU Diliman’s dedicated transferee application steps and submit required prior collegiate credentials for evaluation.',
          action: 'Verify current transferee procedures on feudiliman.edu.ph/transferees',
        },
      ]),
    ],
  },

  // ── 11. India — KUFOS Kochi (Kerala) ──────────────────────────────────────
  {
    id: 'kufos-kochi-ug-pg-phd-and-nri-admissions',
    collegeSlug: 'kufos-kochi',
    university: 'Kerala University of Fisheries and Ocean Studies (KUFOS)',
    name: 'B.F.Sc., B.Tech Food Technology, FYUGP/FYIPG, PG, LL.M. & Ph.D. Admissions',
    region: 'india',
    officialUrl: kufosAdm,
    scope:
      'Annual KUFOS admission notifications, entrance-score submission (including NTA scores where notified), spot rounds, and dedicated NRI/PIO/OCI/Foreign National B.F.Sc. notices.',
    intake: 'Annual Admission Cycle (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(kufosAdm, [
        {
          id: 'kufos-allotment-and-entrance-scores',
          kind: 'confirm',
          title: 'Track annual KUFOS allotment, entrance-score submissions, and spot-admission notices',
          detail:
            'Monitor KUFOS admission notifications for allotment lists, entrance-score submission (including NTA scores where notified), Ph.D. entrance test schedules, and spot-admission rounds across B.F.Sc., B.Tech Food Technology, BBA, FYUGP, FYIPG, M.F.Sc., M.Sc., M.Tech, MBA, LL.M., and Ph.D. programmes.',
          action: 'Check active KUFOS admission notifications and spot rounds on kufos.ac.in/admission-2025-26/',
        },
        {
          id: 'kufos-nri-pio-oci-foreign-bfsc',
          kind: 'prepare',
          title: 'NRI, PIO, OCI & Foreign National applicants: follow dedicated B.F.Sc. notices',
          detail:
            'KUFOS issues separate B.F.Sc. admission notifications and application forms for NRI, PIO, OCI, and Foreign National applicants alongside its general admission notices.',
          action: 'Confirm NRI/PIO/OCI/Foreign National forms on kufos.ac.in/admission-2025-26/',
        },
      ]),
    ],
  },

  // ── 12. India — Maharaja’s College, Ernakulam (Kochi, Kerala) ─────────────
  {
    id: 'maharajas-college-ernakulam-autonomous-admissions',
    collegeSlug: 'maharajas-college-ernakulam',
    university: 'Maharaja’s College, Ernakulam',
    name: 'Autonomous Government UG, PG & Integrated Programmes (MGU Norms)',
    region: 'india',
    officialUrl: maharajasAuto,
    scope:
      'Independent autonomous college UG and PG admission schedule adhering to Mahatma Gandhi University (MGU) and Government of Kerala merit and quota norms.',
    intake: 'Annual Admission Cycle (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(maharajasAuto, [
        {
          id: 'maharajas-autonomous-merit-schedule',
          kind: 'confirm',
          title: 'Apply under Maharaja’s College’s independent autonomous merit admission schedule',
          detail:
            'Operating as an autonomous government college since 2014–15, Maharaja’s College conducts its own independent undergraduate and postgraduate admission schedule adhering to Mahatma Gandhi University (MGU) and Government of Kerala norms on constitutionally defined merit, including reserved sports and cultural quota seats.',
          action: 'Verify active autonomous admission notifications and MGU norms on maharajas.ac.in/index.php/content/index/autonomy',
        },
      ]),
    ],
  },

  // ── 13. India — SPMVV Tirupati (Andhra Pradesh) ───────────────────────────
  {
    id: 'spmvv-tirupati-engineering-nursing-and-international',
    collegeSlug: 'spmvv-tirupati',
    university: 'Sri Padmavati Mahila Visvavidyalayam (SPMVV)',
    name: 'Women’s University Engineering (SOET), Nursing & International Mobility',
    region: 'india',
    officialUrl: spmvvSoet,
    scope:
      'SOET EAMCET/ECET/PGECET college codes (SPMUSF / SPMUSF1), School of Nursing GNM/B.Sc. age rules, and Office of the Dean, International Relations.',
    intake: 'Annual Admission Cycle (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(spmvvSoet, [
        {
          id: 'spmvv-soet-counselling-codes',
          kind: 'confirm',
          title: 'Engineering (SOET): use College Code SPMUSF (EAMCET/ECET) or SPMUSF1 (PGECET)',
          detail:
            'For B.Tech, M.Tech, and Ph.D. programmes at SPMVV’s School of Engineering & Technology (SOET), verify state counselling codes — EAMCET/ECET College Code SPMUSF and PGECET College Code SPMUSF1.',
          action: 'Confirm SOET programmes and counselling codes on spmvv.ac.in/school-of-engineering-technology/home/',
        },
      ]),
      ...from(spmvvNurs, [
        {
          id: 'spmvv-school-of-nursing-age',
          kind: 'confirm',
          title: 'School of Nursing: confirm GNM (age 17–35) and B.Sc. Nursing (age 17+) rules',
          detail:
            'SPMVV’s School of Nursing (approved by the AP Government, State Nursing Council, and Indian Nursing Council) offers a 3-year GNM diploma (age 17–35) and a 4-year B.Sc. Nursing degree (minimum age 17 on or before 31 December of the admission year).',
          action: 'Verify current nursing eligibility criteria on spmvv.ac.in/school-of-nursing/',
        },
      ]),
      ...from(spmvvIntl, [
        {
          id: 'spmvv-international-relations',
          kind: 'prepare',
          title: 'International applicants and partner mobility: contact the Dean, International Relations',
          detail:
            'International student inquiries, research collaborations, and partner-university mobility (including the Blekinge Institute of Technology, Sweden B.Tech dual-degree MoU) are coordinated through the Office of the Dean, International Relations.',
          action: 'Check international student guidance on spmvv.ac.in/international/',
        },
      ]),
    ],
  },

  // ── 14. India — Sri Venkateswara University, Tirupati (Andhra Pradesh) ────
  {
    id: 'svu-tirupati-professional-and-international-cir',
    collegeSlug: 'sri-venkateswara-university-tirupati',
    university: 'Sri Venkateswara University (SVU)',
    name: 'Campus Professional Programmes & Centre for International Relations (CIR)',
    region: 'india',
    officialUrl: svuProf,
    scope:
      'SVU Campus professional programmes (B.Tech, M.Tech, LL.B., Integrated Law/MBA, M.Ed., M.S. Quantum Computing) and CIR single-window supernumerary international seats.',
    intake: 'Annual Admission Cycle (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(svuProf, [
        {
          id: 'svu-professional-programmes',
          kind: 'prepare',
          title: 'Confirm SVU Campus professional programme tracks and annual notifications',
          detail:
            'Professional campus programmes span B.Tech (CSE, ECE, EEE, Civil, Mechanical, Chemical, plus a Minor in Quantum Technologies), M.Tech, 3-year LL.B., 5-year Integrated B.A./BBA/B.Com LL.B., 2-year LL.M., 5-year Integrated MBA, M.Ed., and M.S. in Quantum Computing.',
          action: 'Check current programme details and admission notices on svuniversity.edu.in/professional-courses/',
        },
      ]),
      ...from(svuIntl, [
        {
          id: 'svu-cir-supernumerary-seats',
          kind: 'confirm',
          title: 'Foreign National, NRI, PIO & OCI applicants: apply via the Centre for International Relations',
          detail:
            'The Centre for International Relations (CIR, established 2016) acts as a single-window office for Foreign National, NRI, PIO, and OCI admissions into supernumerary seats across UG, PG, Ph.D., and Diploma programs in SVU Campus Colleges, subject to eligibility.',
          action: 'Review CIR single-window admission procedures on svuniversity.edu.in/dean-international-relations/',
        },
      ]),
    ],
  },

  // ── 15. India — Ravenshaw University, Cuttack (Odisha) ────────────────────
  {
    id: 'ravenshaw-university-cuttack-phd-portal-admissions',
    collegeSlug: 'ravenshaw-university-cuttack',
    university: 'Ravenshaw University',
    name: 'Online Ph.D. Admission Portal & Campus Admission Notices',
    region: 'india',
    officialUrl: ravenshawPhd,
    scope:
      'Ravenshaw University Online Ph.D. Admission Portal publishing department-wise vacancies, Ph.D. prospectus, interview schedules, and counselling/certificate-verification lists.',
    intake: 'Annual Admission Cycle (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(ravenshawPhd, [
        {
          id: 'ravenshaw-phd-online-portal',
          kind: 'confirm',
          title: 'Ph.D. applicants: apply via the Ravenshaw Online Admission Form Portal',
          detail:
            'Submit Ph.D. applications through the Ravenshaw University Online Admission Form Portal and monitor published department-wise vacancies, the Ph.D. prospectus, interview schedules, and provisional counselling-cum-certificate verification lists.',
          action: 'Check active Ph.D. prospectus and counselling schedules on ravenshawuniversity.ac.in/phd26/index.php',
        },
      ]),
    ],
  },

  // ── 16. India — Madhusudan Law University, Cuttack (Odisha) ───────────────
  {
    id: 'mlu-cuttack-llb-and-integrated-law-admissions',
    collegeSlug: 'madhusudan-law-university-cuttack',
    university: 'Madhusudan Law University (MLU)',
    name: '3-Year LL.B. & 5-Year Integrated B.A. LL.B. (Hons.) Admissions',
    region: 'india',
    officialUrl: mluNotice,
    scope:
      'Annual MLU Entrance Exam Notices and Information/Application Forms for the 3-year LL.B. and 5-year Integrated B.A. LL.B. (Hons.) courses.',
    intake: 'Annual Admission Cycle (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(mluNotice, [
        {
          id: 'mlu-entrance-exam-notices',
          kind: 'confirm',
          title: 'Track annual MLU Entrance Exam Notices and application forms for LL.B. courses',
          detail:
            'Monitor official Entrance Exam Notices and download current Information and Application Forms for the 3-year LL.B. and 5-year Integrated B.A. LL.B. (Hons.) courses published on the MLU admission notice board.',
          action: 'Verify active entrance exam dates and application forms on mlu.ac.in/admission-notice',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — Lancaster University (Peer Destination) ────────────
  {
    id: 'lancaster-university-ug-ucas-2027-and-scholarships',
    collegeSlug: 'lancaster-university',
    university: 'Lancaster University',
    name: 'Full-Time Undergraduate Degrees (UCAS 2027 Entry)',
    region: 'uk-ireland',
    officialUrl: lancasterHow,
    scope:
      '2027 UCAS Hub deadlines (15 Oct 2026 Medicine, 13 Jan 2027 equal consideration, 30 Jun 2027 final), UCAS document upload, rolling 3-week decisions, and automatic £3,000/yr International Excellence Scholarship.',
    intake: 'September 2027 Entry (2027–2028)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(lancasterHow, [
        {
          id: 'lancaster-ucas-2027-deadlines',
          kind: 'confirm',
          title: 'Submit via UCAS Hub by 15 October 2026 (Medicine) or 13 January 2027 (equal consideration)',
          detail:
            'All full-time undergraduate applications go through UCAS Hub with personal details, qualifications, an academic reference, and personal statement (plus UCAS’s 2027 document upload service). For 2027 entry, Medicine and Surgery closes 15 October 2026 (18:00 UK time), equal consideration for all other courses closes 13 January 2027 (18:00 UK time), and the final UCAS deadline before Clearing is 30 June 2027 (18:00 UK time); rolling decisions aim for three weeks.',
          action: 'Confirm 2027 UCAS deadlines and course-specific interview/portfolio checks on lancaster.ac.uk/study/undergraduate/how-to-apply/',
        },
      ]),
      ...from(lancasterSchol, [
        {
          id: 'lancaster-auto-international-excellence',
          kind: 'prepare',
          title: 'Automatic £3,000/year International Excellence Scholarship for firm-choice A*AA entrants',
          detail:
            'International fee-paying applicants who make Lancaster their firm UCAS choice and achieve A*AA or equivalent (or 1st/2:1 for LLB Law Graduate Entry) are automatically offered £3,000 per year of on-campus Bailrigg study as a tuition fee reduction (combinable with EU, India, Regional, or departmental scholarships; no separate application required).',
          action: 'Check full scholarship terms and eligible qualifications on Lancaster’s International Excellence Scholarship page',
        },
      ]),
    ],
  },

  // ── 18. Europe — Politecnico di Milano (Italy — Peer Destination) ─────────
  {
    id: 'politecnico-di-milano-admissions-2026-27-fees-and-dsu',
    collegeSlug: 'politecnico-di-milano',
    university: 'Politecnico di Milano',
    name: 'Bachelor of Science (Laurea) & Master of Science (Laurea Magistrale)',
    region: 'europe',
    officialUrl: polimiHow,
    scope:
      'PoliMi BSc/MSc admission pathways, 2026/2027 two-instalment tuition and Lombardy ISEE regional tax brackets, and annual June DSU scholarship call.',
    intake: 'Academic Year 2026/2027',
    reviewed: reviewedWave27a,
    rules: [
      ...from(polimiHow, [
        {
          id: 'polimi-degree-level-route',
          kind: 'prepare',
          title: 'Select your PoliMi admission track (Bachelor of Science, Master of Science, or PhD)',
          detail:
            'Follow Politecnico di Milano’s dedicated admission track for Bachelor of Science programmes, Master of Science programmes, Specializing Masters and PhD programmes, or incoming exchange and single-course enrolment.',
          action: 'Open your programme level’s admission rules on polimi.it/en/prospective-students/how-to-apply',
        },
      ]),
      ...from(polimiFees, [
        {
          id: 'polimi-2026-27-two-instalments-isee',
          kind: 'confirm',
          title: 'Plan for 2026/2027 two-instalment fees (€880.04 first instalment + €0–€3,003 second) and regional tax',
          detail:
            'Enrolment for 2026/2027 includes stamp duty (€16.00), accident (€3.78) and theft (€7.26) insurance, Lombardy regional tax (€130 / €160 / €190 by 2027 ISEE bracket), and the all-inclusive contribution split into two instalments (€880.04 first instalment required before Study Plan submission, plus €0 to €3,003.00 second instalment; Online Laurea in Computer Science adds €1,500/year). Non-EU Master of Science students with a foreign first-level qualification admitted without economic benefit pay the full all-inclusive contribution.',
          action: 'Verify 2026/2027 ISEE brackets and fee exemptions on polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/tuition-fees',
        },
      ]),
      ...from(polimiDsu, [
        {
          id: 'polimi-dsu-annual-june-call',
          kind: 'prepare',
          title: 'Apply for DSU financial aid via Online Services within the annual Call deadlines',
          detail:
            'PoliMi publishes its DSU Call every June (including the 2026/2027 Call) covering cash stipend, catering service, and discounted residence based on ISEE “for university use” income limits and CFU credit thresholds; you must submit the Online Services form before the Call deadline even before completing registration or the entrance test.',
          action: 'Download the 2026/2027 DSU Call and deadlines on Politecnico di Milano’s official DSU financial aid page',
        },
      ]),
    ],
  },

  // ── 19. Canada — Toronto Metropolitan University (Peer Destination) ───────
  {
    id: 'tmu-toronto-undergraduate-apply-portal-and-scholarships',
    collegeSlug: 'toronto-metropolitan-university',
    university: 'Toronto Metropolitan University (TMU)',
    name: 'Undergraduate Degree Programs (60+ Programs, Downtown Toronto)',
    region: 'canada',
    officialUrl: tmuApply,
    scope:
      '4-step TMU application process (ChooseTMU Applicant Portal, documents, optional supplementary form) and Fall 2027 AwardSpring/automatic renewable entrance scholarships.',
    intake: 'Fall 2027 & Winter 2027–2028',
    reviewed: reviewedWave27a,
    rules: [
      ...from(tmuApply, [
        {
          id: 'tmu-four-step-choosetmu-portal',
          kind: 'prepare',
          title: 'Submit your application, activate ChooseTMU, and upload required documents',
          detail:
            'Confirm your target program is open among TMU’s 60+ programs, submit the appropriate application form, activate your TMU online identity from the acknowledgment email to access the ChooseTMU Applicant Portal, and upload academic transcripts, proof of English language proficiency, non-academic requirements, and the optional supplementary form (not available to current Ontario secondary school students).',
          action: 'Follow the four-step application guide on torontomu.ca/admissions/undergraduate/apply/',
        },
      ]),
      ...from(tmuSchol, [
        {
          id: 'tmu-2027-entrance-and-isla-deadlines',
          kind: 'confirm',
          title: 'Track AwardSpring prestigious deadlines (16 Feb 2027) and automatic Canadian high school awards',
          detail:
            'TMU designates over CAD 7 million for Fall 2027 entrance scholarships: Canadian secondary school applicants with 86%+ final averages applying by September 1, 2027 qualify for automatic renewable entrance tiers (CAD 750–3,000/yr), while AwardSpring applications for Fall 2027 Prestigious Entrance Scholarships (President’s Entrance CAD 10,000/yr renewable; International Student Leadership Award CAD 10,000) run November 2, 2026 to February 16, 2027 (11:59 p.m. ET).',
          action: 'Check AwardSpring eligibility and deadlines on torontomu.ca/admissions/undergraduate/fees-funding/scholarships-awards/',
        },
      ]),
    ],
  },

  // ── 20. Australia & NZ — Bond University (Gold Coast — Peer Destination) ──
  {
    id: 'bond-university-direct-online-application-and-excellence',
    collegeSlug: 'bond-university',
    university: 'Bond University',
    name: 'Undergraduate & Postgraduate Degrees (Direct Online Portal — Jan, May & Sep)',
    region: 'australia-nz',
    officialUrl: bondHow,
    scope:
      'Free direct online application with rolling intakes (January, May, September) and 50% International Undergraduate Excellence Scholarship assessment.',
    intake: 'Jan, May & Sep Semesters (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(bondHow, [
        {
          id: 'bond-free-direct-online-portal',
          kind: 'prepare',
          title: 'Apply directly through Bond University’s free online portal',
          detail:
            'Select your Bond University program, prepare supporting documents such as academic transcripts, and submit directly at any time through Bond’s free online application portal (no application cost or commitment).',
          action: 'Start your direct online application on bond.edu.au/entry-to-bond/how-to-apply',
        },
      ]),
      ...from(bondSchol, [
        {
          id: 'bond-intl-ug-excellence-50-percent',
          kind: 'confirm',
          title: 'International high-achievers (ATAR 95.00 / IB 38+): 50% tuition remission assessed with application',
          detail:
            'International students living outside Australia (not completing Australian Year 12 in Australia) with high school results equivalent to ATAR 95.00 or IB Diploma 38+ are assessed for the 50% tuition-remission International Undergraduate Excellence Scholarship (single or approved combined undergraduate degrees excluding the Bond Medical Program, commencing January, May, or September) when their program application is reviewed.',
          action: 'Verify full scholarship criteria on bond.edu.au/scholarship/international-undergraduate-excellence-scholarship',
        },
      ]),
    ],
  },

  // ── 21. Middle East — Weizmann Institute of Science (Israel — Peer Dest.) ─
  {
    id: 'weizmann-institute-wsos-msc-admissions-and-fellowships',
    collegeSlug: 'weizmann-institute-of-science',
    university: 'Weizmann Institute of Science',
    name: 'Weizmann School of Science (WISsE) MSc Programs',
    region: 'middle-east',
    officialUrl: weizmannHow,
    scope:
      'Zero-fee MSc application opening 29 Nov 2026 with 2027 discipline deadlines (28 Feb–18 Apr 2027), 85/90 GPA rules, optional GRE/TOEFL codes (3398/C087), and 24-month NIS 7,000/month fellowship.',
    intake: '2027 Entry (Opened 29 Nov 2026)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(weizmannHow, [
        {
          id: 'weizmann-msc-gpa-and-2027-deadlines',
          kind: 'confirm',
          title: 'Meet BSc + 85/90 GPA threshold and submit PDFs online (zero fee) by 2027 track deadlines',
          detail:
            'Applicants hold or are completing an accredited BSc with a GPA of 85 (or 90 for Mathematics and Computer Science; lower-GPA explanatory notes apply by track). Registration carries no application fee, documents must be uploaded in PDF format only, and 2027 deadlines are February 28, 2027 (Life Sciences), March 31, 2027 (Physics, Chemistry, Mathematics & Computer Science), and April 18, 2027 (Science Teaching research track); applicants must ensure referees submit letters directly via the system links.',
          action: 'Review MSc track deadlines and online portal steps on weizmann.ac.il/wsos/admissions/how-apply',
        },
        {
          id: 'weizmann-msc-gre-toefl-codes',
          kind: 'confirm',
          title: 'Check whether your Board of Studies requests GRE (3398) or TOEFL (C087) / IELTS',
          detail:
            'External tests (GRE, TOEFL, or IELTS) are generally not required for international MSc candidates unless the relevant Board of Studies specifically requests them; if requested, send GRE scores to code 3398 and TOEFL scores (for non-native English speakers) to code C087.',
          action: 'Confirm Board of Studies testing rules on weizmann.ac.il/wsos/admissions/how-apply',
        },
      ]),
      ...from(weizmannMsc, [
        {
          id: 'weizmann-msc-24-month-fellowship',
          kind: 'prepare',
          title: 'Full-time MSc students receive a 24-month monthly fellowship (NIS 7,000/month)',
          detail:
            'Full-time MSc students at the Weizmann School of Science are entitled to a regular monthly fellowship of NIS 7,000 for 24 months (incentive fellowship up to NIS 8,400/month, 120% of regular, when supplemented with eligible competitive external fellowships) and devote full time to studies and scientific research.',
          action: 'Read full MSc fellowship terms on weizmann.ac.il/wsos/fellowship-aid/msc-students',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — Samara University (Peer Destination) ───────────────
  {
    id: 'samara-university-international-admission-and-english-programs',
    collegeSlug: 'samara-university',
    university: 'Samara University',
    name: 'Bachelor’s, Specialist & Master’s Programmes (International Admission)',
    region: 'russia',
    officialUrl: ssauProc,
    scope:
      '2026 international submission channels (Gosuslugi/ruID, personal account, post, or in person), apostille/consular legalization, notarized Russian translations, credential recognition, and English-taught degrees.',
    intake: 'Annual Academic Cycles (2026–2027)',
    reviewed: reviewedWave27a,
    rules: [
      ...from(ssauProc, [
        {
          id: 'ssau-2026-submission-channels-and-documents',
          kind: 'prepare',
          title: 'Submit legalized educational credentials, Russian translations, recognition, and consent forms',
          detail:
            'In 2026, international applicants submit documents via Gosuslugi (verified account in Russia or ruID app outside Russia; foreign nationals who also hold Russian citizenship apply under Russian-citizen rules), the applicant personal account, by post (34 Moskovskoye Shosse, bldg. 3, off. 118), or in person (29 G Vrubelya St., Samara). Prepare apostilled or consularly legalized originals with transcripts, notarized Russian translations of educational and passport documents, foreign-credential recognition via Rosobrnadzor or Samara University (express pre-check via admission@ssau.ru), and adult (18+) or minor (under 18, including legal representative) personal-data consent forms.',
          action: 'Verify 2026 document checklists and ruID steps on ssau.ru/english/education/admission_policy/procedure',
        },
      ]),
      ...from(ssauEng, [
        {
          id: 'ssau-english-taught-degree-tracks',
          kind: 'confirm',
          title: 'Confirm English-taught Bachelor’s and Master’s tracks (Aerospace, Photonics, Management)',
          detail:
            'Samara University publishes English-taught degree options spanning the Bachelor’s programme in Design and Maintenance of Aircraft Engines (24.03.05) and four Master’s programmes: Photonics and Quantum Materials (with the Skolkovo Institute of Science and Technology, 03.04.01), Aerospace Engineering and Technology (24.04.01), Aerospace Engines Design & Technology (24.04.05), and Management (38.04.02).',
          action: 'Check active English-taught degrees on ssau.ru/english/education/english_program',
        },
      ]),
    ],
  },
];
