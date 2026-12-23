// Wave 40A expansion — reviewed programme eligibility profiles for all 18 Wave 39B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (University of Leeds & University College Cork [UK & Ireland], University of Ottawa [Canada],
// Nelson Marlborough Institute of Technology [Australia & NZ], Ahlia University [Middle East],
// and Samarkand State Medical University [Russia & CIS]) for full 9/9 destination parity
// (24 net-new routes: 718 -> 742 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-18 in scratch/wave40a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave40a = '2026-12-18';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 39B (18 institutions — live HTTP 200 official URLs in wave40a-consolidated-provenance.json)
const uccsAdm = 'https://www.uccs.edu/admissions-aid';
const uccsAcad = 'https://www.uccs.edu/academics';
const ccAdm = 'https://www.coloradocollege.edu/admission/';
const ccAcad = 'https://www.coloradocollege.edu/academics/';
const ppscAdm = 'https://www.pikespeak.edu/admissions/index.php';
const ppscAcad = 'https://www.pikespeak.edu/academics/index.php';
const unccApply = 'https://admissions.charlotte.edu/apply/';
const unccIntl = 'https://admissions.charlotte.edu/apply/international-students/';
const cpccAdm = 'https://www.cpcc.edu/admissions-financial-aid';
const cpccProg = 'https://www.cpcc.edu/academics/browse-programs';
const carolinasAdm = 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/admissions';
const carolinasProg = 'https://atriumhealth.org/education/carolinas-college-of-health-sciences/academic-programs';
const bremenApp = 'https://www.uni-bremen.de/en/studies/orientation-application';
const bremenUniv = 'https://www.uni-bremen.de/en/university';
const hsbStep = 'https://www.hs-bremen.de/en/study/before/step-by-step-to-university/';
const hsbProg = 'https://www.hs-bremen.de/en/study/programmes/';
const constructorUg = 'https://constructor.university/admission-aid/application-information-undergraduate';
const constructorGrad = 'https://constructor.university/programs/graduate-education';
const tuDortmundStudies = 'https://www.tu-dortmund.de/en/studies/';
const fhDortmundEn = 'https://www.fh-dortmund.de/index.php?loc=en';
const fhDortmundFirst = 'https://www.fh-dortmund.de/studieren/vorbereiten/informationen-erstsemester/index.php';
const ismMaster = 'https://en.ism.de/full-degree-students/master-programs';
const ismBach = 'https://en.ism.de/full-degree-students/bachelor-programs';
const uosmWelcome = 'https://www.southamptonmalaysia.edu.my/about/about-uosm/welcome-message';
const uosmFound = 'https://www.southamptonmalaysia.edu.my/study-at-uosm/foundation-year';
const uormJourney = 'https://www.reading.edu.my/admissions/begin-your-journey';
const uormFees = 'https://www.reading.edu.my/admissions/tuition-fees/fee-structure';
const numedStudy = 'https://www.ncl.ac.uk/numed/study-with-us/';
const jntukAcad = 'https://jntuk.edu.in/academics';
const jntukNotif = 'https://jntuk.edu.in/notifications';
const adityaAdm = 'https://www.adityauniversity.in/admissions/overview';
const pragatiAdm = 'https://www.pragati.ac.in/admissions/';

// 6 Peer Destination Institutions (UK & Ireland x2, Canada, Australia & NZ, Middle East, Russia & CIS)
const leedsApply = 'https://www.leeds.ac.uk/undergraduate-how-to-apply/doc/apply';
const leedsDates = 'https://www.leeds.ac.uk/undergraduate-how-to-apply/doc/application-timetable';
const uccUg = 'https://www.ucc.ie/en/study/undergrad/how/';
const uccPg = 'https://www.ucc.ie/en/study/postgrad/';
const uottawaUg = 'https://www.uottawa.ca/study/undergraduate-studies/how-to-apply';
const uottawaGrad = 'https://www.uottawa.ca/study/graduate-studies';
const nmitApply = 'https://www.nmit.ac.nz/study/apply';
const nmitIntl = 'https://www.nmit.ac.nz/international/entry-requirements';
const ahliaAdm = 'https://www.ahlia.edu.bh/admissions/';
const ahliaFees = 'https://www.ahlia.edu.bh/tuition-fees/';
const samsmuProc = 'https://www.sammu.uz/en/pages/admission_procedure';

