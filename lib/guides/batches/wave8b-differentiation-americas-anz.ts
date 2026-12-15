import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 8B Batch 3 (2026-12-06) — Institution-, portal-, and regulator-specific
 * differentiation for 20 guides across USA (6), Canada (6), and Australia & NZ (8)
 * resolving all same-region full-body Jaccard overlap pairs in the 0.43–0.45 band.
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE8B_AMERICAS_ANZ_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ===========================================================================
  // USA (6 guides)
  // ===========================================================================
  'grinnell-college-admission-guide': {
    descriptionEn:
      'Applying to Grinnell College in Iowa (grinnell.edu): First-Year Tutorial & individually advised open BA curriculum, fee-free Common App/QuestBridge ED & RD, no-loan domestic aid, and need-aware international F-1 entry.',
    sections: [
      {
        headingEn: 'Grinnell’s Individually Advised Curriculum, First-Year Tutorial & Fee-Free Rounds',
        bodyEn:
          'Grinnell College in Grinnell, Iowa, structures its residential Bachelor of Arts education around an individually advised open curriculum: beyond the mandatory First-Year Tutorial and departmental major credits, undergraduates design their course sequence one-on-one with a faculty mentor across Science (spanning Computer Science, Mathematics, and Neuroscience), Social Studies (including Economics and Political Science), and Humanities.\n\nProspective freshmen submit via the Common App or QuestBridge without an application fee under Early Decision I, Early Decision II, or Regular Decision, and SAT/ACT submissions remain optional.',
      },
      {
        headingEn: 'Unified Comprehensive Charge, Loan-Free Need-Based Grants & FAFSA/CSS',
        bodyEn:
          'Rather than splitting tuition by Iowa residency, Grinnell bills a single private comprehensive charge covering tuition, campus housing, and dining. U.S. citizens and permanent residents are reviewed on a need-blind basis, and Grinnell meets 100% of calculated financial need without packaging student loans.\n\nDomestic aid candidates submit both the FAFSA (usa.gov/fafsa) and the College Board CSS Profile by their round’s financial-aid filing date.',
      },
      {
        headingEn: 'Exclusively Undergraduate BA Focus, 3-2 Engineering & Autumn Transfer',
        bodyEn:
          'Because Grinnell awards solely the Bachelor of Arts and operates no graduate schools on campus, faculty mentorship focuses entirely on undergraduates; students targeting engineering, medicine, law, or business pair BA majors with Career Pathways advising or cooperative 3-2 engineering dual-degree tracks. College transfer candidates apply for fall matriculation with Common App college reports and official university transcripts.',
      },
      {
        headingEn: 'Non-U.S. Citizen Need-Aware Aid, Accepted English Tests & Form I-20',
        bodyEn:
          'Non-U.S. citizens apply via the Common App or QuestBridge with official secondary records and — where prior schooling was not conducted primarily in English — TOEFL iBT, IELTS Academic, Duolingo English Test, or Cambridge C1 Advanced scores. International financial-aid selection is need-aware, requiring CSS Profile filing alongside the admission application.\n\nAdmitted international students document funding to receive Form I-20 for F-1 student visa interviews. Rules change frequently — this is general information, not immigration advice; verify current dates and SEVIS rules on grinnell.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Grinnell College confer master’s or doctoral degrees?',
        answerEn:
          'No — Grinnell College is an undergraduate-only residential college conferring exclusively the Bachelor of Arts degree.',
      },
      {
        questionEn: 'Which English-language proficiency exams does Grinnell accept for international admission?',
        answerEn:
          'Grinnell accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced per grinnell.edu/admission/apply/international.',
      },
    ],
  },

  'dental-and-pharmacy-school-admissions-usa': {
    descriptionEn:
      'US professional admissions for DDS/DMD Dental School (ADA DAT 200–600 scale + ADEA AADSAS) vs PharmD Pharmacy School (PharmCAS + retired PCAT): science prerequisites, centralized verification, and school supplements.',
    sections: [
      {
        headingEn: 'Comparing Centralized Gateways: Dental (AADSAS/DAT) vs Pharmacy (PharmCAS)',
        bodyEn:
          'Entry into United States doctoral practice degrees in dentistry (DDS or DMD) and pharmacy (Doctor of Pharmacy, PharmD) runs through two separate national application clearinghouses: ADEA AADSAS (adea.org/godental/) paired with the ADA Dental Admission Test for dental schools, and PharmCAS (pharmcas.org) for colleges of pharmacy.\n\nEach clearinghouse collects transcripts, experiences, personal essays, and evaluations once before transmitting verified files to your designated schools. Because prerequisite lists, GPA floors, and fees vary by campus and cycle, verify every figure on official testing and school portals; this guide addresses degree admission only, separate from post-graduation state board licensure.',
      },
      {
        headingEn: 'ADA Dental Admission Test (DAT) & the 200–600 Three-Digit Score Scale',
        bodyEn:
          'Administered by the American Dental Association (ada.org/education/testing/exams/dental-admission-test-dat) at Prometric centres after DENTPIN/eligibility approval, the computerized DAT evaluates Survey of the Natural Sciences (Biology, General Chemistry, Organic Chemistry), Perceptual Ability, Reading Comprehension, and Quantitative Reasoning.\n\nEffective March 1, 2025, the ADA transitioned DAT score reporting from its legacy two-digit scale to a three-digit 200–600 scale. During multi-cycle score validity windows, check how each dental school references legacy versus 200–600 scores, and designate at least one AADSAS-participating school when registering so official DAT results sync into your ADEA AADSAS file.',
      },
      {
        headingEn: 'Coursework Verification & Supplemental Stages in ADEA AADSAS',
        bodyEn:
          'Inside ADEA AADSAS (adea.org/godental/), dental applicants transcribe every collegiate course line-by-line against official transcripts, log shadowing/clinical hours and manual-dexterity activities, upload a personal statement, and collect evaluator letters (or a pre-health committee packet).\n\nUnderlying undergraduate prerequisites typically span lab-based General Biology, General Chemistry, Organic Chemistry, Biochemistry, and Physics, followed by school-specific secondary fees, supplemental essays, and MMI/panel interviews.',
        bullets: [
          'Obtain ADA eligibility, sit the Prometric DAT, and authorize score release to AADSAS',
          'Complete lab-based biology, general/organic chemistry, and physics prerequisites required by target dental schools',
          'Enter complete collegiate coursework, dental shadowing experiences, and personal essay in ADEA AADSAS',
          'Route faculty/dentist evaluation letters or a pre-health committee letter through AADSAS',
          'Designate DDS/DMD programmes and submit early for AADSAS transcript verification',
          'Complete school-specific supplemental portals and interview invitations promptly',
        ],
      },
      {
        headingEn: 'PharmD Entry via PharmCAS Following the January 2024 PCAT Retirement',
        bodyEn:
          'Prospective Doctor of Pharmacy (PharmD) students apply centrally through PharmCAS (pharmcas.org), submitting undergraduate prerequisite records, pharmacy/healthcare exposure, personal essays, and recommender evaluations.\n\nCrucially, the Pharmacy College Admission Test (PCAT) was permanently retired on January 10, 2024 and is no longer administered (pharmcas.org/application-instructions/standardized-tests). Most US PharmD programmes now evaluate applicants without a standardized entrance exam (while a few permit optional GRE/MCAT/DAT submissions) alongside biology, chemistry, anatomy/physiology, microbiology, and calculus/statistics prerequisites verified per school in the PharmCAS directory.',
      },
      {
        headingEn: 'Sequencing Prerequisites, Rolling Timelines & Fee Verification',
        bodyEn:
          'Summary of the structural contrast: US dental schools require the ADA DAT (200–600 scale) and ADEA AADSAS, whereas US PharmD schools use PharmCAS without the retired PCAT. Because many dental and pharmacy admissions committees issue interview invitations on a rolling basis as verified files arrive, early transcript submission helps avoid late-cycle seat compression — though early filing never guarantees an offer.\n\nRules change frequently — verify prerequisite lab rules, international-transcript evaluation policies, DAT/AADSAS/PharmCAS fees, and deadlines directly on ada.org, adea.org/godental/, and pharmcas.org.',
        bullets: [
          'Dental DDS/DMD track: ADA DAT (3-digit 200–600 scale from March 2025) + ADEA AADSAS',
          'Pharmacy PharmD track: PharmCAS central portal; PCAT retired permanently on January 10, 2024',
          'Audit school-by-school science and lab prerequisites in the official AADSAS and PharmCAS directories',
          'Account for base clearinghouse fees, per-school designations, secondary fees, and DAT testing fees',
          'Confirm current-cycle policies directly on ada.org, adea.org, and pharmcas.org before applying',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the PCAT exam still offered for US PharmD admission?',
        answerEn:
          'No. The PCAT was permanently retired on January 10, 2024; check pharmcas.org/application-instructions/standardized-tests and individual PharmCAS school profiles for current test-free or optional-test policies.',
      },
      {
        questionEn: 'Which entrance test and score scale apply to US dental schools?',
        answerEn:
          'US dental schools require the ADA Dental Admission Test (DAT) delivered at Prometric centres, which moved to a three-digit 200–600 reporting scale on March 1, 2025; verify score rules on ada.org and school websites.',
      },
      {
        questionEn: 'How do ADEA AADSAS and PharmCAS differ?',
        answerEn:
          'ADEA AADSAS (adea.org/godental/) is the centralized application service for DDS/DMD dental schools, whereas PharmCAS (pharmcas.org) is the centralized application service for PharmD pharmacy schools.',
      },
      {
        questionEn: 'Which undergraduate science prerequisites are common for dental and pharmacy schools?',
        answerEn:
          'Dental schools commonly require biology, general/organic chemistry, and physics with labs, while PharmD schools commonly require biology, chemistry, anatomy/physiology, and calculus/statistics — confirm each school’s exact course table officially.',
      },
      {
        questionEn: 'Does applying to more schools in AADSAS or PharmCAS guarantee a seat?',
        answerEn:
          'No — each added designation carries per-school clearinghouse and supplemental fees, and admission remains holistic and competitive; verify school fit and official requirements before designating programmes.',
      },
    ],
  },

  'marquette-university-admission-guide': {
    descriptionEn:
      'Marquette University in Milwaukee, Wisconsin (marquette.edu): direct-to-college freshman entry across seven colleges, Opus Engineering co-op, Nursing/PT/PA, Dental (DDS) & Law (JD), fee-free application, and OIE F-1 visas.',
    sections: [
      {
        headingEn: 'Direct-Entry Seven-College Structure in Milwaukee & Fee-Free Freshman Filing',
        bodyEn:
          'Set near downtown Milwaukee, Wisconsin, Marquette University places incoming undergraduates directly into one of seven freshman-entry academic colleges in Year 1: Opus College of Engineering (featuring multi-term industrial co-op rotations), Klingler College of Arts and Sciences, College of Business Administration, Diederich College of Communication, College of Nursing, College of Health Sciences (hosting direct-freshman Physical Therapy and Physician Assistant tracks), and College of Education — complemented at the professional/postgraduate tier by the School of Dentistry, Marquette University Law School, and the Graduate School.\n\nFreshmen apply free of charge via either the Common App or Marquette’s institutional application under test-optional SAT/ACT review.',
      },
      {
        headingEn: 'Single Private Tuition Schedule, Père Marquette Merit Review & FAFSA',
        bodyEn:
          'Because Marquette is a private university, undergraduate tuition does not split into Wisconsin resident versus non-resident rates, and every first-year applicant is automatically evaluated at admission for four-year Père Marquette merit awards.\n\nU.S. citizens and permanent residents file the FAFSA (usa.gov/fafsa; no CSS Profile is required for standard domestic review) for federal Pell Grants, Wisconsin Tuition Grants (for eligible state residents), and institutional need-based grants.',
      },
      {
        headingEn: 'Separate Portals for Graduate School/Management vs Dental (AADSAS) & Law (LSAC)',
        bodyEn:
          'Post-baccalaureate admissions divide by credential: academic master’s and doctoral candidates apply via the Marquette Graduate School (or the Graduate School of Management for MBA and specialised business degrees), whereas Doctor of Dental Surgery (DDS) candidates apply centrally through ADEA AADSAS to the School of Dentistry and Juris Doctor (JD) candidates apply via LSAC to Marquette University Law School.',
      },
      {
        headingEn: 'Office of International Education (OIE) Dossier, English Proof & Form I-20',
        bodyEn:
          'International freshmen apply through Marquette’s Office of International Education (OIE, marquette.edu/oie/prospective-students/application-process.php) on the Common App or Marquette portal with official secondary transcripts, accepted English-proficiency test scores, and international merit-aid materials.\n\nAdmitted students submit financial-sponsorship documentation to OIE for Form I-20 issuance ahead of F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify current deadlines and SEVIS requirements on marquette.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Marquette freshmen enter Engineering, Nursing, or Business directly in Year 1?',
        answerEn:
          'Yes — Marquette’s direct-to-college model admits freshmen straight into Opus Engineering, Nursing, Business Administration, Health Sciences, Communication, Education, or Arts & Sciences.',
      },
      {
        questionEn: 'Is there an application fee for undergraduate admission to Marquette University?',
        answerEn:
          'No — Marquette charges $0 to submit a first-year undergraduate application on both the Common App and Marquette’s online portal (marquette.edu/apply/apply.php).',
      },
    ],
  },

  'middlebury-college-admission-guide': {
    descriptionEn:
      'Middlebury College in Vermont (middlebury.edu): 4-1-4 Winter Term BA curriculum, September vs February (“Feb”) first-year cohorts, ED I/II & RD, 100% demonstrated-need aid, Language Schools/Bread Loaf, and F-1 visas.',
    sections: [
      {
        headingEn: 'Champlain Valley BA Curriculum, 4-1-4 Winter Term & September/“Feb” Cohorts',
        bodyEn:
          'Situated between Vermont’s Green Mountains and Lake Champlain, Middlebury College delivers an undergraduate Bachelor of Arts across 45+ departments and interdisciplinary programmes — spanning world languages, Axinn Center humanities, social sciences, environmental studies, computer science, mathematics, and natural sciences — organised on a 4-1-4 academic calendar featuring an intensive single-course January Winter Term.\n\nFirst-year applicants file via the Common App, Coalition Application, or QuestBridge under Early Decision I, Early Decision II, or Regular Decision for matriculation in either September or Middlebury’s mid-year February (“Feb”) entry class, with optional SAT/ACT submission.',
      },
      {
        headingEn: 'Comprehensive Private Fee, 100% Need-Met Domestic Policy & FAFSA/CSS',
        bodyEn:
          'Middlebury assesses one unified private comprehensive fee covering tuition, housing, dining, and campus activities regardless of state residency. Admission is need-blind for U.S. citizens, permanent residents, and undocumented domestic high-school students, with Middlebury meeting 100% of demonstrated financial need.\n\nDomestic financial-aid applicants submit both the FAFSA (usa.gov/fafsa) and the CSS Profile by their chosen round’s deadline.',
      },
      {
        headingEn: 'Vermont Undergraduate Campus vs Language Schools & Bread Loaf Graduate Degrees',
        bodyEn:
          'Although the residential Middlebury, Vermont undergraduate college awards exclusively the Bachelor of Arts, Middlebury’s wider graduate schools confer master’s degrees and the Doctor of Modern Languages (DML) through the Middlebury Language Schools, the Bread Loaf School of English, and specialised international policy/translation programmes — each operating independent graduate application portals.',
      },
      {
        headingEn: 'International Need-Aware 100%-Need Aid, English Tests & ISSS Form I-20',
        bodyEn:
          'International first-year candidates follow the same ED I, ED II, and RD schedule, providing secondary transcripts and — where English was not the primary medium of instruction — TOEFL iBT, IELTS Academic, Duolingo English Test, or Cambridge C1 Advanced results. Middlebury meets 100% of demonstrated financial need for admitted international students under a need-aware review (requiring CSS Profile submission at application).\n\nEnrolling students coordinate Form I-20 issuance with International Student and Scholar Services for F-1 visa appointments. Rules change frequently — this is general information, not immigration advice; verify policies on middlebury.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Middlebury College’s mid-year “Feb” freshman cohort work?',
        answerEn:
          'Students admitted to Middlebury’s “Feb” class spend the autumn semester pursuing independent work, internships, or travel before matriculating on the Vermont campus in February and completing eight semesters toward a February graduation four years later.',
      },
      {
        questionEn: 'Which English-proficiency tests satisfy Middlebury’s international freshman requirement?',
        answerEn:
          'Middlebury accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced when secondary education was not primarily in English.',
      },
    ],
  },

  'montana-state-university-admission-guide': {
    descriptionEn:
      'Montana State University (MSU, montana.edu) in Bozeman: rolling test-optional freshman admission, Asbjornson Engineering, Jake Jabs Business & Gallatin College 2-year tracks, WUE awards, Graduate School, and F-1 visas.',
    sections: [
      {
        headingEn: 'Bozeman Academic Colleges, Gallatin Two-Year Pathways & Rolling Freshman Review',
        bodyEn:
          'In Bozeman, Montana, Montana State University (MSU) houses degree programmes across the Norm Asbjornson College of Engineering, Jake Jabs College of Business and Entrepreneurship, College of Letters & Science, College of Agriculture, College of Arts & Architecture, College of Education, Health & Human Development, Mark and Robyn Jones College of Nursing, and Gallatin College MSU (offering two-year associate degrees and workforce certificates).\n\nFreshmen apply through MSU’s rolling online portal on a test-optional basis — ACT/SAT scores are not required for admission or general merit consideration — self-reporting high-school coursework against Montana University System college-preparatory benchmarks.',
      },
      {
        headingEn: 'Montana Resident vs Non-Resident Schedules, WUE Awards & FAFSA',
        bodyEn:
          'MSU’s Student Accounts fee tables separate Montana resident and out-of-state undergraduate tuition, while out-of-state freshmen who apply early compete for Western Undergraduate Exchange (WUE) tuition awards and non-resident Achievement scholarships.\n\nU.S. citizens and permanent residents submit the FAFSA (usa.gov/fafsa) for federal aid, Montana state/university grants, and campus scholarships.',
      },
      {
        headingEn: 'MSU Graduate School: Master’s, Research PhDs & Doctor of Nursing Practice',
        bodyEn:
          'Applicants for master’s degrees, research doctorates (PhD and EdD), and the Doctor of Nursing Practice (DNP) apply through The Graduate School at Montana State University (montana.edu/gradschool/), meeting department-specific deadlines, faculty research-lab alignment, and official transcript rules.',
      },
      {
        headingEn: 'Office of International Programs, Accepted English Scores & Form I-20',
        bodyEn:
          'International undergraduate and graduate candidates submit certified transcripts, passport copies, financial-support declarations, and English-proficiency results from TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic via MSU’s Office of International Programs or The Graduate School.\n\nAdmitted students receive Form I-20 from International Programs for F-1 student visa processing. Rules change frequently — this is general information, not immigration advice; verify current tuition tables and SEVIS rules on montana.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are ACT or SAT scores mandatory for freshman admission at Montana State University?',
        answerEn:
          'No — MSU Bozeman reviews rolling first-year applications and general merit scholarships on a test-optional basis (montana.edu/admissions/).',
      },
      {
        questionEn: 'How does Gallatin College fit within Montana State University in Bozeman?',
        answerEn:
          'Gallatin College MSU operates on the Bozeman campus to deliver two-year associate degrees and workforce certificates alongside MSU’s four-year bachelor’s and Graduate School doctoral faculties.',
      },
    ],
  },

  'uc-merced-admission-guide': {
    descriptionEn:
      'University of California, Merced (ucmerced.edu): 2005 San Joaquin Valley UC campus, Engineering, Natural Sciences & SSHA schools, UC Application & CCC transfer, Graduate Division PhDs, and F-1 visas.',
    sections: [
      {
        headingEn: 'Three Academic Schools in Merced & the Systemwide UC Application',
        bodyEn:
          'Inaugurated for undergraduate teaching in 2005 in Merced, California, the University of California, Merced structures degree programmes across three academic schools: the School of Engineering (housing Computer Science and Engineering alongside core engineering majors), the School of Natural Sciences, and the School of Social Sciences, Humanities and Arts (SSHA).\n\nFirst-year and undergraduate transfer applicants file through the centralized University of California application, selecting UC Merced and their intended major while completing Personal Insight Questions within UC Merced’s published filing calendar (ucmerced.edu/dates-and-deadlines).',
      },
      {
        headingEn: 'UC Subject Pattern, California Community College Transfers & FAFSA / Dream Act',
        bodyEn:
          'Domestic first-year candidates satisfy the UC college-preparatory subject sequence, whereas California Community College and inter-campus transfer applicants complete lower-division major-preparation coursework published on admissions.ucmerced.edu/transfer/requirements.\n\nCost-of-attendance tables separate California residents from non-residents paying supplemental tuition; eligible domestic students file the FAFSA (usa.gov/fafsa) or California Dream Act Application for Pell Grants, Cal Grants, and UC Merced institutional aid.',
      },
      {
        headingEn: 'Direct Master’s & Doctoral Filing via UC Merced Graduate Division',
        bodyEn:
          'Postgraduate candidates do not use the undergraduate UC portal; instead, master’s and PhD applicants submit directly through the UC Merced Graduate Division online portal (graduatedivision.ucmerced.edu), matching faculty advisors and interdisciplinary graduate-group deadlines, statements, and transcript rules.',
      },
      {
        headingEn: 'Reporting International Grades Unconverted, English Options & Form I-20',
        bodyEn:
          'Applicants schooled outside the United States report secondary and university marks in the UC application exactly on their home country’s grading scale without self-converting to a 4.0 GPA. Where English-proficiency proof is required, freshmen submit TOEFL iBT, IELTS Academic, or the Duolingo English Test (admissions.ucmerced.edu/international/english-language-proficiency), while postgraduate candidates follow Graduate Division English and certified-translation rules.\n\nAdmitted international students pay non-resident supplemental tuition and document funding to obtain Form I-20 for F-1 visa interviews. Rules change frequently — this is general information, not immigration advice; verify rules on admissions.ucmerced.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which English tests satisfy UC Merced’s first-year proficiency requirement?',
        answerEn:
          'When prior English-medium schooling does not waive testing, UC Merced accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test for freshman admission.',
      },
      {
        questionEn: 'Which portal handles UC Merced master’s and PhD applications?',
        answerEn:
          'All master’s and doctoral applications go through the UC Merced Graduate Division portal (graduatedivision.ucmerced.edu) under each graduate group’s specific checklist and deadline.',
      },
    ],
  },

  // ===========================================================================
  // CANADA (6 guides)
  // ===========================================================================
  'alberta-vs-calgary-university-strengths': {
    descriptionEn:
      'Comparing the University of Alberta in Edmonton (ualberta.ca) and the University of Calgary (ucalgary.ca): ApplyAlberta shared portal, degree-level faculty specializations, co-op work permits, and city context.',
    sections: [
      {
        headingEn: 'Comparing Alberta’s Two Comprehensive Public Research Universities',
        bodyEn:
          'Alberta’s public research-university landscape is anchored by the University of Alberta (U of A, ualberta.ca) in Edmonton and the University of Calgary (U of C, ucalgary.ca) in Calgary. Both confer undergraduate, master’s, doctoral, and regulated professional degrees, admit international cohorts worldwide, and participate in Alberta’s shared provincial application clearinghouse, ApplyAlberta (applyalberta.ca).\n\nRather than treating overall rankings as decisive, prospective students get a clearer answer by comparing exact curriculum tracks, co-op sequences, and Edmonton versus Calgary living conditions on official faculty pages.',
        bullets: [
          'University of Alberta (Edmonton) and University of Calgary (Calgary)',
          'Comprehensive public research universities spanning sciences, engineering, business, arts, and health',
          'Shared provincial undergraduate profile via ApplyAlberta (applyalberta.ca)',
          'Course-level specialization, co-op timing, and city fit outweigh headline rankings',
        ],
      },
      {
        headingEn: 'Host-City Contrast: Provincial Capital Edmonton vs Corporate Hub Calgary',
        bodyEn:
          'U of A’s North Campus sits beside Edmonton’s North Saskatchewan River valley and LRT line in Alberta’s provincial capital, whereas U of C’s main campus sits in northwest Calgary — Alberta’s largest metropolitan area closer to the Canadian Rockies.\n\nEvaluate transit links, on-campus residence policies, winter commuting, local industry ecosystems, and student rent across both cities before committing.',
        bullets: [
          'Edmonton: provincial capital hosting U of A’s river-valley North Campus',
          'Calgary: province’s largest metro hosting U of C’s northwest campus',
          'Established municipal LRT/bus transit and international student services in both cities',
          'Compare current campus-residence rates, off-campus rents, and local internship sectors',
        ],
      },
      {
        headingEn: 'Evaluating Degree Architecture & First-Year Entry Mechanics',
        bodyEn:
          'Because both institutions operate Faculties of Engineering, Science, Arts, Business (Alberta School of Business vs Haskayne School of Business), Kinesiology, Nursing, Medicine, and Law, broad subject labels look similar on paper while first-year mechanics differ.\n\nInspect whether your target major admits directly from high school or after a qualifying foundational year (common in engineering/business tracks), which concentrations or honours streams exist, and how each faculty maps your secondary board’s mathematics/science prerequisites.',
        bullets: [
          'Audit exact degree concentrations and honours tracks inside ualberta.ca and ucalgary.ca calendars',
          'Check direct high-school entry vs qualifying first-year discipline placement (especially in Engineering)',
          'Compare undergraduate research labs and capstone structures in your specific department',
          'Verify country-specific secondary-board grade and English-test rules per programme',
        ],
      },
      {
        headingEn: 'Co-operative Education, Internships & IRCC Co-op Work Permits',
        bodyEn:
          'Both U of A and U of C run structured paid co-op terms and multi-month internships across engineering, computing/science, business, and arts tracks, though sequence structure (alternating four-month terms vs twelve-to-sixteen-month internships) varies by faculty.\n\nInternational students enrolled in programmes where work placement is an integral academic requirement must also check Immigration, Refugees and Citizenship Canada (IRCC) co-op/intern work-permit rules on canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html. Rules change frequently — this is general information, not immigration advice; verify current IRCC work rules officially.',
        bullets: [
          'Structured paid co-op and internship streams operate across faculties at both universities',
          'Work-term length and sequencing differ between U of A and U of C departments',
          'Confirm whether co-op is automatic or competitive after Year 1/Year 2 GPA screening',
          'Verify IRCC co-op work-permit and on-/off-campus work rules on canada.ca',
        ],
      },
      {
        headingEn: 'Submitting Through ApplyAlberta With Separate Institutional Fees',
        bodyEn:
          'Undergraduate applicants create one profile on applyalberta.ca to populate personal and schooling history and authorise transcript routing, then transmit separate applications (and separate institutional application fees) to U of A and/or U of C.\n\nBuild your decision matrix from official programme calendars: exact specialization match, direct vs qualifying entry, co-op structure, Edmonton vs Calgary living budget, and verified international tuition.',
        bullets: [
          'Create one ApplyAlberta profile (applyalberta.ca); pay institutional fees per university selected',
          'Cross-check subject prerequisites, English-proficiency minimums, and application deadlines',
          'Compare Edmonton and Calgary housing and transit alongside faculty fit',
          'Rely exclusively on official ualberta.ca and ucalgary.ca fee and requirement tables',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which is stronger overall — the University of Alberta or the University of Calgary?',
        answerEn:
          'Neither is universally better for every student; both are flagship Alberta public research universities, so the right pick depends on your exact major’s curriculum, direct vs qualifying entry, co-op format, and preference between Edmonton and Calgary.',
      },
      {
        questionEn: 'How do Edmonton and Calgary differ as student cities?',
        answerEn:
          'Edmonton is Alberta’s capital hosting U of A near the central river valley, while Calgary is Alberta’s largest metro hosting U of C in its northwest quadrant; compare transit, housing budgets, and local industry sectors directly.',
      },
      {
        questionEn: 'Do both U of A and U of C offer co-op or internship streams for international students?',
        answerEn:
          'Yes across many engineering, business, science, and arts degrees, subject to faculty admission/GPA rules and IRCC co-op work-permit requirements verified on canada.ca.',
      },
      {
        questionEn: 'What is the smartest way to compare an engineering or science major across the two?',
        answerEn:
          'Compare first-year qualifying mechanics, upper-year specializations, co-op vs internship duration, and international prerequisite/English tables directly on ualberta.ca and ucalgary.ca.',
      },
      {
        questionEn: 'Does one ApplyAlberta fee cover both U of A and U of C?',
        answerEn:
          'No — ApplyAlberta (applyalberta.ca) shares your core academic profile across Alberta institutions, while each university charges its own separate application fee upon submission.',
      },
    ],
  },

  'atlantic-canada-universities-guide': {
    descriptionEn:
      'Studying in Atlantic Canada across Nova Scotia, Newfoundland & Labrador, New Brunswick and PEI: Dalhousie (dal.ca), Memorial (mun.ca), UNB (unb.ca) & Saint Mary’s — direct institutional portals and IRCC PAL/study permits.',
    sections: [
      {
        headingEn: 'Four Maritime & Atlantic Provinces: Campus Scale & Direct Admissions',
        bodyEn:
          'Atlantic Canada encompasses four east-coast provinces — Nova Scotia, New Brunswick, Newfoundland and Labrador, and Prince Edward Island — whose public universities combine mid-sized coastal/urban campuses with established research niches in oceanography, marine engineering, health professions, forestry, computing, and commerce.\n\nUnlike Ontario’s centralized OUAC clearinghouse, Atlantic Canadian universities accept undergraduate and graduate applications directly on each institution’s own portal. Weigh smaller regional labour markets alongside campus community and living budgets on official university pages.',
        bullets: [
          'Nova Scotia: Dalhousie University, Saint Mary’s University, Acadia, and provincial peers',
          'Newfoundland and Labrador: Memorial University of Newfoundland (MUN)',
          'New Brunswick: University of New Brunswick (UNB) and provincial peers',
          'Prince Edward Island: University of Prince Edward Island (UPEI)',
        ],
      },
      {
        headingEn: 'Halifax Anchors in Nova Scotia: Dalhousie University & Saint Mary’s',
        bodyEn:
          'In Halifax, Nova Scotia’s coastal capital, Dalhousie University (dal.ca/admissions/how-to-apply/undergraduate-admissions/international-applicants.html) operates Atlantic Canada’s largest research-intensive faculty roster — spanning Ocean Sciences, Engineering, Computer Science, Health/Medicine, Law, Management, and Arts & Social Sciences, many with mandatory or optional co-op.\n\nNearby in south-end Halifax, Saint Mary’s University is known for its Sobey School of Business alongside science and arts programmes and an established international student body. Confirm current subject prerequisites, English minimums, and intake dates on each Halifax university’s official website.',
      },
      {
        headingEn: 'Memorial University (St. John’s, NL) & University of New Brunswick (Fredericton / Saint John)',
        bodyEn:
          'In St. John’s (plus Grenfell Campus in Corner Brook), Memorial University of Newfoundland (mun.ca/undergrad/) serves as Newfoundland and Labrador’s comprehensive public university across ocean/naval engineering, earth sciences, business, nursing, and humanities — verify current international tuition schedules directly on mun.ca each cycle as fee policies evolve.\n\nAcross two main campuses in Fredericton and Saint John, the University of New Brunswick (unb.ca/admissions/) is one of North America’s oldest public universities, offering accredited engineering, computer science, forestry, business, and nursing tracks.',
      },
      {
        headingEn: 'Direct-to-University Portals & IRCC Study Permit / PAL Sequencing',
        bodyEn:
          'Because Atlantic Canada has no shared OUAC-style undergraduate portal, applicants create an account directly on dal.ca, mun.ca, unb.ca, or their chosen campus website, upload secondary/post-secondary transcripts and IELTS/TOEFL/accepted English scores, and pay that institution’s application fee.\n\nOnce an Offer of Admission is accepted, international students apply to Immigration, Refugees and Citizenship Canada (IRCC, canada.ca/en/immigration-refugees-citizenship/services/study-canada.html) for a Canadian Study Permit — including a Provincial Attestation Letter (PAL) from Nova Scotia, New Brunswick, NL, or PEI where required. Rules change frequently — this is general information, not immigration advice; verify current IRCC and provincial PAL rules on canada.ca.',
        bullets: [
          'Submit directly on each Atlantic university’s own admissions portal (no centralized Maritime clearinghouse)',
          'Upload official transcripts, board results, English-proficiency scores, and the university application fee',
          'Confirm Fall (September) vs Winter (January) intake availability per major',
          'Factor in provincial PAL issuance and IRCC Study Permit processing via canada.ca',
        ],
      },
      {
        headingEn: 'Balancing Tuition, Coastal-City Rent & Co-op Availability',
        bodyEn:
          'Compare Atlantic universities on four concrete variables: accredited curriculum and co-op work terms in your major, published international tuition plus mandatory campus health cover, housing availability in Halifax, St. John’s, Fredericton, or Charlottetown, and local employer depth.\n\nNo institution or recruiter can guarantee admission, scholarships, co-op placements, or post-graduation immigration outcomes — verify every figure on official university and Government of Canada websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is there an Atlantic-wide equivalent to Ontario’s OUAC application portal?',
        answerEn:
          'No — universities in Nova Scotia, New Brunswick, Newfoundland and Labrador, and PEI generally process applications directly through their own official websites (such as dal.ca, mun.ca, and unb.ca).',
      },
      {
        questionEn: 'How should international students choose among Dalhousie, MUN, UNB, and Saint Mary’s?',
        answerEn:
          'Compare accredited majors (for instance ocean/health sciences, engineering, forestry, or commerce), co-op work terms, city size, and published international fee schedules on each university’s official site rather than looking for a single “best” label.',
      },
      {
        questionEn: 'Are Atlantic Canadian universities always cheaper than Ontario or BC universities?',
        answerEn:
          'While smaller Atlantic cities can have different rent profiles from Toronto or Vancouver and tuition varies widely across Atlantic institutions, fees change annually — compare exact current-year international tuition and residence tables on mun.ca, unb.ca, and dal.ca.',
      },
      {
        questionEn: 'Do Atlantic Canada university admits still need an IRCC Study Permit and PAL?',
        answerEn:
          'Yes — international students require an IRCC Study Permit regardless of province, and most undergraduate/non-exempt applicants require a Provincial Attestation Letter (PAL) from their destination Atlantic province; verify current rules on canada.ca.',
      },
    ],
  },

  'biotechnology-degrees-in-canada': {
    descriptionEn:
      'Studying Biotechnology & Applied Biochemistry in Canada: university BSc vs polytechnic/college applied pathways (collegesinstitutes.ca), wet-lab bioprocessing skills, IRCC co-op work-permit rules (canada.ca), and sector roles.',
    sections: [
      {
        headingEn: 'University B.Sc. Streams vs Polytechnic & College Applied Biotechnology',
        bodyEn:
          'Canadian post-secondary institutions deliver biotechnology across two complementary models: research universities offer four-year Bachelor of Science honours degrees in Biotechnology, Biochemistry, Molecular Biology, or Bioprocess Engineering, while public colleges and polytechnics represented by Colleges and Institutes Canada (collegesinstitutes.ca) offer hands-on advanced diplomas, applied bachelor’s degrees, and diploma-to-B.Sc. articulation agreements.\n\nInspect each institution’s official calendar to see how much of the curriculum sits in wet-lab molecular benchwork versus chemical engineering or bioinformatics.',
      },
      {
        headingEn: 'Alternating Paid Co-op Terms & IRCC Work-Placement Permit Rules',
        bodyEn:
          'Paid co-operative education (co-op) work terms and final-year industry placements inside biomanufacturing, agricultural-genomics, clinical-diagnostics, or quality-control laboratories are a major draw of Canadian biotechnology degrees.\n\nFor international study-permit holders, Immigration, Refugees and Citizenship Canada (IRCC, canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html) governs mandatory co-op/intern work permits when a placement is an integral academic requirement of a DLI programme. Rules change frequently — this is general information, not immigration advice; verify current co-op permit rules on canada.ca and check co-op seat selectivity on your university’s programme page.',
      },
      {
        headingEn: 'Wet-Lab Bench Techniques, Bioprocessing & GLP/GMP Documentation',
        bodyEn:
          'Canadian biotechnology curricula emphasize reproducible bench competence alongside regulatory documentation standards used in life-science laboratories:',
        bullets: [
          'PCR/qPCR nucleic-acid amplification, recombinant DNA cloning, protein purification, and mammalian/microbial cell culture',
          'Upstream microbial fermentation, downstream bioprocessing, and bioreactor monitoring',
          'HPLC/GC chromatography, spectrophotometry, mass-spectrometry basics, and biostatistics/bioinformatics',
          'Biosafety containment protocols and Good Laboratory / Good Manufacturing Practice (GLP/GMP) record-keeping',
          'Senior honours thesis research or credit-bearing co-op placements where offered',
        ],
      },
      {
        headingEn: 'Senior-Secondary Chemistry/Biology/Maths & English Proficiency Entry',
        bodyEn:
          'University B.Sc. Biotechnology tracks normally require Grade 12 / Class 12 Chemistry, Biology, Calculus/Mathematics, and English at competitive averages, while college diplomas and post-degree graduate certificates publish distinct science prerequisites.\n\nApplicants educated outside exempted English-medium systems submit IELTS Academic, TOEFL iBT, PTE Academic, or Duolingo English Test scores at the band specified on the institution’s official admissions page.',
      },
      {
        headingEn: 'Biopharma, Diagnostics, Agri-Biotech Roles & Job Bank Verification',
        bodyEn:
          'Graduates pursue laboratory technologist, QC/QA analyst, upstream/downstream bioprocess associate, clinical-research, and agricultural/environmental biotech roles, or continue into M.Sc./PhD research and regulatory-affairs programmes.\n\nNo degree or co-op stream guarantees employment or compensation; review neutral Canadian occupational data on the Government of Canada’s Job Bank (jobbank.gc.ca) alongside official university programme pages.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Biotechnology in Canada taught as a standalone degree or inside Life Sciences?',
        answerEn:
          'Both structures exist — several Canadian universities confer a dedicated B.Sc. in Biotechnology, others house it as a specialization within Biochemistry or Biology, and public colleges (collegesinstitutes.ca) offer applied diplomas and articulated degrees.',
      },
      {
        questionEn: 'Do international students need a co-op work permit for Canadian biotech placements?',
        answerEn:
          'When a work placement or co-op term is a required academic component at a DLI, IRCC sets specific co-op/intern work-permit rules (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html); verify current immigration requirements officially.',
      },
      {
        questionEn: 'Which laboratory skills are emphasized in Canadian biotechnology programmes?',
        answerEn:
          'Programmes typically train students in PCR/DNA & protein analysis, cell culture, microbial fermentation/bioprocessing, chromatography, data analysis, biosafety, and GLP/GMP documentation; confirm exact lab courses in the official calendar.',
      },
      {
        questionEn: 'How do college biotechnology diplomas compare with four-year university B.Sc. degrees?',
        answerEn:
          'Public colleges emphasize intensive bench-technician training and sometimes offer 2+2 transfer pathways into partner university B.Sc. degrees, whereas university B.Sc. honours tracks include deeper theoretical biochemistry and research theses.',
      },
      {
        questionEn: 'Does graduating from a Canadian biotechnology co-op programme guarantee a sector job?',
        answerEn:
          'No — hiring depends on laboratory competence, location, work authorization, and market conditions; check neutral occupational context on jobbank.gc.ca.',
      },
    ],
  },

  'how-to-apply-for-a-canada-study-permit': {
    descriptionEn:
      'Applying to IRCC for a Canadian Study Permit (canada.ca): DLI Letter of Acceptance, Provincial/Territorial Attestation Letter (PAL/TAL), updated proof-of-funds & GIC rules, post-SDS regular filing, and biometrics.',
    sections: [
      {
        headingEn: 'IRCC Jurisdiction & Non-Advice Orientation',
        bodyEn:
          'Every foreign national applying to study in a full-length Canadian academic or vocational programme submits their study-permit application to Immigration, Refugees and Citizenship Canada (IRCC, canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html).\n\nBecause IRCC forms, financial thresholds, provincial caps, and country-specific document checklists change periodically, treat this page strictly as a neutral procedural map — never legal or immigration advice — and verify every requirement directly on canada.ca before filing.',
      },
      {
        headingEn: 'Step 1 — Secure a Letter of Acceptance From an Approved DLI',
        bodyEn:
          'Before opening an IRCC study-permit file, you must hold an official Letter of Acceptance (LOA) issued by a Designated Learning Institution (DLI) authorised by a Canadian province or territory to host international students.\n\nVerify your institution’s active DLI number on IRCC’s official Designated Learning Institutions list on canada.ca, as DLI verification is part of IRCC’s intake checks.',
        bullets: [
          'Receive an official Letter of Acceptance (LOA) from your admitting Canadian school',
          'Verify the school’s active DLI number on IRCC’s official list on canada.ca',
          'Keep the exact LOA ready for upload and DLI verification in your IRCC portal',
        ],
      },
      {
        headingEn: 'Step 2 — Obtain a Provincial or Territorial Attestation Letter (PAL / TAL)',
        bodyEn:
          'Following IRCC’s January 2024 intake-cap reform, most study-permit applicants must attach a Provincial Attestation Letter (PAL) or Territorial Attestation Letter (TAL) — or, for study in Québec, a Certificat d’acceptation du Québec (CAQ) carrying the required attestation — confirming their place within that jurisdiction’s allocation (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/provincial-attestation-letter.html).\n\nBecause exemption rules and degree-level PAL requirements have changed across cycles, check IRCC’s official PAL/TAL page and your admitting DLI’s instructions to confirm whether you require one before submitting.',
      },
      {
        headingEn: 'Step 3 — Assemble Updated IRCC Proof of Financial Support',
        bodyEn:
          'Applicants must demonstrate sufficient liquid/verifiable funds to cover first-year tuition, travel, and IRCC’s living-expense threshold — which IRCC raised substantially starting in 2024 and adjusts periodically (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html).\n\nAccepted proof formats listed on canada.ca include a Guaranteed Investment Certificate (GIC) from a participating Canadian financial institution, Canadian bank accounts in your name, official education loans, recent multi-month bank statements, tuition/housing payment receipts, or official scholarship letters. Confirm the exact current CAD threshold for single applicants (and any accompanying family members) on canada.ca.',
      },
      {
        headingEn: 'Step 4 — File Online With IRCC (Regular Stream Following SDS Closure)',
        bodyEn:
          'Once your DLI LOA, PAL/TAL (or CAQ), passport, digital photo, statement of study purpose, and financial proofs are complete, submit online through the official IRCC portal and pay the government application and biometrics fees.\n\nImportant update: IRCC permanently closed the former Student Direct Stream (SDS) expedited channel on 8 November 2024 — all applicants worldwide now apply through IRCC’s standard study-permit process. Confirm your country’s visa-office instructions directly on canada.ca.',
      },
      {
        headingEn: 'Step 5 — Biometrics, Medical Exams & Port-of-Entry Permit Issuance',
        bodyEn:
          'After submission, IRCC issues a Biometric Instruction Letter (where required) and may require an upfront or requested immigration medical exam with an IRCC-designated panel physician plus police certificates. Processing times fluctuate by country and season.\n\nIf IRCC approves your application, it issues a Port of Entry Letter of Introduction (plus an eTA or temporary resident visa sticker as applicable), and a Canada Border Services Agency officer issues the physical study permit upon arrival. Approval rests solely with IRCC and is never guaranteed — verify every rule on canada.ca before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which core documents are needed before filing an IRCC study-permit application?',
        answerEn:
          'Most applicants need a Letter of Acceptance from an approved DLI, a Provincial or Territorial Attestation Letter (PAL/TAL, or Québec CAQ) unless exempt, a valid passport, and proof of financial support meeting IRCC’s current CAD threshold; verify your country’s checklist on canada.ca.',
      },
      {
        questionEn: 'Who needs a Provincial Attestation Letter (PAL) or Territorial Attestation Letter (TAL)?',
        answerEn:
          'Introduced in January 2024, PAL/TAL rules apply to most post-secondary study-permit applicants outside specific IRCC exemption categories; check canada.ca’s official PAL/TAL page and your DLI’s international office for current applicability.',
      },
      {
        questionEn: 'Can Indian or other applicants still use the Student Direct Stream (SDS)?',
        answerEn:
          'No — IRCC ended the Student Direct Stream on 8 November 2024, so all international students now submit through the regular IRCC study-permit process on canada.ca.',
      },
      {
        questionEn: 'Where do I verify the current proof-of-funds CAD requirement for a Canada study permit?',
        answerEn:
          'IRCC raised its living-cost threshold in 2024 and updates figures officially on canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html; check that page directly rather than older blogs. This is general information, not immigration advice.',
      },
    ],
  },

  'mcmaster-university-admission-guide': {
    descriptionEn:
      'McMaster University in Hamilton, Ontario (future.mcmaster.ca): OUAC undergraduate filing, mandatory supplementary applications (BHSc, Engineering/iBioMed, Nursing CASPer, Arts & Science, IBH), Duolingo/IELTS/TOEFL, and IRCC PAL/study permits.',
    sections: [
      {
        headingEn: 'Research-Intensive Profile in Hamilton, Ontario & Six Faculties',
        bodyEn:
          'Located in Hamilton, Ontario — along the western edge of Lake Ontario roughly an hour southwest of Toronto — McMaster University (future.mcmaster.ca) is a public research university recognized internationally for problem-based learning in medical/health education alongside Engineering, Science, Humanities, Social Sciences, and the DeGroote School of Business.\n\nWhere rankings from QS or Times Higher Education (THE) are referenced, treat them strictly as annual editions published by those bodies rather than fixed institutional attributes.',
      },
      {
        headingEn: 'Centralized Ontario Filing via OUAC & McMaster’s Mosaic/Applicant Portal',
        bodyEn:
          'Prospective McMaster undergraduates apply centrally through the Ontario Universities’ Application Centre (ouac.on.ca) rather than directly on a standalone campus form — international applicants outside Ontario high schools submit the non-Ontario-secondary OUAC pathway (historically designated OUAC 105, alongside the Ontario high-school OUAC 101 track).\n\nOnce OUAC transmits your file, McMaster emails credentials for its applicant portal checklist, where you upload secondary transcripts, English scores, and any mandatory supplementary assessments.',
        bullets: [
          'Audit programme-specific prerequisite subjects on future.mcmaster.ca/apply/ before applying',
          'Submit your undergraduate application through OUAC (ouac.on.ca) and retain your OUAC reference number',
          'Activate McMaster’s applicant portal to track your personalized document checklist',
          'Complete required supplementary applications by their earlier programme-specific deadlines',
          'Satisfy conditional final-grade and official-transcript terms after offer acceptance',
        ],
      },
      {
        headingEn: 'Mandatory Supplementary Applications Across Competitive McMaster Majors',
        bodyEn:
          'A signature step in McMaster admissions is the mandatory supplementary application (future.mcmaster.ca/supplementary-applications/) attached to several high-demand degrees — combining written/video reflections, timed online assessments, or situational-judgement tests (such as CASPer for Nursing) alongside secondary grades.\n\nProgrammes utilizing supplementary components have included Bachelor of Health Sciences (BHSc), Engineering and Integrated Biomedical Engineering & Health Sciences (iBioMed), Nursing, Arts & Science, Integrated Business & Humanities (IBH), and Midwifery. Supplementary deadlines frequently close weeks ahead of general document deadlines — check future.mcmaster.ca/supplementary-applications/ early.',
        bullets: [
          'Required only for designated competitive McMaster programmes — check your exact major',
          'Supplementary submission windows frequently close earlier than general OUAC deadlines',
          'Formats span short written prompts, video interviews, and situational tests (e.g. CASPer)',
          'Verify active prompts and exact cutoff dates on future.mcmaster.ca/supplementary-applications/',
        ],
      },
      {
        headingEn: 'Selectivity in Bachelor of Health Sciences (BHSc) & Backup Choices',
        bodyEn:
          'McMaster’s Bachelor of Health Sciences (Honours) draws thousands of high-achieving applicants for a small cohort, weighing the BHSc supplementary responses heavily alongside top-percentile secondary grades.\n\nBecause qualifying grades never guarantee an offer in capped-enrolment programmes and annual cut-offs shift with applicant pools, craft authentic supplementary answers and include parallel Life Sciences, Engineering, or Science options on your OUAC form.',
      },
      {
        headingEn: 'Accepted English Tests (IELTS, TOEFL & Duolingo) & Bridging Options',
        bodyEn:
          'Applicants educated outside McMaster’s English-medium exemption criteria demonstrate proficiency through IELTS Academic, TOEFL iBT, the Duolingo English Test, or other tests listed on future.mcmaster.ca/apply/requirements/english-proficiency/.\n\nAcademically qualified candidates falling slightly below direct English thresholds may check McMaster’s academic-English bridging/transition options (such as MELD where offered) on official admissions pages.',
        bullets: [
          'Accepted tests include IELTS Academic, TOEFL iBT, and the Duolingo English Test',
          'Verify major-specific overall and sub-band minimums on future.mcmaster.ca/apply/requirements/english-proficiency/',
          'Check current availability of McMaster academic-English transition pathways if needed',
        ],
      },
      {
        headingEn: 'Fall Intake Planning & IRCC Study Permit / PAL Compliance',
        bodyEn:
          'Undergraduate cohorts enter primarily in the Fall (September) term, with OUAC and supplementary timelines opening the preceding autumn. After accepting a McMaster offer, international students apply to IRCC for a Canadian Study Permit (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html), including an Ontario Provincial Attestation Letter (PAL) where required.\n\nRules change frequently — this is general information, not immigration advice; verify current PAL, financial-proof, and study-permit rules on canada.ca (or consult a licensed RCIC or Canadian immigration lawyer for personal advice).',
        bullets: [
          'Main undergraduate intake begins in September (Fall); align timelines to the earliest supplementary cutoff',
          'Apply for your Canadian Study Permit after accepting McMaster’s offer and receiving required PAL documentation',
          'Most undergraduate study-permit applicants require a Provincial Attestation Letter (PAL)',
          'Confirm all immigration rules directly on canada.ca',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international undergraduates apply on McMaster’s website or through OUAC?',
        answerEn:
          'Undergraduate applications go through Ontario’s centralized OUAC portal (ouac.on.ca — out-of-province/international 105 pathway vs Ontario high-school 101 pathway), followed by document and supplementary uploads in McMaster’s applicant portal.',
      },
      {
        questionEn: 'Which McMaster undergraduate degrees require a supplementary application?',
        answerEn:
          'Programmes that have required supplementary assessments include Health Sciences (BHSc), Nursing, Engineering & iBioMed, Arts & Science, Integrated Business & Humanities, and Midwifery; verify the current list and deadlines on future.mcmaster.ca/supplementary-applications/.',
      },
      {
        questionEn: 'Can international applicants submit the Duolingo English Test to McMaster?',
        answerEn:
          'Yes — McMaster accepts the Duolingo English Test alongside IELTS Academic and TOEFL iBT; confirm current minimum scores for your faculty on future.mcmaster.ca/apply/requirements/english-proficiency/.',
      },
      {
        questionEn: 'Why is McMaster’s Bachelor of Health Sciences (BHSc) so selective?',
        answerEn:
          'BHSc evaluates supplementary written responses together with high secondary averages for a small intake, so meeting grade minimums never guarantees admission; confirm current criteria on future.mcmaster.ca.',
      },
      {
        questionEn: 'What visa documents do international McMaster admits need?',
        answerEn:
          'International students need an IRCC Canadian Study Permit (and an Ontario Provincial Attestation Letter where applicable); this is general information, not immigration advice — verify requirements on canada.ca.',
      },
    ],
  },

  'study-dentistry-in-canada': {
    descriptionEn:
      'Studying DDS / DMD Dentistry in Canada as an international student: CDAC-accredited faculties (U of T, UBC & peers), CDA Canadian DAT (cda-adc.ca), tiny international seat quotas, and NDEB (ndeb-bned.ca) national licensing.',
    sections: [
      {
        headingEn: 'Four-Year CDAC-Accredited DDS & DMD Entry-to-Practice Degrees',
        bodyEn:
          'Entry-level dental education in Canada leads to either a Doctor of Dental Surgery (DDS, e.g. dentistry.utoronto.ca) or a Doctor of Dental Medicine (DMD, e.g. dentistry.ubc.ca) — two completely equivalent professional titles accredited nationally by the Commission on Dental Accreditation of Canada (CDAC).\n\nFour-year curricula follow prior university undergraduate science study, progressing from biomedical sciences and phantom-head pre-clinical simulation into supervised patient care. Confirm CDAC accreditation and prerequisites on each faculty’s official website.',
        bullets: [
          'DDS and DMD are legally and clinically equivalent entry-to-practice Canadian dental degrees',
          'Four-year post-undergraduate curriculum blending biomedical science, simulation, and clinical care',
          'National programme accreditation overseen by the Commission on Dental Accreditation of Canada (CDAC)',
        ],
      },
      {
        headingEn: 'Canadian Dental Aptitude Test (CDA DAT) & University Science Prerequisites',
        bodyEn:
          'Most Canadian dental faculties require scores from the Canadian Dental Aptitude Test (DAT) administered by the Canadian Dental Association (cda-adc.ca/for-prospective-dentists/dat), assessing Survey of the Natural Sciences (Biology and General Chemistry), Perceptual Ability, and Reading Comprehension — note that the historical Manual Dexterity (soap-carving) component has been suspended, so verify active sections and US-DAT reciprocity per school on cda-adc.ca.\n\nApplicants must also complete two to four years of university undergraduate study including faculty-specified labs/courses in biochemistry, physiology, chemistry, biology, and humanities, plus CASPer and MMI interviews at participating schools.',
        bullets: [
          'Sit the CDA-administered Canadian DAT (cda-adc.ca/for-prospective-dentists/dat)',
          'Active DAT papers cover Natural Sciences, Perceptual Ability, and Reading Comprehension (Manual Dexterity suspended — verify on cda-adc.ca)',
          'Complete prior university coursework and specific biochemistry/biology/chemistry prerequisites per faculty',
        ],
      },
      {
        headingEn: 'Severe Scarcity of International Seats in Canadian Dental Faculties',
        bodyEn:
          'International students face a critical structural constraint in Canada: several public dental faculties restrict DDS/DMD eligibility strictly to Canadian citizens and permanent residents (often reserving the majority of seats for in-province residents), while the handful of faculties that accept international applications offer only a tiny number of unsubsidised seats.\n\nBefore spending years on prerequisites and the Canadian DAT, audit every dental faculty’s current citizenship eligibility rule on official admissions pages (such as dentistry.utoronto.ca and dentistry.ubc.ca). Reject any intermediary claiming guaranteed dental admission.',
        bullets: [
          'International DDS/DMD seats in Canada are scarce, unsubsidised, and intensely competitive',
          'Several Canadian dental faculties admit only Canadian citizens or permanent residents',
          'Verify citizenship eligibility faculty-by-faculty before sitting the DAT or paying fees',
        ],
      },
      {
        headingEn: 'Separating the University Degree From NDEB Certification & Provincial Licensure',
        bodyEn:
          'Conferral of a CDAC-accredited DDS or DMD does not by itself authorize dental practice. Graduates must pass the national certification examinations administered by the National Dental Examining Board of Canada (NDEB, ndeb-bned.ca/how-to-become-a-dentist-in-canada/).\n\nOnce NDEB issues national certification, candidates apply to the statutory dental regulatory college in the specific province or territory where they intend to practise (satisfying jurisprudence, ethics, language, and work-authorization requirements).',
        bullets: [
          'A DDS/DMD degree is the educational prerequisite, not a clinical licence to practise',
          'Graduates of CDAC-accredited programmes sit NDEB certification exams (ndeb-bned.ca)',
          'Provincial or territorial dental regulatory authorities issue the actual licence to practise',
        ],
      },
      {
        headingEn: 'Distinct Route for Dentists Already Qualified Outside Canada',
        bodyEn:
          'Applicants who already hold a BDS, DDS, or equivalent dental degree from outside accredited jurisdictions do not apply to Year 1 of a four-year DDS/DMD; instead, internationally trained dentists pursue either the multi-exam NDEB Equivalency Process (ndeb-bned.ca) or a two-to-three-year university International Dentist Advanced Placement / Qualifying Program.\n\nVerify current NDEB Equivalency and university qualifying-programme rules directly on ndeb-bned.ca and faculty websites.',
        bullets: [
          'Holders of non-accredited foreign dental degrees follow NDEB Equivalency or university Advanced Placement/Qualifying tracks',
          'Assessment exams, bench tests, and residency/citizenship rules differ from Year-1 DDS/DMD entry',
          'Check ndeb-bned.ca/how-to-become-a-dentist-in-canada/ for official foreign-trained pathways',
        ],
      },
      {
        headingEn: 'Realistic Financial & Backup Planning With Official Regulators',
        bodyEn:
          'Where international DDS/DMD seats exist, unsubsidised clinical tuition and instrument fees are substantial and revised annually — verify exact CAD figures on official faculty pages. Build parallel academic backup plans, map NDEB and provincial licensing timelines early, and remember that post-graduation work/immigration permissions remain separate federal IRCC decisions.\n\nRules change frequently — this is educational guidance only, not clinical, immigration, or career advice; verify every rule with CDA, NDEB, and dental faculties.',
        bullets: [
          'Confirm unsubsidised international DDS/DMD tuition and clinic/instrument fees directly with each faculty',
          'Shortlist only Canadian dental schools whose current brochure explicitly admits international students',
          'Factor NDEB exams, provincial registration, and IRCC work authorization into long-term planning',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there any difference between a DDS and a DMD degree in Canada?',
        answerEn:
          'No — Doctor of Dental Surgery (DDS) and Doctor of Dental Medicine (DMD) are identical in standing when accredited by the Commission on Dental Accreditation of Canada (CDAC); each university simply confers one title.',
      },
      {
        questionEn: 'What does the Canadian Dental Aptitude Test (DAT) cover today?',
        answerEn:
          'Administered by the Canadian Dental Association (cda-adc.ca/for-prospective-dentists/dat), the Canadian DAT tests Natural Sciences, Perceptual Ability, and Reading Comprehension; its historical Manual Dexterity soap-carving test has been suspended — verify current rules on cda-adc.ca.',
      },
      {
        questionEn: 'Do all Canadian dental schools admit international (study-permit) students?',
        answerEn:
          'No — many Canadian dental schools restrict entry to Canadian citizens and permanent residents, and schools open to international students offer very few seats; verify citizenship policies on each faculty’s official site before applying.',
      },
      {
        questionEn: 'Who licenses dentists to practise in Canada after a DDS or DMD?',
        answerEn:
          'Graduates of accredited programmes must pass the National Dental Examining Board of Canada (NDEB, ndeb-bned.ca) certification process and then register with their provincial or territorial dental regulator.',
      },
      {
        questionEn: 'Which pathway applies if I already hold a BDS degree from India or another country?',
        answerEn:
          'Internationally trained dentists generally follow the NDEB Equivalency Process (ndeb-bned.ca) or a university qualifying/advanced-standing dental programme (noting citizenship/PR rules on many qualifying tracks) rather than Year-1 DDS/DMD entry.',
      },
      {
        questionEn: 'Where do I check international dental tuition in Canada?',
        answerEn:
          'Because unsubsidised international dental tuition and clinic instrument fees vary sharply by university and academic year, read current fee schedules directly on eligible faculties’ official websites (such as dentistry.utoronto.ca or dentistry.ubc.ca).',
      },
    ],
  },

  // ===========================================================================
  // AUSTRALIA & NEW ZEALAND (8 guides)
  // ===========================================================================
  'occupational-therapy-degrees-in-australia-and-new-zealand': {
    descriptionEn:
      'Studying Accredited Occupational Therapy (OT) in Australia & New Zealand: four-year Bachelor & graduate-entry Master tracks, WFOT recognition, AHPRA Occupational Therapy Board of Australia, and OTBNZ registration.',
    sections: [
      {
        headingEn: 'Protected Allied-Health Title & Separate OT Regulation in AU and NZ',
        bodyEn:
          'Occupational therapy enables individuals recovering from injury, neurological or developmental conditions, mental-health challenges, or ageing to participate independently in daily living, schooling, and work environments. Across both Australia and New Zealand, “Occupational Therapist” is a legally protected health-practitioner title separate from physiotherapy or nursing.\n\nPractising lawfully requires statutory registration with the Occupational Therapy Board of Australia (via AHPRA) or the Occupational Therapy Board of New Zealand (OTBNZ). This guide covers accredited study and registration steps only — never clinical or medical advice.',
      },
      {
        headingEn: 'Accredited Four-Year Bachelor’s vs Graduate-Entry Master of OT',
        bodyEn:
          'Universities in Australia and New Zealand offer two accredited entry-to-practice pathways: a four-year undergraduate Bachelor of Occupational Therapy (Honours) for secondary-school leavers, and an accelerated graduate-entry Master of Occupational Therapy (Practice) for applicants holding an eligible prior bachelor’s degree.\n\nCurricula integrate functional neuroanatomy, musculoskeletal biomechanics, psychosocial health, assistive-technology prescription, home/workplace environmental modification, and extensive mandatory supervised clinical fieldwork placements.',
        bullets: [
          'Two accredited entry routes: four-year undergraduate Bachelor’s or two-year-style graduate-entry Master’s',
          'Core pillars: anatomy/neuroscience, psychosocial occupational science, assistive tech, and environmental modification',
          'Mandatory supervised clinical fieldwork hours (aligned with WFOT standards) embedded across hospital and community sites',
        ],
      },
      {
        headingEn: 'Clinical Practice Settings & Skilled-Occupation Context',
        bodyEn:
          'Registered occupational therapists practise across acute inpatient rehabilitation, paediatric developmental clinics, community mental health, aged-care and disability support schemes, hand therapy, and ergonomic workplace-return programmes.\n\nAlthough Occupational Therapist appears on Australian and New Zealand skilled-occupation schedules, graduation never guarantees employment or residency — compare universities on clinical-placement breadth and official graduate support.',
      },
      {
        headingEn: 'Australian Statutory Registration: OT Board of Australia & AHPRA',
        bodyEn:
          'In Australia, registration is governed under the Health Practitioner Regulation National Law by the Occupational Therapy Board of Australia (occupationaltherapyboard.gov.au/Registration.aspx) administered through AHPRA. Enrolling in a Board-approved Australian programme listed on occupationaltherapyboard.gov.au/Accreditation.aspx (accredited via OTC and typically recognised by the World Federation of Occupational Therapists, WFOT) preserves domestic graduate registration eligibility.\n\nUpon graduation, applicants lodge a separate AHPRA registration application satisfying Board English-language, criminal-history, recency, and professional-indemnity standards.',
        bullets: [
          'Statutory regulator: Occupational Therapy Board of Australia via AHPRA (occupationaltherapyboard.gov.au)',
          'Verify your exact campus and degree code on the Board’s Approved Programs of Study register (typically WFOT-recognised)',
          'AHPRA practitioner registration is a separate post-graduation application with its own English-language standard',
        ],
      },
      {
        headingEn: 'New Zealand Statutory Registration: OTBNZ & Annual Practising Certificate',
        bodyEn:
          'Under New Zealand’s Health Practitioners Competence Assurance Act, occupational therapists must register with the Occupational Therapy Board of New Zealand (OTBNZ, otboard.org.nz/site/rp/registration) and hold an active Annual Practising Certificate (APC).\n\nCompleting an OTBNZ-prescribed New Zealand OT qualification (also WFOT-approved) qualifies graduates to apply for OTBNZ registration; internationally qualified practitioners undergo separate OTBNZ credential and English-proficiency scrutiny.',
      },
      {
        headingEn: 'Pre-Enrolment Accreditation Check & Migration/Visa Separation',
        bodyEn:
          'Before accepting any offer, verify Board approval on occupationaltherapyboard.gov.au/Accreditation.aspx (Australia) or prescribed-qualification status on otboard.org.nz (New Zealand), alongside higher clinical IELTS/PTE admission floors and vaccination/police clearances required for hospital fieldwork.\n\nSkilled-migration occupation lists and post-study visas are set independently by the Australian Department of Home Affairs and Immigration New Zealand and change frequently. This is general information, not immigration advice — verify visa rules on official government websites (or consult a MARA/IAA licensed adviser).',
      },
    ],
    faqs: [
      {
        questionEn: 'Which degrees qualify me to apply for Occupational Therapist registration in Australia or NZ?',
        answerEn:
          'Either an approved four-year Bachelor of Occupational Therapy or an approved graduate-entry Master of Occupational Therapy listed by the Occupational Therapy Board of Australia (occupationaltherapyboard.gov.au/Accreditation.aspx) or OTBNZ (otboard.org.nz).',
      },
      {
        questionEn: 'Why do Australian and New Zealand OT degrees highlight WFOT accreditation?',
        answerEn:
          'World Federation of Occupational Therapists (WFOT) approval confirms international fieldwork and curriculum standards (including minimum supervised clinical hours), though lawful practice in Australia or NZ still requires separate AHPRA OT Board or OTBNZ registration.',
      },
      {
        questionEn: 'Am I automatically registered once my university confers my OT degree?',
        answerEn:
          'No — after degree conferral you must apply separately to the Occupational Therapy Board of Australia (via AHPRA) or to OTBNZ (plus an Annual Practising Certificate in NZ) and satisfy their English and fitness-to-practise standards.',
      },
      {
        questionEn: 'Are English-test requirements higher for OT than for general degrees?',
        answerEn:
          'Frequently yes — accredited clinical OT degrees and AHPRA/OTBNZ registration boards enforce strict academic English standards (such as IELTS Academic or PTE/OET equivalents); check both the university course page and the registration board’s current standard.',
      },
      {
        questionEn: 'Does studying OT in Australia or New Zealand guarantee post-study work or permanent residency?',
        answerEn:
          'No — while Occupational Therapist appears on skilled-occupation lists, visa and migration criteria are controlled by the Australian and New Zealand governments and change over time; verify current rules on official Home Affairs and Immigration New Zealand portals.',
      },
    ],
  },

  'complete-guide-to-studying-in-australia-and-new-zealand': {
    descriptionEn:
      'End-to-end roadmap for international students choosing Australia (studyaustralia.gov.au, Subclass 500 & CoE) or New Zealand (studywithnewzealand.govt.nz, Offer of Place & INZ Student Visa): entry, funding, and work rules.',
    sections: [
      {
        headingEn: 'Mapping the Six-Step Trans-Tasman Study Sequence',
        bodyEn:
          'Prospective international students weighing Australia (studyaustralia.gov.au) and New Zealand (studywithnewzealand.govt.nz) move through six linked milestones: shortlisting an accredited programme, satisfying academic and English prerequisites, securing an institutional offer and enrolment confirmation, lodging the national student visa, assembling verified tuition/living funding, and complying with in-study/post-study work conditions.\n\nBecause CRICOS/NZQA fee schedules, visa financial thresholds, and English cut-offs update regularly, verify every live number directly on university and government portals.',
      },
      {
        headingEn: 'Milestones 1 & 2 — Programme Selection, Academic Equivalence & English Tests',
        bodyEn:
          'Anchor your search on qualification level — Vocational/ITP diplomas, three-to-four-year Bachelor’s degrees, Graduate Certificates/Diplomas, Coursework Master’s, or Research Master’s/PhDs — across official government directories (studyaustralia.gov.au and studywithnewzealand.govt.nz).\n\nEach university maps overseas Year-12 boards or bachelor’s GPAs to its course-specific entry threshold alongside subject prerequisites and accepted English tests (IELTS Academic, TOEFL iBT, PTE Academic, or Cambridge equivalents).',
        bullets: [
          'Filter accredited CRICOS (Australia) or NZQA-approved (New Zealand) courses by qualification level first',
          'Check overseas board/degree grade conversions and subject prerequisites on each course page',
          'Verify accepted English tests and sub-band minimums directly with the admitting institution',
        ],
      },
      {
        headingEn: 'Milestone 3 — Direct Portal Application, Australian CoE vs NZ Offer of Place',
        bodyEn:
          'International applicants normally apply directly via each Australian or New Zealand university’s online portal (uploading certified transcripts, English scores, passport, and graduate CVs/portfolios where required) around the two primary annual intakes — Semester 1 (February/March) and Semester 2 (July), plus trimester options at select campuses.\n\nSatisfying offer conditions and paying the initial tuition deposit yields an electronic Confirmation of Enrolment (CoE) in Australia or a formal Offer of Place + fee receipt in New Zealand — the mandatory enrolment documents for your visa file.',
      },
      {
        headingEn: 'Milestone 4 — Australian Subclass 500 vs Immigration New Zealand Student Visa',
        bodyEn:
          'Campus study requires national immigration authorization: Australia’s Student visa (subclass 500) via the Department of Home Affairs (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500, incorporating the Genuine Student assessment and mandatory Overseas Student Health Cover, OSHC) or New Zealand’s Fee Paying Student Visa via Immigration New Zealand (immigration.govt.nz/study/study-visas/visas-for-studying-in-new-zealand/, requiring approved medical/travel insurance, financial proof, and health/character clearances).\n\nRules change frequently — this is general information, not immigration advice; verify current visa checklists and processing times on official government portals (or consult a registered MARA/IAA adviser).',
      },
      {
        headingEn: 'Milestones 5 & 6 — Verified Funding Mix & Regulated Student Work Conditions',
        bodyEn:
          'Students combine family funds, regulated education loans, and competitive government or university merit scholarships — never pay any recruiter promising a “guaranteed” scholarship.\n\nEligible degree-level student visas in both countries carry regulated part-time work caps during teaching weeks and separate post-study work visa pathways after qualifying degrees, with exact hour caps and eligible qualification lists governed strictly by Home Affairs and Immigration New Zealand.',
        bullets: [
          'Build your financial plan from official tuition schedules, government living-cost benchmarks, and verified loans/savings',
          'Apply directly for university and government scholarships; reject paid scholarship “guarantees”',
          'Confirm current fortnightly/weekly work caps and post-study visa eligibility on official immigration sites',
        ],
      },
      {
        headingEn: 'Branching Into Country-Specific GlobalStudyBoard Guides',
        bodyEn:
          'Use this trans-Tasman map to orient your timeline, then consult our side-by-side Australia vs New Zealand cost comparison and dedicated university/visa guides while confirming every binding rule on studyaustralia.gov.au, studywithnewzealand.govt.nz, Home Affairs, and INZ.',
      },
    ],
    faqs: [
      {
        questionEn: 'How should I decide between Australia and New Zealand at the start of my search?',
        answerEn:
          'Compare exact accredited course structures, published AUD vs NZD tuition and city rents, and official Home Affairs vs INZ visa settings across your shortlisted universities rather than treating either country as universally better.',
      },
      {
        questionEn: 'Do international students apply through Australian TACs or directly to universities?',
        answerEn:
          'Most offshore international students apply directly on each Australian or New Zealand university’s portal (Australia’s state TACs such as UAC/VTAC/QTAC mainly handle onshore Australian Year-12 / IB school leavers); confirm instructions on the university website.',
      },
      {
        questionEn: 'Does completing a degree in Australia or New Zealand guarantee permanent residency?',
        answerEn:
          'No — post-study work visas and skilled-migration points/occupation rules are independent government decisions that change periodically; treat all visa content here as general information, not advice, and verify on official Home Affairs or INZ sites.',
      },
      {
        questionEn: 'Where do I confirm up-to-date living-cost proof and English requirements?',
        answerEn:
          'Check tuition and academic English scores on the official university course page, and check current visa financial-capacity and English rules on immi.homeaffairs.gov.au and immigration.govt.nz right before applying.',
      },
    ],
  },

  'cost-of-studying-australia-vs-new-zealand-compared': {
    descriptionEn:
      'Side-by-side AUD vs NZD budget framework for studying in Australia (studyaustralia.gov.au) vs New Zealand (studywithnewzealand.govt.nz): per-programme tuition, metro vs regional rent, OSHC vs NZ insurance, and upfront setup costs.',
    sections: [
      {
        headingEn: 'Building Two Parallel Official Budgets (AUD vs NZD)',
        bodyEn:
          'Comparing total study outlay between Australia (studyaustralia.gov.au/en/life-in-australia/living-and-education-costs) and New Zealand (studywithnewzealand.govt.nz/en) requires pricing four identical cost buckets in their native currencies (AUD and NZD): annual programme tuition, city accommodation and groceries, mandatory student health/travel insurance, and one-off visa/travel setup.\n\nBecause urban versus regional campuses and clinical/lab versus classroom degrees vary more widely than country averages, never rely on generic headline claims that one country is uniformly cheaper — pull live figures from your exact shortlisted universities and government immigration portals.',
      },
      {
        headingEn: 'Comparing Discipline-Matched Annual Tuition Schedules',
        bodyEn:
          'Across both Australia and New Zealand, universities price international tuition per credit point or annual study load by faculty band: humanities, commerce, and classroom social sciences sit in lower fee bands than laboratory sciences, computing/engineering, and high-cost clinical medicine, dentistry, or veterinary degrees.\n\nEnsure you compare both annual tuition and total degree duration (for instance three-year vs four-year honours or 1-year vs 2-year master’s) from each university’s current international fee schedule.',
        bullets: [
          'International tuition is set per university, faculty band, and credit load in both AUD and NZD',
          'Engineering, wet-lab sciences, and clinical degrees carry higher annual rates than classroom degrees',
          'Multiply annual published tuition by exact programme length for a true degree-cost comparison',
        ],
      },
      {
        headingEn: 'Metro vs Regional Rent & Statutory Visa Living-Cost Benchmarks',
        bodyEn:
          'Accommodation dominates monthly spending on both sides of the Tasman: central Sydney or Melbourne generally commands higher weekly rents than regional Australian cities, just as Auckland or Wellington differs from South Island or regional New Zealand centres.\n\nSeparately from real market rent, both the Australian Department of Home Affairs and Immigration New Zealand enforce statutory annual living-cost proof thresholds for student-visa applicants — verify current AUD and NZD visa proof-of-funds amounts directly on official immigration portals.',
      },
      {
        headingEn: 'Mandatory Health Cover (Australian OSHC vs NZ Insurance) & Upfront Outlays',
        bodyEn:
          'Statutory insurance rules differ in form: Australia requires almost all Subclass 500 student-visa applicants to purchase approved Overseas Student Health Cover (OSHC) covering the entire visa length upfront, whereas New Zealand requires international students to hold compliant medical and travel insurance under its Education (Pastoral Care of Tertiary and International Learners) Code of Practice.\n\nAdd one-time launch expenses — student-visa application charges, biometrics/medicals, flights, rental bond deposits, and textbooks — verified on official portals.',
        bullets: [
          'Australia: upfront Visa-length Overseas Student Health Cover (OSHC) required for Subclass 500 visas',
          'New Zealand: compliant medical and travel insurance required under NZ’s Pastoral Care Code and INZ rules',
          'Upfront cashflow: visa fees, medical exams, airfare, tenancy bond, and semester-one tuition deposit',
        ],
      },
      {
        headingEn: 'Side-by-Side Worksheet & Part-Time Earnings Caution',
        bodyEn:
          'Populate a two-column worksheet with verified current-intake figures for your target Australian course (AUD) and New Zealand course (NZD), deducting only confirmed university/government scholarships. While both Australian Subclass 500 and eligible New Zealand student visas permit capped part-time work under official rules, never depend on uncertain part-time wages to cover tuition or mandatory visa funds.\n\nRules change frequently — this is general planning information, not financial or immigration advice; verify every fee and visa rule on official government and university websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is New Zealand always less expensive than Australia for international students?',
        answerEn:
          'Not automatically — total cost depends on your exact university’s AUD vs NZD faculty fee band, total degree years, and whether you live in Sydney/Melbourne/Auckland versus a smaller regional city; build two course-specific official budgets to compare.',
      },
      {
        questionEn: 'How do student health-insurance requirements differ between Australia and New Zealand?',
        answerEn:
          'Australia generally mandates approved Overseas Student Health Cover (OSHC) across your entire Subclass 500 visa period, while New Zealand mandates compliant medical and travel insurance under its Pastoral Care Code and INZ visa rules.',
      },
      {
        questionEn: 'Where do I find binding international tuition figures for Australia and New Zealand?',
        answerEn:
          'Read each shortlisted university’s official international course-fee schedule (and CRICOS / NZ provider listings) for your exact intake year rather than third-party aggregator estimates.',
      },
      {
        questionEn: 'Can part-time student work cover my tuition in Australia or New Zealand?',
        answerEn:
          'Both countries require upfront proof of financial capacity for visa grant and cap in-study work hours under government rules; treat part-time work strictly as supplemental pocket money and verify work conditions on official Home Affairs and INZ portals.',
      },
    ],
  },

  'data-science-and-analytics-courses-in-australia': {
    descriptionEn:
      'Studying Data Science, Business Analytics & Applied AI at Australian universities (studyaustralia.gov.au): AQF Bachelor, Grad Cert/Dip & Coursework Master tracks, maths/coding prerequisites, and Subclass 500 checks.',
    sections: [
      {
        headingEn: 'Distinguishing Technical Data Science From Business Analytics in Australia',
        bodyEn:
          'Australian universities house data-focused degrees inside either Engineering/IT & Mathematical-Sciences faculties or Business Schools — conferring titles such as Bachelor/Master of Data Science, Master of Business Analytics, Applied Data Analytics, Statistical Data Science, and Machine Learning/AI.\n\nEngineering-housed degrees emphasize Python/R/SQL pipelines, distributed cloud computing, statistical inference, deep learning, and data ethics, whereas business-school analytics degrees emphasize econometric forecasting, dashboarding, optimization, and managerial decision strategy. Audit unit-by-unit course handbooks before applying.',
      },
      {
        headingEn: 'AQF Qualification Tiers: Three-Year Bachelor’s, Grad Cert/Dip & Master’s',
        bodyEn:
          'Under the Australian Qualifications Framework (AQF), international applicants enter at the tier matching their prior degree and quantitative background:',
        bullets: [
          'Bachelor of Data Science / Analytics (commonly three years full-time, plus an optional Honours research year)',
          'Graduate Certificate & Graduate Diploma shorter pathway qualifications',
          'Master by Coursework (shorter, specialised professional programmes)',
          'Master of Philosophy / PhD research degrees supervised inside statistical or AI laboratories',
        ],
      },
      {
        headingEn: 'Quantitative Prerequisites (Calculus/Linear Algebra) & English Thresholds',
        bodyEn:
          'Undergraduate Bachelor of Data Science tracks typically require Australian Year-12 (or overseas board equivalent) intermediate/advanced Mathematics alongside minimum aggregate scores. At postgraduate level, conversion Master’s tracks accept non-computing graduates (embedding foundational programming and statistics units in Semester 1), whereas advanced/cognate tracks require prior university calculus, linear algebra, probability, and coding.\n\nInternational applicants also submit IELTS Academic, TOEFL iBT, or PTE Academic scores meeting the exact band published on the university’s official CRICOS course page.',
      },
      {
        headingEn: 'Evaluating Capstone Industry Projects, Cloud Toolchains & Subject Rankings',
        bodyEn:
          'Look beyond degree titles to inspect core versus elective units, industry-sponsored capstone projects or Work Integrated Learning (WIL) internships, and computing infrastructure.\n\nWhere applicants consult QS or Times Higher Education (THE) Computer Science / Data Science & AI subject rankings, treat those strictly as body-attributed reference points secondary to syllabus depth, maths rigor, and accredited CRICOS duration.',
      },
      {
        headingEn: 'CRICOS Tuition Verification & Subclass 500 Visa Separation',
        bodyEn:
          'Annual international tuition, trimester/semester intakes, and merit scholarships vary substantially across Australian universities — verify current AUD rates on each institution’s official course listing and studyaustralia.gov.au.\n\nOn-campus international students apply separately for the Student visa (subclass 500) and OSHC via the Department of Home Affairs (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500). Rules change frequently — this is general educational information, not financial or immigration advice; verify all requirements on official sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-CS graduates enter a Master of Data Science or Business Analytics in Australia?',
        answerEn:
          'Many Australian universities offer two-year conversion Master of Data Science or Business Analytics tracks that build programming and statistics from scratch for quantitative/commerce/science graduates, while shorter cognate tracks require prior CS/maths coursework — check official prerequisites.',
      },
      {
        questionEn: 'Which English-language tests are accepted by Australian data-science faculties?',
        answerEn:
          'Universities commonly accept IELTS Academic, TOEFL iBT, and PTE Academic (among tests listed per institution), setting overall and sub-band minimums on each official course page.',
      },
      {
        questionEn: 'Does an Australian Data Science degree guarantee an analytics job?',
        answerEn:
          'No — graduate hiring depends on technical coding/statistical portfolios, internship performance, communication skills, and work-visa eligibility; disregard any guaranteed-job claim.',
      },
      {
        questionEn: 'How long are Australian Bachelor and Master degrees in Data Science?',
        answerEn:
          'Undergraduate Bachelor degrees commonly span three years (plus an optional Honours year), while Coursework Master’s programmes are shorter and specialised; check exact CRICOS duration on the university course page.',
      },
    ],
  },

  'griffith-university-admission-guide': {
    descriptionEn:
      'Griffith University in South East Queensland (griffith.edu.au): Brisbane & Gold Coast campuses, Year-12/bachelor entry, Conservatorium auditions, GELI English Direct Entry, Griffith College diplomas, QTAC vs direct filing, and Subclass 500 checks.',
    sections: [
      {
        headingEn: 'Brisbane & Gold Coast Public Campuses and Academic Groups',
        bodyEn:
          'Griffith University (griffith.edu.au) is an Australian public university operating campuses across South East Queensland — notably Nathan, Mount Gravatt/Brisbane City (South Bank), Logan, and the Gold Coast (griffith.edu.au/orientation/connection). Teaching and research sit inside academic groups documented at griffith.edu.au/about-griffith/structure-and-governance/academic-groups; confirm exact campus delivery on your degree’s course listing.',
      },
      {
        headingEn: 'Secondary & Bachelor Equivalence, Health Checks & Conservatorium Auditions',
        bodyEn:
          'Undergraduate applicants are evaluated against Australian Year-12 equivalence using Griffith’s country-by-country qualification tables (griffith.edu.au/apply/international/understanding-entry-requirements), while postgraduate coursework applicants require a recognised bachelor’s degree (plus discipline background or professional experience where specified).\n\nRegulated clinical/health and nursing programmes add subject prerequisites, immunisation/placement checks, or higher academic cut-offs, and music/performing-arts degrees at the Queensland Conservatorium require formal auditions/portfolios (griffith.edu.au/arts-education-law/queensland-conservatorium/auditions).',
        bullets: [
          'Bachelor’s entry: overseas senior-secondary board results mapped to Australian Year-12 equivalence',
          'Postgraduate coursework: recognised bachelor’s degree at Griffith’s required GPA/equivalence tier',
          'Clinical health degrees add placement prerequisites; Queensland Conservatorium degrees require auditions',
        ],
      },
      {
        headingEn: 'Accepted English Tests & GELI Direct Entry Program (DEP) Bridging',
        bodyEn:
          'Unless exempt through approved prior English-medium study, international applicants submit IELTS Academic, PTE Academic, TOEFL iBT, or equivalent test scores meeting their specific course band on griffith.edu.au/apply/international/understanding-entry-requirements (clinical health and teaching degrees carry higher sub-band rules).\n\nCandidates below direct English cut-offs can package English preparation through the Griffith English Language Institute (GELI, griffith.edu.au/international/griffith-english-language-institute), whose Direct Entry Program (DEP) satisfies Griffith’s English condition upon passing without re-sitting an external IELTS/PTE exam (where eligible for the target degree).',
        bullets: [
          'English band thresholds vary by degree, with higher floors on nursing, health, and education courses',
          'Accepted tests include IELTS Academic, PTE Academic, and TOEFL iBT — confirm valid test dates officially',
          'GELI’s Direct Entry Program (griffith.edu.au/international/griffith-english-language-institute) bridges eligible English gaps',
        ],
      },
      {
        headingEn: 'Griffith College Foundation & Diploma Articulation Into Second Year',
        bodyEn:
          'Applicants whose secondary grades fall short of direct Griffith bachelor’s admission can enter through Griffith College (griffith.edu.au/apply/admission-pathways/griffith-college-pathways and griffithcollege.edu.au/how-apply/international/), located on campus.\n\nCompleting an articulated Griffith College diploma and meeting its stated GPA/progression conditions enables credit transfer directly into the second year of the paired Griffith bachelor’s degree.',
        bullets: [
          'On-campus foundation and higher-education diploma pathways operated by Griffith College',
          'Articulated diplomas allow progression with credit into Year 2 of designated Griffith bachelor’s degrees',
          'Verify exact credit-transfer pairings and progression GPAs on griffith.edu.au/apply/admission-pathways/griffith-college-pathways',
        ],
      },
      {
        headingEn: 'Trimester Calendar Windows & Subclass 500 Timing',
        bodyEn:
          'Griffith operates a trimester academic calendar, though individual degrees open in Trimester 1, Trimester 2, and/or Trimester 3 according to faculty scheduling — check exact intake availability on griffith.edu.au/apply/international and leave sufficient lead time for Australian Student visa (subclass 500) processing on immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500.',
      },
      {
        headingEn: 'QTAC (Onshore/Current Australian Year 12) vs Direct International Portal',
        bodyEn:
          'International candidates currently completing an Australian Year-12 curriculum (inside Australia or offshore) apply via the Queensland Tertiary Admissions Centre (QTAC), whereas all other international undergraduate and postgraduate applicants apply through Griffith’s international online portal or a registered Griffith representative (griffith.edu.au/apply/international).\n\nRules change frequently — student visa assessment is separate from university admission; verify Subclass 500 and regional-area rules directly on immi.homeaffairs.gov.au (this is general information, not immigration advice).',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Queensland cities host Griffith University campuses?',
        answerEn:
          'Griffith operates South East Queensland campuses across Brisbane (including Nathan and South Bank/Mount Gravatt), Logan, and the Gold Coast (griffith.edu.au/orientation/connection), organized into academic groups listed on griffith.edu.au.',
      },
      {
        questionEn: 'Do all Griffith University degrees admit in all three trimesters?',
        answerEn:
          'No — while Griffith runs three trimesters annually, intake availability varies by degree; confirm open trimesters and international closing dates on griffith.edu.au/apply/international.',
      },
      {
        questionEn: 'Where are Queensland Conservatorium audition rules and health prerequisites published?',
        answerEn:
          'Audition briefs and deadlines sit at griffith.edu.au/arts-education-law/queensland-conservatorium/auditions, while clinical/health course prerequisites are listed on individual course pages and griffith.edu.au/apply/international/understanding-entry-requirements.',
      },
      {
        questionEn: 'How do Griffith College and GELI pathways connect to a Griffith bachelor’s degree?',
        answerEn:
          'Griffith College diplomas provide an academic pathway into later years (commonly Year 2) of paired Griffith bachelor’s degrees upon meeting progression rules, while GELI’s Direct Entry Program bridges eligible English-score gaps.',
      },
      {
        questionEn: 'Which international applicants use QTAC instead of Griffith’s direct portal?',
        answerEn:
          'International students completing an Australian Year-12 qualification in the current year (in Australia or overseas) apply through QTAC; other international applicants follow griffith.edu.au/apply/international.',
      },
      {
        questionEn: 'How does the Gold Coast campus relate to Australian regional-area visa definitions?',
        answerEn:
          'Home Affairs lists the Gold Coast under its designated regional-area categories for specified migration/post-study settings (immi.homeaffairs.gov.au/visas/working-in-australia/regional-migration/eligible-regional-areas); because postcode and visa rules change and sit outside university admission, verify directly with Home Affairs.',
      },
    ],
  },

  'new-zealand-student-visa-work-rights-allowance-explained': {
    descriptionEn:
      'Understanding in-study work conditions on a New Zealand Fee Paying Student Visa (immigration.govt.nz): visa-label conditions, course-level eligibility, term-time vs scheduled holiday rules, and PhD/research master’s settings. Not immigration advice.',
    sections: [
      {
        headingEn: 'Work Permission Is an Explicit eVisa Condition, Never Automatic',
        bodyEn:
          'Holding a New Zealand student visa does not automatically grant permission to take paid employment. Immigration New Zealand (INZ, immigration.govt.nz/study/once-you-have-a-student-visa/working-on-a-student-visa/) endorses work rights — or “no work” — as a specific legal condition printed on each student’s eVisa letter according to qualification level, provider category, and study duration.\n\nThis guide explains how INZ structures student work conditions as general factual orientation only — never immigration or legal advice. Always read your own eVisa letter and verify current INZ policy before starting any job.',
      },
      {
        headingEn: 'Qualifying Full-Time Tertiary Programmes vs Non-Working Visas',
        bodyEn:
          'In-study work conditions on a Fee Paying Student Visa (immigration.govt.nz/visas/fee-paying-student-visa/) typically attach to full-time degree, tertiary diploma, or qualifying long-duration programmes at approved New Zealand providers (studywithnewzealand.govt.nz), whereas short courses, foundation/English courses below threshold rules, or secondary cohorts face narrower or zero work rights.\n\nCheck INZ’s current course-type, NZQF level, and credit-weight criteria before assuming your enrolment qualifies.',
        bullets: [
          'Work eligibility hinges on NZQF programme level, full-time credit load, provider status, and course length',
          'Qualifying full-time tertiary degree students commonly receive capped part-time work conditions',
          'Shorter, non-degree, or English-language enrolments may carry restricted or zero work permissions — verify on immigration.govt.nz',
        ],
      },
      {
        headingEn: 'Academic-Term Weekly Caps vs Scheduled-Break Rules',
        bodyEn:
          'Where INZ grants standard tertiary student work conditions, the eVisa separates teaching weeks from official scheduled breaks: students may work up to INZ’s designated weekly hour cap during academic terms, and may qualify for full-time work during scheduled summer/inter-semester holidays (depending on course duration and credit value).\n\nBecause the New Zealand Government periodically adjusts the exact weekly term-time hour limit, we intentionally omit a static number here — verify the live weekly cap on immigration.govt.nz/study/once-you-have-a-student-visa/working-on-a-student-visa/ and obey the exact wording on your eVisa.',
        bullets: [
          'Teaching weeks: capped at the weekly hour limit set by INZ and printed on your eVisa',
          'Scheduled academic breaks: full-time holiday work depends on meeting INZ’s course-length/credit rules',
          'Always confirm the current weekly hour cap directly on immigration.govt.nz',
        ],
      },
      {
        headingEn: 'Master’s by Research, Doctoral (PhD) & Scholarship Exceptions',
        bodyEn:
          'INZ applies distinct work-condition settings to students enrolled in qualifying Master’s by Research (thesis) or Doctoral (PhD) programmes at New Zealand universities — often permitting uncapped work hours — while certain government or institutional scholarship holders face work limits stipulated by their award or visa.\n\nNever extrapolate standard bachelor’s rules onto research or scholarship visas; inspect both your scholarship contract and your individual INZ eVisa conditions.',
      },
      {
        headingEn: 'Employer VisaView Checks, Self-Employment Limits & Strict Compliance',
        bodyEn:
          'New Zealand employers verify student work conditions electronically (via INZ VisaView), and INZ student work conditions also restrict self-employment/contracting roles as specified in immigration instructions. Breaching weekly hour limits or prohibited-work clauses jeopardises your current student visa and future applications.\n\nRules change frequently — this is general information, not immigration advice; verify your exact work rights on immigration.govt.nz before accepting employment.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does every New Zealand Fee Paying Student Visa allow part-time work?',
        answerEn:
          'No — INZ attaches work rights only where your course level, duration, and provider satisfy current immigration instructions; always check the exact work condition printed on your eVisa and verify on immigration.govt.nz.',
      },
      {
        questionEn: 'Where do I check the current weekly hour limit for student-visa holders in New Zealand?',
        answerEn:
          'Because the New Zealand Government revises weekly hour limits periodically, check the live figure directly on immigration.govt.nz/study/once-you-have-a-student-visa/working-on-a-student-visa/ and on your personal eVisa notice.',
      },
      {
        questionEn: 'When can New Zealand student-visa holders work full-time during holidays?',
        answerEn:
          'Holiday full-time work permissions depend on meeting INZ’s qualifying course-duration and EFTS credit thresholds; verify whether your programme qualifies on immigration.govt.nz and read your eVisa letter.',
      },
      {
        questionEn: 'Do PhD and Master’s-by-Research students in New Zealand have different work rules?',
        answerEn:
          'Eligible Doctoral and Master’s-by-Research students at New Zealand institutions frequently receive broader work conditions under INZ rules, whereas scholarship terms may add separate conditions — verify on immigration.govt.nz. This is general information, not immigration advice.',
      },
    ],
  },

  'studying-in-christchurch-student-guide': {
    descriptionEn:
      'Student guide to Christchurch in New Zealand’s South Island: University of Canterbury (canterbury.ac.nz), Lincoln University (lincoln.ac.nz) & Ara, rebuilt cyclable city, Tenancy Services bonds, Metro transit, and INZ visas.',
    sections: [
      {
        headingEn: 'South Island Urban Hub Between the Canterbury Plains & Southern Alps',
        bodyEn:
          'Christchurch — largest city of New Zealand’s South Island and anchor of the Waitaha / Canterbury region — occupies flat coastal plains framed by Pacific beaches to the east and the Southern Alps to the west. Extensive post-2010–11 earthquake reconstruction delivered contemporary civic architecture, dedicated cycleways, and upgraded tertiary laboratories.\n\nConfirm current course availability, NZD tuition, and intake dates directly on each Christchurch institution’s website and studywithnewzealand.govt.nz.',
      },
      {
        headingEn: 'Three Tertiary Anchors: University of Canterbury, Lincoln University & Ara',
        bodyEn:
          'Greater Christchurch hosts three distinct public tertiary providers: the University of Canterbury in Ilam (canterbury.ac.nz, known nationally for accredited Engineering, Forestry, Computer Science, Sciences, Commerce, and Law), specialist land-based Lincoln University just southwest of the city (lincoln.ac.nz/international/, focused on Agriculture, Agribusiness, Viticulture, Landscape Architecture, and Environmental Management), and Ara Institute of Canterbury in central Christchurch delivering applied vocational degrees, diplomas, nursing, and computing.\n\nVerify NZQA/CUAP accreditation and international course listings via studywithnewzealand.govt.nz.',
        bullets: [
          'University of Canterbury (canterbury.ac.nz): comprehensive research university strong in engineering, forestry & sciences',
          'Lincoln University (lincoln.ac.nz): specialist land-based university in agriculture, viticulture & environmental science',
          'Ara Institute of Canterbury: applied vocational degrees, diplomas, health & trade pathways in central Christchurch',
        ],
      },
      {
        headingEn: 'Direct Entry Prerequisites vs University Foundation & EAP Pathways',
        bodyEn:
          'Direct bachelor’s or postgraduate admission requires meeting both overseas academic equivalence (including calculus and physics prerequisites for Engineering First Year at Canterbury) and program-specific IELTS/TOEFL/PTE English scores.\n\nStudents requiring academic or English bridging can use University of Canterbury pathway programmes (Foundation Studies, University Transfer/Pre-Master’s, and English for Academic Purposes — verify current pathway provider arrangements on canterbury.ac.nz), Lincoln’s university-studies diplomas, or Ara’s NZCEL/applied diplomas.',
        bullets: [
          'Direct admission: academic board/degree equivalence + English test + subject prerequisites (maths/physics for engineering)',
          'Canterbury bridging: Foundation, Pre-Master’s & EAP routes listed on canterbury.ac.nz',
          'Lincoln land-based diplomas and Ara applied/vocational progressions',
        ],
      },
      {
        headingEn: 'Online International Enrolment & Offer of Place Issuance',
        bodyEn:
          'International candidates lodge applications directly through each institution’s online portal — such as canterbury.ac.nz/study/getting-started/admission-and-enrolment/enrol-international-student or lincoln.ac.nz/international/ (or via an authorised representative) — uploading certified transcripts, English certificates, and passport pages.\n\nAccepting a conditional/unconditional offer and remitting first-year tuition plus compliant insurance generates the Offer of Place and fee receipt required for Immigration New Zealand.',
        bullets: [
          'Apply online directly to the University of Canterbury, Lincoln University, or Ara',
          'Upload certified transcripts, prerequisite syllabus details where requested, and English test results',
          'Check Semester 1 (February) vs Semester 2 (July) intake closing dates per course',
        ],
      },
      {
        headingEn: 'Halls, Shared Flatting, Cycling & Tenancy Services Bonds',
        bodyEn:
          'Christchurch students choose between catered/self-catered university halls of residence around Ilam or Lincoln, shared suburban “flatting” houses, and homestays. Because Christchurch sits on flat grid streets with protected cycleways and a rebuilt housing stock, daily bike commuting is widespread and housing choices often span more room types than denser North Island centres.\n\nReview current NZD living-cost ranges on studywithnewzealand.govt.nz, and budget upfront for advance rent plus a refundable tenancy bond (lodged legally with New Zealand’s government Tenancy Services).',
        bullets: [
          'Accommodation options: campus halls, suburban shared flats, or homestay',
          'Flat topography and dedicated cycleways keep Ilam-to-CBD commuting straightforward',
          'Budget upfront for advance rent and a refundable Tenancy Services bond alongside weekly costs',
        ],
      },
      {
        headingEn: 'Pastoral Care Code, Metro Bus Concessions & Alpine Access',
        bodyEn:
          'All Christchurch providers enrolling international students must comply with New Zealand’s statutory Pastoral Care Code governing orientation, safety, accommodation standards, and student wellbeing. Environment Canterbury’s Metro bus network links Ilam, Lincoln, Riccarton, and the central city (check current Metro card tertiary concessions locally), while Canterbury’s ski fields, Arthur’s Pass, and Banks Peninsula sit within day-trip reach.',
      },
      {
        headingEn: 'Canterbury Regional Sectors & Immigration New Zealand Visa Rules',
        bodyEn:
          'International cohorts study under an Immigration New Zealand student visa (immigration.govt.nz/study/). While Canterbury’s regional economy spans civil/structural engineering, agritech, software, hospitality, and land-based research, part-time work caps and Post-Study Work Visa eligibility depend strictly on INZ’s current qualification lists and visa conditions — never on city choice alone.\n\nRules change frequently — this is general information, not immigration advice; verify current student-visa and work rules on immigration.govt.nz before making plans.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities and tertiary institutes are located in Greater Christchurch?',
        answerEn:
          'The University of Canterbury (canterbury.ac.nz) and Ara Institute of Canterbury sit inside Christchurch, while specialist land-based Lincoln University (lincoln.ac.nz) sits just outside the city in Selwyn/Canterbury; verify accredited courses on studywithnewzealand.govt.nz.',
      },
      {
        questionEn: 'What distinguishes Christchurch from Auckland or Wellington for students?',
        answerEn:
          'Christchurch is the South Island’s largest city — flat, cycle-friendly, and rebuilt since 2010–11 between the Pacific coast and Southern Alps, anchored by engineering, sciences, and Canterbury agribusiness rather than North Island corporate/government headquarters.',
      },
      {
        questionEn: 'Which Christchurch institutions specialize in Engineering versus Agriculture?',
        answerEn:
          'The University of Canterbury has established strengths in Engineering and physical/computer sciences (expecting strong maths/physics), while nearby Lincoln University specializes in agriculture, viticulture, agribusiness, and environmental management.',
      },
      {
        questionEn: 'How should I budget for rent in Christchurch?',
        answerEn:
          'Compare current catered/uncatered hall fees on canterbury.ac.nz or lincoln.ac.nz against Study with New Zealand living-cost guidance, remembering upfront costs such as advance rent and a refundable Tenancy Services bond.',
      },
      {
        questionEn: 'How does the international application-to-visa sequence work for Christchurch?',
        answerEn:
          'Apply online to Canterbury, Lincoln, or Ara with academic and English records; after accepting your Offer of Place and paying tuition/insurance, submit your Fee Paying Student Visa application via immigration.govt.nz/study/.',
      },
      {
        questionEn: 'Where do I confirm part-time work hours while studying in Christchurch?',
        answerEn:
          'In-study work caps and post-study visa rules are set nationally by Immigration New Zealand (immigration.govt.nz/study/) and printed on your eVisa; this is general information, not immigration advice — verify there before working.',
      },
    ],
  },

  'university-of-melbourne-admission-guide': {
    descriptionEn:
      'University of Melbourne international admission guide (study.unimelb.edu.au): Group of Eight Melbourne curriculum, VTAC (onshore/AU Year 12 & AU/NZ IB) vs direct portal filing, VCE/ATAR equivalence, OSHC, and Subclass 500 Genuine Student rules.',
    sections: [
      {
        headingEn: 'Parkville Campus & Melbourne’s Broad Bachelor-to-Graduate Model',
        bodyEn:
          'Based in Parkville near central Melbourne, Victoria, the University of Melbourne (study.unimelb.edu.au) is a Group of Eight public research university offering broad three-year undergraduate degrees (such as Arts, Biomedicine, Commerce, Design, and Science) paired with graduate professional schools and doctoral research.\n\nBecause country-specific score cut-offs, prerequisite subjects, application fees, and Semester 1 / Semester 2 closing dates are updated between intakes, confirm every figure for your exact course on study.unimelb.edu.au/how-to-apply.',
      },
      {
        headingEn: 'Splitting Undergraduate VTAC Applicants From Direct Online Applicants',
        bodyEn:
          'Undergraduate international routing depends strictly on your secondary curriculum: international students completing an Australian Year-12 qualification (in Australia or offshore) or completing the IB Diploma inside Australia or New Zealand apply for start-of-year (Semester 1) entry through the Victorian Tertiary Admissions Centre (VTAC). All other international undergraduates apply directly through the University of Melbourne’s online portal (study.unimelb.edu.au/how-to-apply).\n\nGraduate coursework and graduate research candidates generally apply directly to the University; check whether your degree admits in both Semester 1 (February/March) and Semester 2 (July).',
        bullets: [
          'Australian Year 12 (anywhere) or IB Diploma in Australia/NZ (start-year UG): apply through VTAC',
          'All other international undergraduate qualifications: apply directly via study.unimelb.edu.au/how-to-apply',
          'Graduate coursework & graduate research (MPhil/PhD): apply directly via Melbourne’s portal',
        ],
      },
      {
        headingEn: 'VCE/ATAR Overseas Equivalence, Subject Prerequisites & English Tests',
        bodyEn:
          'Undergraduate eligibility (study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/entry-requirements) requires five elements: completion of a senior-secondary qualification recognized as equivalent to the Victorian Certificate of Education (VCE), achieving the course’s minimum overseas ATAR-equivalent score, satisfying exact subject prerequisites (such as calculus/methods or sciences), completing any Fine Arts/Music audition or folio task, and meeting Melbourne’s course-specific English-language requirement through an accepted test or prior-study exemption.',
      },
      {
        headingEn: 'Certified Transcripts, Translations & Direct Application Fee',
        bodyEn:
          'Direct portal submissions require official or predicted academic transcripts, grading scales, certified English translations for non-English records, accepted English-test score reports, and any faculty folio/research proposal.\n\nDirect international applications carry a non-refundable per-application assessment fee published on study.unimelb.edu.au — verify current fee and fee-waiver rules before submitting.',
      },
      {
        headingEn: 'CoE Acceptance, OSHC & Subclass 500 Genuine Student Compliance',
        bodyEn:
          'Upon clearing offer conditions, signing your acceptance agreement, paying the tuition deposit, and arranging Overseas Student Health Cover (OSHC), the University issues your Confirmation of Enrolment (CoE) for Australia’s Student visa (subclass 500, immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500), including the Australian Government’s Genuine Student (GS) assessment.\n\nRules change frequently — this is general information, not immigration advice; verify current Subclass 500 financial, English, and GS rules directly on immi.homeaffairs.gov.au.',
      },
    ],
    faqs: [
      {
        questionEn: 'When does an international student use VTAC for the University of Melbourne?',
        answerEn:
          'International students completing an Australian Year 12 (anywhere) or completing the IB Diploma in Australia or New Zealand use VTAC for start-year undergraduate entry; all other international undergraduates and most graduate applicants apply directly at study.unimelb.edu.au/how-to-apply.',
      },
      {
        questionEn: 'How do I check the overseas board score equivalent to Melbourne’s ATAR?',
        answerEn:
          'Select your country and secondary qualification on study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/entry-requirements to view course-by-course minimum and indicative overseas score tables and subject prerequisites.',
      },
      {
        questionEn: 'Does every University of Melbourne course use the same IELTS/TOEFL score?',
        answerEn:
          'No — while Melbourne accepts recognized tests (IELTS, TOEFL iBT, PTE Academic, Cambridge), graduate law, health, teaching, and research degrees often set higher overall and sub-band minimums than standard bachelor’s degrees; verify per course on study.unimelb.edu.au.',
      },
      {
        questionEn: 'Does the University of Melbourne charge an international application fee?',
        answerEn:
          'Yes — direct international applications incur a non-refundable application fee published on study.unimelb.edu.au/how-to-apply; check current AUD rates and any official waiver events before applying.',
      },
    ],
  },
};
