// Wave 25A expansion — reviewed programme eligibility profiles for all 16 Wave 24B institutions
// plus University of Victoria (Canada), KU Leuven (Europe), Charles Darwin University (Australia & NZ),
// Carnegie Mellon University in Qatar (Middle East), and Almaty Management University (Russia & CIS)
// for 9/9 destination parity (21 routes total: 380 -> 401 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-14.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave25a = '2026-12-14';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 24B (16 institutions)
const ppaApply = 'https://ppacademy.co.uk/how-to-apply/';
const ppaFees = 'https://ppacademy.co.uk/fees-term-dates/';
const ppaFaq = 'https://ppacademy.co.uk/faq/';
const acmCourses = 'https://acm.ac.uk/courses/';
const acmFees = 'https://acm.ac.uk/fees/';
const csuAdmissions = 'https://www.csuohio.edu/admissions';
const csuBursar = 'https://www.csuohio.edu/bursar/tuition-and-fees';
const csuGlance = 'https://www.csuohio.edu/about-csu/glance';
const ciaReq = 'https://www.cia.edu/application-requirements/';
const ciaIntl = 'https://www.cia.edu/international-students/';
const ciaFees = 'https://www.cia.edu/financial-aid/tuition-fees/';
const famuApply = 'https://admissions.famu.edu/apply-now.php';
const famuAbout = 'https://www.famu.edu/about-famu/index.php';
const famuColleges = 'https://www.famu.edu/academics/colleges-and-schools/index.php';
const tscAdmissions = 'https://www.tsc.fl.edu/admissions/';
const tscDates = 'https://www.tsc.fl.edu/academics/dates-and-deadlines/';
const tsuAdmissions = 'https://www.tnstate.edu/admissions/';
const tsuGrad = 'https://www.tnstate.edu/academics/graduate-studies/';
const nsccAdmissions = 'https://www.nscc.edu/admissions/index.php';
const nsccHow = 'https://www.nscc.edu/admissions/how-to-apply/index.php';
const scutUg = 'https://www.scut.edu.cn/en/811/list.htm';
const scutIntl = 'https://www.scut.edu.cn/en/606/list.htm';
const jnuAdm = 'https://english.jnu.edu.cn/admission/list.htm';
const jnuSchools = 'https://english.jnu.edu.cn/schools_colleges/list.htm';
const tietAdm = 'https://www.thapar.edu/admissions';
const tietProg = 'https://www.thapar.edu/programmes';
const pupCac = 'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=CAC';
const pupIntl = 'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=International_Students';
const jguAdm = 'https://jgu.edu.in/admissions/';
const jguIagi = 'https://jgu.edu.in/internationaloffice/';
const dcrustProg = 'https://www.dcrustm.ac.in/dcrustm/programmes';
const dcrustIntl = 'https://www.dcrustm.ac.in/welcome/mynav/338';
const dcrustFees = 'https://www.dcrustm.ac.in/welcome/mynav/190';
const vnsguProfile = 'https://www.vnsgu.ac.in/university_profile';
const vnsguDeans = 'https://www.vnsgu.ac.in/university_Dean_assoc_dean';
const auroFaq = 'https://www.aurouniversity.edu.in/admissions-faqs/';

// 5 Peer Destination Institutions (Canada, Europe, Australia & NZ, Middle East, Russia & CIS)
const uvicHow = 'https://www.uvic.ca/undergraduate/admissions/how-to-apply/index.php';
const uvicTuition = 'https://www.uvic.ca/undergraduate/finances/tuition-costs/index.php';
const kulApply = 'https://www.kuleuven.be/english/apply/application-instructions/apply-to-kuleuven';
const kulDocs = 'https://www.kuleuven.be/english/apply/requested-documents';
const kulLang = 'https://www.kuleuven.be/english/apply/language-requirements';
const cduHow = 'https://www.cdu.edu.au/international/how-apply';
const cduFees = 'https://www.cdu.edu.au/international/how-apply/international-fees-payments';
const cmuqHow = 'https://www.qatar.cmu.edu/admission/how-to-apply/';
const cmuqFees = 'https://www.qatar.cmu.edu/admission/tuition-and-financial-aid/';
const almauCond = 'https://almau.edu.kz/en/admission-conditions/';
const almauComm = 'https://almau.edu.kz/en/admissions-committee/';

