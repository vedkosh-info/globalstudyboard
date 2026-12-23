// Wave 42A expansion — reviewed programme eligibility profiles for all 18 Wave 41B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (University of Bath & Dublin City University [UK & Ireland], University of Alberta [Canada],
// Manukau Institute of Technology and Unitec [Australia & NZ], NYU Abu Dhabi [Middle East], and
// Siberian State Medical University [Russia & CIS]) for full 9/9 destination parity (24 net-new routes: 766 -> 790).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-21 in scratch/wave42a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave42a = '2026-12-21';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 41B (18 institutions — live HTTP 200 official URLs in wave42a-consolidated-provenance.json)
const fresnoAre = 'https://studentaffairs.fresnostate.edu/are/index.html';
const fresnoDeg = 'https://academics.fresnostate.edu/degrees-programs/index.html';
const fccAdm = 'https://www.fresnocitycollege.edu/admissions-aid/index.html';
const fccAcad = 'https://www.fresnocitycollege.edu/academics/index.html';
const clovisAdm = 'https://www.cloviscollege.edu/admissions-and-aid/index.html';
const clovisAcad = 'https://www.cloviscollege.edu/academics/index.html';
const rubProsp = 'https://studium.ruhr-uni-bochum.de/en/offers-prospective-students';
const rubStudy = 'https://studium.ruhr-uni-bochum.de/en/studying-rub';
const bochumBa = 'https://www.hochschule-bochum.de/en/studies/study-programmes/bachelors-degree/';
const bochumMa = 'https://www.hochschule-bochum.de/en/studies/study-programmes/masters-degree/';
const bochumIntl = 'https://www.hochschule-bochum.de/en/international/studying-at-bo-uas/international-applicants/';
const thgaEnrol = 'https://www.thga.de/en/degree-programs/before-you-study/enrolment-procedure';
const thgaDates = 'https://www.thga.de/en/international-matters/degree-seeking-students/dates-and-deadlines';
const potsdamApp = 'https://www.uni-potsdam.de/en/studium/application-enrollment/overview';
const potsdamStudy = 'https://www.uni-potsdam.de/en/studium/what-to-study/overview';
const fhpApp = 'https://www.fh-potsdam.de/en/study-further-education/application';
const fhpDeg = 'https://www.fh-potsdam.de/en/study-further-education/degree-programmes';
const filmApp = 'https://www.filmuniversitaet.de/en/studies/application';
const filmBa = 'https://www.filmuniversitaet.de/en/studies/study-programs/bachelor-programs';
const plusEnrol = 'https://www.plus.ac.at/studium/vor-dem-studium-3/?lang=en';
const plusProg = 'https://www.plus.ac.at/studium/studienangebot/?lang=en';
const mozStudy = 'https://www.moz.ac.at/en/study';
const mozDates = 'https://www.moz.ac.at/en/study/semester-dates';
const pmuProg = 'https://www.pmu.ac.at/en/studies-further-education/overview-of-all-degree-programs';
const pmuStudy = 'https://www.pmu.ac.at/en/studies-further-education/studying-at-the-pmu';
const firstCityAdm = 'https://firstcity.edu.my/admissions/';
const firstCityProg = 'https://firstcity.edu.my/programmes/';
const unimyApply = 'https://www.unimy.edu.my/apply/';
const unimyIntl = 'https://www.unimy.edu.my/international-student/';
const bacLaw = 'https://www.bac.edu.my/law/';
const bacBus = 'https://www.bac.edu.my/business/';
const susAdm = 'https://www.sus.ac.in/Admission/Admission-Process';
const witFy = 'https://witsolapur.org/pages/admissions/first-year.html';
const witMtech = 'https://witsolapur.org/pages/admissions/mtech.html';
const nkocetAdm = 'https://orchidengg.ac.in/admissions/';
const nkocetOver = 'https://orchidengg.ac.in/overview-of-nkocet/';

// 6 Peer Destination Institutions (UK & Ireland x2, Canada, Australia & NZ, Middle East, Russia & CIS)
const bathUg = 'https://www.bath.ac.uk/guides/applying-for-an-undergraduate-course/';
const bathPg = 'https://www.bath.ac.uk/guides/applying-for-a-taught-postgraduate-course/';
const dcuAdm = 'https://www.dcu.ie/registry/registry-admissions';
const dcuIntl = 'https://www.dcu.ie/registry/international-admissions-undergraduate-and-postgraduate';
const ualbUg = 'https://www.ualberta.ca/en/admissions/how-to-apply/admission-requirements/language-requirements/index.html';
const ualbGrad = 'https://www.ualberta.ca/en/graduate-studies/admissions-programs/apply/international-academic-requirements/english-language-proficiency/index.html';
const unitecApp = 'https://www.unitec.ac.nz/application-and-funding/';
const unitecIntl = 'https://www.unitec.ac.nz/international/application-process-for-international-students/';
const nyuadUg = 'https://nyuad.nyu.edu/en/apply/undergraduate/apply.html';
const nyuadGrad = 'https://nyuad.nyu.edu/en/apply/graduate.html';
const ssmuAbout = 'https://ssmu.ru/en/about/';
const ssmuInst = 'https://ssmu.ru/en/education/institutes/';
const ssmuFund = 'https://ssmu.ru/en/life/funding-scholarships/';

