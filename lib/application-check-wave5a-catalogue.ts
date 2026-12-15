// Wave 5A expansion — reviewed programme eligibility profiles across all 9 peer destinations.
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-04.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave5a = '2026-12-04';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const aucklandBeHons = 'https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/bachelor-of-engineering-honours-behons.html';
const adelaideBcomp = 'https://adelaide.edu.au/study/degrees/bachelor-of-computer-science/';
const mcgillMmaAdm = 'https://www.mcgill.ca/desautels/programs/mma/inperson/admissions';
const dalMacsc = 'https://www.dal.ca/study/programs/graduate-professional/applied-computer-science-macsc.html';
const mcmasterMeng = 'https://www.eng.mcmaster.ca/cas/degree-options/computing-and-software-meng/';
const utokyoGscElig = 'https://www.s.u-tokyo.ac.jp/GSC/admissions/eligibility.html';
const utokyoGscApp = 'https://www.s.u-tokyo.ac.jp/GSC/admissions/application.html';
const muicOverseas = 'https://muic.mahidol.ac.th/en/study-at-muic/admissions-requirement/undergraduate-admission/overseas-students';
const hkuIntl = 'https://admissions.hku.hk/apply/international-qualifications';
const uppsalaCs = 'https://www.uu.se/en/study/programme/masters-programme-computer-science';
const maastrichtDsdm = 'https://www.maastrichtuniversity.nl/education/master/programmes/data-science-decision-making/admission-requirements';
const tudelftCsNonEu = 'https://www.tudelft.nl/en/education/programmes/masters/cs/msc-computer-science/admission-and-application/non-eu-efta-applicants-with-an-international-bachelor-degree';
const tudelftCsDutch = 'https://www.tudelft.nl/en/education/programmes/masters/cs/msc-computer-science/admission-and-application/applicants-with-a-dutch-bachelor-degree';
const iiscBsSel = 'https://bs-ug.iisc.ac.in/admissions/selection-process';
const iiithDasa = 'https://ugadmissions.iiit.ac.in/dasa/';
const iimcMbaexPol = 'https://www.iimcal.ac.in/programs/pgpex/admissions/admissions-policy';
const bhamDubaiCs = 'https://www.birmingham.ac.uk/dubai/study/undergraduate/subjects/computer-science-courses/computer-science-bsc';
const audUgAdm = 'https://www.aud.edu/admissions/undergraduate/undergraduate-admissions/';
const rcsiBahrainMed = 'https://www.rcsi.com/bahrain/undergraduate/medicine/entry-requirements';
const auaUgAdm = 'https://admissions.aua.am/ugrad/application-requirements/';
const tpuAdm = 'https://tpu.ru/en/education/admission/';
const ihsmUg = 'https://ism.edu.kg/undergraduate-applicants';
const mancBscCs = 'https://www.manchester.ac.uk/study/undergraduate/courses/2027/00560/bsc-computer-science/';
const galwayGy350 = 'https://www.universityofgalway.ie/courses/undergraduate-courses/computer-science-and-information-technology.html';
const gatechOmscs = 'https://omscs.gatech.edu/admission-criteria';
const cmuMsml = 'https://ml.cmu.edu/academics/primary-ms-machine-learning-masters';

