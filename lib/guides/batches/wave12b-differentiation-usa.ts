import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

// Wave 12B (2026-12-07) — USA same-region 0.35-0.37 overlap differentiation (19 guides).
// Strictly preserves lastVerified, Tier-1 sources, sourceUrls, audience tags,
// and stable #anchor IDs while dropping all unresolved USA full-body Jaccard pairs below 0.35.
export const WAVE12B_USA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'university-of-pittsburgh-admission-guide': {
    descriptionEn:
      'University of Pittsburgh (Pitt) Oakland campus admissions: rolling freshman review via Pitt App or Common App, STARS self-reported grades, Dietrich, Swanson, SCI, 16 schools, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Oakland Pittsburgh campus schools, rolling review, and STARS academic record',
        bodyEn:
          'Centered in Pittsburgh’s Oakland neighborhood in western Pennsylvania, the University of Pittsburgh (Pitt) distributes degree study across 16 Pittsburgh-campus schools. Direct first-year undergraduate admission spans the Kenneth P. Dietrich School of Arts and Sciences, the Swanson School of Engineering, the School of Computing and Information (SCI), the College of Business Administration (Pitt Business), and the School of Nursing, while upper-division and clinical tracks extend into Pharmacy, Education, Dental Medicine, and Health and Rehabilitation Sciences.\n\nPitt evaluates first-year files on a rolling release calendar via either the institutional Pitt Application or the Common Application. Instead of mailing paper high-school transcripts at submission, U.S.-curriculum applicants enter courses and marks inside the Self-reported Transcript and Academic Record System (STARS, formerly SRAR) and check the active SAT or ACT rule published for their selected Oakland entry school on admissions.pitt.edu.',
        bullets: [
          'Oakland main research campus comprising 16 academic and professional schools in Pittsburgh, PA',
          'Rolling first-year file evaluation via the Pitt Application or Common Application',
          'STARS (formerly SRAR) course-and-grade entry verified later against final graduation transcripts',
        ],
        sourceUrls: [
          'https://www.pitt.edu/about',
          'https://www.pitt.edu/academics',
          'https://admissions.pitt.edu/first-year-student/',
        ],
      },
      {
        headingEn: 'Entry-school SAT/ACT rules, Commonwealth of Pennsylvania tuition, and FAFSA',
        bodyEn:
          'Because testing rules and quantitative course expectations can differ across Dietrich, Swanson Engineering, SCI, Pitt Business, and Nursing, domestic seniors confirm school-level SAT or ACT expectations and autumn priority dates for Honours or graduate/professional direct-progression consideration before transmitting their STARS record.\n\nAs a Pennsylvania state-related research university, Pitt bills distinct tuition rates by entry school and Commonwealth of Pennsylvania domicile versus out-of-commonwealth residency. U.S. citizens and eligible permanent residents file the Free Application for Federal Student Aid (FAFSA) at usa.gov/fafsa for Title IV grants, Pennsylvania Higher Education Assistance Agency (PHEAA) state grants, and Oakland campus scholarships.',
        sourceUrls: [
          'https://admissions.pitt.edu/first-year-student/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Decentralized master’s, doctoral, and clinical portals across 16 faculties',
        bodyEn:
          'Postgraduate admissions at Pitt are decentralized: candidates submit credentials to the individual graduate faculty or professional school overseeing their discipline, coordinated with university-wide policies published at gradstudies.pitt.edu/admissions. Research master’s and PhD cohorts enroll across Dietrich Arts and Sciences, Swanson Engineering, Computing and Information, the Joseph M. Katz Graduate School of Business, and the Graduate School of Public and International Affairs (GSPIA), whereas Medicine (MD), Dental Medicine (DMD), Pharmacy (PharmD), and Law (JD) utilize centralized national CAS/LSAC services alongside school supplements.',
        sourceUrls: [
          'https://www.gradstudies.pitt.edu/admissions',
          'https://www.pitt.edu/academics',
        ],
      },
      {
        headingEn: 'International Panthers: non-U.S. transcripts, language testing, and OIS Form I-20',
        bodyEn:
          'Applicants educated outside U.S. secondary systems apply through the Pitt Application or Common Application and upload official secondary or postsecondary academic records or required credential evaluations as instructed on admissions.pitt.edu/international/ rather than completing STARS. Non-exempt applicants verify English readiness via official TOEFL iBT, IELTS Academic, or Duolingo English Test score reports.\n\nFollowing an offer of admission, enrolling students submit financial sponsorship evidence to Pitt’s Office of International Services (OIS) for SEVIS Form I-20 issuance ahead of U.S. embassy F-1 visa interviews. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on admissions.pitt.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://admissions.pitt.edu/international/',
          'https://www.pitt.edu/academics',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do U.S.-educated first-year applicants submit high-school grades to Pitt?',
        answerEn:
          'Applicants educated in U.S. secondary curricula submit the Pitt Application or Common Application for rolling review and self-enter courses and grades in the Self-reported Transcript and Academic Record System (STARS, formerly SRAR), providing an official graduation transcript only upon matriculation; verify exceptions on admissions.pitt.edu.',
        sourceUrls: ['https://admissions.pitt.edu/first-year-student/'],
      },
      {
        questionEn: 'Which English-language examinations are accepted for Pitt international undergraduate entry?',
        answerEn:
          'Pitt’s international undergraduate office accepts official TOEFL iBT, IELTS Academic, and Duolingo English Test results from applicants required to document English competence; confirm current score minimums and waiver criteria on admissions.pitt.edu/international/.',
        sourceUrls: ['https://admissions.pitt.edu/international/'],
      },
    ],
  },

  'university-of-louisville-admission-guide': {
    descriptionEn:
      'University of Louisville (UofL) admissions across Belknap and Health Sciences Center campuses: Take Flight and Common App entry, J.B. Speed co-op engineering, KEES aid, MD/DMD/JD, and F-1 steps.',
    sections: [
      {
        headingEn: 'Belknap and Health Sciences Center faculties, Speed co-op, and Take Flight portal',
        bodyEn:
          'Operating across its residential Belknap Campus and downtown Louisville Health Sciences Center in Jefferson County, Kentucky, the University of Louisville (UofL) comprises twelve academic units. Undergraduate and professional study spans the J.B. Speed School of Engineering (structured around mandatory multi-term cooperative engineering placements), the College of Arts & Sciences, the College of Business, the College of Education & Human Development, the School of Music, the School of Nursing, the School of Public Health & Information Sciences, the Kent School of Social Work & Family Science, the Louis D. Brandeis School of Law, the School of Medicine, and the School of Dentistry.\n\nFirst-year Cardinal candidates file via UofL’s Take Flight portal or the Common Application (louisville.edu/admissions/apply). Direct entry into J.B. Speed Engineering, Nursing, Business, and audition-based School of Music degrees applies unit-specific calculus/mathematics benchmarks, portfolio or live audition steps, and active SAT/ACT submission or test-optional rules.',
        bullets: [
          'Belknap Campus and downtown Health Sciences Center in Louisville, Kentucky',
          'First-year submission via UofL Take Flight portal or Common Application',
          'Mandatory co-op curriculum in J.B. Speed School of Engineering; auditions required for Music',
        ],
        sourceUrls: [
          'https://louisville.edu/academics/colleges-schools-departments',
          'https://louisville.edu/admissions/apply',
        ],
      },
      {
        headingEn: 'Commonwealth of Kentucky domicile rates, KEES/CAP awards, and non-resident scholarships',
        bodyEn:
          'UofL’s bursar schedule differentiates Commonwealth of Kentucky resident charges from out-of-state undergraduate rates (louisville.edu/cost-aid), pairing competitive non-resident regional and academic tuition awards with autumn senior-year application milestones.\n\nEligible U.S. citizens and permanent residents submit the FAFSA (usa.gov/fafsa) to unlock federal Title IV aid alongside Kentucky Higher Education Assistance Authority (KHEAA) programmes — notably the Kentucky Educational Excellence Scholarship (KEES) and College Access Program (CAP) Grant for qualifying state residents — plus UofL institutional awards.',
        sourceUrls: [
          'https://louisville.edu/cost-aid',
          'https://louisville.edu/admissions/apply',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UofL Graduate School research degrees versus AMCAS, AADSAS, and LSAC clinical/law entry',
        bodyEn:
          'Research master’s, specialist, and PhD degrees across engineering, humanities, natural sciences, social work, and public health route through the UofL Graduate School (graduate.louisville.edu/admission), where each department sets referee counts, GRE/GMAT rules, and assistantship timelines. By contrast, Doctor of Medicine (MD), Doctor of Dental Medicine (DMD), and Juris Doctor (JD at Brandeis Law) candidates apply through AMCAS, ADEA AADSAS, and LSAC respectively.',
        sourceUrls: [
          'https://graduate.louisville.edu/admission',
          'https://louisville.edu/academics/colleges-schools-departments',
        ],
      },
      {
        headingEn: 'International Cardinals: four accepted language exams, credential reviews, and I-20 issuance',
        bodyEn:
          'Undergraduate applicants holding non-U.S. secondary records follow UofL’s international checklist (louisville.edu/admissions/apply/undergraduate-international-application-requirements), providing course-evaluated transcripts and official scores from one of four accepted English exams: TOEFL iBT, IELTS Academic, Duolingo English Test, or Pearson PTE Academic.\n\nAdmitted students upload bank/sponsor affidavits to UofL’s International Center for SEVIS Form I-20 generation prior to scheduling U.S. consular F-1 appointments. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on louisville.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://louisville.edu/admissions/apply/undergraduate-international-application-requirements',
          'https://louisville.edu/cost-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four English-proficiency exams satisfy UofL international undergraduate admission?',
        answerEn:
          'UofL’s undergraduate international requirements page lists TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic; verify current minimum sub-scores and exemption rules on louisville.edu.',
        sourceUrls: [
          'https://louisville.edu/admissions/apply/undergraduate-international-application-requirements',
        ],
      },
      {
        questionEn: 'Do first-year UofL applicants use Take Flight or the Common Application?',
        answerEn:
          'Either platform is accepted: first-year Cardinal candidates may submit UofL’s institutional Take Flight application or the Common Application, observing earlier priority dates for selective units and competitive scholarships on louisville.edu/admissions/apply.',
        sourceUrls: ['https://louisville.edu/admissions/apply'],
      },
    ],
  },

  'auburn-university-admission-guide': {
    descriptionEn:
      'Auburn University land-grant admissions in Lee County, Alabama: Early Action waves, Samuel Ginn Engineering, Raymond J. Harbert Business, CADC, Harrison PharmD, Vet Med DVM, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Lee County land-grant colleges, Ginn Engineering, Harbert Business, and Early Action waves',
        bodyEn:
          'Chartered as Alabama’s land-, sea-, and space-grant research institution in Auburn (Lee County), Auburn University organizes undergraduate curricula across the Samuel Ginn College of Engineering, the Raymond J. Harbert College of Business, the College of Architecture, Design & Construction (CADC), the College of Sciences and Mathematics (COSAM), the College of Agriculture, the College of Forestry, Wildlife and Environment, the College of Liberal Arts, the College of Education, the College of Human Sciences, and the College of Nursing (bulletin.auburn.edu/undergraduate/).\n\nFirst-year Tiger cohorts apply via Auburn’s institutional portal or the Common Application across structured autumn Early Action waves and Regular Decision (auburn.edu/admissions/prospective-students/freshmen/index.php). Review Auburn’s 2025 Common Data Set Section C (ir.auburn.edu) alongside the active freshman page to verify current SAT/ACT score-submission rules and core secondary coursework.',
        bullets: [
          'Alabama land-grant campus housing Ginn Engineering, Harbert Business, COSAM, CADC, and Agriculture',
          'Staged autumn Early Action decision waves plus Regular Decision via Auburn portal or Common App',
          'Consult ir.auburn.edu Common Data Set Section C and freshman pages for active SAT/ACT rules',
        ],
        sourceUrls: [
          'https://bulletin.auburn.edu/undergraduate/',
          'https://auburn.edu/admissions/prospective-students/freshmen/index.php',
          'https://ir.auburn.edu/common-data-set/2025/section-c.php',
        ],
      },
      {
        headingEn: 'Alabama in-state versus out-of-state COA budgets, AUSOM scholarships, and FAFSA',
        bodyEn:
          'Auburn’s Office of Financial Aid publishes itemized Cost of Attendance (COA) tables distinguishing Alabama domiciliaries from non-resident undergraduates (auburn.edu/administration/finaid/cost/estimates.php). Consideration for competitive freshman academic awards through the Auburn University Scholarship Opportunity Manager (AUSOM) requires admission during the autumn Early Action window prior to Auburn’s scholarship cutoff.\n\nDomestic students file the FAFSA (usa.gov/fafsa) to be assessed for federal grants, work-study, federal student loans, and need-informed Auburn institutional funds.',
        sourceUrls: [
          'https://www.auburn.edu/administration/finaid/cost/estimates.php',
          'https://auburn.edu/admissions/prospective-students/freshmen/index.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Auburn Graduate School master’s/PhD inventory plus Harrison PharmD and Vet Med DVM',
        bodyEn:
          'Thesis master’s, non-thesis master’s, and doctoral research degrees listed in the Auburn Bulletin (bulletin.auburn.edu/thegraduateschool/graduatedegreesoffered/) process applications centrally through The Graduate School before faculty committee review. First-professional clinical applicants targeting the Harrison College of Pharmacy (Doctor of Pharmacy, PharmD) or Auburn’s College of Veterinary Medicine (Doctor of Veterinary Medicine, DVM) apply via PharmCAS or VMCAS respectively under college-specific prerequisite checklists.',
        sourceUrls: [
          'https://bulletin.auburn.edu/thegraduateschool/graduatedegreesoffered/',
          'https://bulletin.auburn.edu/undergraduate/',
        ],
      },
      {
        headingEn: 'International Tigers: TOEFL, IELTS, or PTE Academic records and SEVIS Form I-20',
        bodyEn:
          'Foreign-national freshman and transfer candidates follow Auburn’s international undergraduate instructions (auburn.edu/admissions/prospective-students/international/index.php), submitting official secondary transcripts with certified English translations and documenting English competence via TOEFL iBT, IELTS Academic, or Pearson PTE Academic.\n\nUpon admission, enrolling students submit liquid financial-backing statements matching Auburn’s non-resident annual estimate to receive SEVIS Form I-20 for consular F-1 visa processing. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on auburn.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://auburn.edu/admissions/prospective-students/international/index.php',
          'https://www.auburn.edu/administration/finaid/cost/estimates.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Auburn first-year applicants target the autumn Early Action rounds?',
        answerEn:
          'Submitting either Auburn’s institutional form or the Common Application during Auburn’s autumn Early Action rounds aligns your file with priority consideration for freshman academic scholarships and competitive housing timelines; confirm exact dates on auburn.edu.',
        sourceUrls: [
          'https://auburn.edu/admissions/prospective-students/freshmen/index.php',
        ],
      },
      {
        questionEn: 'Which three English exams appear on Auburn’s international undergraduate checklist?',
        answerEn:
          'Auburn’s international undergraduate admissions page accepts official TOEFL iBT, IELTS Academic, and PTE Academic score reports; verify current score floors and waiver eligibility directly on auburn.edu.',
        sourceUrls: [
          'https://auburn.edu/admissions/prospective-students/international/index.php',
        ],
      },
    ],
  },

  'bowdoin-college-admission-guide': {
    descriptionEn:
      'Bowdoin College Brunswick, Maine undergraduate guide: single-tier A.B. liberal arts, Schiller Coastal & Kent Island stations, 1969 SAT/ACT policy, debt-free Polar Bear aid, and F-1 steps.',
    sections: [
      {
        headingEn: 'Casco Bay Brunswick campus, Schiller & Kent Island field stations, and 1969 testing heritage',
        bodyEn:
          'Anchored in coastal Brunswick, Maine near Casco Bay — supplemented by marine, ecological, and environmental field sites at the Schiller Coastal Studies Center and Kent Island (bowdoin.edu/academics/index.html) — Bowdoin College confers one residential credential: the Bachelor of Arts (A.B.). Over forty disciplinary and cross-disciplinary concentrations span Computer Science (bowdoin.edu/computer-science/index.html), Mathematics, Arctic and Environmental Studies, natural and physical sciences, humanities, social inquiry, and studio/performing arts.\n\nProspective Polar Bears file through the Common Application, Coalition Application, or QuestBridge across Early Decision I, Early Decision II, and Regular Decision timetables (bowdoin.edu/admissions/apply/index.html). Continuous since 1969, Bowdoin’s optional testing tradition evaluates SAT or ACT reports strictly at the candidate’s discretion.',
        bullets: [
          'Coastal Brunswick, Maine setting linked to Schiller Coastal Studies Center and Kent Island stations',
          'Undergraduate A.B. liberal-arts charter covering Computer Science, Mathematics, and Arctic Studies',
          'Pioneer 1969 SAT/ACT-optional policy across Common App, Coalition Application, and QuestBridge',
        ],
        sourceUrls: [
          'https://www.bowdoin.edu/academics/index.html',
          'https://www.bowdoin.edu/computer-science/index.html',
          'https://www.bowdoin.edu/admissions/apply/index.html',
        ],
      },
      {
        headingEn: 'Unified Brunswick residential charge and debt-free Bowdoin scholarship aid',
        bodyEn:
          'Bowdoin sets a single residential fee covering tuition, dormitory accommodation, and campus dining across all U.S. states (bowdoin.edu/admissions/costs-and-aid/index.html). Demonstrated family need is covered 100 percent via non-repayable Bowdoin grant funds and campus work-aid — omitting student borrowing from aid calculations.\n\nDomestic families requesting assistance transmit the FAFSA (usa.gov/fafsa), the CSS Profile, and federal tax schedules ahead of their chosen round’s financial-aid date.',
        sourceUrls: [
          'https://www.bowdoin.edu/admissions/costs-and-aid/index.html',
          'https://www.bowdoin.edu/admissions/apply/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Direct faculty mentorship, dual-degree engineering sequences, and spring transfer intake',
        bodyEn:
          'Without postgraduate faculties on the Brunswick campus, Polar Bear seniors and underclassmen collaborate firsthand with professors on bench instrumentation, computational modeling, and coastal marine surveys. Quantitative majors interested in an accredited engineering degree can pair their Bowdoin A.B. with coordinated 3-2 or partner engineering tracks, and transfer candidates from external universities compete in a selective spring evaluation cycle.',
        sourceUrls: [
          'https://www.bowdoin.edu/academics/index.html',
          'https://www.bowdoin.edu/admissions/apply/index.html',
        ],
      },
      {
        headingEn: 'Global Polar Bears: need-blind full-need CSS coverage, C1/TOEFL/IELTS/DET, and I-20 steps',
        bodyEn:
          'Bowdoin applies need-blind screening and debt-free full-need grant support to foreign-citizen first-year applicants on parity with U.S. citizens through the CSS Profile (bowdoin.edu/admissions/apply/international-students/index.html). Entrants educated outside English-medium secondary schools provide TOEFL iBT, IELTS Academic, Duolingo English Test, or Cambridge C1 Advanced verification.\n\nMatriculating Polar Bears obtain SEVIS Form I-20 documentation from Bowdoin’s International Student Advisor ahead of consular F-1 appointments. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on bowdoin.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.bowdoin.edu/admissions/apply/international-students/index.html',
          'https://www.bowdoin.edu/admissions/costs-and-aid/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Bowdoin College offer graduate or professional degrees in Brunswick?',
        answerEn:
          'No — Bowdoin teaches an undergraduate-only residential student body leading to the Bachelor of Arts (A.B.) credential; inspect majors and dual-degree engineering sequences at bowdoin.edu/academics/index.html.',
        sourceUrls: ['https://www.bowdoin.edu/academics/index.html'],
      },
      {
        questionEn: 'How does Bowdoin handle financial-aid eligibility and English verification for foreign nationals?',
        answerEn:
          'Foreign-national first-year files receive need-blind reading and debt-free full-need grant coverage via the CSS Profile, alongside English verification via TOEFL iBT, IELTS Academic, Duolingo English Test, or Cambridge C1 Advanced where secondary schooling was non-English (bowdoin.edu).',
        sourceUrls: [
          'https://www.bowdoin.edu/admissions/apply/international-students/index.html',
        ],
      },
    ],
  },

  'idaho-state-university-admission-guide': {
    descriptionEn:
      'Idaho State University (ISU) admissions in Pocatello & Meridian: statutory Idaho health-professions mission, L.S. Skaggs Pharmacy, College of Technology AAS, WUE rates, and IPO F-1 steps.',
    sections: [
      {
        headingEn: 'Portneuf Valley Pocatello campus, Meridian health hub, Skaggs Pharmacy, and College of Technology',
        bodyEn:
          'Centered in Pocatello’s Portneuf Valley in southeastern Idaho — paired with its clinical health-sciences campus in Meridian and regional sites in Idaho Falls and Twin Falls (isu.edu/academics/) — Idaho State University (ISU) holds Idaho’s statutory state mandate for health-professions education. Seven academic units span the L.S. Skaggs College of Pharmacy and Health Professions, the College of Nursing, Rehabilitation and Human Health, the College of Science and Engineering (with nuclear/accelerator and civil/mechanical labs near Idaho National Laboratory), the College of Business, the College of Arts and Letters / Humanities, Education and Social Science, the College of Education, and the College of Technology (conferring workforce certificates and two-year Associate of Applied Science degrees).\n\nFirst-year and transfer Bengals submit applications through ISU’s online portal (isu.edu/apply/), sending official transcripts and checking math/writing placement rules plus secondary screening dates for competitive clinical and technical cohorts.',
        bullets: [
          'Pocatello main research campus with Meridian clinical campus and Idaho Falls / Twin Falls centres',
          'Statutory Idaho health-professions lead plus College of Technology two-year AAS workforce tracks',
          'Direct Bengal portal submission at isu.edu/apply/ with separate secondary screening for clinical majors',
        ],
        sourceUrls: [
          'https://www.isu.edu/academics/',
          'https://www.isu.edu/apply/',
        ],
      },
      {
        headingEn: 'Gem State resident schedules, WUE interstate rate tiers, and FAFSA aid',
        bodyEn:
          'ISU’s fee schedule (isu.edu/tuition/) separates State of Idaho resident tuition, Western Undergraduate Exchange (WUE) reduced interstate charges for eligible freshmen and transfers from WICHE western states/territories, and standard out-of-state rates.\n\nU.S. citizens and eligible non-citizens file the FAFSA (usa.gov/fafsa) to qualify for federal Title IV grants, Direct Loans, Idaho Opportunity and state board scholarships (for Gem State residents), and ISU Bengal academic awards.',
        sourceUrls: [
          'https://www.isu.edu/tuition/',
          'https://www.isu.edu/apply/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'ISU Graduate School research degrees and clinical PharmD, DPT, AuD, PA, and DNP routes',
        bodyEn:
          'Thesis M.S., M.A., M.B.A., and research PhD applicants apply through the ISU Graduate School portal (isu.edu/graduate/). Candidates seeking clinical practice doctorates and health credentials — Doctor of Pharmacy (PharmD), Doctor of Physical Therapy (DPT), Doctor of Audiology (AuD), Master of Physician Assistant Studies (MPAS), and Doctor of Nursing Practice (DNP) — complete national CAS portals (such as PharmCAS, PTCAS, CSDCAS, or CASPA) together with supplemental ISU Graduate School filings.',
        sourceUrls: [
          'https://www.isu.edu/graduate/',
          'https://www.isu.edu/academics/',
        ],
      },
      {
        headingEn: 'International Programs Office (IPO), IEI pathway, English scores, and Form I-20',
        bodyEn:
          'Non-U.S. undergraduate candidates apply via ISU’s International Programs Office rules (isu.edu/apply/international/ and isu.edu/ipo/admissions/undergraduate-students/), uploading official academic records, passport identification, and English competence documented via TOEFL iBT, IELTS Academic, Duolingo English Test, qualifying SAT/ACT verbal sub-scores, or ISU’s Intensive English Institute (IEI) bridge.\n\nFinancial-support verification matching ISU’s published annual international budget precedes SEVIS Form I-20 issuance for consular F-1 interviews. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on isu.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.isu.edu/apply/international/',
          'https://www.isu.edu/ipo/admissions/undergraduate-students/',
          'https://www.isu.edu/tuition/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can international undergraduates satisfy English-language rules at Idaho State University?',
        answerEn:
          'ISU’s International Programs Office accepts official TOEFL iBT, IELTS Academic, or Duolingo English Test scores, as well as qualifying SAT/ACT English benchmarks or completion of ISU’s Intensive English Institute (IEI) where eligible; verify active thresholds on isu.edu/ipo/.',
        sourceUrls: [
          'https://www.isu.edu/ipo/admissions/undergraduate-students/',
        ],
      },
      {
        questionEn: 'How does ISU’s College of Technology differ from four-year Pocatello faculties?',
        answerEn:
          'Within Idaho State University, the College of Technology awards hands-on career-technical certificates and two-year Associate of Applied Science credentials alongside ISU’s baccalaureate, master’s, PhD, and PharmD faculties; check programme inventories on isu.edu/academics/.',
        sourceUrls: ['https://www.isu.edu/academics/'],
      },
    ],
  },

  'wayne-state-university-admission-guide': {
    descriptionEn:
      'Wayne State University admissions in Midtown Detroit, Michigan: Anderson Engineering, Mike Ilitch Business, Applebaum Pharmacy, Great Lakes & Windsor-Ontario border rules, MD/JD, and F-1 visas.',
    sections: [
      {
        headingEn: 'Midtown Detroit Cultural & Medical District colleges, Anderson Engineering, and Ilitch Business',
        bodyEn:
          'Embedded inside Midtown Detroit’s Cultural Center and adjacent to the Detroit Medical Center clinical complex, Wayne State University delivers over 350 degree tracks across 13 schools and colleges (wayne.edu/programs). Undergraduate and graduate faculties encompass the James and Patricia Anderson College of Engineering (computer science plus electrical, mechanical, chemical, civil, industrial, and biomedical engineering), the Mike Ilitch School of Business in The District Detroit, the College of Liberal Arts and Sciences, the College of Fine, Performing and Communication Arts, the College of Education, the College of Nursing, the School of Information Sciences, the School of Social Work, the Eugene Applebaum College of Pharmacy and Health Sciences, Wayne Law, and the School of Medicine.\n\nFirst-year Warrior applicants file via Wayne State’s institutional portal or the Common Application (wayne.edu/admissions/first-year), sending official secondary records and electing either test-optional review or SAT/ACT score submission.',
        bullets: [
          'Midtown Detroit urban research campus spanning 13 schools and 350+ academic degree programmes',
          'Includes James and Patricia Anderson Engineering, Mike Ilitch Business, and Applebaum Health Sciences',
          'First-year submission via Wayne State portal or Common Application with test-optional freshman review',
        ],
        sourceUrls: [
          'https://wayne.edu/programs',
          'https://wayne.edu/admissions/first-year',
        ],
      },
      {
        headingEn: 'Michigan domicile schedules, Great Lakes & Ontario awards, Heart of Detroit, and FAFSA',
        bodyEn:
          'Wayne State differentiates State of Michigan resident tuition from non-resident rates while offering Great Lakes regional tuition reductions for qualifying residents of bordering U.S. states and the Province of Ontario (wayne.edu/admissions).\n\nU.S. citizens and eligible non-citizens file the FAFSA (usa.gov/fafsa) ahead of Wayne State’s priority date to be screened for federal aid, the State of Michigan Achievement Scholarship, Heart of Detroit and income-qualified Michigan resident tuition-coverage awards, and Warrior academic merit tiers.',
        sourceUrls: [
          'https://wayne.edu/admissions',
          'https://wayne.edu/admissions/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Wayne State Graduate School portals versus single-campus Detroit MD, Wayne Law JD, and PharmD',
        bodyEn:
          'Academic master’s, graduate-certificate, and PhD candidates apply via the Wayne State Graduate School (gradschool.wayne.edu/) under department-specific transcript, reference, and research-statement checklists. First-professional candidates targeting Wayne State’s School of Medicine (MD), Wayne Law (JD and LLM), or the Eugene Applebaum College of Pharmacy and Health Sciences (PharmD and Doctor of Physical Therapy) apply through AMCAS, LSAC, PharmCAS, or PTCAS.',
        sourceUrls: [
          'https://gradschool.wayne.edu/',
          'https://wayne.edu/programs',
        ],
      },
      {
        headingEn: 'OISS international admissions, Windsor-Ontario border commuters, English tests, and Form I-20',
        bodyEn:
          'Non-U.S. undergraduate and graduate candidates follow Wayne State’s international checklists (wayne.edu/admissions/international and wayne.edu/admissions/international/english-proficiency), submitting official academic credentials (with course-by-course evaluations where specified) and English-language verification via TOEFL iBT, IELTS Academic, or the Duolingo English Test unless exempt.\n\nWayne State’s Office of International Students and Scholars (OISS) processes financial statements for full-time residential F-1 Form I-20 issuance as well as cross-border part-time/full-time Canadian commuter F-1 documentation across the Detroit-Windsor border. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on wayne.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://wayne.edu/admissions/international',
          'https://wayne.edu/admissions/international/english-proficiency',
          'https://gradschool.wayne.edu/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Wayne State University review first-year applications without SAT or ACT scores?',
        answerEn:
          'Yes — Wayne State provides a test-optional first-year review route alongside SAT/ACT-submitted evaluation, though applicants targeting direct-medical or specialized honours tracks should confirm unit-specific rules on wayne.edu/admissions/first-year.',
        sourceUrls: ['https://wayne.edu/admissions/first-year'],
      },
      {
        questionEn: 'How do research master’s/PhD portals differ from MD, JD, and PharmD entry at Wayne State?',
        answerEn:
          'Research master’s and PhD applicants file directly at gradschool.wayne.edu, whereas School of Medicine (MD), Wayne Law (JD), and Applebaum Pharmacy (PharmD) candidates apply via AMCAS, LSAC, and PharmCAS respectively.',
        sourceUrls: [
          'https://gradschool.wayne.edu/',
          'https://wayne.edu/programs',
        ],
      },
    ],
  },

  'plymouth-state-university-admission-guide': {
    descriptionEn:
      'Plymouth State University (PSU) admissions in New Hampshire’s White Mountains: USNH Integrated Clusters, Meteorology & Science, NERSP tuition schedules, CAGS/DPT graduate study, and F-1 visas.',
    sections: [
      {
        headingEn: 'White Mountains USNH campus, Integrated Clusters model, and six academic schools',
        bodyEn:
          'Set along the Pemigewasset River between New Hampshire’s Lakes Region and the White Mountains as part of the University System of New Hampshire (USNH), Plymouth State University (PSU) structures undergraduate project work around interdisciplinary Integrated Clusters across six schools (plymouth.edu/academics): the School of Science and Technology (featuring meteorology, climate/environmental science, cybersecurity, and computing), the School of Business, the School of Education, the School of Health (nursing, exercise physiology, and allied health), the School of Human and Public Service, and the School of Integrated Liberal Arts.\n\nFirst-year and transfer Panthers submit rolling applications via the Common Application or PSU’s Panther portal (plymouth.edu/apply), noting that direct-entry B.S. Nursing closes on an earlier priority timetable.',
        bullets: [
          'University System of New Hampshire campus in Plymouth between the Lakes Region and White Mountains',
          'Interdisciplinary Integrated Clusters spanning six schools including Meteorology and Nursing',
          'Rolling undergraduate evaluation via Common App or PSU portal (earlier cutoff for Nursing)',
        ],
        sourceUrls: [
          'https://www.plymouth.edu/academics',
          'https://www.plymouth.edu/apply',
        ],
      },
      {
        headingEn: 'New Hampshire resident billing, NERSP Tuition Break eligibility, and FAFSA filing',
        bodyEn:
          'PSU Student Financial Services publishes tiered billing schedules for State of New Hampshire domiciliaries, New England Board of Higher Education Regional Student Program (NERSP / Tuition Break) majors from participating New England states, and general out-of-state enrollees (plymouth.edu/student-financial-services/billing-information/tuition-fees). Admitted first-year students receive automatic screening for Panther merit tiers upon file completion.\n\nU.S. citizens and eligible non-citizens file the FAFSA (usa.gov/fafsa) for federal aid, USNH state-resident tuition-aid programmes, and campus grants.',
        sourceUrls: [
          'https://www.plymouth.edu/student-financial-services/billing-information/tuition-fees',
          'https://www.plymouth.edu/apply',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'PSU master’s, CAGS educator credentials, EdD, and PTCAS Physical Therapy doctorates',
        bodyEn:
          'Postgraduate study at Plymouth State spans master’s degrees (M.Ed., M.S., M.B.A., M.A.T.), post-master’s Certificates of Advanced Graduate Study (CAGS) in educational leadership and counseling, the Doctor of Education (EdD), and the clinical Doctor of Physical Therapy (DPT). Candidates apply via PSU Graduate Admissions on plymouth.edu/apply — or through PTCAS for the DPT cohort — observing term-specific clinical prerequisites.',
        sourceUrls: [
          'https://www.plymouth.edu/academics',
          'https://www.plymouth.edu/apply',
        ],
      },
      {
        headingEn: 'Global Engagement Office: international Panther transcripts, English exams, and Form I-20',
        bodyEn:
          'International first-year and transfer candidates upload certified secondary/postsecondary records with English translations, passport biographic pages, financial sponsorship declarations, and official TOEFL iBT, IELTS Academic, or Duolingo English Test scores (plymouth.edu/admissions/undergraduate/international-students).\n\nEnrolling students work with PSU’s Global Engagement Office to verify annual funding and receive SEVIS Form I-20 for U.S. embassy F-1 visa interviews. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on plymouth.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.plymouth.edu/admissions/undergraduate/international-students',
          'https://www.plymouth.edu/student-financial-services/billing-information/tuition-fees',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language exams satisfy Plymouth State University international undergraduate entry?',
        answerEn:
          'PSU’s international undergraduate admissions page accepts official TOEFL iBT, IELTS Academic, and Duolingo English Test results; confirm current minimum scores and exemption conditions on plymouth.edu.',
        sourceUrls: [
          'https://www.plymouth.edu/admissions/undergraduate/international-students',
        ],
      },
      {
        questionEn: 'How do first-year students apply to Plymouth State University, and does Nursing differ?',
        answerEn:
          'Undergraduates apply on a rolling basis through either the Common Application or PSU’s online Panther application at plymouth.edu/apply, whereas direct-entry Nursing applicants must meet PSU’s earlier priority review date.',
        sourceUrls: ['https://www.plymouth.edu/apply'],
      },
    ],
  },

  'mississippi-state-university-admission-guide': {
    descriptionEn:
      'Mississippi State University (MSU) admissions in Starkville & Meridian: Mississippi IHL CPC criteria, Bagley Engineering, Forest Resources, VMCAS Vet Med DVM, Bulldog waivers, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Starkville & Meridian land-grant faculties, Bagley Engineering, and Mississippi IHL CPC rules',
        bodyEn:
          'Centered on its Oktibbeha County main research campus at Mississippi State / Starkville — supported by MSU-Meridian and coastal marine/extension stations along the Mississippi Gulf Coast (msstate.edu/academics) — Mississippi State University (MSU) operates the James Worth Bagley College of Engineering, the College of Forest Resources, the College of Agriculture and Life Sciences, the College of Architecture, Art and Design, the College of Arts & Sciences (including broadcast/operational meteorology), the College of Business, the College of Education, the School of Nursing, and the College of Veterinary Medicine.\n\nFirst-year Bulldog files enter via MSU’s institutional portal or the Common Application (admissions.msstate.edu/apply/admission-process/freshman-admissions). Under Board of Trustees of State Institutions of Higher Learning (Mississippi IHL) College Preparatory Curriculum (CPC) grade-point benchmarks, qualified seniors gain general admission without mandatory ACT/SAT submission, whereas competitive freshman merit tiers and Shackouls Honors / non-resident tuition awards weigh submitted ACT or SAT scores.',
        bullets: [
          'Starkville main research campus plus MSU-Meridian and Gulf Coast agricultural/engineering centres',
          'Mississippi IHL College Preparatory Curriculum (CPC) GPA entry via MSU portal or Common App',
          'Submitted ACT/SAT scores remain central for non-resident tuition waivers and competitive Bulldog awards',
        ],
        sourceUrls: [
          'https://www.msstate.edu/academics',
          'https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions',
        ],
      },
      {
        headingEn: 'Mississippi resident vs non-resident COA budgets, General Scholarship portal, and FAFSA',
        bodyEn:
          'MSU’s Department of Student Financial Aid itemizes separate resident and out-of-state Cost of Attendance estimates (sfa.msstate.edu/cost). Once admitted, incoming freshmen log into myState to submit MSU’s General Scholarship Application before the autumn priority cutoff for competitive academic, departmental, and out-of-state tuition-waiver consideration.\n\nU.S. citizens and eligible non-citizens file the FAFSA (usa.gov/fafsa) for federal Title IV awards and — for qualifying Mississippi domiciliaries — Mississippi Office of Student Financial Aid grants (such as MTAG, MESG, and HELP).',
        sourceUrls: [
          'https://www.sfa.msstate.edu/cost',
          'https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'MSU Graduate School research doctorates versus VMCAS College of Veterinary Medicine (DVM)',
        bodyEn:
          'Graduate degrees across aerospace/computational engineering, forestry, agronomy, architecture, business, and physical sciences process applications through the MSU Graduate School according to departmental assistantship calendars. Candidates targeting the four-year Doctor of Veterinary Medicine (DVM) at MSU’s College of Veterinary Medicine apply through the national Veterinary Medical College Application Service (VMCAS) alongside MSU veterinary supplemental steps.',
        sourceUrls: [
          'https://www.msstate.edu/academics',
          'https://www.sfa.msstate.edu/cost',
        ],
      },
      {
        headingEn: 'International Bulldogs: evaluated transcripts, three English tests, and International Services I-20',
        bodyEn:
          'Foreign-national undergraduate candidates follow MSU’s international admission checklist (admissions.msstate.edu/apply/admission-process/international), providing official or evaluated secondary/university records and English-language scores from TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students complete financial-sponsorship verification with MSU’s International Services Office in Starkville to receive SEVIS Form I-20 ahead of consular F-1 appointments. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on admissions.msstate.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.admissions.msstate.edu/apply/admission-process/international',
          'https://www.sfa.msstate.edu/cost',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why might an MSU Starkville freshman applicant submit ACT or SAT scores even if CPC-eligible?',
        answerEn:
          'Although applicants satisfying Mississippi IHL College Preparatory Curriculum GPA standards can receive general freshman admission without test scores, MSU uses submitted ACT or SAT scores when awarding many competitive freshman academic and out-of-state tuition scholarships; confirm current tiers on admissions.msstate.edu.',
        sourceUrls: [
          'https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions',
        ],
      },
      {
        questionEn: 'Which English-proficiency tests are listed for MSU international undergraduate admission?',
        answerEn:
          'MSU’s international undergraduate instructions accept TOEFL iBT, IELTS Academic, and the Duolingo English Test; verify active score minimums and English-institute alternatives on admissions.msstate.edu/apply/admission-process/international.',
        sourceUrls: [
          'https://www.admissions.msstate.edu/apply/admission-process/international',
        ],
      },
    ],
  },

  'montana-state-university-admission-guide': {
    descriptionEn:
      'Montana State University (MSU) Bozeman admissions: rolling MUS test-optional review, Norm Asbjornson Engineering, Jake Jabs Business, Gallatin College 2-year tracks, UBS fee charts, WUE, and F-1 steps.',
    sections: [
      {
        headingEn: 'Gallatin Valley Bozeman faculties, Gallatin College 2-year workforce tracks, and MUS rolling entry',
        bodyEn:
          'Set in Bozeman’s Gallatin Valley north of the Greater Yellowstone ecosystem, Montana State University (MSU) is Montana’s land-grant research institution (montana.edu/academics/colleges/). Baccalaureate through doctoral faculties span the Norm Asbjornson College of Engineering, the Jake Jabs College of Business and Entrepreneurship, the College of Letters & Science, the College of Agriculture, the College of Arts & Architecture, the College of Education, Health & Human Development, and the Mark and Robyn Jones College of Nursing, while Gallatin College MSU delivers two-year associate degrees and technical workforce certificates on the same Bozeman campus.\n\nFirst-year Bobcat candidates apply via MSU’s rolling online portal (montana.edu/admissions/) under Montana University System (MUS) college-preparatory self-reporting: ACT and SAT scores are optional for both general freshman admission and baseline merit evaluation.',
        bullets: [
          'Bozeman land-grant research campus integrating four-year colleges with two-year Gallatin College MSU',
          'Includes Norm Asbjornson Engineering, Jake Jabs Business, and Mark and Robyn Jones Nursing',
          'Rolling test-optional first-year evaluation against Montana University System (MUS) coursework standards',
        ],
        sourceUrls: [
          'https://www.montana.edu/academics/colleges/',
          'https://www.montana.edu/admissions/',
        ],
      },
      {
        headingEn: 'UBS Student Accounts tuition charts, competitive WUE / Achievement tiers, and FAFSA',
        bodyEn:
          'University Business Services (UBS) Student Accounts publishes semester-by-semester credit-band tuition and mandatory fee tables separating State of Montana residents from non-resident undergraduates (montana.edu/ubs/studentaccounts/TuitionFeeCharts/Current-Fall-Spring/tuition.html). Out-of-state seniors from WICHE partner states apply early in the autumn to compete for limited Western Undergraduate Exchange (WUE) slots alongside MSU’s automatic non-resident Achievement awards.\n\nEligible U.S. students submit the FAFSA (usa.gov/fafsa) for federal Title IV funds, Montana University System resident waivers, and Bozeman departmental scholarships.',
        sourceUrls: [
          'https://www.montana.edu/ubs/studentaccounts/TuitionFeeCharts/Current-Fall-Spring/tuition.html',
          'https://www.montana.edu/admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'The Graduate School at MSU Bozeman: research master’s, PhDs, EdD, and DNP nursing',
        bodyEn:
          'Candidates pursuing thesis or professional master’s degrees, research doctorates (PhD and EdD in optical/materials sciences, ecology, engineering, agriculture, or education), and the clinical Doctor of Nursing Practice (DNP) submit applications through The Graduate School at MSU (montana.edu/gradschool/), coordinating faculty lab mentorship, letters of reference, and departmental funding dates.',
        sourceUrls: [
          'https://www.montana.edu/gradschool/',
          'https://www.montana.edu/academics/colleges/',
        ],
      },
      {
        headingEn: 'MSU Office of International Programs: four accepted English exams and SEVIS Form I-20',
        bodyEn:
          'International freshman, transfer, and postgraduate applicants follow checklists maintained by MSU’s Office of International Programs and The Graduate School (montana.edu/international/admissions/apply.html, appinstructions.html, and montana.edu/gradschool/policy/admissions_intl.html), uploading certified transcripts, passport identification, financial declarations, and official scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, or Pearson PTE Academic.\n\nAdmitted Bobcats receive SEVIS Form I-20 from the Office of International Programs in Bozeman for F-1 visa interviews. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on montana.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.montana.edu/international/admissions/apply.html',
          'https://www.montana.edu/international/admissions/appinstructions.html',
          'https://www.montana.edu/gradschool/policy/admissions_intl.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does MSU Bozeman require ACT or SAT scores for freshman admission or general merit review?',
        answerEn:
          'No — Montana State University evaluates rolling first-year applications and general non-resident Achievement awards on a test-optional basis against Montana University System college-preparatory coursework; confirm current policies on montana.edu/admissions/.',
        sourceUrls: ['https://www.montana.edu/admissions/'],
      },
      {
        questionEn: 'What role does Gallatin College MSU play on the Bozeman campus?',
        answerEn:
          'Gallatin College MSU is MSU Bozeman’s two-year Workforce and Associate Degree unit, operating alongside MSU’s four-year baccalaureate colleges and The Graduate School; verify program tracks on montana.edu/academics/colleges/.',
        sourceUrls: [
          'https://www.montana.edu/academics/colleges/',
          'https://www.montana.edu/gradschool/',
        ],
      },
    ],
  },

  'montana-tech-admission-guide': {
    descriptionEn:
      'Montana Technological University (Montana Tech) admissions in Butte: special-focus STEM charter, Lance College of Mines & Engineering, Sherry Lesar Nursing, Highlands College, WUE, and F-1 visas.',
    sections: [
      {
        headingEn: 'Silver Bow Butte STEM charter, Lance College of Mines & Engineering, and Highlands College',
        bodyEn:
          'Chartered in Butte’s historic Silver Bow mining district as Montana’s designated special-focus science and engineering university within the Montana University System, Montana Technological University (Montana Tech) centers degree instruction in the Lance College of Mines & Engineering (mtech.edu/academics/index.html) — teaching extractive mining, metallurgical and materials engineering, petroleum engineering, geological engineering, occupational safety and health, civil, mechanical, and electrical engineering, and computer science/software engineering — alongside the Sherry Lesar School of Nursing, the College of Letters, Sciences & Professional Studies, and two-year technical programmes at Highlands College.\n\nFirst-year Oredigger candidates file online at mtech.edu/admissions-aid/undergraduate-admission/first-year/ under test-optional ACT/SAT review, documenting secondary algebra/precalculus and laboratory science preparation.',
        bullets: [
          'Montana’s statutory special-focus STEM university in Butte (Montana University System)',
          'Lance College of Mines & Engineering plus Sherry Lesar Nursing and two-year Highlands College',
          'Test-optional ACT/SAT first-year online portal prioritizing secondary math and lab-science readiness',
        ],
        sourceUrls: [
          'https://www.mtech.edu/academics/index.html',
          'https://mtech.edu/admissions-aid/undergraduate-admission/first-year/',
        ],
      },
      {
        headingEn: 'Montana resident billing, WUE western interstate reductions, Oredigger scholarships, and FAFSA',
        bodyEn:
          'Montana Tech’s Financial Aid office separates State of Montana resident tuition, Western Undergraduate Exchange (WUE) discounted tuition for qualifying undergraduates from WICHE western states, and non-resident schedules (mtech.edu/financial-aid/index.html).\n\nU.S. citizens and permanent residents submit the FAFSA (usa.gov/fafsa) together with Montana Tech’s institutional scholarship portal to be evaluated for Title IV grants, federal student loans, and donor-backed Oredigger engineering and nursing awards.',
        sourceUrls: [
          'https://www.mtech.edu/financial-aid/index.html',
          'https://mtech.edu/admissions-aid/undergraduate-admission/first-year/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Montana Tech Graduate School: M.S., M.Eng., Materials Science PhD, and Earth Science PhD',
        bodyEn:
          'Postgraduate researchers targeting Master of Science, Master of Engineering, Industrial Hygiene, or specialized doctoral programmes — notably the PhD in Materials Science and the PhD in Earth Science and Engineering — apply through the Montana Tech Graduate School (mtech.edu/gradschool/index.html), supplying official academic records, faculty recommendations, statement of research objectives, and GRE scores where a specific department stipulates them.',
        sourceUrls: [
          'https://www.mtech.edu/gradschool/index.html',
          'https://www.mtech.edu/academics/index.html',
        ],
      },
      {
        headingEn: 'International Orediggers: TOEFL iBT or IELTS Academic verification and Butte Form I-20',
        bodyEn:
          'Non-U.S. undergraduate candidates complete Montana Tech’s international filing steps (mtech.edu/admissions-aid/undergraduate-admission/international/index.html), submitting certified secondary/university transcripts, verified bank/sponsor financial statements, and official TOEFL iBT or IELTS Academic results unless exempted by English-medium schooling rules.\n\nFollowing admission and financial clearance, Montana Tech issues SEVIS Form I-20 for consular F-1 student visa applications. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on mtech.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.mtech.edu/admissions-aid/undergraduate-admission/international/index.html',
          'https://www.mtech.edu/financial-aid/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What specialized mineral and subsurface majors sit inside Montana Tech’s Lance College?',
        answerEn:
          'Alongside civil, mechanical, electrical, and software/computer disciplines, the Lance College of Mines & Engineering houses extractive mining, metallurgical and materials engineering, petroleum engineering, geological engineering, and occupational safety and health (mtech.edu/academics/index.html).',
        sourceUrls: ['https://www.mtech.edu/academics/index.html'],
      },
      {
        questionEn: 'Which English-language tests appear on Montana Tech’s international undergraduate page?',
        answerEn:
          'Montana Tech’s international undergraduate checklist lists official TOEFL iBT and IELTS Academic score reports for non-exempt applicants; confirm current score floors directly on mtech.edu.',
        sourceUrls: [
          'https://www.mtech.edu/admissions-aid/undergraduate-admission/international/index.html',
        ],
      },
    ],
  },

  'university-of-nebraska-at-omaha-admission-guide': {
    descriptionEn:
      'University of Nebraska at Omaha (UNO) admissions across Dodge & Scott campuses: 16-unit Regents assured entry, IS&T computing, Aviation/CPACS, Omaha Urban Rate (OUR), ILUNO, and F-1 steps.',
    sections: [
      {
        headingEn: 'Dodge & Aksarben/Scott campuses, IS&T computing, Aviation, and 16-unit Regents assured entry',
        bodyEn:
          'Spanning its Dodge Street and Aksarben Village / Scott campuses in metropolitan Omaha as part of the University of Nebraska System, the University of Nebraska at Omaha (UNO) houses six academic colleges (unomaha.edu/academics/colleges.php): the College of Information Science & Technology (IS&T, covering computer science, cybersecurity, bioinformatics, and IT innovation), the College of Business Administration at Mammel Hall, the College of Public Affairs and Community Service (CPACS, including the Aviation Institute and Criminology), the College of Arts and Sciences, the College of Education, Health, and Human Sciences (including Biomechanics), and the College of Communication, Fine Arts and Media.\n\nFirst-year Maverick candidates apply online (unomaha.edu/undergraduate-admissions/index.php) under University of Nebraska Board of Regents assured-admission standards detailed in catalog.unomaha.edu/undergraduate/admissions/ — completing 16 prescribed core secondary units (English, mathematics, social sciences, natural sciences, and world languages) paired with UNO’s GPA, class-rank, or ACT/SAT performance threshold.',
        bullets: [
          'Metropolitan University of Nebraska campus operating across Omaha’s Dodge and Scott sites',
          'Houses Information Science & Technology (IS&T), Mammel Hall Business, Biomechanics, and Aviation',
          'Nebraska Regents assured entry based on 16 core secondary units plus GPA, rank, or ACT/SAT',
        ],
        sourceUrls: [
          'https://www.unomaha.edu/academics/colleges.php',
          'https://www.unomaha.edu/undergraduate-admissions/index.php',
          'https://catalog.unomaha.edu/undergraduate/admissions/',
        ],
      },
      {
        headingEn: 'Nebraska resident rates, Omaha Urban Rate (OUR) interstate reciprocity, Nebraska Promise, and FAFSA',
        bodyEn:
          'UNO’s Cost and Aid schedule (unomaha.edu/admissions/cost-and-aid.php) separates State of Nebraska resident tuition, reduced Omaha Urban Rate (OUR) and Midwest Student Exchange pricing for qualifying residents of designated neighboring/Midwestern states, and standard non-resident charges.\n\nU.S. citizens and permanent residents file the FAFSA (usa.gov/fafsa) to be screened for federal Title IV grants, the University of Nebraska Promise full-tuition coverage programme (for income-qualified Nebraska residents), and UNO Regent, Chancellor, and Deans merit awards.',
        sourceUrls: [
          'https://www.unomaha.edu/admissions/cost-and-aid.php',
          'https://www.unomaha.edu/undergraduate-admissions/index.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UNO Office of Graduate Studies: master’s, certificates, and IT / Criminology / MPA doctorates',
        bodyEn:
          'Applicants targeting graduate certificates, master’s degrees, or UNO doctoral programmes — including PhDs in Information Technology, Biomedical Informatics, Criminology and Criminal Justice, Public Administration, Biomechanics and Kinesiology, and Psychology — submit credentials via UNO’s Office of Graduate Studies (unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php), checking department-level GRE, GMAT Focus, portfolio, and deadline stipulations.',
        sourceUrls: [
          'https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php',
          'https://www.unomaha.edu/academics/colleges.php',
        ],
      },
      {
        headingEn: 'International Mavericks: ILUNO intensive English option, transcript uploads, and Form I-20',
        bodyEn:
          'Non-U.S. undergraduate and graduate candidates follow UNO International Admissions steps (unomaha.edu/undergraduate-admissions/international-students/index.php), submitting official academic transcripts, passport identification, and English-proficiency scores (such as TOEFL iBT or IELTS Academic, or conditional Intensive Language at UNO — ILUNO — enrollment where eligible).\n\nAdmitted Mavericks upload financial-backing affidavits to UNO International Advising for SEVIS Form I-20 generation ahead of F-1 visa interviews. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on unomaha.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.unomaha.edu/undergraduate-admissions/international-students/index.php',
          'https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the 16 core units under UNO’s Nebraska Regents assured-admission rule?',
        answerEn:
          'Freshmen satisfy University of Nebraska assured admission by completing 16 specified college-preparatory high-school units across English, mathematics, social sciences, natural sciences, and world language/electives alongside meeting UNO’s published GPA, class-rank, or ACT/SAT threshold in catalog.unomaha.edu.',
        sourceUrls: [
          'https://catalog.unomaha.edu/undergraduate/admissions/',
          'https://www.unomaha.edu/undergraduate-admissions/index.php',
        ],
      },
      {
        questionEn: 'Which office manages master’s and doctoral applications at UNO Omaha?',
        answerEn:
          'All master’s, graduate-certificate, and PhD applications route through UNO’s Office of Graduate Studies at unomaha.edu/office-of-graduate-studies/, where individual departments specify GMAT Focus, GRE, or reference rules.',
        sourceUrls: [
          'https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php',
        ],
      },
    ],
  },

  'wes-credential-evaluation-for-indian-students': {
    descriptionEn:
      'Step-by-step WES credential evaluation workflow for Indian university degrees targeting U.S. admissions: Course-by-Course vs Document-by-Document, ICAP archival transcripts, Controller of Examinations envelopes, NSDC wallet, and wes.org checks.',
    sections: [
      {
        headingEn: 'Role of World Education Services (WES) in U.S. evaluation of Indian degrees',
        bodyEn:
          'World Education Services (WES, wes.org/evaluations/) operates as a non-profit member of the National Association of Credential Evaluation Services (NACES), converting Indian university mark sheets and degree scrolls into standardized U.S. semester-credit and 4.0 grade-point equivalents.\n\nU.S. graduate schools, professional CAS portals, and state licensing boards cite WES when auditing three-year or four-year Indian bachelor’s degrees (such as B.Com, B.Sc., B.A., B.E., or B.Tech) and postgraduate diplomas. A WES report supplements rather than replaces university registrar transcripts where an admissions office demands both; inspect each target department’s instructions before opening a wes.org file.',
        sourceUrls: [
          'https://www.wes.org/evaluations/',
          'https://www.wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/',
        ],
      },
      {
        headingEn: 'Course-by-Course versus Document-by-Document reports and ICAP archival delivery',
        bodyEn:
          'WES issues two distinct report structures on wes.org/evaluations/. A Document-by-Document (DxD) evaluation names each Indian qualification and states its overall U.S. degree equivalence without calculating course grades. A Course-by-Course (CxC) evaluation itemizes every semester or annual paper, assigns U.S. semester-hour weights and A–F letter grades, tags undergraduate subjects as upper- or lower-division, and computes a cumulative 4.0 GPA — making CxC the standard format requested by U.S. master’s and PhD committees.\n\nAt checkout, candidates also select between the Basic tier and the International Credential Advantage Package (ICAP). ICAP archives your institution-verified mark sheets permanently so future recipient orders transmit both the WES equivalency report and authenticated transcript images together.',
        bullets: [
          'Document-by-Document (DxD): credential authentication and U.S. degree-level equivalence only',
          'Course-by-Course (CxC): subject-level U.S. semester credits, letter grades, upper/lower level tags, and 4.0 GPA',
          'ICAP upgrade: permanent archival storage transmitting verified Indian mark sheets alongside future WES reports',
          'Verify exact report and ICAP preferences on each U.S. university’s graduate admissions checklist first',
        ],
        sourceUrls: ['https://www.wes.org/evaluations/'],
      },
      {
        headingEn: 'Indian degree scrolls, consolidated/annual mark sheets, and the prior-bachelor rule',
        bodyEn:
          'For Indian higher-education awards, WES mandates clear copies of the final degree scroll (or active provisional certificate) paired with annual or semester-wise statement-of-marks sheets issued directly by the degree-granting university’s Controller of Examinations or Registrar — autonomous or affiliated college mark sheets lacking university-level authority are frequently rejected unless explicitly listed in WES’s India guidelines.\n\nCrucially, WES’s India documentation policy (wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/) stipulates that candidates evaluating most Indian master’s degrees (such as M.A., M.Com, or M.Sc.) must simultaneously submit their underlying bachelor’s degree scroll and mark sheets, sparing only specific named exceptions (including M.Ed., M.E., M.Phil., M.Tech., M.Sc. Nursing, and M.Pharm.). Always generate your personalized Required Documents checklist inside your WES portal.',
        sourceUrls: [
          'https://www.wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/',
        ],
      },
      {
        headingEn: 'Approved transmission channels: Registrar sealed envelopes, digital feeds, and NSDC wallet',
        bodyEn:
          'Unsealed student-uploaded PDFs or notarized photocopies cannot satisfy official transcript verification. WES accepts Indian academic records only through authenticated institutional conduits: physical transcripts sealed, stamped, and signed across the back flap by the awarding university’s Registrar or Controller of Examinations; direct encrypted electronic transmission where your Indian university holds an active digital-exchange agreement with WES; or authenticated digital sharing via India’s National Skill Development Corporation (NSDC) digital credential wallet where supported.\n\nWrite your seven-digit WES Reference Number clearly on every physical envelope or electronic request form so incoming mailroom packets bind immediately to your evaluation dossier.',
        bullets: [
          'Registrar / Controller of Examinations physical envelope stamped and signed across the sealed flap',
          'Direct university-to-WES encrypted electronic portal feed for partnered Indian institutions',
          'India NSDC digital wallet verification and forwarding pathway where enabled on wes.org',
          'Unsealed student scans or loose notarized copies trigger document-hold delays',
        ],
        sourceUrls: [
          'https://www.wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/',
        ],
      },
      {
        headingEn: 'WES reference numbers, secondary institutional re-verification, and turnaround planning',
        bodyEn:
          'Evaluation turnaround begins only after WES logs, inspects, and accepts every mandatory document listed on your dashboard (wes.org/current-processing/). Whenever WES initiates secondary authenticity re-verification back to an Indian university’s examination branch, completion pauses until that registrar replies in writing or digitally.\n\nBecause USD base evaluation tariffs, per-recipient electronic dispatch fees, and peak autumn/winter mailroom queues shift periodically, review live estimates on wes.org/current-processing/ and initiate Indian university transcript requests months ahead of U.S. graduate application cutoffs.',
        sourceUrls: [
          'https://www.wes.org/current-processing/',
          'https://www.wes.org/evaluations/',
        ],
      },
      {
        headingEn: 'Scope of WES equivalency reports and official-source verification',
        bodyEn:
          'A completed WES evaluation furnishes an advisory credential mapping; it never assures admission or dictates how an individual U.S. faculty committee weighs a three-year Indian bachelor’s degree or grading distribution. Certain U.S. universities run internal international transcript evaluations at zero external cost or designate alternative NACES agencies, making pre-order verification essential.\n\nThis guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on wes.org.',
        sourceUrls: [
          'https://www.wes.org/evaluations/',
          'https://www.wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/',
          'https://www.wes.org/current-processing/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do U.S. universities require WES Course-by-Course rather than Document-by-Document?',
        answerEn:
          'U.S. master’s, doctoral, and centralized CAS applications overwhelmingly stipulate the Course-by-Course (CxC) format because it converts individual Indian papers into U.S. semester credits and a 4.0 GPA, whereas Document-by-Document reports state degree equivalence only; verify your target department’s rule before ordering on wes.org/evaluations/.',
        sourceUrls: ['https://www.wes.org/evaluations/'],
      },
      {
        questionEn: 'How must Indian university mark sheets reach WES to avoid rejection?',
        answerEn:
          'Records must arrive via an authenticated channel listed on your WES Required Documents page: a Registrar or Controller of Examinations envelope stamped across the sealed flap, an established university-to-WES electronic feed, or India’s NSDC digital wallet — never loose student photocopies.',
        sourceUrls: [
          'https://www.wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/',
        ],
      },
      {
        questionEn: 'Which Indian master’s degrees are exempt from submitting prior bachelor’s mark sheets to WES?',
        answerEn:
          'While WES requires underlying bachelor’s credentials alongside most Indian master’s awards, WES’s India guidelines list defined exceptions such as Master of Education (M.Ed.), Master of Engineering (M.E.), Master of Philosophy (M.Phil.), Master of Technology (M.Tech.), Master of Science in Nursing, and Master of Pharmacy; confirm active rules on wes.org.',
        sourceUrls: [
          'https://www.wes.org/resource-library/blog/credential-advice/wes-indian-credential-evaluations/',
        ],
      },
      {
        questionEn: 'Why can WES evaluation timelines extend beyond standard processing estimates?',
        answerEn:
          'WES’s published clock on wes.org/current-processing/ starts only after every required document is accepted, and files selected for secondary authenticity verification with an Indian university’s examination office wait until the issuing institution responds.',
        sourceUrls: ['https://www.wes.org/current-processing/'],
      },
      {
        questionEn: 'What practical benefit does upgrading from WES Basic to WES ICAP add?',
        answerEn:
          'ICAP (International Credential Advantage Package) archives your verified university transcripts at WES and dispatches authenticated transcript copies together with your equivalency report on current and subsequent recipient orders; compare current Basic vs ICAP tariffs on wes.org/evaluations/.',
        sourceUrls: ['https://www.wes.org/evaluations/'],
      },
    ],
  },

  'sevis-i-901-fee-payment-guide': {
    descriptionEn:
      'Paying the U.S. ICE I-901 SEVIS fee on FMJfee.com for F-1 and M-1 students: US$350 principal tariff, Form I-20 N-number & SEVP school code entry, instant web receipt vs I-797C, F-2 exemption, and ice.gov rules.',
    sections: [
      {
        headingEn: 'Statutory mandate of the ICE I-901 SEVIS remittance for F-1 and M-1 students',
        bodyEn:
          'Administered by U.S. Immigration and Customs Enforcement (ICE) within the Department of Homeland Security (ice.gov/sevis/i901), the I-901 fee finances operations of the Student and Exchange Visitor Information System (SEVIS). It is an independent federal remittance distinct from university tuition deposits and separate from the Department of State Machine Readable Visa (MRV) application tariff.\n\nICE lists the I-901 tariff for principal F-1 academic and M-1 vocational students at US$350 (always re-confirm the live statutory schedule on ice.gov/sevis/i901 prior to checkout). Federal regulations require I-901 settlement ahead of F or M visa issuance by a U.S. embassy or consulate.',
        bullets: [
          'Dedicated DHS/ICE charge financing the Student and Exchange Visitor Information System (SEVIS)',
          'Listed by ICE at US$350 for principal F and M applicants — re-verify active tariff on ice.gov/sevis/i901',
          'Completely distinct from the U.S. Department of State DS-160 / MRV consular application charge',
          'Mandatory prerequisite cleared after Form I-20 receipt and prior to consular visa adjudication',
        ],
        sourceUrls: [
          'https://www.ice.gov/sevis/i901',
          'https://studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee',
        ],
      },
      {
        headingEn: 'Extracting your N-prefixed SEVIS ID and SEVP school code from Form I-20',
        bodyEn:
          'Because every I-901 transaction binds directly to an active SEVIS database record, checkout cannot proceed until a SEVP-certified institution issues your Certificate of Eligibility (Form I-20). Locate two identifiers printed on Form I-20: your 11-character SEVIS identification string (starting with capital letter N followed by ten digits) and the admitting campus’s SEVP School Code.\n\nCross-check your legal surname, given names, and birth date on Form I-20 character-for-character against your machine-readable passport before paying; if a typographical discrepancy appears on Form I-20, request a corrected reprint from your Designated School Official (DSO) first. Principal F-1 holders alone remit I-901 — accompanying F-2 spouses and minor children carry their own F-2 Forms I-20 without an I-901 charge (ice.gov/sevis/i901/faq).',
        sourceUrls: [
          'https://www.ice.gov/sevis/i901',
          'https://www.ice.gov/sevis/i901/faq',
        ],
      },
      {
        headingEn: 'Executing Form I-901 remittance on FMJfee.com: USD cards, Western Union, and mail drafts',
        bodyEn:
          'All electronic I-901 filings run exclusively through DHS’s official portal at FMJfee.com (studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee). You transcribe your N-number, SEVP school code, passport-matched biographical fields, and residential address into online Form I-901, then select an approved settlement instrument.\n\nICE supports U.S.-dollar online authorization via major international credit or debit networks, cash settlement via Western Union Quick Pay (where completing Form I-901 on FMJfee.com first generates an individual coupon code presented at a participating Western Union counter), or U.S.-drawn certified check/money order. International card authorization posts instantaneously, whereas Western Union or mailed bank instruments require clearing lead time; avoid third-party commercial intermediaries.',
        sourceUrls: [
          'https://studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee',
          'https://www.ice.gov/sevis/i901',
        ],
      },
      {
        headingEn: 'Printing and re-accessing your FMJfee confirmation in place of mailed Form I-797C',
        bodyEn:
          'Per official ICE I-901 guidance (ice.gov/sevis/i901/faq), the web-generated payment confirmation printed directly from FMJfee.com supersedes physical mailed Form I-797C paper notices and serves as valid documentary proof for both U.S. consular officers and U.S. Customs and Border Protection (CBP) port-of-entry inspectors.\n\nCard transactions generate a printable confirmation PDF immediately upon authorization, while Western Union or mailed check remittances unlock printable status only after DHS posts funds. Applicants can retrieve and reprint this confirmation at any point on FMJfee.com using their N-prefixed SEVIS ID, surname, and birth date.',
        sourceUrls: [
          'https://www.ice.gov/sevis/i901/faq',
          'https://studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee',
        ],
      },
      {
        headingEn: 'Sequencing I-901 alongside DS-160 submission, consular interviews, and CBP port entry',
        bodyEn:
          'Standard pre-departure sequencing runs in four stages (travel.state.gov/content/travel/en/us-visas/study/student-visa.html): obtain your DSO-signed Form I-20; settle Form I-901 on FMJfee.com and archive the printed receipt; file online nonimmigrant visa application Form DS-160 and pay the embassy MRV fee to schedule biometric/consular appointments; and present your printed I-901 confirmation alongside your signed I-20, DS-160 barcode confirmation, valid passport, and financial documentation at the interview window.\n\nRetain physical and cloud copies of the I-901 receipt inside carry-on luggage for U.S. port-of-entry inspection and future SEVIS record audits.',
        sourceUrls: [
          'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html',
          'https://studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee',
        ],
      },
      {
        headingEn: 'Fee reapplication transfers across SEVIS IDs and official .gov verification',
        bodyEn:
          'Switching universities after paying I-901 — resulting in a different N-prefixed SEVIS ID — or reapplying within twelve months following a visa refusal can qualify for an administrative I-901 fee transfer between SEVIS records under conditions detailed in ice.gov/sevis/i901/faq rather than an automatic second US$350 outlay. Never confuse MRV visa-appointment receipts with SEVIS I-901 receipts, and never pay via unverified domains.\n\nThis guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on ice.gov/sevis/i901, studyinthestates.dhs.gov, and travel.state.gov.',
        sourceUrls: [
          'https://www.ice.gov/sevis/i901/faq',
          'https://www.ice.gov/sevis/i901',
          'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the ICE I-901 SEVIS tariff for principal F-1 academic students?',
        answerEn:
          'ICE publishes an I-901 SEVIS tariff of US$350 for principal F-1 and M-1 students, billed separately from embassy MRV visa fees and university tuition; re-verify the active statutory amount on ice.gov/sevis/i901 prior to paying on FMJfee.com.',
        sourceUrls: ['https://www.ice.gov/sevis/i901'],
      },
      {
        questionEn: 'Must Form I-901 be settled prior to attending a U.S. embassy F-1 visa interview?',
        answerEn:
          'Yes — DHS and Department of State rules require I-901 remittance before an F-1 visa can be issued, so applicants pay after receiving Form I-20 and carry the printed FMJfee.com confirmation receipt into their consular interview.',
        sourceUrls: [
          'https://studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee',
          'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html',
        ],
      },
      {
        questionEn: 'Which identifiers from Form I-20 are entered onto FMJfee.com?',
        answerEn:
          'Online Form I-901 requires your 11-character N-prefixed SEVIS identification number and your admitting institution’s SEVP school code from Form I-20, together with biographical name and birth-date entries matching your passport.',
        sourceUrls: ['https://www.ice.gov/sevis/i901'],
      },
      {
        questionEn: 'Which payment instruments does FMJfee.com accept internationally?',
        answerEn:
          'FMJfee.com accepts USD international credit or debit card payments (offering immediate confirmation), Western Union Quick Pay initiated with an FMJfee-generated coupon number, and U.S.-drawn check or money order options detailed on studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://studyinthestates.dhs.gov/students/prepare/paying-the-i-901-sevis-fee',
        ],
      },
      {
        questionEn: 'Does an applicant wait for a mailed paper Form I-797C notice after paying I-901?',
        answerEn:
          'No — ICE confirms that the online payment confirmation printed from FMJfee.com replaces mailed Form I-797C receipts and can be reprinted anytime using your SEVIS ID, surname, and date of birth (ice.gov/sevis/i901/faq).',
        sourceUrls: ['https://www.ice.gov/sevis/i901/faq'],
      },
      {
        questionEn: 'Are F-2 dependent spouses or children charged a separate I-901 SEVIS fee?',
        answerEn:
          'No — principal F-1 students pay I-901, whereas accompanying F-2 dependents are exempt from the I-901 SEVIS charge even though each F-2 dependent holds an individual Form I-20; verify dependent rules on ice.gov/sevis/i901/faq.',
        sourceUrls: ['https://www.ice.gov/sevis/i901/faq'],
      },
    ],
  },

  'how-to-get-into-nyu': {
    descriptionEn:
      'New York University (NYU) undergraduate admissions: Washington Square/Brooklyn & Abu Dhabi/Shanghai Common App routing, single-modality AP/IB/SAT/ACT testing, Stern & Tandon math rules, Tisch SlideRoom Artistic Review, and ED I/II.',
    sections: [
      {
        headingEn: 'Three degree-granting campuses and school-specific Common Application routing',
        bodyEn:
          'New York University admits undergraduates into distinct degree-granting campuses — New York (spanning Greenwich Village’s Washington Square and Downtown Brooklyn’s MetroTech corridor), NYU Abu Dhabi, and NYU Shanghai — and, within New York, directly into individual undergraduate colleges (nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html). Primary New York entry schools include the College of Arts & Science (CAS), the Leonard N. Stern School of Business, the Tisch School of the Arts, the Tandon School of Engineering in Brooklyn, the Steinhardt School of Culture, Education, and Human Development, the Rory Meyers College of Nursing, and the Silver School of Social Work.\n\nInside the NYU supplement on the Common Application, candidates designate a primary campus, undergraduate school, and major while optionally listing alternate campus or programme preferences.',
        bullets: [
          'Exclusive Common Application intake specifying degree campus (New York, Abu Dhabi, or Shanghai) and school',
          'New York school-level evaluation across CAS, Stern Business, Tisch Arts, Tandon Engineering, Steinhardt, and Meyers Nursing',
          'Optional secondary campus or programme designations configured directly on the Common App NYU screen',
        ],
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
        ],
      },
      {
        headingEn: 'School Report, recommendations, and NYU’s multi-option standardized testing matrix',
        bodyEn:
          'First-year files combine the Common Application, NYU supplemental prompts, an official secondary transcript with Counselor School Report, and one to three letters of recommendation from teachers or mentors holding supervisory authority (all-freshmen-applicants.html).\n\nUnder NYU’s test-optional framework (nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html), candidates electing to submit testing choose one standardized modality rather than mixing partial sets: the SAT, the ACT, three or more AP examination scores, an IB Diploma (or three IB Higher Level scores), or recognized national school-leaving credentials catalogued in NYU’s International Qualifications Tool.',
        bullets: [
          'Common App + Counselor School Report + 1 mandatory letter of recommendation (up to 3 accepted)',
          'Test-optional review; score submitters pick one modality (SAT, ACT, 3+ APs, IB Diploma/3 HLs, or listed national exams)',
          'Consult standardized-tests.html and NYU’s International Qualifications Tool for active cycle rules',
        ],
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html',
        ],
      },
      {
        headingEn: 'Stern & Tandon quantitative prerequisites versus Tisch SlideRoom and Artistic Review auditions',
        bodyEn:
          'Quantitative and creative units enforce supplemental academic or studio screens (additional-program-requirements.html). Applicants targeting Leonard N. Stern Business or Tandon Engineering who fulfill optional testing via three AP exams must include at least one mathematics AP (AP Precalculus, Calculus AB, Calculus BC, or Statistics), and Tandon engineering majors build readiness on secondary Calculus (or Precalculus), Physics, and Chemistry.\n\nCandidates applying to Tisch School of the Arts (tisch.nyu.edu/admissions/undergraduate-admissions) — or auditioned Steinhardt music/performing majors — complete mandatory Artistic Review alongside academic screening. Departments such as Film & Television, Cinema Studies, Photography & Imaging, and Recorded Music collect creative portfolios via SlideRoom after Common App transmission, whereas drama and studio departments dispatch personalized NYU Artistic Review portal credentials.',
        bullets: [
          'Stern & Tandon AP-route submitters must include a Mathematics AP; Tandon prioritizes Calculus, Physics, and Chemistry',
          'Tisch departments mandate creative portfolios or live/recorded auditions via SlideRoom or NYU’s Artistic Review link',
          'Missing supplemental Artistic Review cutoffs disqualifies a Tisch file regardless of secondary grades',
        ],
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants/additional-program-requirements.html',
          'https://tisch.nyu.edu/admissions/undergraduate-admissions',
        ],
      },
      {
        headingEn: 'Binding Early Decision I & Early Decision II parity versus Regular Decision comparison',
        bodyEn:
          'NYU schedules two binding Early Decision rounds — Early Decision I (autumn cutoff) and Early Decision II (winter cutoff) — alongside non-binding Regular Decision (early-decision.html). NYU evaluates ED I and ED II files with identical holistic weight; binding Early Decision obligates admitted students to matriculate at their admitted NYU school/campus and withdraw external applications once financial-aid eligibility is reviewed.\n\nFamilies comparing net institutional aid offers across multiple universities typically elect non-binding Regular Decision and track synchronized CSS Profile / FAFSA filing dates on nyu.edu.',
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants/early-decision.html',
        ],
      },
      {
        headingEn: 'International Qualifications Tool, two-year English test recency, and F-1 consular rules',
        bodyEn:
          'Global candidates use the identical Common Application workflow, referencing NYU’s International Qualifications Tool when presenting national secondary-board certificates or predicted marks (standardized-tests.html). Non-native English speakers lacking three consecutive prior academic years taught wholly in English submit results taken within two years of filing from TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, or Cambridge C1 Advanced / C2 Proficiency.\n\nEnrolling international admits coordinate SEVIS documentation with NYU’s Office of Global Services ahead of U.S. embassy F-1 interviews (travel.state.gov).',
        bullets: [
          'Check NYU’s International Qualifications Tool for country-specific secondary board certificates and predicted scores',
          'English exam scores (TOEFL iBT, IELTS Academic, DET, PTE, or Cambridge C1/C2) must generally be under two years old unless waived',
          'Verify post-admit F-1 consular requirements directly on travel.state.gov',
        ],
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html',
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
          'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html',
        ],
      },
      {
        headingEn: 'Aligning school fit, Artistic Review lead times, and official nyu.edu verification',
        bodyEn:
          'Audit school-level prerequisites before drafting essays: map Brooklyn engineering lab goals for Tandon, quantitative commerce preparation for Stern, liberal-arts inquiry for Washington Square CAS, or multi-week portfolio assembly for Tisch SlideRoom uploads, and brief teacher recommenders well ahead of round cutoffs.\n\nNo third-party consultant can promise or assure an NYU admission offer. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on nyu.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants/additional-program-requirements.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does school and campus selection work inside NYU’s Common Application supplement?',
        answerEn:
          'Candidates select a primary degree-granting campus (New York, Abu Dhabi, or Shanghai) plus a specific New York college (such as CAS, Stern, Tisch, Tandon, Steinhardt, or Meyers Nursing) and may list alternate campuses or programmes on the NYU Common App screen.',
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html',
        ],
      },
      {
        questionEn: 'Which standardized testing modalities satisfy NYU if an applicant chooses to submit scores?',
        answerEn:
          'NYU is test-optional; score submitters pick one complete option — SAT, ACT, three or more AP scores (including a Math AP for Stern or Tandon), IB Diploma / three HL scores, or an approved national board exam listed on standardized-tests.html.',
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html',
        ],
      },
      {
        questionEn: 'How do Tisch School of the Arts applicants transmit portfolios or auditions?',
        answerEn:
          'After filing the Common Application, Tisch candidates complete mandatory Artistic Review either by uploading creative work via SlideRoom (for programmes like Film & Television or Recorded Music) or via a personalized NYU Artistic Review portal link emailed by their department (tisch.nyu.edu).',
        sourceUrls: ['https://tisch.nyu.edu/admissions/undergraduate-admissions'],
      },
      {
        questionEn: 'Do Early Decision I and Early Decision II carry different review weights at NYU?',
        answerEn:
          'Both ED I and ED II are binding agreements read with equal evaluative weight, differing only in submission and notification dates, whereas Regular Decision remains non-binding (early-decision.html).',
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants/early-decision.html',
        ],
      },
      {
        questionEn: 'What recency and waiver rules govern NYU English-language testing for international students?',
        answerEn:
          'Non-exempt international applicants submit official English test scores (such as TOEFL iBT or IELTS Academic) earned within two years of application unless exempted by three prior full years of English-medium secondary schooling; verify current criteria on nyu.edu.',
        sourceUrls: [
          'https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/standardized-tests.html',
        ],
      },
    ],
  },

  'how-to-get-into-northeastern-university': {
    descriptionEn:
      'Northeastern University undergraduate admissions: Boston Huntington Ave colleges (Khoury, D’Amore-McKim, Bouvé), full-time co-op rotations, N.U.in & London/NYC/Oakland Scholars cohorts, Scoir/Common App, and F-1 CPT rules.',
    sections: [
      {
        headingEn: 'Huntington Avenue Boston faculties, experiential co-op integration, and multi-campus entry',
        bodyEn:
          'Anchored along Huntington Avenue in Boston’s Fenway cultural corridor — and spanning undergraduate faculties including the Khoury College of Computer Sciences, the D’Amore-McKim School of Business, the College of Engineering, the Bouvé College of Health Sciences, the College of Science, the College of Arts, Media and Design (CAMD), and the College of Social Sciences and Humanities — Northeastern University structures bachelor’s degrees around salaried, full-time cooperative education (co-op) rotations (admissions.northeastern.edu/application-information/how-to-apply/).\n\nEqually important for first-year applicants is Northeastern’s multi-location enrollment architecture (enrollment-opportunities/): alongside direct autumn Boston matriculation, Northeastern admits substantial first-year cohorts through first-semester or first-year global and network-campus programmes.',
        bullets: [
          'Boston Huntington Avenue faculties (Khoury Computing, D’Amore-McKim Business, Bouvé Health, Engineering, CAMD, Science, CSSH)',
          'Degree plans interleave academic semesters with full-time industry/research co-op rotations',
          'Universal first-year screening across Boston fall entry and global/network-campus enrollment cohorts',
        ],
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/how-to-apply/',
          'https://admissions.northeastern.edu/academics/enrollment-opportunities/',
        ],
      },
      {
        headingEn: 'Common App or Scoir Coalition filing, Application Status Check portal, and test-optional review',
        bodyEn:
          'First-year Husky candidates transmit files via either the Common Application or the Coalition Application on Scoir, accompanied by the filing fee or an approved fee waiver (how-to-apply/). Required credentials (required-materials/) comprise an official secondary-school transcript, Counselor Secondary School Report, one academic teacher evaluation, personal writing, and extracurricular records.\n\nNortheastern evaluates first-year applications under a test-optional SAT/ACT policy and emails credentials for its online Application Status Check portal roughly one week after filing so candidates can track missing documents or upload optional creative portfolios for CAMD majors.',
        bullets: [
          'Submit via Common Application or Scoir Coalition Application with counselor + 1 teacher evaluation',
          'Test-optional SAT/ACT evaluation — confirm active cycle guidance on admissions.northeastern.edu',
          'Monitor Northeastern’s Application Status Check portal post-submission for checklist completion',
        ],
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/how-to-apply/',
          'https://admissions.northeastern.edu/application-information/required-materials/',
        ],
      },
      {
        headingEn: 'Universal consideration across N.U.in, London, New York City, Oakland Scholars, and NU Immerse',
        bodyEn:
          'Northeastern explicitly reviews every first-year file across all open enrollment cohorts regardless of initial preference selections (admissions.northeastern.edu/academics/enrollment-opportunities/). Under The N.U.in Program (nuin.northeastern.edu/getting-started/enrollment-information/), admitted students complete their autumn first semester at a partnered international study site before matriculating onto the Boston campus in January.\n\nFull first-year network cohorts include the London Scholars Program at Northeastern University London, the New York City Scholars Program in Manhattan, and Northeastern University Oakland in California’s East Bay (where undergraduates either transition to Boston after year one or finish selective four-year degrees in Oakland), alongside NU Immerse in Boston combining credit-bearing coursework with advanced academic English.',
        bullets: [
          'The N.U.in Program: autumn semester at an overseas partner site followed by January Boston transition',
          'London Scholars, NYC Scholars, and Oakland: full first-year study within Northeastern’s network campuses',
          'NU Immerse: Boston-based first-year academic bridge pairing degree credits with advanced English support',
        ],
        sourceUrls: [
          'https://admissions.northeastern.edu/academics/enrollment-opportunities/',
          'https://nuin.northeastern.edu/getting-started/enrollment-information/',
        ],
      },
      {
        headingEn: 'How four-year and five-year co-op calendars reshape undergraduate degree pacing',
        bodyEn:
          'Rather than confining workplace exposure to brief summer internships, Northeastern undergraduates complete four-month or six-month full-time co-op placements with corporate, hospital, clinical, non-profit, or research employers mapped to their major (including combined majors across Khoury Computing and sister colleges). Selecting two versus three co-op cycles — and scheduling summer half-semesters — determines whether a student graduates on a four-year or five-year calendar; inspect departmental curriculum maps on northeastern.edu.',
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/how-to-apply/',
        ],
      },
      {
        headingEn: 'Non-U.S. Husky applicants: English exams, global-cohort sequencing, and F-1 CPT authorization',
        bodyEn:
          'International seniors apply via the identical Common App or Scoir Coalition workflow, uploading official secondary transcripts (and national board exam results) plus official scores from TOEFL iBT, IELTS Academic, PTE Academic, Duolingo English Test, or Cambridge C1/C2 unless eligible for an English-medium schooling waiver (required-materials/). International offers routed through N.U.in or London Scholars carry multi-jurisdiction travel sequencing before January or sophomore Boston arrival.\n\nOnce studying in F-1 status in the United States, off-campus paid co-op employment requires prior Curricular Practical Training (CPT) authorization endorsed on Form I-20 by Northeastern’s Office of Global Services under federal DHS regulations (studyinthestates.dhs.gov/students).',
        bullets: [
          'TOEFL iBT, IELTS Academic, PTE, Duolingo, or Cambridge C1/C2 required unless waived; NU Immerse offers structured prep',
          'Review visa sequencing carefully if admitted via N.U.in overseas autumn sites or London Scholars',
          'U.S. co-op work on an F-1 visa operates under federal Curricular Practical Training (CPT) rules at studyinthestates.dhs.gov',
        ],
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/required-materials/',
          'https://nuin.northeastern.edu/getting-started/enrollment-information/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
      {
        headingEn: 'Evaluating binding ED I/II versus EA/RD and verifying official Northeastern policies',
        bodyEn:
          'Northeastern runs Early Decision I and Early Decision II (binding commitments), non-binding Early Action, and Regular Decision (how-to-apply/). Weigh binding Early Decision carefully against net-price and cohort-location flexibility, and articulate concrete interdisciplinary or co-op goals in your application writing rather than relying on third-party consultants who can never assure admission.\n\nThis guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on admissions.northeastern.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/how-to-apply/',
          'https://admissions.northeastern.edu/academics/enrollment-opportunities/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do co-op rotations integrate into a Northeastern bachelor’s degree?',
        answerEn:
          'Undergraduates alternate academic study semesters with full-time, major-aligned co-op employment cycles lasting roughly four to six months, customizing four-year or five-year graduation plans with departmental co-op advisors on admissions.northeastern.edu.',
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/how-to-apply/',
        ],
      },
      {
        questionEn: 'How do N.U.in, London Scholars, NYC Scholars, and Oakland offers differ from fall Boston entry?',
        answerEn:
          'Each represents an official Northeastern admission offer with a designated starting location — one autumn semester abroad in N.U.in (nuin.northeastern.edu) before January Boston entry, or a full first year in London, Manhattan, or Oakland — and all applicants receive automatic consideration across cohorts.',
        sourceUrls: [
          'https://admissions.northeastern.edu/academics/enrollment-opportunities/',
          'https://nuin.northeastern.edu/getting-started/enrollment-information/',
        ],
      },
      {
        questionEn: 'Which submission portals and teacher recommendations does Northeastern require?',
        answerEn:
          'Candidates submit either the Common Application or the Scoir Coalition Application together with a secondary transcript, Counselor Report, and one academic teacher recommendation (required-materials/).',
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/how-to-apply/',
          'https://admissions.northeastern.edu/application-information/required-materials/',
        ],
      },
      {
        questionEn: 'Does Northeastern mandate SAT or ACT scores for first-year review?',
        answerEn:
          'Northeastern reviews first-year applications on a test-optional basis, allowing candidates to choose whether SAT or ACT scores accompany their file; re-confirm active testing rules on admissions.northeastern.edu/application-information/required-materials/.',
        sourceUrls: [
          'https://admissions.northeastern.edu/application-information/required-materials/',
        ],
      },
      {
        questionEn: 'Under what federal mechanism do F-1 international students undertake Northeastern co-ops?',
        answerEn:
          'F-1 undergraduates must obtain prior Curricular Practical Training (CPT) endorsement on Form I-20 through Northeastern’s Designated School Officials in compliance with DHS rules on studyinthestates.dhs.gov/students — verify current eligibility directly on official .gov and university pages.',
        sourceUrls: ['https://studyinthestates.dhs.gov/students'],
      },
    ],
  },

  'how-to-get-into-university-of-florida': {
    descriptionEn:
      'University of Florida (UF) Gainesville freshman admissions: Common App exclusive intake, Gator Portal STARS coursework & mandatory SAT/ACT/CLT self-reporting, dual-context review, and EA/ED/RD rounds.',
    sections: [
      {
        headingEn: 'Gainesville Common App exclusivity paired with Gator Portal STARS and SAT/ACT/CLT entry',
        bodyEn:
          'Located in Gainesville across sixteen colleges — including the Herbert Wertheim College of Engineering, the Warrington College of Business, the College of Liberal Arts and Sciences, the College of Agricultural and Life Sciences, and the College of Journalism and Communications — the University of Florida (UF) accepts freshman files solely through the Common Application (admissions.ufl.edu/apply/freshman/). No institutional UF freshman form or shared State University System of Florida portal applies.\n\nTransmitting the Common Application and UF essay only opens stage one: candidates then activate their Gator Portal account to complete the STARS self-reported academic transcript and submit required standardized scores from the SAT, ACT, or Classic Learning Test (CLT) per admissions.ufl.edu/apply/freshman/requirements.',
        bullets: [
          'Exclusive Common Application intake for Gainesville first-year admission — no separate UF portal',
          'Post-submission Gator Portal setup required to file STARS coursework and mandatory SAT, ACT, or CLT scores',
          'Every self-entered course, mark, and exam score undergoes audit against final official transcripts at matriculation',
        ],
        sourceUrls: [
          'https://admissions.ufl.edu/apply/freshman/',
          'https://admissions.ufl.edu/apply/freshman/requirements',
        ],
      },
      {
        headingEn: 'UF’s dual-context holistic evaluation across academic core rigor and civic contributions',
        bodyEn:
          'UF’s Gainesville main research campus evaluates freshman files through a comprehensive holistic process weighing two balanced domains (admissions.ufl.edu/apply/freshman/our-decision-process): academic preparation — high-school core GPA recalculated across college-preparatory English, mathematics, natural science, social science, and world-language units, AP/IB/AICE/dual-enrollment rigor, and required SAT/ACT/CLT performance — alongside non-academic context spanning written essays, sustained extracurricular or work responsibilities, honours, and school/community environment.\n\nMeeting State University System baseline core-unit minimums establishes review eligibility rather than an automatic admission floor, as UF publishes no mechanical GPA-plus-test cutoff.',
        bullets: [
          'Two-domain holistic reading of recalculated academic core rigor, SAT/ACT/CLT scores, and personal context',
          'No mechanical cutoff published — AP, IB, AICE, or dual-enrollment depth and essays carry decisive weight',
          'Baseline Florida secondary-unit minimums establish file eligibility rather than competitive assurance',
        ],
        sourceUrls: [
          'https://admissions.ufl.edu/apply/freshman/requirements',
          'https://admissions.ufl.edu/apply/freshman/our-decision-process',
        ],
      },
      {
        headingEn: 'Choosing between UF Early Action, binding Early Decision, and Regular Decision rounds',
        bodyEn:
          'UF structures freshman filing across non-binding Early Action, a binding Early Decision commitment round, and later non-binding Regular Decision (admissions.ufl.edu/apply/freshman/). Binding Early Decision commits an admitted Gator to enroll and withdraw competing applications, whereas non-binding Early Action delivers an earlier Gator Portal release while preserving national offer comparison.\n\nObserve UF’s multi-date rule per round: the Common Application cutoff is followed swiftly by distinct cutoffs for STARS transcript completion and official/self-reported SAT, ACT, or CLT receipt on admissions.ufl.edu.',
        bullets: [
          'Three freshman timetables: binding Early Decision, non-binding Early Action, and Regular Decision',
          'Separate deadlines govern Common App transmission versus Gator Portal STARS and SAT/ACT/CLT completion',
          'Read active cycle dates directly on admissions.ufl.edu/apply/freshman/ before selecting a round',
        ],
        sourceUrls: ['https://admissions.ufl.edu/apply/freshman/'],
      },
      {
        headingEn: 'Preventing incomplete Gator Portal checklists and fee-waiver mismatches',
        bodyEn:
          'Most administrative disqualifications at UF trace back to unlinked Gator Portal items after Common App submission. Log into the Gator Portal once credentials arrive by email, confirm the application fee (or NACAC / College Board / Common App fee-waiver verification), link your STARS academic record ID, and verify that SAT, ACT, or CLT scores register on your checklist (admissions.ufl.edu/apply/freshman/requirements).\n\nNote that UF evaluates freshman applicants toward admission to the university as a whole rather than binding admissions odds to your prospective undergraduate major selection on the Common App (our-decision-process).',
        bullets: [
          'Link your STARS record ID inside the Gator Portal — Common App transmission alone leaves the file incomplete',
          'Verify green received checkmarks for application fee/waiver and SAT, ACT, or CLT scores prior to round cutoffs',
          'Freshman holistic review assesses admission to UF overall rather than screening by intended major',
        ],
        sourceUrls: [
          'https://admissions.ufl.edu/apply/freshman/',
          'https://admissions.ufl.edu/apply/freshman/requirements',
          'https://admissions.ufl.edu/apply/freshman/our-decision-process',
        ],
      },
      {
        headingEn: 'Non-U.S. freshman credentials, credential evaluations, and post-admit F-1 steps',
        bodyEn:
          'International first-year candidates file through the Common Application, submit SAT, ACT, or CLT scores, and follow UF’s international credential rules — providing four years of secondary-school records (with certified English translations and course-by-course credential evaluations for non-U.S. curricula instead of STARS where specified on admissions.ufl.edu) plus English-proficiency scores where applicable.\n\nFollowing admission and enrollment confirmation, UF’s International Center coordinates SEVIS Form I-20 issuance for U.S. embassy F-1 visa applications. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on admissions.ufl.edu.',
        bullets: [
          'Common App + SAT/ACT/CLT required; check admissions.ufl.edu for non-U.S. transcript evaluation vs STARS rules',
          'Verify active English-proficiency examination requirements for non-native English speakers on admissions.ufl.edu',
          'SEVIS Form I-20 and F-1 consular processing occur post-admission through UF’s International Center',
        ],
        sourceUrls: [
          'https://admissions.ufl.edu/apply/freshman/',
          'https://admissions.ufl.edu/apply/freshman/requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Florida accept freshman applications outside the Common Application?',
        answerEn:
          'No — UF’s Gainesville freshman intake runs exclusively on the Common Application, paired post-submission with Gator Portal STARS and score tasks on admissions.ufl.edu/apply/freshman/.',
        sourceUrls: ['https://admissions.ufl.edu/apply/freshman/'],
      },
      {
        questionEn: 'How do STARS and standardized test scores work inside UF’s Gator Portal?',
        answerEn:
          'U.S.-curriculum freshmen self-enter secondary courses and marks via STARS and report required SAT, ACT, or Classic Learning Test (CLT) scores inside the Gator Portal, with official records audited upon matriculation (admissions.ufl.edu/apply/freshman/requirements).',
        sourceUrls: ['https://admissions.ufl.edu/apply/freshman/requirements'],
      },
      {
        questionEn: 'Does choosing a competitive major on the Common App alter UF freshman admission review?',
        answerEn:
          'UF’s decision-process guidance explains that freshman holistic evaluation considers academic rigor, testing, essays, and extracurricular context toward admission to UF as a whole rather than applying fixed major-level GPA cutoffs (our-decision-process).',
        sourceUrls: [
          'https://admissions.ufl.edu/apply/freshman/our-decision-process',
        ],
      },
      {
        questionEn: 'How do Early Action and Early Decision differ for UF first-year applicants?',
        answerEn:
          'Early Action is non-binding and lets admitted students compare offers through spring, whereas Early Decision is a binding enrollment commitment; confirm each round’s Common App, STARS, and testing dates on admissions.ufl.edu/apply/freshman/.',
        sourceUrls: ['https://admissions.ufl.edu/apply/freshman/'],
      },
      {
        questionEn: 'What academic records and tests do international freshmen submit to UF?',
        answerEn:
          'International freshmen apply via the Common Application, submit SAT, ACT, or CLT scores, and provide secondary transcripts/evaluations and English-proficiency documentation per UF’s international freshman instructions on admissions.ufl.edu.',
        sourceUrls: [
          'https://admissions.ufl.edu/apply/freshman/',
          'https://admissions.ufl.edu/apply/freshman/requirements',
        ],
      },
    ],
  },

  'biology-major-guide-usa': {
    descriptionEn:
      'Undergraduate B.S. and B.A. biological sciences degrees in the United States: organic chemistry & genetics sequences, molecular/microbiology/organismal tracks, PCR & field benches, AAMC pre-health separation, and BLS life-science paths.',
    sections: [
      {
        headingEn: 'B.S. versus B.A. biological sciences architecture and lower-division STEM sequences',
        bodyEn:
          'Classified across biological and biomedical sciences in U.S. National Center for Education Statistics taxonomies (nces.ed.gov), four-year undergraduate biology curricula split primarily between Bachelor of Science (B.S.) tracks emphasizing quantitative chemistry, physics, and upper-level bench credit hours, and Bachelor of Arts (B.A.) tracks pairing core life-science sequences with broader humanities, public-policy, or dual-major electives.\n\nYears one and two typically sequence two semesters of introductory organismal and cellular biology alongside general stoichiometry/thermodynamics chemistry, two-semester organic chemistry with synthesis/spectroscopy laboratories, introductory physics, and calculus or applied biostatistics, leading into Mendelian/molecular genetics, cell physiology, evolutionary theory, and ecosystem dynamics.',
        bullets: [
          'Lower-division STEM spine: introductory biology, general & organic chemistry labs, physics, and biostatistics/calculus',
          'Intermediate core: Mendelian & molecular genetics, eukaryotic/prokaryotic physiology, evolution, and ecology',
          'B.S. tracks maximize quantitative lab credits; B.A. tracks widen interdisciplinary double-major flexibility',
          'Inspect each university’s official academic bulletin for exact credit and prerequisite charts',
        ],
        sourceUrls: ['https://nces.ed.gov'],
      },
      {
        headingEn: 'Upper-division concentrations: molecular/genomics, microbiology, organismal botany/zoology, and biotech',
        bodyEn:
          'During junior and senior semesters, biological sciences faculties branch into specialized concentrations (nces.ed.gov). Molecular, cellular, and developmental streams investigate transcriptional regulation, protein biochemistry, signal transduction, and CRISPR/recombinant nucleic-acid workflows. Microbiology and immunology concentrations examine bacterial physiology, virology, host-pathogen interactions, and antimicrobial assays.\n\nIn parallel, ecology, evolutionary, and organismal tracks focus on population genetics, marine/freshwater limnology, botany, vertebrate/invertebrate zoology, and conservation systematics, whereas biotechnology and computational genomics streams integrate bioprocess engineering and sequence-alignment algorithms.',
        sourceUrls: [
          'https://nces.ed.gov',
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
        ],
      },
      {
        headingEn: 'Wet-bench instrumentation, field transect methods, and faculty-mentored undergraduate theses',
        bodyEn:
          'Laboratory and field practicums anchor biological training. Wet-bench modules train undergraduates in aseptic mammalian and microbial cell culture, polymerase chain reaction (PCR) amplification, gel electrophoresis, spectrophotometry, fluorescence microscopy, and reproducible R or Python biostatistical notebooks, while organismal modules incorporate GIS habitat mapping, mark-recapture biodiversity transects, and water/soil assay protocols.\n\nJoining a Principal Investigator’s campus lab for independent study credit, summer undergraduate research fellowships, or a senior honours thesis builds experimental design experience weighed heavily by doctoral and clinical admissions committees.',
        sourceUrls: [
          'https://nces.ed.gov',
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
        ],
      },
      {
        headingEn: 'Separating a biology degree from AAMC premedical advising and non-clinical life-science careers',
        bodyEn:
          'Although biological sciences majors frequently satisfy medical-school science prerequisites, the Association of American Medical Colleges (students-residents.aamc.org) emphasizes that "pre-med" is an advising checklist of prerequisite courses, clinical exposure, and MCAT preparation open to any academic major rather than a standalone degree. No undergraduate major confers automatic entry into MD, DO, dental, veterinary, pharmacy, or physician-assistant schools.\n\nEqually, U.S. Bureau of Labor Statistics life-science occupational profiles (bls.gov/ooh/life-physical-and-social-science/home.htm) document extensive non-physician career pathways across biopharmaceutical manufacturing QA/QC, clinical trials coordination, public-health epidemiology laboratories, agricultural/food microbiology, environmental regulatory compliance, museum curation, and secondary STEM teaching.',
        sourceUrls: [
          'https://students-residents.aamc.org',
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
        ],
      },
      {
        headingEn: 'M.S. and funded Ph.D. research training, health-professions tests, and official verification',
        bodyEn:
          'Independent principal-investigator roles and senior industrial R&D posts in biochemistry, genetics, or ecology normally require postgraduate training (bls.gov/ooh/life-physical-and-social-science/home.htm). U.S. biological-sciences Ph.D. cohorts commonly package tuition remission with teaching or research assistantship stipends, evaluating laboratory bench experience, faculty letters, and research statements (with GRE General Test policies set department by department), whereas clinical schools require dedicated exams such as the AAMC MCAT (students-residents.aamc.org).\n\nThis guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on bls.gov, students-residents.aamc.org, nces.ed.gov, and individual university bulletins.',
        sourceUrls: [
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
          'https://students-residents.aamc.org',
          'https://nces.ed.gov',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are U.S. biological sciences graduates limited to medical-school pathways?',
        answerEn:
          'No — BLS life-science occupational handbooks (bls.gov/ooh/life-physical-and-social-science/home.htm) cover biopharmaceutical manufacturing, microbiology/molecular diagnostics labs, environmental and wildlife agencies, agriscience, regulatory affairs, science policy, and M.S./Ph.D. research alongside clinical health professions.',
        sourceUrls: [
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
        ],
      },
      {
        questionEn: 'How does an undergraduate biology major differ from a pre-med advising track?',
        answerEn:
          'Biology is an accredited B.A. or B.S. degree curriculum (nces.ed.gov), whereas pre-med is a non-degree course-and-competency preparation checklist outlined on students-residents.aamc.org that humanities, engineering, or life-science majors alike can complete alongside their degree.',
        sourceUrls: [
          'https://students-residents.aamc.org',
          'https://nces.ed.gov',
        ],
      },
      {
        questionEn: 'How should students compare molecular/cellular versus ecology/organismal biology concentrations?',
        answerEn:
          'Molecular, cellular, and microbiology concentrations emphasize wet-bench biochemistry, genetics, and cell-culture instrumentation suited to biotech or biomedical labs, whereas ecology and organismal tracks emphasize field sampling, GIS, and population modeling; compare upper-division lab catalogs on each university’s site.',
        sourceUrls: [
          'https://nces.ed.gov',
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
        ],
      },
      {
        questionEn: 'Why do biological sciences departments encourage undergraduate bench or field research?',
        answerEn:
          'Supervised wet-lab or field research builds experimental troubleshooting, biostatistical analysis, and faculty mentorship essential for Ph.D./M.S. fellowships and valued across clinical and biotech hiring; verify lab-placement credits in each department’s official handbook.',
        sourceUrls: [
          'https://www.bls.gov/ooh/life-physical-and-social-science/home.htm',
          'https://students-residents.aamc.org',
        ],
      },
    ],
  },

  'types-of-financial-aid-grants-loans-work-study': {
    descriptionEn:
      'Taxonomy of U.S. college financial aid under Title IV and campus endowments: Pell, FSEOG, and TEACH grants, merit/need scholarships, Direct Subsidized/Unsubsidized/PLUS loans, Federal Work-Study payroll, and studentaid.gov verification.',
    sections: [
      {
        headingEn: 'Taxonomy of U.S. postsecondary aid: non-repayable gift appropriations, credit debt, and earned wages',
        bodyEn:
          'U.S. college financial-aid notifications assemble distinct statutory and institutional funding instruments whose legal obligations differ sharply (studentaid.gov/understand-aid/types). Auditing every line item before signing an enrollment commitment separates pure cost reductions from deferred debt or contingent hourly wages.\n\nFederal Title IV and campus packages divide into four structural classes: grants (need-tested gift funds requiring zero repayment under normal academic completion), scholarships (criteria- or merit-based gift funds), student loans (borrowed principal accruing statutory or market interest that must be amortized), and Federal Work-Study (authorized part-time payroll allocations earned via timesheets).',
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
      {
        headingEn: 'Title IV federal grants (Pell, FSEOG, TEACH, Service Grants) plus state and endowment grants',
        bodyEn:
          'Grants reduce net educational outlays without creating a repayment obligation, provided the recipient maintains Satisfactory Academic Progress (SAP) and fulfills any statutory enrollment or service condition (studentaid.gov/understand-aid/types). Under Title IV, the U.S. Department of Education’s cornerstone undergraduate award is the Federal Pell Grant, indexed to the applicant’s FAFSA-derived Student Aid Index (SAI), institutional Cost of Attendance, and full-time versus part-time credit load under annual congressional maximums.\n\nSupplemental federal instruments include the campus-administered Federal Supplemental Educational Opportunity Grant (FSEOG) prioritized for Pell recipients demonstrating exceptional need, Iraq and Afghanistan Service Grants, and the Teacher Education Assistance for College and Higher Education (TEACH) Grant — which converts retroactively into an interest-bearing Direct Unsubsidized Loan if its multi-year high-need teaching service agreement is not satisfied. State higher-education commissions and private college endowments layer additional residency- or need-tested grants atop Title IV awards.',
        bullets: [
          'Federal Pell Grant: foundational Title IV undergraduate gift award scaled by SAI, COA, and credit intensity',
          'FSEOG: limited campus-allocated Title IV supplement prioritized for zero/lowest-SAI Pell undergraduates',
          'TEACH Grant: conditional educator grant converting to an unsubsidized loan with retroactive interest if service terms lapse',
          'State agency & college endowment grants: separate domicile and CSS Profile / institutional rules apply',
        ],
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
      {
        headingEn: 'Institutional and external scholarships: renewal clauses, outside-award rules, and scam avoidance',
        bodyEn:
          'Like grants, scholarships constitute non-repayable gift funding, though colleges often reserve "scholarship" for academic, artistic, leadership, departmental, or athletic distinction — or combined merit-and-need awards — while labelling pure need awards as grants (studentaid.gov/understand-aid/types). Read multi-year renewal stipulations closely, checking cumulative college GPA floors and eight-semester credit caps.\n\nPhilanthropic foundations, civic bodies, and employers also disburse external scholarships; report outside awards promptly to your campus financial-aid office to check packaging/displacement rules, and never pay upfront processing fees to commercial scholarship-search promoters.',
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
      {
        headingEn: 'William D. Ford Federal Direct Loans (Subsidized, Unsubsidized, PLUS) versus private lenders',
        bodyEn:
          'Educational loans represent legally binding credit obligations executed under a Master Promissory Note (MPN) and repaid with interest (studentaid.gov/understand-aid/types). Through the William D. Ford Federal Direct Loan Program, Congress sets fixed annual interest rates, origination fees, and income-driven repayment protections distinct from credit-underwritten commercial bank or credit-union loans.\n\nDirect Subsidized Loans serve undergraduates demonstrating financial need, with the Department of Education covering interest while the borrower remains enrolled at least half-time and during authorized grace/deferment windows. Direct Unsubsidized Loans extend to undergraduates and graduate students without a financial-need test, accruing interest immediately upon disbursement. Direct PLUS Loans are for parents of dependent undergraduates and involve a separate application and a credit check. Since July 1, 2026, graduate and professional students can borrow one only under a limited exception for programs they had already started and borrowed for.',
        bullets: [
          'Direct Subsidized Loan: undergraduate need-based Title IV loan with in-school half-time federal interest coverage',
          'Direct Unsubsidized Loan: non-need-tested undergraduate/graduate loan accruing interest from disbursement date',
          'Direct PLUS Loan: credit-checked borrowing for parents; closed to new graduate borrowers since July 1, 2026',
          'Private commercial loans: bank/fintech credit lacking automatic Title IV income-driven repayment or subsidy terms',
        ],
        sourceUrls: ['https://studentaid.gov/understand-aid/types', 'https://studentaid.gov/understand-aid/types/loans/plus/grad'],
      },
      {
        headingEn: 'Federal Work-Study (FWS) timesheet mechanics and official studentaid.gov verification',
        bodyEn:
          'A Federal Work-Study (FWS) figure on an aid notice is an annual earning ceiling rather than cash credited upfront against your semester bursar invoice (studentaid.gov/understand-aid/types). Participating campuses authorize need-eligible undergraduate or graduate students to apply for qualifying on-campus roles — or approved off-campus civic/non-profit positions — paying at least federal or state minimum wage via biweekly or monthly payroll checks as hours are worked.\n\nBorrowers and families can accept gift grants/scholarships while declining or reducing offered loan amounts. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on studentaid.gov/understand-aid/types.',
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do U.S. financial-aid offices distinguish grants from scholarships, and watch TEACH Grants?',
        answerEn:
          'Both grants and scholarships are non-repayable gift aid, with grants generally tied to FAFSA/CSS financial need and scholarships tied to academic, artistic, or combined criteria — except conditional programs such as the federal TEACH Grant, which converts into an interest-bearing loan if required teaching service is not completed (studentaid.gov/understand-aid/types).',
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
      {
        questionEn: 'Must an enrolling student borrow the full Direct Loan principal listed on an aid notice?',
        answerEn:
          'No — students may accept full, partial, or zero Direct Loan dollars inside their college aid portal while keeping gift grants and scholarships. Because loans accrue statutory interest and repayment obligations, review current Direct Subsidized, Unsubsidized, and PLUS terms on studentaid.gov/understand-aid/types and consult a qualified financial professional for personal debt decisions.',
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
      {
        questionEn: 'Are foreign-national F-1 students eligible for Title IV Pell Grants, Direct Loans, or Federal Work-Study?',
        answerEn:
          'Title IV federal grants, Direct Loans, and Federal Work-Study are restricted by federal statute to U.S. citizens and defined categories of eligible non-citizens on studentaid.gov/understand-aid/types; non-resident international students instead check individual university endowment aid and campus employment policies.',
        sourceUrls: ['https://studentaid.gov/understand-aid/types'],
      },
    ],
  },

  'community-college-to-university-transfer': {
    descriptionEn:
      'U.S. 2+2 community-college-to-university vertical transfer guide: ASSIST.org articulation matrices, AA-T/AS-T lower-division major prep, 60-semester-unit junior standing, F-1 SEVIS release, and FAFSA school-code updates.',
    sections: [
      {
        headingEn: 'Architecture of the U.S. 2+2 associate-to-baccalaureate vertical transfer route',
        bodyEn:
          'Across American public and private higher education, beginning lower-division coursework at an accredited two-year public community college before transitioning into a four-year baccalaureate university is a statutory, high-volume degree route rather than an informal workaround. Under the classic 2+2 structure, undergraduates complete general-education breadth and lower-division major prerequisites during years one and two — frequently earning an Associate of Arts (A.A.) or Associate of Science (A.S.) — and matriculate with upper-division junior standing for years three and four.\n\nSuccessful 2+2 execution rests on backward planning from the target university department’s lower-division prerequisites rather than accumulating unmapped elective units.',
        sourceUrls: ['https://assist.org', 'https://studentaid.gov'],
      },
      {
        headingEn: 'Statewide articulation repositories (ASSIST.org), general-education blocks, and structured TAG compacts',
        bodyEn:
          'Course-to-course articulation agreements codify exactly which two-year community-college catalog numbers satisfy equivalent lower-division courses and general-education breadth blocks at receiving four-year universities. In California, the official public repository at assist.org maps transferable coursework across every California Community College toward University of California (UC) and California State University (CSU) majors alongside transferable Associate Degrees for Transfer (AA-T and AS-T) and certified general-education patterns.\n\nSeveral public university systems (including participating UC campuses via California’s Transfer Admission TAG framework, Virginia’s GAA compacts, and Florida’s 2+2 state articulation statute) operate structured conditional transfer-admission compacts for in-state community-college cohorts satisfying prescribed unit counts, prerequisite sequences, and GPA floors; audit participating majors and exclusions directly on assist.org and each target university’s transfer portal.',
        bullets: [
          'Course-by-course articulation databases (such as California’s official assist.org) map exact major prerequisites',
          'Certified general-education breadth patterns and AA-T / AS-T degrees streamline public-system credit recognition',
          'Structured conditional transfer compacts set strict major, unit-ceiling, and course-sequence stipulations',
          'Vocational, remedial, or unmapped electives may carry zero baccalaureate degree credit — verify prior to registration',
        ],
        sourceUrls: ['https://assist.org'],
      },
      {
        headingEn: 'Vertical transfer dossiers: college registrar transcripts, major-prep essays, and testing waivers',
        bodyEn:
          'Upper-division vertical transfer evaluation weighs completed postsecondary academic performance far above secondary-school history. Transfer files submitted via a public university-system portal (such as the UC Application or Cal State Apply), the Common Application for Transfer, or an institutional portal demand official registrar transcripts from every postsecondary institution ever attended, course-in-progress/planned schedules, and major-focused academic statements.\n\nMany four-year universities waive SAT/ACT testing and high-school transcripts once an applicant crosses an upper-division transferable credit threshold (commonly 60 semester or 90 quarter hours), whereas sophomore-level transfers carrying fewer college units often still submit secondary transcripts.',
        bullets: [
          'Official registrar transcripts required from every college or dual-enrollment campus ever attended',
          'In-progress winter/spring and planned coursework lists audited against lower-division major prerequisites',
          'Major-preparation personal insight or academic-purpose essays tailored to upper-division study',
          'Check faculty recommendation and secondary-transcript rules by completed credit tier on each university’s site',
        ],
        sourceUrls: ['https://assist.org'],
      },
      {
        headingEn: 'Junior-standing unit thresholds (60 semester / 90 quarter hours) and sequential STEM prerequisites',
        bodyEn:
          'Selective public research campuses and four-year colleges distinguish lower-division transfers (commonly 24–59 semester credits) from upper-division junior-standing transfers completing 60 transferable semester hours (or 90 quarter hours). Selective public campuses frequently restrict intake exclusively to junior-level transfers.\n\nFor sequential majors such as computer science, engineering, biological sciences, and business administration, completing multivariable calculus, physics, organic chemistry, or accounting sequences prior to the spring term preceding autumn matriculation is often weighed more heavily than overall elective GPA alone (assist.org).',
        sourceUrls: ['https://assist.org'],
      },
      {
        headingEn: 'FAFSA four-year school codes, Pell LEU tracking, F-1 SEVIS transfer-out, and official verification',
        bodyEn:
          'Financial-aid packages do not migrate automatically between institutions: domestic transfer candidates add every prospective four-year university’s Federal School Code onto their current-cycle FAFSA at studentaid.gov, monitor cumulative Federal Pell Grant Lifetime Eligibility Used (LEU), and check transfer-specific institutional or Phi Theta Kappa scholarship deadlines, noting that four-year tuition and housing budgets exceed local commuter community-college charges.\n\nInternational undergraduates studying at U.S. community colleges in F-1 status coordinate a SEVIS record transfer-out release date between their community-college Designated School Official (DSO) and the admitting university’s DSO to receive an updated transfer-pending Form I-20. This guide provides general educational information, not legal, immigration, or financial advice — verify current requirements directly on assist.org, studentaid.gov, and your receiving university’s official domain.',
        sourceUrls: ['https://studentaid.gov', 'https://assist.org'],
      },
    ],
    faqs: [
      {
        questionEn: 'Why can two-year community-college credits transfer as general electives rather than major credit?',
        answerEn:
          'Receiving four-year departments grant direct major-prerequisite credit only when a community-college syllabus matches an articulated course equivalency (mapped in official state tools such as assist.org in California); unmapped transferable courses count only toward general unit totals, while remedial/vocational courses may not transfer.',
        sourceUrls: ['https://assist.org'],
      },
      {
        questionEn: 'How do F-1 international community-college students transition their visa record to a four-year university?',
        answerEn:
          'After earning an unconditional transfer admission offer, an F-1 student requests a SEVIS record transfer-out release from their community-college DSO to the four-year university’s international office so the receiving school issues a transfer Form I-20; confirm timelines with both DSOs and official U.S. government guidance.',
        sourceUrls: ['https://assist.org', 'https://studentaid.gov'],
      },
      {
        questionEn: 'What updates must domestic transfer students make on studentaid.gov when moving to a university?',
        answerEn:
          'Transfer applicants must add each prospective four-year university’s Federal School Code to their active FAFSA on studentaid.gov, check remaining Pell Lifetime Eligibility Used (LEU), and apply separately for transfer-specific institutional scholarships at the receiving campus.',
        sourceUrls: ['https://studentaid.gov'],
      },
    ],
  },
};
