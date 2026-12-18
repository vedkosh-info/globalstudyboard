// Wave 34A expansion — reviewed programme eligibility profiles for all 16 Wave 33B institutions
// plus 7 previously uncovered peer institutions across the remaining 6 destinations and USA
// (Edinburgh Napier University [UK & Ireland], Wilfrid Laurier University [Canada], University of
// the Sunshine Coast [Australia & NZ], Karlsruhe Institute of Technology [Europe], Sorbonne
// University Abu Dhabi [Middle East], Kyrgyz-Turkish Manas University [Russia & CIS], and
// University of Iowa [USA]) for full 9/9 destination parity (23 net-new routes: 577 -> 600 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-16.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave34a = '2026-12-16';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 33B (16 institutions — live HTTP 200 official URLs in wave34a-consolidated-provenance.json)
const stephensUg = 'https://stephens.edu/admissions-aid/';
const stephensGrad = 'https://stephens.edu/graduate-admissions-aid/';
const ccisApply = 'https://www.ccis.edu/admissions/apply-for-college/';
const ccisTransfer = 'https://www.ccis.edu/admissions/transfer/';
const rosemanNursing = 'https://www.roseman.edu/academic-programs/college-of-nursing/';
const rosemanPharm = 'https://www.roseman.edu/academic-programs/college-of-pharmacy/';
const csnAdm = 'https://www.csn.edu/admissions';
const csnIntl = 'https://www.csn.edu/admissions/international-students';
const kyonggiIntl = 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539';
const dongnamTracks = 'https://www.dongnam.ac.kr/eng/1942/subview.do';
const dongnamRad = 'https://www.dongnam.ac.kr/eng/1959/subview.do';
const drysrhuCourses = 'https://drysrhu.ap.gov.in/CoursesOffered.html';
const drysrhuRegs = 'https://drysrhu.ap.gov.in/AcademicRegulations.html';
const sasiAdm = 'https://www.sasi.ac.in/admission-procedure/';
const sasiProgs = 'https://www.sasi.ac.in/programs-offered/';
const hnbguCampus = 'https://www.hnbgu.ac.in/index.php/srinagar-campus';
const hnbguChem = 'https://www.hnbgu.ac.in/index.php/school/science/chemistry/srinagar/about-department';
const vcsgCourses = 'https://vcsgsrinagar.org/page/medical-courses';
const kscjHistory = 'https://kscj.ac.in/index.php/kscj/history';
const kscjFaculty = 'https://kscj.ac.in/index.php/staff/faculty';
const kohimaAdm = 'https://kohimacollege.ac.in/admissions/';
const kohimaAcad = 'https://kohimacollege.ac.in/academics/';
const bkbietAdm = 'https://bkbiet.ac.in/admissionprocedureprograms/';
const bkbietFaq = 'https://bkbiet.ac.in/faqs-on-admissions-at-bkbiet/';
const shridharEng = 'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology';
const shridharSci = 'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science';
const niftAdm = 'https://www.nift.ac.in/admissions';
const niftUg = 'https://www.nift.ac.in/raebareli/ug-programmes';
const niftPg = 'https://www.nift.ac.in/raebareli/pg-programmes';
const fgcProgs = 'https://fgc.edu.in/academic-programmes-offerred/';
const fgcUg = 'https://fgc.edu.in/overall-structure-of-the-ug-programme/';

// 7 Peer Destination Institutions (UK & Ireland, Canada, Australia & NZ, Europe, Middle East, Russia & CIS, USA)
const napierUg = 'https://www.napier.ac.uk/study-with-us/undergraduate/how-to-apply';
const napierIntlFees = 'https://www.napier.ac.uk/study-with-us/international-students/international-students-fees-and-funding';
const laurierDates = 'https://www.wlu.ca/future-students/undergraduate/admissions/dates.html';
const laurierEng = 'https://www.wlu.ca/future-students/undergraduate/admissions/requirements/english-proficiency.html';
const uniscApply = 'https://www.unisc.edu.au/study/how-to-apply';
const uniscIntlApply = 'https://www.unisc.edu.au/international/international-students/apply-now';
const kitBa = 'https://www.intl.kit.edu/istudies/3167.php';
const kitMa = 'https://www.intl.kit.edu/istudies/9074.php';
const kitTuition = 'https://www.intl.kit.edu/istudies/12606.php';
const sorbonneFaq = 'https://www.sorbonne.ae/admissions';
const sorbonneUg = 'https://www.sorbonne.ae/education/apply-now/undergraduate';
const manasAdm = 'https://manas.edu.kg/en/students/admission';
const iowaFirstYear = 'https://admissions.uiowa.edu/apply/how-apply/first-year-admissions';
const iowaNonResSchol = 'https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships';