export const WAVE25A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Performance Preparation Academy (PPA), Guildford ────
  {
    id: 'ppa-guildford-ba-hons-auditions-and-ucas',
    collegeSlug: 'performance-preparation-academy-guildford',
    university: 'Performance Preparation Academy (PPA), Guildford',
    name: 'BA (Hons) Acting, Musical Theatre & Singing Degrees (DMU-Validated)',
    region: 'uk-ireland',
    officialUrl: ppaApply,
    scope:
      'Dual application via PPA Audition System (GBP 45 fee unless waived) and UCAS Track (DMU code D26), 64/43 UCAS points + 5 GCSEs, and 2027/28 fees.',
    intake: 'September 2027 Entry',
    reviewed: reviewedWave25a,
    rules: [
      ...from(ppaApply, [
        {
          id: 'ppa-dual-application-and-audition',
          kind: 'prepare',
          title: 'Book a PPA audition (GBP 45), add UCAS code D26, and confirm 64/43 Tariff + 5 GCSEs',
          detail:
            'On-campus BA (Hons) applicants must apply through both the PPA Audition System (GBP 45.00 non-refundable audition fee for in-person or self-tape auditions; fee waivers available for qualifying financial barriers) and UCAS Track under institution code D26 (applicants who already used all 5 UCAS choices can add PPA later via UCAS Extra). September 2027 auditions run from November 2026 through May. Entry requires 64 UCAS Tariff points for 3-year BA (Hons) degrees (or 43 points for 4-year Foundation Year routes) plus at least 5 GCSEs including English Language at Grade C / Grade 4 (or equivalent); the online BA (Hons) Performance Level 6 Top-Up requires a recognised performing arts diploma and no audition.',
          action: 'Check UCAS course codes (W411, W312, W414, W412, W313), entry tariffs, and audition dates on ppacademy.co.uk/how-to-apply/',
        },
      ]),
      ...from(ppaFaq, [
        {
          id: 'ppa-age-and-ucas-track-acceptance',
          kind: 'confirm',
          title: 'Confirm age 18+ rule and mandatory UCAS Track offer acceptance',
          detail:
            'All PPA students must be aged 18 or over by the start of the course, and a place on an undergraduate degree cannot be accepted unless the offer has been processed through UCAS Track.',
          action: 'Review age, UCAS Track acceptance, and online Top-Up FAQs on ppacademy.co.uk/faq/',
        },
      ]),
      ...from(ppaFees, [
        {
          id: 'ppa-2027-28-tuition-and-vocational-charge',
          kind: 'confirm',
          title: 'Budget for 2027/28 tuition (GBP 10,050/yr) plus GBP 2,000/yr private vocational fee',
          detail:
            'For new students joining from September 2027, De Montfort University-contracted BA (Hons) tuition is GBP 10,050/year (eligible for UK Student Finance tuition loans up to GBP 10,050), plus an additional GBP 2,000/year vocational hours fee payable privately to PPA on 3-year degrees and Years 1–3 of Foundation courses. Students paying tuition privately also pay a GBP 500 security deposit on accepting their offer, refunded when the student completes the course.',
          action: 'Review 2027/28 DMU tuition and PPA vocational fee breakdown on ppacademy.co.uk/fees-term-dates/',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — Academy of Contemporary Music (ACM), Guildford ──────
  {
    id: 'acm-guildford-creative-degrees-and-fees',
    collegeSlug: 'academy-of-contemporary-music-guildford',
    university: 'Academy of Contemporary Music (ACM), Guildford',
    name: 'Music, Production, Business & Games Degrees (2027/28 Schedule)',
    region: 'uk-ireland',
    officialUrl: acmFees,
    scope:
      'ACM Creative Industries pathways (Diploma, 3-Year Standard, 2-Year Accelerated, 2+1 Integrated Master’s, Postgraduate) and 2027/28 UK vs London-only international campus fee rules.',
    intake: 'Academic Year 2027/28',
    reviewed: reviewedWave25a,
    rules: [
      ...from(acmCourses, [
        {
          id: 'acm-select-pathway-and-route',
          kind: 'prepare',
          title: 'Choose creative discipline and 3-year standard vs 2-year accelerated study route',
          detail:
            'ACM’s Creative Industries Futures pathways span Music Performance, Music Production, Music Business, Live Production, Creative Artist (Songwriting/Rap MC), and Games Development across Level 3 Diploma, Foundation Year, 3-Year Standard Degree, 2-Year Accelerated Degree, 2+1 Integrated Master’s, and Postgraduate study.',
          action: 'Review course levels and campus availability on acm.ac.uk/courses/',
        },
      ]),
      ...from(acmFees, [
        {
          id: 'acm-2027-28-uk-vs-london-only-intl',
          kind: 'confirm',
          title: 'Confirm 2027/28 UK fees and London-only campus restriction for international students',
          detail:
            'For Academic Year 2027/28, UK Bachelor’s tuition is GBP 10,050/year (3-year standard) or GBP 15,075/year (2-year accelerated), and standalone Master’s is GBP 10,950 full-time/online or GBP 6,760/year part-time. International on-campus Bachelor’s (GBP 15,350/yr standard; GBP 22,600/yr accelerated) and full-time Master’s (GBP 15,075) are designated London Only, while Online Master’s is GBP 10,950 and EU/EEA/Swiss discounts apply (GBP 1,500 UG; GBP 4,000 FT Master’s).',
          action: 'Confirm campus eligibility and 2027/28 tuition on acm.ac.uk/fees/',
        },
      ]),
    ],
  },

  // ── 3. USA — Cleveland State University (Cleveland, OH) ───────────────────
  {
    id: 'cleveland-state-university-admissions-and-bursar',
    collegeSlug: 'cleveland-state-university',
    university: 'Cleveland State University',
    name: 'Undergraduate, Graduate, Law & International Admissions',
    region: 'usa',
    officialUrl: csuAdmissions,
    scope:
      'CSU admission channels (Undergraduate, Transfer, Graduate, Law, International), Fall 2027 Cleveland State Commitment, and separate Bursar F-1/J-1 vs domestic schedules.',
    intake: '2026–27 & Fall 2027 Cycles',
    reviewed: reviewedWave25a,
    rules: [
      ...from(csuAdmissions, [
        {
          id: 'csu-channel-and-fall-2027-commitment',
          kind: 'prepare',
          title: 'Select your CSU admission track and check Fall 2027 Cleveland State Commitment',
          detail:
            'Cleveland State University routes Undergraduate, Transfer, Graduate, College of Law, and International candidates through dedicated offices. For incoming freshmen starting Fall 2027, the Cleveland State Commitment covers remaining tuition and mandatory fees after federal grants and scholarships for eligible high school graduates with a 3.0+ GPA and family AGI of USD 125,000 or less.',
          action: 'Review CSU admission tracks and Fall 2027 Commitment criteria on csuohio.edu/admissions',
        },
      ]),
      ...from(csuBursar, [
        {
          id: 'csu-bursar-f1-j1-separation',
          kind: 'confirm',
          title: 'Check Bursar schedule for domestic non-resident vs international F-1/J-1 rates',
          detail:
            'CSU’s Office of the Bursar publishes separate 2026–2027 schedules for domestic out-of-state non-residents and international students on F-1 or J-1 visas, alongside non-refundable per-credit course fees (Engineering USD 36/credit, Graduate Business USD 17/credit, eLearning USD 25/credit).',
          action: 'Confirm programme and residency fee schedules on csuohio.edu/bursar/tuition-and-fees',
        },
      ]),
      ...from(csuGlance, [
        {
          id: 'csu-yearly-benchmark-fees',
          kind: 'confirm',
          title: 'Review published yearly tuition benchmarks across Ohio UG, OOS, Grad, and Law',
          detail:
            'CSU’s At a Glance profile cites yearly figures of USD 13,658 (Ohio undergraduate, 12–18 credits), USD 19,544 (out-of-state undergraduate, 12–18 credits), USD 14,169 (Ohio graduate), and USD 29,452 (Ohio law); confirm exact cohort billing with the Bursar.',
          action: 'Compare yearly benchmark rates on csuohio.edu/about-csu/glance',
        },
      ]),
    ],
  },

  // ── 4. USA — Cleveland Institute of Art (Cleveland, OH) ───────────────────
  {
    id: 'cleveland-institute-of-art-bfa-portfolio-and-costs',
    collegeSlug: 'cleveland-institute-of-art',
    university: 'Cleveland Institute of Art',
    name: 'Bachelor of Fine Arts (BFA) Admissions & Portfolio',
    region: 'usa',
    officialUrl: ciaReq,
    scope:
      'Free Common App / CIA Application, 12–20 artwork portfolio, Early Action (Dec 1) / RD (Mar 1) deadlines, international English minimums & I-20 packet, and 2026–27 BFA tuition.',
    intake: '2026–27 Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(ciaReq, [
        {
          id: 'cia-free-app-portfolio-and-deadlines',
          kind: 'prepare',
          title: 'Submit free Common App or CIA App plus 12–20 artwork portfolio by Dec 1 / Mar 1',
          detail:
            'Applying via Common App or the CIA Online Application is free and requires a personal statement, official high school transcripts (or GED; plus college transcripts for transfers), and a 12-to-20-piece visual portfolio via CIA portal or SlideRoom (non-native English speakers also note CIA’s requirements-page English benchmarks including TOEFL iBT 60). First-year deadlines are November 15 (Spring), December 1 (Fall Early Action), and March 1 (Fall Regular Decision; May 1 deposit).',
          action: 'Check portfolio guidelines and transfer/first-year deadlines on cia.edu/application-requirements/',
        },
      ]),
      ...from(ciaIntl, [
        {
          id: 'cia-intl-english-i20-and-merit',
          kind: 'confirm',
          title: 'Meet international English minimums (IELTS 5.5 / DET 95 / TOEFL iBT 3.5) and I-20 rules',
          detail:
            'Non-native English speakers must meet IELTS 5.5, Duolingo 95, SAT EBRW 520, ACT English & Reading 39, or TOEFL iBT 3.5 as published on CIA’s International Students page. Admitted F-1 entrants submit a financial packet, bank statement covering one year of costs, passport bio page, and Financial Affidavit for I-20 issuance; international merit scholarships reach up to USD 30,000.',
          action: 'Verify English scores, I-20 documents, and merit awards on cia.edu/international-students/',
        },
      ]),
      ...from(ciaFees, [
        {
          id: 'cia-2026-27-bfa-tuition-and-fees',
          kind: 'confirm',
          title: 'Budget for 2026–27 BFA tuition (USD 47,540/yr) and standard fees (USD 3,360/yr)',
          detail:
            'CIA’s 2026–27 schedule sets full-time BFA tuition (12–18 credits) at USD 47,540/year (USD 23,770/semester) plus USD 3,360/year in standard fees, USD 500 first-year supplies kit, USD 235 orientation fee, USD 300 tuition deposit, and USD 625 International Student Orientation Fee where applicable (incoming on-campus COA USD 72,205).',
          action: 'Review 2026–27 tuition, housing, and COA tables on cia.edu/financial-aid/tuition-fees/',
        },
      ]),
    ],
  },

  // ── 5. USA — Florida A&M University (Tallahassee, FL) ─────────────────────
  {
    id: 'florida-am-university-common-app-and-institutional-routes',
    collegeSlug: 'florida-a-and-m-university',
    university: 'Florida A&M University',
    name: 'Undergraduate, Transfer, Graduate & Law Admissions',
    region: 'usa',
    officialUrl: famuApply,
    scope:
      'Portal routing between Common App (domestic & international freshmen) and FAMU Institutional App (transfer, Ignite, graduate, online, College of Law) plus published FTIC benchmarks.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(famuApply, [
        {
          id: 'famu-portal-selection',
          kind: 'prepare',
          title: 'Apply via Common App (freshmen) or FAMU Institutional App (transfer, grad, law)',
          detail:
            'Both domestic and international first-time-in-college freshman applicants (in-person and online) apply through the Common App, while transfer, re-admit, graduate, online master’s/doctoral, and College of Law applicants submit through FAMU’s institutional application portals.',
          action: 'Select the matching FAMU application portal on admissions.famu.edu/apply-now.php',
        },
      ]),
      ...from(famuAbout, [
        {
          id: 'famu-ftic-profile-and-campuses',
          kind: 'confirm',
          title: 'Review published 2025–2026 FTIC reference profile and multi-city Florida campuses',
          detail:
            'FAMU enrols nearly 10,000 students from across the United States and more than 70 countries, anchored in Tallahassee with satellite sites including the College of Law in Orlando and Pharmacy sites in Crestview, Tampa, Jacksonville, and Miami. As a published reference benchmark (not a rigid cutoff), FAMU’s 2025–2026 admitted first-time-in-college profile lists an average 3.83 GPA, 22 ACT, 90.7% retention rate, and 17.25% acceptance rate; confirm active State University System of Florida test rules on admissions.famu.edu.',
          action: 'Review campus locations and FTIC profile details on famu.edu/about-famu/index.php',
        },
      ]),
      ...from(famuColleges, [
        {
          id: 'famu-fourteen-colleges-and-degrees',
          kind: 'confirm',
          title: 'Confirm target school across FAMU’s 14 colleges and schools',
          detail:
            'FAMU offers 54 bachelor’s degrees, 29 master’s degrees, 3 professional degrees, and 12 doctoral degrees across 14 colleges and schools, including the joint FAMU-FSU College of Engineering shared with Florida State University.',
          action: 'Browse FAMU’s 14 colleges and schools on famu.edu/academics/colleges-and-schools/index.php',
        },
      ]),
    ],
  },

  // ── 6. USA — Tallahassee State College (Tallahassee, FL) ──────────────────
  {
    id: 'tallahassee-state-college-open-access-and-f1-calendar',
    collegeSlug: 'tallahassee-state-college',
    university: 'Tallahassee State College',
    name: 'Associate Transfer (Aspire/Ignite), Bachelor’s & Certificate Admissions',
    region: 'usa',
    officialUrl: tscAdmissions,
    scope:
      'Fee-free no-essay TSC admissions portal, 100+ degree/certificate routes (incl. 4 bachelor’s degrees & FSU Aspire / FAMU Ignite transfer), and published F-1 session deadlines.',
    intake: 'Fall 2026 & Spring 2027 Sessions',
    reviewed: reviewedWave25a,
    rules: [
      ...from(tscAdmissions, [
        {
          id: 'tsc-free-application-and-transfer-tracks',
          kind: 'prepare',
          title: 'Submit TSC’s fee-free, no-essay online application and choose your degree track',
          detail:
            'Tallahassee State College charges no application fee and requires no essays across 100+ degree and certificate programmes — including university transfer tracks with formal Aspire (to FSU) and Ignite (to FAMU) partnerships, 20+ A.S. degrees, four bachelor’s degrees (two Education, one Business, one Nursing), and workforce certificates.',
          action: 'Start your online application and explore Aspire/Ignite tracks on tsc.fl.edu/admissions/',
        },
      ]),
      ...from(tscDates, [
        {
          id: 'tsc-session-starts-and-f1-deadline',
          kind: 'confirm',
          title: 'Track Main/Express session starts and earlier F-1 Student Admission Deadlines',
          detail:
            'TSC runs Main and Express sessions each semester (e.g. Fall 2026 Main starts August 17, September Express September 8, October Express October 14; Spring 2027 begins January 6). International applicants must meet the earlier F-1 Student Admission Deadline published on the academic calendar (July 1 for all Fall 2026 sessions).',
          action: 'Check active semester calendars, F-1 cutoffs, and aid priority dates on tsc.fl.edu/academics/dates-and-deadlines/',
        },
      ]),
    ],
  },

  // ── 7. USA — Tennessee State University (Nashville, TN) ───────────────────
  {
    id: 'tennessee-state-university-ug-intl-and-grad-routes',
    collegeSlug: 'tennessee-state-university',
    university: 'Tennessee State University',
    name: 'Undergraduate, Transfer, International & Graduate Admissions',
    region: 'usa',
    officialUrl: tsuAdmissions,
    scope:
      'Dedicated TSU pathways for Undergraduate, Transfer, International, Veteran Affairs, Non-Degree, and department-level School of Graduate & Professional Studies requirements.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(tsuAdmissions, [
        {
          id: 'tsu-applicant-category-routing',
          kind: 'prepare',
          title: 'Choose the matching TSU admission pathway across UG, Transfer, or International',
          detail:
            'Tennessee State University maintains dedicated admissions pathways for Undergraduate, Transfer, International, Veteran Affairs, Non-Degree Seeking, and Graduate candidates across its eight academic colleges in Nashville; verify current GPA, test-score, English-proficiency, and semester deadlines before applying.',
          action: 'Review TSU admission categories and application portals on tnstate.edu/admissions/',
        },
      ]),
      ...from(tsuGrad, [
        {
          id: 'tsu-grad-college-specific-rules',
          kind: 'confirm',
          title: 'Check individual academic college pages and the current TSU Graduate Catalog',
          detail:
            'TSU’s School of Graduate & Professional Studies advises prospective master’s, doctoral, and non-degree graduate applicants to review both the current graduate catalog and their target academic college page, as individual departments may enforce additional admission prerequisites, materials, or deadlines.',
          action: 'Verify departmental graduate requirements via tnstate.edu/academics/graduate-studies/',
        },
      ]),
    ],
  },

  // ── 8. USA — Nashville State Community College (Nashville, TN) ────────────
  {
    id: 'nashville-state-community-college-category-and-esl-routes',
    collegeSlug: 'nashville-state-community-college',
    university: 'Nashville State Community College',
    name: 'Transfer Degrees, Technical Certificates, TN Direct & ESL Admissions',
    region: 'usa',
    officialUrl: nsccHow,
    scope:
      'Category-specific NSCC checklists (First-Time, Transfer, Readmitted, Dual Enrollment, International, Veterans), TN Direct registration rule, ESL placement, and Welcome Centers.',
    intake: 'Semester Rolling Intakes',
    reviewed: reviewedWave25a,
    rules: [
      ...from(nsccHow, [
        {
          id: 'nscc-category-checklist-and-esl',
          kind: 'prepare',
          title: 'Follow your NSCC applicant-category checklist and ESL placement pathway if needed',
          detail:
            'Nashville State publishes distinct checklists for First-Time Degree Seekers, Readmitted Degree Seekers, Transfer Students, International Students, and Certificate / Non-Degree Seekers. Non-native English speakers can take an English Language Placement Test to start in NSCC’s ESL programme before college-level coursework.',
          action: 'Select your applicant category and review ESL/international steps on nscc.edu/admissions/how-to-apply/index.php',
        },
      ]),
      ...from(nsccAdmissions, [
        {
          id: 'nscc-tn-direct-and-welcome-centers',
          kind: 'confirm',
          title: 'Complete enrollment under TN Direct, check Dual/Veterans/PLA tracks, and use Welcome Centers',
          detail:
            'Recent Tennessee high school graduates entering through TN Direct Admissions must still complete NSCC’s enrollment steps and class registration; NSCC also maintains Dual Enrollment, Veterans & Military Students, and Prior Learning Assessment (PLA) pathways. Six in-person Welcome Centers plus a Virtual Welcome Center via Zoom (Monday–Friday, 10 a.m.–2 p.m.; WelcomeCenter@nscc.edu) assist with transcripts, financial aid, and orientation.',
          action: 'Verify enrollment steps, PLA/Dual Enrollment tracks, and Welcome Center hours on nscc.edu/admissions/index.php',
        },
      ]),
    ],
  },

  // ── 9. East & SE Asia — South China University of Technology (Guangzhou) ──
  {
    id: 'scut-guangzhou-undergraduate-and-international-degree-routes',
    collegeSlug: 'south-china-university-of-technology',
    university: 'South China University of Technology',
    name: 'Undergraduate, Academic Master’s & Doctoral Admissions (Guangzhou)',
    region: 'east-southeast-asia',
    officialUrl: scutIntl,
    scope:
      'SCUT’s Undergraduate majors (incl. Pilot/Dual-Degree classes) and International Students Degree Programs spanning UG, 26 Academic Master’s majors (9 disciplines), and 8 Doctoral disciplines.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(scutIntl, [
        {
          id: 'scut-intl-ug-masters-doctoral-scope',
          kind: 'confirm',
          title: 'Confirm international degree level across UG, 26 Master’s majors, or 8 Doctoral fields',
          detail:
            'Through its International Students division, SCUT offers undergraduate programmes across science, engineering, economics, management, liberal arts, languages, arts, and architecture; Academic Master’s degrees in 26 majors across 9 disciplines; and Academic Doctoral degrees across 8 disciplines. Confirm active teaching-language (Chinese vs English) rules, scholarships, and X1/X2 visa timelines directly with SCUT.',
          action: 'Review SCUT’s international degree scope on scut.edu.cn/en/606/list.htm',
        },
      ]),
      ...from(scutUg, [
        {
          id: 'scut-undergraduate-majors-and-pilots',
          kind: 'prepare',
          title: 'Verify campus assignment and undergraduate major / interdisciplinary pilot tracks',
          detail:
            'SCUT’s undergraduate catalogue spans Strengthening Basic Disciplines classes, Engineering Pilot Classes (AI & Low-Altitude Technology, Advanced Materials, Intelligent Equipment), dual bachelor’s combinations, Sino-foreign cooperative Industrial Design, Clinical Medicine, Architecture, and Law across its Wushan, University Town, and Guangzhou International campuses.',
          action: 'Inspect undergraduate majors and faculties on scut.edu.cn/en/811/list.htm',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — Jinan University (Guangzhou, China) ──────────────
  {
    id: 'jinan-university-guangzhou-english-and-graduate-routes',
    collegeSlug: 'jinan-university',
    university: 'Jinan University',
    name: 'Undergraduate, Graduate & English-Taught International School Admissions',
    region: 'east-southeast-asia',
    officialUrl: jnuAdm,
    scope:
      'Jinan University Guangzhou pathways across its schools and colleges, the exclusively English-taught International School, and 2-year English-medium Master’s (MBPE & China Studies).',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(jnuAdm, [
        {
          id: 'jnu-admission-tracks-and-english-masters',
          kind: 'prepare',
          title: 'Choose UG, Graduate, or 2-year English-taught Master’s (MBPE / China Studies)',
          detail:
            'Jinan University structures admissions across Undergraduate, Graduate School, Professional Education, and English-taught degree programmes — highlighting two-year English-medium Master’s degrees including Biomedical & Pharmaceutical Engineering (MBPE) and China Studies open to foreign, Hong Kong, Macao, Taiwan, and overseas Chinese applicants.',
          action: 'Check programme channels, tuition tables, and deadlines on english.jnu.edu.cn/admission/list.htm',
        },
      ]),
      ...from(jnuSchools, [
        {
          id: 'jnu-international-school-english-medium',
          kind: 'confirm',
          title: 'Confirm English-only International School programmes vs Chinese-medium schools',
          detail:
            'Jinan University’s International School collaborates with core academic units to deliver multidisciplinary courses exclusively in English; applicants targeting JNU’s other schools and colleges must confirm active Chinese or English proficiency requirements before applying.',
          action: 'Review JNU schools and the International School overview on english.jnu.edu.cn/schools_colleges/list.htm',
        },
      ]),
    ],
  },

  // ── 11. India — Thapar Institute of Engineering & Technology (Patiala) ────
  {
    id: 'thapar-institute-patiala-be-btech-mba-and-pg-routes',
    collegeSlug: 'thapar-institute-of-engineering-and-technology',
    university: 'Thapar Institute of Engineering and Technology',
    name: 'BE/BTech, BE-MBA, IEP, LMTSM MBA, PG & PhD Admissions',
    region: 'india',
    officialUrl: tietAdm,
    scope:
      'Online admissions at thapar.edu/admissions across TIET’s 7 schools and 10 departments (BE/BTech, Lateral Entry, IEP, LMTSM MBA, ME/MTech, M.Sc., MA, MCA, PhD) per current Admissions Prospectus.',
    intake: 'Annual Admission Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(tietProg, [
        {
          id: 'tiet-programme-selection',
          kind: 'prepare',
          title: 'Select your stream across BE/BTech, IEP, LMTSM MBA, TSLAS, M.Sc., MCA, or PhD',
          detail:
            'TIET Patiala offers BE/BTech across 12 engineering branches, BE Lateral Entry, BE–MBA, the International Engineering Program (IEP), LMTSM MBA, M.Sc., MA, MCA, and Ph.D. programmes across 7 schools, 10 departments, and 13 centres.',
          action: 'Review degree streams and schools on thapar.edu/programmes',
        },
      ]),
      ...from(tietAdm, [
        {
          id: 'tiet-online-form-and-prospectus',
          kind: 'confirm',
          title: 'Apply online via thapar.edu/admissions (incl. ME/MTech) and verify active Prospectus rules',
          detail:
            'Domestic and international candidates apply online via thapar.edu/admissions across UG, ME/MTech, MBA, M.Sc., MA, MCA, and Ph.D. streams (helpline 18002024100; admissions@thapar.edu) and must confirm current-cycle qualifying-exam/merit modes, branch cutoffs, scholarships, and last dates in the active Admissions Prospectus.',
          action: 'Check the active Admissions Prospectus and online portal on thapar.edu/admissions',
        },
      ]),
    ],
  },

  // ── 12. India — Punjabi University, Patiala (Punjab) ──────────────────────
  {
    id: 'punjabi-university-patiala-cac-and-international-routes',
    collegeSlug: 'punjabi-university-patiala',
    university: 'Punjabi University, Patiala',
    name: 'Campus Courses, PhD & International Admissions (CAC)',
    region: 'india',
    officialUrl: pupCac,
    scope:
      'Centralized Admission Cell (CAC) online applications, entrance tests, Handbook of Information & state counselling vs Directorate of International Affairs / ICCR routes.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(pupCac, [
        {
          id: 'pup-cac-handbook-and-counselling',
          kind: 'prepare',
          title: 'Apply through the Centralized Admission Cell (CAC) per the Handbook of Information',
          detail:
            'Punjabi University’s Centralized Admission Cell (CAC, established 2012) manages online applications, online fee payment, course entrance tests, and state-level counselling across all university campus courses and Ph.D. programmes according to the digital Handbook of Information.',
          action: 'Review CAC admission procedures and Handbook of Information on punjabiuniversity.ac.in',
        },
      ]),
      ...from(pupIntl, [
        {
          id: 'pup-directorate-international-affairs',
          kind: 'confirm',
          title: 'Use the Directorate of International Affairs for foreign national & ICCR routes',
          detail:
            'Foreign nationals (including ICCR scholarship candidates) coordinate admissions through the Directorate of International Affairs and register on arrival in Patiala for admission verification, orientation, hostel allocation, and optional Elementary Punjabi classes.',
          action: 'Confirm international admission procedures on punjabiuniversity.ac.in',
        },
      ]),
    ],
  },

  // ── 13. India — O.P. Jindal Global University (Sonipat, Haryana) ──────────
  {
    id: 'op-jindal-global-university-holistic-and-iagi-routes',
    collegeSlug: 'op-jindal-global-university',
    university: 'O.P. Jindal Global University',
    name: 'Residential, Blended, Online, Non-Residential & Doctoral Admissions (12 Schools)',
    region: 'india',
    officialUrl: jguAdm,
    scope:
      'Holistic merit-based JGU admissions across 12 schools spanning UG, PG, blended, online, non-residential, and doctoral tracks with separate admission desks plus IAGI international pathways.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(jguAdm, [
        {
          id: 'jgu-school-specific-holistic-route',
          kind: 'prepare',
          title: 'Confirm school-specific holistic requirements across JGU’s 12 schools and study modes',
          detail:
            'O.P. Jindal Global University conducts holistic, merit-based admissions varying by school and programme across its 12 schools spanning undergraduate, postgraduate, blended, online, non-residential, and doctoral tracks (including JGLS law, JGBS BBA/MBA, JSIA, JSGP, JSLH, JSDA, JSBF, JSJC, JSES, JSPC, JSLL, and JSPH). Dedicated contact desks handle residential (admissions@jgu.edu.in), online (admissionsonline@jgu.edu.in), non-residential, and PhD enquiries.',
          action: 'Check school-specific entrance test rules and deadlines on jgu.edu.in/admissions/',
        },
      ]),
      ...from(jguIagi, [
        {
          id: 'jgu-iagi-global-mobility',
          kind: 'confirm',
          title: 'Coordinate inbound exchange, India Immersion, or dual-degree pathways via IAGI',
          detail:
            'Established in 2017, JGU’s Office of International Affairs & Global Initiatives (IAGI) coordinates inbound Semester Exchange, India Immersion, and Research Internship programmes as well as outbound global exchanges and dual degrees across 600+ partner universities.',
          action: 'Review inbound and outbound international programmes on jgu.edu.in/internationaloffice/',
        },
      ]),
    ],
  },

  // ── 14. India — DCRUST Murthal (Sonipat, Haryana) ─────────────────────────
  {
    id: 'dcrust-murthal-sonipat-technical-and-foreign-routes',
    collegeSlug: 'dcrust-murthal',
    university: 'Deenbandhu Chhotu Ram University of Science and Technology, Murthal',
    name: 'B.Tech., B.Arch., M.Tech., MBA, Integrated Sciences & PhD Admissions',
    region: 'india',
    officialUrl: dcrustProg,
    scope:
      'DCRUST Murthal’s published B.Tech., B.Arch., M.Plan., MBA/BBA–MBA, NEP-2020 integrated science, M.Sc./M.A. & Ph.D. intakes, International Affairs Cell, and session fee verification.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(dcrustProg, [
        {
          id: 'dcrust-degree-and-intake-check',
          kind: 'prepare',
          title: 'Confirm programme intake across B.Tech., B.Arch., MBA, NEP-2020 sciences, and PhD',
          detail:
            'DCRUST Murthal’s published programme schedule spans B.Tech. engineering branches (incl. CSE & ECE 120 seats each), B.Arch. (40 seats), M.Plan. (20), MBA and 5-year Dual BBA–MBA (60 each), BCA (60), NEP-2020 Integrated B.Sc.–M.Sc. Physics and Chemistry (60 each), M.Tech., M.Sc., M.A., PG Diplomas, and Ph.D. programmes under Haryana state and university admission norms.',
          action: 'Check active seat intakes and programme durations on dcrustm.ac.in/dcrustm/programmes',
        },
      ]),
      ...from(dcrustIntl, [
        {
          id: 'dcrust-international-affairs-cell',
          kind: 'confirm',
          title: 'Follow DCRUST’s International Affairs Cell brochure for foreign-student entry',
          detail:
            'Foreign nationals consult DCRUST’s International Affairs Cell page, which hosts the Information Brochure for Foreign Students and Guidelines for Admissions of International Students.',
          action: 'Review foreign-student admission guidelines on dcrustm.ac.in/welcome/mynav/338',
        },
      ]),
      ...from(dcrustFees, [
        {
          id: 'dcrust-verify-current-session-fee-circular',
          kind: 'confirm',
          title: 'Confirm the active session fee circular (website fee archive ends at 2022–23)',
          detail:
            'DCRUST’s Fee Structure page publishes historical UG/PG session PDFs up through 2022–23; applicants for current cycles must verify the latest session fee circular directly with the university (info@dcrustm.org) before paying fees.',
          action: 'Check the fee archive and confirm active-session rates via dcrustm.ac.in/welcome/mynav/190',
        },
      ]),
    ],
  },

  // ── 15. India — Veer Narmad South Gujarat University (Surat, Gujarat) ─────
  {
    id: 'vnsgu-surat-campus-departments-and-affiliated-routes',
    collegeSlug: 'veer-narmad-south-gujarat-university',
    university: 'Veer Narmad South Gujarat University',
    name: 'Campus PG/UG Departments & South Gujarat Affiliated College Admissions',
    region: 'india',
    officialUrl: vnsguProfile,
    scope:
      'Direct Surat campus admissions (25 PG departments, 95 programmes across 12 faculties) vs 283 affiliated colleges under the Gujarat Public Universities Act, 2023 and Uniform Statutes, 2024.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave25a,
    rules: [
      ...from(vnsguProfile, [
        {
          id: 'vnsgu-campus-vs-affiliated-distinction',
          kind: 'confirm',
          title: 'Distinguish Surat campus department admissions (95 programmes, 12 faculties) vs 283 affiliated colleges',
          detail:
            'VNSGU operates 25 Post Graduate Departments / Institutes directly on its 210-acre Surat campus (95 programmes: 36 PG, 4 UG, 3 Integrated, 9 PG Diploma, 5 Certificate, 19 M.Phil., and 19 Ph.D.) across 12 faculties (Arts, Commerce, Science, Education, Management Studies, Rural Studies, Engineering and Technology, Medicine, Law, Computer Science, Homoeopathic, and Architecture), while separately affiliating 283 colleges (34 government, 59 grant-in-aid, 190 self-financed) across 7 South Gujarat districts plus Daman and Dadra & Nagar Haveli.',
          action: 'Verify whether your target course is a campus department or affiliated college on vnsgu.ac.in/university_profile',
        },
      ]),
      ...from(vnsguDeans, [
        {
          id: 'vnsgu-faculty-statutes-and-circulars',
          kind: 'prepare',
          title: 'Confirm faculty Dean office and circulars under Gujarat Public Universities Uniform Statutes',
          detail:
            'Consult VNSGU’s Deans of Faculties directory (operating under the Gujarat Public Universities Act, 2023 and Uniform Statutes, 2024) and confirm active Gujarat centralized or university admission notices, cutoffs, and session fees on vnsgu.ac.in.',
          action: 'Inspect faculty Deans and current admission circulars via vnsgu.ac.in/university_Dean_assoc_dean',
        },
      ]),
    ],
  },

  // ── 16. India — AURO University, Surat (Gujarat) ──────────────────────────
  {
    id: 'auro-university-surat-aet-and-merit-admissions',
    collegeSlug: 'auro-university-surat',
    university: 'AURO University, Surat',
    name: 'Undergraduate, Postgraduate, Law & Doctoral Admissions (50% Floor & AET)',
    region: 'india',
    officialUrl: auroFaq,
    scope:
      'Minimum 50% qualifying threshold (45%–49% ineligible), national test 50th percentile+ or online 50-MCQ AET (no negative marking), first-come first-served merit allocation, and foreign-board review.',
    intake: 'Mid-July / Early August Intake',
    reviewed: reviewedWave25a,
    rules: [
      ...from(auroFaq, [
        {
          id: 'auro-50-percent-and-aet-rule',
          kind: 'confirm',
          title: 'Meet 50% qualifying-exam floor and submit national score (50th %ile+) or take 50-MCQ AET',
          detail:
            'AURO University requires at least 50% in qualifying examinations (explicitly noting that 45% or 49% in Class 12 is not accepted) plus either a national-level entrance test score at the 50th percentile or above, or the online AURO Entrance Test (AET — 50 multiple-choice questions with no negative marking).',
          action: 'Confirm qualifying-percentage and AET rules on aurouniversity.edu.in/admissions-faqs/',
        },
        {
          id: 'auro-merit-fcfs-fulltime-and-foreign',
          kind: 'prepare',
          title: 'Apply early (first-come, first-served merit; full-time only; 30–60 seats per class)',
          detail:
            'Admissions operate strictly on merit on a first-come, first-served basis with no quota categories (typical class intake 30–60; classes start mid-July / early August). All programmes are full-time (outside employment is not permitted during study), and applicants with foreign secondary or undergraduate credentials apply directly to AURO Admissions for grade-point review.',
          action: 'Check intake capacity, scholarships, and foreign-board review steps on aurouniversity.edu.in/admissions-faqs/',
        },
      ]),
    ],
  },

  // ── 17. Canada Peer — University of Victoria (Victoria, BC) ───────────────
  {
    id: 'uvic-undergraduate-educationplannerbc-and-transcripts',
    collegeSlug: 'university-of-victoria',
    university: 'University of Victoria',
    name: 'Undergraduate Degree Admissions (EducationPlannerBC & NetLink ID)',
    region: 'canada',
    officialUrl: uvicHow,
    scope:
      'EducationPlannerBC application fees (CAD 89.50 Canadian transcripts / CAD 184.00 outside-Canada transcripts), NetLink ID portal checklist, STS/IB/international transcript rules, and May 1, 2026 tuition rates.',
    intake: 'September & Term Intakes',
    reviewed: reviewedWave25a,
    rules: [
      ...from(uvicHow, [
        {
          id: 'uvic-epbc-fee-and-no-duplicates',
          kind: 'prepare',
          title: 'Apply once via EducationPlannerBC (CAD 89.50 domestic / CAD 184.00 outside-Canada transcripts)',
          detail:
            'Submit your undergraduate application through EducationPlannerBC (do not submit duplicate applications across portals, as duplicates are cancelled and fees are non-refundable). The application fee is CAD 89.50 if all transcripts come from Canadian institutions, or CAD 184.00 if any transcript comes from outside Canada; UVic emails confirmation within 3–5 business days so you can create your NetLink ID.',
          action: 'Review the 6-step UVic application sequence on uvic.ca/undergraduate/admissions/how-to-apply/index.php',
        },
        {
          id: 'uvic-transcripts-english-and-deposit',
          kind: 'confirm',
          title: 'Submit STS/IB/official transcripts, direct English test scores, and acceptance deposit',
          detail:
            'BC high school students order transcripts via StudentTranscripts Service (distance-learning grades due to the Ministry by June 30 with no extensions); IB applicants upload predicted scores; international and transfer applicants upload in-progress transcripts and arrange official final transcripts plus official English proficiency test scores sent directly by the testing body. Accepting an offer requires paying the acceptance deposit (credited to tuition) by the offer deadline.',
          action: 'Track checklist items, housing/scholarship access, and deferral rules on uvic.ca/undergraduate/admissions/how-to-apply/index.php',
        },
      ]),
      ...from(uvicTuition, [
        {
          id: 'uvic-tuition-estimator-and-ancillary',
          kind: 'confirm',
          title: 'Estimate domestic vs international tuition (rates effective May 1, 2026) and student fees',
          detail:
            'UVic’s Tuition & Costs estimator publishes full-time domestic (Canadian citizen/PR) and international tuition rates effective May 1, 2026 across Undergraduate, Graduate, and Law faculties, noting that separate per-term ancillary/student fees apply and are subject to change for Fall 2026.',
          action: 'Run UVic’s official tuition estimator by faculty on uvic.ca/undergraduate/finances/tuition-costs/index.php',
        },
      ]),
    ],
  },

  // ── 18. Europe Peer — KU Leuven (Leuven, Belgium) ─────────────────────────
  {
    id: 'ku-leuven-international-degree-admissions-and-documents',
    collegeSlug: 'ku-leuven',
    university: 'KU Leuven',
    name: 'Bachelor’s, Master’s & Advanced Master’s Admissions (Non-Flemish Degrees)',
    region: 'europe',
    officialUrl: kulApply,
    scope:
      'KU Leuven 6-step web-app admission workflow, September-only entry rule, Dutch-taught deadlines (1 Feb non-EEA / 22 Sep 2027 final registration), core documents, and language-exemption countries.',
    intake: 'September 2027 Entry',
    reviewed: reviewedWave25a,
    rules: [
      ...from(kulApply, [
        {
          id: 'kul-deadlines-and-september-start',
          kind: 'prepare',
          title: 'Verify programme-specific deadline (1 Feb non-EEA for Dutch-taught; final 22 Sep 2027)',
          detail:
            'Every KU Leuven programme sets its own entry criteria and window (note that KU Leuven does not allow transfers — applicants apply as new students — and diploma-contract programmes start in September only, except the Preparatory programme for Rehabilitation Sciences and Physiotherapy in February). For Dutch-taught programmes, non-EEA applicants face a 1 February deadline, while EEA candidates and Belgian residence-permit holders may apply until final registration (22 September 2027); the portal does not auto-block late submissions.',
          action: 'Check your exact programme window and 6-step instructions on kuleuven.be/english/apply/application-instructions/apply-to-kuleuven',
        },
      ]),
      ...from(kulDocs, [
        {
          id: 'kul-core-documents-and-translations',
          kind: 'prepare',
          title: 'Prepare diploma, transcripts, sworn translations, CV, 1-page motivation letter & fee proof',
          detail:
            'Core required uploads include secondary (for Bachelor’s) or higher-education (for Master’s/Advanced Master’s) diplomas and transcripts, institutional or sworn translations (Bachelor’s documents not in EN/NL/FR/DE/ES/IT/PT/BG/PL/UK need translation into EN/NL/FR/DE; Master’s documents not in EN/NL/FR/DE need translation), passport/national ID (plus Belgian permit if held), a recommended 1-page A4 motivation letter, CV, proof of application fee payment, and any programme-specific test (SAT, ACT, AP Calculus, or OMPT). Mainland Chinese applicants do not need an APS certificate at application time.',
          action: 'Review core and additional document checklists on kuleuven.be/english/apply/requested-documents',
        },
      ]),
      ...from(kulLang, [
        {
          id: 'kul-english-and-dutch-proficiency',
          kind: 'confirm',
          title: 'Meet English proficiency (or 6-country diploma exemption) or Dutch B2/C1 rules',
          detail:
            'Applicants without a prior diploma taught in English in Australia, English-speaking Canada, Ireland, New Zealand, the UK, or the USA must submit an accepted English proficiency test. Dutch-taught programmes require at least B2 Dutch (or C1 for specified programmes) via KU Leuven’s accepted certificates.',
          action: 'Check accepted English and Dutch proficiency certificates on kuleuven.be/english/apply/language-requirements',
        },
      ]),
    ],
  },

  // ── 19. Australia & NZ Peer — Charles Darwin University (Darwin, NT) ──────
  {
    id: 'charles-darwin-university-international-admissions-and-oshc',
    collegeSlug: 'charles-darwin-university',
    university: 'Charles Darwin University',
    name: 'International Higher Education, TAFE & CDUIC Admissions',
    region: 'australia-nz',
    officialUrl: cduHow,
    scope:
      'Fee-free online CDU international application, 18+ age rule, offshore vs onshore closing dates across Semesters 1–3, annual tuition review, SSAF, and mandatory OSHC.',
    intake: 'Semesters 1, 2 & 3 Intakes',
    reviewed: reviewedWave25a,
    rules: [
      ...from(cduHow, [
        {
          id: 'cdu-age-rule-dates-and-fee-free-portal',
          kind: 'prepare',
          title: 'Confirm 18+ rule, offshore vs onshore closing dates, and apply fee-free online',
          detail:
            'CDU charges no application fee for online applications (geographic direct-application restrictions may require applying through an authorised agent) and does not accept international students under 18 unless Department of Home Affairs approves living with a parent, legal custodian, or suitable relative over the age of 21. Check offshore vs onshore closing dates across Higher Education (Semesters 1, 2, and 3), TAFE (Terms 1 & 3), and CDU International College.',
          action: 'Verify active offshore/onshore closing dates and entry rules on cdu.edu.au/international/how-apply',
        },
      ]),
      ...from(cduFees, [
        {
          id: 'cdu-course-fees-ssaf-and-oshc',
          kind: 'confirm',
          title: 'Budget for course-finder annual tuition, SSAF, and mandatory full-visa OSHC',
          detail:
            'CDU publishes annual international tuition fees on each individual course page (subject to annual calendar-year increases) alongside the Student Services and Amenities Fee (SSAF). All student-visa entrants must arrange Overseas Student Health Cover (OSHC) covering the entire duration of their Australian student visa before lodging the visa application.',
          action: 'Check course tuition, SSAF, and OSHC requirements on cdu.edu.au/international/how-apply/international-fees-payments',
        },
      ]),
    ],
  },

  // ── 20. Middle East Peer — Carnegie Mellon University in Qatar (Doha) ─────
  {
    id: 'cmu-qatar-undergraduate-common-app-and-2026-27-costs',
    collegeSlug: 'carnegie-mellon-university-in-qatar',
    university: 'Carnegie Mellon University in Qatar',
    name: 'Undergraduate BSc Admissions (AI, Bio, Business, CS & IS)',
    region: 'middle-east',
    officialUrl: cmuqHow,
    scope:
      'Common App Admission 2027 Regular Decision (Jan 15 deadline; Feb 1 QF Grant; Apr 1 decisions; May 1 enrollment), official school-uploaded transcripts/recommendations, testing, and 2026–2027 USD/QAR COA.',
    intake: 'Fall 2027 Entry (Regular Decision)',
    reviewed: reviewedWave25a,
    rules: [
      ...from(cmuqHow, [
        {
          id: 'cmuq-common-app-deadlines-and-credentials',
          kind: 'prepare',
          title: 'Submit Common App by Jan 15 with school-uploaded transcripts, 2 recommendations & essay',
          detail:
            'CMU-Q offers five undergraduate majors (Artificial Intelligence, Biological Sciences, Business Administration, Computer Science, Information Systems) via the Common Application. Admission 2027 Regular Decision dates are January 15 (application), February 1 (QF Need-Based Grant), April 1 (decisions), and May 1 (enrollment). Official Grades 10–12 transcripts and board results (IGCSE/A-Levels/Indian X & XII) must be uploaded directly by school officials from an official school email, plus one counselor/principal and one teacher recommendation, passport bio page upload, Writing Supplement essay, TOEFL/IELTS/Duolingo (unless waived), and curriculum/major-dependent SAT/ACT testing.',
          action: 'Review Admission 2027 dates and full checklist on qatar.cmu.edu/admission/how-to-apply/',
        },
      ]),
      ...from(cmuqFees, [
        {
          id: 'cmuq-2026-27-tuition-coa-and-ed-aid-rule',
          kind: 'confirm',
          title: 'Check 2026–2027 USD/QAR costs (USD 69,702 tuition) and Early Decision aid restriction',
          detail:
            'CMU-Q tuition matches Pittsburgh: for 2026–2027, first-year tuition is USD 69,702 (QAR 254,412), total tuition & fees USD 72,500 (QAR 264,625), and total on-campus Cost of Attendance USD 86,788 (QAR 316,777), with a non-refundable USD 1,000 enrollment deposit credited to tuition. Note that international applicants outside Qatar are not eligible for QF financial aid during Early Decision (Nov 20 deadline) and cannot apply later if admitted ED; US citizens applying for QF grants must also file FAFSA.',
          action: 'Review 2026–2027 USD/QAR tuition and QF aid rules on qatar.cmu.edu/admission/tuition-and-financial-aid/',
        },
      ]),
    ],
  },

  // ── 21. Russia & CIS Peer — Almaty Management University (Almaty, KZ) ─────
  {
    id: 'almau-almaty-unt-foreign-interview-and-english-routes',
    collegeSlug: 'almaty-management-university',
    university: 'Almaty Management University',
    name: 'Bachelor’s Admissions (Domestic UNT, Foreign Interview & English Dept)',
    region: 'russia',
    officialUrl: almauCond,
    scope:
      'Summer admission window (18 June – 25 August), domestic UNT score thresholds (50+/60 paid; 75 Law; 80 Business), interview-only foreign-citizen route, and English Department scores.',
    intake: 'Summer Admission (18 June – 25 August)',
    reviewed: reviewedWave25a,
    rules: [
      ...from(almauCond, [
        {
          id: 'almau-domestic-unt-vs-foreign-interview',
          kind: 'confirm',
          title: 'Meet domestic UNT thresholds (50–80 pts) or pass Zoom/MS Teams foreign-citizen interview',
          detail:
            'Bachelor’s admissions run 18 June – 25 August. Domestic school leavers apply with Unified National Testing (UNT) scores above 50 points (60 points for paid admission with 5+ per subject / 3+ in math & reading literacy; 75 points for Law; 80 points for Business Administration). Foreign citizens are admitted without UNT or entrance exams via an online Zoom/MS Teams School interview, followed by in-person original document submission (with notarised Kazakh/Russian/English translations and post-enrolment nostrification) and student-visa invitation processing.',
          action: 'Verify UNT thresholds, medical form 075-U, and foreign-interview registration on almau.edu.kz/en/admission-conditions/',
        },
        {
          id: 'almau-english-department-thresholds',
          kind: 'confirm',
          title: 'Submit IELTS 5.5 / TOEFL iBT 87 (or internal test) for the English Department',
          detail:
            'Applicants entering AlmaU’s English Department require IELTS 5.5, TOEFL iBT 87, TOEFL ITP 460, or TOEFL 560; applicants without an external certificate may take AlmaU’s internal online/offline language examination.',
          action: 'Confirm English Department test scores and internal exam dates on almau.edu.kz/en/admission-conditions/',
        },
      ]),
      ...from(almauComm, [
        {
          id: 'almau-platonus-and-admissions-committee',
          kind: 'prepare',
          title: 'Register online via Platonus and confirm current tuition & grant schedules',
          detail:
            'Applicants register online through AlmaU’s Platonus system and Virtual Admissions Committee (admission@almau.edu.kz), checking current-year tuition schedules, Kazakhstan state grant competitions, and dormitory availability prior to enrolment.',
          action: 'Access Platonus registration and Admissions Committee contacts on almau.edu.kz/en/admissions-committee/',
        },
      ]),
    ],
  },
];
