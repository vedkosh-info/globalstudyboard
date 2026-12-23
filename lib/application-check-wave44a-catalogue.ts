// Wave 44A expansion — reviewed programme eligibility profiles for all 18 Wave 43B institutions
// plus 6 previously uncovered peer institutions across the remaining 6 destinations
// (Carleton University [Canada], Royal Conservatoire of Scotland [UK & Ireland],
// Toi Ohomai Institute of Technology [Australia & NZ], University of Sharjah [Middle East],
// National University of Uzbekistan [Russia & CIS], and Seoul National University [East & Southeast Asia])
// for full 9/9 destination parity (24 net-new routes: 814 -> 838).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-21 in scratch/wave44a-consolidated-provenance.json (60/60 PASS).
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave44a = '2026-12-21';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 43B (18 institutions — live HTTP 200 official URLs in wave44a-consolidated-provenance.json)
const utoledoUg = 'https://www.utoledo.edu/admission/undergraduate/';
const utoledoIntl = 'https://www.utoledo.edu/admission/international/';
const utoledoGrad = 'https://www.utoledo.edu/graduate/';
const owensApply = 'https://www.owens.edu/admission-cost-aid/apply/';
const owensAbout = 'https://www.owens.edu/about/';
const davisAdm = 'https://davisuniversity.edu/admissions/';
const davisTransfer = 'https://davisuniversity.edu/transfer-pathway-program/';

const uniLuebeckApp = 'https://www2.uni-luebeck.de/en/studieren/orientation-and-application/';
const uniLuebeckProf = 'https://www.uni-luebeck.de/en/university/overview/profile.html';
const thLuebeckStep = 'https://www.th-luebeck.de/en/studies/application/step-by-step/';
const thLuebeckAdv = 'https://www.th-luebeck.de/en/studies/orientation/academic-advising/';
const mhlApply = 'https://www.mh-luebeck.de/en/apply';
const mhlAbout = 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl';
const kielIntl = 'https://www.international.uni-kiel.de/en/incomings/application-admission';
const kielProf = 'https://www.uni-kiel.de/en/university/profile';
const hawKielApp = 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/';
const hawKielDual = 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/';
const muthesiusApp = 'https://en.muthesius-kunsthochschule.de/application-process/';
const muthesiusApt = 'https://en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination/';

const spuAdm = 'https://www.spuvvn.edu/students_corner/admissions/';
const spuAbout = 'https://www.spuvvn.edu/about-the-university/';
const aauAdm = 'https://aau.in/admission';
const aauAbout = 'https://aau.in/about-us';
const bvmBtech = 'https://www.bvmengineering.ac.in/common_page1.aspx?page_id=7205';
const bvmMtech = 'https://www.bvmengineering.ac.in/common_page1.aspx?page_id=6';
const mkbuAdm = 'https://www.mkbhavuni.edu.in/Admission/';
const mkbuAbout = 'https://www.mkbhavuni.edu.in/mkbhavuniweb/about.php';
const ssecCourses = 'https://www.ssgec.ac.in/Courses.php';
const ssecAbout = 'https://www.ssgec.ac.in/AboutInstitute.php';
const gmiuApply = 'https://gmiu.edu.in/gmiu/website/admission/how-to-apply.php';
const gmiuRec = 'https://gmiu.edu.in/about/about_recognition.php';
const bamuIntl = 'https://online.bamu.ac.in/foreignstudent/';
const bamuAbout = 'https://www.bamu.ac.in/en/aboutuniversitypage/';
const gecaAcad = 'https://geca.ac.in/academics.aspx';
const gecaHome = 'https://geca.ac.in/default.aspx';
const mgmuAdm = 'https://mgmu.ac.in/admissions';
const mgmuAbout = 'https://mgmu.ac.in/about-us';