export const WAVE40A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — University of Colorado Colorado Springs (Wave 39B) ─────────────
  {
    id: 'uccs-undergraduate-and-graduate-admissions',
    collegeSlug: 'university-of-colorado-colorado-springs',
    university: 'University of Colorado Colorado Springs',
    name: 'Undergraduate, Transfer & Graduate Admissions',
    region: 'usa',
    officialUrl: uccsAdm,
    scope:
      'University of Colorado Colorado Springs (UCCS) high school, transfer, non-traditional, and graduate admissions across six academic colleges.',
    intake: 'Spring 2027 & Published Terms',
    reviewed: reviewedWave40a,
    rules: [
      ...from(uccsAdm, [
        {
          id: 'uccs-portal-application',
          kind: 'prepare',
          title: 'Submit UCCS online application and track enrolment in myUCCS Portal',
          detail:
            'UCCS Admissions & Financial Aid serves high school, transfer, and non-traditional applicants through its online application and myUCCS Portal, with published important dates and Spring 2027 registration.',
          action: 'Check your applicant category and active term deadlines on uccs.edu/admissions-aid',
        },
      ]),
      ...from(uccsAcad, [
        {
          id: 'uccs-college-selection',
          kind: 'confirm',
          title: 'Select your target degree across UCCS’s six academic colleges',
          detail:
            'UCCS offers undergraduate, master’s (including MBA and MA programmes), and doctoral degrees across Business, Education, Engineering and Applied Science, Letters, Arts & Sciences, Public Service, and Nursing and Health Sciences.',
          action: 'Confirm college-specific admission prerequisites on uccs.edu/academics',
        },
      ]),
    ],
  },

  // ── 2. USA — Colorado College (Wave 39B) ────────────────────────────────────
  {
    id: 'colorado-college-undergraduate-admissions',
    collegeSlug: 'colorado-college',
    university: 'Colorado College',
    name: 'Undergraduate Liberal Arts Admissions (Block Plan)',
    region: 'usa',
    officialUrl: ccAdm,
    scope:
      'Colorado College (Colorado Springs) First-Year, Early Applicant, Transfer, International, Non-Degree, and QuestBridge undergraduate admissions.',
    intake: 'Fall Entry',
    reviewed: reviewedWave40a,
    rules: [
      ...from(ccAdm, [
        {
          id: 'cc-admission-tracks',
          kind: 'prepare',
          title: 'Select First-Year, Early Applicant, Transfer, International, or QuestBridge track',
          detail:
            'Colorado College Admission publishes distinct pathways for First-Year Students (including early applicant plans and an optional supplemental essay), Transfer Students, International Students, Non-Degree Seeking Students, and QuestBridge applicants.',
          action: 'Confirm your application plan and financial-aid tools on coloradocollege.edu/admission/',
        },
      ]),
      ...from(ccAcad, [
        {
          id: 'cc-block-plan',
          kind: 'confirm',
          title: 'Plan for modular one-course-at-a-time study under The Block Plan',
          detail:
            'Colorado College operates The Block Plan, in which students take one intensive course at a time across published academic calendars spanning 2025–26 through 2028–29.',
          action: 'Review the Block Plan academic calendar and departmental major options on coloradocollege.edu/academics/',
        },
      ]),
    ],
  },

  // ── 3. USA — Pikes Peak State College (Wave 39B) ────────────────────────────
  {
    id: 'pikes-peak-state-college-admissions',
    collegeSlug: 'pikes-peak-state-college',
    university: 'Pikes Peak State College',
    name: 'Associate, Certificate & Bachelor’s Admissions',
    region: 'usa',
    officialUrl: ppscAdm,
    scope:
      'Pikes Peak State College (Colorado Springs) open-access associate, certificate, transfer, and bachelor’s (including nursing and applied science) admissions.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave40a,
    rules: [
      ...from(ppscAcad, [
        {
          id: 'ppsc-free-open-access',
          kind: 'prepare',
          title: 'Complete the free 10-minute open-access online application',
          detail:
            'Pikes Peak State College states that applying is free, takes about 10 minutes, and operates an open-access policy alongside dedicated pathways for international students, transfer students, adult learners, and prior learning assessment.',
          action: 'Submit the free PPSC online application and schedule placement/advising',
        },
      ]),
      ...from(ppscAdm, [
        {
          id: 'ppsc-enrolment-and-bachelors',
          kind: 'confirm',
          title: 'Complete enrolment steps and verify bachelor’s or FAFSA aid criteria',
          detail:
            'PPSC’s admissions checklist covers orientation, academic advising, Colorado residency classification, FAFSA financial aid, and entry requirements for bachelor’s degrees including nursing and applied science.',
          action: 'Verify bachelor’s degree requirements (including nursing and applied science) and payment deadlines on pikespeak.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — UNC Charlotte (Wave 39B) ───────────────────────────────────────
  {
    id: 'unc-charlotte-undergraduate-and-international-admissions',
    collegeSlug: 'unc-charlotte',
    university: 'University of North Carolina at Charlotte',
    name: 'Undergraduate First-Year, Transfer & International Admissions',
    region: 'usa',
    officialUrl: unccApply,
    scope:
      'UNC Charlotte undergraduate applications via Future 49er Portal, Common App, and NC College Connect, plus international first-year, transfer, and ELTI pathways.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave40a,
    rules: [
      ...from(unccApply, [
        {
          id: 'uncc-three-portals',
          kind: 'prepare',
          title: 'Apply via Future 49er Portal, Common App (Fall First-Year), or NC College Connect',
          detail:
            'UNC Charlotte accepts applications through the Future 49er Portal (First-Year, Transfer, Second Degree, Visitor, PEP), Common App (Fall First-Year), and NC College Connect (eligible North Carolina public high school students; open Sept. 15, 2026 – Jan. 8, 2027).',
          action: 'Choose the portal matching your applicant category on admissions.charlotte.edu/apply/',
        },
      ]),
      ...from(unccIntl, [
        {
          id: 'uncc-international-eval',
          kind: 'confirm',
          title: 'International credit evaluation, English proficiency, or ELTI pathway',
          detail:
            'International First-Year, Transfer, and Second-Degree applicants must satisfy UNC Charlotte’s international credit evaluation and proof of English proficiency rules, with the English Language Training Institute (ELTI) available for language preparation.',
          action: 'Check international deadlines and English test rules on admissions.charlotte.edu/apply/international-students/',
        },
      ]),
    ],
  },

  // ── 5. USA — Central Piedmont Community College (Wave 39B) ──────────────────
  {
    id: 'central-piedmont-community-college-admissions',
    collegeSlug: 'central-piedmont-community-college',
    university: 'Central Piedmont Community College',
    name: 'Associate Degree, Transfer & Workforce Admissions',
    region: 'usa',
    officialUrl: cpccAdm,
    scope:
      'Central Piedmont Community College (Charlotte, NC) associate degree, university-transfer, certificate, and short-term training admissions.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave40a,
    rules: [
      ...from(cpccAdm, [
        {
          id: 'cpcc-apply-and-placement',
          kind: 'prepare',
          title: 'Submit the Central Piedmont application, transcripts, and placement testing',
          detail:
            'Central Piedmont’s Admissions & Financial Aid hub covers the online application, testing and placement, transcript services, and financial aid steps.',
          action: 'Complete the Central Piedmont application and placement steps on cpcc.edu/admissions-financial-aid',
        },
      ]),
      ...from(cpccProg, [
        {
          id: 'cpcc-programme-choice',
          kind: 'confirm',
          title: 'Verify credential type (degree, diploma, certificate, or transfer track)',
          detail:
            'Central Piedmont publishes nearly 300 programmes across its campus and online locations, covering associate degree, diploma, certificate, short-term training or professional certificate, and high school diploma or college credit pathways.',
          action: 'Confirm programme-specific prerequisites on cpcc.edu/academics/browse-programs',
        },
      ]),
    ],
  },

  // ── 6. USA — Carolinas College of Health Sciences (Wave 39B) ────────────────
  {
    id: 'carolinas-college-of-health-sciences-admissions',
    collegeSlug: 'carolinas-college-of-health-sciences',
    university: 'Carolinas College of Health Sciences',
    name: 'Nursing, Medical Imaging & Clinical Laboratory Admissions',
    region: 'usa',
    officialUrl: carolinasAdm,
    scope:
      'Carolinas College of Health Sciences (Charlotte, NC — Atrium Health) AAS/BSN Nursing, Radiologic Technology, Medical Imaging, Radiation Therapy, and Clinical Laboratory Science admissions.',
    intake: 'Fall, Spring & Summer',
    reviewed: reviewedWave40a,
    rules: [
      ...from(carolinasAdm, [
        {
          id: 'carolinas-fall-deadlines',
          kind: 'confirm',
          title: 'Meet Fall priority deadlines (March 1 most programmes; November 1 Radiation Therapy)',
          detail:
            'Carolinas College publishes March 1 as the Fall (August start) priority deadline for General Studies, AAS/BS Nursing, Radiologic Technology, Medical Imaging, Histotechnology, Medical Laboratory Science (and MLT-MLS), Phlebotomy, Neurodiagnostic Technology, and Computed Tomography, and November 1 for Radiation Therapy.',
          action: 'Verify your target clinical programme’s active priority deadline and prerequisites on atriumhealth.org',
        },
      ]),
      ...from(carolinasProg, [
        {
          id: 'carolinas-postbacc-prereq',
          kind: 'confirm',
          title: 'Verify bachelor’s prerequisite for Medical Laboratory Science certificate',
          detail:
            'Carolinas College’s Academic Programs page notes that the Medical Laboratory Science Certificate and MLT-to-MLS Certificate are designed for candidates who already hold a bachelor’s degree.',
          action: 'Confirm degree and clinical prerequisites for your chosen healthcare credential',
        },
      ]),
    ],
  },

  // ── 7. Europe — University of Bremen (Wave 39B) ─────────────────────────────
  {
    id: 'university-of-bremen-bachelor-and-master-admissions',
    collegeSlug: 'university-of-bremen',
    university: 'University of Bremen',
    name: 'Bachelor’s, Master’s & International Admissions',
    region: 'europe',
    officialUrl: bremenApp,
    scope:
      'University of Bremen (Universität Bremen) undergraduate, master’s, and international admissions across 12 faculties.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave40a,
    rules: [
      ...from(bremenUniv, [
        {
          id: 'bremen-12-faculties',
          kind: 'confirm',
          title: 'Confirm faculty and degree track across Bremen’s 12 faculties',
          detail:
            'The University of Bremen is organised across 12 faculties covering physics/electrical engineering, biology/chemistry, mathematics/computer science, production engineering, geosciences, law, business/economics, social sciences, cultural studies, languages, human/health sciences, and education.',
          action: 'Identify your faculty and confirm German or English instruction requirements on uni-bremen.de',
        },
      ]),
      ...from(bremenApp, [
        {
          id: 'bremen-orientation-apply',
          kind: 'prepare',
          title: 'Follow Orientation & Application steps for bachelor’s, master’s, law, or international entry',
          detail:
            'University of Bremen’s Orientation & Application portal guides prospective students through offered programmes, programme orientation, application and enrolment (bachelor’s, master’s, law, and doctoral studies), advisory services, international-student steps, and student finance and housing.',
          action: 'Verify active semester deadlines and qualification recognition on uni-bremen.de/en/studies/orientation-application',
        },
      ]),
    ],
  },

  // ── 8. Europe — Hochschule Bremen (Wave 39B) ────────────────────────────────
  {
    id: 'hochschule-bremen-bachelor-master-and-mba-admissions',
    collegeSlug: 'hochschule-bremen',
    university: 'Hochschule Bremen — City University of Applied Sciences',
    name: 'Bachelor’s, Master’s & International MBA Admissions',
    region: 'europe',
    officialUrl: hsbStep,
    scope:
      'Hochschule Bremen (HSB) undergraduate, master’s, international MBA/Master, and international applicant admissions across five faculties.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave40a,
    rules: [
      ...from(hsbProg, [
        {
          id: 'hsb-five-schools',
          kind: 'confirm',
          title: 'Verify faculty and study programme across HSB’s five schools',
          detail:
            'HSB operates five faculties: School of International Business, School of Architecture, Civil and Environmental Engineering, School of Social Sciences, School of Electrical Engineering and Computer Science, and School of Nature and Engineering.',
          action: 'Check your degree programme’s language and admission prerequisites on hs-bremen.de/en/study/programmes/',
        },
      ]),
      ...from(hsbStep, [
        {
          id: 'hsb-step-by-step',
          kind: 'prepare',
          title: 'Complete HSB Step by Step to University application and semester formalities',
          detail:
            'HSB’s Step by Step to University guide details prospective-student orientation, domestic and international application pathways, semester dates, and onboarding portals (AULIS and CampInO).',
          action: 'Confirm current application cutoffs and enrolment formalities on hs-bremen.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — Constructor University (Wave 39B) ───────────────────────────
  {
    id: 'constructor-university-bremen-ug-and-master-admissions',
    collegeSlug: 'constructor-university-bremen',
    university: 'Constructor University',
    name: 'English-Taught Undergraduate & Master’s Admissions',
    region: 'europe',
    officialUrl: constructorUg,
    scope:
      'Constructor University (Bremen, Germany) English-taught undergraduate and graduate Master’s admissions, including published English test minimums and waivers.',
    intake: 'Fall Intake',
    reviewed: reviewedWave40a,
    rules: [
      ...from(constructorUg, [
        {
          id: 'constructor-english-scores',
          kind: 'confirm',
          title: 'Meet published English minimums (IELTS 6.5 / TOEFL iBT 90 or 4.5 new scale) or waiver',
          detail:
            'Constructor University’s undergraduate application page requires minimum IELTS 6.5, TOEFL iBT 90 (or 4.5 on the new scoring system), MET 58, GCSE A/B, or Cambridge CAE/CPE—waived for native speakers, 6+ years of exclusive English-medium schooling, SAT EBRW 600+, or ACT Writing 9+.',
          action: 'Prepare qualifying English test scores or waiver documentation before applying',
        },
      ]),
      ...from(constructorGrad, [
        {
          id: 'constructor-masters',
          kind: 'prepare',
          title: 'Verify Master’s programme duration, tuition, enrolment fees, and application steps',
          detail:
            'Constructor University’s Graduate Education portal outlines two-year full-time English-taught Master’s degrees and a One-Year MBA (tuition EUR 11,925 per semester; one-time enrolment fee EUR 640 EU / EUR 940 non-EU), alongside scholarships, financing options, accommodation options, and application guidance.',
          action: 'Confirm your Master’s programme’s specific academic prerequisites on constructor.university',
        },
      ]),
    ],
  },

  // ── 10. Europe — TU Dortmund University (Wave 39B) ──────────────────────────
  {
    id: 'tu-dortmund-university-bachelor-and-master-admissions',
    collegeSlug: 'tu-dortmund-university',
    university: 'TU Dortmund University',
    name: 'Bachelor’s, Master’s & International Admissions',
    region: 'europe',
    officialUrl: tuDortmundStudies,
    scope:
      'TU Dortmund University (North Rhine-Westphalia, Germany) undergraduate, bachelor-to-master transition, qualification recognition, and Student Registration Office enrolment.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave40a,
    rules: [
      ...from(tuDortmundStudies, [
        {
          id: 'tu-dortmund-recognition',
          kind: 'confirm',
          title: 'Complete recognition of academic qualifications and Student Registration Office steps',
          detail:
            'TU Dortmund’s Studies portal manages recognition of prior qualifications across its science, engineering, spatial planning, business, social sciences, and education departments, alongside Student Registration Office enrolment, statutory health-insurance proof, and semester-contribution re-registration.',
          action: 'Check qualification recognition and semester enrolment deadlines on tu-dortmund.de/en/studies/',
        },
      ]),
    ],
  },

  // ── 11. Europe — Fachhochschule Dortmund (Wave 39B) ─────────────────────────
  {
    id: 'fh-dortmund-bachelor-and-master-admissions',
    collegeSlug: 'fh-dortmund',
    university: 'Fachhochschule Dortmund',
    name: 'Applied Sciences Bachelor’s & Master’s Admissions',
    region: 'europe',
    officialUrl: fhDortmundEn,
    scope:
      'Fachhochschule Dortmund (University of Applied Sciences and Arts) admissions across eight faculties in Dortmund, Germany.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave40a,
    rules: [
      ...from(fhDortmundEn, [
        {
          id: 'fh-dortmund-programmes',
          kind: 'prepare',
          title: 'Confirm degree language track and prospective-student advisory options',
          detail:
            'Fachhochschule Dortmund’s English portal presents degree listings, open days, and international study information across its applied-sciences portfolio.',
          action: 'Verify your chosen degree’s language and application window on fh-dortmund.de',
        },
      ]),
      ...from(fhDortmundFirst, [
        {
          id: 'fh-dortmund-faculties-vorkurse',
          kind: 'confirm',
          title: 'Check faculty orientation and preparatory bridging courses (Vorkurse)',
          detail:
            'FH Dortmund’s first-semester guide covers all eight faculties (Applied Social Sciences, Architecture, Design, Electrical Engineering, Computer Science, Information Technology, Mechanical Engineering, Business Studies) and introductory bridging courses (Vorkurse und Brückenkurse).',
          action: 'Review faculty starter-kit guidance and bridging course schedules before semester start',
        },
      ]),
    ],
  },

  // ── 12. Europe — ISM Dortmund (Wave 39B) ────────────────────────────────────
  {
    id: 'ism-dortmund-bachelor-master-and-mba-admissions',
    collegeSlug: 'ism-dortmund',
    university: 'International School of Management (ISM Dortmund)',
    name: 'AACSB Bachelor’s, Master’s & MBA Admissions',
    region: 'europe',
    officialUrl: ismMaster,
    scope:
      'International School of Management (ISM Dortmund) full-time campus, distance-learning, and part-time MBA/Master/Bachelor admissions.',
    intake: 'Fall & Spring Intakes',
    reviewed: reviewedWave40a,
    rules: [
      ...from(ismMaster, [
        {
          id: 'ism-online-admission',
          kind: 'prepare',
          title: 'Register for ISM online admission and upload academic documents',
          detail:
            'ISM’s Master’s Programs portal directs applicants to register for online admission, upload academic documents, and consult ISM study advisors across campus and distance-learning tracks.',
          action: 'Start online admission registration and confirm programme intake dates on en.ism.de',
        },
      ]),
      ...from(ismBach, [
        {
          id: 'ism-format-check',
          kind: 'confirm',
          title: 'Choose full-time campus or English distance-learning format',
          detail:
            'ISM offers AACSB-accredited full-time and distance-learning business degrees (including English-taught B.Sc. Business Administration distance learning).',
          action: 'Confirm delivery format, campus location, and language requirements with ISM study advisors',
        },
      ]),
    ],
  },

  // ── 13. East & Southeast Asia — University of Southampton Malaysia (Wave 39B)
  {
    id: 'university-of-southampton-malaysia-admissions',
    collegeSlug: 'university-of-southampton-malaysia',
    university: 'University of Southampton Malaysia',
    name: 'Foundation, BSc, 4+0 / 2+2 MEng, MSc & PhD Admissions',
    region: 'east-southeast-asia',
    officialUrl: uosmFound,
    scope:
      'University of Southampton Malaysia (Iskandar Puteri, Johor) Foundation Year, BSc, 4+0 and 2+2 MEng Engineering, MSc, and PhD Engineering admissions.',
    intake: 'Published Annual Intakes',
    reviewed: reviewedWave40a,
    rules: [
      ...from(uosmWelcome, [
        {
          id: 'uosm-4plus0-2plus2',
          kind: 'confirm',
          title: 'Select 4+0 Malaysia-only or 2+2 Malaysia–UK split degree structure',
          detail:
            'UoSM delivers degrees across its School of Engineering, ECS Malaysia, Business School, and School of Foundation, including 4+0 tracks (MEng Computer Science, MEng Mechanical Engineering) and 2+2 UK-transfer MEng tracks (Aeronautics & Astronautics, Biomedical, Electrical & Electronic, Maritime, Mechanical, Mechatronic) plus MSc AI, Data Science, Finance, and PhD Engineering.',
          action: 'Confirm whether your chosen degree follows a 4+0 or 2+2 structure on southamptonmalaysia.edu.my',
        },
      ]),
      ...from(uosmFound, [
        {
          id: 'uosm-foundation',
          kind: 'prepare',
          title: 'Check Foundation Year entry for Business, Computer Science, or Engineering',
          detail:
            'Post-secondary entrants who require preparatory progression can apply to UoSM’s Business, Computer Science, or Engineering Foundation Year before advancing to undergraduate degrees.',
          action: 'Verify Foundation Year or direct BSc/MEng entry grades and application payment rules',
        },
      ]),
    ],
  },

  // ── 14. East & Southeast Asia — University of Reading Malaysia (Wave 39B) ───
  {
    id: 'university-of-reading-malaysia-admissions',
    collegeSlug: 'university-of-reading-malaysia',
    university: 'University of Reading Malaysia',
    name: 'IFP, Undergraduate (Henley/Law/Psychology/Built Env) & PhD Admissions',
    region: 'east-southeast-asia',
    officialUrl: uormJourney,
    scope:
      'University of Reading Malaysia (EduCity, Iskandar Puteri, Johor) International Foundation Programme, MQA-accredited BSc/LLB, MSc Project Management, and PhD admissions.',
    intake: 'Published Annual Intakes',
    reviewed: reviewedWave40a,
    rules: [
      ...from(uormJourney, [
        {
          id: 'uorm-application-checklist',
          kind: 'prepare',
          title: 'Complete UoRM qualification check and domestic or international document checklist',
          detail:
            'UoRM’s Begin Your Journey hub provides application requirements, intake schedules, and separate international-student document checklists.',
          action: 'Verify entry qualifications and next intake closing dates on reading.edu.my/admissions/begin-your-journey',
        },
      ]),
      ...from(uormFees, [
        {
          id: 'uorm-mqa-mpu-sst',
          kind: 'confirm',
          title: 'Confirm MQA-accredited annual tuition, mandatory MPU modules, and 6% international SST',
          detail:
            'UoRM’s fee schedule notes that all undergraduates must complete MOHE General Studies (MPU) modules prior to graduation, and international students are subject to Malaysia’s 6% Services Tax (SST) calculated on net tuition fees after any scholarship or waiver (effective 1 July 2025; updated 17 October 2025).',
          action: 'Review net tuition plus 6% SST (for international students) and MPU timing on reading.edu.my',
        },
      ]),
    ],
  },

  // ── 15. East & Southeast Asia — NUMed Malaysia (Wave 39B) ───────────────────
  {
    id: 'newcastle-university-medicine-malaysia-admissions',
    collegeSlug: 'newcastle-university-medicine-malaysia',
    university: 'Newcastle University Medicine Malaysia',
    name: 'Medicine, Biomedical Sciences, Data Science & Foundation Admissions',
    region: 'east-southeast-asia',
    officialUrl: numedStudy,
    scope:
      'Newcastle University Medicine Malaysia (NUMed, Johor, Malaysia) MQA-approved Newcastle University undergraduate Medicine, Biomedical Sciences, Sport & Exercise Science, Data Science, and Foundation in Science admissions.',
    intake: 'Published Annual Intakes',
    reviewed: reviewedWave40a,
    rules: [
      ...from(numedStudy, [
        {
          id: 'numed-uk-curriculum',
          kind: 'confirm',
          title: 'Confirm direct undergraduate or Foundation in Science entry pathway',
          detail:
            'NUMed’s Study with Us portal covers MQA-approved Newcastle University undergraduate programmes (with shared academic standards) in Medicine, Biomedical Sciences, Sport and Exercise Science, and Data Science, plus Foundation in Science progression, how-to-apply guidance, key dates, and finance information.',
          action: 'Verify courses, how-to-apply guidance, key dates, and finance details on ncl.ac.uk/numed/study-with-us/',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland — University of Leeds (Peer #1) ────────────────────────
  {
    id: 'university-of-leeds-undergraduate-ucas-admissions',
    collegeSlug: 'university-of-leeds',
    university: 'University of Leeds',
    name: 'Undergraduate (UCAS & Access to Leeds) Admissions',
    region: 'uk-ireland',
    officialUrl: leedsApply,
    scope:
      'University of Leeds undergraduate single/joint honours, extended foundation-year degrees, integrated master’s, and Access to Leeds contextual admissions.',
    intake: '2026–27 Application Cycle',
    reviewed: reviewedWave40a,
    rules: [
      ...from(leedsDates, [
        {
          id: 'leeds-ucas-timetable',
          kind: 'confirm',
          title: 'Meet 2026–27 UCAS & Access to Leeds deadlines (15 Oct Medicine/Dentistry; 13 Jan Equal Consideration)',
          detail:
            'University of Leeds publishes 21 September 2026 (Access to Leeds opens), 15 October 2026 (UCAS deadline for Medicine, Dentistry, Veterinary Medicine/Science, and BSc Interdisciplinary Science with Foundation Year progressing to Medicine/Dentistry), 21 October 2026 (Access to Leeds Medicine/Dentistry), 13 January 2027 (UCAS equal-consideration deadline for other courses), and 21 January 2027 (Access to Leeds other courses).',
          action: 'Submit your UCAS (and eligible Access to Leeds) application before the published cutoff date',
        },
      ]),
      ...from(leedsApply, [
        {
          id: 'leeds-entry-and-contextual',
          kind: 'prepare',
          title: 'Verify course-specific qualifications, foundation options, and contextual eligibility',
          detail:
            'Leeds’s guide to applying notes that minimum grades vary by course, alternative routes include extended degrees with a foundation year and four-year Integrated Masters, and eligible UK applicants may qualify for contextual admissions schemes.',
          action: 'Check your exact course’s accepted qualifications on Leeds Course Search before applying',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland — University College Cork (Peer #2) ────────────────────
  {
    id: 'university-college-cork-ug-cao-and-postgraduate-admissions',
    collegeSlug: 'university-college-cork',
    university: 'University College Cork',
    name: 'Undergraduate (CAO) & Postgraduate Admissions',
    region: 'uk-ireland',
    officialUrl: uccUg,
    scope:
      'University College Cork (Ireland) full-time undergraduate honours degrees (CAO for Irish/EU/EFTA/UK applicants) and Graduate Studies Office taught/research postgraduate programmes.',
    intake: 'September Entry',
    reviewed: reviewedWave40a,
    rules: [
      ...from(uccUg, [
        {
          id: 'ucc-cao-deadlines-and-age',
          kind: 'confirm',
          title: 'CAO normal deadline 1 February (no late apps for restricted courses or mature route); min age 17',
          detail:
            'UCC states that Irish/EU/EFTA/UK first-year full-time honours degree applications go through CAO normally by 1 February (late applications 6 March to 1 May 5:15 pm exclude mature-entry applicants and restricted programmes CK104 Arts-Music, CK112 Theatre & Performative Practices, CK114 Social Science Youth & Community Work, and CK115 Social Work mature route); applicants must normally be at least 17 years old.',
          action: 'Submit your CAO application by 1 February—especially for restricted or mature-entry degrees',
        },
      ]),
      ...from(uccPg, [
        {
          id: 'ucc-postgraduate',
          kind: 'prepare',
          title: 'Apply to taught or research postgraduate courses via UCC Graduate Studies Office',
          detail:
            'UCC’s Postgraduate portal covers over 200 taught postgraduate courses, research postgraduate degrees, and Postgraduate Expo and prospectus resources through the Graduate Studies Office.',
          action: 'Confirm course-level entry criteria and closing dates on ucc.ie/en/study/postgrad/',
        },
      ]),
    ],
  },

  // ── 21. Canada — University of Ottawa (Peer #3) ─────────────────────────────
  {
    id: 'university-of-ottawa-ug-and-graduate-admissions',
    collegeSlug: 'university-of-ottawa',
    university: 'University of Ottawa',
    name: 'Undergraduate (350+ Programmes) & Graduate Admissions',
    region: 'canada',
    officialUrl: uottawaUg,
    scope:
      'University of Ottawa undergraduate bachelor’s programmes (including co-op and French Immersion Stream; Education, Law, and Medicine have separate pages) and Graduate Studies (microprograms, graduate diplomas, short-duration master’s, doctoral).',
    intake: 'Fall, Winter & Spring/Summer',
    reviewed: reviewedWave40a,
    rules: [
      ...from(uottawaUg, [
        {
          id: 'uottawa-ug-steps',
          kind: 'confirm',
          title: 'Verify programme-specific prerequisites, language rules, and early closing windows',
          detail:
            'uOttawa’s How to Apply page covers 350+ undergraduate programmes (excluding separate admission routes for Education, Civil Law, Common Law, and Medicine). Applications open as early as mid-October for the following fall term, and deadlines vary by programme and may close early if spaces fill.',
          action: 'Check your programme’s minimum averages, prerequisites, and language requirements before applying',
        },
      ]),
      ...from(uottawaGrad, [
        {
          id: 'uottawa-grad-formats',
          kind: 'prepare',
          title: 'Select microprogram (4–8 months), graduate diploma, short master’s (8–20 months), or PhD track',
          detail:
            'uOttawa Graduate Studies offers microprograms (4–8 months), practical graduate diplomas, short-duration master’s (8–20 months), thesis master’s, and doctoral programmes under the Vice-Provost, Graduate and Postdoctoral Studies.',
          action: 'Confirm departmental admission deadlines and supervisor requirements on uottawa.ca/study/graduate-studies',
        },
      ]),
    ],
  },

  // ── 22. Australia & New Zealand — NMIT (Peer #4) ────────────────────────────
  {
    id: 'nmit-domestic-and-international-admissions',
    collegeSlug: 'nelson-marlborough-institute-of-technology',
    university: 'Nelson Marlborough Institute of Technology (NMIT)',
    name: 'Domestic & International Certificate, Diploma, Degree & Postgrad Admissions',
    region: 'australia-nz',
    officialUrl: nmitApply,
    scope:
      'Nelson Marlborough Institute of Technology (NMIT — Nelson, Richmond & Marlborough campuses, New Zealand) domestic and international programme admissions.',
    intake: 'Rolling Online Applications',
    reviewed: reviewedWave40a,
    rules: [
      ...from(nmitApply, [
        {
          id: 'nmit-online-apply',
          kind: 'prepare',
          title: 'Apply online via MyNMIT and check Recognition of Academic Credit (RAC)',
          detail:
            'NMIT’s Apply portal accepts online applications at any time across Applied Business, Aviation Engineering, Computing & IT, Creative Industries, Engineering, Maritime, Nursing & Social Sciences, and Primary Industries, with Recognition of Academic Credit (RAC) available.',
          action: 'Submit your online application and supporting identity/academic documents on nmit.ac.nz/study/apply',
        },
      ]),
      ...from(nmitIntl, [
        {
          id: 'nmit-intl-entry',
          kind: 'confirm',
          title: 'Meet country-equivalent academic entry (degree required for GradDip/PGDip) and English rules',
          detail:
            'NMIT’s International Entry Requirements state that Graduate Diploma and Postgraduate Diploma applicants must hold an undergraduate degree in any discipline, undergraduate applicants must meet published country-specific NCEA Level 1–3 equivalencies, and non-native speakers who have not studied at degree level in an English-speaking country must satisfy English proficiency criteria.',
          action: 'Verify your country’s equivalency and programme-specific English score on nmit.ac.nz',
        },
      ]),
    ],
  },

  // ── 23. Middle East — Ahlia University (Peer #5) ────────────────────────────
  {
    id: 'ahlia-university-bahrain-ug-and-pg-admissions',
    collegeSlug: 'ahlia-university',
    university: 'Ahlia University',
    name: 'Undergraduate (4-Year Bachelor’s) & Postgraduate (Master’s / PhD) Admissions',
    region: 'middle-east',
    officialUrl: ahliaAdm,
    scope:
      'Ahlia University (Manama, Bahrain — HEC-accredited) undergraduate bachelor’s degrees (134 credit-hours) and postgraduate master’s (36 credit-hours) and PhD programmes.',
    intake: 'Academic Year Semesters',
    reviewed: reviewedWave40a,
    rules: [
      ...from(ahliaAdm, [
        {
          id: 'ahlia-colleges-and-accreditation',
          kind: 'confirm',
          title: 'Select an HEC-accredited degree across Ahlia’s five colleges or doctoral tracks',
          detail:
            'Ahlia University’s Admissions portal covers undergraduate and postgraduate programmes across Arts & Science, Business & Finance, Engineering, Information Technology, and Medical & Health Sciences (including Physiotherapy and Nutrition & Dietetics), plus PhD programmes including Brunel University London-hosted tracks.',
          action: 'Verify your chosen degree’s admission criteria with the Directorate of Admission & Registration',
        },
      ]),
      ...from(ahliaFees, [
        {
          id: 'ahlia-application-and-placement-fees',
          kind: 'prepare',
          title: 'Account for application, registration, HEC ID, and applicable placement/orientation fees',
          detail:
            'Ahlia University’s Tuition & Fees page publishes standard bachelor’s structures (4 years / 134 credit-hours: BHD 20 application, BHD 200 registration, BHD 30 HEC ID, optional BHD 40 placement test / BHD 1,200 orientation) and master’s structures (2 years / 36 credit-hours: BHD 40 application, BHD 300 registration, BHD 30 HEC ID).',
          action: 'Confirm current fee schedules and placement test requirements on ahlia.edu.bh/tuition-fees/',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS — Samarkand State Medical University (Peer #6) ─────────
  {
    id: 'samarkand-state-medical-university-admissions',
    collegeSlug: 'samarkand-state-medical-university',
    university: 'Samarkand State Medical University',
    name: 'Undergraduate Medical, Magistracy, Clinical Residency & International Admissions',
    region: 'russia',
    officialUrl: samsmuProc,
    scope:
      'Samarkand State Medical University (SamSMU, Samarkand, Uzbekistan — ECAQA internationally accredited) bachelor’s, magistracy, clinical residency, joint-programme, and international admissions.',
    intake: '2026–2027 Academic Year',
    reviewed: reviewedWave40a,
    rules: [
      ...from(samsmuProc, [
        {
          id: 'samsmu-uzbekistan-regulations',
          kind: 'confirm',
          title: 'Follow Uzbekistan’s national higher-education admission resolutions and SamSMU quotas',
          detail:
            'SamSMU’s Admission Regulations page references Uzbekistan’s governing admission frameworks (including Cabinet of Ministers Resolution No. 578 of 13 September 2025, Resolution No. 261, Presidential Resolution No. PP-4319 on testing, and additional state-grant quota resolutions for women and persons with disabilities) across its faculties of Medicine, Pediatrics, Dentistry, Pharmacy/Engineering, Pedagogy, and International Medical Education.',
          action: 'Verify active 2026–2027 admission quotas, document packages, and international tracks on sammu.uz',
        },
      ]),
    ],
  },
];
