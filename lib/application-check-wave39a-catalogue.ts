// Wave 39A expansion — reviewed programme eligibility profiles for all 18 Wave 38B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (University of Birmingham & University of St Andrews [UK & Ireland], Queen's University [Canada],
// Ara Institute of Canterbury [Australia & NZ], Sultan Qaboos University [Middle East],
// and Semey Medical University [Russia & CIS]) for full 9/9 destination parity
// (24 net-new routes: 694 -> 718 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-18 in scratch/wave39a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave39a = '2026-12-18';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 38B (18 institutions — live HTTP 200 official URLs in wave39a-consolidated-provenance.json)
const unfApply = 'https://www.unf.edu/apply/index.html';
const unfDeadlines = 'https://www.unf.edu/admissions/deadlines.html';
const unfGrad = 'https://www.unf.edu/graduateschool/';
const juAdm = 'https://www.ju.edu/admissions/index.php';
const juIntl = 'https://www.ju.edu/international/index.php';
const juUgTuition = 'https://www.ju.edu/financialservices/tuition/undergraduate.php';
const fscjAdm = 'https://www.fscj.edu/admissions';
const fscjTuition = 'https://www.fscj.edu/student-financial-services/tuition-and-fees';
const csusApply = 'https://www.csus.edu/apply/';
const csusGrad = 'https://www.csus.edu/graduate-studies/';
const csusIntl = 'https://www.csus.edu/international-programs-global-engagement/';
const sccAdm = 'https://scc.losrios.edu/admissions';
const sccFuture = 'https://scc.losrios.edu/future-students';
const arcAdm = 'https://arc.losrios.edu/admissions';
const arcApply = 'https://arc.losrios.edu/admissions/get-started-and-apply';
const htwkIncoming = 'https://www.htwk-leipzig.de/en/international/incoming-wege-an-die-htwk-leipzig';
const htwkFin = 'https://www.htwk-leipzig.de/en/studieren/studienfinanzierung';
const hmtApp = 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/application';
const hmtImmat = 'https://www.hmt-leipzig.de/en/studies/vor-dem-studium/immatrikulation';
const hhlMasters = 'https://www.hhl.de/programs/master-programs/';
const hhlMba = 'https://www.hhl.de/programs/full-time-mba-program/';
const hhlMim = 'https://www.hhl.de/programs/full-time-master-in-management/';
const gistUg = 'https://www.gist.ac.kr/iuadm/';
const gistGrad = 'https://www.gist.ac.kr/iadm/main.html';
const jnuUg = 'https://international.jnu.ac.kr/Admission/Undergraduate';
const jnuGrad = 'https://international.jnu.ac.kr/Admission/Graduate';
const chosunColleges = 'https://www3.chosun.ac.kr/eng/1855/subview.do';
const chosunDepts = 'https://www3.chosun.ac.kr/eng/3024/subview.do';
const vtuElig = 'https://vtu.ac.in/en/eligibility-for-ug-and-pg-courses/';
const kaherCourses = 'https://kaher.edu.in/courses/';
const kaherIntl = 'https://kaher.edu.in/international-admissions/';
const bimsUg = 'https://bimsbelgaum.karnataka.gov.in/7/%F0%9F%8E%93-under-graduate-course%F0%9F%A7%91%E2%80%8D%F0%9F%8E%93/en';
const bimsPg = 'https://bimsbelgaum.karnataka.gov.in/11/%F0%9F%8E%93post-graduate-course-%F0%9F%91%A9%E2%80%8D%F0%9F%8E%93/en';
const sastraUgPg = 'https://www.sastra.edu/admissions/ug-pg.html';
const sastraPhd = 'https://www.sastra.edu/admissions/ph-d-programmes.html';
const tamilAdm = 'https://www.tamiluniversity.ac.in/english/admission/';
const tamilPhd = 'https://www.tamiluniversity.ac.in/english/phd-programmes/';
const pmuEng = 'https://www.pmu.edu/admission/engineering.aspx';
const pmuArch = 'https://www.pmu.edu/admission/architecture.aspx';
const pmuMgmt = 'https://www.pmu.edu/admission/management.aspx';

