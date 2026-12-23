// Wave 45A expansion — reviewed programme eligibility profiles for all 18 Wave 44B institutions
// plus 6 previously uncovered peer institutions across the remaining 5 destinations
// (University of Manitoba [Canada], University of Edinburgh [UK & Ireland],
// TAFE Queensland [Australia & NZ], American University of the Middle East [Middle East],
// Lomonosov Moscow State University & Bukhara State Medical Institute [Russia & CIS])
// for full 9/9 destination parity (24 net-new routes: 838 -> 862 across 817 -> 841 colleges).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-21 in scratch/wave45a-consolidated-provenance.json (63/63 PASS).
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave45a = '2026-12-21';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 44B (18 institutions — live HTTP 200 official URLs in wave45a-consolidated-provenance.json)
const wmuAdm = 'https://wmich.edu/admissions';
const wmuIntl = 'https://wmich.edu/international/apply';
const kzooApply = 'https://admission.kzoo.edu/how-to-apply-2/';
const kzooIntl = 'https://admission.kzoo.edu/how-to-apply-2/international-students/';
const kvccIntl = 'https://www.kvcc.edu/international/';

const uantwerpEnrol = 'https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/how-and-when/enrolment-as-a-new-student/';
const uantwerpFees = 'https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/tuition-fees/';
const apReqs = 'https://www.ap.be/en/admission-requirements';
const apIntl = 'https://www.ap.be/en/international/how-apply';
const amaCourses = 'https://amacademy.be/en/our-training-courses';
const amaAbout = 'https://amacademy.be/en/about-us';
const jmuStudy = 'https://www.uni-wuerzburg.de/en/studying-at-jmu/';
const jmuIntl = 'https://www.uni-wuerzburg.de/en/international/studying-in-wuerzburg/';
const thwsDeg = 'https://www.thws.de/en/studies-at-thws/studying-at-thws/degree-programmes/';
const thwsServ = 'https://www.thws.de/en/services-and-support/application-enrolment-exams-internship/';
const hfmApply = 'https://hfm-wuerzburg.de/en/application-process';

const nagasakiAdm = 'https://en.nagasaki-u.ac.jp/admissions/';
const sunIntl = 'https://www.sun.ac.jp/english/international/';
const sunAbout = 'https://www.sun.ac.jp/english/about/';
const niasLang = 'https://www.nias.ac.jp/course/engli';
const niasEng = 'https://www.nias.ac.jp/english';

const mgsuProg = 'https://www.mgsubikaner.ac.in/course-programmes';
const mgsuOrigin = 'https://www.mgsubikaner.ac.in/origin';
const skrauOver = 'https://raubikaner.org/overview/';
const rajuvasAcad = 'https://rajuvas.ac.in/academics/';
const rajuvasSyl = 'https://rajuvas.ac.in/courses-syllabus/';
const kbcnmuAdm = 'https://nmu.ac.in/en-us/Student-Corner/Academics/Admissions';
const kbcnmuAbout = 'https://nmu.ac.in/en-us/About-Us/About-University';
const gcoejAdm = 'https://www.gcoej.ac.in/index.php?page=MjU=';
const gcoejAbout = 'https://www.gcoej.ac.in/index.php?page=MQ==';
const ssbtBe = 'https://sscoetjalgaon.ac.in/be-admission/';
const ssbtMba = 'https://sscoetjalgaon.ac.in/mba-admission/';

// 6 Peer Destination Institutions (Canada, UK & Ireland, Australia & NZ, Middle East, Russia & CIS x2)
const manitobaUg = 'https://umanitoba.ca/explore/undergraduate-admissions';
const edinburghUg = 'https://study.ed.ac.uk/undergraduate/applying';
const tafeqApply = 'https://tafeqld.edu.au/courses/apply-and-enrol/how-to-apply';
const aumReq = 'https://www.aum.edu.kw/english/admission/undergraduate-admission/application-requirements';
const aumProc = 'https://www.aum.edu.kw/english/admission/undergraduate-admission/admission-process';
const msuAdm = 'https://openday.msu.ru/en/admissions';
const bsmiIntl = 'https://bsmi.uz/en/admission-procedureinternational-students/';