export const WAVE5A_PROGRAMMES: CheckProgramme[] = [
  // ── Australia & New Zealand ───────────────────────────────────────────────
  {
    id: 'auckland-behons-engineering',
    collegeSlug: 'university-of-auckland',
    university: 'University of Auckland',
    name: 'Bachelor of Engineering (Honours) (BE(Hons))',
    region: 'australia-nz',
    officialUrl: aucklandBeHons,
    scope: '2027 entry into the four-year BE(Hons) at Auckland. Covers secondary-school, overseas tertiary transfer (GPE 5.0) and English requirements; entry remains subject to available spaces.',
    intake: 'Semester One 2027',
    reviewed: reviewedWave5a,
    rules: from(aucklandBeHons, [
      {
        id: 'calculus-physics-and-grade',
        kind: 'confirm',
        title: 'Calculus and physics background plus school or tertiary GPE standard',
        detail: 'Auckland requires a sound background in calculus and physics alongside the qualification-specific rank score or, for applicants transferring from overseas tertiary study, a Grade Point Equivalent (GPE) of at least 5.0. Entry is competitive and subject to space availability.',
        action: 'Check Auckland’s BE(Hons) calculus, physics and rank/GPE criteria for your qualification',
        ways: [
          {
            id: 'bsc-semester-two-pathway',
            title: 'Alternative Semester Two pathway via Bachelor of Science (BSc)',
            detail: 'The programme page notes that applicants who demonstrate sufficient ability in engineering-related and approved study in the Bachelor of Science (BSc) programme may be considered for BE(Hons) admission in Semester Two.',
            sourceUrl: aucklandBeHons,
            checked: reviewedWave5a,
            action: 'Read Auckland’s Alternative Pathway via Faculty of Science if you lack direct Semester One entry',
          },
          {
            id: 'foundation-programme',
            title: 'Preparation and foundation programmes',
            detail: 'Applicants needing to bridge an educational gap before BE(Hons) can review the University’s approved preparation and foundation programmes linked on the course page.',
            sourceUrl: aucklandBeHons,
            checked: reviewedWave5a,
            action: 'Check Auckland’s approved foundation pathways on the BE(Hons) page',
          },
        ],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall (minimum 6.0 per band)',
        detail: 'For applicants presenting IELTS Academic on the overseas tertiary/international route, the BE(Hons) page states an overall score of 6.5 with no band lower than 6.0.',
        action: 'Check your IELTS Academic bands or Auckland’s alternative English options for BE(Hons)',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'ela-english-pathway',
          title: 'English Language Academy (ELA) pathway for conditional offers',
          detail: 'If you hold an offer of place conditional on meeting English language requirements, the page states you may be considered for English Pathway courses through the University of Auckland English Language Academy (ELA).',
          sourceUrl: aucklandBeHons,
          checked: reviewedWave5a,
          action: 'Review ELA English Pathway eligibility if your offer is conditional on English',
        }],
      },
    ]),
  },
  {
    id: 'adelaide-bachelor-computer-science',
    collegeSlug: 'university-of-adelaide',
    university: 'Adelaide University',
    name: 'Bachelor of Computer Science (BCOMP)',
    region: 'australia-nz',
    officialUrl: adelaideBcomp,
    scope: 'Full-time three-year Bachelor of Computer Science (program code BCOMP, CRICOS 115685K) covering Australian Year 12 (SACE/ATAR), VET, and international secondary qualifications.',
    intake: '2027',
    reviewed: reviewedWave5a,
    rules: from(adelaideBcomp, [
      {
        id: 'secondary-or-vet-entry',
        kind: 'confirm',
        title: 'Secondary qualification (ATAR 75 / IB 26 / CBSE 70) or VET pathway',
        detail: 'The BCOMP entry table lists Australian ATAR 75, IB 26, GCE A-Levels 8, OSSD 70%, Indian CBSE/CISCE 70 (State Boards 80), HKDSE 17, SAT 1130 or ACT 22, or completion of a recognised VET award. Where eligible applicants exceed places, selection is competitive by rank.',
        action: 'Match your secondary qualification or VET award against Adelaide’s BCOMP country table',
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall (6.0 in each skill)',
        detail: 'Adelaide’s BCOMP page states IELTS Overall 6.5 with Reading 6.0, Listening 6.0, Speaking 6.0 and Writing 6.0, or an accepted equivalent English qualification.',
        action: 'Compare your IELTS Academic sub-scores with Adelaide’s 6.5 / 6.0 requirement',
        ielts: { overall: 6.5, eachBand: 6 },
      },
    ]),
  },

  // ── Canada ────────────────────────────────────────────────────────────────
  {
    id: 'mcgill-mma-inperson',
    collegeSlug: 'mcgill-university',
    university: 'McGill University',
    name: 'Master of Management in Analytics (MMA — In-Person)',
    region: 'canada',
    officialUrl: mcgillMmaAdm,
    scope: 'Summer 2027 (July start) full-time in-person cohort at McGill Desautels in Montreal (12- or 16-month format). International final deadline 15 January 2027; Canadian/PR final deadline 15 March 2027.',
    intake: 'Summer 2027',
    reviewed: reviewedWave5a,
    validThrough: '2027-03-15',
    rules: from(mcgillMmaAdm, [
      {
        id: 'bachelors-and-deadline-track',
        kind: 'confirm',
        title: 'Bachelor’s degree equivalence and citizenship-specific deadline',
        detail: 'Applicants need an undergraduate degree (final-year bachelor’s students may apply conditionally; three-year international degrees are checked via McGill’s degree equivalency tool) and strong quantitative/programming preparation. International applicants must submit all materials and scores by 15 January 2027; Canadian citizens and permanent residents have until 15 March 2027.',
        action: 'Confirm your McGill degree equivalence and target the 15 January (international) or 15 March (Canadian/PR) deadline',
      },
      {
        id: 'motivation-and-referees',
        kind: 'prepare',
        title: 'Motivation responses (single PDF), transcripts and referee uploads',
        detail: 'Complete the graduate study motivation and career objectives questions as one PDF, upload transcripts for every university-level institution attended, and ensure referees upload recommendations before your deadline.',
        action: 'Prepare your single-PDF MMA motivation responses, full transcripts and referee requests',
      },
      {
        id: 'test-centre-scores',
        kind: 'confirm',
        title: 'Electronic test-centre TOEFL/IELTS and GMAT/GRE reporting rules',
        detail: 'Unless exempt through a completed degree in an English-speaking country or English native language, submit TOEFL (code 0935) or IELTS via the IELTS Results Service. McGill MMA specifies that only tests taken at physical Test Centers are accepted — at-home tests are not valid — and electronic score processing takes 10–30 business days.',
        action: 'Order electronic test-centre score reports early so they reach McGill before your deadline',
      },
    ]),
  },
  {
    id: 'dalhousie-macsc-applied-cs',
    collegeSlug: 'dalhousie-university',
    university: 'Dalhousie University',
    name: 'Master of Applied Computer Science (MACSc)',
    region: 'canada',
    officialUrl: dalMacsc,
    scope: 'September or January intake at Dalhousie Faculty of Computer Science in Halifax. Deadlines differ between Canadian and international applicants.',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(dalMacsc, [
      {
        id: 'intake-deadlines-and-background',
        kind: 'confirm',
        title: 'Technical preparation and Canadian versus international deadlines',
        detail: 'For September entry, the programme page lists 1 April for international applicants and 1 June for Canadian applicants (for January entry, 1 August for international applicants). Confirm undergraduate computer science/technical prerequisites on the Faculty admissions page.',
        action: 'Check your technical prerequisites and submit before Dalhousie’s 1 April (international) or 1 June (Canadian) deadline',
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 7.0 overall (or TOEFL iBT 92)',
        detail: 'Where English proficiency evidence is required, Dalhousie’s MACSc page specifies IELTS (Academic) 7.0 or TOEFL iBT 92, alongside other university-approved tests.',
        action: 'Compare your IELTS Academic band with 7.0 or check Dalhousie’s TOEFL iBT 92 option',
        ielts: { overall: 7 },
        ways: [{
          id: 'toefl-or-other-tests',
          title: 'TOEFL iBT 92 or other Dalhousie-approved English tests',
          detail: 'Alongside IELTS Academic 7.0, the MACSc page explicitly states TOEFL iBT 92 and links to Faculty of Graduate Studies guidance on other accepted English tests.',
          sourceUrl: dalMacsc,
          checked: reviewedWave5a,
          action: 'Check TOEFL iBT 92 or Dalhousie’s graduate English language list if not using IELTS',
        }],
      },
    ]),
  },
  {
    id: 'mcmaster-meng-computing-software',
    collegeSlug: 'mcmaster-university',
    university: 'McMaster University',
    name: 'Master of Engineering (MEng) in Computing and Software',
    region: 'canada',
    officialUrl: mcmasterMeng,
    scope: 'Course-based MEng in the Department of Computing and Software at McMaster University (Hamilton, Ontario), with optional 4–12 month Graduate Co-op.',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(mcmasterMeng, [
      {
        id: 'honours-bachelors-and-b-minus',
        kind: 'confirm',
        title: 'Honours Bachelor’s in Engineering, CS or Math (anticipated min. B- / 70–72%)',
        detail: 'McMaster lists an Honours Bachelor’s degree in Engineering, Computer Science, Mathematics or an equivalent discipline with an anticipated minimum admission range of B- (70–72%), plus Faculty English language requirements where applicable.',
        action: 'Verify how your Honours degree and upper-year average align with McMaster’s B- (70–72%) baseline',
      },
      {
        id: 'specialization-and-coop',
        kind: 'prepare',
        title: 'Application package and optional Graduate Co-op planning',
        detail: 'Review McMaster’s Computing and Software MEng degree requirements across its six specialization areas (such as Security, Privacy and Data Analytics or Computer Systems) and note whether you intend to pursue 4–12 months of Graduate Co-op.',
        action: 'Prepare transcripts, English test evidence and specialization choices for McMaster MEng',
      },
    ]),
  },

  // ── East & Southeast Asia ─────────────────────────────────────────────────
  {
    id: 'utokyo-gsc-undergraduate-transfer',
    collegeSlug: 'university-of-tokyo',
    university: 'The University of Tokyo',
    name: 'Global Science Course (GSC) Undergraduate Transfer Program',
    region: 'east-southeast-asia',
    officialUrl: utokyoGscElig,
    scope: 'Third-year English-taught transfer entry into the School of Science (Department of Chemistry accepting applications on the current schedule). Requires secondary + two years of university study outside Japan.',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: [
      ...from(utokyoGscElig, [
        {
          id: 'abroad-schooling-and-credits',
          kind: 'minimum',
          title: 'At least 62 UTokyo-equivalent undergraduate credits and 6+2 years abroad',
          detail: 'Applicants must have at least 6 years of secondary and 2 years of full-time post-secondary education outside Japan, plus at least 62 credits corresponding to the UTokyo credit system, including undergraduate Chemistry and at least two of Mathematics, Physics or Biology.',
          action: 'Verify your 6+2 years of education outside Japan, science subjects and 62-credit equivalence',
          minimum: {
            value: 62,
            unit: 'UTokyo-equivalent credits',
            question: 'How many UTokyo-equivalent undergraduate credits will you have completed before enrolling in GSC?',
          },
        },
        {
          id: 'english',
          kind: 'ielts',
          title: 'IELTS Academic 6.5 (or TOEFL iBT 80, MyBest not accepted)',
          detail: 'Unless English is your native language or was the language of instruction in your secondary and post-secondary schools for the past 8 years, submit IELTS Academic 6.5+, TOEFL iBT 80+ (code 6298; MyBest scores not accepted) or TOEFL PBT 550+ taken within two years.',
          action: 'Arrange official IELTS Academic 6.5+ or TOEFL iBT 80+ delivery to UTokyo GSC',
          ielts: { overall: 6.5 },
          ways: [{
            id: 'eight-year-english-instruction',
            title: 'Native English speaker or 8 years of English-medium schooling',
            detail: 'GSC exempts applicants whose native/first language is English or whose secondary and post-secondary education for the last 8 years was conducted in English.',
            sourceUrl: utokyoGscElig,
            checked: reviewedWave5a,
            action: 'Confirm whether your 8-year schooling record satisfies GSC’s English exemption',
          }],
        },
      ]),
      ...from(utokyoGscApp, [{
        id: 'syllabuses-and-single-submission',
        kind: 'prepare',
        title: 'High-school & university transcripts, course syllabuses and personal statement',
        detail: 'Prepare official high-school and university transcripts, Certificate of Student Enrollment, course syllabuses, passport copy and personal statement in advance — the GSC portal only saves at the end and allows no edits after submission.',
        action: 'Assemble all transcripts, course syllabuses and your GSC personal statement before starting the form',
      }]),
    ],
  },
  {
    id: 'mahidol-muic-undergraduate-overseas',
    collegeSlug: 'mahidol-university',
    university: 'Mahidol University',
    name: 'International Undergraduate Programs — MUIC (Overseas Applicants)',
    region: 'east-southeast-asia',
    officialUrl: muicOverseas,
    scope: 'Direct overseas undergraduate admission at Mahidol University International College (MUIC), Salaya, Thailand.',
    intake: '2027',
    reviewed: reviewedWave5a,
    rules: from(muicOverseas, [
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.0 overall with Writing 6.0 (valid within 2 years)',
        detail: 'MUIC requires an official electronic English score within 2 years: IELTS Academic 6.0 overall and Writing 6.0 (portal code 151143), TOEFL iBT 69 overall with Writing 22 / 4.5 on the post-Jan 2026 scale (code C186), or PTE Academic 50 overall and Writing 50.',
        action: 'Order electronic IELTS Academic (overall 6.0, Writing 6.0), TOEFL iBT or PTE delivery at least 10 days early',
        ielts: { overall: 6 },
        ways: [{
          id: 'toefl-or-pte-muic',
          title: 'TOEFL iBT (code C186) or PTE Academic electronic delivery',
          detail: 'Beside IELTS Academic, MUIC accepts official electronic TOEFL iBT (overall 69, Writing 22 or 4.5 on the new scale) or PTE Academic (overall 50, Writing 50) ordered directly from the test provider.',
          sourceUrl: muicOverseas,
          checked: reviewedWave5a,
          action: 'Order electronic TOEFL iBT (code C186) or PTE Academic scores to MUIC',
        }],
      },
      {
        id: 'sat-or-act-math',
        kind: 'confirm',
        title: 'ACT Math or SAT Math score (600+ STEM/Business; 500+ Media/Travel)',
        detail: 'Science, Engineering, Creative Technology and Business Administration require ACT Math 25+ (code 7958) or SAT Math 600+ (code 7208); Media and Communication and Travel/Service Business Entrepreneurship require ACT Math 18+ or SAT Math 500+. Communication Design, International Relations and Intercultural Studies are exempt.',
        action: 'Check whether your MUIC major requires SAT Math (600/500) or ACT Math (25/18) electronic reporting',
      },
      {
        id: 'sop-and-recommendations',
        kind: 'prepare',
        title: '250+ word Statement of Purpose, two recommendations and supporting records',
        detail: 'Prepare a Statement of Purpose of at least 250 words, two letters of recommendation, all-page passport copy, medical certificate and financial statement.',
        action: 'Draft your 250+ word MUIC Statement of Purpose and request two recommendation letters',
      },
    ]),
  },
  {
    id: 'hku-international-undergraduate',
    collegeSlug: 'university-of-hong-kong',
    university: 'The University of Hong Kong',
    name: 'Undergraduate Degree Programmes (International Qualifications)',
    region: 'east-southeast-asia',
    officialUrl: hkuIntl,
    scope: '2027 undergraduate entry via HKU’s International / Non-JUPAS Admissions Scheme (GCE A-Level, IB, SAT/AP, national curricula, and university transfer).',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(hkuIntl, [
      {
        id: 'qualification-and-subject-boundaries',
        kind: 'confirm',
        title: 'Expected lower boundary, subject prerequisites and English requirement',
        detail: 'Use HKU’s Admissions Standards selector to check the expected lower boundary, required subjects, English language requirement and interview rules for your curriculum and target degree. Satisfying minimum standards does not decide an offer.',
        action: 'Run HKU’s Admissions Standards selector for your curriculum and intended programme',
        ways: [{
          id: 'mature-or-transfer-applicants',
          title: 'University transfer or mature applicant route (age 25+ by 1 September)',
          detail: 'Applicants transferring from a local or overseas university select Bachelor’s or higher degree on HKU’s selector; applicants turning 25 on or before 1 September of the admission year submit academic/work supporting evidence under mature-applicant rules.',
          sourceUrl: hkuIntl,
          checked: reviewedWave5a,
          action: 'Select the transfer or mature-applicant option on HKU’s page if applicable',
        }],
      },
      {
        id: 'predicted-results-and-dossier',
        kind: 'prepare',
        title: 'Predicted/actual grades, personal statement and academic references',
        detail: 'Enter predicted or actual results in the HKU online application system alongside your personal statement, academic references and supporting documents.',
        action: 'Prepare your predicted/actual grade records, HKU personal statement and referee details',
      },
    ]),
  },

  // ── Europe ────────────────────────────────────────────────────────────────
  {
    id: 'uppsala-msc-computer-science',
    collegeSlug: 'uppsala-university',
    university: 'Uppsala University',
    name: 'Master’s Programme in Computer Science (UU-M1160)',
    region: 'europe',
    officialUrl: uppsalaCs,
    scope: 'Autumn 2027 full-time two-year (120-credit) on-campus Master’s in Uppsala (application code UU-M1160; Universityadmissions.se deadline 15 January 2027).',
    intake: 'Autumn 2027',
    reviewed: reviewedWave5a,
    validThrough: '2027-01-15',
    rules: from(uppsalaCs, [
      {
        id: 'ninety-cs-thirty-math-credits',
        kind: 'courses',
        title: '90 credits in Computer Science and 30 credits in Mathematics',
        detail: 'Uppsala requires a Bachelor’s degree equivalent to a Swedish Kandidatexamen including 90 credits in computer science (covering programming, algorithms, data structures, computer architecture and operating systems) and 30 credits in mathematics, plus English 6 proficiency.',
        action: 'Verify 90 CS credits across all five required areas, 30 math credits and Swedish English 6 equivalence',
        courses: {
          options: [
            'Programming',
            'Algorithms and data structures',
            'Computer architecture and operating systems',
            'Mathematics (30 credits)',
          ],
          groups: [
            ['Programming'],
            ['Algorithms and data structures'],
            ['Computer architecture and operating systems'],
            ['Mathematics (30 credits)'],
          ],
        },
      },
      {
        id: 'summary-sheet-and-sop',
        kind: 'prepare',
        title: 'Programme-specific application summary sheet and statement of purpose',
        detail: 'In addition to general supporting documents on Universityadmissions.se by 15 January 2027, applicants to UU-M1160 must submit Uppsala’s programme-specific application summary sheet; selection weighs prior university studies and a statement of purpose.',
        action: 'Complete Uppsala’s Computer Science summary sheet and statement of purpose before 15 January 2027',
      },
    ]),
  },
  {
    id: 'maastricht-msc-data-science-decision-making',
    collegeSlug: 'maastricht-university',
    university: 'Maastricht University',
    name: 'Master’s in Data Science for Decision Making',
    region: 'europe',
    officialUrl: maastrichtDsdm,
    scope: '2027–2028 full-time English-taught Master’s at the Department of Advanced Computing Sciences in Maastricht.',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(maastrichtDsdm, [
      {
        id: 'math-and-cs-competencies',
        kind: 'courses',
        title: 'Required mathematics, probability/statistics and CS competencies',
        detail: 'Applicants with a bachelor’s degree outside UM’s direct-entry programmes (such as Mathematics, Computer Science, Data Science, AI, Econometrics, Engineering or Physics) are assessed on calculus, linear algebra, discrete mathematics, probability and statistics, and data structures/algorithms with programming.',
        action: 'Check your bachelor’s modules against Maastricht’s listed mathematics and CS competencies',
        courses: {
          options: [
            'Calculus, linear algebra and discrete mathematics',
            'Probability and statistics',
            'Data structures, algorithms and programming',
          ],
          groups: [
            ['Calculus, linear algebra and discrete mathematics'],
            ['Probability and statistics'],
            ['Data structures, algorithms and programming'],
          ],
        },
        ways: [{
          id: 'direct-qualifying-bachelors',
          title: 'Direct-entry bachelor’s degrees named by Maastricht',
          detail: 'The admission-requirements page lists specific bachelor’s programmes (including UM Computer Science / Data Science and AI, Hasselt Computer Science, and Aachen University (MATSE)) that qualify directly.',
          sourceUrl: maastrichtDsdm,
          checked: reviewedWave5a,
          action: 'Check whether your bachelor’s programme is on Maastricht’s direct-admission list',
        }],
      },
      {
        id: 'english-course-descriptions',
        kind: 'prepare',
        title: 'English descriptions of mathematics and computer science courses',
        detail: 'Maastricht advises uploading English course descriptions for the mathematics and computer science modules on your grade transcript, plus evidence of any additional relevant courses or tests.',
        action: 'Compile English syllabuses for the math and CS courses listed on your transcript',
      },
    ]),
  },
  {
    id: 'tudelft-msc-computer-science',
    collegeSlug: 'tu-delft',
    university: 'Delft University of Technology',
    name: 'MSc Computer Science',
    region: 'europe',
    officialUrl: tudelftCsNonEu,
    scope: 'Two-year English-taught MSc Computer Science at TU Delft (EEMCS). Covers Non-EU/EFTA ranked batch admission (15 January deadline), EU/EFTA international diplomas, and Dutch WO/HBO routes.',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: [
      ...from(tudelftCsNonEu, [
        {
          id: 'degree-and-batch-ranking',
          kind: 'confirm',
          title: 'CS engineering bachelor’s and Non-EU/EFTA 15 January ranked batch deadline',
          detail: 'International-diploma applicants need an engineering bachelor’s degree in Computer Science or a closely related field meeting TU Delft CGPA and English minimums. Non-EU/EFTA nationals apply by 15 January (23:59 CEST) under ranked batch admission (evaluated on key-subject load/grades, CGPA, GRE, English, motivation and self-efficacy).',
          action: 'Check TU Delft’s CGPA/English minimums and the 15 January ranked batch deadline for your nationality',
          ways: [{
            id: 'dutch-wo-or-hbo-bridging',
            title: 'Dutch research university (WO) direct admission or WO/HBO bridging route',
            detail: 'Holders of a Dutch BSc in Computer Science (& Engineering) from TU Delft, TU/e, Twente or another Dutch research university qualify directly; adjacent Dutch WO degrees (EE/Applied Math) or HBO TI bachelor’s degrees follow TU Delft’s bridging/individual Studielink route (1 April–15 August).',
            sourceUrl: tudelftCsDutch,
            checked: reviewedWave5a,
            action: 'Read TU Delft’s Dutch BSc direct or bridging-programme page if you hold a Dutch degree',
          }],
        },
        {
          id: 'gre-general-test',
          kind: 'prepare',
          title: 'Required GRE revised General Test (international diplomas)',
          detail: 'TU Delft states that all MSc Computer Science applicants holding an international (non-Dutch) diploma must take the GRE revised General Test in addition to meeting general English and academic requirements.',
          action: 'Book the GRE revised General Test so official scores are ready before TU Delft’s deadline',
        },
      ]),
    ],
  },

  // ── India ─────────────────────────────────────────────────────────────────
  {
    id: 'iisc-bs-research',
    collegeSlug: 'iisc-bangalore',
    university: 'Indian Institute of Science',
    name: 'Four-Year Bachelor of Science (Research)',
    region: 'india',
    officialUrl: iiscBsSel,
    scope: 'Undergraduate BS (Research) admission at IISc Bangalore (100 gender-neutral + 20 female supernumerary Indian/OCI(I) seats + 5 Foreign National/OCI(F) seats).',
    intake: 'August 2027',
    reviewed: reviewedWave5a,
    rules: from(iiscBsSel, [
      {
        id: 'pcm-class-xii',
        kind: 'courses',
        title: 'Physics, Chemistry and Mathematics in Class XII (10+2)',
        detail: 'Candidates must have studied Physics, Chemistry and Mathematics as main subjects in Class XII (or equivalent) from a COBSE-recognised board and secured first-class / 60% or equivalent grade (relaxed to pass class for SC/ST candidates).',
        action: 'Confirm Physics, Chemistry and Mathematics on your Class XII record and the 60% (or SC/ST pass) rule',
        courses: {
          options: ['Physics', 'Chemistry', 'Mathematics'],
          groups: [['Physics'], ['Chemistry'], ['Mathematics']],
        },
        ways: [{
          id: 'foreign-national-aiu',
          title: 'Foreign National / OCI(F) non-COBSE board route (AIU equivalence)',
          detail: 'IISc states that Foreign Nationals whose Class XII (or equivalent) examination is not from a COBSE-recognised board in India must submit an Association of Indian Universities (AIU) equivalence certificate at admission counselling.',
          sourceUrl: iiscBsSel,
          checked: reviewedWave5a,
          action: 'Request an AIU Class XII equivalence certificate if applying as a Foreign National from a non-COBSE board',
        }],
      },
      {
        id: 'national-entrance-test-and-portal',
        kind: 'confirm',
        title: 'Qualifying national entrance exam and separate IISc online application',
        detail: 'Applicants must meet the eligibility and cut-off criteria in one of IISc’s accepted national entrance examinations conducted in the admission year and submit a separate online application on the IISc BS (Research) admissions portal.',
        action: 'Check the accepted national entrance exams and apply directly on the IISc BS (Research) portal',
      },
    ]),
  },
  {
    id: 'iiith-btech-dasa',
    collegeSlug: 'iiit-hyderabad',
    university: 'International Institute of Information Technology, Hyderabad',
    name: 'B.Tech & 5-Year Dual Degree Programmes (DASA Mode)',
    region: 'india',
    officialUrl: iiithDasa,
    scope: 'Direct Admissions for Students Abroad (DASA) undergraduate channel at IIIT Hyderabad (separate IIITH portal, distinct from JoSAA/centralised DASA).',
    intake: 'August 2027',
    reviewed: reviewedWave5a,
    rules: from(iiithDasa, [
      {
        id: 'abroad-schooling-or-foreign-passport',
        kind: 'confirm',
        title: 'Class XI & XII with MPC abroad, or foreign passport with MPC anywhere',
        detail: 'IIIT Hyderabad’s DASA channel is open to candidates who either completed Class XI and XII (or equivalent) with Mathematics, Physics and Chemistry outside India, or hold a foreign passport and completed Class XI and XII with MPC anywhere.',
        action: 'Confirm your Class XI/XII MPC eligibility under IIIT Hyderabad’s abroad-schooling or foreign-passport rule',
      },
      {
        id: 'sat-minimum-1070',
        kind: 'minimum',
        title: 'Mandatory SAT total score of at least 1070 out of 1600',
        detail: 'IIIT Hyderabad requires an official SAT score (essay not required) of at least 1070 out of 1600, superscored across eligible sittings and reported directly by the College Board to IIITH; ranking is strictly by SAT total (ties broken by EBRW, then Maths).',
        action: 'Check your superscored SAT total against 1070 and send official College Board scores to IIIT Hyderabad',
        minimum: {
          value: 1070,
          unit: 'SAT points',
          question: 'What is your highest (or superscored) SAT total score out of 1600?',
        },
      },
    ]),
  },
  {
    id: 'iimc-mbaex',
    collegeSlug: 'iim-calcutta',
    university: 'Indian Institute of Management Calcutta',
    name: 'One-Year MBA for Executives (MBAEx)',
    region: 'india',
    officialUrl: iimcMbaexPol,
    scope: 'Full-time one-year residential MBAEx (21st Batch, AY 2027–28) at IIM Calcutta.',
    intake: '2027–28',
    reviewed: reviewedWave5a,
    rules: from(iimcMbaexPol, [
      {
        id: 'academic-sixty-percent',
        kind: 'confirm',
        title: '15-year Bachelor’s degree with 60%+ in 10th, 12th and graduation',
        detail: 'IIM Calcutta’s MBAEx policy specifies a full-time Bachelor’s degree (minimum 15 years: 10+2+3 or 10+2+4), at least 60% marks or equivalent in 10th and 12th standards, and at least 60% in graduation and any post-graduation. Meeting minimum thresholds does not automatically secure an interview or offer.',
        action: 'Check your 10th, 12th and bachelor’s marks against IIM Calcutta’s 60% MBAEx criteria',
        ways: [{
          id: 'ca-icwa-cs-fiai-route',
          title: '50%+ in CA, ICWA, CS or FIAI professional qualification',
          detail: 'In place of 60% at graduation, the MBAEx policy accepts at least 50% marks in Chartered Accountancy (CA), ICWA, Company Secretary (CS), or Fellow of the Institute of Actuaries of India (FIAI), alongside the 15-year study and 10th/12th rules.',
          sourceUrl: iimcMbaexPol,
          checked: reviewedWave5a,
          action: 'Verify your CA, ICWA, CS or FIAI percentage against the 50% rule in IIM Calcutta’s policy',
        }],
      },
      {
        id: 'work-experience-months',
        kind: 'minimum',
        title: 'At least 5 years (60 months) of post-graduation full-time experience',
        detail: 'Applicants need at least five years (60 months) of full-time professional experience following completion of their graduation degree, calculated as on 31 March 2027.',
        action: 'Calculate your full-time post-graduation work experience up to 31 March 2027',
        minimum: {
          value: 60,
          unit: 'months',
          question: 'How many months of full-time post-graduation professional experience will you have by 31 March 2027?',
        },
      },
      {
        id: 'gmat-fifty-percentile',
        kind: 'prepare',
        title: 'Valid GMAT Classic or GMAT Focus score (50th percentile+)',
        detail: 'Submit an official GMAT Classic or GMAT Focus score taken within 36 months of 1 August 2026 at or above the 50th percentile (e.g., 600 Classic / 565 Focus on GMAC’s concordance table referenced in the policy). Shortlisted candidates attend PI and WAT.',
        action: 'Prepare an official GMAT report within the 36-month window at or above the 50th percentile',
      },
    ]),
  },

  // ── Middle East ───────────────────────────────────────────────────────────
  {
    id: 'birmingham-dubai-bsc-computer-science',
    collegeSlug: 'university-of-birmingham-dubai',
    university: 'University of Birmingham Dubai',
    name: 'BSc Computer Science (Dubai)',
    region: 'middle-east',
    officialUrl: bhamDubaiCs,
    scope: 'September 2027 full-time three-year BSc Computer Science at the Dubai campus (accredited by UAE MoHESR and BCS).',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(bhamDubaiCs, [
      {
        id: 'a-level-math-and-offer-band',
        kind: 'confirm',
        title: 'A-Level Mathematics Grade A (A*AA–ABB typical offer) or international equivalent',
        detail: 'The Dubai course page lists 3 A Levels with a typical offer of A*AA–ABB including Grade A in A-Level Mathematics, alongside country-specific secondary qualifications and Foundation pathway routes.',
        action: 'Check your Mathematics qualification and country entry standard on Birmingham Dubai’s BSc CS page',
      },
      {
        id: 'english-and-deposit-documents',
        kind: 'prepare',
        title: 'Academic transcripts, English proficiency evidence and offer deposit planning',
        detail: 'Prepare secondary transcripts and accepted English language evidence for direct Dubai campus application; conditional offer-holders confirm their place by meeting offer conditions and the stated deposit deadline.',
        action: 'Gather transcripts and English test records for your Birmingham Dubai application',
      },
    ]),
  },
  {
    id: 'aud-undergraduate-admission',
    collegeSlug: 'american-university-in-dubai',
    university: 'American University in Dubai',
    name: 'Undergraduate Degree Programs (First-Year Admission)',
    region: 'middle-east',
    officialUrl: audUgAdm,
    scope: 'First-year undergraduate admission across AUD’s schools in Dubai for UAE nationals, residents and international applicants.',
    intake: 'Fall 2027',
    reviewed: reviewedWave5a,
    rules: from(audUgAdm, [
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 (or TOEFL iBT 79 / TOEFL ITP 550)',
        detail: 'Direct entry into AUD degree courses requires IELTS Academic 6.5, TOEFL iBT 79 or AUD-administered TOEFL ITP 550 prior to the start of semester.',
        action: 'Check your IELTS Academic 6.5 or TOEFL score, or review AUD’s Developmental English / exemption rules',
        ielts: { overall: 6.5 },
        ways: [
          {
            id: 'engl100-developmental-route',
            title: 'Degree-candidate entry with ENGL100 (IELTS 6.0 / TOEFL iBT 68)',
            detail: 'AUD states that applicants achieving IELTS Academic 6.0, TOEFL iBT 68 or TOEFL ITP 520 are still accepted as degree candidates and enrol in ENGL100: Developmental English.',
            sourceUrl: audUgAdm,
            checked: reviewedWave5a,
            action: 'Check the ENGL100 Developmental English conditions if your IELTS is 6.0 (or TOEFL iBT 68)',
          },
          {
            id: 'advanced-curriculum-exemption',
            title: 'IB, A-Level, AP or recognised university transfer exemption',
            detail: 'Students transferring equivalent English or Math from a recognised university or qualifying advanced high-school curricula (IB, A-Level, AP) may be exempted from submitting test scores or sitting placement tests.',
            sourceUrl: audUgAdm,
            checked: reviewedWave5a,
            action: 'Confirm with AUD Admissions whether your IB, A-Level, AP or transfer credits exempt English/Math testing',
          },
        ],
      },
      {
        id: 'math-sat-or-placement',
        kind: 'confirm',
        title: 'SAT Math (590 Engineering/Biology; 560 BBA/B.Arch/BCIS) or AUD Math placement test',
        detail: 'Applicants demonstrate math proficiency via SAT Math (code 2688: 590 for Engineering/Biology; 560 for BBA, B.Arch and BCIS) or by passing AUD’s on-campus Math placement test.',
        action: 'Submit SAT Math (code 2688) or book an AUD Math placement test date for your major',
      },
      {
        id: 'health-form-and-id-records',
        kind: 'prepare',
        title: 'Passport/UAE ID copies and physician-signed Health History Form',
        detail: 'Prepare passport copies (plus UAE Residency Visa/Emirates ID or Ethbara/Army Exemption where applicable) and AUD’s physician-signed and stamped Health History Form.',
        action: 'Arrange your identity documents and physician-stamped AUD Health History Form',
      },
    ]),
  },
  {
    id: 'rcsi-bahrain-undergraduate-medicine',
    collegeSlug: 'rcsi-medical-university-of-bahrain',
    university: 'RCSI Medical University of Bahrain',
    name: 'Undergraduate Medicine (5-Year Direct & 6-Year Foundation)',
    region: 'middle-east',
    officialUrl: rcsiBahrainMed,
    scope: 'Undergraduate medical entry in Busaiteen, Bahrain across the 5-Year Direct Entry and 6-Year Foundation Year programmes.',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(rcsiBahrainMed, [
      {
        id: 'science-subjects-and-programme-length',
        kind: 'confirm',
        title: '5-Year Direct versus 6-Year Foundation science subject grades (A-Level / AP / IB)',
        detail: 'On the AP track, 5-Year Direct Entry requires 3 AP subjects (Chemistry, Biology, plus Calculus, Physics or Psychology) totalling at least 14 points with none below 4; the 6-Year Foundation route requires 3 APs totalling 11+ points with none below 3 (or A-Levels BCC / BBC in Biology, Chemistry, Maths/Physics plus GCSE Maths C/4). General Studies, Critical Thinking and Global Perspectives are excluded.',
        action: 'Compare your Chemistry, Biology and Maths/Physics grades against RCSI Bahrain’s 5-Year and 6-Year tables',
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall (minimum 6.0 in each band)',
        detail: 'RCSI Bahrain specifies IELTS Academic 6.5 overall with at least 6.0 in every band, TOEFL iBT 4.5 overall (minimum 4.0 per band on the 1–6 scale), or qualifying GCSE English.',
        action: 'Check your IELTS Academic bands (6.5 overall, 6.0 each) or RCSI Bahrain’s TOEFL/GCSE English options',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'gcse-or-toefl-english',
          title: 'GCSE English (C/4) or TOEFL iBT (4.5 overall, 4.0 per band)',
          detail: 'Alongside IELTS Academic, the entry-requirements page accepts TOEFL iBT 4.5 overall (minimum 4.0 in each band) or GCSE English First Language Grade C/4 (higher threshold with speaking endorsement for GCSE ESL).',
          sourceUrl: rcsiBahrainMed,
          checked: reviewedWave5a,
          action: 'Check whether your TOEFL iBT or GCSE English grade meets RCSI Bahrain’s stated threshold',
        }],
      },
    ]),
  },

  // ── Russia & CIS ──────────────────────────────────────────────────────────
  {
    id: 'aua-undergraduate-admission',
    collegeSlug: 'american-university-of-armenia',
    university: 'American University of Armenia',
    name: 'Undergraduate Degree Programs (BA & BS)',
    region: 'russia',
    officialUrl: auaUgAdm,
    scope: 'Fall 2027 holistic undergraduate admission in Yerevan across AUA’s English-taught bachelor’s degrees (Business, Economics, CS, Data Science, Engineering Sciences, Politics, English & Communications, Nursing).',
    intake: 'Fall 2027',
    reviewed: reviewedWave5a,
    rules: from(auaUgAdm, [
      {
        id: 'english-score-within-two-years',
        kind: 'confirm',
        title: 'Official TOEFL iBT (4151), IELTS Academic, or SAT/ACT English (< 2 years old)',
        detail: 'Applicants present official English proficiency results dated less than two years before submission via TOEFL iBT (code 4151), IELTS Academic (40 Baghramyan Ave, Yerevan), SAT English (code 7257) or ACT English (code 6982), sent directly by the testing agency.',
        action: 'Send official TOEFL, IELTS Academic, SAT or ACT English results dated within two years to AUA',
        ways: [{
          id: 'english-waiver-application',
          title: 'English Language Proficiency Test Waiver or eligible internal assessment',
          detail: 'Native and near-native English speakers may submit an Application for Waivers at apply.aua.am; applicants serving in the RA army or in crisis-affected countries without test access may qualify for internal assessment.',
          sourceUrl: auaUgAdm,
          checked: reviewedWave5a,
          action: 'Read AUA’s waiver policy on apply.aua.am before relying on an English test waiver',
        }],
      },
      {
        id: 'sat-or-act-math',
        kind: 'confirm',
        title: 'Official SAT (7257) or ACT (6982) Math proficiency (optional for BS Nursing)',
        detail: 'All undergraduate applicants (except BS in Nursing, where it is optional) must submit official SAT or ACT math proficiency scores directly from the testing agency.',
        action: 'Arrange official SAT (code 7257) or ACT (code 6982) math score delivery to AUA',
      },
    ]),
  },
  {
    id: 'tpu-international-degree-admission',
    collegeSlug: 'tomsk-polytechnic-university',
    university: 'Tomsk Polytechnic University',
    name: 'Bachelor’s & Master’s Degree Programmes (International Admission)',
    region: 'russia',
    officialUrl: tpuAdm,
    scope: 'International admission at Tomsk Polytechnic University: online form + omrs@tpu.ru documents, 2-week admission reply, 2-month Visa Support Letter, legalization/notarized Russian translations, and arrival health/HIV checks.',
    intake: 'Annual Academic Cycles (2026–2027)',
    reviewed: '2026-12-14',
    rules: from(tpuAdm, [
      {
        id: 'documents-and-health-certificate',
        kind: 'prepare',
        title: 'Complete the online TPU form and email passport and academic records to omrs@tpu.ru',
        detail: 'Submit the online application form and email a copy of your international passport and level-appropriate educational certificate and transcript (in English or Russian) to omrs@tpu.ru; incomplete files are not reviewed, complete applications receive an official admission reply within 2 weeks, and approved applicants receive a Visa Support Letter and Official Letter of Admission within 2 months.',
        action: 'Follow TPU’s international admission procedure on tpu.ru/en/education/admission/',
      },
      {
        id: 'legalization-translation-and-contract',
        kind: 'confirm',
        title: 'Prepare legalized originals, notarized Russian translations, 12 photos, and 30-day HIV-negative certificate',
        detail: 'Before arriving at TPU, obtain consular legalization or Apostille as required by the issuing country and certified Russian translations (matching entrance-visa name spelling). On arrival, submit legalized originals, international passport, 12 color photos (3×4), a health certificate, and an original HIV-negative medical certificate taken within the last 30 days, then sign the study contract and pay Year 1 tuition.',
        action: 'Verify legalization, arrival medical checks, and contract steps on tpu.ru/en/education/admission/',
      },
    ]),
  },
  {
    id: 'ihsm-general-medicine-md',
    collegeSlug: 'international-higher-school-of-medicine',
    university: 'International Higher School of Medicine',
    name: '5-Year General Medicine (MD)',
    region: 'russia',
    officialUrl: ihsmUg,
    scope: 'Five-year English-medium undergraduate General Medicine admission at IHSM in Bishkek / Issyk-Kul, Kyrgyzstan.',
    intake: '2027',
    reviewed: reviewedWave5a,
    rules: from(ihsmUg, [
      {
        id: 'entrance-testing-and-records',
        kind: 'confirm',
        title: 'Secondary science qualification, IHSM entrance testing and home-regulator rules',
        detail: 'Applicants complete secondary-school credential checks and IHSM’s undergraduate entrance testing (with any evaluation-accuracy appeal submitted in person the day after results with valid ID). International medical applicants should also confirm home-country medical regulator rules (such as NMC NEET-UG/FMGL where applicable) before enrolling.',
        action: 'Check IHSM’s undergraduate document list, entrance test schedule and your home medical council rules',
      },
      {
        id: 'application-and-visa-documents',
        kind: 'prepare',
        title: 'Identity passport, 10th/12th mark sheets and NEET certificate (where applicable)',
        detail: 'Prepare valid passport pages, 12th and 10th class mark sheets (the cited page states more than 50% achievement in chemistry, biology and English), and for citizens of India the mandatory NEET certificate.',
        action: 'Gather your 10th/12th mark sheets, passport records and NEET certificate (if applicable) for IHSM admission',
      },
    ]),
  },

  // ── United Kingdom & Ireland ──────────────────────────────────────────────
  {
    id: 'manchester-bsc-computer-science',
    collegeSlug: 'university-of-manchester',
    university: 'University of Manchester',
    name: 'BSc Computer Science',
    region: 'uk-ireland',
    officialUrl: mancBscCs,
    scope: 'September 2027 full-time three-year BSc Computer Science at Manchester via UCAS for UK Home and International applicants (transfers into Year 2 or Year 3 are not accepted outside partner advanced-entry schemes).',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(mancBscCs, [
      {
        id: 'a-star-math-and-science',
        kind: 'confirm',
        title: 'A-level A*AA with A* in pure-element Mathematics + one science (or equivalent)',
        detail: 'Manchester requires A*AA at A-level (taken over two years) including A* in Mathematics with a significant pure element (Use of Mathematics and Core Mathematics are not accepted) and at least one of Computer Science, Further Mathematics, Biology, Chemistry or Physics (contextual offer AAA).',
        action: 'Check your Mathematics and science grades against Manchester’s A*AA or international entry criteria',
        ways: [
          {
            id: 'ncuk-or-into-foundation',
            title: 'NCUK or INTO Manchester International Foundation in Science and Engineering',
            detail: 'The course page considers applicants completing the Northern Consortium (NCUK) International Foundation Year or INTO Manchester International Foundation in Science and Engineering subject to specified module/math grades.',
            sourceUrl: mancBscCs,
            checked: reviewedWave5a,
            action: 'Check Manchester’s NCUK or INTO Foundation grade thresholds if your school diploma is not direct-entry',
          },
          {
            id: 'open-university-math-modules',
            title: 'Open University MST124 and MST125 (85%+ across 60 credits)',
            detail: 'The page states that the mathematics requirement may be met by achieving 85% across 60 credits in Open University modules MST124 Essential Mathematics 1 and MST125 Essential Mathematics 2; other online courses are not accepted.',
            sourceUrl: mancBscCs,
            checked: reviewedWave5a,
            action: 'Review Manchester’s MST124 + MST125 Open University rule before relying on an external math course',
          },
        ],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 overall with no subskill below 6.5 (valid on start date)',
        detail: 'Where an English test is required, Manchester’s BSc Computer Science page specifies IELTS 6.5 overall with no subskill below 6.5 (valid within two years on the course start date), or TOEFL iBT 90 overall with 22+ per skill (4.5 overall and 4.5 in all subskills on the 1–6 scale).',
        action: 'Confirm every IELTS subskill is at least 6.5 and that your report stays valid through September 2027',
        ielts: { overall: 6.5, eachBand: 6.5 },
        ways: [{
          id: 'toefl-or-gcse-english',
          title: 'TOEFL iBT (90 / 4.5 scale) or UK GCSE/IGCSE English',
          detail: 'Alongside IELTS, the course page lists TOEFL iBT (90 overall with 22+ per subskill, or 4.5 overall and in every subskill on the 1–6 scale) as well as accepted GCSE/IGCSE English qualifications.',
          sourceUrl: mancBscCs,
          checked: reviewedWave5a,
          action: 'Compare your TOEFL iBT or GCSE/IGCSE English grade with the BSc Computer Science entry page',
        }],
      },
    ]),
  },
  {
    id: 'galway-bsc-computer-science-it',
    collegeSlug: 'university-of-galway',
    university: 'University of Galway',
    name: 'BSc (Computer Science and Information Technology) (GY350)',
    region: 'uk-ireland',
    officialUrl: galwayGy350,
    scope: 'September 2027 four-year NFQ Level 8 Honours degree (including an 8-month Year 3 industrial placement) via CAO (EU) or direct University of Galway application (Non-EU).',
    intake: 'September 2027',
    reviewed: reviewedWave5a,
    rules: from(galwayGy350, [
      {
        id: 'cao-eu-vs-direct-non-eu',
        kind: 'confirm',
        title: 'CAO GY350 (EU) versus Apply to University of Galway (Non-EU)',
        detail: 'EU applicants apply via the Central Applications Office (CAO code GY350; 440 CAO points in 2026). Non-EU applicants liable for non-EU fees apply directly through University of Galway’s online portal (opening 1 October each year).',
        action: 'Confirm your EU or Non-EU fee status and apply via CAO GY350 or Galway’s international portal',
        ways: [{
          id: 'qqi-fet-places',
          title: 'QQI / FET / FETAC reserved places (4 places)',
          detail: 'The GY350 course header lists 4 QQI/FET/FETAC places alongside Access/mature entry pathways.',
          sourceUrl: galwayGy350,
          checked: reviewedWave5a,
          action: 'Check Galway’s QQI/FET module requirements if applying with an Irish FET award',
        }],
      },
      {
        id: 'mathematics-o2-h6-or-exam',
        kind: 'confirm',
        title: 'Leaving Certificate O2 / H6 Mathematics (or international equivalent)',
        detail: 'Leaving Certificate applicants need at least H5 in two subjects, passes at O6/H7 in four other subjects (including Irish, English and Mathematics), and at least Grade O2 or H6 in Mathematics.',
        action: 'Verify your Mathematics grade (O2/H6 or international equivalent) on Galway’s GY350 page',
        ways: [{
          id: 'engineering-maths-qualifying-exam',
          title: 'University of Galway Engineering Maths Qualifying Examination',
          detail: 'The GY350 entry requirements state that Leaving Certificate candidates who achieve the points without O2/H6 Mathematics may alternatively qualify by passing the Engineering Maths Qualifying Examination held at the University.',
          sourceUrl: galwayGy350,
          checked: reviewedWave5a,
          action: 'Check dates for Galway’s Engineering Maths Qualifying Examination if you need an alternative math pass',
        }],
      },
    ]),
  },

  // ── United States ─────────────────────────────────────────────────────────
  {
    id: 'gatech-omscs',
    collegeSlug: 'georgia-tech',
    university: 'Georgia Institute of Technology',
    name: 'Online Master of Science in Computer Science (OMSCS)',
    region: 'usa',
    officialUrl: gatechOmscs,
    scope: 'Graduate admission to Georgia Tech College of Computing’s OMSCS for domestic and international applicants.',
    intake: 'Fall 2027',
    reviewed: reviewedWave5a,
    rules: from(gatechOmscs, [
      {
        id: 'accredited-bachelors-and-cs-prep',
        kind: 'confirm',
        title: 'Accredited bachelor’s degree (preferred CS/Math/CE/EE with 3.0+ GPA)',
        detail: 'Georgia Tech requires a bachelor’s degree (or equivalent) from a regionally accredited institution prior to matriculation — work experience can never substitute for an academic degree. Preferred preparation is a degree in computer science, mathematics, computer engineering or electrical engineering with a 3.0+ cumulative GPA (other backgrounds are reviewed case by case). Meeting minimums does not decide admission.',
        action: 'Verify your accredited bachelor’s credential, CS preparation and 3.0+ GPA explanation for OMSCS',
      },
      {
        id: 'english-and-foundational-rule',
        kind: 'prepare',
        title: 'TOEFL / IELTS Academic (international) and 2-course foundational B rule',
        detail: 'International applicants must submit satisfactory TOEFL or IELTS Academic scores per the OMSCS Summary page; once matriculated, students must complete 2 designated foundational courses with a grade of B or better within the first 12 months.',
        action: 'Prepare official TOEFL or IELTS Academic scores and review OMSCS foundational course requirements',
      },
    ]),
  },
  {
    id: 'cmu-ms-machine-learning',
    collegeSlug: 'carnegie-mellon-university',
    university: 'Carnegie Mellon University',
    name: 'Master of Science in Machine Learning (Primary M.S.)',
    region: 'usa',
    officialUrl: cmuMsml,
    scope: 'August-start Primary M.S. in Machine Learning in CMU’s School of Computer Science (for external applicants not enrolled in CMU’s integrated fifth-year bachelor’s route).',
    intake: 'August 2027',
    reviewed: reviewedWave5a,
    rules: from(cmuMsml, [
      {
        id: 'scs-once-yearly-application',
        kind: 'prepare',
        title: 'SCS Graduate Online Application for the once-a-year August intake',
        detail: 'Applications are accepted once a year (applying in December for the following August start) through the School of Computer Science (SCS) Graduate Online Application, where the Machine Learning Department’s M.S. Admissions Committee evaluates each programme choice independently.',
        action: 'Prepare transcripts, statement and recommendations in the CMU SCS Graduate Online Application',
      },
      {
        id: 'three-semester-visa-and-self-funding',
        kind: 'confirm',
        title: '6 core courses, summer practicum, self-funding and 3-semester F-1 rule',
        detail: 'The Primary M.S. requires 6 core courses, 3 electives and a summer practicum (internship or ML research), provides no departmental financial aid, and explicitly notes that international students on a student visa must complete the programme in three semesters rather than four.',
        action: 'Confirm your quantitative ML prerequisites, self-funding plan and 3-semester international schedule',
      },
    ]),
  },
];
