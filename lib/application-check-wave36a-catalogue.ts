// Wave 36A expansion — reviewed programme eligibility profiles for all 18 Wave 35B institutions
// plus 5 previously uncovered peer institutions across the remaining 5 destinations
// (Aberystwyth University [UK & Ireland], Concordia University [Canada], Torrens University
// Australia [Australia & NZ], Hamad Bin Khalifa University [Middle East], and Privolzhsky
// Research Medical University [Russia & CIS]) for full 9/9 destination parity
// (23 net-new routes: 623 -> 646 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page
// verified on 2026-12-16 in scratch/wave36a-consolidated-provenance.json.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave36a = '2026-12-16';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 35B (18 institutions — live HTTP 200 official URLs in wave36a-consolidated-provenance.json)
const wpiUgApply = 'https://www.wpi.edu/admissions/undergraduate/apply';
const wpiGradReq = 'https://www.wpi.edu/admissions/graduate/application-requirements';
const clarkApply = 'https://www.clarku.edu/undergraduate-admissions/apply/';
const clarkIntl = 'https://www.clarku.edu/undergraduate-admissions/apply/international-students/';
const worcesterStateFirst = 'https://www.worcester.edu/admissions-aid/undergraduate-admissions/first-year-students/';
const worcesterStateIntl = 'https://www.worcester.edu/admissions-aid/international-applicants/';
const usfFreshmen = 'https://www.usf.edu/admissions/freshmen/admission-information/how-to-apply.aspx';
const usfGrad = 'https://www.usf.edu/admissions/graduate/admission-information/how-to-apply.aspx';
const utampaFirst = 'https://www.ut.edu/admissions/first-year-admissions';
const utampaCosts = 'https://www.ut.edu/admissions/tuition-and-costs';
const hcflApply = 'https://www.hcfl.edu/admissions/apply-hcc.php';
const uocDom = 'https://studieninteressierte.uni-koeln.de/application_admission__enrolment/index_eng.html';
const uocIntl = 'https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications';
const thkAdm = 'https://www.th-koeln.de/en/academics/application--admission_139431.php';
const thkIntl = 'https://www.th-koeln.de/en/academics/international-prospective-students_138074.php';
const dshsBach = 'https://www.dshs-koeln.de/en/studying/before-starting-university/bachelors-degree-programme';
const dshsMast = 'https://www.dshs-koeln.de/en/studying/before-starting-university/masters-degree-programme';
const pnuIntl = 'https://www.pusan.ac.kr/eng/CMS/Contents/Contents.do?mCode=MN016';
const pnuGrad = 'https://www.pusan.ac.kr/eng/CMS/OrganizationMgr/Undergraduate.do?mCode=MN020';
const pknuCal = 'https://www.pknu.ac.kr/eng/17';
const deuIntl = 'https://www.deu.ac.kr/eng/sub04_01.do';
const deuGrad = 'https://www.deu.ac.kr/eng/sub02_02.do';
const bharathiarPg = 'https://b-u.ac.in/146/pg-admission';
const bharathiarIntl = 'https://b-u.ac.in/148/about-us-centre-international-affairs';
const tnauAdm = 'https://tnau.ac.in/admission/';
const tnauPhd = 'https://tnau.ac.in/doctoral-programmes/';
const gctFees = 'https://gct.ac.in/2026-2027-academic-year-bonafide-fee-structure';
const msubProfile = 'https://msubaroda.ac.in/Brief_Profile_of_MSUB';
const gsvAdm = 'https://gsv.ac.in/admissionprocedure';
const cugAdm = 'https://www.cug.ac.in/admission.php';

// 5 Peer Destination Institutions (UK & Ireland, Canada, Australia & NZ, Middle East, Russia & CIS)
const aberApply = 'https://www.aber.ac.uk/en/study-with-us/international/how-to-apply/';
const aberEnglish = 'https://www.aber.ac.uk/en/study-with-us/international/english-requirements/';
const concordiaApply = 'https://www.concordia.ca/admissions/undergraduate/apply.html';
const concordiaReqs = 'https://www.concordia.ca/admissions/undergraduate/requirements.html';
const concordiaGrad = 'https://www.concordia.ca/gradstudies/future-students/how-to-apply.html';
const torrensApply = 'https://www.torrens.edu.au/how-to-apply';
const torrensDates = 'https://www.torrens.edu.au/how-to-apply/key-dates';
const hbkuUg = 'https://www.hbku.edu.qa/en/undergraduate-admissions';
const hbkuGrad = 'https://www.hbku.edu.qa/en/graduate-admissions';
const prmuIntl = 'https://pimunn.ru/en/admissions/foreign-applicants/';