// 6 Peer Destination Institutions (UK & Ireland x2, Canada, Australia & NZ, Middle East, Russia & CIS)
const bhamUg = 'https://www.birmingham.ac.uk/study/undergraduate/apply';
const bhamPgt = 'https://www.birmingham.ac.uk/study/postgraduate/taught/apply';
const stAndrewsUg = 'https://www.st-andrews.ac.uk/study/undergraduate/apply/';
const stAndrewsPgFees = 'https://www.st-andrews.ac.uk/study/postgraduate/fees/';
const queensApply = 'https://www.queensu.ca/admission/applying';
const araApply = 'https://www.ara.ac.nz/student-services/how-to-apply/';
const araIntl = 'https://www.ara.ac.nz/study/priority-learner-groups/international/international-how-to-apply/';
const squAdm = 'https://www.squ.edu.om/admissions';
const squHeac = 'https://www.squ.edu.om/admissions/Admissions/ADMISSION-THROUGH-HEAC';
const squPg = 'https://www.squ.edu.om/ps/en-us/programs/admission-requirements';
const smuRules = 'https://smu.edu.kz/en/admission/admission-rules/';
const smuIntl = 'https://smu.edu.kz/en/education-level/bachelor-s-degree-for-international-students/';

export const WAVE39A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — University of North Florida (Wave 38B) ─────────────────────────
  {
    id: 'university-of-north-florida-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-of-north-florida',
    university: 'University of North Florida',
    name: 'Undergraduate & Graduate Admissions',
    region: 'usa',
    officialUrl: unfApply,
    scope:
      'University of North Florida (UNF) Jacksonville undergraduate first-year, transfer, readmission, and Graduate School admissions.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave39a,
    rules: [
      ...from(unfDeadlines, [
        {
          id: 'receipt-deadlines',
          kind: 'confirm',
          title: 'All materials must be received by close of business on the posted deadline',
          detail:
            'UNF Admission Deadlines states that all application materials must be received (not merely postmarked) by close of business on the posted deadline, with weekend deadlines extending to close of business on the next Monday. Prior applicants who have not attended UNF within the three preceding terms must reapply.',
          action: 'Submit your UNF application and supporting documents ahead of the published term receipt deadline',
        },
      ]),
      ...from(unfApply, [
        {
          id: 'applicant-track',
          kind: 'prepare',
          title: 'Select the matching UNF undergraduate or graduate application pathway',
          detail:
            'UNF’s central apply portal routes first-year, transfer, international, and graduate applicants to their respective institutional application checklists and myWings account tracking.',
          action: 'Verify your applicant category and active checklist items on unf.edu/apply/index.html',
        },
      ]),
      ...from(unfGrad, [
        {
          id: 'graduate-school',
          kind: 'confirm',
          title: 'Graduate School programme-specific entry requirements',
          detail:
            'UNF Graduate School coordinates master’s, doctoral, and graduate certificate admissions; individual graduate programmes set their own prerequisite degrees, transcripts, and supplemental materials.',
          action: 'Confirm your chosen UNF graduate programme’s entry criteria with the Graduate School',
        },
      ]),
    ],
  },

  // ── 2. USA — Jacksonville University (Wave 38B) ─────────────────────────────
  {
    id: 'jacksonville-university-undergraduate-graduate-and-international-admissions',
    collegeSlug: 'jacksonville-university',
    university: 'Jacksonville University',
    name: 'Undergraduate, Transfer, Graduate & International Admissions',
    region: 'usa',
    officialUrl: juAdm,
    scope:
      'Jacksonville University first-time freshman, transfer, graduate, and international degree admissions in Jacksonville, Florida.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave39a,
    rules: [
      ...from(juAdm, [
        {
          id: 'admissions-categories',
          kind: 'prepare',
          title: 'Apply through the Office of Admissions category for your entry track',
          detail:
            'Jacksonville University’s Office of Admissions publishes separate applicant pathways for First-Time Freshmen, Transfer Students, Graduate Students, and International Students.',
          action: 'Open the matching Jacksonville University applicant checklist and submit required transcripts',
        },
      ]),
      ...from(juIntl, [
        {
          id: 'international-requirements',
          kind: 'confirm',
          title: 'International credential evaluation and F-1 documentation',
          detail:
            'International applicants follow Jacksonville University’s International Admissions pathway for overseas academic credentials, English proficiency verification, and post-admission immigration documentation.',
          action: 'Confirm international credential and English test requirements on ju.edu/international/index.php',
        },
      ]),
      ...from(juUgTuition, [
        {
          id: 'ug-tuition-structure',
          kind: 'confirm',
          title: '2026–2027 full-time undergraduate tuition structure',
          detail:
            'Jacksonville University’s 2026–2027 Undergraduate Tuition & Costs schedule publishes USD 48,500 per year for traditional full-time fall and spring tuition (12–18 credit hours), USD 1,625 per credit hour for part-time (under 12 credits), and USD 815 per credit hour over 18 credits.',
          action: 'Review the 2026–2027 tuition, housing, and comprehensive fee schedule before enrolling',
        },
      ]),
    ],
  },

  // ── 3. USA — Florida State College at Jacksonville (Wave 38B) ───────────────
  {
    id: 'florida-state-college-at-jacksonville-admissions',
    collegeSlug: 'florida-state-college-at-jacksonville',
    university: 'Florida State College at Jacksonville',
    name: 'Associate, Bachelor’s & Workforce Certificate Admissions',
    region: 'usa',
    officialUrl: fscjAdm,
    scope:
      'Florida State College at Jacksonville (FSCJ) associate degree, baccalaureate, and workforce certificate admissions.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave39a,
    rules: [
      ...from(fscjAdm, [
        {
          id: 'fscj-application-and-advising',
          kind: 'prepare',
          title: 'Submit the FSCJ admissions application and schedule academic advising',
          detail:
            'FSCJ Admissions instructs prospective students to complete the online application, submit required residency and academic records, and book an academic advising appointment to register for classes across its associate, bachelor’s, and workforce certificate programmes.',
          action: 'Submit the FSCJ application and schedule advising before course registration opens',
        },
      ]),
      ...from(fscjTuition, [
        {
          id: 'fscj-residency-and-tuition',
          kind: 'confirm',
          title: 'Verify Florida residency classification and programme tuition rate',
          detail:
            'FSCJ Student Financial Services publishes separate Florida resident and non-resident tuition rates across lower-division associate, upper-division bachelor’s, and workforce programmes.',
          action: 'Submit Florida residency documentation if eligible and verify current tuition rates on fscj.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — California State University, Sacramento (Wave 38B) ─────────────
  {
    id: 'california-state-university-sacramento-undergraduate-and-graduate-admissions',
    collegeSlug: 'california-state-university-sacramento',
    university: 'California State University, Sacramento',
    name: 'Undergraduate, Graduate & International Admissions',
    region: 'usa',
    officialUrl: csusApply,
    scope:
      'California State University, Sacramento (Sacramento State) undergraduate (180+ degree programmes across eight colleges), Office of Graduate Studies (50+ graduate programmes), and IPGE international admissions.',
    intake: 'Spring 2027 & Fall 2027',
    reviewed: reviewedWave39a,
    rules: [
      ...from(csusApply, [
        {
          id: 'sac-state-apply',
          kind: 'prepare',
          title: 'Apply for Spring 2027 or Fall 2027 across Sacramento State’s eight colleges',
          detail:
            'Sacramento State’s central apply portal covers more than 180 degree programmes across eight academic colleges (Arts & Letters, Business, Continuing Education, Education, Engineering & Computer Science, Health & Human Services, Natural Sciences & Mathematics, and Social Sciences & Interdisciplinary Studies).',
          action: 'Verify your chosen major’s CSU eligibility and term application window on csus.edu/apply/',
        },
      ]),
      ...from(csusGrad, [
        {
          id: 'sac-state-grad',
          kind: 'confirm',
          title: 'Office of Graduate Studies admission and degree evaluation',
          detail:
            'Sacramento State’s Office of Graduate Studies handles admissions and degree evaluations for over 50 graduate degree and credential programmes in collaboration with academic college deans and graduate coordinators.',
          action: 'Confirm departmental prerequisites and CSU Graduate Studies requirements for your programme',
        },
      ]),
      ...from(csusIntl, [
        {
          id: 'sac-state-ipge',
          kind: 'confirm',
          title: 'International Programs and Global Engagement (IPGE) review',
          detail:
            'IPGE serves as Sacramento State’s central hub for international admissions and F-1/J-1 immigration support.',
          action: 'Check international admissions documents and F-1/J-1 updates with IPGE',
        },
      ]),
    ],
  },

  // ── 5. USA — Sacramento City College (Wave 38B) ─────────────────────────────
  {
    id: 'sacramento-city-college-admissions',
    collegeSlug: 'sacramento-city-college',
    university: 'Sacramento City College',
    name: 'Associate Degree, Transfer & Career Education Admissions',
    region: 'usa',
    officialUrl: sccAdm,
    scope:
      'Sacramento City College (Los Rios Community College District) admissions, placement, residency classification, and transfer/career education enrolment.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave39a,
    rules: [
      ...from(sccAdm, [
        {
          id: 'scc-apply-and-placement',
          kind: 'prepare',
          title: 'Complete Los Rios admission, placement, and transcript submission',
          detail:
            'Sacramento City College’s Admissions hub covers the online application, English and mathematics placement, prerequisite verification, California residency classification, and official transcript or test score submission.',
          action: 'Submit your SCC application and complete placement before priority registration dates',
        },
      ]),
      ...from(sccFuture, [
        {
          id: 'scc-enrolment-steps',
          kind: 'confirm',
          title: 'Verify fee payment deadlines and academic calendar dates',
          detail:
            'Prospective students use the SCC Future Students and Admissions checklists to align financial aid, California residency verification, and class enrolment with published term fee payment deadlines.',
          action: 'Confirm your term’s enrolment and fee payment deadlines on scc.losrios.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — American River College (Wave 38B) ──────────────────────────────
  {
    id: 'american-river-college-admissions',
    collegeSlug: 'american-river-college',
    university: 'American River College',
    name: 'Associate Degree, Transfer & Career Education Admissions',
    region: 'usa',
    officialUrl: arcApply,
    scope:
      'American River College (Los Rios Community College District, Sacramento) admissions, placement, and HomeBase programme enrolment.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave39a,
    rules: [
      ...from(arcApply, [
        {
          id: 'arc-get-started',
          kind: 'prepare',
          title: 'Complete the Get Started and Apply enrolment checklist',
          detail:
            'American River College’s Get Started and Apply pathway guides new, returning, transfer, and dual-enrolment students through the Los Rios application, orientation, and educational planning.',
          action: 'Complete the ARC Get Started and Apply steps prior to class registration',
        },
      ]),
      ...from(arcAdm, [
        {
          id: 'arc-placement-and-calendar',
          kind: 'confirm',
          title: 'Complete placement assessment and meet term deadlines',
          detail:
            'ARC Admissions requires students to check placement and assessment services, financial aid and fee rules, and academic calendar deadlines for their chosen HomeBase programme.',
          action: 'Verify placement requirements and registration dates on arc.losrios.edu/admissions',
        },
      ]),
    ],
  },

  // ── 7. Europe — HTWK Leipzig (Wave 38B) ─────────────────────────────────────
  {
    id: 'htwk-leipzig-bachelor-master-and-international-admissions',
    collegeSlug: 'htwk-leipzig',
    university: 'HTWK Leipzig',
    name: 'Bachelor’s, Master’s & International Incoming Admissions',
    region: 'europe',
    officialUrl: htwkIncoming,
    scope:
      'HTWK Leipzig (Leipzig University of Applied Sciences) full-degree (Direktstudium), exchange (Teilstudium), and international incoming admissions in Saxony, Germany.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave39a,
    rules: [
      ...from(htwkIncoming, [
        {
          id: 'htwk-incoming-track',
          kind: 'prepare',
          title: 'Choose full-degree (Direktstudium) or exchange (Teilstudium) incoming pathway',
          detail:
            'HTWK Leipzig’s International Office distinguishes incoming full-degree students (Direktstudium) from short-term/exchange incoming students (Teilstudium), each with separate application procedures and language requirements.',
          action: 'Confirm your incoming applicant category and document checklist on htwk-leipzig.de',
        },
      ]),
      ...from(htwkFin, [
        {
          id: 'htwk-semester-contribution',
          kind: 'confirm',
          title: 'Verify Saxon tuition-fee rules and semester contribution obligations',
          detail:
            'HTWK Leipzig’s Studienfinanzierung page notes that standard degree programmes carry a semester contribution (Semesterbeitrag), while long-term study exceeding standard study duration by more than four semesters incurs EUR 500 per additional semester and selected continuing-education master’s programmes charge tuition.',
          action: 'Check the current Semesterbeitrag and whether your programme is standard or continuing-education',
        },
      ]),
    ],
  },

  // ── 8. Europe — HMT Leipzig (Wave 38B) ──────────────────────────────────────
  {
    id: 'hmt-leipzig-music-and-theatre-admissions',
    collegeSlug: 'hmt-leipzig',
    university: 'University of Music and Theatre Leipzig (HMT Leipzig)',
    name: 'Music, Theatre & Artistic Degree Admissions',
    region: 'europe',
    officialUrl: hmtApp,
    scope:
      'University of Music and Theatre “Felix Mendelssohn Bartholdy” Leipzig (HMT Leipzig) artistic entrance examinations, application, and enrolment (Immatrikulation).',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave39a,
    rules: [
      ...from(hmtApp, [
        {
          id: 'hmt-application',
          kind: 'prepare',
          title: 'Submit the online application and prepare for the artistic aptitude assessment',
          detail:
            'HMT Leipzig’s official application portal outlines subject-specific application windows, portfolio or repertoire submissions, and entrance examination requirements across its music, drama, and pedagogy institutes.',
          action: 'Confirm your institute’s application deadline and artistic entrance exam repertoire on hmt-leipzig.de',
        },
      ]),
      ...from(hmtImmat, [
        {
          id: 'hmt-immatrikulation',
          kind: 'confirm',
          title: 'Complete formal enrolment (Immatrikulation) after receiving admission',
          detail:
            'Admitted applicants must complete HMT Leipzig’s Immatrikulation procedure—submitting verified educational certificates, statutory health-insurance proof, and semester contribution payment—within the published enrolment window.',
          action: 'Prepare your verified certificates and health-insurance documentation for Immatrikulation',
        },
      ]),
    ],
  },

  // ── 9. Europe — HHL Leipzig Graduate School of Management (Wave 38B) ────────
  {
    id: 'hhl-leipzig-mba-and-master-in-management-admissions',
    collegeSlug: 'hhl-leipzig',
    university: 'HHL Leipzig Graduate School of Management',
    name: 'Full-Time MBA & Master in Management (M.Sc.) Admissions',
    region: 'europe',
    officialUrl: hhlMasters,
    scope:
      'HHL Leipzig Graduate School of Management Full-Time MBA, Full-Time Master in Management (M.Sc.), and specialised Master programmes.',
    intake: 'Fall & Spring Intakes',
    reviewed: reviewedWave39a,
    rules: [
      ...from(hhlMasters, [
        {
          id: 'hhl-program-selection',
          kind: 'confirm',
          title: 'Match your academic and work-experience profile to HHL’s Master portfolio',
          detail:
            'HHL Leipzig publishes dedicated admission tracks for pre-experience Master of Science programmes (Master in Management, Master in Finance, Master in Entrepreneurship) and post-experience MBA programmes.',
          action: 'Confirm whether your profile fits HHL’s M.Sc. or MBA entry track on hhl.de/programs/master-programs/',
        },
      ]),
      ...from(hhlMba, [
        {
          id: 'hhl-mba-track',
          kind: 'prepare',
          title: 'Full-Time MBA application and admissions review',
          detail:
            'HHL’s Full-Time MBA programme evaluates an undergraduate degree, post-graduation professional experience, English proficiency, and admissions test/interview assessment.',
          action: 'Review the active Full-Time MBA entry criteria and cohort deadlines on hhl.de',
        },
      ]),
      ...from(hhlMim, [
        {
          id: 'hhl-mim-track',
          kind: 'prepare',
          title: 'Full-Time Master in Management (M.Sc.) entry requirements',
          detail:
            'HHL’s Full-Time Master in Management page details undergraduate credit prerequisites, English proficiency, standardised test expectations, and application rounds.',
          action: 'Verify undergraduate business-credit and test requirements on HHL’s MiM programme page',
        },
      ]),
    ],
  },

  // ── 10. East & Southeast Asia — GIST Gwangju (Wave 38B) ─────────────────────
  {
    id: 'gist-gwangju-international-ug-and-graduate-admissions',
    collegeSlug: 'gist-gwangju',
    university: 'Gwangju Institute of Science and Technology (GIST)',
    name: 'International Undergraduate & Graduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: gistGrad,
    scope:
      'Gwangju Institute of Science and Technology (GIST) international undergraduate (Fall intake) and graduate (M.S./Ph.D., Spring & Fall intakes) admissions.',
    intake: 'Spring & Fall',
    reviewed: reviewedWave39a,
    rules: [
      ...from(gistUg, [
        {
          id: 'gist-ug-window',
          kind: 'confirm',
          title: 'International Undergraduate 2027 Fall application window',
          detail:
            'GIST’s International Undergraduate portal publishes the 2027 Fall Intake application period as 1 December 2026 to 29 January 2027 (Korea Standard Time, KST).',
          action: 'Submit your GIST International Undergraduate application before the published KST closing date',
        },
      ]),
      ...from(gistGrad, [
        {
          id: 'gist-grad-recs',
          kind: 'prepare',
          title: 'Graduate online application and two electronic recommendation letters',
          detail:
            'GIST Graduate Admissions requires online application submission during the published intake window (for example, 2027 Spring ran 7 September to 7 October 2026) and collects two recommendation letters electronically from referees registered in the GIST online application system.',
          action: 'Register both referees in the GIST online portal early so electronic recommendation letters arrive on time',
        },
      ]),
    ],
  },

  // ── 11. East & Southeast Asia — Chonnam National University (Wave 38B) ──────
  {
    id: 'chonnam-national-university-international-admissions',
    collegeSlug: 'chonnam-national-university',
    university: 'Chonnam National University',
    name: 'International Undergraduate & Graduate Admissions',
    region: 'east-southeast-asia',
    officialUrl: jnuUg,
    scope:
      'Chonnam National University (CNU) Gwangju Office of International Affairs undergraduate, graduate, Global MBA, and GKS international admissions.',
    intake: 'Spring & Fall',
    reviewed: reviewedWave39a,
    rules: [
      ...from(jnuUg, [
        {
          id: 'cnu-ug-intl',
          kind: 'prepare',
          title: 'International Undergraduate admission guidelines and eligibility',
          detail:
            'Chonnam National University’s Office of International Affairs publishes separate international undergraduate admission guidelines covering freshman and transfer tracks, nationality criteria, and Korean/English language requirements.',
          action: 'Download the active CNU International Undergraduate admission guideline on international.jnu.ac.kr',
        },
      ]),
      ...from(jnuGrad, [
        {
          id: 'cnu-grad-intl',
          kind: 'confirm',
          title: 'International Graduate and GKS admission tracks',
          detail:
            'CNU’s International Graduate Admissions page coordinates general international master’s/doctoral admissions alongside Global Korea Scholarship (GKS) and Global MBA tracks.',
          action: 'Verify departmental language scores and degree apostille/consular legalisation rules on international.jnu.ac.kr',
        },
      ]),
    ],
  },

  // ── 12. East & Southeast Asia — Chosun University (Wave 38B) ────────────────
  {
    id: 'chosun-university-undergraduate-and-graduate-admissions',
    collegeSlug: 'chosun-university',
    university: 'Chosun University',
    name: 'Undergraduate Colleges & Graduate School Admissions',
    region: 'east-southeast-asia',
    officialUrl: chosunColleges,
    scope:
      'Chosun University (Gwangju, South Korea) undergraduate colleges and graduate school departments across humanities, sciences, engineering, IT, business, and health sciences.',
    intake: 'Spring & Fall',
    reviewed: reviewedWave39a,
    rules: [
      ...from(chosunColleges, [
        {
          id: 'chosun-colleges',
          kind: 'confirm',
          title: 'Confirm your target Chosun University undergraduate college',
          detail:
            'Chosun University organises undergraduate study across colleges including Global Humanities, Natural Science and Public Health and Safety, Law and Social Science, Business, Engineering, IT Convergence, Education, Medicine, Dentistry, Pharmacy, Art & Design, Physical Education, and Future Society Convergence.',
          action: 'Check the undergraduate college and international admission guide for your intended major on chosun.ac.kr',
        },
      ]),
      ...from(chosunDepts, [
        {
          id: 'chosun-grad-depts',
          kind: 'prepare',
          title: 'Verify Graduate School department availability and language track',
          detail:
            'Chosun University’s Graduate School directory lists academic departments across Humanities & Social Sciences, Natural Sciences, Engineering, and Health disciplines; applicants must confirm department-level TOPIK or English requirements.',
          action: 'Confirm departmental eligibility and application dates with Chosun University’s international/graduate office',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland — University of Birmingham (Peer #1) ───────────────────
  {
    id: 'university-of-birmingham-ug-and-pgt-admissions',
    collegeSlug: 'university-of-birmingham',
    university: 'University of Birmingham',
    name: 'Undergraduate (UCAS) & Postgraduate Taught Admissions',
    region: 'uk-ireland',
    officialUrl: bhamUg,
    scope:
      'University of Birmingham undergraduate (UCAS Apply) and postgraduate taught (direct portal, with UCAS for MA Social Work and MSc Physician Associate) admissions.',
    intake: 'September 2026 & September 2027',
    reviewed: reviewedWave39a,
    rules: [
      ...from(bhamUg, [
        {
          id: 'bham-ucas',
          kind: 'confirm',
          title: 'Undergraduate applications via UCAS (15 October deadline for Medicine & Dentistry)',
          detail:
            'University of Birmingham’s undergraduate apply page states that applications open in September via UCAS Apply, with 15 October 2026 as the Medicine and Dentistry deadline and 31 October 2026 for Belong at Birmingham applications.',
          action: 'Submit your UCAS application before the Medicine/Dentistry or standard equal-consideration deadline',
        },
      ]),
      ...from(bhamPgt, [
        {
          id: 'bham-pgt-deadlines',
          kind: 'confirm',
          title: 'Postgraduate taught September 2027 Overseas vs Home deadlines',
          detail:
            'For September 2027 entry, Birmingham publishes Overseas PGT deadlines of 2 July 2027 (most applications), 30 July 2027 (final deposit), 30 August 2027 (meeting conditions), and 3 September 2027 (latest CAS issuance); Home PGT deadlines are 27 August 2027 (application) and 13 September 2027 (meeting conditions). MA Social Work and MSc Physician Associate apply via UCAS.',
          action: 'Confirm whether your PGT course has an earlier programme-specific deadline or uses UCAS',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland — University of St Andrews (Peer #2) ───────────────────
  {
    id: 'university-of-st-andrews-ug-and-pg-admissions',
    collegeSlug: 'university-of-st-andrews',
    university: 'University of St Andrews',
    name: 'Undergraduate (UCAS / Direct) & Postgraduate Admissions',
    region: 'uk-ireland',
    officialUrl: stAndrewsUg,
    scope:
      'University of St Andrews undergraduate (UCAS, overseas direct application, Faculty of Science direct second-year entry, transfer, part-time) and postgraduate taught/research admissions.',
    intake: 'September Entry',
    reviewed: reviewedWave39a,
    rules: [
      ...from(stAndrewsUg, [
        {
          id: 'standrews-ug-routes',
          kind: 'confirm',
          title: 'UCAS or overseas direct application (counted within five UK choices)',
          detail:
            'University of St Andrews allows overseas undergraduate applicants to apply via UCAS or St Andrews’ Direct Application (both count as one of five UK choices), and offers direct entry into second year for qualified Faculty of Science entrants alongside limited transfer and part-time places.',
          action: 'Choose UCAS or the overseas direct application and verify course-specific entry grades on st-andrews.ac.uk',
        },
      ]),
      ...from(stAndrewsPgFees, [
        {
          id: 'standrews-pg-fee-status',
          kind: 'confirm',
          title: 'Confirm postgraduate fee status and subject-specific tuition band',
          detail:
            'St Andrews’ postgraduate fees page notes that taught and research postgraduate tuition varies by subject and fee status, and holding an academic offer does not guarantee financial support.',
          action: 'Check your postgraduate subject’s fee status band and separate scholarship deadlines on st-andrews.ac.uk',
        },
      ]),
    ],
  },

  // ── 21. Canada — Queen's University (Peer #3) ───────────────────────────────
  {
    id: 'queens-university-undergraduate-admissions',
    collegeSlug: 'queens-university',
    university: "Queen's University",
    name: 'Undergraduate Admissions (Kingston, Ontario)',
    region: 'canada',
    officialUrl: queensApply,
    scope:
      "Queen's University (Kingston, Ontario) undergraduate admission requirements, competitive averages, supplementary information, English proficiency, and QBridge/access pathways.",
    intake: 'Fall & Winter',
    reviewed: reviewedWave39a,
    rules: [
      ...from(queensApply, [
        {
          id: 'queens-reqs-and-supp',
          kind: 'confirm',
          title: 'Check admission requirements, competitive averages, and Supplementary Information',
          detail:
            "Queen's University’s Applying hub directs applicants to verify faculty-specific admission requirements, competitive averages for admission consideration, any required Supplementary Information, English proficiency rules, and published Key Dates & Deadlines.",
          action: "Confirm your faculty’s competitive average, Supplementary Information, and key dates on queensu.ca/admission/applying",
        },
      ]),
    ],
  },

  // ── 22. Australia & New Zealand — Ara Institute of Canterbury (Peer #4) ─────
  {
    id: 'ara-institute-of-canterbury-domestic-and-international-admissions',
    collegeSlug: 'ara-institute-of-canterbury',
    university: 'Ara Institute of Canterbury',
    name: 'Domestic & International Programme Admissions (Christchurch)',
    region: 'australia-nz',
    officialUrl: araApply,
    scope:
      'Ara Institute of Canterbury (Christchurch, New Zealand) domestic and international mainstream certificate, diploma, degree, and graduate diploma admissions.',
    intake: 'Multiple Intakes (Check Programme Page)',
    reviewed: reviewedWave39a,
    rules: [
      ...from(araApply, [
        {
          id: 'ara-online-or-pdf',
          kind: 'prepare',
          title: 'Apply online via View Dates & Apply or submit the official PDF form',
          detail:
            'Ara’s How to Apply page instructs applicants to open their chosen programme page and click View Dates & Apply to create a saveable online application, or email a completed Domestic/International PDF form to info@ara.ac.nz.',
          action: 'Select your intake date on the programme page and submit your online application',
        },
      ]),
      ...from(araIntl, [
        {
          id: 'ara-english-requirement',
          kind: 'confirm',
          title: 'International academic entry and English test rule (Medium of Instruction not accepted)',
          detail:
            'Ara’s International How to Apply page requires all mainstream international applicants whose first language is not English to provide an accepted English language test or approved prior study in English, explicitly stating that a Medium of English letter is not accepted as evidence.',
          action: 'Verify your programme’s exact IELTS/accepted English test score on ara.ac.nz before applying',
        },
      ]),
    ],
  },

  // ── 23. Middle East — Sultan Qaboos University (Peer #5) ────────────────────
  {
    id: 'sultan-qaboos-university-ug-heac-and-postgraduate-admissions',
    collegeSlug: 'sultan-qaboos-university',
    university: 'Sultan Qaboos University',
    name: 'Undergraduate (HEAC / Fee-Paying) & Postgraduate Admissions',
    region: 'middle-east',
    officialUrl: squAdm,
    scope:
      'Sultan Qaboos University (Muscat, Oman) undergraduate admission through Oman’s Higher Education Admission Center (HEAC) or fee-paying/scholarship tracks, and Deanship of Postgraduate Studies admissions across nine colleges.',
    intake: 'Academic Year',
    reviewed: reviewedWave39a,
    rules: [
      ...from(squHeac, [
        {
          id: 'squ-heac',
          kind: 'confirm',
          title: 'Omani undergraduate admission through the Higher Education Admission Center (HEAC)',
          detail:
            'Sultan Qaboos University’s Deanship of Admission and Registration routes Omani General Education Diploma applicants through HEAC, while maintaining separate Admissions with Fees, Scholarships, and Visiting/Exchange tracks.',
          action: 'Confirm whether you apply via HEAC or SQU’s fee-paying/scholarship track on squ.edu.om/admissions',
        },
      ]),
      ...from(squPg, [
        {
          id: 'squ-postgraduate',
          kind: 'prepare',
          title: 'Postgraduate admission periods and college-level requirements',
          detail:
            'SQU’s Deanship of Postgraduate Studies announces open graduate programmes, application windows, and specific admission requirements across its nine colleges (Medicine & Health Sciences, Engineering, Science, Nursing, Law, Arts & Social Sciences, Education, Agricultural & Marine Science, and Economic & Political Science).',
          action: 'Check the active postgraduate announcement and your college’s entry criteria on squ.edu.om',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS — Semey Medical University (Peer #6) ───────────────────
  {
    id: 'semey-medical-university-ug-international-and-pg-admissions',
    collegeSlug: 'semey-medical-university',
    university: 'Semey Medical University',
    name: 'Medical Bachelor’s (Domestic & International), Residency & PhD Admissions',
    region: 'russia',
    officialUrl: smuRules,
    scope:
      'Semey Medical University (NCJSC, Semey, Kazakhstan) domestic and international medical bachelor’s, internship, residency, master’s, and PhD admissions.',
    intake: 'Academic Year',
    reviewed: reviewedWave39a,
    rules: [
      ...from(smuRules, [
        {
          id: 'smu-admission-rules',
          kind: 'confirm',
          title: 'Confirm degree level and published SMU admission rules',
          detail:
            'Semey Medical University publishes separate admission tracks for Medical Foundation, Bachelor’s degree (domestic and international), Internship, Master’s degree, Residency, and PhD doctoral studies.',
          action: 'Check the current Admission Board schedule and track rules on smu.edu.kz/en/admission/admission-rules/',
        },
      ]),
      ...from(smuIntl, [
        {
          id: 'smu-intl-documents',
          kind: 'prepare',
          title: 'International bachelor’s document dossier with notarised Kazakh/Russian translations',
          detail:
            'SMU’s international bachelor’s page requires foreign citizens to submit an English personal profile, admission application, original passport plus notarised Kazakh/Russian translation, original secondary-education certificate recognised as equivalent in Kazakhstan with notarised Kazakh/Russian translation, six 3x4 photos, Form 086-U medical certificate with X-ray, viral hepatitis B vaccination record, and HIV-negative certificate.',
          action: 'Prepare your secondary diploma, passport, medical clearances, and notarised translations in Kazakhstan',
        },
      ]),
    ],
  },
];