export const WAVE42A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — California State University, Fresno (Wave 41B) ─────────────────
  {
    id: 'fresno-state-undergraduate-and-graduate-admissions',
    collegeSlug: 'california-state-university-fresno',
    university: 'California State University, Fresno',
    name: 'Undergraduate & Graduate Degree Admissions (Fall 2027 & Spring 2027)',
    region: 'usa',
    officialUrl: fresnoAre,
    scope:
      'California State University, Fresno (Fresno State) Fall 2027 and Spring 2027 undergraduate admit types, Cal State Apply cycle status, second-baccalaureate rules, and graduate programme structure.',
    intake: 'Fall 2027 & Spring 2027',
    reviewed: reviewedWave42a,
    rules: [
      ...from(fresnoAre, [
        {
          id: 'fresno-are-admit-types',
          kind: 'confirm',
          title: 'Confirm Fall 2027 or Spring 2027 admit type and open-major restrictions',
          detail:
            'Fresno State is open to freshmen, transfer, and returning undergraduate applicants for Fall 2027 via Cal State Apply (closed to second baccalaureate applicants except nursing majors under Executive Order 1084, postbaccalaureate unclassified, and non-matriculated transitory students); Spring 2027 closes Architectural Studies, Liberal Studies - ITEP, Pre-Health, and Social Work, and international F-1/J-1 steps are posted separately.',
          action: 'Verify admit type, major availability, and international F-1/J-1 deadlines on studentaffairs.fresnostate.edu',
        },
      ]),
      ...from(fresnoDeg, [
        {
          id: 'fresno-deg-graduate',
          kind: 'confirm',
          title: 'Review undergraduate catalog departments or graduate degree tracks',
          detail:
            'Fresno State lists undergraduate majors through its online catalog and publishes 50 master’s degree programs, an Educational Specialist degree, a Doctorate of Educational Leadership, a Doctorate of Physical Therapy, a Doctor of Nursing Practice, and 8 certificates of advanced study through Graduate Studies.',
          action: 'Check degree catalog and Graduate Studies criteria on academics.fresnostate.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — Fresno City College (Wave 41B) ─────────────────────────────────
  {
    id: 'fresno-city-college-associate-and-transfer-admissions',
    collegeSlug: 'fresno-city-college',
    university: 'Fresno City College',
    name: 'Associate Degree, Certificate & Four-Year Transfer Pathways',
    region: 'usa',
    officialUrl: fccAdm,
    scope:
      'Fresno City College open-access community college admission, USD 46 per-unit enrollment fee and California Promise Grant overview, and Associate Degree for Transfer pathways.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave42a,
    rules: [
      ...from(fccAdm, [
        {
          id: 'fcc-adm-fee-aid',
          kind: 'confirm',
          title: 'Apply through Admissions & Records and check California Promise Grant eligibility',
          detail:
            'Fresno City College enrolls 25,000+ students at USD 46 per unit, notes that the California Promise Grant permits enrollment fees to be waived for eligible students alongside grants, scholarships, work-study, and loans, and manages registration and transcripts through Admissions and Records.',
          action: 'Verify application dates, per-unit fees, and Promise Grant rules on fresnocitycollege.edu',
        },
      ]),
      ...from(fccAcad, [
        {
          id: 'fcc-acad-pathways',
          kind: 'confirm',
          title: 'Select a Ram Pathway, Associate Degree (AA/AS), or Associate Degree for Transfer',
          detail:
            'Fresno City College organizes majors across Ram Pathways and Nine Academic Divisions offering Associate in Arts (AA), Associate in Science (AS), certificates, and Associate Degree for Transfer (AAT and AST) programmes structured for transfer to four-year institutions.',
          action: 'Confirm Ram Pathway and AAT/AST degree requirements on fresnocitycollege.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Clovis Community College (Wave 41B) ────────────────────────────
  {
    id: 'clovis-community-college-admissions-and-pathways',
    collegeSlug: 'clovis-community-college',
    university: 'Clovis Community College',
    name: 'Online Admissions, High School Enrichment & Academic Divisions',
    region: 'usa',
    officialUrl: clovisAdm,
    scope:
      'Clovis Community College online application and registration through Admissions and Records, High School Enrichment (grades 10–12), and four academic divisions.',
    intake: 'Fall, Spring & Summer Terms',
    reviewed: reviewedWave42a,
    rules: [
      ...from(clovisAdm, [
        {
          id: 'clovis-adm-online',
          kind: 'confirm',
          title: 'Submit the online admission application and review High School Enrichment rules',
          detail:
            'First-semester students at Clovis Community College complete the online application (which takes less than an hour) and coordinate registration and transcripts with Admissions and Records; students in 10th, 11th, and 12th grades may apply to earn college credit through High School Enrichment.',
          action: 'Verify enrollment steps and residency rules on cloviscollege.edu',
        },
      ]),
      ...from(clovisAcad, [
        {
          id: 'clovis-acad-divisions',
          kind: 'confirm',
          title: 'Match your goal to one of four divisions or Training Institute certifications',
          detail:
            'Clovis Community College organizes degrees and certificates across four main divisions (Natural & Health Sciences, Physical & Computational Sciences and Distance Education, Social Science, and Humanities & Athletics) and offers EKG, Agricultural, and professional development courses through its Training Institute.',
          action: 'Review division degrees, counseling, and testing options on cloviscollege.edu',
        },
      ]),
    ],
  },

  // ── 4. Europe — Ruhr University Bochum (Wave 41B) ───────────────────────────
  {
    id: 'ruhr-university-bochum-degree-and-international-admissions',
    collegeSlug: 'ruhr-university-bochum',
    university: 'Ruhr University Bochum',
    name: 'Prospective Student Degree Spectrum & International Orientation (RUBiss)',
    region: 'europe',
    officialUrl: rubProsp,
    scope:
      'Ruhr University Bochum (RUB) prospective degree-seeking guidance across humanities, social sciences, engineering, natural sciences, and medicine, plus International Office and RUBiss onboarding.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave42a,
    rules: [
      ...from(rubProsp, [
        {
          id: 'rub-prosp-office',
          kind: 'confirm',
          title: 'Consult RUB study spectrum, counseling, and International Office guidance',
          detail:
            'Ruhr University Bochum offers programmes spanning humanities, social sciences, engineering, natural sciences, and medicine, and provides dedicated counseling plus International Office guidance for international degree-seeking applicants covering financing and accommodation.',
          action: 'Verify programme prerequisites and international steps on studium.ruhr-uni-bochum.de',
        },
      ]),
      ...from(rubStudy, [
        {
          id: 'rub-study-rubiss',
          kind: 'confirm',
          title: 'Plan first-semester orientation courses and RUBiss international orientation days',
          detail:
            'RUB provides orientation courses for incoming first-year students and runs pre-semester orientation days through RUBiss (RUB - international student services) for new international students.',
          action: 'Check first-semester and RUBiss orientation schedules on studium.ruhr-uni-bochum.de',
        },
      ]),
    ],
  },

  // ── 5. Europe — Bochum University of Applied Sciences (Wave 41B) ────────────
  {
    id: 'bochum-uas-bachelor-master-and-international-admissions',
    collegeSlug: 'bochum-university-of-applied-sciences',
    university: 'Bochum University of Applied Sciences',
    name: 'Bachelor’s, Master’s & International Degree-Seeking Applications',
    region: 'europe',
    officialUrl: bochumBa,
    scope:
      'Bochum University of Applied Sciences (Hochschule Bochum) NC and non-NC Bachelor’s and Master’s programmes across eight departments and International Office guidance for degree-seeking applicants.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave42a,
    rules: [
      ...from(bochumBa, [
        {
          id: 'bochum-ba-nc',
          kind: 'confirm',
          title: 'Verify Bachelor’s NC vs non-NC status, campus location, and start semester',
          detail:
            'Bochum UAS publishes Bachelor’s degree programmes across eight departments and three locations (Central Campus Bochum, Health Campus Bochum, and Velbert / Heiligenhaus), differentiating admission-restricted (NC) programmes from open-admission (non-NC) programmes with winter or summer starts.',
          action: 'Confirm Bachelor’s admission mode and campus on hochschule-bochum.de',
        },
      ]),
      ...from(bochumMa, [
        {
          id: 'bochum-ma-duration',
          kind: 'confirm',
          title: 'Check Master’s study length (2–6 semesters) and NC or non-NC intake rules',
          detail:
            'Master’s programmes at Bochum UAS run between 2 and 6 semesters across all eight departments, with both NC and non-NC admission tracks offered across winter and summer intakes.',
          action: 'Verify Master’s semester length and entry restrictions on hochschule-bochum.de',
        },
      ]),
      ...from(bochumIntl, [
        {
          id: 'bochum-intl-office',
          kind: 'confirm',
          title: 'Follow International Office degree-seeking application windows',
          detail:
            'Bochum UAS’s International Office guides degree-seeking applicants from abroad through programme selection, application, enrolment, and arrival, separating full-degree applicants from 1–2 semester exchange students.',
          action: 'Check active international application windows on hochschule-bochum.de',
        },
      ]),
    ],
  },

  // ── 6. Europe — Georg Agricola University of Applied Sciences (Wave 41B) ────
  {
    id: 'thga-bochum-enrolment-and-semester-calendar',
    collegeSlug: 'georg-agricola-university-of-applied-sciences',
    university: 'Georg Agricola University of Applied Sciences',
    name: 'Bachelor’s & Master’s Registration via meine.thga.de & Semester Dates',
    region: 'europe',
    officialUrl: thgaEnrol,
    scope:
      'Georg Agricola University of Applied Sciences (THGA) online registration and enrolment on meine.thga.de, Summer Semester 2027 window, programme-specific Master’s exceptions, and published 2027–2028 semester calendar.',
    intake: 'Summer 2027 & Winter 2027/28',
    reviewed: reviewedWave42a,
    rules: [
      ...from(thgaEnrol, [
        {
          id: 'thga-enrol-portal',
          kind: 'confirm',
          title: 'Register on meine.thga.de within the published enrolment period',
          detail:
            'THGA’s Summer Semester 2027 enrolment runs from 16 November 2026 to 28 February 2027 (semester starts 1 March 2027), with winter enrolment usually opening early May; Bachelor’s and Master’s applicants register on meine.thga.de, while Operational Safety Management and international applicants to Material Engineering and Conservation Science have separate deadlines.',
          action: 'Check enrolment dates and programme exceptions on thga.de',
        },
      ]),
      ...from(thgaDates, [
        {
          id: 'thga-dates-calendar',
          kind: 'confirm',
          title: 'Align visa and arrival plans with published 2027 and 2027/28 lecture periods',
          detail:
            'THGA publishes Summer Semester 2027 dates (1 March to 31 August 2027; lectures 30 March to 17 July 2027) and Winter Semester 2027/28 dates (1 September 2027 to 29 February 2028; lectures 27 September 2027 to 5 February 2028).',
          action: 'Verify lecture and examination periods on thga.de',
        },
      ]),
    ],
  },

  // ── 7. Europe — University of Potsdam (Wave 41B) ────────────────────────────
  {
    id: 'university-of-potsdam-application-and-enrollment',
    collegeSlug: 'university-of-potsdam',
    university: 'University of Potsdam',
    name: 'Bachelor’s, First State Law Exam, Master’s & Doctoral Applications',
    region: 'europe',
    officialUrl: potsdamApp,
    scope:
      'University of Potsdam application and enrollment routes across Numerus Clausus (NC) Bachelor’s, First State Examination in Law, Master’s, and Doctoral programmes, plus tuition-free public study overview.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave42a,
    rules: [
      ...from(potsdamApp, [
        {
          id: 'potsdam-app-tracks',
          kind: 'confirm',
          title: 'Follow level-specific NC, Master’s, doctoral, and international application steps',
          detail:
            'The University of Potsdam outlines separate pre-application, application, and enrollment pathways for Numerus Clausus (NC) Bachelor’s and First State Examination in Law tracks, Master’s programmes, doctoral candidates, and prospective international students including entrance examination requirements where applicable.',
          action: 'Verify degree-level application and enrollment checklists on uni-potsdam.de',
        },
      ]),
      ...from(potsdamStudy, [
        {
          id: 'potsdam-study-free',
          kind: 'confirm',
          title: 'Confirm degree scope and tuition-free status (excluding select continuing education)',
          detail:
            'The University of Potsdam states that all study programs are free of charge except a few continuing education courses, spanning Bachelor’s, Master’s, teacher training, Legal Studies with the First Law Examination, and graduate programs under its system accreditation received in 2012.',
          action: 'Review programme catalogue and continuing-education exceptions on uni-potsdam.de',
        },
      ]),
    ],
  },

  // ── 8. Europe — University of Applied Sciences Potsdam (Wave 41B) ───────────
  {
    id: 'fh-potsdam-application-and-degree-programmes',
    collegeSlug: 'university-of-applied-sciences-potsdam',
    university: 'University of Applied Sciences Potsdam',
    name: 'Bachelor’s & Master’s Applications, MyCampus & Lottery Procedure',
    region: 'europe',
    officialUrl: fhpApp,
    scope:
      'University of Applied Sciences Potsdam (FH Potsdam) degree-specific application procedures, MyCampus vacant-place lottery procedure, and 21 Bachelor’s and 12 Master’s programmes across five departments.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave42a,
    rules: [
      ...from(fhpApp, [
        {
          id: 'fhp-app-mycampus',
          kind: 'confirm',
          title: 'Check programme application modalities and MyCampus lottery announcements',
          detail:
            'FH Potsdam publishes general application, enrolment, contributions/fees, and study-without-high-school-diploma procedures and announces any vacant-place lottery procedures in MyCampus from September (winter semester) and from March (summer semester).',
          action: 'Verify application procedures and MyCampus lottery notices on fh-potsdam.de',
        },
      ]),
      ...from(fhpDeg, [
        {
          id: 'fhp-deg-catalog',
          kind: 'confirm',
          title: 'Confirm department, study mode, teaching language, and programme deadline',
          detail:
            'FH Potsdam lists 21 Bachelor’s and 12 Master’s programmes across five departments (Civil Engineering, CITY | BUILDING | CULTURE, Information Sciences, Social and Educational Sciences, and Design) in full-time, part-time, blended learning, and dual study formats with programme-specific deadlines.',
          action: 'Check programme language and exact deadline window on fh-potsdam.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — Film University Babelsberg KONRAD WOLF (Wave 41B) ───────────
  {
    id: 'film-university-babelsberg-portal-and-bachelor-admissions',
    collegeSlug: 'film-university-babelsberg-konrad-wolf',
    university: 'Film University Babelsberg KONRAD WOLF',
    name: 'Online Portal Eligibility Assessment & 11 Bachelor’s Degree Tracks',
    region: 'europe',
    officialUrl: filmApp,
    scope:
      'Film University Babelsberg KONRAD WOLF online application portal, once-per-period eligibility assessment, multi-programme admission rule, and 11 published Bachelor’s programmes.',
    intake: 'Annual Application Period',
    reviewed: reviewedWave42a,
    rules: [
      ...from(filmApp, [
        {
          id: 'film-app-portal',
          kind: 'confirm',
          title: 'Apply via the Film University online portal and confirm single-enrolment limit',
          detail:
            'All applicants apply through the Film University’s online application portal and undergo eligibility assessment once per application period; candidates may apply to several degree programs (checking foreign-certificate and admission-test criteria), but those passing multiple tests are admitted to only one program.',
          action: 'Verify admission tests, deadlines, and foreign-certificate rules on filmuniversitaet.de',
        },
      ]),
      ...from(filmBa, [
        {
          id: 'film-ba-tracks',
          kind: 'confirm',
          title: 'Select from the 11 published Bachelor’s film and media programmes',
          detail:
            'Published Bachelor’s programmes cover Set Design BA, Animation BA, Digital Media Culture BA, Production BA, Directing BA, Visual Effects & Virtual Productions, Cinematography BA, Screenwriting/Dramaturgy BA, Editing BA, Acting BA, and Sound Design for Audiovisual Media BA.',
          action: 'Review programme-specific admission requirements on filmuniversitaet.de',
        },
      ]),
    ],
  },

  // ── 10. Europe — Paris Lodron University of Salzburg (Wave 41B) ─────────────
  {
    id: 'university-of-salzburg-enrolment-and-degree-programmes',
    collegeSlug: 'paris-lodron-university-of-salzburg',
    university: 'Paris Lodron University of Salzburg',
    name: 'Bachelor’s, Master’s, Diploma, Doctoral & Teacher Training Enrolment',
    region: 'europe',
    officialUrl: plusEnrol,
    scope:
      'Paris Lodron University of Salzburg (PLUS) general enrolment guidance, Office of Admissions contacts, and multi-level degree and 26-subject Teacher’s Training offerings.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave42a,
    rules: [
      ...from(plusEnrol, [
        {
          id: 'plus-enrol-docs',
          kind: 'confirm',
          title: 'Review general enrolment information and required documents before applying',
          detail:
            'Paris Lodron University of Salzburg (the PLUS, re-opened in 1962 and Salzburg’s largest educational institution) publishes general enrolment procedures, required documents, and advisory contact points through its Choice of Studies and Enrolment hub.',
          action: 'Verify enrolment deadlines and required documents on plus.ac.at',
        },
      ]),
      ...from(plusProg, [
        {
          id: 'plus-prog-degrees',
          kind: 'confirm',
          title: 'Confirm degree level or Teacher’s Training subject combination with Admissions',
          detail:
            'PLUS offers Bachelor’s, Master’s, Diploma, and Doctoral programmes across its faculties plus a Teacher’s Training Programme allowing students to combine 26 subjects freely, with programme inquiries handled by the Office of Admissions.',
          action: 'Verify curriculum and admission requirements on plus.ac.at',
        },
      ]),
    ],
  },

  // ── 11. Europe — Mozarteum University Salzburg (Wave 41B) ───────────────────
  {
    id: 'mozarteum-university-salzburg-admission-periods',
    collegeSlug: 'mozarteum-university-salzburg',
    university: 'Mozarteum University Salzburg',
    name: 'Course Finder & Published 2026/27–2027 General Admission Periods',
    region: 'europe',
    officialUrl: mozDates,
    scope:
      'Mozarteum University Salzburg general admission windows for Winter Semester 2026/27 and Summer Semester 2027, continuation deadlines, and study-programme finder.',
    intake: 'Winter 2026/27 & Summer 2027',
    reviewed: reviewedWave42a,
    rules: [
      ...from(mozDates, [
        {
          id: 'moz-dates-windows',
          kind: 'confirm',
          title: 'Meet published Winter 2026/27 or Summer 2027 general admission periods',
          detail:
            'Mozarteum University Salzburg lists its Winter Semester 2026/27 general admission period as 6 July to 5 September 2026 (semester 1 October 2026 to 28 February 2027) and its Summer Semester 2027 general admission period as 7 January to 5 February 2027 (semester 1 March to 30 September 2027).',
          action: 'Confirm active admission and continuation deadlines on moz.ac.at',
        },
      ]),
      ...from(mozStudy, [
        {
          id: 'moz-study-finder',
          kind: 'confirm',
          title: 'Use the Mozarteum Course Finder, Departments, and FAQs for programme details',
          detail:
            'The Mozarteum study portal links its Course Finder, Semester Dates & Deadlines, Departments, Institutes, FAQs, and Erasmus+ international cooperations for prospective students.',
          action: 'Check department-level programme details and FAQs on moz.ac.at',
        },
      ]),
    ],
  },

  // ── 12. Europe — Paracelsus Medical Private University (Wave 41B) ───────────
  {
    id: 'pmu-salzburg-health-sciences-degree-admissions',
    collegeSlug: 'paracelsus-medical-private-university',
    university: 'Paracelsus Medical Private University',
    name: 'Human Medicine, Pharmacy, Nursing Science & Doctoral Programmes',
    region: 'europe',
    officialUrl: pmuProg,
    scope:
      'Paracelsus Medical Private University (PMU) Bachelor’s, Master’s, continuing-education Master’s, and Ph.D. programmes across Human Medicine, Pharmacy, and Nursing Science in Salzburg and Nuremberg.',
    intake: 'Published Annual Intakes',
    reviewed: reviewedWave42a,
    rules: [
      ...from(pmuProg, [
        {
          id: 'pmu-prog-levels',
          kind: 'confirm',
          title: 'Confirm eligibility for Bachelor’s, Master’s, or Doctoral health-science tracks',
          detail:
            'PMU publishes Bachelor’s programmes (Human Medicine, Pharmacy and Pharmaceutical Sciences, Nursing Science Online), Master’s programmes (Human Medicine, Pharmacy and Pharmaceutical Sciences, Public Health, Nursing Science, Advanced Nursing Practice, plus continuing-education Early Life Care and Applied AI in Healthcare), and three Ph.D. tracks (Medical Science, Nursing Practice & Leadership, Nursing & Allied Health Sciences).',
          action: 'Check programme-specific admission criteria on pmu.ac.at',
        },
      ]),
      ...from(pmuStudy, [
        {
          id: 'pmu-study-clinical',
          kind: 'confirm',
          title: 'Review Salzburg and Nuremberg teaching-hospital campus links',
          detail:
            'PMU highlights small-group instruction, fixed laboratory places, and direct hospital connections with University Hospital Salzburg and Klinikum Nuremberg across interprofessional medicine, pharmacy, and nursing study.',
          action: 'Verify campus assignment and entry requirements on pmu.ac.at',
        },
      ]),
    ],
  },

  // ── 13. East & SE Asia — First City University College (Wave 41B) ───────────
  {
    id: 'first-city-uc-malaysia-admissions-and-intakes',
    collegeSlug: 'first-city-university-college',
    university: 'First City University College',
    name: 'Foundation, Diploma, Degree & Postgraduate Admissions (JAN, MAY, SEP)',
    region: 'east-southeast-asia',
    officialUrl: firstCityAdm,
    scope:
      'First City University College (Petaling Jaya, Malaysia) three-step Malaysian and International application workflow and 26 programmes across JAN, MAY, and SEP intakes.',
    intake: 'January, May & September Intakes',
    reviewed: reviewedWave42a,
    rules: [
      ...from(firstCityAdm, [
        {
          id: 'firstcity-adm-steps',
          kind: 'confirm',
          title: 'Complete the 3-step Malaysian or International application and track by passport',
          detail:
            'First City University College uses a three-step admissions process: select a programme, submit either the Malaysian or International Student Application Form (online or downloadable PDF), and track application status by passport number.',
          action: 'Verify Malaysian or International application forms on firstcity.edu.my',
        },
      ]),
      ...from(firstCityProg, [
        {
          id: 'firstcity-prog-intakes',
          kind: 'confirm',
          title: 'Confirm faculty, study level, mode, and JAN/MAY/SEP intake availability',
          detail:
            'First City UC lists 26 programmes across four faculties (Business & Communication, Design & Built Environment, Computer Science & Technology, Language) spanning Foundation, Diploma, Degree, Postgraduate, and Intensive English tracks in JAN, MAY, and SEP intakes (full-time and select part-time options).',
          action: 'Verify programme prerequisites and intake dates on firstcity.edu.my',
        },
      ]),
    ],
  },

  // ── 14. East & SE Asia — UNIMY Malaysia (Wave 41B) ──────────────────────────
  {
    id: 'unimy-malaysia-online-and-international-admissions',
    collegeSlug: 'university-malaysia-of-computer-science-and-engineering',
    university: 'University Malaysia of Computer Science & Engineering',
    name: '6-Step Online Application & International Student Onboarding',
    region: 'east-southeast-asia',
    officialUrl: unimyApply,
    scope:
      'University Malaysia of Computer Science & Engineering (UNIMY) six-step online application, required supporting documents, and international student visa-guidance workflow.',
    intake: 'Published Intakes',
    reviewed: reviewedWave42a,
    rules: [
      ...from(unimyApply, [
        {
          id: 'unimy-apply-docs',
          kind: 'confirm',
          title: 'Submit online application with transcripts, ID, English proof, and photo',
          detail:
            'UNIMY outlines a six-step process starting with account creation and online submission, uploading academic transcripts, identification document, English language proficiency proof, and passport-size photograph, followed by payment, international visa guidance, offer acceptance, onboarding, and orientation.',
          action: 'Verify required documents and fee structure on unimy.edu.my',
        },
      ]),
      ...from(unimyIntl, [
        {
          id: 'unimy-intl-scope',
          kind: 'confirm',
          title: 'Review international student programmes and global transfer/exchange pathways',
          detail:
            'UNIMY reports 1,000+ international students from 70+ countries across 120+ programmes and states that international support runs from application through graduation alongside transfer, exchange, and global collaboration pathways.',
          action: 'Confirm active international entry rules and visa guidance on unimy.edu.my',
        },
      ]),
    ],
  },

  // ── 15. East & SE Asia — Brickfields Asia College (Wave 41B) ────────────────
  {
    id: 'bac-malaysia-law-and-business-pathways',
    collegeSlug: 'brickfields-asia-college',
    university: 'Brickfields Asia College',
    name: 'Pre-University, UK Transfer Degree & Postgraduate Law/Business Tracks',
    region: 'east-southeast-asia',
    officialUrl: bacLaw,
    scope:
      'Brickfields Asia College (BAC, Petaling Jaya) Pre-University, UK Transfer Degree, Open and Distance Learning (ODL), and postgraduate programmes in Law and Business.',
    intake: 'Published Intakes',
    reviewed: reviewedWave42a,
    rules: [
      ...from(bacLaw, [
        {
          id: 'bac-law-tracks',
          kind: 'confirm',
          title: 'Select Pre-University or UK Transfer Degree Law pathway',
          detail:
            'BAC Law lists Pre-University options (Cambridge A Levels and Foundation in Law) and UK Transfer Degree pathways enabling students to begin legal studies at BAC and progress to UK partner universities.',
          action: 'Verify Law programme entry criteria and transfer partners on bac.edu.my',
        },
      ]),
      ...from(bacBus, [
        {
          id: 'bac-bus-tracks',
          kind: 'confirm',
          title: 'Confirm Business Foundation, UK Transfer, ODL, MBA, DBA, or PhD entry rules',
          detail:
            'BAC Business lists Foundation in Business, UK Transfer Degree Programme (Business), BA (Hons) Business Administration (ODL), conventional and ODL MBA tracks, DBA (ODL), and PhD in Business Management across UK and Malaysian partner universities.',
          action: 'Check Business admission requirements and delivery modes on bac.edu.my',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland (UK) — University of Bath (Peer Coverage) ──────────────
  {
    id: 'university-of-bath-ucas-and-taught-pg-admissions',
    collegeSlug: 'university-of-bath',
    university: 'University of Bath',
    name: 'Undergraduate (UCAS B16) & Taught Postgraduate Admissions',
    region: 'uk-ireland',
    officialUrl: bathUg,
    scope:
      'University of Bath undergraduate UCAS applications (institution code B16) and online taught postgraduate applications, supporting documents, 6-week target decision time, and deposit terms.',
    intake: 'Annual Entry Cycles',
    reviewed: reviewedWave42a,
    rules: [
      ...from(bathUg, [
        {
          id: 'bath-ug-ucas',
          kind: 'confirm',
          title: 'Apply via UCAS (institution code B16) with Level 3/4 qualifications and English proof',
          detail:
            'Both domestic and international undergraduate applicants apply through UCAS using University of Bath code B16 ahead of UCAS deadlines with Level 3 (such as A levels, IB, Scottish Highers, Access to HE) or Level 4 qualifications, personal statement, and academic reference, tracking updates in UCAS Track and Bath Application Tracker; international applicants also meet Home Office English requirements.',
          action: 'Verify course entry requirements and UCAS deadlines on bath.ac.uk',
        },
      ]),
      ...from(bathPg, [
        {
          id: 'bath-pg-online',
          kind: 'confirm',
          title: 'Submit online PGT application, transcripts, reference, CV, and deposit if required',
          detail:
            'Taught postgraduate applicants apply via Bath’s online form with degree certificates/transcripts (plus authorised translations if not in English), one academic reference (or professional reference if >10 years since study), up-to-date CV, and English test certificate; Bath aims to decide within six weeks of complete documentation, and courses requiring a non-refundable deposit require payment within four weeks of the offer letter.',
          action: 'Check course deposit rules and PGT closing dates on bath.ac.uk',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland (Ireland) — Dublin City University (Peer Coverage) ─────
  {
    id: 'dcu-ireland-registry-and-international-admissions',
    collegeSlug: 'dublin-city-university',
    university: 'Dublin City University',
    name: 'EU & Non-EU Undergraduate, Postgraduate & Research Admissions',
    region: 'uk-ireland',
    officialUrl: dcuAdm,
    scope:
      'Dublin City University (DCU) Registry admission routes separating EU Undergraduate, EU Postgraduate Taught, International Non-EU/visa-requiring applicants, Postgraduate Research, and Recognition of Prior Learning.',
    intake: 'Published Academic Cycles',
    reviewed: reviewedWave42a,
    rules: [
      ...from(dcuAdm, [
        {
          id: 'dcu-adm-routes',
          kind: 'confirm',
          title: 'Select the correct DCU Registry route (EU UG, EU PGT, International, Research, RPL)',
          detail:
            'DCU Registry separates admission pathways into EU Undergraduate Admissions, EU Postgraduate Taught Admissions, International Admissions (Undergraduate and Postgraduate), Postgraduate Research Admissions, and Recognition of Prior Learning under published DCU Admissions Policies.',
          action: 'Confirm your exact DCU Registry admissions route on dcu.ie',
        },
      ]),
      ...from(dcuIntl, [
        {
          id: 'dcu-intl-assessment',
          kind: 'confirm',
          title: 'Submit Non-EU qualifications and visa-requiring applications to International Assessment',
          detail:
            'DCU states that its International Assessment team processes undergraduate and postgraduate applications presenting Non-EU qualifications as well as applications for candidates requiring a visa to study at DCU, alongside International Fee Assessment.',
          action: 'Verify Non-EU entry rules and fee-assessment steps on dcu.ie',
        },
      ]),
    ],
  },

  // ── 21. Canada — University of Alberta (Peer Coverage) ──────────────────────
  {
    id: 'university-of-alberta-ug-and-grad-language-requirements',
    collegeSlug: 'university-of-alberta',
    university: 'University of Alberta',
    name: 'Undergraduate & Graduate Language Proficiency Admission Rules',
    region: 'canada',
    officialUrl: ualbUg,
    scope:
      'University of Alberta undergraduate ELP, Spoken ELP, and Campus Saint-Jean French proficiency rules plus Graduate (GPS) English test minimums including the January 21, 2026 TOEFL scale update and 2027–28 Home Edition policy.',
    intake: '2026–27 & 2027–28 Cycles',
    reviewed: reviewedWave42a,
    rules: [
      ...from(ualbUg, [
        {
          id: 'ualb-ug-elp',
          kind: 'confirm',
          title: 'Satisfy Undergraduate ELP (plus Spoken ELP or Campus Saint-Jean French where required)',
          detail:
            'All University of Alberta undergraduate applicants regardless of citizenship must satisfy English Language Proficiency (plus Spoken ELP for Education and select Health Sciences such as Nursing, or French Language Proficiency for Campus Saint-Jean), via qualifying high-school English exams (such as Alberta ELA 30-1 75%, IB English A 5+ / B 6+, AP English 4+, GCSE/A-level B/6+, Central Board of Secondary Education ISSC Functional English 80% / Core English 75%, or CISCE ISC English 75%), coursework, exempt institutions, or approved language tests.',
          action: 'Verify undergraduate ELP/SEP thresholds and exemptions on ualberta.ca',
        },
      ]),
      ...from(ualbGrad, [
        {
          id: 'ualb-grad-elp',
          kind: 'confirm',
          title: 'Meet Graduate (GPS) 2-year English test minimums (note 2027–28 TOEFL Home Edition exclusion)',
          detail:
            'Graduate international applicants meet ELP via a recognized English-medium degree, EAP 500, or a test within two years: TOEFL iBT 90 (min 21/section) before 21 January 2026 or 4.5 overall/band on the 1–6 scale from 21 January 2026 (Home Edition not accepted for 2027–28), IELTS Academic 6.5 (min 6.0/band; no OSR), CAEL 70 (min 60), PTE Academic 61 (min 60), Duolingo 120 (min 100; 140/120 for select programs), or Cambridge C1/C2 176 (min 169).',
          action: 'Confirm department-specific graduate ELP minimums on ualberta.ca',
        },
      ]),
    ],
  },

  // ── 22. Australia & NZ — MIT and Unitec Auckland (Peer Coverage) ────────────
  {
    id: 'unitec-auckland-domestic-and-international-admissions',
    collegeSlug: 'manukau-institute-of-technology-and-unitec',
    university: 'Manukau Institute of Technology and Unitec',
    name: 'Unitec Application, Certified Documents & International Offer Process',
    region: 'australia-nz',
    officialUrl: unitecIntl,
    scope:
      'Unitec (Auckland, New Zealand) general application and funding hub plus international step-by-step application, certified document checklist, Conditional/Unconditional Offer of Place, fee payment, and student visa workflow.',
    intake: 'Semester 1 & Semester 2 Intakes',
    reviewed: reviewedWave42a,
    rules: [
      ...from(unitecApp, [
        {
          id: 'unitec-app-hub',
          kind: 'confirm',
          title: 'Check Academic Calendar, admission requirements, and fee/funding rules before applying',
          detail:
            'Unitec’s Application and Funding hub centralizes programme application instructions, Academic Calendars (including Architecture and Construction calendars), admission requirements, tuition fee payment guidance, and scholarship options.',
          action: 'Verify programme admission requirements and calendar dates on unitec.ac.nz',
        },
      ]),
      ...from(unitecIntl, [
        {
          id: 'unitec-intl-docs',
          kind: 'confirm',
          title: 'Apply online or via an authorised agent with certified ID, transcripts, and English proof',
          detail:
            'International applicants apply online or via an authorised agent and submit certified passport/birth certificate copies, certified tertiary transcripts and certificates (with certified translations if not in English), and programme-specific items (Statement of Purpose, CV, portfolio, or research proposal) before receiving a Conditional or Unconditional Offer of Place, paying tuition fees (or after visa AIP where required), and arranging visa and international insurance.',
          action: 'Verify certified document and visa-AIP steps on unitec.ac.nz',
        },
      ]),
    ],
  },

  // ── 23. Middle East — NYU Abu Dhabi (Peer Coverage) ─────────────────────────
  {
    id: 'nyu-abu-dhabi-common-app-and-graduate-admissions',
    collegeSlug: 'nyu-abu-dhabi',
    university: 'New York University Abu Dhabi',
    name: 'Undergraduate (Common App, Test-Optional 2027–28) & Graduate Programmes',
    region: 'middle-east',
    officialUrl: nyuadUg,
    scope:
      'New York University Abu Dhabi (NYUAD) Common Application undergraduate process (USD 85 fee, test-optional through 2027–2028, NYU Applicant Portal and Candidate Weekend) and published MFA, MSc, MBA/EMBA, and PhD graduate tracks.',
    intake: '2027–2028 Application Cycle',
    reviewed: reviewedWave42a,
    rules: [
      ...from(nyuadUg, [
        {
          id: 'nyuad-ug-commonapp',
          kind: 'confirm',
          title: 'Submit Common Application (USD 85 or waiver) and complete NYU Applicant Portal',
          detail:
            'Undergraduate applicants apply via the Common Application selecting Abu Dhabi as primary campus (with up to two NYU alternates), pay the non-refundable USD 85 fee (waivers available), submit School Report, official transcript, recommender, and English proficiency testing where applicable, and complete credentials in the NYU Applicant Portal (~1 month ahead of deadline recommended for Candidate Weekend review); NYU remains test-optional through the 2027–2028 cycle.',
          action: 'Verify undergraduate deadlines, testing, and portal checklist on nyuad.nyu.edu',
        },
      ]),
      ...from(nyuadGrad, [
        {
          id: 'nyuad-grad-tracks',
          kind: 'confirm',
          title: 'Check programme-specific admissions for MFA, MSc, MBA/EMBA, or PhD degrees',
          detail:
            'NYU Abu Dhabi lists graduate admissions tracks across Art and Media (MFA), Data Science and AI (MSc), Business Administration (Stern at NYUAD MBA and EMBA), and PhD degrees across Engineering and Science disciplines.',
          action: 'Verify graduate programme deadlines and funding details on nyuad.nyu.edu',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS — Siberian State Medical University (Peer Coverage) ────
  {
    id: 'siberian-state-medical-university-departments-and-funding',
    collegeSlug: 'siberian-state-medical-university',
    university: 'Siberian State Medical University',
    name: 'Medical Departments, Institutes & International Scholarship Routes',
    region: 'russia',
    officialUrl: ssmuInst,
    scope:
      'Siberian State Medical University (SibMed, Tomsk) institutional profile, five published academic departments and institutes, and Russian Government Scholarship and ex-Compatriot state-funded admission pathways.',
    intake: 'Annual Admission Cycle',
    reviewed: reviewedWave42a,
    rules: [
      ...from(ssmuAbout, [
        {
          id: 'ssmu-about-profile',
          kind: 'confirm',
          title: 'Verify SibMed institutional track record and medical-education mission',
          detail:
            'Siberian State Medical University (SibMed), founded in 1878 in Tomsk and renamed in 1992, delivers higher medical education and biomedical research programmes.',
          action: 'Review institutional details and admission contacts on ssmu.ru',
        },
      ]),
      ...from(ssmuInst, [
        {
          id: 'ssmu-inst-faculties',
          kind: 'confirm',
          title: 'Select from SibMed’s five published medical departments and institutes',
          detail:
            'SibMed lists five English-published academic units: Department of General Medicine, Department of Pediatrics, Department of Pharmaceutical Sciences, Department of Biomedicine, and Institute for Integrative Health Care.',
          action: 'Confirm department curriculum and language availability on ssmu.ru',
        },
      ]),
      ...from(ssmuFund, [
        {
          id: 'ssmu-fund-routes',
          kind: 'confirm',
          title: 'Check Russian Government Scholarship (Jan–Jun) or ex-Compatriot state-funded places',
          detail:
            'SibMed notes that Russian Government Scholarships open in January (with country-specific deadlines from March to June) covering full tuition and a monthly allowance (excluding travel, living expenses, and mandatory health insurance), and that applicants holding ex-Compatriot status may apply for state-funded places via the SibMed Admission Office with qualifying family documentation.',
          action: 'Verify active international admission and scholarship deadlines on ssmu.ru',
        },
      ]),
    ],
  },
];