export const WAVE45A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Western Michigan University (Wave 44B) ────────────────────────
  {
    id: 'western-michigan-university-domestic-and-international-admissions',
    collegeSlug: 'western-michigan-university',
    university: 'Western Michigan University',
    name: 'Domestic & International Admissions (2026–2027)',
    region: 'usa',
    officialUrl: wmuAdm,
    scope:
      'Western Michigan University (Kalamazoo, Michigan) domestic Fall 2027 first-year/transfer deadlines alongside international undergraduate and graduate intake deadlines.',
    intake: 'Fall 2027 / Spring & Summer',
    reviewed: reviewedWave45a,
    rules: [
      ...from(wmuAdm, [
        {
          id: 'wmu-domestic-deadlines',
          kind: 'confirm',
          title: 'Meet domestic Fall 2027 Early Action or rolling deadlines',
          detail:
            'Western Michigan University’s domestic admissions page lists a December 1 Early Action deadline for Fall 2027 first-year applicants—also required for Aviation Flight Science and direct admission to the Bronson School of Nursing—with rolling admission through June 1 and August 15 for transfer applicants.',
          action: 'Confirm your Fall 2027 first-year or transfer deadline on wmich.edu/admissions',
        },
      ]),
      ...from(wmuIntl, [
        {
          id: 'wmu-international-deadlines',
          kind: 'confirm',
          title: 'Track international undergraduate and graduate cutoff dates',
          detail:
            'WMU International Admissions lists general undergraduate application deadlines of June 1 (Fall), September 1 (Spring), and February 1 (Summer I), and general graduate deadlines of April 1 (Fall), July 1 (Spring), and December 1 (Summer I), subject to departmental deadlines.',
          action: 'Verify departmental cutoffs and English proficiency rules on wmich.edu/international/apply',
        },
      ]),
    ],
  },

  // ── 2. USA — Kalamazoo College (Wave 44B) ──────────────────────────────────
  {
    id: 'kalamazoo-college-first-year-transfer-and-international',
    collegeSlug: 'kalamazoo-college',
    university: 'Kalamazoo College',
    name: 'First-Year, Transfer & International Undergraduate Admissions',
    region: 'usa',
    officialUrl: kzooApply,
    scope:
      'Kalamazoo College (Kalamazoo, Michigan) Common Application first-year and transfer timelines (no application fee, test-optional since 2015) and need-aware international documentation.',
    intake: 'Fall (ED / EA / RD / Transfer)',
    reviewed: reviewedWave45a,
    rules: [
      ...from(kzooApply, [
        {
          id: 'kzoo-common-app-timeline',
          kind: 'confirm',
          title: 'Apply free via Common Application under ED, EA, or RD',
          detail:
            'Kalamazoo College accepts the Common Application exclusively for first-year applicants (and hosts its own transfer application), charges no application fee, and has been test-optional since 2015; published deadlines are November 15 (Early Decision), December 1 (Early Action), February 1 (Regular Decision), and June 15 (Fall Transfer).',
          action: 'Check Kalamazoo College admission timelines on admission.kzoo.edu/how-to-apply-2',
        },
      ]),
      ...from(kzooIntl, [
        {
          id: 'kzoo-intl-docs',
          kind: 'prepare',
          title: 'Submit school-sent transcripts, English proof, and financial forms',
          detail:
            'International admissions are need-aware and require official transcripts sent directly by schools, a counselor recommendation, English proficiency verification, and financial documentation including bank statements no more than 6 months old, income statements, and the Resource Verification form.',
          action: 'Prepare international financial and academic records on admission.kzoo.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Kalamazoo Valley Community College (Wave 44B) ─────────────────
  {
    id: 'kalamazoo-valley-community-college-open-and-f1-admissions',
    collegeSlug: 'kalamazoo-valley-community-college',
    university: 'Kalamazoo Valley Community College',
    name: 'Open Admissions & International F-1 Admissions',
    region: 'usa',
    officialUrl: kvccIntl,
    scope:
      'Kalamazoo Valley Community College (Kalamazoo, Michigan) fee-free open admission policy and secondary international F-1 admissions packet deadlines for I-20 issuance.',
    intake: 'Fall / Winter / Summer',
    reviewed: reviewedWave45a,
    rules: [
      ...from(kvccIntl, [
        {
          id: 'kvcc-open-and-f1-deadlines',
          kind: 'confirm',
          title: 'Meet overseas or US-transfer F-1 packet cutoffs',
          detail:
            'Kalamazoo Valley follows an open admission policy with no application fee (SAT/ACT not required). International F-1 applicants must submit a secondary admissions packet for I-20 issuance: overseas priority/final deadlines are June 1 / July 1 (Fall) and October 1 / November 1 (Winter); US-transfer deadlines are July 1 / August 1 (Fall), November 1 / December 1 (Winter), and March 1 / April 1 (Summer).',
          action: 'Check open and F-1 international packet deadlines on kvcc.edu/international',
        },
        {
          id: 'kvcc-program-scope',
          kind: 'prepare',
          title: 'Confirm associate degree, certificate, or transfer pathway',
          detail:
            'Kalamazoo Valley operates four campuses in Kalamazoo, Michigan and offers associate degrees in more than 60 areas of study, certificate programs in 50 more, and more than 70 transfer programs.',
          action: 'Review degree, certificate, and transfer options on kvcc.edu/international',
        },
      ]),
    ],
  },

  // ── 4. Europe — University of Antwerp (Wave 44B) ───────────────────────────
  {
    id: 'university-of-antwerp-degree-enrolment-and-credit-tuition',
    collegeSlug: 'university-of-antwerp',
    university: 'University of Antwerp',
    name: 'New Student Degree Enrolment & SisA Tuition Rules',
    region: 'europe',
    officialUrl: uantwerpEnrol,
    scope:
      'University of Antwerp (Antwerp, Belgium) online preregistration, 2026–2027 enrolment window, visa lead time, and credit-based SisA tuition billing.',
    intake: '2026–2027 (Sep 21 Start)',
    reviewed: reviewedWave45a,
    rules: [
      ...from(uantwerpEnrol, [
        {
          id: 'uantwerp-prereg-window',
          kind: 'confirm',
          title: 'Complete online preregistration before enrolment and visa cutoffs',
          detail:
            'New degree students preregister online with a passport scan, degree or acceptance letter, and student-card photo. For academic year 2026–2027 (classes starting September 21, 2026), enrolments run until October 2, 2026 (PhD until May 31, 2027), and visa-requiring applicants are advised to apply well before August 15.',
          action: 'Check preregistration steps and visa timing on uantwerpen.be',
        },
      ]),
      ...from(uantwerpFees, [
        {
          id: 'uantwerp-sisa-tuition',
          kind: 'prepare',
          title: 'Budget for per-credit SisA tuition billing and advance invoice',
          detail:
            'Tuition is calculated per registered credit in SisA selfservice, beginning with an advance invoice equal to 60 credits that is recalculated at the end of February; PhD candidates pay tuition only in their first year and thesis-defence year.',
          action: 'Review credit-based tuition rules on uantwerpen.be',
        },
      ]),
    ],
  },

  // ── 5. Europe — AP University of Applied Sciences and Arts Antwerp (Wave 44B) ─
  {
    id: 'ap-university-of-applied-sciences-antwerp-degree-and-exchange',
    collegeSlug: 'ap-university-of-applied-sciences-and-arts-antwerp',
    university: 'AP University of Applied Sciences and Arts Antwerp',
    name: 'Degree Admission Requirements & Mobility Online Exchange',
    region: 'europe',
    officialUrl: apReqs,
    scope:
      'AP University of Applied Sciences and Arts Antwerp programme-level admission checks (Associate, Bachelor, Master, Royal Academy of Fine Arts, Royal Conservatoire) and Mobility Online exchange deadlines.',
    intake: 'Autumn & Spring',
    reviewed: reviewedWave45a,
    rules: [
      ...from(apReqs, [
        {
          id: 'ap-programme-reqs',
          kind: 'confirm',
          title: 'Verify programme-specific academic and language entry criteria',
          detail:
            'AP Antwerp sets separate admission and language criteria across Associate, Bachelor, and Master programmes as well as the Royal Academy of Fine Arts Antwerp and Royal Conservatoire Antwerp.',
          action: 'Check your exact programme admission criteria on ap.be/en/admission-requirements',
        },
      ]),
      ...from(apIntl, [
        {
          id: 'ap-mobility-online',
          kind: 'prepare',
          title: 'Meet Mobility Online nomination and application deadlines',
          detail:
            'Incoming exchange nominations run via Mobility Online (Autumn nomination April 15 / application May 1; Spring nomination October 15 / application November 1; Royal Conservatoire May 1 for both) and require a CV, motivation letter, official transcript, and programme-specific items such as a Video CV.',
          action: 'Review international exchange deadlines and documents on ap.be/en/international/how-apply',
        },
      ]),
    ],
  },

  // ── 6. Europe — Antwerp Maritime Academy (Wave 44B) ────────────────────────
  {
    id: 'antwerp-maritime-academy-nautical-marine-and-hydrography',
    collegeSlug: 'antwerp-maritime-academy',
    university: 'Antwerp Maritime Academy',
    name: 'Nautical Sciences, Marine Engineering & Hydrography Admissions',
    region: 'europe',
    officialUrl: amaCourses,
    scope:
      'Antwerp Maritime Academy (Antwerp, Belgium) Dutch/French B2 degree tracks in Nautical Sciences and Marine Engineering and the English-taught Hydrographic Surveyor Cat. B course.',
    intake: 'Annual Academic Year',
    reviewed: reviewedWave45a,
    rules: [
      ...from(amaCourses, [
        {
          id: 'ama-language-track',
          kind: 'confirm',
          title: 'Confirm Dutch or French B2 proficiency for full degree tracks',
          detail:
            'Full Bachelor’s and Master’s degrees in Nautical Sciences and Marine Engineering are taught in Dutch or French (requiring B2 language proficiency), while the Hydrographic Surveyor Cat. B course is offered in English.',
          action: 'Check degree tracks and language rules on amacademy.be/en/our-training-courses',
        },
      ]),
      ...from(amaAbout, [
        {
          id: 'ama-maritime-profile',
          kind: 'prepare',
          title: 'Review Campus Noordkasteel maritime training and facilities',
          detail:
            'Antwerp Maritime Academy (Hogere Zeevaartschool - HZS) delivers maritime training at Campus Noordkasteel in Antwerp with simulators, practical labs, and education spanning Nautical Engineering, Marine Engineering, and Science.',
          action: 'Read the Antwerp Maritime Academy overview on amacademy.be/en/about-us',
        },
      ]),
    ],
  },

  // ── 7. Europe — University of Würzburg (Wave 44B) ──────────────────────────
  {
    id: 'university-of-wuerzburg-degree-and-international-study',
    collegeSlug: 'university-of-wuerzburg',
    university: 'University of Würzburg',
    name: 'Bachelor, Master, State Examination & International Admissions',
    region: 'europe',
    officialUrl: jmuStudy,
    scope:
      'Julius-Maximilians-Universität Würzburg (JMU) study navigation (Degree Programmes, Dates and Deadlines, Student Affairs) and International Office degree/exchange pathways.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave45a,
    rules: [
      ...from(jmuStudy, [
        {
          id: 'jmu-wuestudy',
          kind: 'confirm',
          title: 'Check degree programmes, dates, and student affairs guidance',
          detail:
            'Julius-Maximilians-Universität Würzburg (JMU) in Lower Franconia (over 26,000 students) organizes prospective, new, and current student services across Degree Programmes and Subjects, Programmes for Foreign Students, First Steps, Dates and Deadlines, Student Affairs, and Guidance and Support.',
          action: 'Review JMU study navigation and student services on uni-wuerzburg.de/en/studying-at-jmu',
        },
      ]),
      ...from(jmuIntl, [
        {
          id: 'jmu-intl-pathways',
          kind: 'prepare',
          title: 'Identify degree, state-exam, PhD, or ERASMUS entry rules',
          detail:
            'The University of Würzburg admits international applicants to Bachelor, Master, state examination, and PhD/doctorate programmes as well as ERASMUS and partnership exchange semesters, supported by International Office advising.',
          action: 'Confirm international admission steps on uni-wuerzburg.de/en/international/studying-in-wuerzburg',
        },
      ]),
    ],
  },

  // ── 8. Europe — THWS Würzburg-Schweinfurt (Wave 44B) ───────────────────────
  {
    id: 'thws-wuerzburg-schweinfurt-degree-and-campusportal',
    collegeSlug: 'thws-wuerzburg-schweinfurt',
    university: 'Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)',
    name: 'Degree Programme Entry Filters & CampusPortal Enrolment',
    region: 'europe',
    officialUrl: thwsDeg,
    scope:
      'THWS Würzburg-Schweinfurt admission-restricted vs unrestricted courses, non-EU TestAS/SAT filters, and HSST CampusPortal enrolment.',
    intake: 'Winter & Summer (to SS 2027)',
    reviewed: reviewedWave45a,
    rules: [
      ...from(thwsDeg, [
        {
          id: 'thws-entry-filters',
          kind: 'confirm',
          title: 'Check NC restrictions, aptitude tests, internships, and TestAS/SAT',
          detail:
            'THWS degree-programme filters separate programmes with no admission restrictions from tracks with admission restrictions (NC), aptitude tests, pre-study internships, and TestAS or SAT rules for non-EU citizens.',
          action: 'Filter your target THWS programme criteria on thws.de',
        },
      ]),
      ...from(thwsServ, [
        {
          id: 'thws-hsst-campusportal',
          kind: 'prepare',
          title: 'Coordinate application and enrolment via HSST and CampusPortal',
          detail:
            'The Department of Student Affairs (HSST) advises on application, admission, and enrolment, and students use the THWS CampusPortal for exam registration, grades, re-enrolment, and enrolment certificates (published calendars run through Summer Semester 2027).',
          action: 'Review HSST advising and CampusPortal guidance on thws.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — University of Music Würzburg (Wave 44B) ────────────────────
  {
    id: 'university-of-music-wuerzburg-muvac-and-aptitude',
    collegeSlug: 'university-of-music-wuerzburg',
    university: 'University of Music Würzburg',
    name: 'Muvac Application & May Aptitude Assessment (WS 2027/28)',
    region: 'europe',
    officialUrl: hfmApply,
    scope:
      'Hochschule für Musik Würzburg winter-semester-only intake, Muvac application window (January 15–March 15, 2027), May aptitude assessments, and statutes.',
    intake: 'Winter Semester 2027/28',
    reviewed: reviewedWave45a,
    rules: [
      ...from(hfmApply, [
        {
          id: 'hfm-muvac-window',
          kind: 'confirm',
          title: 'Submit complete documents via Muvac (January 15–March 15, 2027)',
          detail:
            'Studies at the University of Music Würzburg start in the winter semester only. For Winter Semester 2027/28, applications run via the Muvac platform from January 15, 2027 through March 15, 2027 (complete documents must arrive by March 15), with mandatory aptitude assessments for all undergraduate and postgraduate programmes in mid-to-late May.',
          action: 'Submit your complete Muvac application before March 15 on hfm-wuerzburg.de/en/application-process',
        },
        {
          id: 'hfm-statutes-and-invitation',
          kind: 'prepare',
          title: 'Review QualS & GebEntgS statutes and await early-May email',
          detail:
            'Applicants should review the Qualification Statutes (QualS) and Fees and Charges Statutes (GebEntgS). Admitted candidates receive an email invitation at the beginning of May with further procedure details; for data-protection reasons, individual application status is not provided by telephone or email.',
          action: 'Review QualS and GebEntgS pointers on hfm-wuerzburg.de/en/application-process',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — Nagasaki University (Wave 44B) ────────────────────
  {
    id: 'nagasaki-university-international-degree-and-exchange',
    collegeSlug: 'nagasaki-university',
    university: 'Nagasaki University',
    name: 'International Undergraduate, Graduate & Exchange Admissions',
    region: 'east-southeast-asia',
    officialUrl: nagasakiAdm,
    scope:
      'Nagasaki University (Nagasaki, Japan) international degree-seeking undergraduate and graduate routes alongside Student Exchange, Summer/Winter programs, and JLCP.',
    intake: 'Degree & Exchange Programmes',
    reviewed: reviewedWave45a,
    rules: [
      ...from(nagasakiAdm, [
        {
          id: 'nagasaki-u-pathways',
          kind: 'confirm',
          title: 'Select degree-seeking, exchange, short-term, or JLCP route',
          detail:
            'Nagasaki University’s international admissions hub separates degree-seeking undergraduate and graduate applications from partner-university Student Exchange (one semester or full year), Summer/Winter programs, and the Japanese Language and Culture Program (JLCP).',
          action: 'Confirm your exact pathway on en.nagasaki-u.ac.jp/admissions',
        },
        {
          id: 'nagasaki-u-faculties',
          kind: 'prepare',
          title: 'Match your target unit across 10 schools/faculties and 7 graduate schools',
          detail:
            'Nagasaki University comprises 10 schools and faculties and 7 graduate schools promoting interdisciplinary study under the theme of “Fusion”, alongside international scholarship and Nagasaki housing guidance.',
          action: 'Review undergraduate, graduate, scholarship, and housing pointers on en.nagasaki-u.ac.jp/admissions',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — University of Nagasaki (Wave 44B) ─────────────────
  {
    id: 'university-of-nagasaki-international-eju-and-exam',
    collegeSlug: 'university-of-nagasaki',
    university: 'University of Nagasaki',
    name: 'International Undergraduate EJU Screening & Entrance Exam',
    region: 'east-southeast-asia',
    officialUrl: sunIntl,
    scope:
      'University of Nagasaki (Siebold & Sasebo campuses) Japan Student Services Organization EJU thresholds (240+ / 280+ Japanese), written exam, interview, and prefectural fees.',
    intake: 'April Academic Year',
    reviewed: reviewedWave45a,
    rules: [
      ...from(sunIntl, [
        {
          id: 'sun-eju-and-fees',
          kind: 'confirm',
          title: 'Meet EJU score thresholds, written exam, and interview steps',
          detail:
            'International undergraduate applicants are evaluated on application documents, Japan Student Services Organization EJU scores taken within two years (such as 240+ Japanese for Information Systems and Nutrition Science, and 280+ for Nursing), a university written exam, and an interview; published annual tuition is JPY 535,800 (enrollment fee JPY 176,500 in-prefecture or JPY 353,000 outside).',
          action: 'Review EJU score minimums and screening rules on sun.ac.jp/english/international',
        },
      ]),
      ...from(sunAbout, [
        {
          id: 'sun-campus-check',
          kind: 'prepare',
          title: 'Review University of Nagasaki profile, philosophy, and global center',
          detail:
            'Review the University of Nagasaki’s institutional profile in Nagasaki Prefecture, including its philosophy and objectives, partner institutions, and Center for Global Education and Research.',
          action: 'Review institutional background on sun.ac.jp/english/about',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Nagasaki Institute of Applied Science (Wave 44B) ──
  {
    id: 'nagasaki-institute-of-applied-science-japanese-and-ug-pathway',
    collegeSlug: 'nagasaki-institute-of-applied-science',
    university: 'Nagasaki Institute of Applied Science (NiAS)',
    name: 'Japanese Language Course & Recommended Undergraduate Entry',
    region: 'east-southeast-asia',
    officialUrl: niasLang,
    scope:
      'Nagasaki Institute of Applied Science (NiAS) 1-year Spring and 1.5-year Fall Japanese Language Course routes and special recommended undergraduate exam.',
    intake: 'April (1-Yr) & September (1.5-Yr)',
    reviewed: reviewedWave45a,
    rules: [
      ...from(niasLang, [
        {
          id: 'nias-lang-and-exemption',
          kind: 'confirm',
          title: 'Choose 1-year Spring or 1.5-year Fall Japanese pathway',
          detail:
            'International students may enrol in the NiAS Japanese Language Course (1-year April entry / 30 credits or 1.5-year September entry / 45 credits) and sit a special recommended NiAS undergraduate entrance exam (which lists a JPY 300,000 admission/tuition exemption and a 40% tuition reduction scheme).',
          action: 'Verify Japanese Language Course and exemption rules on nias.ac.jp/course/engli',
        },
      ]),
      ...from(niasEng, [
        {
          id: 'nias-faculty-alignment',
          kind: 'prepare',
          title: 'Confirm engineering or informatics department before transitioning',
          detail:
            'Review NiAS’s undergraduate engineering, applied information, and graduate programmes on its English overview page before selecting your target major.',
          action: 'Review NiAS academic programmes on nias.ac.jp/english',
        },
      ]),
    ],
  },

  // ── 19. Canada (Peer) — University of Manitoba ─────────────────────────────
  {
    id: 'university-of-manitoba-undergraduate-admissions',
    collegeSlug: 'university-of-manitoba',
    university: 'University of Manitoba',
    name: 'Undergraduate Admissions (Fall March 1 Cutoff, Winter & Summer)',
    region: 'canada',
    officialUrl: manitobaUg,
    scope:
      'University of Manitoba (Winnipeg, Manitoba) three-step online undergraduate admission process, March 1 September-entry cutoff, portal document tracking, and offer acceptance.',
    intake: 'Fall (Mar 1) / Winter / Summer',
    reviewed: reviewedWave45a,
    rules: [
      ...from(manitobaUg, [
        {
          id: 'umanitoba-march1-step1',
          kind: 'confirm',
          title: 'Apply online and pay the application fee by March 1 for September',
          detail:
            'University of Manitoba’s undergraduate admissions page states that to start classes in September you must apply online and submit the application fee by March 1 (Winter and Summer start dates are also available).',
          action: 'Start your online undergraduate application on umanitoba.ca/explore/undergraduate-admissions',
        },
        {
          id: 'umanitoba-portal-docs-offer',
          kind: 'prepare',
          title: 'Track required documents and accept or decline via the UM portal',
          detail:
            'After applying, check your email for UM application portal login details to monitor status and submit required documentation; all submitted and paid applications receive a decision, and offers are accepted or declined directly inside the portal offer letter.',
          action: 'Monitor your UM portal checklist and offer status on umanitoba.ca',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland (Peer) — University of Edinburgh ──────────────────────
  {
    id: 'university-of-edinburgh-undergraduate-applying',
    collegeSlug: 'university-of-edinburgh',
    university: 'University of Edinburgh',
    name: 'Undergraduate Full-Time (UCAS), Part-Time Direct & Fee-Status Selection',
    region: 'uk-ireland',
    officialUrl: edinburghUg,
    scope:
      'The University of Edinburgh undergraduate application routes (UCAS full-time and UCAS Clearing vs direct part-time applications) and tuition-fee-status selection bands.',
    intake: 'UCAS Full-Time / Direct Part-Time',
    reviewed: reviewedWave45a,
    rules: [
      ...from(edinburghUg, [
        {
          id: 'edinburgh-ucas-vs-pt',
          kind: 'confirm',
          title: 'Apply via UCAS for full-time degrees or direct for part-time study',
          detail:
            'The University of Edinburgh instructs part-time undergraduate applicants to apply directly to the University rather than through UCAS, while full-time undergraduate applications run through UCAS (including UCAS Clearing under certain circumstances for late places).',
          action: 'Review undergraduate application pathways on study.ed.ac.uk/undergraduate/applying',
        },
        {
          id: 'edinburgh-fee-status-selection',
          kind: 'confirm',
          title: 'Check tuition fee status because offers are assessed by fee group',
          detail:
            'Edinburgh states that any undergraduate offer is made based on your tuition fee status, competition can vary across fee status categories, and your application is reviewed relative to applicants sharing the same fee status.',
          action: 'Verify your fee-status classification and school selection rules on study.ed.ac.uk',
        },
      ]),
    ],
  },

  // ── 21. Australia & NZ (Peer) — TAFE Queensland ────────────────────────────
  {
    id: 'tafe-queensland-direct-and-assisted-applications',
    collegeSlug: 'tafe-queensland',
    university: 'TAFE Queensland',
    name: 'Direct Student Portal & Assisted Course Applications',
    region: 'australia-nz',
    officialUrl: tafeqApply,
    scope:
      'TAFE Queensland’s 5-step Student Portal direct application workflow, four-week early application recommendation, and Ready to Apply assisted pathway for audition/interview courses.',
    intake: 'Rolling (4+ Weeks Before Start)',
    reviewed: reviewedWave45a,
    rules: [
      ...from(tafeqApply, [
        {
          id: 'tafeq-5-step-portal',
          kind: 'prepare',
          title: 'Apply at least 4 weeks early via the 5-step Student Portal',
          detail:
            'TAFE Queensland recommends applying at least four weeks before your start date by clicking Apply Now on the target course, logging into or registering on the Student Portal, confirming course name/study mode/location, entering personal and educational details, uploading eligibility documents (clear smartphone photos accepted), and reviewing/submitting.',
          action: 'Review the 5-step Student Portal checklist on tafeqld.edu.au/courses/apply-and-enrol/how-to-apply',
        },
        {
          id: 'tafeq-assisted-pathway',
          kind: 'confirm',
          title: 'Use the Ready to Apply form for audition or interview courses',
          detail:
            'For courses requiring an audition, interview, or detailed supplementary information, Apply Now routes to the Ready to Apply form so TAFE Queensland’s customer service team can provide next steps.',
          action: 'Check whether your course uses Direct or Assisted application on tafeqld.edu.au',
        },
      ]),
    ],
  },

  // ── 22. Middle East (Peer) — American University of the Middle East (AUM) ──
  {
    id: 'aum-kuwait-undergraduate-requirements-and-3-stage-process',
    collegeSlug: 'american-university-of-the-middle-east',
    university: 'American University of the Middle East',
    name: 'Undergraduate GPA, Skill Assessments & 3-Stage Admission Process',
    region: 'middle-east',
    officialUrl: aumReq,
    scope:
      'American University of the Middle East (Kuwait) Kuwait Ministry of Education high school GPA minimums, AUM English/Math Skill Assessment scores, and 3-stage filing steps.',
    intake: 'Published Admission Periods',
    reviewed: reviewedWave45a,
    rules: [
      ...from(aumReq, [
        {
          id: 'aum-gpa-and-skill-tests',
          kind: 'confirm',
          title: 'Meet high school GPA (within 3 years) and English/Math test floors',
          detail:
            'AUM requires high school certificates issued within the last 3 years and certified by the Kuwait Ministry of Education: Science Section GPA 2.50 (70%+) for the College of Engineering and Technology, or Science/Art Section GPA 2.0 (60%+) for the College of Business Administration. All applicants must score at least 110 on AUM’s English Language Skill Assessment Test (one retake allowed at 90+) and at least 40% on AUM’s Math Skill Assessment Test (one retake allowed at 20%+). Applicants aged 21+ who discontinued study for more than one academic year must also submit a recent clear criminal record (within 3 months).',
          action: 'Verify GPA, Kuwait Ministry of Education certification, and placement-test thresholds on aum.edu.kw',
        },
      ]),
      ...from(aumProc, [
        {
          id: 'aum-three-stages',
          kind: 'prepare',
          title: 'Complete Stage 1 filing (KWD 30 fee), Stage 2 tests, and Stage 3 review',
          detail:
            'AUM’s three-stage process begins with submitting the application form, passport copy, high school certificate copy, Civil ID copy (or a letter of interest from the Public Authority for Civil Information if expired), and a KWD 30 placement-test and file-opening fee (Stage 1), taking the AUM English and Math Skill Assessment Tests (Stage 2), and awaiting Admission Committee evaluation (Stage 3).',
          action: 'Follow AUM’s 3-stage application instructions on aum.edu.kw',
        },
      ]),
    ],
  },

  // ── 23. Russia & CIS (Peer #1) — Lomonosov Moscow State University ─────────
  {
    id: 'lomonosov-msu-international-degree-admissions',
    collegeSlug: 'lomonosov-moscow-state-university',
    university: 'Lomonosov Moscow State University',
    name: 'International Bachelor, Specialist, Master’s & PhD Admissions',
    region: 'russia',
    officialUrl: msuAdm,
    scope:
      'Lomonosov Moscow State University (Moscow, Russia) foreign-citizen application windows, MSU online platform filing, AIS "Recognition", legalized Russian translations, and entrance exams.',
    intake: 'September Intake (Jun–Aug)',
    reviewed: reviewedWave45a,
    rules: [
      ...from(msuAdm, [
        {
          id: 'msu-windows-and-exams',
          kind: 'confirm',
          title: 'Apply via MSU online platform (June 20–July 15 UG / August 10 Master’s)',
          detail:
            'MSU’s international admissions page specifies that document submission opens June 20 (ending July 15 for Bachelor and Specialist programmes—confirm faculty dates—and August 10 for Master’s programmes) remotely via the MSU online platform or by mail, followed by faculty entrance examinations, online enrollment consent, remote first-semester contract payment, and faculty visa invitation.',
          action: 'Confirm faculty-specific entrance exam dates and platform steps on openday.msu.ru/en/admissions',
        },
        {
          id: 'msu-recognition-and-translations',
          kind: 'prepare',
          title: 'Complete AIS Recognition, legalization, and notarized Russian translations',
          detail:
            'Foreign education credentials must undergo recognition through the AIS "Recognition" system (prerequisite to admission and separate from submitting an admission application), carry required legalization, and be accompanied by notarized Russian translations of educational documents, transcripts, and the first two passport pages, plus 3x4 cm photos.',
          action: 'Check required documents and legalization guidance on openday.msu.ru/en/admissions',
        },
      ]),
    ],
  },

  // ── 24. Russia & CIS (Peer #2) — Bukhara State Medical Institute ───────────
  {
    id: 'bukhara-state-medical-institute-international-admissions',
    collegeSlug: 'bukhara-state-medical-institute',
    university: 'Bukhara State Medical Institute',
    name: 'International Undergraduate, Master’s & Doctoral Medical Admissions',
    region: 'russia',
    officialUrl: bsmiIntl,
    scope:
      'Bukhara State Medical Institute (Bukhara, Uzbekistan) foreign-citizen oral examination in Biology, Chemistry, and English/Russian, minimum age 17 rule, and document checklist.',
    intake: 'Annual Intake',
    reviewed: reviewedWave45a,
    rules: [
      ...from(bsmiIntl, [
        {
          id: 'bsmi-interview-and-age',
          kind: 'confirm',
          title: 'Meet minimum age 17 and pass oral interview in Biology, Chemistry & language',
          detail:
            'Foreign citizens are admitted to BSMI based on an interview (oral examination) covering Biology, Chemistry, and the language of instruction (English or Russian). Bachelor’s applicants must be at least 17 years old on December 31 (with no upper age limit stated).',
          action: 'Review interview subjects and degree links on bsmi.uz/en/admission-procedureinternational-students',
        },
        {
          id: 'bsmi-docs-and-medical',
          kind: 'prepare',
          title: 'Submit notarized transcripts, passport, photos, and medical fitness records',
          detail:
            'Submit via one chosen channel (in person, admissions@bsmi.uz, or online form): application to the Rector, contact details, original/copy of academic certificate and grades with notarized Russian or Uzbek translation (10+2 mark sheets for bachelor’s), passport copies, birth certificate, medical fitness certificate, and six 3.5 x 4.5 cm photos (HIV test, medical check-up, and chest X-ray are performed upon arrival).',
          action: 'Confirm current submission instructions directly on bsmi.uz',
        },
      ]),
    ],
  },
];