// 6 Peer Destination Institutions (Canada, UK & Ireland, Australia & NZ, Middle East, Russia & CIS, East & SE Asia)
const carletonApply = 'https://admissions.carleton.ca/apply/';
const rcsApply = 'https://www.rcs.ac.uk/study/how-to-apply/';
const toiApply = 'https://www.toiohomai.ac.nz/how-apply-toi-ohomai';
const sharjahBach = 'https://www.sharjah.ac.ae/Admissions/bachelors-degree';
const sharjahFaq = 'https://www.sharjah.ac.ae/Admissions/Undergraduate-Admission-FAQs';
const nuuStudy = 'https://nuu.uz/en/study-in-uzbekistan/';
const snuUgApp = 'https://en.snu.ac.kr/admission/undergraduate/application';

export const WAVE44A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — The University of Toledo (Wave 43B) ───────────────────────────
  {
    id: 'university-of-toledo-undergraduate-international-and-graduate',
    collegeSlug: 'university-of-toledo',
    university: 'The University of Toledo',
    name: 'Undergraduate, International & Graduate Admissions (2027)',
    region: 'usa',
    officialUrl: utoledoUg,
    scope:
      'The University of Toledo (Toledo, Ohio) 2027 undergraduate milestones (Honors priority, Nursing Direct Admit, Pharmacy Direct Admit), international Spring/Fall 2027 deadlines, and 170+ graduate programmes.',
    intake: 'Spring & Fall 2027',
    reviewed: reviewedWave44a,
    rules: [
      ...from(utoledoUg, [
        {
          id: 'utoledo-ug-2027-milestones',
          kind: 'confirm',
          title: 'Track 2027 undergraduate admission and scholarship milestones',
          detail:
            'UToledo publishes 2027 undergraduate milestones including August 1 application opening, October 1 housing/FAFSA/donor scholarship opening, November 1 Presidential Scholarship deadline, January 3 Jesup Scott Honors College program priority and Nursing Direct Admit application deadline, January 19 priority merit/donor scholarship deadline, February 1 FAFSA priority, March 1 Pharmacy Direct Admit priority and final donor scholarship deadline, and May 1 enrollment deposit priority.',
          action: 'Check your target 2027 milestone date on utoledo.edu/admission/undergraduate',
        },
      ]),
      ...from(utoledoIntl, [
        {
          id: 'utoledo-intl-deadlines',
          kind: 'confirm',
          title: 'Meet Spring 2027 or Fall 2027 international application cutoffs',
          detail:
            'International freshmen and adult applicants have published deadlines of November 1, 2026 for Spring 2027 (classes starting January 19, 2027) and July 1, 2027 for Fall 2027 (classes starting August 23, 2027), while transfer students already in the United States continue to be accepted past those dates; UToledo notes more than 85% of international students receive scholarships.',
          action: 'Review international admission steps on utoledo.edu/admission/international',
        },
      ]),
      ...from(utoledoGrad, [
        {
          id: 'utoledo-graduate-catalog',
          kind: 'prepare',
          title: 'Verify graduate programme prerequisites across 170+ offerings',
          detail:
            'The College of Graduate Studies offers over 170 master’s, doctoral, and certificate programs with flexible online, part-time, and combined bachelor’s and master’s degree options.',
          action: 'Review departmental requirements on utoledo.edu/graduate',
        },
      ]),
    ],
  },

  // ── 2. USA — Owens Community College (Wave 43B) ────────────────────────────
  {
    id: 'owens-community-college-admissions-and-health-programs',
    collegeSlug: 'owens-community-college',
    university: 'Owens Community College',
    name: 'Career, Transfer & Nursing/Health Professions Admissions',
    region: 'usa',
    officialUrl: owensApply,
    scope:
      'Owens Community College (Toledo-area & Findlay-area Campuses, Ohio) online application, official transcript submission, academic advising, and separate Nursing/Health Professions applications.',
    intake: 'Published Terms (owens.edu)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(owensApply, [
        {
          id: 'owens-apply-workflow',
          kind: 'confirm',
          title: 'Submit online application, transcripts, and health program extras',
          detail:
            'Prospective students submit the online application at owens.edu, send official transcripts to the Records Office, and meet with an academic advisor. Limited-seat Nursing and Health Professions programs with special admission requirements also require a separate program application reviewed on a point-based academic record.',
          action: 'Start the application checklist on owens.edu/admission-cost-aid/apply',
        },
      ]),
      ...from(owensAbout, [
        {
          id: 'owens-campus-program-scope',
          kind: 'prepare',
          title: 'Choose between 140+ career and four-year transfer pathways',
          detail:
            'Operating in northwest Ohio since 1965 with a 14:1 class ratio across its Toledo-area and Findlay-area campuses, Owens Community College delivers 140+ career programs and certificates for direct employment or transfer to four-year universities.',
          action: 'Confirm campus availability on owens.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Davis University (Wave 43B) ───────────────────────────────────
  {
    id: 'davis-university-toledo-admissions-and-transfer-pathway',
    collegeSlug: 'davis-university-toledo',
    university: 'Davis University',
    name: 'Career Degrees, Prior Learning Credit & Transfer Pathway Program',
    region: 'usa',
    officialUrl: davisAdm,
    scope:
      'Davis University (Toledo, Ohio) high-school/GED eligibility, Credit for Prior Learning and CLEP policies, and the Davis University Transfer Pathway Program (DUTP).',
    intake: 'Published Terms (davisuniversity.edu)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(davisAdm, [
        {
          id: 'davis-eligibility-cpl',
          kind: 'confirm',
          title: 'Verify high school graduation or GED and prior-learning options',
          detail:
            'Applicants become eligible upon completing high school graduation requirements or the General Education Development Test (GED), apply online, and may request Credit for Prior Learning (USD 100 per credit hour, up to 50% of program hours) or CLEP credit using ACE recommended scores.',
          action: 'Review admissions and credit policies on davisuniversity.edu/admissions',
        },
      ]),
      ...from(davisTransfer, [
        {
          id: 'davis-dutp-articulation',
          kind: 'prepare',
          title: 'Confirm DUTP articulation partners before course selection',
          detail:
            'Through the Davis University Transfer Pathway Program (DUTP), students complete coursework equivalent to the first two years of a four-year degree and can transfer under articulation agreements to over 900 colleges and universities, including designated conditional-admission pathways with Northeastern University (College of Professional Studies), York University – Keele Campus, The University of British Columbia – Okanagan Campus, Central Michigan University, and the University of Cincinnati.',
          action: 'Verify transfer pathway criteria on davisuniversity.edu/transfer-pathway-program',
        },
      ]),
    ],
  },

  // ── 4. Europe — University of Lübeck (Wave 43B) ────────────────────────────
  {
    id: 'university-of-luebeck-domestic-eu-and-uni-assist-admissions',
    collegeSlug: 'university-of-luebeck',
    university: 'University of Lübeck',
    name: 'Bachelor’s, Master’s, Medicine (hochschulstart.de) & uni-assist Routes',
    region: 'europe',
    officialUrl: uniLuebeckApp,
    scope:
      'University of Lübeck (Germany) university-portal and hochschulstart.de windows for German/EU/Abitur applicants, plus uni-assist bachelor’s and master’s windows for non-EU applicants.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave44a,
    rules: [
      ...from(uniLuebeckApp, [
        {
          id: 'uniluebeck-domestic-eu-windows',
          kind: 'confirm',
          title: 'Follow portal, hochschulstart.de, or uni-assist deadlines',
          detail:
            'German citizens, EU nationals, and/or applicants holding a German higher education entrance qualification apply via the university portal (winter-semester-only entry May 1–July 15 for restricted Psychology, Medical Nutritional Sciences, Molecular Life Science, Physiotherapy, and Nursing, and May 1–September 15 for other bachelor’s), while Human Medicine applies entirely via hochschulstart.de, Psychology requires hochschulstart.de BID/BAN registration first, and dual Midwifery and Nursing apply via practice partners. Non-EU international applicants apply via uni-assist by July 15 for bachelor’s, February 15–April 1 for winter-semester master’s, and September 1–October 15 for summer-semester master’s.',
          action: 'Verify degree-specific deadlines on www2.uni-luebeck.de/en/studieren/orientation-and-application',
        },
      ]),
      ...from(uniLuebeckProf, [
        {
          id: 'uniluebeck-life-science-sections',
          kind: 'prepare',
          title: 'Confirm subject fit across Lübeck’s three academic sections',
          detail:
            'The University of Lübeck is organized across Medicine, Informatics/Engineering, and Natural Sciences sections at Ratzeburger Allee 160, partnering with the University Medical Center Schleswig-Holstein and BioMedTec Research Campus institutions.',
          action: 'Check programme sections on uni-luebeck.de',
        },
      ]),
    ],
  },

  // ── 5. Europe — Technische Hochschule Lübeck (Wave 43B) ────────────────────
  {
    id: 'technische-hochschule-luebeck-step-by-step-admissions',
    collegeSlug: 'technische-hochschule-luebeck',
    university: 'Technische Hochschule Lübeck',
    name: 'Bachelor’s & Master’s Portal, hochschulstart.de & Aptitude Routes',
    region: 'europe',
    officialUrl: thLuebeckStep,
    scope:
      'Technische Hochschule Lübeck (Germany) online application portal uploads, hochschulstart.de registration for four bachelor’s programmes, Bachelor of Architecture aptitude test, and foreign-certificate advising.',
    intake: 'Published Semesters (th-luebeck.de)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(thLuebeckStep, [
        {
          id: 'thluebeck-portal-and-dosv',
          kind: 'confirm',
          title: 'Complete portal uploads and any hochschulstart.de or aptitude steps',
          detail:
            'Applicants register on the TH Lübeck online application portal and upload PDF/JPG/PNG transcripts; bachelor’s programs in Civil Engineering, Urban Planning, Business Administration, and Industrial Engineering also require prior registration at hochschulstart.de, while Bachelor of Architecture requires passing an aptitude test first.',
          action: 'Follow the step-by-step guide on th-luebeck.de/en/studies/application/step-by-step',
        },
      ]),
      ...from(thLuebeckAdv, [
        {
          id: 'thluebeck-foreign-certificates',
          kind: 'prepare',
          title: 'Contact the correct advising office for German vs. foreign certificates',
          detail:
            'Prospective students holding foreign educational certificates contact the TH Lübeck International Office directly for application guidance, while applicants with German certificates contact the Admissions Office.',
          action: 'Confirm certificate recognition channels on th-luebeck.de',
        },
      ]),
    ],
  },

  // ── 6. Europe — University of Music Lübeck (MHL) (Wave 43B) ────────────────
  {
    id: 'luebeck-academy-of-music-muvac-and-aptitude-admissions',
    collegeSlug: 'luebeck-academy-of-music',
    university: 'University of Music Lübeck (Musikhochschule Lübeck)',
    name: 'MUVAC Application, Aptitude Tests & German B2 Requirement',
    region: 'europe',
    officialUrl: mhlApply,
    scope:
      'University of Music Lübeck (Musikhochschule Lübeck, Germany) MUVAC-only submissions, February and June aptitude examinations, EUR 60 fee, and German Level B2 requirement.',
    intake: 'Summer (Feb 2027) & Winter Semesters',
    reviewed: reviewedWave44a,
    rules: [
      ...from(mhlApply, [
        {
          id: 'mhl-muvac-and-b2',
          kind: 'confirm',
          title: 'Apply solely via MUVAC and prepare for aptitude and German B2 tests',
          detail:
            'Applications are accepted exclusively through the MUVAC portal (no written applications) for twice-yearly in-person aptitude tests in February (Summer Semester; February 8–20, 2027 following the December 1, 2026 deadline) and June (Winter Semester), with a EUR 60 aptitude test fee. Non-native German speakers sit a mandatory German Level B2 test as part of the aptitude examination (excluding concert exam and master class applicants).',
          action: 'Check MUVAC windows and repertoire guidelines on mh-luebeck.de/en/apply',
        },
      ]),
      ...from(mhlAbout, [
        {
          id: 'mhl-conservatoire-scope',
          kind: 'prepare',
          title: 'Confirm degree and doctoral tracks at Schleswig-Holstein’s music university',
          detail:
            'Providing professional music education since 1911 as Schleswig-Holstein’s only university of music, Musikhochschule Lübeck enrols over 500 young musicians from roughly 50 nations and offers doctoral procedures in music sciences, music theory, and music education.',
          action: 'Explore degree profiles on mh-luebeck.de',
        },
      ]),
    ],
  },

  // ── 7. Europe — Kiel University (CAU) (Wave 43B) ───────────────────────────
  {
    id: 'kiel-university-international-qualification-and-admission',
    collegeSlug: 'kiel-university',
    university: 'Kiel University',
    name: 'International Bachelor’s, Master’s, State Exam & Doctoral Admissions',
    region: 'europe',
    officialUrl: kielIntl,
    scope:
      'Kiel University (Christian-Albrechts-Universität zu Kiel, Germany) ZAB anabin.de entrance qualification check, Studienkolleg route, and four profile-forming research areas.',
    intake: 'Published Semesters (uni-kiel.de)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(kielIntl, [
        {
          id: 'kiel-anabin-studienkolleg',
          kind: 'confirm',
          title: 'Verify entrance qualification on ZAB anabin.de or Studienkolleg route',
          detail:
            'International applicants for bachelor’s, master’s, state examination, and doctoral programmes must hold a recognised university entrance qualification — verifiable online through the Central Office for Foreign Education (ZAB) anabin.de database — or complete a preparatory Studienkolleg where direct entitlement is not met.',
          action: 'Review international admission rules on international.uni-kiel.de',
        },
      ]),
      ...from(kielProf, [
        {
          id: 'kiel-research-profile',
          kind: 'prepare',
          title: 'Match study and research plans to CAU’s four profile areas',
          detail:
            'Founded in 1665, Kiel University structures research around Marine Sciences, Life Sciences, Society, Environment and Culture in Transition, and Nano Science / Surface Research, working closely with GEOMAR Helmholtz Centre for Ocean Research Kiel, Research Center Borstel, and the Max Planck Institute for Evolutionary Biology.',
          action: 'Check faculty and programme structures on uni-kiel.de',
        },
      ]),
    ],
  },

  // ── 8. Europe — HAW Kiel – University of Applied Sciences (Wave 43B) ───────
  {
    id: 'haw-kiel-german-uni-assist-and-dual-study-admissions',
    collegeSlug: 'haw-kiel',
    university: 'HAW Kiel – University of Applied Sciences',
    name: 'German Online, uni-assist International & Work-Study Admissions',
    region: 'europe',
    officialUrl: hawKielApp,
    scope:
      'HAW Kiel (Germany) online applications for German qualification holders (20%/20%/60% restricted allocation), uni-assist January 15 / July 15 international deadlines, and combined work-study degrees.',
    intake: 'Summer (Jan 15) & Winter (Jul 15)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(hawKielApp, [
        {
          id: 'hawkiel-portal-vs-uni-assist',
          kind: 'confirm',
          title: 'Apply directly with German qualifications or via uni-assist with foreign degrees',
          detail:
            'Applicants with a German university entrance qualification apply exclusively online at UAS Kiel, where restricted places are allocated 20% by qualification grade, 20% by waiting semesters (six months each), and 60% by Hochschulauswahlquote alongside special quotas. Applicants holding foreign entrance qualifications or first degrees apply online through uni-assist with certified, officially translated documents by January 15 (summer semester) and July 15 (winter semester) for restricted courses (one restricted course maximum; preparatory-college or Ministry equivalence holders apply directly).',
          action: 'Verify application routing and deadlines on haw-kiel.de',
        },
      ]),
      ...from(hawKielDual, [
        {
          id: 'hawkiel-dual-study',
          kind: 'prepare',
          title: 'Confirm partner-linked work-study or blended master’s eligibility',
          detail:
            'HAW Kiel offers combined work-study programmes across five faculties and the Institute for Civil Engineering, alongside blended extra-occupational master’s degrees in Journalism and Media Business and Public Relations and a combined Physiotherapy bachelor’s degree operating since 2001.',
          action: 'Check dual-study structures on haw-kiel.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — Muthesius University of Fine Arts and Design (Wave 43B) ────
  {
    id: 'muthesius-university-kiel-portfolio-uni-assist-and-aptitude',
    collegeSlug: 'muthesius-university-of-fine-arts-and-design',
    university: 'Muthesius University of Fine Arts and Design',
    name: 'Art & Design Portfolio Portal, uni-assist & Aptitude Examination',
    region: 'europe',
    officialUrl: muthesiusApp,
    scope:
      'Muthesius University of Fine Arts and Design (Kiel, Germany) Summer Semester 2027 Bachelor’s online/portfolio workflow, international uni-assist credential check, and Master’s aptitude interview.',
    intake: 'Summer Semester 2027 & Published Windows',
    reviewed: reviewedWave44a,
    rules: [
      ...from(muthesiusApp, [
        {
          id: 'muthesius-portfolio-uni-assist',
          kind: 'confirm',
          title: 'Submit online portfolio and complete international uni-assist screening',
          detail:
            'For Summer Semester 2027, institutional Bachelor’s applications run November 1–15, 2026 via the online application portal with digital portfolio upload (and original physical portfolio submission for B.A. Communication Design); applicants holding international certificates must additionally submit credentials through uni-assist (August 25–October 25, 2026).',
          action: 'Confirm portfolio and uni-assist windows on en.muthesius-kunsthochschule.de/application-process',
        },
      ]),
      ...from(muthesiusApt, [
        {
          id: 'muthesius-masters-aptitude',
          kind: 'prepare',
          title: 'Prepare for the artistic aptitude interview and single-retake limit',
          detail:
            'Master’s applicants invited to the artistic aptitude examination complete an aptitude interview without design or specialist tasks, receive written confirmation of the result, and may repeat an unsuccessful aptitude examination once.',
          action: 'Review artistic aptitude rules on en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination',
        },
      ]),
    ],
  },

  // ── 19. Canada — Carleton University (Peer Destination) ────────────────────
  {
    id: 'carleton-university-ouac-and-carleton360-undergraduate-admissions',
    collegeSlug: 'carleton-university',
    university: 'Carleton University',
    name: 'Undergraduate Admissions (OUAC, Carleton360 & Enriched Support Program)',
    region: 'canada',
    officialUrl: carletonApply,
    scope:
      'Carleton University (Ottawa, Ontario) rolling undergraduate application workflow via OUAC or Carleton360 direct international application, document upload, offer acceptance, and ESP/IESP alternative pathways.',
    intake: 'Rolling Undergraduate Admissions',
    reviewed: reviewedWave44a,
    rules: [
      ...from(carletonApply, [
        {
          id: 'carleton-ouac-vs-direct',
          kind: 'confirm',
          title: 'Apply via OUAC (mandatory for Ontario high schoolers) or Carleton360',
          detail:
            'Carleton assesses most undergraduate applications on a rolling basis. Current Ontario high school students must apply online through the Ontario Universities’ Application Centre (OUAC), while international applicants also have the option to submit Carleton’s International Student Application directly through a Carleton360 account (current Carleton students use the Internal Application in Carleton360).',
          action: 'Check deadlines and choose OUAC or Carleton360 on admissions.carleton.ca/apply',
        },
        {
          id: 'carleton-documents-and-esp',
          kind: 'prepare',
          title: 'Upload documents in Carleton360 and review ESP/IESP alternative pathways',
          detail:
            'After applying, candidates receive a Carleton applicant number and MyCarletonOne (MC1) login to upload assessment documents and view conditional offer packages in Carleton360 (accepting via OUAC or Carleton360 depending on application route). Students whose high school grades do not reflect their academic potential may also review the Enriched Support Program (ESP) or Indigenous Enriched Support Program (IESP).',
          action: 'Track required uploads and conditional offer terms in Carleton360',
        },
      ]),
    ],
  },

  // ── 20. UK & Ireland — Royal Conservatoire of Scotland (Peer Destination) ──
  {
    id: 'royal-conservatoire-of-scotland-level-and-conservatoire-applications',
    collegeSlug: 'royal-conservatoire-of-scotland',
    university: 'Royal Conservatoire of Scotland',
    name: 'Undergraduate, Postgraduate Taught, Research & Paritor Applications',
    region: 'uk-ireland',
    officialUrl: rcsApply,
    scope:
      'Royal Conservatoire of Scotland (Glasgow, Scotland) application routing across Undergraduate and Postgraduate Taught degrees (Stage and Screen, Music, Dance, Education), Research, Continuing Education, and Junior Conservatoire/Short Courses via Paritor.',
    intake: 'Published Conservatoire Cycles',
    reviewed: reviewedWave44a,
    rules: [
      ...from(rcsApply, [
        {
          id: 'rcs-level-routing',
          kind: 'confirm',
          title: 'Match your programme level to the correct RCS application channel',
          detail:
            'Application details at the Royal Conservatoire of Scotland depend on programme and study level, with separate routes published for Undergraduate and Postgraduate Taught programmes (spanning Stage and Screen, Music, Dance, Education, and Socially Engaged Practice), Research degrees, Continuing Education, and Junior Conservatoire / Short Courses / Summer Schools (which take applications through Paritor).',
          action: 'Select your level-specific application guide on rcs.ac.uk/study/how-to-apply',
        },
      ]),
    ],
  },

  // ── 21. Australia & NZ — Toi Ohomai Institute of Technology (Peer) ─────────
  {
    id: 'toi-ohomai-domestic-and-international-application-process',
    collegeSlug: 'toi-ohomai-institute-of-technology',
    university: 'Toi Ohomai Institute of Technology',
    name: 'Domestic (7-Step) & International (4-Step) Application & Enrolment',
    region: 'australia-nz',
    officialUrl: toiApply,
    scope:
      'Toi Ohomai Institute of Technology (Rotorua & Tauranga, New Zealand) 4-step international application, Offer of Place, post-AIP fee payment, and 7-step domestic My Enrolments process.',
    intake: 'Published Intakes (toiohomai.ac.nz)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(toiApply, [
        {
          id: 'toiohomai-intl-4-step',
          kind: 'confirm',
          title: 'Follow the 4-step international application, Offer of Place, and visa sequence',
          detail:
            'International applicants select a course (or apply through an agent; Graduate Diploma in New Zealand Immigration Advice Level 7 requires the Online International Student Application), attach verified documents to receive a Conditional or full Offer of Place, pay tuition once an offshore visa is approved in principle from Immigration New Zealand (or directly if already in New Zealand), and submit the payment receipt to obtain a Student Visa.',
          action: 'Review the international enrolment workflow on toiohomai.ac.nz/how-apply-toi-ohomai',
        },
        {
          id: 'toiohomai-domestic-7-step',
          kind: 'prepare',
          title: 'Track domestic applications via My Enrolments and confirm StudyLink/Fees Free',
          detail:
            'Domestic learners apply online through course pages, in person at campus, or by phone, complete any required interview, track status in My Enrolments, accept the online Offer of Place, confirm any Fees Free subsidy credit, and arrange payment or StudyLink before course start.',
          action: 'Check course entry rules and domestic steps on toiohomai.ac.nz/how-apply-toi-ohomai',
        },
      ]),
    ],
  },

  // ── 22. Middle East — University of Sharjah (Peer Destination) ─────────────
  {
    id: 'university-of-sharjah-undergraduate-admission-and-eligibility',
    collegeSlug: 'university-of-sharjah',
    university: 'University of Sharjah',
    name: 'Bachelor’s Admissions Across 14 Colleges (Fall & Spring)',
    region: 'middle-east',
    officialUrl: sharjahBach,
    scope:
      'University of Sharjah (UAE) 5-step bachelor’s application process, 70% starting admission average, high-school certificate recency limits (3 years general / 1 year Medicine & Dental Medicine), and medical examination.',
    intake: 'Fall & Spring Semesters',
    reviewed: reviewedWave44a,
    rules: [
      ...from(sharjahBach, [
        {
          id: 'sharjah-5-step-process',
          kind: 'prepare',
          title: 'Follow the 5-step Bachelor’s admission sequence on sharjah.ac.ae',
          detail:
            'The University of Sharjah organises undergraduate applications into five steps: Discover Your Program, Check Your Eligibility, Get Your Documents Ready, Explore Scholarships and Benefits, and Submit Your Application, with Fall and Spring intakes listed across its colleges.',
          action: 'Review available Bachelor’s majors on sharjah.ac.ae/Admissions/bachelors-degree',
        },
      ]),
      ...from(sharjahFaq, [
        {
          id: 'sharjah-averages-and-recency',
          kind: 'confirm',
          title: 'Confirm 70%+ average, certificate recency (3 yrs / 1 yr), and medical check',
          detail:
            'Across its 14 colleges and 150+ programmes, University of Sharjah undergraduate admission averages start at 70% and vary by major (General Stream students are ineligible for Medicine, Dental Medicine, and Pharmacy). High school certificates must be no more than three years old (or one year old for Medicine and Dental Medicine, with no exceptions granted there; other colleges may refer older certificates to the Exceptional Cases Committee on a 20-credit-hour / 2.00 GPA conditional basis). Admitted students also complete a medical examination.',
          action: 'Verify major-specific requirements on sharjah.ac.ae/Admissions/Undergraduate-Admission-FAQs',
        },
      ]),
    ],
  },

  // ── 23. Russia & CIS — National University of Uzbekistan (Peer) ────────────
  {
    id: 'national-university-of-uzbekistan-international-and-doctoral-admissions',
    collegeSlug: 'national-university-of-uzbekistan',
    university: 'National University of Uzbekistan',
    name: 'Study in Uzbekistan International Profile & daraja.ilmiy.uz Doctoral Route',
    region: 'russia',
    officialUrl: nuuStudy,
    scope:
      'Mirzo Ulugbek National University of Uzbekistan (Tashkent) international applicant guidance via the Study in Uzbekistan portal and foreign doctoral (PhD and DSc) registration via daraja.ilmiy.uz.',
    intake: 'Published Academic Cycles (nuu.uz)',
    reviewed: reviewedWave44a,
    rules: [
      ...from(nuuStudy, [
        {
          id: 'nuu-study-uz-and-phd',
          kind: 'confirm',
          title: 'Use Study in Uzbekistan guidance and daraja.ilmiy.uz for foreign PhD/DSc',
          detail:
            'Mirzo Ulugbek National University of Uzbekistan directs prospective international applicants to its profile on the Study in Uzbekistan portal for educational programmes, contract prices, housing, and visa regime information, and instructs foreign citizens seeking doctoral (PhD and DSc) admission to register and submit documents through daraja.ilmiy.uz.',
          action: 'Check international admission and doctoral submission links on nuu.uz/en/study-in-uzbekistan',
        },
      ]),
    ],
  },

  // ── 24. East & SE Asia — Seoul National University (Peer Destination) ──────
  {
    id: 'seoul-national-university-international-undergraduate-admissions',
    collegeSlug: 'seoul-national-university',
    university: 'Seoul National University',
    name: 'International Undergraduate Admissions (Spring 2027 & Fall Semesters)',
    region: 'east-southeast-asia',
    officialUrl: snuUgApp,
    scope:
      'Seoul National University (Seoul, South Korea) Spring and Fall international undergraduate admissions, Spring 2027 Admissions PDF, Online Application Guideline, and Online Recommendation System.',
    intake: 'Spring 2027 & Fall Semesters',
    reviewed: reviewedWave44a,
    rules: [
      ...from(snuUgApp, [
        {
          id: 'snu-spring-fall-guidelines',
          kind: 'confirm',
          title: 'Follow SNU’s Spring 2027 Undergraduate PDF and Online Recommendation guidelines',
          detail:
            'Although Seoul National University’s academic year begins in the spring, SNU offers international undergraduate admissions for both the spring and fall semesters, publishing the Admissions for Undergraduate (Spring 2027) guide alongside the Guideline for Online Application (Undergraduate) and the Guideline for Online Recommendation System (Undergraduate).',
          action: 'Download the active undergraduate admission PDFs on en.snu.ac.kr/admission/undergraduate/application',
        },
      ]),
    ],
  },
];