export const WAVE36A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. USA — Worcester Polytechnic Institute (Wave 35B) ─────────────────────
  {
    id: 'wpi-undergraduate-and-graduate-admissions',
    collegeSlug: 'worcester-polytechnic-institute',
    university: 'Worcester Polytechnic Institute',
    name: 'Undergraduate Common App & Graduate Admissions (2026–2027)',
    region: 'usa',
    officialUrl: wpiUgApply,
    scope:
      'WPI first-year Common Application deadlines (ED I/EA I Nov 1, ED II/EA II Jan 5, RD Feb 1) and graduate application requirements with USD 70 fee and English proficiency thresholds.',
    intake: 'Fall & January Entrance',
    reviewed: reviewedWave36a,
    rules: [
      ...from(wpiUgApply, [
        {
          id: 'wpi-first-year-common-app-rounds',
          kind: 'confirm',
          title: 'Choose ED I/EA I (Nov 1), ED II/EA II (Jan 5), or RD (Feb 1) on Common App',
          detail:
            'All first-year applicants apply via the Common Application under Early Decision I (November 1; binding, minimum USD 25,000 annual scholarship upon admission), Early Action I (November 1), Early Decision II or Early Action II (January 5), or Regular Decision (February 1); January entrance is also offered, and students must be at least 16 by Move-In Day.',
          action: 'Confirm your WPI undergraduate admission round and submit via the Common Application',
        },
      ]),
      ...from(wpiGradReq, [
        {
          id: 'wpi-graduate-fee-and-english-thresholds',
          kind: 'prepare',
          title: 'Prepare graduate transcripts, USD 70 fee, and required English test scores',
          detail:
            'Graduate applicants submit post-secondary transcripts, a statement of purpose, a résumé, program-specific letters of recommendation, and a USD 70 fee (waived for designated online programs; ETS code 3969). Non-native English speakers submit TOEFL, IELTS, or Duolingo scores (most programs: TOEFL 4.5, IELTS 6.5, or Duolingo 115; Business Masters: IELTS 7, TOEFL iBT 4.5 [90 in Business School section], or Duolingo 125 [115 in Business School section]; Business PhD: IELTS 7.5 or TOEFL iBT 4.5 [100 in Business School section], Duolingo not accepted).',
          action: 'Confirm program-specific GRE/GMAT and English waiver eligibility directly on wpi.edu',
        },
      ]),
    ],
  },

  // ── 2. USA — Clark University (Wave 35B) ────────────────────────────────────
  {
    id: 'clark-university-undergraduate-and-international-admissions',
    collegeSlug: 'clark-university',
    university: 'Clark University',
    name: 'First-Year, Transfer & International Undergraduate Admissions',
    region: 'usa',
    officialUrl: clarkApply,
    scope:
      'Clark University Common App / Coalition App deadlines (Nov 1 ED I/EA, Jan 15 ED II/RD, rolling transfer windows) and fee-free international undergraduate submission rules.',
    intake: 'Fall & Spring',
    reviewed: reviewedWave36a,
    rules: [
      ...from(clarkApply, [
        {
          id: 'clark-ug-deadlines-and-materials',
          kind: 'confirm',
          title: 'Submit Common App or Coalition App with Scoir by Nov 1 or Jan 15',
          detail:
            'First-year applicants apply via the Common Application or Coalition Application with Scoir with transcripts, a counselor recommendation, one teacher recommendation, optional interview, and FAFSA under Early Decision I and Early Action (November 1) or Early Decision II and Regular Decision (January 15); rolling transfer windows run February 1 to June 1 (Fall) and September 1 to November 1 (Spring).',
          action: 'Confirm your target round and required academic recommendations on clarku.edu',
        },
      ]),
      ...from(clarkIntl, [
        {
          id: 'clark-intl-fee-free-and-english',
          kind: 'prepare',
          title: 'Prepare three years of transcripts, Certification of Finances, and English scores',
          detail:
            'International undergraduate applicants (non-U.S. citizens/permanent residents) apply fee-free via Common App or Coalition App with Scoir under the same EA/ED/RD dates, submitting three years of transcripts, two recommendations, optional SAT (003279)/ACT (1808), Certification of Finances, and English proficiency indicators (TOEFL iBT 85 or 4.5 on the Jan 2026 scale, IELTS 6.5, Duolingo 120, or PTE 61).',
          action: 'Verify current international English and financial certification documents on clarku.edu',
        },
      ]),
    ],
  },

  // ── 3. USA — Worcester State University (Wave 35B) ──────────────────────────
  {
    id: 'worcester-state-university-undergraduate-and-international-admissions',
    collegeSlug: 'worcester-state-university',
    university: 'Worcester State University',
    name: 'First-Year Undergraduate & F-1/J-1 International Admissions',
    region: 'usa',
    officialUrl: worcesterStateFirst,
    scope:
      'Worcester State University Massachusetts Department of Higher Education (MDHE) 17-unit test-optional first-year review and F-1/J-1 international document deadlines.',
    intake: 'Fall (Nursing/BSOS Fall Only)',
    reviewed: reviewedWave36a,
    rules: [
      ...from(worcesterStateFirst, [
        {
          id: 'worcester-state-mdhe-first-year',
          kind: 'confirm',
          title: 'Meet MDHE 17 college-prep unit standards with official high school transcripts',
          detail:
            'First-year admission follows Massachusetts Department of Higher Education (MDHE) standards (minimum 17 college-prep units) using official high school transcripts; SAT (CEEB 3524) and ACT (1914) are optional, essays and recommendations are optional, and Nursing (BSN) and Occupational Studies (BSOS) accept Fall applications only.',
          action: 'Check your high-school college-prep units and programme start term on worcester.edu',
        },
      ]),
      ...from(worcesterStateIntl, [
        {
          id: 'worcester-state-f1-j1-deadlines',
          kind: 'prepare',
          title: 'Submit all F-1/J-1 documents by April 1 for Fall (Jan 15 firm for BSN/BSOS)',
          detail:
            'F-1/J-1 full-time undergraduate applicants submit all documents by April 1 for Fall entry (January 15 firm for Nursing and Occupational Studies, Fall only; Spring entry is limited to eligible U.S.-based ESL/transfer/change-of-status or visa-deferred students); published 2024–25 estimated full-time annual cost of attendance is USD 34,900 (subject to change).',
          action: 'Confirm international transcript evaluation and I-20 documentation rules on worcester.edu',
        },
      ]),
    ],
  },

  // ── 4. USA — University of South Florida (Wave 35B) ─────────────────────────
  {
    id: 'usf-first-year-and-graduate-admissions',
    collegeSlug: 'university-of-south-florida',
    university: 'University of South Florida',
    name: 'First-Year Undergraduate & Online Graduate Admissions',
    region: 'usa',
    officialUrl: usfFreshmen,
    scope:
      'University of South Florida first-year application (USF portal or Common App, USD 30 fee, STARS, mandatory SAT/ACT/CLT) and online graduate application routes.',
    intake: 'Fall & Summer (UG) & Published Grad',
    reviewed: reviewedWave36a,
    rules: [
      ...from(usfFreshmen, [
        {
          id: 'usf-first-year-stars-and-scores',
          kind: 'prepare',
          title: 'Submit USD 30 application, STARS/transcripts, and official SAT, ACT, or CLT scores',
          detail:
            'First-year applicants apply via USF’s online application or the Common App with a nonrefundable USD 30 fee (or eligible SAT/ACT/CLT fee waiver), submit STARS (or official transcripts for non-U.S. high school coursework), and send official SAT, ACT, or CLT scores directly from the testing agency.',
          action: 'Complete STARS and arrange official SAT, ACT, or CLT score reporting to USF',
        },
      ]),
      ...from(usfGrad, [
        {
          id: 'usf-graduate-online-application',
          kind: 'confirm',
          title: 'Apply via the USF Online Graduate Application (USD 30 fee)',
          detail:
            'Graduate applicants (including international students paying via Flywire) apply through the USF Online Graduate Application with a nonrefundable USD 30 application fee (payable by card, E-Check, or Flywire) and submit official transcripts from each prior higher-education institution.',
          action: 'Confirm department deadlines and supplementary materials directly on usf.edu',
        },
      ]),
    ],
  },

  // ── 5. USA — The University of Tampa (Wave 35B) ─────────────────────────────
  {
    id: 'utampa-first-year-and-international-admissions',
    collegeSlug: 'university-of-tampa',
    university: 'The University of Tampa',
    name: 'First-Year Undergraduate & International Admissions (2026–2027)',
    region: 'usa',
    officialUrl: utampaFirst,
    scope:
      'The University of Tampa first-year test-optional deadlines (ED Nov 1, EA Nov 15, RD Jan 15; USD 40 fee) and published 2026–27 full-time direct costs.',
    intake: 'Fall (ED/EA/RD & Rolling)',
    reviewed: reviewedWave36a,
    rules: [
      ...from(utampaFirst, [
        {
          id: 'utampa-first-year-rounds-and-materials',
          kind: 'confirm',
          title: 'Submit Common App, Coalition App, or UTampa application with USD 40 fee',
          detail:
            'First-year applicants apply via Common App, Coalition App, or UTampa’s online application with a USD 40 nonrefundable fee, official high school transcript or GED results, and essay (SAT/ACT optional) under Early Decision (November 1), Early Action (November 15), or Regular Decision (January 15; rolling thereafter; May 1 deposit).',
          action: 'Select your UTampa application round and prepare your transcript and essay',
        },
      ]),
      ...from(utampaCosts, [
        {
          id: 'utampa-2026-27-costs-and-funding-proof',
          kind: 'confirm',
          title: 'Plan for published 2026–27 annual undergraduate direct costs',
          detail:
            'UTampa publishes 2026–27 full-time undergraduate tuition (12–18 credit hours) at USD 34,716 plus USD 2,544 mandatory fees (USD 37,260 tuition and fees) and USD 15,572 on-campus housing and food (USD 52,832 total direct on-campus cost). Confirm updated tuition and international financial documentation directly on ut.edu.',
          action: 'Review UTampa’s 2026–27 Cost of Attendance and aid options on ut.edu',
        },
      ]),
    ],
  },

  // ── 6. USA — Hillsborough College (Wave 35B) ────────────────────────────────
  {
    id: 'hillsborough-college-domestic-and-f1-admissions',
    collegeSlug: 'hillsborough-college',
    university: 'Hillsborough College',
    name: 'General Degree/Certificate & F-1 International Admissions',
    region: 'usa',
    officialUrl: hcflApply,
    scope:
      'Hillsborough College domestic General Application, Dual Enrollment, and Public Safety Academy channels alongside the separate Center for International Education F-1 route.',
    intake: 'Published Semester Intakes',
    reviewed: reviewedWave36a,
    rules: [
      ...from(hcflApply, [
        {
          id: 'hcfl-channel-selection',
          kind: 'confirm',
          title: 'Select the correct Hillsborough College application channel for your status',
          detail:
            'Domestic degree-seeking, certificate, and transient students submit the online General Application (Florida high school dual-enrolled students use the Dual Enrollment application, and Public Safety Academy applicants apply to the Law or Fire Academy), then activate MyHC / Workday onboarding to register. International F-1 applicants do not use the General Application and instead apply through the Center for International Education.',
          action: 'Start your matching domestic or F-1 international application on hcfl.edu',
        },
      ]),
    ],
  },

  // ── 7. Europe — University of Cologne (Wave 35B) ────────────────────────────
  {
    id: 'university-of-cologne-domestic-and-international-admissions',
    collegeSlug: 'university-of-cologne',
    university: 'University of Cologne',
    name: 'Bachelor, State Examination, Master & Doctoral Admissions',
    region: 'europe',
    officialUrl: uocDom,
    scope:
      'University of Cologne Student Application and Registration Office pathway for German Abitur holders and dedicated international Bachelor, State Examination, Master, and PhD tracks.',
    intake: 'Published Semester Intakes',
    reviewed: reviewedWave36a,
    rules: [
      ...from(uocDom, [
        {
          id: 'uoc-domestic-abitur-route',
          kind: 'confirm',
          title: 'Confirm German higher education entrance qualification and registration office steps',
          detail:
            'Applicants holding a German higher education entrance qualification (usually the Abitur) apply through the Student Application and Registration Office at the AQAS System-Accredited University of Cologne for admission and enrolment.',
          action: 'Check degree-specific admission restrictions and enrolment dates on uni-koeln.de',
        },
      ]),
      ...from(uocIntl, [
        {
          id: 'uoc-international-degree-tracks',
          kind: 'prepare',
          title: 'Follow University of Cologne’s dedicated international degree application track',
          detail:
            'International applicants follow dedicated University of Cologne application, admission, and registration tracks for Bachelor/State Examination, Master, and Doctoral/PhD study. Confirm programme-specific language certificates, deadlines, and German residence rules directly on uni-koeln.de.',
          action: 'Review the University of Cologne international application guide for your degree level',
        },
      ]),
    ],
  },

  // ── 8. Europe — TH Köln — University of Applied Sciences (Wave 35B) ─────────
  {
    id: 'th-koln-bachelor-and-master-admissions',
    collegeSlug: 'th-koln',
    university: 'TH Köln — University of Applied Sciences',
    name: 'Bachelor’s & Master’s Admissions (Domestic & International)',
    region: 'europe',
    officialUrl: thkAdm,
    scope:
      'TH Köln Abitur/Fachhochschulreife/equivalent admission rules (predominantly German-taught programmes) and Team International Degree-Seeking Students guidance for foreign certificates.',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave36a,
    rules: [
      ...from(thkAdm, [
        {
          id: 'thk-qualification-and-language',
          kind: 'confirm',
          title: 'Verify Abitur, Fachhochschulreife, or equivalent qualification and German proficiency',
          detail:
            'Admission to TH Köln requires the Abitur, Fachhochschulreife, or a recognized equivalent qualification, with application channels determined by citizenship, degree program, and previous academic credentials (most study programs are taught in German, requiring an excellent command of the German language).',
          action: 'Check the exact application channel and language requirement for your degree on th-koeln.de',
        },
      ]),
      ...from(thkIntl, [
        {
          id: 'thk-international-degree-seeking-support',
          kind: 'prepare',
          title: 'Consult TH Köln Team International Degree-Seeking Students for foreign credentials',
          detail:
            'International prospective students holding foreign educational certificates who seek a full Bachelor’s or Master’s degree receive guidance from TH Köln’s Team International Degree-Seeking Students on study programs, admission requirements, and application procedures.',
          action: 'Confirm foreign-credential assessment steps and deadlines directly on th-koeln.de',
        },
      ]),
    ],
  },

  // ── 9. Europe — German Sport University Cologne (Wave 35B) ──────────────────
  {
    id: 'dshs-koln-bachelor-and-master-admissions',
    collegeSlug: 'german-sport-university-cologne',
    university: 'German Sport University Cologne',
    name: 'Bachelor’s (with Physical Aptitude Test) & Consecutive Master’s',
    region: 'europe',
    officialUrl: dshsBach,
    scope:
      'German Sport University Cologne admission-restricted six-semester Bachelor’s programmes requiring proof of passing the mandatory Physical aptitude test, plus German- and English-taught Master’s routes.',
    intake: 'Winter (Master’s) & Published Intakes',
    reviewed: reviewedWave36a,
    rules: [
      ...from(dshsBach, [
        {
          id: 'dshs-bachelor-aptitude-test',
          kind: 'prepare',
          title: 'Pass the mandatory Physical aptitude test before applying for Bachelor’s admission',
          detail:
            'All five six-semester Bachelor’s programmes at German Sport University Cologne are full-time, on-campus, and admission-restricted: applicants must hold the Abitur or an equivalent university entrance qualification and provide proof of passing the mandatory Physical aptitude test at the time of application.',
          action: 'Verify Physical aptitude test dates and registration deadlines on dshs-koeln.de',
        },
      ]),
      ...from(dshsMast, [
        {
          id: 'dshs-consecutive-masters',
          kind: 'confirm',
          title: 'Check language and subject criteria for four-semester consecutive Master’s tracks',
          detail:
            'Consecutive four-semester full-time Master’s programmes (M.A. or M.Sc.) are offered in German or English, including English-taught tracks in Sport Management, Human Technology in Sports and Medicine, Psychology in Sport and Exercise, and International Sport Development and Politics.',
          action: 'Confirm your Master’s language certificate and prerequisite credits on dshs-koeln.de',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — Pusan National University (Wave 35B) ───────────────
  {
    id: 'pusan-national-university-international-and-graduate-admissions',
    collegeSlug: 'pusan-national-university',
    university: 'Pusan National University',
    name: 'International Undergraduate & General Graduate School Admissions',
    region: 'east-southeast-asia',
    officialUrl: pnuIntl,
    scope:
      'Pusan National University international undergraduate admission and automatic TOPIK Level 4–6 / English-track scholarship screening alongside General Graduate School degree tracks.',
    intake: 'Spring & Fall',
    reviewed: reviewedWave36a,
    rules: [
      ...from(pnuIntl, [
        {
          id: 'pnu-intl-ug-topik-and-english',
          kind: 'prepare',
          title: 'Submit TOPIK Level 4–6 or Global Studies English scores with admission documents',
          detail:
            'PNU evaluates incoming new and transfer international undergraduate applicants automatically with their admission documents for tuition-deduction scholarships tied to TOPIK Level 4, 5, or 6 (enrolled Department of Global Studies students also qualify with TOEFL iBT 80, IELTS 5.5, NEWTEPS 326, or TOEIC 675).',
          action: 'Check active international undergraduate guidelines and TOPIK/English rules on pusan.ac.kr',
        },
      ]),
      ...from(pnuGrad, [
        {
          id: 'pnu-general-graduate-programs',
          kind: 'confirm',
          title: 'Confirm department eligibility across 87 master’s and 82 doctoral programs',
          detail:
            'Pusan National University’s General Graduate School offers 87 master’s degree programs and 82 doctoral degree programs across humanities, social sciences, natural sciences, engineering, and health fields.',
          action: 'Verify graduate application deadlines and departmental language criteria on pusan.ac.kr',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Pukyong National University (Wave 35B) ─────────────
  {
    id: 'pukyong-national-university-academic-calendar-and-admissions',
    collegeSlug: 'pukyong-national-university',
    university: 'Pukyong National University',
    name: 'Undergraduate & Graduate Semester Intake Planning',
    region: 'east-southeast-asia',
    officialUrl: pknuCal,
    scope:
      'Pukyong National University academic calendar intake planning for Spring (early March) and Fall (early September) degree entry in Busan.',
    intake: 'Spring (March) & Fall (September)',
    reviewed: reviewedWave36a,
    rules: [
      ...from(pknuCal, [
        {
          id: 'pknu-semester-schedule',
          kind: 'confirm',
          title: 'Plan application timing around early March (Spring) and early September (Fall) starts',
          detail:
            'Pukyong National University opens Spring semesters in early March and Fall semesters in early September. Confirm current admission schedules, TOPIK or English language criteria, and tuition directly on pknu.ac.kr before applying.',
          action: 'Verify your degree intake window and required documents on pknu.ac.kr',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Dong-Eui University (Wave 35B) ─────────────────────
  {
    id: 'dong-eui-university-international-and-graduate-admissions',
    collegeSlug: 'dong-eui-university',
    university: 'Dong-Eui University',
    name: 'International Student & Graduate School Admissions',
    region: 'east-southeast-asia',
    officialUrl: deuIntl,
    scope:
      'Dong-Eui University Office of External and International Affairs foreign-student admissions and Graduate School departmental coverage in Busan.',
    intake: 'Spring & Fall',
    reviewed: reviewedWave36a,
    rules: [
      ...from(deuIntl, [
        {
          id: 'deu-intl-office-coordination',
          kind: 'confirm',
          title: 'Apply through the Office of External and International Affairs for foreign admission',
          detail:
            'Dong-Eui University’s Office of External and International Affairs coordinates foreign student admission, accommodation (including Hyomin Residence Hall for 500 students), and academic exchanges across partner universities worldwide.',
          action: 'Confirm international admission guidelines, deadlines, and dormitory rules on deu.ac.kr',
        },
      ]),
      ...from(deuGrad, [
        {
          id: 'deu-graduate-school-departments',
          kind: 'confirm',
          title: 'Verify department entry criteria across Dong-Eui University’s Graduate School',
          detail:
            'Dong-Eui University’s Graduate School lists departments spanning business, healthcare and nursing, Korean medicine, civil, mechanical, electrical, computer, software, chemical, and naval engineering, and art and design.',
          action: 'Check active graduate admission notices and Korean/English language rules on deu.ac.kr',
        },
      ]),
    ],
  },

  // ── 13. India — Bharathiar University (Wave 35B) ────────────────────────────
  {
    id: 'bharathiar-university-pg-and-international-admissions',
    collegeSlug: 'bharathiar-university',
    university: 'Bharathiar University',
    name: 'Postgraduate Admissions (2026–27) & Centre for International Affairs',
    region: 'india',
    officialUrl: bharathiarPg,
    scope:
      'Bharathiar University AY 2026–27 online PG registration (INR 400 / INR 200 SC/ST per programme) and BU-CIA international admission channels (SII and ICCR).',
    intake: 'Academic Year 2026–27',
    reviewed: reviewedWave36a,
    rules: [
      ...from(bharathiarPg, [
        {
          id: 'bharathiar-pg-online-registration',
          kind: 'prepare',
          title: 'Register separately per PG programme at fms.b-u.ac.in/admission',
          detail:
            'For Academic Year 2026–27 PG admissions, applicants register online separately per programme at fms.b-u.ac.in/admission (INR 400 per application; INR 200 for SC/ST candidates with community certificate); selection is based on entrance examination or UG marks up to Semester V / Year II.',
          action: 'Confirm programme-specific entrance test or merit-list dates on b-u.ac.in',
        },
      ]),
      ...from(bharathiarIntl, [
        {
          id: 'bharathiar-intl-bu-cia',
          kind: 'confirm',
          title: 'International applicants apply through BU-CIA, Study in India, or ICCR',
          detail:
            'International students seeking admission to university departments, affiliated colleges, or research centres apply through Bharathiar University’s Centre for International Affairs (BU-CIA), including via Study in India (SII) and ICCR channels.',
          action: 'Contact BU-CIA and confirm international eligibility documents on b-u.ac.in',
        },
      ]),
    ],
  },

  // ── 14. India — Tamil Nadu Agricultural University (Wave 35B) ───────────────
  {
    id: 'tnau-coimbatore-ug-and-doctoral-admissions',
    collegeSlug: 'tamil-nadu-agricultural-university',
    university: 'Tamil Nadu Agricultural University',
    name: 'Undergraduate Counselling (10+2 / ICAR) & Ph.D. Programmes',
    region: 'india',
    officialUrl: tnauAdm,
    scope:
      'TNAU undergraduate admission via 10+2 online counselling (Tamil Nadu native candidates) or ICAR entrance examination (other Indian states) plus 28 SPGS Ph.D. programmes.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave36a,
    rules: [
      ...from(tnauAdm, [
        {
          id: 'tnau-ug-counselling-vs-icar',
          kind: 'confirm',
          title: 'Identify whether you enter via TNAU 10+2 counselling or the ICAR entrance exam',
          detail:
            'For undergraduate programmes, TNAU states there is no separate university entrance examination for Tamil Nadu native candidates — admission is based on qualifying 10+2 performance through TNAU online counselling after board results; candidates from other Indian states apply through the ICAR entrance examination.',
          action: 'Track TNAU online counselling and ICAR notification dates on tnau.ac.in',
        },
      ]),
      ...from(tnauPhd, [
        {
          id: 'tnau-spgs-doctoral',
          kind: 'confirm',
          title: 'Review School of Post Graduate Studies eligibility for 28 Ph.D. programmes',
          detail:
            'The School of Post Graduate Studies (SPGS) at TNAU Coimbatore offers 28 doctoral (Ph.D.) programmes across agriculture, horticulture, forestry, agricultural engineering, biotechnology, and community science.',
          action: 'Confirm current doctoral admission notices and entrance schedules on tnau.ac.in',
        },
      ]),
    ],
  },

  // ── 15. India — Government College of Technology, Coimbatore (Wave 35B) ─────
  {
    id: 'gct-coimbatore-fee-and-admission-circulars',
    collegeSlug: 'government-college-of-technology-coimbatore',
    university: 'Government College of Technology, Coimbatore',
    name: '2026–2027 Engineering Admission & Category Fee Schedule Verification',
    region: 'india',
    officialUrl: gctFees,
    scope:
      'Government College of Technology, Coimbatore published 2026–2027 academic-year bonafide and category fee schedules (FG/SC/ST and NFG/BC/MBC).',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave36a,
    rules: [
      ...from(gctFees, [
        {
          id: 'gct-2026-27-fee-schedules',
          kind: 'confirm',
          title: 'Review 2026–2027 category bonafide and scholarship/loan fee schedules',
          detail:
            'Government College of Technology, Coimbatore publishes official 2026–2027 academic-year bonafide and fee-structure schedules covering loan and scholarship fee structures across FG/SC/ST and NFG/BC/MBC categories. Confirm active TNEA/state counselling and institutional circulars directly on gct.ac.in.',
          action: 'Download the matching 2026–2027 category fee circular on gct.ac.in before reporting',
        },
      ]),
    ],
  },

  // ── 16. India — The Maharaja Sayajirao University of Baroda (Wave 35B) ──────
  {
    id: 'msu-baroda-cbcs-ug-pg-phd-admissions',
    collegeSlug: 'maharaja-sayajirao-university-of-baroda',
    university: 'The Maharaja Sayajirao University of Baroda',
    name: 'CBCS Grant-in-Aid & Value-Added Programmes (UG, PG & Ph.D.)',
    region: 'india',
    officialUrl: msubProfile,
    scope:
      'MSU Baroda multi-faculty Choice Based Credit System (CBCS) programme structure across 14 faculties and 111 departments from undergraduate through doctoral level.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave36a,
    rules: [
      ...from(msubProfile, [
        {
          id: 'msub-faculty-and-program-route',
          kind: 'confirm',
          title: 'Verify faculty-specific Grant-in-Aid or value-added admission criteria',
          detail:
            'MSU Baroda comprises 14 faculties, 111 departments, three constituent colleges, eight institutes, and 13 centers of specialized studies serving more than 46,000 students under a Choice Based Credit System (CBCS) across Grant-in-Aid and value-added programmes from undergraduate through Ph.D. level.',
          action: 'Confirm active faculty admission notices and entrance requirements directly on msubaroda.ac.in',
        },
      ]),
    ],
  },

  // ── 17. India — Gati Shakti Vishwavidyalaya (Wave 35B) ──────────────────────
  {
    id: 'gsv-vadodara-btech-and-mba-admissions',
    collegeSlug: 'gati-shakti-vishwavidyalaya',
    university: 'Gati Shakti Vishwavidyalaya',
    name: 'B.Tech. (JEE Main / JoSAA–CSAB) & MBA Admissions',
    region: 'india',
    officialUrl: gsvAdm,
    scope:
      'Gati Shakti Vishwavidyalaya B.Tech. admission strictly via JEE (Main) and JoSAA/CSAB counselling, plus Regular MBA screening via IMU-CET/CUET-PG/CAT/XAT/MAT and online Entrance Test/PI.',
    intake: 'Annual Academic Cycle',
    reviewed: reviewedWave36a,
    rules: [
      ...from(gsvAdm, [
        {
          id: 'gsv-btech-and-mba-routes',
          kind: 'confirm',
          title: 'Use JEE (Main) + JoSAA/CSAB for B.Tech. or national test + Entrance Test/PI for MBA',
          detail:
            'B.Tech. admissions at Gati Shakti Vishwavidyalaya are conducted strictly via JEE (Main) scores through JoSAA / CSAB counselling (no separate GSV B.Tech. entrance test). Regular MBA applicants are screened on valid IMU-CET, CUET-PG, CAT, XAT, or MAT scores followed by online Entrance Test and Personal Interview via gsvadm.samarth.edu.in.',
          action: 'Register for JoSAA/CSAB (B.Tech.) or gsvadm.samarth.edu.in (MBA) per official GSV notices',
        },
      ]),
    ],
  },

  // ── 18. India — Central University of Gujarat (Wave 35B) ────────────────────
  {
    id: 'central-university-of-gujarat-cuet-admissions',
    collegeSlug: 'central-university-of-gujarat',
    university: 'Central University of Gujarat',
    name: 'Academic Year 2026–27 CUET UG & CUET PG Admissions',
    region: 'india',
    officialUrl: cugAdm,
    scope:
      'Central University of Gujarat AY 2026–27 undergraduate and postgraduate admissions via NTA CUET UG / CUET PG followed by university Online Counselling cum Registration on cug.ac.in.',
    intake: 'Academic Year 2026–27',
    reviewed: reviewedWave36a,
    rules: [
      ...from(cugAdm, [
        {
          id: 'cug-cuet-and-online-counselling',
          kind: 'prepare',
          title: 'Appear for NTA CUET UG / CUET PG and register for CUG Online Counselling cum Registration',
          detail:
            'Central University of Gujarat conducts Academic Year 2026–27 undergraduate and postgraduate admissions through the National Testing Agency’s Common University Entrance Test (CUET UG and CUET PG), followed by CUG’s Online Counselling cum Registration portal on cug.ac.in.',
          action: 'Check CUET subject mapping and CUG Online Counselling cum Registration dates directly on cug.ac.in',
        },
      ]),
    ],
  },

  // ── 19. UK & Ireland — Aberystwyth University (Uncovered Peer) ──────────────
  {
    id: 'aberystwyth-university-international-ug-and-pg-admissions',
    collegeSlug: 'aberystwyth-university',
    university: 'Aberystwyth University',
    name: 'International Undergraduate (UCAS / Direct / CommonApp) & Postgraduate Admissions',
    region: 'uk-ireland',
    officialUrl: aberApply,
    scope:
      'Aberystwyth University international application channels (UCAS, direct undergraduate, CommonApp for U.S. students, and PG Admissions Portal) plus CEFR B2 English proficiency and two-year test validity.',
    intake: 'Published Intakes',
    reviewed: reviewedWave36a,
    rules: [
      ...from(aberApply, [
        {
          id: 'aber-application-channels',
          kind: 'confirm',
          title: 'Choose UCAS, Direct UG, CommonApp (USA), or PG Admissions Portal',
          detail:
            'Aberystwyth University offers international undergraduate entry via UCAS (for UK, EU, and international applicants), direct application (for international students not registered with UCAS), CommonApp (for U.S. applicants), or Clearing, and direct online postgraduate application via the PG Admissions Portal.',
          action: 'Select the matching undergraduate or postgraduate application channel on aber.ac.uk',
        },
      ]),
      ...from(aberEnglish, [
        {
          id: 'aber-english-cefr-b2-two-year',
          kind: 'prepare',
          title: 'Meet CEFR B2 English proficiency in all four components within two years',
          detail:
            'International and EU applicants may apply before sitting an English test (receiving a conditional offer), but Student Visa entrants must satisfy the course English requirement at a minimum CEFR B2 level across speaking, writing, listening, and reading, and English test results are valid for a maximum of two years (exemptions apply to specified Home Office majority English-speaking countries and non-online degrees earned there).',
          action: 'Verify course-specific IELTS/English scores and Student Visa conditions on aber.ac.uk',
        },
      ]),
    ],
  },

  // ── 20. Canada — Concordia University (Uncovered Peer) ──────────────────────
  {
    id: 'concordia-university-undergraduate-and-graduate-admissions',
    collegeSlug: 'concordia-university',
    university: 'Concordia University',
    name: 'Undergraduate (3 Program Choices) & Graduate Admissions',
    region: 'canada',
    officialUrl: concordiaApply,
    scope:
      'Concordia University Fall (March 1; Feb 1 U.S./international recommended) and Winter (Nov 2; Aug 1 U.S./international recommended) undergraduate rules, 3-week English proof window, transcript rules, and graduate steps.',
    intake: 'Fall (September) & Winter (January)',
    reviewed: reviewedWave36a,
    rules: [
      ...from(concordiaApply, [
        {
          id: 'concordia-ug-deadlines-and-choices',
          kind: 'confirm',
          title: 'Rank up to three distinct undergraduate program choices ahead of term deadlines',
          detail:
            'Undergraduate applicants list up to three program choices in priority order (if admitted to one, remaining choices are cancelled). Official deadlines are March 1 for Fall entry (U.S. and international applicants advised to apply no later than February 1 for immigration processing) and November 2 for Winter entry (August 1 for U.S. and international applicants; not all programs open in Winter).',
          action: 'Verify program availability and submit your online application on concordia.ca',
        },
      ]),
      ...from(concordiaReqs, [
        {
          id: 'concordia-transcripts-and-english-window',
          kind: 'prepare',
          title: 'Upload unofficial front-and-back transcripts and meet the 3-week English proof window',
          detail:
            'Applicants upload unofficial front-and-back transcripts (Quebec CEGEP applicants supply their permanent code for BCI retrieval; Ontario OUAC applicants supply their current OUAC number for Fall only), with certified English or French translations where required (notarial certificates are not accepted). Official transcripts are requested only after admission; if English test scores are missing, Concordia normally gives three weeks from its request letter to upload results.',
          action: 'Prepare certified English/French translations and English proficiency proof on concordia.ca',
        },
      ]),
      ...from(concordiaGrad, [
        {
          id: 'concordia-graduate-program-deadlines',
          kind: 'confirm',
          title: 'Check program-specific graduate deadlines across nearly 130 graduate programs',
          detail:
            'Concordia’s School of Graduate Studies offers nearly 130 master’s, PhD, diploma, and certificate programs with program-specific deadlines; U.S. and international applicants are advised to apply early to allow for study permit processing.',
          action: 'Verify your graduate program’s exact deadline and departmental checklist on concordia.ca',
        },
      ]),
    ],
  },

  // ── 21. Australia & NZ — Torrens University Australia (Uncovered Peer) ──────
  {
    id: 'torrens-university-australia-domestic-and-international-admissions',
    collegeSlug: 'torrens-university-australia',
    university: 'Torrens University Australia',
    name: 'Undergraduate, Postgraduate & International Multi-Intake Admissions (2027)',
    region: 'australia-nz',
    officialUrl: torrensApply,
    scope:
      'Torrens University Australia domestic (high school, mature-age, alternative pathway, credit transfer) and international admissions across four main 2027 intakes plus accelerated blocks.',
    intake: '2027 Main Intakes 1–4 & Accelerated',
    reviewed: reviewedWave36a,
    rules: [
      ...from(torrensApply, [
        {
          id: 'torrens-applicant-pathways',
          kind: 'confirm',
          title: 'Identify your domestic, mature-age, pathway, or international entry route',
          detail:
            'Torrens University Australia accepts online undergraduate and postgraduate applications across domestic high school, mature-age (more than 2 years post-Year 12, VET, or work/life experience), Recognition of Prior Learning / credit transfer, and international student routes (for applicants who are not Australian/New Zealand citizens, Australian permanent residents, or humanitarian visa holders).',
          action: 'Confirm course-specific entry requirements, portfolios, or interviews on torrens.edu.au',
        },
      ]),
      ...from(torrensDates, [
        {
          id: 'torrens-2027-intakes-and-census',
          kind: 'confirm',
          title: 'Target one of the four main 2027 intakes and check domestic vs international cutoffs',
          detail:
            'Torrens University Australia schedules four main 2027 intakes — Main Intake 1 (15 Feb 2027, census 5 Mar), Main Intake 2 (31 May 2027, census 18 Jun), Main Intake 3 (13 Sep 2027, census 1 Oct), and Main Intake 4 (1 Nov 2027, census 19 Nov, select courses only) — plus Summer School and two accelerated intakes. International students must finalise enrolment one calendar day before the study-period start date to avoid financial liability.',
          action: 'Verify intake availability for your course and campus directly on torrens.edu.au',
        },
      ]),
    ],
  },

  // ── 22. Middle East — Hamad Bin Khalifa University (Uncovered Peer) ─────────
  {
    id: 'hbku-doha-undergraduate-and-graduate-admissions',
    collegeSlug: 'hamad-bin-khalifa-university',
    university: 'Hamad Bin Khalifa University',
    name: 'Undergraduate (Fall Only) & Graduate Admissions (2026–2027)',
    region: 'middle-east',
    officialUrl: hbkuUg,
    scope:
      'Hamad Bin Khalifa University Fall undergraduate admissions (open Sep 1, 2026; deadline Mar 1, 2027; IELTS/TOEFL mandatory, SAT/ACT test-optional) and graduate deadlines (international Feb 1, 2027; Qatari/resident funding Mar 15, 2027).',
    intake: 'Fall 2027',
    reviewed: reviewedWave36a,
    rules: [
      ...from(hbkuUg, [
        {
          id: 'hbku-ug-fall-cycle-and-testing',
          kind: 'prepare',
          title: 'Submit one Fall undergraduate application by March 1, 2027 with IELTS/TOEFL',
          detail:
            'HBKU accepts undergraduate applications for Fall entry only (no Spring intake; no admission deferrals; application deadline March 1, 2027; decisions mid to late April). Applicants submit one online application listing first and optional second major choices; IELTS or TOEFL is mandatory while SAT/ACT is test-optional.',
          action: 'Create your HBKU application account and upload supporting documents and referees',
        },
      ]),
      ...from(hbkuGrad, [
        {
          id: 'hbku-grad-2027-deadlines',
          kind: 'confirm',
          title: 'Meet February 1, 2027 (international) or March 15, 2027 (Qatari/resident funding) graduate deadlines',
          detail:
            'HBKU graduate applications opened October 1, 2026 (up to two applications per academic year across HBKU colleges including Science and Engineering, Health and Life Sciences, Humanities and Social Sciences, Law, Public Policy, and Economics and Management): international graduate applicants apply by February 1, 2027, and Qatari/resident applicants seeking funding apply by March 15, 2027.',
          action: 'Confirm college-specific graduate entry criteria and references directly on hbku.edu.qa',
        },
      ]),
    ],
  },

  // ── 23. Russia & CIS — Privolzhsky Research Medical University (Uncovered Peer) ─
  {
    id: 'prmu-nizhny-novgorod-foreign-medical-admissions',
    collegeSlug: 'privolzhsky-research-medical-university',
    university: 'Privolzhsky Research Medical University',
    name: 'International Admissions — General Medicine, Pharmacy & Dentistry',
    region: 'russia',
    officialUrl: prmuIntl,
    scope:
      'Privolzhsky Research Medical University (PRMU) international application workflow across Specialty, Residency, Master’s, and PhD levels in General Medicine, Pharmacy, and Dentistry.',
    intake: 'Annual Academic Intake',
    reviewed: reviewedWave36a,
    rules: [
      ...from(prmuIntl, [
        {
          id: 'prmu-foreign-documents-and-exams',
          kind: 'prepare',
          title: 'Prepare notarized Russian translations, legalization/apostille, and entrance exams',
          detail:
            'International applicants select their level (Specialty, Residency, Master Degree, or PhD) and specialty (General Medicine, Pharmacy, or Dentistry), contact admission@pimunn.net, and prepare: passport with notarized Russian translation, prior education diploma/certificate with annexes and notarized Russian translation, consular legalization or apostille (by country), Russian recognition certificate where required, and a medical health certificate with notarized Russian translation. Applications are filed online via PRMU’s personal applicant account in Russian followed by online or offline entrance exams.',
          action: 'Confirm entrance exam subjects, Russian recognition rules, and invitation timelines on pimunn.ru',
        },
      ]),
    ],
  },
];