export const WAVE34A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Stephens College (Columbia, Missouri) ────────────────────────
  {
    id: 'stephens-college-undergraduate-and-graduate-admissions',
    collegeSlug: 'stephens-college',
    university: 'Stephens College',
    name: 'Undergraduate (Women’s College & Conservatory) & Graduate Admissions',
    region: 'usa',
    officialUrl: stephensUg,
    scope:
      'Stephens College free online undergraduate application (Women’s College and all-gender Conservatory on the Block Schedule) plus dedicated graduate programme processes.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(stephensUg, [
        {
          id: 'stephens-ug-portal-and-promise',
          kind: 'confirm',
          title: 'Select Women’s College or Conservatory track and review The Stephens Promise',
          detail:
            'Undergraduate applicants apply free online through stephens.edu for Women’s College majors or the all-gender Conservatory for the Performing Arts (delivered on Stephens’s immersive Block Schedule). Qualifying families with adjusted gross income (AGI) under USD 75,000 can check tuition-coverage eligibility under The Stephens Promise.',
          action: 'Review undergraduate application steps and The Stephens Promise criteria on stephens.edu',
        },
      ]),
      ...from(stephensGrad, [
        {
          id: 'stephens-grad-tracks',
          kind: 'prepare',
          title: 'Follow programme-specific requirements for all-gender graduate degrees',
          detail:
            'Stephens’s all-gender graduate programmes — the low-residency Master of Fine Arts in TV & Screenwriting, Master of Education in Counseling (clinical mental health and school counseling), and Master of Physician Assistant Studies — each maintain dedicated application requirements and admissions processes.',
          action: 'Verify your chosen graduate degree’s admission process on stephens.edu/graduate-admissions-aid/',
        },
      ]),
    ],
  },

  // ── 2. USA — Columbia College (Columbia, Missouri) ────────────────────────
  {
    id: 'columbia-college-missouri-undergraduate-transfer-and-international',
    collegeSlug: 'columbia-college-missouri',
    university: 'Columbia College (Missouri)',
    name: 'Undergraduate, Transfer & International Admissions (Day, Online & Flexible)',
    region: 'usa',
    officialUrl: ccisApply,
    scope:
      'Columbia College Missouri online application tracks for high school, transfer, adult, and international students (FAFSA code 002456) plus transfer credit review.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(ccisApply, [
        {
          id: 'ccis-track-selection-and-fafsa',
          kind: 'confirm',
          title: 'Choose your applicant track (Day, Online, Flexible or International) and FAFSA code',
          detail:
            'High school graduates, adult learners, and transfer candidates apply via ccis.edu/admissions/apply-for-college/ across traditional on-campus Columbia programmes, online degrees, or Flexible Course Offerings (4-week accelerated online courses); Columbia College’s FAFSA school code is 002456. International candidates select the dedicated International Admissions track, supported by Student Success Coaches at Missouri Hall Room 111 (success@ccis.edu).',
          action: 'Submit the matching applicant form on ccis.edu and verify federal aid eligibility if domestic',
        },
      ]),
      ...from(ccisTransfer, [
        {
          id: 'ccis-transfer-credits',
          kind: 'prepare',
          title: 'Send unofficial transcripts and request a precursory transfer-credit review',
          detail:
            'Transfer applicants first send unofficial transcripts from every previously attended college to admissions@ccis.edu and may email evaluations@ccis.edu to request a precursory review of how completed coursework will transfer toward a Columbia College degree.',
          action: 'Review transfer credit guidelines on ccis.edu/admissions/transfer/',
        },
      ]),
    ],
  },

  // ── 3. USA — Roseman University of Health Sciences (Henderson, Nevada) ────
  {
    id: 'roseman-university-absn-and-pharmd-admissions',
    collegeSlug: 'roseman-university-of-health-sciences',
    university: 'Roseman University of Health Sciences',
    name: 'College of Nursing (ABSN) & College of Pharmacy (3-Year PharmD) Admissions',
    region: 'usa',
    officialUrl: rosemanNursing,
    scope:
      'Roseman University CCNE-accredited Accelerated BSN rolling cohort windows (Henderson, NV & South Jordan, UT) and 3-year Accelerated PharmD Fall 2027 deadline.',
    intake: 'Summer 2027 / Fall 2027 / Spring 2028',
    reviewed: reviewedWave34a,
    rules: [
      ...from(rosemanNursing, [
        {
          id: 'roseman-absn-cohort-windows',
          kind: 'confirm',
          title: 'Check CCNE-accredited ABSN modality and 2027–28 cohort closing dates',
          detail:
            'Roseman’s CCNE-accredited Accelerated BSN (completed in under 18 months via hybrid-online or on-campus cohorts in Henderson, NV and South Jordan, UT) runs rolling admissions with published cohort windows including Summer 2027 (closing March 26, 2027 hybrid-online and May 28, 2027 on-campus), Fall 2027 Hybrid-Online (April 1–July 30, 2027), and Spring 2028 Hybrid-Online (July 1–November 1, 2027).',
          action: 'Confirm ABSN prerequisite completion and your target cohort deadline on roseman.edu',
        },
      ]),
      ...from(rosemanPharm, [
        {
          id: 'roseman-pharmd-fall-2027',
          kind: 'prepare',
          title: 'Meet the June 1, 2027 Fall PharmD deadline (no supplemental fee)',
          detail:
            'The College of Pharmacy’s three-year Accelerated Doctor of Pharmacy (PharmD) programme accepts Fall 2027 applications through June 1, 2027 with no supplemental application fee, alongside its dual PharmD/MSPS 3+1 pathway.',
          action: 'Verify PharmD prerequisite courses and Fall 2027 application steps on roseman.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — College of Southern Nevada (Henderson, Nevada) ───────────────
  {
    id: 'csn-degree-certificate-and-f1-international-admissions',
    collegeSlug: 'college-of-southern-nevada',
    university: 'College of Southern Nevada (CSN)',
    name: 'Open-Access Degree, Limited Entry Health & International (F-1) Admissions',
    region: 'usa',
    officialUrl: csnAdm,
    scope:
      'CSN student-type selection through the Office of the Registrar (degree-seeking, certificate, transfer, apprenticeship, and Limited Entry health tracks) plus International Center F-1 / I-20 routing.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(csnAdm, [
        {
          id: 'csn-domestic-student-types',
          kind: 'confirm',
          title: 'Select your CSN student type and check Limited Entry health rules',
          detail:
            'Domestic applicants choose their admission category — Degree-Seeking, Certificate of Achievement, Transfer, High School/Early College, Apprenticeship, or Limited Entry health programmes — through CSN Admissions and the Office of the Registrar on csn.edu/admissions.',
          action: 'Confirm your admission category and any Limited Entry prerequisites on csn.edu/admissions',
        },
      ]),
      ...from(csnIntl, [
        {
          id: 'csn-f1-international-route',
          kind: 'confirm',
          title: 'Use the International Center F-1 pathway only if requiring a Form I-20',
          detail:
            'Prospective international students needing an F-1 student visa and Form I-20 apply through CSN’s dedicated International Students application and International Center. U.S. citizens, permanent residents, and protected-status applicants must select a domestic student type instead. Visa rules change frequently — verify on csn.edu and official U.S. government sources.',
          action: 'Review F-1 / Form I-20 documentation steps with CSN’s International Center',
        },
      ]),
    ],
  },

  // ── 5. East & SE Asia — Kyonggi University (Suwon, South Korea) ───────────
  {
    id: 'kyonggi-university-international-undergraduate-admissions',
    collegeSlug: 'kyonggi-university',
    university: 'Kyonggi University',
    name: 'International Undergraduate Admissions (Suwon & Seoul Campuses)',
    region: 'east-southeast-asia',
    officialUrl: kyonggiIntl,
    scope:
      'Kyonggi University Office of International Affairs eight-step international undergraduate screening (80% document review + 20% interview) for Korean-taught bachelor’s programmes.',
    intake: 'Spring & Fall Intakes',
    reviewed: reviewedWave34a,
    rules: [
      ...from(kyonggiIntl, [
        {
          id: 'kyonggi-intl-screening-and-korean-medium',
          kind: 'confirm',
          title: 'Plan for 80% document review, 20% interview, and Korean-taught classes',
          detail:
            'International undergraduate admission through Kyonggi University’s Office of International Affairs (oia@kyonggi.ac.kr) runs on an eight-step timeline (Spring cycle starts in October; Fall cycle starts in April), weighted 80% on document review (academic transcripts and self-introduction) and 20% on interview (in-person for applicants in Korea, virtual for overseas applicants). All undergraduate courses are taught in Korean; published first-semester 2025 tuition spans KRW 3,533,000 (Humanities/Social/Business) to KRW 4,522,000 (AI CS/Engineering).',
          action: 'Verify the active Spring/Fall OIA guideline and Korean proficiency criteria on kyonggi.ac.kr',
        },
      ]),
    ],
  },

  // ── 6. East & SE Asia — Dongnam Health University (Suwon, South Korea) ────
  {
    id: 'dongnam-health-university-associate-and-bachelors-pathways',
    collegeSlug: 'dongnam-health-university',
    university: 'Dongnam Health University',
    name: 'Health Sciences Associate, 4-Year Nursing & Bachelor’s Major Advanced Courses',
    region: 'east-southeast-asia',
    officialUrl: dongnamTracks,
    scope:
      'Dongnam Health University’s three undergraduate qualification pathways in Suwon (Semi-Bachelor’s associate tracks, 4-year Nursing bachelor’s, and Bachelor’s Major Advanced Courses).',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(dongnamTracks, [
        {
          id: 'dongnam-three-pathways',
          kind: 'confirm',
          title: 'Identify whether your health discipline runs as Semi-Bachelor’s, 4-Year Nursing, or Major Advanced',
          detail:
            'Dongnam Health University operates three undergraduate pathways in Suwon: Semi-Bachelor’s (associate) courses across Health Sciences and Social Sciences, a four-year Bachelor’s course in Nursing, and Bachelor’s degree major advanced courses in Radiological Science, Clinical Laboratory Science, Physical Therapy, Early Childhood Education, Dental Hygiene, Dental Technology, Occupational Therapy, Emergency Medical Technology, and Optometry & Vision Science.',
          action: 'Confirm degree pathway and intake notices directly on dongnam.ac.kr',
        },
      ]),
      ...from(dongnamRad, [
        {
          id: 'dongnam-allied-health-clinical-training',
          kind: 'prepare',
          title: 'Check clinical training and Korean licensure pathways for allied health majors',
          detail:
            'Department pages such as Radiological Science detail hospital-aligned practical training leading toward Korean health-profession qualification standards; confirm active language-of-instruction and admission guidelines directly on dongnam.ac.kr.',
          action: 'Review departmental curriculum and Korean language readiness on dongnam.ac.kr',
        },
      ]),
    ],
  },

  // ── 7. India — Dr. Y.S.R. Horticultural University (Tadepalligudem, AP) ───
  {
    id: 'dr-ysrhu-tadepalligudem-horticulture-diploma-ug-pg-phd',
    collegeSlug: 'dr-ysr-horticultural-university-tadepalligudem',
    university: 'Dr. Y.S.R. Horticultural University (Dr.YSRHU), Tadepalligudem',
    name: 'Diploma, B.Sc. (Hons.), M.Sc. & Ph.D. Horticulture Admissions',
    region: 'india',
    officialUrl: drysrhuCourses,
    scope:
      'Dr.YSRHU constituent colleges, Horticulture Polytechnics (AU & SVU regions), postgraduate specialisations, Ph.D. seat distribution (31 seats), and academic regulations.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(drysrhuCourses, [
        {
          id: 'drysrhu-ug-diploma-and-phd-matrix',
          kind: 'confirm',
          title: 'Verify campus area (AU/SVU) and Ph.D. quota category on Dr.YSRHU seat matrix',
          detail:
            'Dr.YSRHU offers B.Sc. (Hons.) Horticulture and two-year Diploma in Horticulture across Andhra University (AU) and Sri Venkateswara University (SVU) areas via constituent colleges (Venkataramannagudem, Parvathipuram, Chinnalatarapi, Anantharajupeta, and Pulivendula), affiliated colleges, and Horticulture Polytechnics. M.Sc. and Ph.D. programmes span Fruit Science, Vegetable Science, Floriculture & Landscaping, Plantation/Spices/Medicinal & Aromatic Crops, and Post Harvest Management (31 total Ph.D. seats: 18 regular, 2 EWS, 4 ICAR 30% SRF quota, 1 INSPIRE fellow, and 6 in-service).',
          action: 'Check active state and ICAR-quota notifications on drysrhu.ap.gov.in',
        },
      ]),
      ...from(drysrhuRegs, [
        {
          id: 'drysrhu-academic-regulations',
          kind: 'prepare',
          title: 'Download B.Sc. (Horticulture) and Diploma in Horticulture academic regulations',
          detail:
            'Dr.YSRHU publishes downloadable Academic Regulations documents for B.Sc. (Horticulture) and Diploma in Horticulture on its Academic Regulations portal.',
          action: 'Read the published Academic Regulations on drysrhu.ap.gov.in/AcademicRegulations.html',
        },
      ]),
    ],
  },

  // ── 8. India — Sasi Institute of Technology & Engineering (Tadepalligudem) ─
  {
    id: 'sasi-tadepalligudem-btech-mtech-mba-diploma-admissions',
    collegeSlug: 'sasi-institute-of-technology-and-engineering-tadepalligudem',
    university: 'Sasi Institute of Technology & Engineering (SITE), Tadepalligudem',
    name: 'B.Tech. (AP EAPCET), M.Tech. (GATE/PGECET), MBA (AP ICET) & Diploma',
    region: 'india',
    officialUrl: sasiAdm,
    scope:
      'SITE Tadepalligudem (counselling codes SASI and SASI1) 70% Convenor / 30% Management quota rules across B.Tech., M.Tech., MBA, and SBTET Polytechnic Diploma streams.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(sasiAdm, [
        {
          id: 'sasi-ug-pg-entrance-quotas',
          kind: 'confirm',
          title: 'Match your entrance test (AP EAPCET, GATE/PGECET, AP ICET, or AP POLYCET) and quota',
          detail:
            'Four-year B.Tech. admission (10+2 MPC) fills 70% of seats via AP EAPCET Convenor Quota and 30% via Management Quota (EAPCET rank or 45% MPC aggregate; 40% reserved categories). M.Tech. requires a B.E./B.Tech. (or UPSC-recognised AMIE/AMIETE) with GATE or AP PGECET (plus sponsored supernumerary seats for permanent employees with 2+ years experience); MBA requires a bachelor’s degree (45% aggregate) and AP ICET (70% Convener / 30% Management & NRI); Polytechnic diplomas admit SSC candidates via AP POLYCET.',
          action: 'Confirm APSCHE counselling dates and Category-B application notices on sasi.ac.in',
        },
      ]),
      ...from(sasiProgs, [
        {
          id: 'sasi-counselling-code-and-intake',
          kind: 'prepare',
          title: 'Use counselling code SASI (B.Tech./MBA/Diploma) or SASI1 (M.Tech.) across 1,581 seats',
          detail:
            'SITE lists 25 programmes totalling 1,581 seats across B.Tech., MBA, M.Tech., Ph.D., and Diploma tracks under permanent affiliation to JNTUK (autonomous, NAAC A+): counselling code SASI applies to B.Tech., MBA, and Diploma, SASI1 applies to M.Tech., and five Ph.D. research programmes run under JNTUK affiliation reference JNTUK_AFF_RC_18.',
          action: 'Check branch-wise intake and NBA accreditation details on sasi.ac.in/programs-offered/',
        },
      ]),
    ],
  },

  // ── 9. India — HNBGU Srinagar (Uttarakhand) ───────────────────────────────
  {
    id: 'hnbgu-srinagar-central-university-ug-pg-phd-admissions',
    collegeSlug: 'hnbgu-srinagar-garhwal',
    university: 'Hemvati Nandan Bahuguna Garhwal University (HNBGU), Srinagar',
    name: 'Central University UG, PG & Ph.D. Admissions (Birla Main & Chauras Campuses)',
    region: 'india',
    officialUrl: hnbguCampus,
    scope:
      'HNBGU Srinagar Central University schools across Birla Main and Chauras campuses (plus BGR Pauri and SRT Tehri) and departmental B.Sc./M.Sc./Ph.D. routes.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(hnbguCampus, [
        {
          id: 'hnbgu-campus-and-schools',
          kind: 'confirm',
          title: 'Confirm campus (Birla Main, Chauras, Pauri, or Tehri) and parent school',
          detail:
            'HNBGU operates as a Central University headquartered in Srinagar, Garhwal with its Birla Campus split into Main Campus and Chauras Campus (about 4.5 km across the Alaknanda River) alongside BGR Campus Pauri and SRT Campus Tehri, housing schools in Engineering & Technology, Sciences, Agriculture & Allied Sciences, Earth Sciences, Education, Commerce, Arts/Communication & Languages, and Humanities & Social Sciences.',
          action: 'Check the active annual admission notice and school allocation on hnbgu.ac.in',
        },
      ]),
      ...from(hnbguChem, [
        {
          id: 'hnbgu-departmental-levels',
          kind: 'prepare',
          title: 'Verify department-level B.Sc., M.Sc., and Ph.D. entry schedules',
          detail:
            'Teaching departments on the Srinagar campus (such as Chemistry) run undergraduate B.Sc., postgraduate M.Sc., and doctoral Ph.D. research programmes under Central University ordinances.',
          action: 'Review departmental eligibility and syllabus disclosures on hnbgu.ac.in',
        },
      ]),
    ],
  },

  // ── 10. India — VCSG Government Medical College, Srinagar (Uttarakhand) ───
  {
    id: 'vcsg-gmc-srinagar-mbbs-aiq-and-state-quota-admissions',
    collegeSlug: 'vcsg-government-medical-college-srinagar',
    university: 'Veer Chandra Singh Garhwali Government Institute of Medical Science and Research, Srinagar',
    name: 'MBBS Admissions (150 NMC-Regulated Seats — All India & Uttarakhand State Quotas)',
    region: 'india',
    officialUrl: vcsgCourses,
    scope:
      'VCSGGIMS&R Srinagar Garhwal annual MBBS seat allocation (150 total seats: 22 All India Quota and 128 Uttarakhand State Quota) under NMC MSR disclosures.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(vcsgCourses, [
        {
          id: 'vcsg-mbbs-150-seat-split',
          kind: 'confirm',
          title: 'Check All India Quota (22 seats) vs Uttarakhand State Quota (128 seats) MBBS counselling',
          detail:
            'VCSGGIMS&R Srinagar Garhwal publishes an annual intake of 150 MBBS seats regulated under National Medical Commission (NMC) Minimum Standard Requirement norms, divided into 22 All India Quota seats and 128 Uttarakhand State Quota seats.',
          action: 'Verify active MCC All India and Uttarakhand state medical counselling schedules on vcsgsrinagar.org',
        },
      ]),
    ],
  },

  // ── 11. India — Kohima Science College (Autonomous), Kohima (Nagaland) ────
  {
    id: 'kohima-science-college-jotsoma-ug-pg-bvoc-phd-admissions',
    collegeSlug: 'kohima-science-college-jotsoma',
    university: 'Kohima Science College (Autonomous), Kohima',
    name: 'Autonomous UG (B.Sc./B.A./BVoc), M.Sc. & Ph.D. Admissions',
    region: 'india',
    officialUrl: kscjFaculty,
    scope:
      'Kohima Science College (Autonomous) 13 profiled departments offering B.Sc., B.A., BVoc, Diploma, M.Sc. (7 science departments), and Ph.D. (5 science disciplines).',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(kscjFaculty, [
        {
          id: 'kscj-13-departments-ug-bvoc',
          kind: 'confirm',
          title: 'Confirm degree level across 13 profiled departments (B.Sc., B.A., BVoc & Diploma)',
          detail:
            'Across 13 profiled departments (Anthropology, Botany, Chemistry, Computer Science, Economics [introduced 2025], English, Geography, Geology, Mathematics, Physics, Statistics, Tenyidie, and Zoology), Kohima Science College (Autonomous) runs B.Sc., B.A. (English and Geography), BVoc (Web Development; English Communication Skill), and Diploma in Networking and Computer Applications programmes.',
          action: 'Check active autonomous admission notices and subject combinations on kscj.ac.in',
        },
      ]),
      ...from(kscjHistory, [
        {
          id: 'kscj-msc-and-phd-disciplines',
          kind: 'prepare',
          title: 'Verify eligible M.Sc. and Ph.D. science departments before applying',
          detail:
            'Postgraduate M.Sc. tracks operate across seven science departments (six upgraded in June 2016 plus Chemistry in 2018), while Ph.D. programmes operate in Physics and Mathematics (from 2019) and Botany, Chemistry, and Zoology (from September 2021).',
          action: 'Confirm current PG and Ph.D. seat availability directly on kscj.ac.in',
        },
      ]),
    ],
  },

  // ── 12. India — Kohima College, Kohima (Nagaland) ─────────────────────────
  {
    id: 'kohima-college-kohima-fyugp-cbcs-admissions',
    collegeSlug: 'kohima-college-kohima',
    university: 'Kohima College, Kohima',
    name: 'Undergraduate (FYUGP/CBCS Arts & Commerce) & PG Admissions',
    region: 'india',
    officialUrl: kohimaAdm,
    scope:
      'Kohima College Admission Committee scrutiny following NBSE H.S.S.L. results, mandatory original document checklist, and Nagaland University FYUGP/CBCS structure.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(kohimaAdm, [
        {
          id: 'kohima-college-forms-and-documents',
          kind: 'prepare',
          title: 'Collect prospectus after NBSE H.S.S.L. results and prepare original certificates',
          detail:
            'Admission forms and prospectuses are issued from the college office after declaration of Nagaland Board of School Education (NBSE) H.S.S.L. Examination results. Applications are scrutinised by the Admission Committee (selected lists appear on college notice boards) and require photographs, mark sheets/admit cards, an original transfer certificate, and an original migration certificate for candidates from boards/universities other than NBSE or Nagaland University.',
          action: 'Track admission form release dates and document verification notices on kohimacollege.ac.in/admissions/',
        },
      ]),
      ...from(kohimaAcad, [
        {
          id: 'kohima-college-fyugp-programs',
          kind: 'confirm',
          title: 'Review Nagaland University FYUGP/CBCS humanities, social sciences, and commerce courses',
          detail:
            'Affiliated to Nagaland University, Kohima College runs FYUGP and CBCS undergraduate programmes across Humanities, Social Sciences, Education, Environmental Science, and Commerce alongside postgraduate syllabi in Political Science and History.',
          action: 'Check subject availability and syllabus framework on kohimacollege.ac.in/academics/',
        },
      ]),
    ],
  },

  // ── 13. India — BKBIET Pilani (Rajasthan) ─────────────────────────────────
  {
    id: 'bkbiet-pilani-reap-2026-btech-and-mtech-admissions',
    collegeSlug: 'bkbiet-pilani',
    university: 'B.K. Birla Institute of Engineering & Technology (BKBIET), Pilani',
    name: 'B.Tech. Admissions via REAP-2026 (Code 049) & Management Quota',
    region: 'india',
    officialUrl: bkbietAdm,
    scope:
      'BKBIET Pilani (REAP Code 049) 70% Rajasthan domicile / 15% Out-of-Rajasthan / 15% Management Quota seat rules, JEE Main 20 percentile Priority 1 rule, and supernumerary AICTE seats.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(bkbietAdm, [
        {
          id: 'bkbiet-reap-priority-and-quotas',
          kind: 'confirm',
          title: 'Confirm REAP-2026 priority tier (JEE Main 20+ percentile, Class 12, or Diploma) and seat split',
          detail:
            'B.Tech. Year 1 admissions run through REAP-2026 centralized counselling (conducted by CEG Jaipur for DTE Rajasthan; REAP Code 049) across 70% Rajasthan domicile seats, 15% Out-of-Rajasthan seats, and 15% Management Quota seats (plus supernumerary AICTE seats for TFWS +5%, Kashmiri Migrants +5%, and PMSSS). Priority 1 uses JEE Main 2026 rank (minimum 20 percentile required), followed by Class 12 percentile and engineering diploma percentage, with 45% minimum Class 12 marks (40% reserved categories) in Physics, Mathematics, and a prescribed third subject.',
          action: 'Register on REAP-2026 with institute code 049 and check updates on bkbiet.ac.in',
        },
      ]),
      ...from(bkbietFaq, [
        {
          id: 'bkbiet-admission-faqs',
          kind: 'prepare',
          title: 'Prepare the scanned document checklist required for online B.Tech. admission',
          detail:
            'BKBIET’s Admission FAQs list the scanned documents to keep ready while applying online for B.Tech.: passport-size photograph, signature, 10th mark sheet, 12th mark sheet (or internet copy if original is unavailable), JEE Main scorecard (if appeared), Aadhaar card, and applicable caste, EWS, income (if below INR 8 lakh), or ex-serviceman certificates.',
          action: 'Check the online B.Tech. scanned-document checklist on bkbiet.ac.in/faqs-on-admissions-at-bkbiet/',
        },
      ]),
    ],
  },

  // ── 14. India — Shridhar University, Pilani (Rajasthan) ───────────────────
  {
    id: 'shridhar-university-pilani-direct-eligibility-admissions',
    collegeSlug: 'shridhar-university-pilani',
    university: 'Shridhar University, Pilani',
    name: '2026–27 Direct Eligibility Admissions (Engineering, Sciences, Law & Business)',
    region: 'india',
    officialUrl: shridharEng,
    scope:
      'Shridhar University 2026–27 school-level eligibility criteria and published per-annum INR tuition tables across Engineering & Technology and Basic & Applied Sciences.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave34a,
    rules: [
      ...from(shridharEng, [
        {
          id: 'shridhar-eng-eligibility-and-fees',
          kind: 'confirm',
          title: 'Check 2026–27 School of Engineering eligibility (Class 12 PCM / ITI / B.Tech. / BCA)',
          detail:
            'For 2026–27 admissions, Shridhar University’s School of Engineering & Technology lists Class 12 (PCM) for B.Tech. (INR 81,200/yr) and Integrated B.Tech.+M.Tech. (INR 81,200/yr), Class 12 (PCM) or 2-year ITI for B.Tech. Computer Science (INR 101,200/yr), Class 12 for BCA (INR 61,200/yr), B.Tech. for M.Tech. (INR 81,200/yr), and BCA for MCA (INR 31,200/yr).',
          action: 'Verify 2026–27 programme eligibility and annual fee schedules on shridharuniversity.ac.in',
        },
      ]),
      ...from(shridharSci, [
        {
          id: 'shridhar-sciences-pg-and-phd',
          kind: 'confirm',
          title: 'Confirm Basic & Applied Sciences undergraduate, M.Sc., and Ph.D. (55% Master’s) criteria',
          detail:
            'The School of Basic & Applied Sciences publishes 2026–27 eligibility and annual tuition across B.Sc., Integrated B.Sc.+M.Sc., M.Sc. Microbiology/Biotechnology/Biochemistry/Embryology, and Ph.D. programmes (requiring a Master’s degree with 55% marks).',
          action: 'Review science and doctoral eligibility tables on shridharuniversity.ac.in',
        },
      ]),
    ],
  },

  // ── 15. India — NIFT Raebareli (Uttar Pradesh) ────────────────────────────
  {
    id: 'nift-raebareli-niftee-ug-and-mfm-admissions',
    collegeSlug: 'nift-raebareli',
    university: 'National Institute of Fashion Technology (NIFT), Raebareli',
    name: 'B.Des., B.F.Tech. & Master of Fashion Management (M.F.M.) via NIFTEE',
    region: 'india',
    officialUrl: niftAdm,
    scope:
      'Centralized NTA NIFTEE entrance examination and NIC online e-Counselling across NIFT’s 20 campuses, paired with Raebareli’s published UG and M.F.M. programmes.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(niftAdm, [
        {
          id: 'nift-central-niftee-and-nic',
          kind: 'confirm',
          title: 'Apply centrally for NIFTEE (NTA) and participate in NIC e-Counselling',
          detail:
            'All undergraduate, postgraduate, and doctoral admissions across NIFT’s 20 campuses — including Raebareli — are administered centrally through the NIFT Entrance Examination (NIFTEE) conducted by the National Testing Agency (NTA), followed by centralized online e-Counselling operated by NIC.',
          action: 'Track NIFTEE registration, exam guidelines, and NIC e-Counselling on nift.ac.in/admissions',
        },
      ]),
      ...from(niftUg, [
        {
          id: 'nift-raebareli-ug-streams',
          kind: 'confirm',
          title: 'Confirm Raebareli’s five four-year undergraduate streams before choice filling',
          detail:
            'NIFT Raebareli offers four-year Bachelor of Design (B.Des.) specialisations in Accessory Design, Fashion Communication, Fashion Design, and Leather Design, plus the four-year Bachelor of Fashion Technology (B.F.Tech.) in Apparel Production.',
          action: 'Verify Raebareli UG curriculum tracks on nift.ac.in/raebareli/ug-programmes',
        },
      ]),
      ...from(niftPg, [
        {
          id: 'nift-raebareli-mfm',
          kind: 'confirm',
          title: 'Postgraduate applicants target Master of Fashion Management (M.F.M.) at Raebareli',
          detail:
            'NIFT Raebareli’s postgraduate programmes page lists the Master of Fashion Management (M.F.M.) programme at the Raebareli campus.',
          action: 'Check M.F.M. eligibility and counselling details on nift.ac.in/raebareli/pg-programmes',
        },
      ]),
    ],
  },

  // ── 16. India — Feroze Gandhi College, Raebareli (Uttar Pradesh) ──────────
  {
    id: 'feroze-gandhi-college-raebareli-ug-and-pg-admissions',
    collegeSlug: 'feroze-gandhi-college-raebareli',
    university: 'Feroze Gandhi College, Raebareli',
    name: 'NEP 2020 Four-Year UG & Postgraduate Admissions (University of Lucknow Affiliated)',
    region: 'india',
    officialUrl: fgcUg,
    scope:
      'Feroze Gandhi College NEP 2020 four-year UG multi-exit structure (Certificate/Diploma/Degree/Bachelor’s Research) and University of Lucknow LURN-linked programmes.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(fgcUg, [
        {
          id: 'fgc-nep-four-year-structure',
          kind: 'confirm',
          title: 'Review the NEP 2020 four-year UG credit and multi-exit structure',
          detail:
            'Undergraduate degrees at Feroze Gandhi College follow the NEP 2020 four-year framework aligned with the University of Lucknow, spanning Certificate (Year 1), Diploma (Year 2), Bachelor’s Degree (Year 3), and Bachelor’s Research (Year 4, 192 total credits) across Major, Minor, Co-Curricular, and Vocational components.',
          action: 'Check UG subject combinations and NEP credit rules on fgc.edu.in',
        },
      ]),
      ...from(fgcProgs, [
        {
          id: 'fgc-ug-pg-programmes',
          kind: 'confirm',
          title: 'Confirm offered UG and PG faculties (Arts, Science, Commerce & Education)',
          detail:
            'Feroze Gandhi College publishes undergraduate and postgraduate degree offerings across Arts, Science, Commerce, and Education faculties under University of Lucknow affiliation.',
          action: 'Verify seat intake and annual merit-admission notices on fgc.edu.in/academic-programmes-offerred/',
        },
      ]),
    ],
  },

  // ── 17. UK & Ireland — Edinburgh Napier University (Peer Destination 1) ───
  {
    id: 'edinburgh-napier-university-undergraduate-ucas-and-international',
    collegeSlug: 'edinburgh-napier-university',
    university: 'Edinburgh Napier University',
    name: 'Undergraduate Admissions (UCAS 2027 & International Deposit/UKVI Rules)',
    region: 'uk-ireland',
    officialUrl: napierUg,
    scope:
      'Edinburgh Napier University UCAS undergraduate application steps (13 January 2027 main deadline for September 2027 entry) plus international tuition deposit and UKVI living-cost rules.',
    intake: 'September 2027 / January 2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(napierUg, [
        {
          id: 'napier-ucas-2027-deadline-and-docs',
          kind: 'prepare',
          title: 'Submit via UCAS Hub by 13 January 2027 with personal statement and reference',
          detail:
            'Most new undergraduate applicants apply through UCAS Hub; Edinburgh Napier states the main UCAS deadline for September 2027 entry is 13 January 2027 (with later applications or summer Clearing possible where spaces remain). Applications require a personal statement, an academic reference, and qualification details; international applicants may also submit transcripts, proof of English proficiency, and passport/ID, while courses such as Nursing or creative degrees may require interviews or portfolios.',
          action: 'Check course-specific UCAS tariff points and submit via UCAS Hub before 13 January 2027',
        },
      ]),
      ...from(napierIntlFees, [
        {
          id: 'napier-intl-deposit-and-ukvi',
          kind: 'confirm',
          title: 'Plan for the non-refundable international tuition deposit and UKVI maintenance funds',
          detail:
            'Self-funded international entrants pay a non-refundable tuition fee deposit (starting at GBP 6,000 for September 2026; check your offer email for your exact figure) via ePay, refundable only within a 14-day cooling-off period or upon documented UK student visa refusal. Edinburgh Napier cites UKVI living-cost evidence for Scotland at GBP 1,203 per month up to 9 months (GBP 10,827 plus outstanding tuition). Visa rules change frequently — verify on napier.ac.uk and gov.uk.',
          action: 'Confirm your offer letter deposit amount and current UKVI maintenance thresholds',
        },
      ]),
    ],
  },

  // ── 18. Canada — Wilfrid Laurier University (Peer Destination 2) ──────────
  {
    id: 'wilfrid-laurier-university-undergraduate-fall-2027-admissions',
    collegeSlug: 'wilfrid-laurier-university',
    university: 'Wilfrid Laurier University',
    name: 'Undergraduate Admissions (Fall 2027 Deadlines & English Proficiency)',
    region: 'canada',
    officialUrl: laurierDates,
    scope:
      'Wilfrid Laurier University Fall 2027 undergraduate deadlines (Ontario high school vs all other applicants) and accepted English proficiency test minimums.',
    intake: 'Fall 2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(laurierDates, [
        {
          id: 'laurier-fall-2027-deadlines',
          kind: 'confirm',
          title: 'Meet Fall 2027 application, document, and June 1 offer-acceptance dates',
          detail:
            'For Fall 2027 undergraduate admission, Laurier publishes January 15, 2027 as the application deadline for Ontario high school students and April 1, 2027 for all other applicant types, followed by April 25, 2027 for the Applicant Background Summary / optional personal statement, May 12, 2027 for electronic supporting documents, June 1, 2027 (11:59 p.m.) to accept an offer and apply for residence, and July 15, 2027 for final official documents.',
          action: 'Mark the Fall 2027 OUAC/Laurier application and document deadlines on wlu.ca',
        },
      ]),
      ...from(laurierEng, [
        {
          id: 'laurier-english-proficiency-minimums',
          kind: 'confirm',
          title: 'Satisfy Laurier’s English proficiency exemption (3 years full-time) or test scores',
          detail:
            'Applicants without their three most recent years of full-time education in an English-language school system (without ESL courses) submit a test taken within the past two years (institution code 0893): IELTS Academic/Online 6.5 (minimum 6.0 each band), TOEFL iBT 83 (min 20 per component for tests before January 2026) or 4.5 (min 4.0 per section band for tests from January 2026 onward), Duolingo English Test 120, PTE Academic 59, CAEL Online 70 (60 each band), Cambridge C1/C2 176, or LanguageCert Academic 70 (65 each skill).',
          action: 'Arrange official test score transmission using institution code 0893 if required',
        },
      ]),
    ],
  },

  // ── 19. Australia & NZ — University of the Sunshine Coast (Peer 3) ────────
  {
    id: 'unisc-domestic-qtac-and-international-admissions',
    collegeSlug: 'university-of-the-sunshine-coast',
    university: 'University of the Sunshine Coast (UniSC)',
    name: '2027 Undergraduate & Postgraduate Admissions (QTAC, ApplyUniSC & International Portal)',
    region: 'australia-nz',
    officialUrl: uniscApply,
    scope:
      'UniSC domestic application pathways (QTAC for most undergraduate degrees; ApplyUniSC for eligible direct UG, PG, Honours & HDR) plus international student entry rules.',
    intake: '2027 Intakes',
    reviewed: reviewedWave34a,
    rules: [
      ...from(uniscApply, [
        {
          id: 'unisc-domestic-qtac-vs-direct',
          kind: 'confirm',
          title: 'Choose QTAC (domestic UG) or ApplyUniSC (eligible direct UG, PG, Honours & HDR)',
          detail:
            'UniSC’s 2027 applications route most domestic undergraduate applicants (Year 12 and mature-age) through the Queensland Tertiary Admissions Centre (QTAC), whereas eligible direct undergraduate entrants (such as current TPP students or recent university graduates within two years) and most postgraduate coursework, Honours, and Higher Degree by Research applicants apply online via ApplyUniSC.',
          action: 'Select the right domestic pathway (QTAC or ApplyUniSC) on unisc.edu.au/study/how-to-apply',
        },
      ]),
      ...from(uniscIntlApply, [
        {
          id: 'unisc-international-entry-and-agent-rules',
          kind: 'confirm',
          title: 'Verify international age (18+), academic/English criteria, and registered-agent rules',
          detail:
            'International applicants must be at least 18 years old at programme commencement, meet programme-specific academic and English language requirements with supporting documentation, and apply through UniSC’s International Application Portal or a registered UniSC education agent (UniSC notes applicants from certain regions must apply via a registered UniSC agent and only accepts applications from registered agents).',
          action: 'Check entry criteria and whether your region requires a registered UniSC agent on unisc.edu.au',
        },
      ]),
    ],
  },

  // ── 20. Europe — Karlsruhe Institute of Technology (Peer Destination 4) ───
  {
    id: 'kit-karlsruhe-international-bachelor-and-master-admissions',
    collegeSlug: 'karlsruhe-institute-of-technology',
    university: 'Karlsruhe Institute of Technology (KIT)',
    name: 'International Non-EU Bachelor’s & Master’s Admissions (IStO & Baden-Württemberg Fees)',
    region: 'europe',
    officialUrl: kitBa,
    scope:
      'KIT International Students Office (IStO) non-EU Bachelor’s and Master’s deadlines, Hochschulstart BID rule for Numerus Clausus (NC) courses, and Baden-Württemberg LHGebG tuition exemptions.',
    intake: 'Winter & Summer Semesters 2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(kitBa, [
        {
          id: 'kit-non-eu-bachelor-deadlines-and-nc',
          kind: 'confirm',
          title: 'Apply via KIT IStO by 15 July (Winter) or 15 January (Summer) and register Hochschulstart for NC',
          detail:
            'Non-EU/EEA Bachelor’s applicants without a German Abitur apply through KIT’s International Students Office (IStO) — EU/EEA citizens and German Abitur holders (note: FSP is not a German Abitur) apply via Studierendenservice instead. Non-EU deadlines are strictly 15 July for the Winter semester and 15 January for the Summer semester (higher semesters / preparatory FSP / German course only; no extended deadlines). Courses with Numerus Clausus (NC) additionally require hochschulstart.de registration and entering the Hochschulstart BID.',
          action: 'Verify non-EU entrance qualification recognition and NC status on intl.kit.edu/istudies/3167.php',
        },
      ]),
      ...from(kitMa, [
        {
          id: 'kit-master-two-stage-check',
          kind: 'prepare',
          title: 'Pass both IStO general eligibility and departmental selection-committee review for Master’s',
          detail:
            'Admission to KIT Master’s degree courses requires clearing both the general eligibility review by the International Students Office (IStO) and the programme-specific subject-content evaluation by the respective departmental selection committee (with NC restrictions on selected programmes).',
          action: 'Match your Bachelor’s curriculum against the target KIT Master’s entry rules on intl.kit.edu',
        },
      ]),
      ...from(kitTuition, [
        {
          id: 'kit-bw-tuition-and-exemptions',
          kind: 'confirm',
          title: 'Check Baden-Württemberg EUR 1,500/semester international tuition and statutory LHGebG exemptions',
          detail:
            'Under Baden-Württemberg’s Landeshochschulgebührengesetz (LHGebG), non-EU/EEA international degree students pay EUR 1,500 per semester alongside mandatory semester fees; statutory exemptions apply without application to EU/EEA citizens, German Abitur holders, doctoral students, Erasmus/exchange/double-degree partner students, and Baden-Württemberg Stiftung scholars (and upon application by 15 September / 15 March for established living conditions in Germany under Article 5 LHGebG). Rules are statutory — confirm directly on intl.kit.edu.',
          action: 'Confirm whether statutory LHGebG tuition fees or exemptions apply to your status',
        },
      ]),
    ],
  },

  // ── 21. Middle East — Sorbonne University Abu Dhabi (Peer Destination 5) ──
  {
    id: 'sorbonne-university-abu-dhabi-ug-and-pg-admissions',
    collegeSlug: 'sorbonne-university-abu-dhabi',
    university: 'Sorbonne University Abu Dhabi',
    name: 'Undergraduate & Postgraduate Admissions (Curriculum Benchmarks, Language & Equivalency)',
    region: 'middle-east',
    officialUrl: sorbonneFaq,
    scope:
      'Sorbonne University Abu Dhabi direct Bachelor’s grade benchmarks across six curricula, French/English language rules, AED 200/300 application fees, postgraduate interviews, and attestation/equivalency.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(sorbonneFaq, [
        {
          id: 'sorbonne-benchmarks-languages-and-fees',
          kind: 'confirm',
          title: 'Check direct Bachelor’s curriculum benchmarks, French/English proof, and AED application fees',
          detail:
            'For direct Bachelor’s entry, Sorbonne University Abu Dhabi lists minimum benchmarks of UAE MoE 80% General / 75% Advanced, French Baccalaureate 12/20, IB 28/42 (at least 4/7 per subject with 3 HL), SABIS 70%, or American diploma 80% / 2.8 GPA (SAT is not required, though SAT Math may satisfy maths prerequisites for selected programmes). French-taught degrees require DELF B2, DALF, TCF, SELFEE (TCF/TEF valid 2 years), or the SUAD French DU; English-taught postgraduate degrees require IELTS Academic 6.0 or TOEFL iBT 79 plus a programme-director interview. One-time application fees are AED 200 (UG) and AED 300 (PG).',
          action: 'Confirm curriculum minimums and language tests for your chosen SUAD degree on sorbonne.ae',
        },
      ]),
      ...from(sorbonneUg, [
        {
          id: 'sorbonne-attestation-and-equivalency',
          kind: 'prepare',
          title: 'Arrange high-school certificate attestation and UAE equivalency',
          detail:
            'All undergraduate applicants must attest their final high-school certificates and transcripts, and graduates of private schools in the UAE or schools outside the UAE require equivalency (selected applicants awaiting attested/equivalency documents may receive conditional admission and must submit them within the first semester of enrolment).',
          action: 'Start certificate attestation and equivalency steps early via sorbonne.ae',
        },
      ]),
    ],
  },

  // ── 22. Russia & CIS — Kyrgyz-Turkish Manas University (Peer Destination 6) ─
  {
    id: 'kyrgyz-turkish-manas-university-international-admissions',
    collegeSlug: 'kyrgyz-turkish-manas-university',
    university: 'Kyrgyz-Turkish Manas University',
    name: 'Undergraduate & International Student Admissions (Manas-ÖSYM, ORT & IRO Route)',
    region: 'russia',
    officialUrl: manasAdm,
    scope:
      'Kyrgyz-Turkish Manas University (Bishkek) Article 9 admission pathways and international applicant minimum grade threshold (70/100, 7/10, or 4/5) and notarized document checklist.',
    intake: 'Annual Admission Cycle',
    reviewed: reviewedWave34a,
    rules: [
      ...from(manasAdm, [
        {
          id: 'manas-article-9-and-intl-grades',
          kind: 'confirm',
          title: 'Verify admission track (Manas-ÖSYM, ORT, Turkish exam, or International IRO screening)',
          detail:
            'Under Article 9, Manas University admits students via the Manas-ÖSYM exam, Kyrgyzstan’s ORT/GRANT exam, Republic of Türkiye higher-education placement exams, bilateral/Senate international exams, or Special Talent Examinations. International applicants (citizens of countries other than Kyrgyzstan and Türkiye, or UN refugee-document holders) must hold a secondary diploma qualifying for higher education with an average of at least 70/100, 7/10, or 4/5 (higher-education diploma applicants require transcript grades not lower than CC) and submit notarized Russian or English translations of educational records, passport copy, and photos to iro@manas.edu.kg. Note: the published schedule on the page lists 2024 dates — confirm the active cycle timetable directly with Manas.',
          action: 'Confirm current-cycle international exam/interview dates with iro@manas.edu.kg on manas.edu.kg',
        },
      ]),
    ],
  },

  // ── 23. USA — University of Iowa (Peer Destination 7 — Crosses 600 Routes!) ─
  {
    id: 'university-of-iowa-first-year-and-merit-admissions',
    collegeSlug: 'university-of-iowa',
    university: 'University of Iowa',
    name: 'First-Year Undergraduate Admissions (Fall 2027 Deadlines, Test-Optional & Merit Review)',
    region: 'usa',
    officialUrl: iowaFirstYear,
    scope:
      'University of Iowa first-year admission via UI application or Common Application (USD 55 fee), Early Action / Feb 1 merit deadline, No Harm ACT/SAT policy, and automatic National Scholars Award review.',
    intake: 'Fall 2027',
    reviewed: reviewedWave34a,
    rules: [
      ...from(iowaFirstYear, [
        {
          id: 'uiowa-application-deadlines-and-no-harm-testing',
          kind: 'confirm',
          title: 'Submit by November 2 (Early Action) or February 1 (Regular/Merit) under No Harm testing',
          detail:
            'First-year applicants apply via the University of Iowa application or the Common Application (fall session only) with a non-refundable USD 55 application fee (fee waivers available; rolling decisions start in August). Published Fall deadlines are November 2 Early Action (documents November 9), February 1 Regular and merit-scholarship cutoff (documents February 8), and May 3 acceptance. General admission is test-optional under Iowa’s No Harm policy (ACT code 1356, SAT code 6681; optional ACT science not required; superscores are not used), though scores at or above 26 ACT / 1230 SAT may expand merit-scholarship opportunities.',
          action: 'Submit your UI or Common App application and supporting documents ahead of February 1',
        },
      ]),
      ...from(iowaNonResSchol, [
        {
          id: 'uiowa-feb-1-merit-and-score-updates',
          kind: 'prepare',
          title: 'Meet the February 1, 2027 merit cutoff and December 12, 2026 / February 8, 2027 test windows',
          detail:
            'Incoming Fall 2027 nonresident first-year students who submit a complete admission application by February 1, 2027 are automatically considered for merit awards such as the National Scholars Award (USD 2,000–USD 15,000/year for up to four years; no separate application). Optional ACT/SAT tests for merit review must be administered through December 12, 2026, with score updates accepted through February 8, 2027.',
          action: 'Send optional test scores by February 8, 2027 and check college-specific criteria on admissions.uiowa.edu',
        },
      ]),
    ],
  },
];
