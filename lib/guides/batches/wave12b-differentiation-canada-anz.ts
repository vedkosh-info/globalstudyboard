import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 12B (2026-12-07) — Canada (12 guides) + Australia & New Zealand (14 guides)
 * same-region 0.35–0.37 overlap differentiation (26 guides total).
 * Strictly preserves lastVerified, Tier-1 sources, sourceUrls, audience tags,
 * and stable #anchor IDs while stamping contentUpdated: '2026-12-07'.
 */
export const WAVE12B_CANADA_ANZ_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'teacher-certification-in-canada-for-internationally-trained-teachers': {
    descriptionEn:
      'Provincial licensure for overseas-qualified K–12 educators in Canada — Ontario College of Teachers (oct.ca), BC Teacher Regulation Branch (gov.bc.ca), and Alberta Education course-by-course evaluations, Statements of Professional Standing, and IRCC work-status rules.',
    sections: [
      {
        headingEn: 'Ten provincial and three territorial K–12 licensing jurisdictions across Canada',
        bodyEn:
          'Publicly funded elementary and secondary instruction in Canada is governed strictly at provincial and territorial tier rather than through a federal education ministry. An overseas Bachelor of Education or PGCE holder must therefore earn an active teaching certificate from the statutory regulator of the specific province or territory where they intend to lead classrooms.\n\nEvidentiary rules, practicum-day minimums, fee schedules, and accepted language benchmarks diverge across Ontario, British Columbia, and Alberta. This guide provides general educational information, not professional-licensing or immigration advice — confirm active statutory checklists directly on oct.ca, gov.bc.ca, and alberta.ca/teacher-certification.',
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www2.gov.bc.ca/gov/content/education-training/k-12/teach/become-a-teacher/applying-outside-bc',
          'https://www.alberta.ca/teacher-certification',
        ],
      },
      {
        headingEn: 'Statutory provincial teacher regulators: Ontario OCT, BC TRB, and Alberta Education',
        bodyEn:
          'Before ordering international courier dispatches from overseas registrars, identify the exact regulatory college or ministry branch governing your target school system:',
        bullets: [
          'Ontario — Ontario College of Teachers (oct.ca), awarding the Certificate of Qualification and Registration (OCT designation) across Primary/Junior, Junior/Intermediate, and Intermediate/Senior divisions',
          'British Columbia — Ministry of Education and Child Care Teacher Regulation Branch (gov.bc.ca), evaluating overseas educator files toward a B.C. Certificate of Qualification',
          'Alberta — Alberta Education Teacher Certification Branch (alberta.ca/teacher-certification), conducting course-by-course audits toward an Interim Professional Certificate',
          'Other provinces & territories — independent bodies (such as Saskatchewan SPTRB, Manitoba, or Quebec MEQ); verify inter-provincial Canadian Free Trade Agreement mobility rules once certified in one province',
        ],
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www2.gov.bc.ca/gov/content/education-training/k-12/teach/become-a-teacher/applying-outside-bc',
          'https://www.alberta.ca/teacher-certification',
        ],
      },
      {
        headingEn: 'Course-by-course academic and practicum comparability audits on overseas B.Ed. files',
        bodyEn:
          'Provincial evaluators audit your post-secondary academic degree(s) alongside your initial teacher-preparation curriculum as one combined dossier: checking total years of post-secondary study, teachable academic discipline credits (such as senior mathematics, sciences, history, or English), pedagogical foundations, and supervised K–12 classroom practicum weeks.\n\nOfficial transcripts must ordinarily be transmitted directly from the awarding university’s registrar to the Canadian regulator in sealed/verified form. Where Alberta Education (alberta.ca/teacher-certification), BC TRB, or OCT identifies missing Canadian curriculum, special-education, Indigenous-perspectives, or supervised practicum credits, the written assessment letter specifies exact bridging modules or conditional certificate terms.',
        bullets: [
          'Combined evaluation of academic subject-major credits plus initial pedagogical training semesters',
          'Mapping of eligible K–12 grade divisions and teachable senior-school subject specializations',
          'Direct registrar-to-regulator transcript transmission (student-uploaded scans rarely suffice for final sign-off)',
          'Deficiency letters detailing specific Canadian university bridging credits or supervised practicum blocks where gaps exist',
        ],
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www.alberta.ca/teacher-certification',
        ],
      },
      {
        headingEn: 'Statements of Professional Standing, language testing, and OCT’s Sexual Abuse Prevention module',
        bodyEn:
          'Every provincial educator regulator requires a primary-source Statement of Professional Standing (or licensing verification letter) dispatched directly by the statutory teaching authority of every jurisdiction where you completed teacher training or held a teaching licence, attesting clean disciplinary history.\n\nEducators whose teacher preparation ran outside English or French must pass regulator-designated English or French proficiency exams (with certified translations for non-English/French records), and Ontario applicants must additionally complete the OCT’s mandatory online Sexual Abuse Prevention Program prior to registration on oct.ca.',
        bullets: [
          'Regulator-specific English or French proficiency test thresholds where training was outside English/French',
          'Direct-from-authority Statement of Professional Standing for every past training or licensing jurisdiction',
          'Certified word-for-word translations for transcripts and licences issued outside English or French',
          'Mandatory completion of the OCT Sexual Abuse Prevention Program for all Ontario applicants (oct.ca)',
        ],
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www2.gov.bc.ca/gov/content/education-training/k-12/teach/become-a-teacher/applying-outside-bc',
        ],
      },
      {
        headingEn: 'Sequencing overseas transcript requests, validity windows, and district school-board hiring',
        bodyEn:
          'Download your target regulator’s country-specific document guide before opening a paid portal file — several regulators enforce file-expiry clocks if third-party overseas registrars delay sending sealed records.\n\nRemember also that regulatory certification grants legal authority to teach in public schools; actual classroom employment (often starting via district occasional/substitute rosters, French-immersion openings, or northern/rural school divisions) is recruited separately by municipal public school boards.',
        bullets: [
          'Read country-specific transcript-dispatch rules on oct.ca, gov.bc.ca, or alberta.ca before paying assessment fees',
          'Coordinate overseas university registrar and past licensing-council dispatches early to beat portal file-expiry clocks',
          'Budget time for Vulnerable Sector Police Checks required by Canadian school boards prior to classroom entry',
          'Apply separately to municipal public or independent school districts once your certificate number issues',
        ],
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www2.gov.bc.ca/gov/content/education-training/k-12/teach/become-a-teacher/applying-outside-bc',
          'https://www.alberta.ca/teacher-certification',
        ],
      },
      {
        headingEn: 'Separating provincial teaching certificates from IRCC work permits and Permanent Residence',
        bodyEn:
          'Holding (or applying for) a provincial teaching certificate confers zero Canadian right to enter or work, and certain provinces — notably Alberta Education (alberta.ca/teacher-certification) — finalize certificate issuance only once an eligible educator documents a valid Canadian work permit or Permanent Resident status.\n\nFederal work authorization and Express Entry / PNP education-category draws are administered solely by Immigration, Refugees and Citizenship Canada (canada.ca); consult a Regulated Canadian Immigration Consultant (RCIC) or Canadian immigration lawyer for individualized immigration strategy.',
        bullets: [
          'Provincial teaching certification and federal IRCC immigration/work authorization operate on separate statutes',
          'Check whether your target province issues full or interim certificates prior to Canadian work-permit / PR landing',
          'Verify federal immigration streams on canada.ca or with a licensed RCIC / Canadian immigration lawyer',
        ],
        sourceUrls: ['https://www.alberta.ca/teacher-certification'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Canada issue a single federal teaching licence covering all provinces?',
        answerEn:
          'No — K–12 teacher certification is provincial/territorial (for instance OCT on oct.ca in Ontario, BC TRB on gov.bc.ca in British Columbia, and Alberta Education on alberta.ca/teacher-certification), though certified teachers inside Canada can later apply for inter-provincial labour-mobility recognition.',
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www.alberta.ca/teacher-certification',
        ],
      },
      {
        questionEn: 'How do provincial evaluators decide whether my overseas B.Ed. needs bridging courses?',
        answerEn:
          'Evaluators compare your combined academic degree credits, pedagogical modules, and supervised K–12 practicum weeks course by course against provincial standards; any missing practicum or curriculum areas are itemized in your official assessment decision.',
        sourceUrls: ['https://www.alberta.ca/teacher-certification'],
      },
      {
        questionEn: 'Can an Express Entry WES or IQAS ECA report replace provincial teacher-regulator assessment?',
        answerEn:
          'No — general Educational Credential Assessments (WES/IQAS/ICES) serve IRCC immigration points, whereas oct.ca, gov.bc.ca, and alberta.ca conduct independent statutory audits of pedagogical coursework, practicum hours, and professional standing.',
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
        ],
      },
      {
        questionEn: 'What is a Statement of Professional Standing and how must it reach the Canadian regulator?',
        answerEn:
          'It is an official good-standing confirmation sent directly from the government or statutory teaching body of each jurisdiction where you trained or held a teaching licence to the Canadian provincial regulator.',
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www2.gov.bc.ca/gov/content/education-training/k-12/teach/become-a-teacher/applying-outside-bc',
        ],
      },
      {
        questionEn: 'Can internationally educated teachers start their OCT or BC TRB file before moving to Canada?',
        answerEn:
          'Yes — overseas educators frequently initiate credential and standing dispatches from abroad on oct.ca or gov.bc.ca, while checking provinces like Alberta (alberta.ca/teacher-certification) where final certification links to holding a Canadian work permit or PR.',
        sourceUrls: [
          'https://www.oct.ca/en-ca/becoming-a-teacher/requirements/internationally-educated-teachers/overview',
          'https://www.alberta.ca/teacher-certification',
        ],
      },
      {
        questionEn: 'Does receiving an OCT or B.C. teaching certificate place me into a public-school post?',
        answerEn:
          'No — regulatory certification establishes legal eligibility to teach, after which educators apply directly to regional public or independent school boards alongside criminal-record vulnerable-sector screening.',
        sourceUrls: [
          'https://www2.gov.bc.ca/gov/content/education-training/k-12/teach/become-a-teacher/applying-outside-bc',
        ],
      },
    ],
  },

  'university-of-calgary-admission-guide': {
    descriptionEn:
      'Undergraduate admissions to the University of Calgary (ucalgary.ca) — ApplyAlberta SSO & eID MyUCalgary Student Centre uploads, Schulich Engineering / Haskayne Business / Cumming BHSc prerequisites, 5-subject average rules, and Alberta PAL study-permit steps.',
    sections: [
      {
        headingEn: 'UCalgary’s Foothills & main northwest Calgary research faculties within Canada’s U15',
        bodyEn:
          'Situated across its northwest Calgary main campus, Foothills medical/health precinct, Downtown campus, and Spy Hill veterinary site, the University of Calgary (ucalgary.ca) is an Alberta public research university and U15 member enrolling domestic and international undergraduates across Arts, Science, the Schulich School of Engineering, the Haskayne School of Business, Kinesiology, Nursing, Architecture/Planning/Landscape, Werklund Education, and Cumming School of Medicine BHSc tracks.\n\nBecause Alberta’s curriculum codes and intake cutoffs operate independently of Ontario’s OUAC or BC’s EducationPlannerBC, verify current entry charts directly on ucalgary.ca/future-students/undergraduate/admissions/dates.',
        bullets: [
          'U15 public research university headquartered in Calgary, Alberta',
          'Direct-entry faculties span Schulich Engineering, Haskayne Business, Science, Arts, Kinesiology, Nursing & Cumming BHSc',
          'All cycle-specific averages, tuition schedules, and dates rest on official ucalgary.ca pages',
        ],
        sourceUrls: ['https://www.ucalgary.ca/future-students/undergraduate/admissions/dates'],
      },
      {
        headingEn: 'Two-step portal workflow: ApplyAlberta profile handoff into MyUCalgary Student Centre',
        bodyEn:
          'First-year and transfer undergraduate files launch through ApplyAlberta (applyalberta.ca/), Alberta’s provincial post-secondary clearinghouse that establishes your Alberta Student Number (ASN) and routes automated transcripts among participating Alberta institutions. Once your ApplyAlberta submission transmits to UCalgary (discover.ucalgary.ca/portal/howtoapply_2026), you receive an eID and UCalgary ID (UCID) unlocking the MyUCalgary Student Centre.\n\nInternational and out-of-province school-leavers monitor their MyUCalgary To-Do List closely to upload interim/predicted transcripts, arrange official board/registrar final deliveries, and submit supplementary essays where required (such as Cumming Bachelor of Health Sciences).',
        bullets: [
          'Step 1: Initiate application and Alberta Student Number via ApplyAlberta (applyalberta.ca/)',
          'Step 2: Activate your UCalgary eID/UCID and clear every document item on your MyUCalgary Student Centre To-Do List',
          'Select both a first-choice and second-choice undergraduate degree program on your UCalgary form',
        ],
        sourceUrls: [
          'https://www.applyalberta.ca/',
          'https://discover.ucalgary.ca/portal/howtoapply_2026',
        ],
      },
      {
        headingEn: 'October opening, Prestige Award winter deadlines, and spring international cutoffs',
        bodyEn:
          'UCalgary’s Fall (September) undergraduate intake typically opens in early October a full eleven months before classes start (ucalgary.ca/future-students/undergraduate/admissions/dates). Notice three separate clocks inside the Student Centre: high-value entrance awards require an extra scholarship application submitted well ahead of the general admissions cutoff, main Fall application filing closes in spring (with specific restricted cohorts closing earlier), and supporting interim-transcript upload deadlines follow on a separate published date.\n\nNever rely on archived blog dates — confirm your exact faculty’s opening, application, scholarship, and final-transcript timestamps on ucalgary.ca.',
        bullets: [
          'Fall (September) intake opens the preceding October for early grade-based evaluation rounds',
          'Competitive high-value entrance scholarship portals close months ahead of final spring admission cutoffs',
          'Application submission deadlines and Student Centre document-upload deadlines run on separate published dates',
          'Check ucalgary.ca/future-students/undergraduate/admissions/dates directly for your exact citizenship and curriculum',
        ],
        sourceUrls: ['https://www.ucalgary.ca/future-students/undergraduate/admissions/dates'],
      },
      {
        headingEn: 'Five-subject faculty admission averages and international Grade-12 curriculum mapping',
        bodyEn:
          'For most direct-entry bachelor’s degrees, UCalgary calculates a competitive five-subject admission average built strictly around each faculty’s mandatory senior-secondary courses — mapped from Alberta Grade 12 (30-level) courses such as English Language Arts 30-1, Mathematics 30-1, Calculus (Mathematics 31), Chemistry 30, Physics 30, or Biology 30 onto your exact international credential (IB Diploma, GCE A-Levels, US AP/high-school transcript, Indian CBSE/ISC Class XII, or national baccalaureates).\n\nCompetitive admission ranges shift dynamically with applicant demand across cycles (and Schulich Engineering offers an alternative Calculus-waiver/high-average route on select curricula), so clearing baseline eligibility floors never assures a seat.',
        bullets: [
          'Competitive selection rests on a 5-subject senior average anchored in faculty-mandated math/science/English courses',
          'Overseas transcripts are converted via UCalgary’s country-by-country curriculum equivalency tables',
          'Cumming BHSc and select specialized majors add supplementary written prompts alongside grades',
          'Verify active competitive admission averages per faculty directly on ucalgary.ca',
        ],
        sourceUrls: [
          'https://discover.ucalgary.ca/portal/howtoapply_2026',
          'https://www.ucalgary.ca/future-students/undergraduate/admissions/dates',
        ],
      },
      {
        headingEn: 'English Language Proficiency (ELP) tests vs three-year English-schooling waivers and ACC',
        bodyEn:
          'Applicants who have not completed three full years of recent secondary/post-secondary instruction in an UCalgary-recognised English-medium system satisfy UCalgary’s English Language Proficiency rule using two-year-valid IELTS Academic, ETS TOEFL iBT, Duolingo English Test, Pearson PTE Academic, CAEL, or Cambridge C1/C2 scores.\n\nNotice faculty differentials: Nursing and Education enforce higher overall and spoken-English sub-scores than baseline faculties, while eligible applicants narrowly below direct ELP bands on participating degrees may qualify for conditional entry through UCalgary’s Academic Communication Certificate (ACC).',
        bullets: [
          'Accepted ELP certificates include IELTS Academic, TOEFL iBT, DET, PTE Academic, CAEL, and Cambridge English (2-year recency on dated tests)',
          'Clinical Nursing and Werklund Education enforce elevated spoken/overall ELP minimums',
          'Check 3-year English-medium schooling exemptions and Academic Communication Certificate (ACC) eligibility on ucalgary.ca',
        ],
        sourceUrls: ['https://discover.ucalgary.ca/portal/howtoapply_2026'],
      },
      {
        headingEn: 'MyUCalgary deposit confirmation, Alberta PAL issuance, and IRCC Study Permit filing',
        bodyEn:
          'Rolling admission decisions post inside the MyUCalgary Student Centre from autumn through late spring. Accepting an offer by paying the admission deposit triggers UCalgary’s Designated Learning Institution Letter of Acceptance and — for study-permit-capped undergraduate cohorts — instructions for obtaining an Alberta Provincial Attestation Letter (PAL).\n\nInternational entrants then lodge a separate federal Study Permit application with IRCC (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html). This guide provides general educational information, not legal or immigration advice — confirm active PAL exemptions, financial-proof sums, and processing rules directly on canada.ca.',
        bullets: [
          'Accept your offer and remit the tuition deposit inside MyUCalgary Student Centre before the offer-expiry date',
          'Obtain your validated DLI Letter of Acceptance plus Alberta Provincial Attestation Letter (PAL) where required',
          'File your federal Study Permit promptly on canada.ca — university admission never substitutes for IRCC visa approval',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
          'https://www.ucalgary.ca/future-students/undergraduate/admissions/dates',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do UCalgary undergraduate applicants use both ApplyAlberta and MyUCalgary Student Centre?',
        answerEn:
          'ApplyAlberta (applyalberta.ca/) captures your initial provincial application and biographical record, after which UCalgary issues an eID/UCID so you upload transcripts, monitor To-Do items, and view admission decisions inside MyUCalgary Student Centre (discover.ucalgary.ca/portal/howtoapply_2026).',
        sourceUrls: [
          'https://www.applyalberta.ca/',
          'https://discover.ucalgary.ca/portal/howtoapply_2026',
        ],
      },
      {
        questionEn: 'When do Fall undergraduate applications and entrance scholarship portals open at UCalgary?',
        answerEn:
          'Fall applications typically open in October of the preceding year, with competitive entrance-award deadlines closing earlier in winter than the spring admission and document-upload cutoffs; check current cycle dates at ucalgary.ca/future-students/undergraduate/admissions/dates.',
        sourceUrls: ['https://www.ucalgary.ca/future-students/undergraduate/admissions/dates'],
      },
      {
        questionEn: 'Does UCalgary require personal essays or extracurricular lists for most bachelor’s degrees?',
        answerEn:
          'Most direct-entry UCalgary programmes select primarily on your five-subject senior academic average across required prerequisite courses, with supplementary written profiles reserved for specific cohorts such as the Cumming Bachelor of Health Sciences.',
        sourceUrls: ['https://discover.ucalgary.ca/portal/howtoapply_2026'],
      },
      {
        questionEn: 'Which English tests are accepted by the University of Calgary and do Nursing scores differ?',
        answerEn:
          'UCalgary accepts IELTS Academic, TOEFL iBT, Duolingo English Test, PTE Academic, CAEL, and Cambridge English (dated tests valid 2 years), with higher thresholds enforced for Nursing and Education — check exact faculty tables on ucalgary.ca.',
        sourceUrls: ['https://discover.ucalgary.ca/portal/howtoapply_2026'],
      },
      {
        questionEn: 'What happens if my first-choice UCalgary major is full or above my five-subject average?',
        answerEn:
          'If you do not meet the competitive cutoff for your first-choice degree on your UCalgary form, evaluators automatically assess your eligibility against the second-choice programme you listed.',
        sourceUrls: ['https://discover.ucalgary.ca/portal/howtoapply_2026'],
      },
      {
        questionEn: 'How do admitted international UCalgary undergraduates obtain an Alberta PAL for their Study Permit?',
        answerEn:
          'After you accept your UCalgary offer and pay the required admission deposit inside MyUCalgary, UCalgary coordinates Alberta Provincial Attestation Letter (PAL) issuance alongside your Letter of Acceptance for your IRCC Study Permit filing on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
  },

  'omsas-ontario-medical-school-application-explained': {
    descriptionEn:
      'Ontario Medical School Application Service (ouac.on.ca/guide/omsas-guide/) — participating Ontario MD faculties (Toronto, McMaster, Ottawa, Queen’s, Western, NOSM, TMU), 4.00 scale conversion, 32-entry post-age-16 ABS + verifiers, 3 online CAFs, and AAMC MCAT / Casper transmits.',
    sections: [
      {
        headingEn: 'OMSAS as Ontario’s MD transcript-conversion and dossier-distribution hub',
        bodyEn:
          'Operated in Guelph by the Ontario Universities’ Application Centre (ouac.on.ca/guide-application/omsas/), the Ontario Medical School Application Service (OMSAS) processes all first-year undergraduate Doctor of Medicine (MD) dossiers for Ontario’s medical faculties through one unified web portal.\n\nOMSAS itself never interviews applicants or ranks candidates for seats: its technical mandate is authenticating post-secondary transcripts, translating heterogeneous university grades onto the uniform OMSAS 4.00 conversion chart, assembling your 32-item Autobiographical Sketch and three referee Confidential Assessment Forms, and distributing verified packets to the specific Ontario medical schools you pay to designate. This guide provides general educational information, not medical-licensing or legal advice — check active cycle rules at ouac.on.ca/guide/omsas-guide/.',
        sourceUrls: [
          'https://www.ouac.on.ca/guide-application/omsas/',
          'https://www.ouac.on.ca/guide/omsas-guide/',
        ],
      },
      {
        headingEn: 'Ontario MD faculties on OMSAS, regional/equity pathways, and citizenship gates',
        bodyEn:
          'Inside a single OMSAS profile, candidates check off their chosen Ontario medical schools — University of Toronto (Temerty Faculty of Medicine), McMaster University (Michael G. DeGroote School of Medicine), University of Ottawa (distinct Anglophone and Francophone streams), Queen’s University, Western University (Schulich School of Medicine & Dentistry), NOSM University (Northern Ontario mandate), and Toronto Metropolitan University (TMU School of Medicine) per the active annual OMSAS Guide (ouac.on.ca/guide/omsas-guide/).\n\nPay strict attention to statutory residency and citizenship gates before adding faculties: several Ontario MD schools restrict general pools strictly to Canadian citizens and Permanent Residents (or Protected Persons), reserve dedicated regional/rural/Indigenous/Black/military pathways, and leave only tiny supernumerary international-visa seat allocations at select faculties.',
        bullets: [
          'One unified OMSAS submission routes simultaneously to every designated Ontario MD school',
          'Citizenship/PR eligibility, Northern/Southwestern/Peel regional streams, and Francophone tracks differ per school',
          'Review each medical faculty’s standalone chapter inside ouac.on.ca/guide/omsas-guide/ prior to paying per-school fees',
        ],
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-guide/'],
      },
      {
        headingEn: 'Course-by-course OMSAS 4.00 scale mapping and WES ICAP rules for foreign degrees',
        bodyEn:
          'Canadian undergraduates attend universities using incompatible grading systems — 0–100% percentages, 9-point York/UVic scales, 12-point McMaster/Carleton letter tiers, and A+/A/A- 4.00 or 4.30 scales. OMSAS resolves this by converting every individual transcript grade column-by-column through its published OMSAS Undergraduate Grading System Conversion Table onto a 0.00–4.00 scale.\n\nYou must declare and supply official transcripts for every post-secondary credit ever attempted (Ontario transcripts transfer electronically via OMSAS request). Degrees or exchange semesters graded outside Canada or the USA require a course-by-course World Education Services (WES) ICAP report transmitted directly to OMSAS, after which each medical school applies its own cumulative, two-year, full-course-load, or graduate-bonus formula.',
        bullets: [
          'Every individual course grade is mapped via the institutional column on OMSAS’s 4.00 conversion chart',
          'Full post-secondary transcript disclosure is compulsory across all universities, colleges, and CEGEPs attended',
          'Non-Canadian / non-US post-secondary records require direct WES ICAP course-by-course delivery to OMSAS',
          'Individual MD committees subsequently apply their own cGPA versus weighted/recent-year calculation rules',
        ],
        sourceUrls: [
          'https://www.ouac.on.ca/guide/omsas-guide/',
          'https://www.ouac.on.ca/guide/omsas-how-to-apply/',
        ],
      },
      {
        headingEn: '32-item post-age-16 Autobiographical Sketch (ABS), Verifier audits, and school essays',
        bodyEn:
          'Non-cognitive screening across Ontario MD schools centres on the structured OMSAS Autobiographical Sketch (ABS), capping entries (commonly up to 32 structured items completed since age 16 across Employment, Volunteering, Extracurriculars, Awards & Accomplishments, Research, and Other) with granular date spans, cumulative hours, geographic setting, and role summaries — paired with faculty-specific brief personal essays (for instance Toronto’s Brief Personal Essays or Western’s Abbreviated Autobiographical Sketch).\n\nEvery substantive ABS item links by index number to an independent Verifier holding current daytime phone and email coordinates. Ontario medical schools audit verifiers directly; unverified or inflated hour claims trigger application cancellation across OMSAS.',
        bullets: [
          'Capped structured inventory (post-age-16) across Employment, Volunteer, Extracurricular, Research, and Awards buckets',
          'Every entry ties to a briefed Verifier who can factually confirm dates, hours, and duties upon audit',
          'Add school-specific written essays inside OMSAS where required by faculties such as Toronto or Western',
        ],
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-guide/'],
      },
      {
        headingEn: 'Three online Confidential Assessment Forms (CAFs), AAMC MCAT release, and Acuity Casper',
        bodyEn:
          'OMSAS replaces free-form uploaded reference letters with three standardized online Confidential Assessment Forms (CAFs): one academic or employment supervisor, one non-academic referee, and one referee of your choosing (excluding family/peers per OMSAS rules), submitted directly by referees through encrypted OMSAS links.\n\nIndependently of the OMSAS form, candidates log into the AAMC MCAT Score Reporting System to release all MCAT scores electronically to OMSAS (noting sharp faculty differences: McMaster evaluates only the MCAT CARS section, Toronto/Western/Queen’s apply multi-section thresholds or cutoffs, and Ottawa/NOSM/TMU publish MCAT-exempt policies per active Guide rules) and book Acuity Insights Casper tests for faculties mandating situational-judgement scores.',
        bullets: [
          'Three referees submit standardized Confidential Assessment Forms (CAFs) directly via OMSAS email links',
          'Release official MCAT scores from the AAMC portal to OMSAS — scores do not pull automatically without release',
          'Book Acuity Insights Casper (and check language/Kira Talent steps) for the exact Ontario MD faculties requiring them',
        ],
        sourceUrls: [
          'https://www.ouac.on.ca/guide/omsas-how-to-apply/',
          'https://www.ouac.on.ca/guide/omsas-guide/',
        ],
      },
      {
        headingEn: 'July launch, hard early-October ET timestamp, and non-refundable OUAC fee structure',
        bodyEn:
          'OMSAS launches each July for matriculation the following autumn and locks on a strict early-October Eastern Time cutoff (ouac.on.ca/guide/omsas-how-to-apply/). Both your paid online submission AND your three referee CAFs must meet published OMSAS deadlines, followed shortly by autumn MCAT-release and WES/transcript cutoffs, winter MMI/panel interview waves, and unified May offer release.\n\nVerify exact calendar dates, OMSAS base service charges, per-school institutional fees, and fee-waiver programmes (AFMC Fee Assistance Program) directly on ouac.on.ca/guide/omsas-guide/ before initiating your file.',
        bullets: [
          'July portal opening through a hard early-October Eastern Time lock — invite CAF referees in July/August',
          'Remit the OMSAS base service fee plus per-school institutional fees (or check AFMC fee-waiver eligibility early)',
          'Confirm exact October/November MCAT score-release and transcript deadlines at ouac.on.ca/guide/omsas-how-to-apply/',
        ],
        sourceUrls: [
          'https://www.ouac.on.ca/guide/omsas-how-to-apply/',
          'https://www.ouac.on.ca/guide-application/omsas/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does OMSAS shortlist applicants for MMI interviews or issue Ontario MD offers?',
        answerEn:
          'No — OMSAS (ouac.on.ca/guide-application/omsas/) authenticates transcripts, computes standardized 4.00 course conversions, and transmits your ABS, CAFs, and test feeds to your selected Ontario medical faculties, each of which shortlists and interviews independently.',
        sourceUrls: ['https://www.ouac.on.ca/guide-application/omsas/'],
      },
      {
        questionEn: 'Why does my OMSAS GPA differ from calculating a simple average of my final percentage?',
        answerEn:
          'OMSAS converts each individual course grade onto the 4.00 OMSAS scale first (using the column matching your university’s grading system) before averaging, which yields a different mathematical result from converting your overall average at the end.',
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-guide/'],
      },
      {
        questionEn: 'How does an ABS Verifier differ from a CAF Referee on OMSAS?',
        answerEn:
          'Verifiers merely confirm factual participation dates and hours on your 32-item Autobiographical Sketch if audited, whereas your three CAF Referees submit confidential structured evaluations of your suitability for medicine directly to OMSAS.',
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-guide/'],
      },
      {
        questionEn: 'Which Ontario medical schools evaluate MCAT CARS only versus full MCAT or no MCAT?',
        answerEn:
          'Policies diverge sharply — McMaster uses only the MCAT Verbal/CARS score alongside GPA and Casper, faculties like Toronto and Western set multi-section MCAT minimums, and schools such as Ottawa, NOSM, and TMU waive MCAT; verify active rules per school inside ouac.on.ca/guide/omsas-guide/.',
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-guide/'],
      },
      {
        questionEn: 'Are international students on Canadian study permits eligible across all Ontario MD schools on OMSAS?',
        answerEn:
          'Most Ontario MD seats are restricted by provincial funding rules to Canadian citizens and Permanent Residents (or Protected Persons), with only very limited international seats offered at select faculties — inspect each school’s citizenship clause on ouac.on.ca/guide/omsas-guide/ before applying.',
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-guide/'],
      },
      {
        questionEn: 'What happens if I sit the MCAT in summer — do scores transfer to OMSAS automatically?',
        answerEn:
          'No — after submitting your OMSAS application and entering your AAMC ID, you must log into the AAMC MCAT system and actively release your scores to OMSAS ahead of the published October MCAT-release cutoff on ouac.on.ca/guide/omsas-how-to-apply/.',
        sourceUrls: ['https://www.ouac.on.ca/guide/omsas-how-to-apply/'],
      },
    ],
  },

  'atlantic-immigration-program-for-graduates': {
    descriptionEn:
      'IRCC Atlantic Immigration Program (AIP) International Graduate stream (canada.ca) across NB, NS, PEI & NL — 2-year recognized public institution credential, 16-month Atlantic residence rule, 0-hour work-experience waiver, designated employers, settlement plans, and provincial endorsement.',
    sections: [
      {
        headingEn: 'Employer-driven permanent pathway across New Brunswick, Nova Scotia, PEI, and Newfoundland & Labrador',
        bodyEn:
          'Made permanent after its initial pilot phase, the Atlantic Immigration Program (AIP, canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html) is a federal-provincial economic Permanent Residence pathway operating exclusively across Canada’s four Atlantic provinces: New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland and Labrador.\n\nStructurally, AIP bypasses Express Entry pool draws and Comprehensive Ranking System (CRS) cutoffs: eligibility rests on holding a qualifying job offer from a provincially designated Atlantic employer, completing a free individualized settlement plan, obtaining a provincial endorsement certificate, and meeting stream rules — including an International Graduate work-experience exemption. This guide provides general educational information, not legal or immigration advice — confirm active statutory rules on canada.ca.',
        bullets: [
          'Operates strictly in New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland and Labrador',
          'Employer-driven provincial-endorsement design — zero Express Entry pool draws or CRS points cutoffs',
          'Includes a dedicated International Graduate stream waiving prior post-graduation work-hour minimums',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html',
        ],
      },
      {
        headingEn: 'AIP International Graduate stream: 2-year public credential, 16-month residence, and work-hour exemption',
        bodyEn:
          'While AIP’s skilled-worker streams require prior qualifying paid work hours, the AIP International Graduate stream waives prior work experience for eligible graduates of recognized publicly funded post-secondary institutions located in NB, NS, PEI, or NL (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/eligibility.html, post-secondary-institutions.html).\n\nVerify every statutory condition on IRCC’s eligibility checklist: your degree, diploma, certificate, or trade/apprenticeship credential must take at least two years of full-time study from a recognized Atlantic public institution (excluding distance-dominated or pure ESL/FSL study and restricted return-bond scholarships), you must have physically lived in one of the four Atlantic provinces for a prescribed span (such as at least 16 months during the 24 months before graduating) while holding valid temporary resident permits, and your PR submission must fall within IRCC’s post-graduation window.',
        bullets: [
          'Waives prior work-experience hours for qualifying recent graduates of IRCC-listed recognized Atlantic public institutions',
          'Requires at least a 2-year full-time post-secondary credential (check IRCC’s recognized Atlantic institutions table)',
          'Enforces physical Atlantic-province residence months during study, valid permit history, and a post-graduation filing clock',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/eligibility.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/post-secondary-institutions.html',
        ],
      },
      {
        headingEn: 'Provincially designated Atlantic employers and TEER-aligned full-time job offers',
        bodyEn:
          'Graduating from Memorial University, Dalhousie, UNB, UPEI, NSCC, NBCC, Holland College, or CNA never triggers AIP eligibility on its own: every file requires a formal Offer of Employment to a Foreign National (IMM 0157) from an employer already designated by the provincial government of NB, NS, PEI, or NL (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/job-offer.html).\n\nUnder IRCC job-offer rules, the position must be full-time, non-seasonal, meet eligible National Occupational Classification (NOC TEER) categories (note TEER-dependent CLB/NCLC language minimums and minimum 1-year post-PR offer duration rules on canada.ca), and cannot come from a company largely owned by you or your spouse.',
        bullets: [
          'Verify your prospective employer holds active AIP Designation from NB, NS, PEI, or NL before relying on the route',
          'Offer must be full-time, non-seasonal, documented on IRCC’s official AIP employment form, and in an eligible NOC TEER tier',
          'Match your approved English (CLB) or French (NCLC) language test score to the exact NOC TEER tier of the job offer',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/job-offer.html',
        ],
      },
      {
        headingEn: 'Mandatory Needs Assessment / Settlement Plan and provincial Endorsement Certificate',
        bodyEn:
          'Before any PR dossier goes to IRCC, two sequence-locked steps occur between you, an IRCC-approved immigrant settlement agency, and the provincial government. First, once you receive the designated employer’s job offer, you complete a free Needs Assessment with a designated settlement service provider organization, receiving a tailored Settlement Plan for yourself and accompanying family members.\n\nSecond, you return a copy of that Settlement Plan to your designated employer, who submits the provincial Endorsement Application (and can request a letter supporting an optional 2-year employer-specific AIP work permit if needed while PR processes). Only after the province issues your Certificate of Endorsement can you submit the federal AIP Permanent Residence application to IRCC.',
        bullets: [
          'Step A: Complete a free Settlement Plan with an approved settlement provider organization after receiving the job offer',
          'Step B: Designated employer applies to the Atlantic province for your job-offer Endorsement Certificate',
          'Step C: Submit your complete federal PR package (including Endorsement Certificate, language scores & settlement funds if applicable) to IRCC',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/eligibility.html',
        ],
      },
      {
        headingEn: 'Weighing AIP against Express Entry (CEC) and Atlantic Provincial Nominee streams',
        bodyEn:
          'Because AIP uses provincial endorsement caps rather than CRS score draws, Atlantic graduates holding a qualifying designated-employer offer avoid competing against nationwide Express Entry CRS cutoffs — yet smaller regional job markets and annual provincial endorsement allocations mean employer designation slots can tighten mid-year.\n\nMany Atlantic graduates therefore hold an open Post-Graduation Work Permit (PGWP) after graduation, allowing them to start working immediately for an Atlantic employer (note: applicants already living and working in Canada on a valid work permit are exempt from AIP settlement-fund proof) while keeping both AIP endorsement and 1-year CEC/PNP options open.',
        bullets: [
          'AIP trades nationwide CRS score competition for securing an endorsed offer within provincial designation allocations',
          'Working in Atlantic Canada on a valid PGWP satisfies immediate work authorization and exempts AIP settlement-fund proof',
          'Compare AIP processing and provincial endorsement availability alongside Atlantic PNP and Express Entry streams on canada.ca',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html',
        ],
      },
      {
        headingEn: 'Statutory section-91 representation rules: RCICs, Canadian lawyers, and canada.ca checks',
        bodyEn:
          'Every AIP clause — recognized public campus lists, minimum study years, eligible NOC TEER codes, language test recency (under two years at PR submission), and provincial endorsement pauses — is subject to ministerial updates.\n\nUnder Canada’s Immigration and Refugee Protection Act, only a licensed Regulated Canadian Immigration Consultant (CICC-registered RCIC), a Canadian lawyer/notary in good standing, or an authorized Ontario paralegal may provide paid individualized immigration advice. Verify every rule yourself directly on canada.ca.',
        bullets: [
          'Inspect IRCC’s Recognized Post-Secondary Institutions table before choosing a 2-year Atlantic programme around AIP',
          'Ensure language results (IELTS General/CELPIP/PTE Core or TEF/TCF Canada) are less than 2 years old on PR submission day',
          'Consult only a CICC-licensed RCIC or Canadian immigration lawyer if seeking paid case representation',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/post-secondary-institutions.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Atlantic Immigration Program enter candidates into the Express Entry CRS pool?',
        answerEn:
          'No — AIP operates outside Express Entry without a Comprehensive Ranking System (CRS) points draw, relying instead on a qualifying job offer from a designated Atlantic employer and provincial endorsement (canada.ca).',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html',
        ],
      },
      {
        questionEn: 'Do 1-year graduate certificates qualify for the AIP International Graduate work-experience exemption?',
        answerEn:
          'Under IRCC’s AIP International Graduate eligibility rules (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/eligibility.html), the credential from a recognized Atlantic public institution must take at least two years of full-time studies alongside meeting the physical Atlantic-residence requirement; verify exact stacking/credential rules on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/eligibility.html',
        ],
      },
      {
        questionEn: 'Are private career colleges in Atlantic Canada eligible for the AIP International Graduate stream?',
        answerEn:
          'No — IRCC restricts the International Graduate stream strictly to recognized publicly funded post-secondary institutions listed by province at canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/post-secondary-institutions.html.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/post-secondary-institutions.html',
        ],
      },
      {
        questionEn: 'Who submits the provincial Endorsement Application — the graduate or the Atlantic employer?',
        answerEn:
          'After you complete your free Settlement Plan with an approved settlement provider organization, your designated Atlantic employer submits the Endorsement Application to New Brunswick, Nova Scotia, PEI, or Newfoundland and Labrador; you cannot file for federal AIP PR until the province issues that Endorsement Certificate.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/job-offer.html',
        ],
      },
      {
        questionEn: 'Can I work on my PGWP for an Atlantic employer while waiting for AIP endorsement and PR?',
        answerEn:
          'Yes — graduates holding a valid open Post-Graduation Work Permit routinely work for their designated Atlantic employer while completing the Settlement Plan, provincial endorsement, and federal PR steps (and valid work-permit holders working in Canada are exempt from showing AIP settlement funds).',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/eligibility.html',
        ],
      },
      {
        questionEn: 'Where do I verify whether an Atlantic employer is officially designated under AIP?',
        answerEn:
          'Each of the four Atlantic provincial immigration websites publishes or confirms designated AIP employers, linked directly from IRCC’s Atlantic Immigration Program hub on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html',
        ],
      },
    ],
  },

  'canadian-university-application-timeline': {
    descriptionEn:
      'Month-by-month backward countdown for Fall (September) Canadian university admissions — T-15 prerequisite & test prep, October–January OUAC / provincial portal windows, spring offer waves, PAL/CAQ issuance, and IRCC Study Permit processing buffers.',
    sections: [
      {
        headingEn: 'Synchronising decentralized provincial admission clocks with IRCC visa lead times',
        bodyEn:
          'Planning a September (Fall) start at a Canadian university requires managing two sequential clocks: decentralized university/provincial application cutoffs (where Ontario’s OUAC at ouac.on.ca/, Alberta’s ApplyAlberta, BC’s EducationPlannerBC, and direct institutional portals in Quebec, Nova Scotia, or Manitoba each enforce independent dates) followed immediately by federal IRCC Study Permit processing (canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html).\n\nWork backward 12 to 18 months from September Orientation Week and confirm exact per-faculty timestamps on each university’s official admissions calendar.',
        sourceUrls: [
          'https://www.ouac.on.ca/',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
        ],
      },
      {
        headingEn: 'May–August (12–16 months prior): Grade-12 course selection and language-exam booking',
        bodyEn:
          'Before senior secondary classes begin, audit Grade 12 course registrations against faculty-specific math and lab-science mandates — missing senior Calculus or Physics locks you out of Canadian Engineering and Computer Science faculties regardless of overall GPA.\n\nBook two-year-valid IELTS Academic, ETS TOEFL iBT, Duolingo English Test, PTE Academic, or CAEL sittings over the summer before Grade 12 so potential retakes conclude well ahead of autumn portal openings.',
        bullets: [
          'Audit senior-year subject enrolments (Calculus, Chemistry, Physics, English) against target faculty charts',
          'Map portal routing across shortlisted campuses: OUAC (ouac.on.ca/) for Ontario vs direct/provincial portals elsewhere',
          'Complete IELTS Academic, TOEFL iBT, DET, or CAEL testing 12+ months prior so scores remain valid through intake',
        ],
        sourceUrls: ['https://www.ouac.on.ca/'],
      },
      {
        headingEn: 'September–December (9–12 months prior): portal launch, major entrance awards, and early-consideration rounds',
        bodyEn:
          'Canadian Fall undergraduate portals open between late September and mid-October (including OUAC’s undergraduate launch on ouac.on.ca/, UBC’s early-December Major Entrance Scholarship cutoff, and U of T’s November/December early-consideration and Lester B. Pearson nomination milestones).\n\nCreate portal accounts in October, request school counsellor predicted/interim grade uploads, and draft required supplementary profiles (such as Waterloo Admission Information Forms, UBC Personal Profiles, or video Kira Talent responses) weeks ahead of winter peak server traffic.',
        sourceUrls: ['https://www.ouac.on.ca/'],
      },
      {
        headingEn: 'January–March (6–8 months prior): firm OUAC/institutional cutoffs and mid-year transcript feeds',
        bodyEn:
          'Peak equal-consideration deadlines cluster tightly between mid-January and March 1 across U15 and comprehensive Canadian campuses (for instance OUAC’s mid-January Ontario high-school benchmark and January/February international faculty cutoffs at Toronto, UBC, McGill, and Waterloo), followed two to four weeks later by hard supplementary-application and mid-year Grade 12 transcript upload deadlines.\n\nDistinguish clearly between the initial fee-paid form cutoff and the supporting-document receipt cutoff inside each university’s applicant portal.',
        sourceUrls: ['https://www.ouac.on.ca/'],
      },
      {
        headingEn: 'March–August (0–6 months prior): conditional offers, PAL/CAQ issuance, and IRCC Study Permit queue',
        bodyEn:
          'Canadian universities release rolling conditional offers from winter through May based on mid-year/predicted senior marks, requiring deposit acceptance by May 1 or early June. Immediately upon accepting an offer, secure your DLI-validated Letter of Acceptance plus your Provincial Attestation Letter (PAL) — or Certificat d’acceptation du Québec (CAQ) for Montreal/Quebec campuses — and lodge your online IRCC Study Permit dossier (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html).\n\nCheck live country-by-country visa queues at canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html so biometrics and upfront panel-physician medicals clear before August flights. This guide provides general educational information, not legal or immigration advice — verify active dates and IRCC processing rules on official sources.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do Ontario’s OUAC and major Canadian universities open applications for next September?',
        answerEn:
          'Most Canadian Fall undergraduate portals — including OUAC (ouac.on.ca/) — open between late September and October, roughly 11 months before classes start, with major scholarship and early-consideration cutoffs arriving as early as November and December.',
        sourceUrls: ['https://www.ouac.on.ca/'],
      },
      {
        questionEn: 'Why is there a gap between the application deadline and the document deadline at Canadian universities?',
        answerEn:
          'Universities commonly close paid portal submissions in January or February, then grant a separate published window (often 2–4 weeks later) for mid-year transcripts, English test agency transmissions, and supplementary video/essay forms to arrive.',
        sourceUrls: ['https://www.ouac.on.ca/'],
      },
      {
        questionEn: 'Are Winter (January) or Spring (May) intakes as broad as Fall (September) at Canadian universities?',
        answerEn:
          'No — September (Fall) is the primary academic entry point across nearly all Canadian bachelor’s and research master’s faculties, whereas January (Winter) and May intakes cover a narrower subset of arts/science majors and public-college diplomas.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        questionEn: 'How much buffer should international students leave for IRCC Study Permit processing?',
        answerEn:
          'Check live country-specific weekly estimates on canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html and lodge your Study Permit immediately upon receiving your Letter of Acceptance and PAL (or Quebec CAQ), typically 3–5 months ahead of September travel.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html',
        ],
      },
    ],
  },

  'waterloo-co-op-model-explained': {
    descriptionEn:
      'University of Waterloo co-operative education architecture (uwaterloo.ca) — 4-month study/work sequence streams (4 to 6 paid work terms), WaterlooWorks rank-and-match algorithm, PD professional-development courses, co-op fees, and IRCC co-op work permits.',
    sections: [
      {
        headingEn: 'Four-month alternating trimester rhythm across Waterloo’s six faculties',
        bodyEn:
          'Operated continuously on a year-round three-term calendar (Fall September–December, Winter January–April, Spring May–August), the University of Waterloo’s co-operative education system (uwaterloo.ca/co-operative-education/) integrates four-month full-time paid employment blocks directly inside Honours Bachelor curricula across Engineering, Mathematics/Computer Science, Science, Health, Environment, and Arts.\n\nInstead of treating internships as optional summer add-ons, co-op students graduate after roughly four-and-two-thirds to five calendar years having completed four to six evaluated four-month work terms alongside eight full academic study terms.',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/'],
      },
      {
        headingEn: 'Study/work sequence streams (such as 4-Stream vs 8-Stream) and work-term credit requirements',
        bodyEn:
          'To keep employer hiring active across all twelve months of the year, Waterloo divides incoming cohorts into staggered study/work sequences — for example in Engineering, 4-Stream students embark on their first four-month work term right after Term 1A (January of Year 1), whereas 8-Stream students complete 1A and 1B consecutively on campus before working in May–August.\n\nMaintaining co-op degree standing requires passing a prescribed minimum count of four-month work terms (for example five of six scheduled work terms in Engineering), completing online Professional Development (PD) modules during work terms, and earning satisfactory employer performance evaluations.',
        bullets: [
          'Year-round 4-month term rotation (Fall, Winter, Spring) staggered by assigned faculty sequence stream',
          'Full-time paid 12-to-16-week employment blocks audited toward formal co-op degree graduation requirements',
          'Extends total degree duration to ~4.7–5 years while spacing study terms across paid earning periods',
          'Includes per-term Waterloo co-op administrative fees and online WatPD professional-development modules',
        ],
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/'],
      },
      {
        headingEn: 'Inside WaterlooWorks: Cycles 1/2/Continuous recruitment and the Rank-and-Match algorithm',
        bodyEn:
          'During the academic term immediately preceding each scheduled work term, students recruit through WaterlooWorks (uwaterloo.ca/co-operative-education/waterlooworks-student-help). Employers post thousands of vetted four-month roles across Cycle 1, Cycle 2, and subsequent Continuous rounds; students upload tailored application packages (subject to cycle application caps), attend virtual or Tatham Centre interviews, and enter Waterloo’s two-sided Rank-and-Match phase.\n\nEmployers rank interviewed candidates from 1 (Offer) to 10, students submit corresponding 1-to-10 job rankings (with limited "Not Interested" tolerances per cycle), and WaterlooWorks computes the lowest-combined-sum match — or students arrange a credit-approved external job (Arrange Your Own Job / AYOJ).',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/waterlooworks-student-help'],
      },
      {
        headingEn: 'Direct-entry co-op admissions (Engineering) versus Year-1 grade-gated entry, and market realism',
        bodyEn:
          'Access rules differ by Waterloo faculty: every undergraduate admitted to Waterloo Engineering or Accounting & Financial Management enters co-op mandatorily on Day 1, whereas Mathematics, Computer Science, Science, and Arts offer both direct co-op admission codes and limited regular-to-co-op transfer slots based on Year-1 averages.\n\nCrucially, admission to a Waterloo co-op program grants access to WaterlooWorks and co-op advisors — it never promises placement in any given macroeconomic cycle, especially on a student’s very first junior work term.',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/'],
      },
      {
        headingEn: 'IRCC Co-op Work Permit authorization for international Waterloo students',
        bodyEn:
          'Non-Canadian undergraduates enrolled in a Waterloo co-op degree cannot work full-time on a standard study permit alone: they must hold a valid federal IRCC Co-op / Intern Work Permit (fee-exempt, issued alongside or after the Study Permit using Waterloo’s official co-op requirement letter under canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html) BEFORE starting Day 1 of any Canadian co-op work term (and cross-border US tech co-op terms separately require US J-1 exchange-visitor sponsorship).\n\nNote also that full-time student co-op months inside Canada do not count toward Express Entry Canadian Experience Class (CEC) skilled-work minimums later. This guide provides general educational information, not immigration or financial advice — confirm active IRCC co-op work-permit rules on canada.ca and co-op sequence rules on uwaterloo.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html',
          'https://uwaterloo.ca/co-operative-education/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does entering a University of Waterloo co-op degree assure a paid job every work term?',
        answerEn:
          'No — WaterlooWorks (uwaterloo.ca/co-operative-education/waterlooworks-student-help) provides exclusive employer postings, interview scheduling, and advisor support, but students still compete in real employer interviews and matching cycles each term.',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/waterlooworks-student-help'],
      },
      {
        questionEn: 'How are wages set during Waterloo four-month co-op work terms?',
        answerEn:
          'Employers set compensation competitively by industry, seniority (Work Term 1 vs Work Term 6), and geography; Waterloo publishes historical hourly co-op earnings surveys by faculty on uwaterloo.ca/co-operative-education/ for budgeting reference only.',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/'],
      },
      {
        questionEn: 'How does the WaterlooWorks Rank-and-Match algorithm pair students and employers?',
        answerEn:
          'Following cycle interviews, employers rank selected interviewees 1 (Offer) through 10 and students rank interviewed roles 1 through 10 inside WaterlooWorks; the algorithm matches pairs with the lowest combined rank sum.',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/waterlooworks-student-help'],
      },
      {
        questionEn: 'Why does a Waterloo co-op Honours Bachelor degree span nearly five calendar years?',
        answerEn:
          'Integrating four to six 4-month full-time work terms between eight 4-month academic study terms eliminates unpaid summer breaks and stretches graduation across roughly 4.7 to 5 years.',
        sourceUrls: ['https://uwaterloo.ca/co-operative-education/'],
      },
      {
        questionEn: 'What federal permit must international Waterloo co-op students hold before their first work term?',
        answerEn:
          'International co-op students must apply for and hold an IRCC Co-op Work Permit (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html) supported by Waterloo’s official co-op letter prior to starting any Canadian co-op placement.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html'],
      },
    ],
  },

  'canadian-experience-class-for-recent-graduates': {
    descriptionEn:
      'Transitioning from an IRCC Post-Graduation Work Permit (PGWP) to Express Entry’s Canadian Experience Class (CEC, canada.ca) — NOC TEER 0/1/2/3 hour calculation (1,560 hours / 30 hrs-per-week cap), student/co-op/self-employment exclusions, CLB 7 vs CLB 5 floors, and CRS draws.',
    sections: [
      {
        headingEn: 'Role of the Canadian Experience Class (CEC) inside Express Entry for PGWP holders',
        bodyEn:
          'Managed electronically inside Immigration, Refugees and Citizenship Canada’s Express Entry system (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html), the Canadian Experience Class (CEC) is the federal economic Permanent Residence stream built specifically for temporary foreign workers and international graduates who have accrued authorized skilled employment inside Canada (outside intent to reside in Quebec, which administers separate Québec immigration streams).\n\nFor international students graduating from a PGWP-eligible Designated Learning Institution, an open Post-Graduation Work Permit (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html) is the primary vehicle used to accumulate those qualifying Canadian hours. This guide provides general educational information, not legal or immigration advice — verify active statutory criteria on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html',
        ],
      },
      {
        headingEn: 'Counting qualifying PGWP hours: NOC TEER 0–3, 36-month lookback, and the 30-hour weekly cap',
        bodyEn:
          'Under IRCC’s CEC statutory baseline (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html), candidates accumulate at least one year of skilled, paid work experience in Canada (1,560 hours total) within the 36 months preceding application, performed across one or more occupations classified in National Occupational Classification (NOC) TEER 0, TEER 1, TEER 2, or TEER 3.\n\nPay close attention to IRCC’s hour-counting arithmetic: working more than 30 hours in a single week (for example 45 hours/week or two concurrent jobs) CANNOT compress the 12-month calendar requirement — IRCC caps creditable credit at 30 hours per week (meaning 52 weeks at 30+ hours/week = 1,560 hours, or equivalent part-time weeks such as 104 weeks at 15 hours/week). Hours worked on maintained status after submitting your PGWP application online (provided you held valid off-campus work authorization when applying) can begin accruing once your job duties match TEER 0–3; verify exact start-date rules on canada.ca.',
        bullets: [
          'Occupation must fall inside NOC 2021 TEER 0, TEER 1, TEER 2, or TEER 3 based on lead statement and core duties',
          'Requires 1,560 cumulative paid hours within the 36-month lookback window, capped strictly at 30 creditable hours/week',
          'Work must be performed physically in Canada with valid temporary resident work authorization (such as PGWP)',
          'Combines wages or earned commission across one or multiple consecutive/part-time employers',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html',
        ],
      },
      {
        headingEn: 'Hard CEC statutory exclusions: full-time student co-op terms, self-employment, and unauthorized work',
        bodyEn:
          'Three categories of Canadian work experience trip up recent graduates repeatedly on CEC files because IRCC excludes them from the 1,560-hour CEC minimum even when taxes were paid on T4/T4A slips (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html):',
        bullets: [
          'Full-time student periods — zero hours worked while enrolled as a full-time student in Canada (including paid co-op work terms, summer breaks between study terms, and on-campus RA/TA roles) count toward CEC eligibility',
          'Self-employment / independent contracting — invoicing clients as an independent contractor or business owner (rather than an employee receiving employer-deducted payroll) is excluded from CEC qualifying experience',
          'Unpaid internships & TEER 4/5 roles — volunteer placements, unpaid clinical practicums, and entry-level roles classified in NOC TEER 4 or TEER 5 do not count',
          'Unauthorized work or intent to reside in Quebec — working beyond permit conditions voids credit, and CEC requires planning to live outside Quebec',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
        ],
      },
      {
        headingEn: 'CLB/NCLC language floors by TEER tier versus Express Entry CRS draw cutoffs',
        bodyEn:
          'CEC enforces two-tier minimum official-language scores verified through an IRCC-approved general test less than two years old (CELPIP-General, IELTS General Training — NOT IELTS Academic — or PTE Core for English; TEF Canada or TCF Canada for French): CLB/NCLC 7 across all four abilities for NOC TEER 0 or TEER 1 experience, and CLB/NCLC 5 across all four abilities for NOC TEER 2 or TEER 3 experience.\n\nCrucially, clearing CEC eligibility merely admits your profile into the Express Entry pool (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html). Receiving an Invitation to Apply (ITA) requires beating the Comprehensive Ranking System (CRS) cutoff of an active CEC, general, French-proficiency, or category-based (healthcare, STEM, trades, education) ministerial round of invitations — note also that CEC candidates are exempt from IRCC Express Entry proof-of-settlement-funds rules.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
        ],
      },
      {
        headingEn: 'Building an audit-ready PGWP reference-letter and CRA payroll trail from Day 1',
        bodyEn:
          'IRCC officers adjudicate NOC TEER classification from detailed employer reference letters printed on company letterhead — never from a job title alone. From your first month on a PGWP, archive bi-weekly pay stubs, T4 slips, CRA Notices of Assessment, and ensure every departing/current supervisor signs an IRCC-compliant letter listing exact job duties, weekly hours, annual salary + benefits, and exact start/end dates.\n\nVerify current PGWP field-of-study/language rules, CEC rules, and recent CRS round cutoffs directly on canada.ca.',
        bullets: [
          'Verify your PGWP role’s actual daily duties match at least most main duties of a NOC TEER 0, 1, 2, or 3 code',
          'Track calendar weeks at <= 30 creditable hours/week starting only AFTER full-time studies ended and PGWP work authorization began',
          'Sit an IRCC-approved immigration test (CELPIP-General, IELTS General Training, PTE Core, TEF/TCF Canada — academic admission IELTS is refused)',
          'Collect detailed letterhead reference letters, T4s, CRA Notices of Assessment, and pay stubs for every qualifying job',
          'Monitor Express Entry CRS draws and NCLC 7 French or category-based draw boosts on canada.ca',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can working 45 hours a week on my PGWP let me reach CEC eligibility in 9 months instead of 12?',
        answerEn:
          'No — IRCC caps creditable full-time work at 30 hours per week when calculating the 1,560-hour (12-month) Canadian Experience Class minimum, so working overtime above 30 hours/week does not shorten the 52-week span (canada.ca).',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
        ],
      },
      {
        questionEn: 'Do my four paid university co-op work terms count toward the 1,560 hours for CEC?',
        answerEn:
          'No — under statutory CEC rules on canada.ca, any Canadian work experience accrued while you were enrolled as a full-time student (including paid co-op placements and on-campus RA/TA work) is excluded from CEC qualifying hours.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
        ],
      },
      {
        questionEn: 'Why did my freelance T4A contractor work on an open PGWP fail to count for CEC?',
        answerEn:
          'IRCC explicitly excludes self-employed / independent-contractor periods from Canadian Experience Class work hours — qualifying hours normally require an employer-employee relationship evidenced by payroll T4 deductions and employer reference letters.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
        ],
      },
      {
        questionEn: 'Can I reuse the IELTS Academic test I used for university admission on my CEC Express Entry profile?',
        answerEn:
          'No — IRCC refuses IELTS Academic for Express Entry; you must take an approved immigration edition (IELTS General Training, CELPIP-General, PTE Core, TEF Canada, or TCF Canada) dated within two years of PR submission.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html',
        ],
      },
      {
        questionEn: 'Do CEC candidates need to show IRCC Express Entry proof of settlement funds?',
        answerEn:
          'Candidates invited to apply specifically under the Canadian Experience Class stream are exempt from Express Entry’s liquid settlement-funds requirement (unlike unarranged-employment FSWP/FSTP files); confirm active rules on canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
        ],
      },
    ],
  },

  'how-canadian-university-admissions-work': {
    descriptionEn:
      'Mechanics of Canadian university admissions — constitutional provincial jurisdiction (OUAC vs EducationPlannerBC / ApplyAlberta / direct Quebec portals), Top-5/Top-6 Grade-12 subject averages without SAT/ACT, supplementary profiles, and IRCC DLI handoff.',
    sections: [
      {
        headingEn: 'Constitutional provincial autonomy and clearinghouse versus direct-portal routing',
        bodyEn:
          'Under Section 93 of Canada’s Constitution Act, higher education sits exclusively under provincial and territorial jurisdiction — there is no federal Canadian Ministry of Education and no nationwide equivalent of the UK’s UCAS or the US Common Application (educanada.ca/index.aspx?lang=eng). Consequently, application infrastructure reflects the province where each campus is chartered.\n\nOntario’s 20+ public universities coordinate undergraduate intake through the Ontario Universities’ Application Centre (ouac.on.ca/), Alberta institutions share ApplyAlberta biographical intake, British Columbia coordinates through EducationPlannerBC (alongside direct institutional portals such as UBC’s), while McGill in Quebec and Atlantic/Prairie campuses operate standalone direct portals.',
        sourceUrls: [
          'https://www.educanada.ca/index.aspx?lang=eng',
          'https://www.ouac.on.ca/',
        ],
      },
      {
        headingEn: 'Top-5 / Top-6 senior prerequisite grade formulas versus US holistic SAT/essay review',
        bodyEn:
          'For the vast majority of Canadian bachelor’s cohorts, undergraduate selection is predominantly quantitative and subject-specific rather than US-style four-year cumulative GPA + SAT/ACT + alumni-interview holistic review. Registrars calculate an admission average across your top five or top six senior-year academic courses (for example Ontario 4U/4M equivalents, BC Grade 12, Alberta 30-level, A-Levels, IB Diploma points, or CBSE/ISC Class XII), locking mandatory faculty prerequisites into that calculation first.\n\nStandardized SAT or ACT exams are neither required nor used for Canadian domestic or non-US international curricula (applying primarily when evaluating US high-school transcripts under each campus’s current US testing policy).',
        bullets: [
          'Selection centres on a calculated Top-5 or Top-6 senior-year average anchored in mandatory prerequisite courses',
          'SAT and ACT are unnecessary outside US high-school curriculum evaluations',
          'High-demand Engineering, Computer Science, Commerce, Health Sciences, and Fine Arts add supplementary profiles, Kira Talent videos, or portfolios',
        ],
        sourceUrls: [
          'https://www.educanada.ca/index.aspx?lang=eng',
          'https://www.ouac.on.ca/',
        ],
      },
      {
        headingEn: 'Faculty-level intake caps, alternate-offer routing, and Graduate supervisor-led admissions',
        bodyEn:
          'Canadian universities admit undergraduates into specific faculties or direct-entry majors with separate seat ceilings — meaning Computer Science or Nursing at the University of Toronto, UBC, or McGill carries a vastly higher competitive cutoff than general Humanities or Physical Sciences on the very same campus (and committees frequently issue an alternate-program offer when your average clears a related stream).\n\nAt Master’s and PhD tier, evaluation shifts entirely to individual university Schools of Graduate Studies: thesis-based MSc/MA/PhD admission commonly hinges on upper-year (final 2 years) honours GPA, faculty references, and securing a funded research supervisor alignment.',
        sourceUrls: ['https://www.educanada.ca/index.aspx?lang=eng'],
      },
      {
        headingEn: 'Foreign-board equivalency charts, two-year ELP testing, and federal IRCC separation',
        bodyEn:
          'Overseas applicants are evaluated directly against country-by-country credential charts published by each Canadian registrar (avoiding third-party WES evaluations for standard direct-from-high-school bachelor’s entry unless specifically requested for post-secondary transfer credits), paired with two-year-valid IELTS Academic, ETS TOEFL iBT, CAEL, PTE Academic, or Duolingo English Test scores (or TEF/TCF/DELF French proof at Francophone universities).\n\nOnce an admission offer is accepted, cross-border entry for courses exceeding six months shifts from provincial education rules to federal Immigration, Refugees and Citizenship Canada (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html). This guide provides general educational information, not legal or immigration advice — verify active PAL/CAQ and Study Permit rules on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
          'https://www.educanada.ca/index.aspx?lang=eng',
        ],
      },
      {
        headingEn: 'Conditional offer maintenance conditions and final summer transcript verification',
        bodyEn:
          'Because most Fall offers issue between January and May while Grade 12 (or final bachelor’s semester) is still underway, Canadian admission letters are conditional: your letter states the exact final subject minimums and graduation proof that your exam board or registrar must transmit directly by July or August.\n\nA sharp senior-year grade drop below the stated conditional maintenance floor allows the faculty to rescind or redirect the offer — monitor your campus applicant portal through final registration.',
        sourceUrls: ['https://www.ouac.on.ca/', 'https://www.educanada.ca/index.aspx?lang=eng'],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Ontario universities use OUAC while McGill and UBC use separate application systems?',
        answerEn:
          'Higher education in Canada is governed separately by each province (educanada.ca): Ontario universities share the OUAC clearinghouse (ouac.on.ca/), whereas Quebec (McGill), British Columbia (UBC / EducationPlannerBC), Alberta (ApplyAlberta), and Atlantic/Prairie provinces run distinct provincial or institutional portals.',
        sourceUrls: ['https://www.educanada.ca/index.aspx?lang=eng', 'https://www.ouac.on.ca/'],
      },
      {
        questionEn: 'Do international applicants outside US curricula need to sit the SAT for Canadian universities?',
        answerEn:
          'No — Canadian registrars map national boards (such as A-Levels, IB, CBSE/ISC, Baccalauréat, or WAEC) directly against Grade-12 subject prerequisites and Top-5/Top-6 averages without SAT/ACT scores.',
        sourceUrls: ['https://www.educanada.ca/index.aspx?lang=eng'],
      },
      {
        questionEn: 'How do Canadian universities treat Grade 9 and Grade 10 marks compared with Grade 12 marks?',
        answerEn:
          'Unlike four-year US cumulative high-school GPAs, Canadian undergraduate admissions weight Grade 12 (and Grade 11 for early-round predictions) prerequisite and top academic courses almost exclusively.',
        sourceUrls: ['https://www.ouac.on.ca/', 'https://www.educanada.ca/index.aspx?lang=eng'],
      },
      {
        questionEn: 'Which government level handles my Study Permit once a provincial university admits me?',
        answerEn:
          'While provinces charter universities, international Study Permits are adjudicated exclusively at the federal level by IRCC (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html), alongside a Provincial Attestation Letter (or Quebec CAQ) where applicable.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
    ],
  },

  'roadmap-to-study-in-canada-from-india': {
    descriptionEn:
      'End-to-end execution checklist for applicants in India targeting Canadian DLIs — CBSE/ISC Class XII math prerequisites, post-SDS regular IRCC Study Permit filing (canada.ca), GIC & education-loan solvency proofs, PAL/CAQ letters, VFS India biometrics, and PGWP CIP checks.',
    sections: [
      {
        headingEn: 'Sequencing Indian board / degree calendars with post-SDS IRCC Study Permit rules',
        bodyEn:
          'Applicants applying from India to Canadian universities (such as Toronto, UBC, McGill, and Waterloo) or public polytechnics/colleges must align Indian academic release dates (CBSE/CISCE Class XII May results or semester-8 B.Tech/B.Com transcripts) with federal Canadian immigration changes — notably IRCC’s closure of the former expedited Student Direct Stream (SDS), meaning all applicants in India now submit through the standard IRCC Study Permit queue (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html).\n\nThis guide provides general educational information, not immigration, financial, or legal advice — verify active PAL/TAL rules, financial thresholds, and processing queues directly on canada.ca before acting.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html',
        ],
      },
      {
        headingEn: 'Milestone 1 — Audit DLI numbers, PGWP CIP field rules, and CBSE/ISC subject prerequisites',
        bodyEn:
          'Twelve to fifteen months before your target September (or January) intake, verify every shortlisted institution on IRCC’s Designated Learning Institutions register (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html). Pay special attention to IRCC’s Post-Graduation Work Permit (PGWP) reforms: while bachelor’s, master’s, and doctoral university graduates remain PGWP-eligible across disciplines (subject to language-test CLB floors at PGWP filing), non-degree public-college diploma and graduate-certificate entrants must verify that their programme’s Classification of Instructional Programs (CIP) code qualifies on IRCC’s eligible field-of-study list (and note public-private curriculum-licensing exclusions).\n\nFor Class XII CBSE/ISC/state-board STEM or Commerce applicants, verify that Class XII Standard/Core Mathematics is retained on your board registration — dropping Class XII Maths bars entry to nearly all Canadian Engineering, CS, and BCom faculties.',
        bullets: [
          'Confirm active DLI designation AND current PGWP CIP-code eligibility (especially for non-degree college diplomas/grad certs) on canada.ca',
          'Verify Class XII Mathematics/Physics/Chemistry or four-year vs three-year Indian bachelor’s rules on each university’s India equivalency page',
          'Attribute any external league-table comparison explicitly to QS, Times Higher Education, or Maclean’s',
        ],
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        headingEn: 'Milestone 2 — Two-year English tests (center vs online) and 5-year GRE/GMAT requirements',
        bodyEn:
          'Sit your language proficiency assessment nine to twelve months ahead of intake. Major Canadian research campuses accept test-centre IELTS Academic, ETS TOEFL iBT, Pearson PTE Academic, CAEL, or (on designated undergraduate faculties) Duolingo English Test — all carrying a two-year validity window — though verify carefully before booking Duolingo or at-home tests, as select Ontario colleges and graduate departments restrict India-origin files to in-person IELTS/TOEFL/PTE sittings.\n\nApplicants targeting research MSc/MASc, Master of Management, or MBA degrees check whether five-year-valid GRE General or GMAT Focus scores are required or waived.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        headingEn: 'Milestone 3 — Lodging OUAC / direct dossiers with Class X, XI, and predicted Class XII marks',
        bodyEn:
          'Because Indian Class XII board results publish in May whereas major Canadian Fall portals close between December and February, undergraduate applicants from India apply using certified Class X board mark sheets, Class XI final transcripts, and school-issued Class XII mid-year / pre-board predicted scores (plus DigiLocker / CBSE board verification instructions after May declaration).\n\nPostgraduate applicants upload semester-by-semester university mark sheets, provisional/final degree certificates, academic references, and research statements, securing an official Letter of Acceptance (which the DLI validates electronically inside IRCC’s LOA verification portal).',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        headingEn: 'Milestone 4 — PAL/TAL (or Quebec CAQ), first-year tuition receipts, GICs, and bank solvency',
        bodyEn:
          'After remitting the required tuition deposit to your admitting DLI, obtain your Provincial or Territorial Attestation Letter (PAL/TAL) — or Certificat d’acceptation du Québec (CAQ) from MIFI for Montreal/Quebec institutions — unless you fall under an explicit IRCC PAL exemption (check current Master’s/PhD PAL rules on canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html, as federal intake-cap rules evolved to bring graduate students under PAL allocations).\n\nAssemble comprehensive IRCC financial evidence covering Year-1 tuition plus IRCC’s indexed annual cost-of-living floor (higher inside Quebec under MIFI scales): although the former SDS stream ended, a Guaranteed Investment Certificate (GIC) from a participating Canadian financial institution, official DLI tuition-payment receipts, sanctioned Indian scheduled-bank education-loan disbursement letters, and four-month family bank histories remain widely used evidentiary pillars on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html',
        ],
      },
      {
        headingEn: 'Milestone 5 — Online IRCC portal filing in India, VFS biometrics, panel medicals, and POE arrival',
        bodyEn:
          'Lodge your complete online Study Permit package via the IRCC portal (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html) three to five months before classes begin, book your Biometrics Instruction Letter appointment at VFS Global Canada Visa Application Centres across India, and complete an upfront immigration medical examination with an IRCC-designated Panel Physician.\n\nUpon approval, IRCC requests your passport for Temporary Resident Visa (TRV) counterfoil stamping and issues your Port of Entry (POE) Letter of Introduction — your actual Study Permit document prints at the Canadian airport CBSA desk upon landing with your updated LOA, PAL/CAQ, and financial proofs.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is IRCC’s Student Direct Stream (SDS) still operating for Study Permit applicants in India?',
        answerEn:
          'IRCC closed the Student Direct Stream (SDS), so all applicants in India now apply through the standard online IRCC Study Permit stream (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html), though Canadian GICs and prepaid tuition receipts remain accepted forms of financial proof.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html',
        ],
      },
      {
        questionEn: 'How do CBSE or ISC students in India apply by January when Class XII board results come out in May?',
        answerEn:
          'Canadian universities evaluate Class X board certificates, Class XI final school mark sheets, and school-certified Class XII predicted/mid-year scores to issue conditional offers, verified later against official May board results.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        questionEn: 'Why must Indian applicants choosing a Canadian public-college diploma check CIP codes first?',
        answerEn:
          'Under IRCC’s updated Post-Graduation Work Permit (PGWP) rules on canada.ca, non-degree college graduates generally qualify for a PGWP only if their programme’s CIP code maps to an eligible labour-shortage field of study AND they meet CLB/NCLC language thresholds at graduation.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        questionEn: 'Where is my physical Canadian Study Permit issued after VFS India returns my stamped passport?',
        answerEn:
          'The sticker placed in your Indian passport is the entry Temporary Resident Visa (TRV); CBSA officers print your actual Study Permit at your first Canadian airport Port of Entry upon inspecting your POE Letter of Introduction, valid LOA, PAL/CAQ, and financial documents.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html',
        ],
      },
    ],
  },

  'community-colleges-in-canada-explained': {
    descriptionEn:
      'Public colleges, polytechnics, and CEGEPs in Canada (Seneca, George Brown, Sheridan, Conestoga, KPU, SAIT, NAIT) — 1-year certificates, 2/3-year diplomas, 4-year applied bachelor’s & Ontario Graduate Certificates, DLI verification, and IRCC PGWP CIP rules.',
    sections: [
      {
        headingEn: 'Public polytechnics, provincial colleges, and Quebec CEGEPs versus private career colleges',
        bodyEn:
          'In Canadian post-secondary terminology, "colleges" and polytechnic institutes — such as Ontario’s Colleges of Applied Arts and Technology (Seneca Polytechnic, George Brown Polytechnic, Sheridan College, Conestoga College), Alberta’s polytechnics (SAIT in Calgary, NAIT in Edmonton), British Columbia’s polytechnic/regional colleges (BCIT, Kwantlen Polytechnic University), and Quebec’s public CEGEPs — are publicly chartered institutions focused on industry-embedded labs, studios, skilled trades, and applied technology.\n\nCrucially for international applicants, distinguish publicly funded provincial colleges/polytechnics from private career colleges (and public-private curriculum-licensing partner campuses) using IRCC’s Designated Learning Institutions register at canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
        ],
      },
      {
        headingEn: 'Four applied credential tiers: Certificates, Diplomas, Honours Applied Degrees, and Grad Certificates',
        bodyEn:
          'Canadian public colleges and polytechnics confer four distinct statutory credential tiers (exact nomenclature varies slightly across Ontario, Alberta, BC, and Quebec):',
        bullets: [
          'Post-secondary Certificate (typically 1 academic year / 2 semesters) — foundational technical, pre-health, or trades readiness',
          'Diploma (2 years / 4 semesters) & Advanced Diploma (3 years / 6 semesters in Ontario) — hands-on engineering technology, nursing/practical nursing, hospitality, business, or media production',
          'Four-year Honours Bachelor / Applied Bachelor’s Degree — full degree-level curricula (such as Sheridan Animation, Seneca/George Brown/Conestoga/SAIT/KPU bachelor’s degrees) combining Honours rigour with mandatory co-op terms',
          'Ontario College Graduate Certificate / Post-Diploma Certificate (1–2 years) — specialized post-bachelor technical credentials in cybersecurity, supply chain, regulatory affairs, or project management',
        ],
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        headingEn: '2+2 block-transfer articulation agreements (ONTransfer, BCCAT, ACAT) into research universities',
        bodyEn:
          'Public colleges and research universities in Canada connect via formal provincial credit-transfer registries — ONTransfer in Ontario, the BC Transfer System (BCCAT) in British Columbia, and Transfer Alberta (ACAT) in Alberta. Under signed 2+2 or 3+2 block-transfer agreements, a student completing a two- or three-year public-college diploma above a specified GPA threshold (for example 75%+ / 3.0+) can articulate directly into Year 3 of a partner university’s bachelor’s degree.\n\nNever assume ad-hoc transfer credit: inspect the exact bilateral articulation contract and required bridge courses on the provincial transfer portal before matriculating.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        headingEn: 'Auditing DLI numbers, public-private exclusions, and IRCC CIP-code PGWP rules before applying',
        bodyEn:
          'Two statutory checks on canada.ca are non-negotiable for international college applicants. First, search the exact campus on IRCC’s DLI list (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html): holding a DLI number permits Study Permit sponsorship (alongside a Provincial Attestation Letter / PAL), yet many private career colleges — and public-college programmes delivered at private partner campuses under curriculum-licensing arrangements — are explicitly ineligible for a Post-Graduation Work Permit (PGWP).\n\nSecond, under IRCC’s overhauled PGWP framework, non-degree college certificate/diploma/graduate-certificate entrants generally qualify for a PGWP ONLY when their programme’s 6-digit CIP code maps to an IRCC-approved national shortage field (whereas 4-year bachelor’s degrees conferred by eligible public colleges/polytechnics follow degree-level PGWP rules, subject to CLB/NCLC language exams). This guide provides general educational information, not legal or immigration advice — verify live DLI and PGWP CIP tables on canada.ca.',
        bullets: [
          'Verify both active DLI status AND the PGWP-eligible column on IRCC’s official DLI register (canada.ca)',
          'Avoid unverified private-college curriculum-licensing campuses that carry PGWP exclusions under IRCC rules',
          'For non-degree diplomas and graduate certificates, confirm your exact 6-digit CIP code qualifies under current IRCC PGWP field-of-study rules',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
        ],
      },
      {
        headingEn: 'Choosing between a public polytechnic/college credential and a research university degree',
        bodyEn:
          'Select an Ontario, BC, or Alberta public polytechnic/college when your objective is small studio/shop cohorts (25–40 students rather than 400-seat lecture halls), applied CAD/CNC/clinical simulation labs, lower annual CAD tuition than U15 research faculties, or an Honours Applied Bachelor’s / CIP-aligned technical specialization.\n\nConversely, select a research university when you target graduate thesis MSc/PhD admission, medical/law school pipelines, or degree-unrestricted PGWP rules — verifying every fee schedule, OCAS/ApplyAlberta/EducationPlannerBC cutoff, and ELP test rule (including NAIT’s MET option or college-specific Duolingo policies) directly on each institution’s official portal.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Canadian public polytechnics like Seneca, Sheridan, BCIT, or SAIT differ from US community colleges?',
        answerEn:
          'Beyond 2-year associate/transfer diplomas, Canadian public polytechnics and colleges award 3-year advanced diplomas, 1-year post-bachelor graduate certificates, and full 4-year Honours Bachelor’s degrees in applied technology, design, business, and health.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        questionEn: 'Where do I verify formal 2+2 college-to-university credit transfer in Ontario, BC, or Alberta?',
        answerEn:
          'Check the official provincial transfer databases (ONTransfer in Ontario, BCCAT in British Columbia, and Transfer Alberta) plus the exact receiving university’s articulation agreement page for minimum GPA and course-match conditions.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        questionEn: 'Does every Designated Learning Institution (DLI) college in Canada qualify graduates for a PGWP?',
        answerEn:
          'No — many private career colleges hold a DLI number for Study Permits without offering PGWP-eligible programmes, and public-college non-degree diplomas must also satisfy IRCC’s CIP field-of-study and language rules; inspect IRCC’s DLI table at canada.ca before applying.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
        ],
      },
      {
        questionEn: 'Do 4-year Bachelor’s degrees awarded by Canadian public polytechnics follow degree or diploma PGWP rules?',
        answerEn:
          'IRCC distinguishes bachelor’s, master’s, and doctoral degrees from non-degree college diplomas in its PGWP field-of-study framework (while enforcing statutory CLB/NCLC language floors); verify how your exact credential level is classified on canada.ca prior to enrolment.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
        ],
      },
    ],
  },

  'best-provinces-to-study-in-canada': {
    descriptionEn:
      'Comparing Canada’s 10 provinces for university and college study — Ontario & BC research clusters vs Prairie & Atlantic tuition/housing differentials, Quebec MIFI CAQ & French context (quebec.ca), provincial health cover, and federal IRCC PAL caps (canada.ca).',
    sections: [
      {
        headingEn: 'Evaluating Canada’s ten provincial higher-education systems on objective trade-offs',
        bodyEn:
          'Because Canada delegates post-secondary charters, tuition frameworks, student health insurance, and Provincial Attestation Letter (PAL) allocations individually across its ten provinces (and Territorial Attestation Letters across three territories), no single province outranks the rest for every student.\n\nInstead of chasing generic listicles, compare Ontario, British Columbia, Quebec, Alberta, the Prairie provinces (Manitoba, Saskatchewan), and the four Atlantic provinces (Nova Scotia, New Brunswick, PEI, Newfoundland & Labrador) across specialization depth, net CAD outlay, bilingual rules, and provincial health/immigration mechanics.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        headingEn: 'Institutional density and industry corridors by region (Ontario, BC, Quebec, Prairies, Atlantic)',
        bodyEn:
          'Start with departmental and lab fit rather than map boundaries. Ontario hosts Canada’s largest numerical concentration of public universities and polytechnics (anchored by Toronto, Waterloo-Kitchener, Ottawa, Hamilton, London, and Kingston), while British Columbia pairs Vancouver/Victoria coastal research hubs (such as UBC, SFU, UVic, BCIT) with Interior campuses.\n\nQuebec combines Montreal’s historic Anglophone research universities (McGill, Concordia) with extensive Francophone UQ/Université de Montréal/Laval networks; Alberta (UAlberta in Edmonton, UCalgary, SAIT, NAIT) and Saskatchewan/Manitoba anchor energy, agriculture, synchrotron/vaccine, and engineering research; and Atlantic Canada leads in oceanography, marine engineering, and compact residential campuses. When consulting external rankings, attribute them strictly to QS, Times Higher Education, or Maclean’s.',
        bullets: [
          'Shortlist by accredited faculty, co-op network, and laboratory specialization first',
          'Compare provincial clearinghouses (OUAC in Ontario, ApplyAlberta, EducationPlannerBC) against direct university portals',
          'Attribute any university league table explicitly to its publisher (QS, THE, or Maclean’s)',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        headingEn: 'Metropolitan rent dispersion, provincial health coverage, and IRCC solvency floors',
        bodyEn:
          'Total four-year CAD outlay diverges dramatically across provincial metros: apartment rents and international tuition at flagship Toronto and Metro Vancouver campuses sit substantially above mid-sized Prairie and Atlantic university cities such as St. John’s, Winnipeg, Saskatoon, Regina, Fredericton, or Halifax — and provincial student health-care billing differs too (for example free provincial AHCIP eligibility for qualifying 12-month study permits in Alberta or SK Health Cards in Saskatchewan, versus monthly BC MSP fees or mandatory university UHIP in Ontario).\n\nRegardless of local rent, every federal Study Permit dossier outside Quebec must document Year-1 tuition plus IRCC’s uniform national cost-of-living minimum (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html), while Quebec enforces its own MIFI financial scale.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html',
        ],
      },
      {
        headingEn: 'Regional climate realities: Pacific coastal rain versus Prairie, Central, and Atlantic winters',
        bodyEn:
          'Geography shapes daily commuting across Canada’s October-to-April academic terms. Coastal southwestern British Columbia (Metro Vancouver and Victoria on Vancouver Island) experiences mild, rainy maritime winters rarely dropping far below freezing, whereas Prairie cities (Edmonton, Calgary, Saskatoon, Regina, Winnipeg), Quebec/Eastern Ontario (Montreal, Ottawa), and Atlantic campuses experience sustained sub-zero snow seasons mitigated by underground campus pedways/tunnels (such as UAlberta, Waterloo, Carleton, or Montreal’s RESO) and bundled student U-Pass transit.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        headingEn: 'Quebec’s dual authorization statute: MIFI Certificat d’acceptation du Québec (CAQ) & French environment',
        bodyEn:
          'Studying in Quebec operates under a distinct constitutional and linguistic framework (quebec.ca/en/education/study-quebec/obtaining-authorizations/authorizations). While nine provinces conduct public life predominantly in English (with New Brunswick officially bilingual and Francophone campuses operating in Ontario/Manitoba), French is Quebec’s sole official civic and workplace language — even when your specific degree at McGill, Concordia, or Bishop’s instructs in English (and note Quebec’s differentiated out-of-province/international tuition policies and French-proficiency graduation modules).\n\nBefore filing a federal IRCC Study Permit for a Quebec DLI lasting over six months, international students must first apply to Quebec’s Ministère de l’Immigration, de la Francisation et de l’Intégration (MIFI) and obtain a Certificat d’acceptation du Québec (CAQ) for studies, which also serves as Quebec’s attestation under federal cap rules.',
        bullets: [
          'Nine provinces: English-majority civic life (New Brunswick officially bilingual) + provincial PAL allocation under federal caps',
          'Quebec: French official civic/workplace language alongside English-taught cohorts at McGill, Concordia & Bishop’s',
          'Mandatory two-tier Quebec authorization: obtain MIFI CAQ first (quebec.ca), then lodge federal IRCC Study Permit (canada.ca)',
        ],
        sourceUrls: [
          'https://www.quebec.ca/en/education/study-quebec/obtaining-authorizations/authorizations',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        headingEn: 'Uniform federal Study Permit / PGWP rules versus Provincial Nominee & Atlantic pathways',
        bodyEn:
          'On-campus/off-campus student work-hour limits and federal Post-Graduation Work Permit (PGWP) rules are set uniformly nationwide by IRCC (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html). Where your study province DOES matter post-graduation is regional economic immigration: Atlantic public-institution graduates can explore the employer-driven Atlantic Immigration Program (NB, NS, PEI, NL), Quebec graduates navigate MIFI’s PEQ/PSTQ French-gated rules, and each province tailors its Provincial Nominee Program (PNP) graduate streams toward in-province DLIs.\n\nThis guide provides general educational information, not legal, financial, or immigration advice — confirm active PAL/CAQ rules, tuition schedules, and immigration statutes on canada.ca and quebec.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
          'https://www.quebec.ca/en/education/study-quebec/obtaining-authorizations/authorizations',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How should an international applicant narrow down which Canadian province to target?',
        answerEn:
          'Compare accredited faculty/co-op strength in your exact major first, then weigh four-year CAD tuition + city rent (Toronto/Vancouver vs Prairie/Atlantic cities), provincial health-insurance rules, winter climate, and French vs English civic language.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        questionEn: 'Does choosing a lower-rent Prairie or Atlantic city lower IRCC’s Study Permit proof-of-funds floor?',
        answerEn:
          'No — outside Quebec (which applies MIFI’s financial table on quebec.ca), IRCC enforces one uniform national annual living-expense proof threshold across all nine other provinces and three territories (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html), though your actual Year-1 tuition line will reflect your cheaper campus.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html',
          'https://www.quebec.ca/en/education/study-quebec/obtaining-authorizations/authorizations',
        ],
      },
      {
        questionEn: 'What extra authorization is required to study at McGill or another university in Quebec?',
        answerEn:
          'Before applying to IRCC for your federal Study Permit, international students enrolling for over six months in Quebec must obtain a Certificat d’acceptation du Québec (CAQ) for studies from Quebec’s MIFI (quebec.ca/en/education/study-quebec/obtaining-authorizations/authorizations).',
        sourceUrls: [
          'https://www.quebec.ca/en/education/study-quebec/obtaining-authorizations/authorizations',
        ],
      },
      {
        questionEn: 'Do student work-hour limits differ between Ontario, British Columbia, and Nova Scotia?',
        answerEn:
          'No — Study Permit work authorization (both on-campus and off-campus hourly limits) and federal PGWP criteria are governed nationwide by IRCC under federal immigration law; verify active permit conditions on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
  },

  'complete-guide-to-studying-in-canada': {
    descriptionEn:
      'Comprehensive architecture of studying in Canada (canada.ca) — O-prefix Designated Learning Institution verification, Honours Bachelor / Polytechnic / Master-PhD credentials, LOA validation & PAL/TAL intake caps, IRCC cost-of-living indexation, CBSA arrival, and PGWP CLB/CIP gates.',
    sections: [
      {
        headingEn: 'Connecting provincial academic admission with federal IRCC compliance',
        bodyEn:
          'Successfully matriculating in Canada requires aligning two distinct legal spheres: academic admission to a provincially chartered university, polytechnic, or college, and federal temporary-resident authorization administered by Immigration, Refugees and Citizenship Canada (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html).\n\nAcross six consecutive checkpoints — DLI & PGWP register verification, subject-level transcript & 2-year language clearance, electronic LOA validation, Provincial/Territorial Attestation Letter (PAL/TAL) or Quebec CAQ issuance, indexed solvency documentation, and CBSA Port-of-Entry inspection — missing one statutory step stalls travel. This guide provides general educational information, not legal, financial, or immigration advice — confirm active rules directly on canada.ca.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        headingEn: 'Checkpoint 1 — Look up O-prefix DLI numbers and degree versus diploma structures',
        bodyEn:
          'Only post-secondary campuses carrying an active O-prefix Designated Learning Institution number on IRCC’s federal register (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html) can sponsor foreign Study Permit holders. Open that province-filtered table before paying any application fee to check two columns simultaneously: active DLI designation AND whether the institution/programme offers PGWP-eligible credentials.\n\nCanadian public universities (such as Toronto, UBC, and McGill) confer three- and four-year Bachelor’s, thesis/coursework Master’s, and PhDs, while public polytechnics/colleges confer one-to-three-year diplomas, four-year applied bachelor’s, and graduate certificates. When reading external league tables, attribute them strictly to QS, Times Higher Education, or Maclean’s.',
        bullets: [
          'Confirm the exact campus O-prefix DLI code and PGWP-eligibility indicator on IRCC’s official DLI table (canada.ca)',
          'Route applications through provincial hubs (OUAC/OCAS, ApplyAlberta, EducationPlannerBC) or standalone university portals',
          'Attribute third-party rankings strictly to QS, Times Higher Education, or Maclean’s alongside lab/co-op fit',
        ],
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
        ],
      },
      {
        headingEn: 'Checkpoint 2 — Senior prerequisite course audits and two-year English/French certificates',
        bodyEn:
          'Admissions committees screen specific senior-secondary prerequisite courses (for instance Grade 12 Calculus, Chemistry, Physics, and English) or final-two-year honours undergraduate averages rather than relying on general aptitude exams.\n\nNon-native speakers prove instructional-language readiness within a two-year score-validity window via IELTS Academic, ETS TOEFL iBT, Pearson PTE Academic, Duolingo English Test, CAEL, or Cambridge C1/C2 for Anglophone campuses — or TEF/TCF/DELF/DALF for Francophone faculties — verifying exact overall and sub-band floors directly on the admitting department’s page.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
      {
        headingEn: 'Checkpoint 3 — Mandatory DLI LOA verification, PAL/TAL allocations (or CAQ), and Study Permit filing',
        bodyEn:
          'Under IRCC’s anti-fraud verification protocol, your admitting DLI must validate your Letter of Acceptance (LOA) directly inside IRCC’s portal within a statutory deadline after you file. Furthermore, under Canada’s annual international-student intake cap, most overseas Study Permit applicants (now encompassing both undergraduate/college cohorts and capped graduate cohorts unless falling under specific K–12, in-Canada same-DLI extension, or federal exemptions listed on canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html) must attach a valid Provincial or Territorial Attestation Letter (PAL/TAL) — or a MIFI CAQ carrying the cap attestation clause in Quebec.\n\nSubmit your online IRCC Study Permit dossier complete with biometrics, panel-physician medicals where required, police certificates if requested, and a clear academic study plan.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        headingEn: 'Checkpoint 4 — CAD tuition dispersion, cost-of-living indexation, and onshore health/work rules',
        bodyEn:
          'Federal Study Permit officers verify upfront liquid solvency covering first-year CAD tuition, travel, and IRCC’s annually cost-of-living-indexed single-applicant minimum (plus statutory increments per accompanying dependant, or MIFI’s separate Quebec financial scale), documented via bank histories, GICs, DLI fee receipts, scholarship awards, or institutional loans.\n\nOnce onshore and actively studying full-time in an eligible degree/diploma programme (note ESL/FSL preparatory courses cannot work off campus), international students must observe exact IRCC weekly off-campus work-hour ceilings and enrol in mandatory provincial (such as BC MSP or Alberta AHCIP) or institutional (such as Ontario UHIP) medical insurance.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
        ],
      },
      {
        headingEn: 'Checkpoint 5 — Post-Graduation Work Permit (PGWP) language/CIP gates and PR realism',
        bodyEn:
          'Graduating from a Canadian DLI never confers automatic work rights or Permanent Residence. To obtain an open Post-Graduation Work Permit after completing an eligible full-time programme of eight months or longer, graduates must maintain full-time student status throughout every scheduled academic term (except an authorized final part-time term), pass an approved CLB/NCLC immigration language exam at the statutory level for university vs college graduates, and — for non-degree college programmes — satisfy IRCC’s CIP field-of-study rules.\n\nSubsequent transitions into Express Entry (CEC / category-based draws), AIP, or PNPs remain separate competitive applications; verify live criteria directly on canada.ca.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do short courses under six months require an IRCC Study Permit in Canada?',
        answerEn:
          'Courses completed wholly within six months generally do not require a Study Permit (only a TRV or eTA to enter Canada), though students planning to progress into a subsequent degree/diploma or work on/off campus often apply for a Study Permit upfront — check exemptions at canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        questionEn: 'How does IRCC verify that my Canadian Letter of Acceptance (LOA) is genuine?',
        answerEn:
          'Every Designated Learning Institution (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html) must confirm your LOA directly inside IRCC’s electronic verification portal before an officer approves your Study Permit.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
        ],
      },
      {
        questionEn: 'Do Master’s and PhD applicants now need to check Provincial Attestation Letter (PAL) rules too?',
        answerEn:
          'Yes — IRCC updates PAL/TAL exemptions and federal study-permit cap rules across degree levels periodically, so every undergraduate, college, Master’s, and PhD applicant must check the current PAL exemption list directly on canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html.',
        sourceUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
      {
        questionEn: 'What breaks Post-Graduation Work Permit (PGWP) eligibility during my studies in Canada?',
        answerEn:
          'Dropping to part-time enrolment during a scheduled academic term (other than your final term), taking unauthorized leaves, working beyond permit hour caps, or enrolling in a non-PGWP DLI/ineligible CIP college programme can void PGWP eligibility — check active rules on canada.ca.',
        sourceUrls: ['https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'],
      },
    ],
  },
  'deakin-university-admission-guide': {
    descriptionEn:
      'International admissions to Deakin University in Victoria (deakin.edu.au) — Melbourne Burwood, Geelong Waterfront, Geelong Waurn Ponds & Warrnambool CRICOS sites, T1/T2/T3 trimester intakes, StudyLink Connect vs VTAC, and Deakin College / DUELI packaging.',
    sections: [
      {
        headingEn: 'Victorian CRICOS campus footprint: Melbourne Burwood, Geelong precincts, and Warrnambool',
        bodyEn:
          'Established under Victorian statute as a publicly funded Australian university (education.gov.au, deakin.edu.au/about-deakin/locations/campuses), Deakin University teaches onshore international cohorts across four physical Victorian campuses: Melbourne Burwood (east-suburban metropolitan hub), Geelong Waurn Ponds (engineering, clinical medicine/optometry, CADET laboratories, and regional campus residences), Geelong Waterfront (architecture, built environment, nursing, and commerce facing Corio Bay), and coastal Warrnambool along the Great Ocean Road.\n\nRemember that enrolling solely in Deakin’s online Cloud Campus does not support an onshore Australian Student visa (Subclass 500) — verify an active physical-campus CRICOS code on your target degree page before lodging.',
        sourceUrls: [
          'https://www.deakin.edu.au/about-deakin/locations/campuses',
          'https://www.education.gov.au/download/19711/factsheet-indicative-allocations-publicly-funded-university-new-overseas-student-commencements-2026/42976/document/pdf',
        ],
      },
      {
        headingEn: 'Year-12 country equivalency tables, AQF bachelor mapping, and faculty extras',
        bodyEn:
          'Deakin evaluates international undergraduate files against published country-by-country secondary-completion schedules (covering Indian CBSE/ISC/state Class XII best-four averages, GCE A-Levels, IB Diploma totals, and recognized foundation certificates) paired with VCE-equivalent subject prerequisites such as Mathematical Methods or laboratory sciences (deakin.edu.au/international-students/entry-requirements).\n\nPostgraduate coursework faculties verify AQF Level 7 bachelor comparability alongside weighted-average marks (WAM), work-experience CVs, design folios, or Casper/interview components on health and initial-teacher-education courses.',
        bullets: [
          'Match your exact secondary board or bachelor’s WAM against deakin.edu.au/international-students/entry-requirements',
          'Check VCE-equivalent subject prerequisites (such as Mathematics or Chemistry) per Deakin course code',
          'Identify course-specific Band A, B, C, or clinical/education English floors prior to booking exams',
          'Prepare certified academic transcripts, award certificates, passport bio-page, and any required folio or Casper test',
        ],
        sourceUrls: ['https://www.deakin.edu.au/international-students/entry-requirements'],
      },
      {
        headingEn: 'Deakin English Bands A–D versus Home Affairs Subclass 500 test-centre rules',
        bodyEn:
          'Deakin groups undergraduate and postgraduate degrees into tiered English-language bands on deakin.edu.au/international-students/entry-requirements: standard IT, science, and commerce courses sit on baseline academic bands, whereas NMBA-accredited Nursing, VIT-aligned Teaching, Optometry, and Law enforce elevated overall and zero-dip sub-band floors.\n\nAudit immigration rules simultaneously: while DUELI (Deakin University English Language Institute, deakin.edu.au/study/entry-pathways/deakin-college) packages EAP blocks ahead of eligible degrees, Australian Subclass 500 visa regulations (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500) refuse at-home/online English test editions and enforce distinct Home Affairs test-score floors.',
        bullets: [
          'Verify your Deakin course’s exact Band A–D or AHPRA/VIT-linked overall and four-skill minimums',
          'Clinical Nursing, Optometry, Law, and Initial Teacher Education prohibit sub-band dips below higher floors',
          'DUELI English for Academic Purposes (EAP) weeks can package with conditional Deakin degree offers',
          'Cross-check test-centre acceptability and visa score minimums separately on immi.homeaffairs.gov.au',
        ],
        sourceUrls: [
          'https://www.deakin.edu.au/international-students/entry-requirements',
          'https://www.deakin.edu.au/study/entry-pathways/deakin-college',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
      {
        headingEn: 'Co-located Deakin College Foundation & 8-credit-point Diploma Year-2 articulation',
        bodyEn:
          'Co-located on Deakin’s Melbourne Burwood and Geelong campuses, Deakin College (deakin.edu.au/study/entry-pathways/deakin-college) operates two structured pathway tiers: Foundation Program tracks preparing Year-11/12 international completers for Year 1 of a Deakin bachelor’s degree, and fast-track/standard Diplomas (across Commerce, Computing, Engineering, Construction Management, Design, Film/TV, Communication, Science, and Health Sciences).\n\nStudents who pass a linked Deakin College Diploma and clear their target major’s required Weighted Average Mark articulate with up to eight Deakin credit points directly into Year 2 of the corresponding Deakin bachelor’s degree under packaged Confirmations of Enrolment (CoEs).',
        sourceUrls: ['https://www.deakin.edu.au/study/entry-pathways/deakin-college'],
      },
      {
        headingEn: 'Three-trimester academic year: T1 (March), T2 (July), and T3 (November) intakes',
        bodyEn:
          'Deakin structures its teaching year around three equal teaching periods — Trimester 1 commencing in March, Trimester 2 commencing in July, and Trimester 3 commencing in November (deakin.edu.au/study/how-to-apply/application-dates) — alongside specialized clinical semester calendars in Medicine, Nursing, or Optometry. Always confirm which specific trimesters accept commencing onshore international cohorts for your major.',
        sourceUrls: ['https://www.deakin.edu.au/study/how-to-apply/application-dates'],
      },
      {
        headingEn: 'StudyLink Connect portal vs VTAC (onshore Year 12) vs Deakin-authorised representatives',
        bodyEn:
          'Submission channel depends on your current qualification and citizenship residence (deakin.edu.au/study/how-to-apply/international-student-applications): international candidates completing an Australian Year 12 curriculum (VCE/IB onshore or offshore) lodge via VTAC paired with StudyLink Connect, Higher Degree by Research (PhD/Master by Research) candidates secure supervisor endorsement first, and offshore coursework candidates check Deakin’s regional list to see whether direct StudyLink Connect submission or filing via a Deakin-authorised representative is mandated.\n\nAccepting an unconditional offer and arranging Overseas Student Health Cover (OSHC) generates your electronic CoE for Subclass 500 filing (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500). This guide provides general educational information, not legal or immigration advice — verify Genuine Student and Subclass 500 rules directly with Home Affairs.',
        sourceUrls: [
          'https://www.deakin.edu.au/study/how-to-apply/international-student-applications',
          'https://www.deakin.edu.au/international-students/entry-requirements',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Deakin University’s four onshore Victorian campuses located?',
        answerEn:
          'Deakin teaches onshore international students at Melbourne Burwood, Geelong Waterfront, Geelong Waurn Ponds, and Warrnambool (deakin.edu.au/about-deakin/locations/campuses), with Geelong and Warrnambool sitting outside metropolitan Melbourne.',
        sourceUrls: ['https://www.deakin.edu.au/about-deakin/locations/campuses'],
      },
      {
        questionEn: 'Can international students start every Deakin degree in Trimester 3 (November)?',
        answerEn:
          'No — while Trimester 1 (March) and Trimester 2 (July) host wide intakes, Trimester 3 (November) commencing entry is offered only on designated commerce, IT, and coursework degrees; check deakin.edu.au/study/how-to-apply/application-dates.',
        sourceUrls: ['https://www.deakin.edu.au/study/how-to-apply/application-dates'],
      },
      {
        questionEn: 'When must an offshore applicant lodge through a Deakin-authorised representative instead of StudyLink?',
        answerEn:
          'Deakin requires applicants residing in or holding passports from specified regions to submit via an official Deakin-authorised agent rather than direct StudyLink self-lodgement — inspect the current country list on deakin.edu.au/study/how-to-apply/international-student-applications.',
        sourceUrls: [
          'https://www.deakin.edu.au/study/how-to-apply/international-student-applications',
          'https://www.deakin.edu.au/international-students/entry-requirements',
        ],
      },
      {
        questionEn: 'How do I check whether my Deakin course sits in a higher English band?',
        answerEn:
          'Open your specific course page alongside deakin.edu.au/international-students/entry-requirements, where Deakin lists exact IELTS Academic, PTE Academic, TOEFL iBT, and Cambridge C1 overall and sub-band minimums per course band.',
        sourceUrls: ['https://www.deakin.edu.au/international-students/entry-requirements'],
      },
      {
        questionEn: 'How many credit points can transfer from a Deakin College Diploma into a Deakin bachelor’s degree?',
        answerEn:
          'Eligible Deakin College Diplomas carry up to 8 credit points (equivalent to Year 1 full-time study) into Year 2 of the mapped Deakin bachelor’s degree upon clearing the required progression WAM (deakin.edu.au/study/entry-pathways/deakin-college).',
        sourceUrls: ['https://www.deakin.edu.au/study/entry-pathways/deakin-college'],
      },
      {
        questionEn: 'Does clearing Deakin’s English band automatically satisfy Home Affairs Subclass 500 rules?',
        answerEn:
          'Not automatically — you must verify both Deakin’s admission band on deakin.edu.au and the Australian Department of Home Affairs’ approved test-centre list and Subclass 500 minimums on immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500.',
        sourceUrls: [
          'https://www.deakin.edu.au/international-students/entry-requirements',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
  },

  'studying-in-wellington-student-guide': {
    descriptionEn:
      'Studying in Te Whanganui-a-Tara Wellington, New Zealand — Te Herenga Waka Victoria University of Wellington (Kelburn/Pipitea/Te Aro), Massey Toi Rauwhārangi Creative Arts, Toi Whakaari & Whitireia/WelTec, Tenancy Services bonds, Metlink Snapper transit, and INZ visas.',
    sections: [
      {
        headingEn: 'Te Whanganui-a-Tara Wellington: harbour topography, civic ministries, and screen studios',
        bodyEn:
          'Positioned on Cook Strait at the southern tip of Te Ika-a-Māui (North Island), Wellington compresses New Zealand’s Beehive parliamentary precinct, Supreme Court, diplomatic missions, Te Papa Tongarewa museum, and Miramar/Te Aro screen, VFX, and game-development studios around a compact pedestrian harbour basin.\n\nSteep bush-clad hills frame walkable inner suburbs connected by the Wellington Cable Car and electric Metlink buses, alongside brisk Cook Strait winds. Verify current course catalogues and accredited providers via studywithnewzealand.govt.nz/.',
        sourceUrls: ['https://www.studywithnewzealand.govt.nz/'],
      },
      {
        headingEn: 'Tertiary ecosystem: Te Herenga Waka (VUW), Massey Pukeahu creative campus, and regional providers',
        bodyEn:
          'Wellington’s university and specialist tertiary footprint clusters by discipline across central and Greater Wellington precincts:',
        bullets: [
          'Te Herenga Waka — Victoria University of Wellington (wgtn.ac.nz) — hilltop Kelburn science/humanities campus, Pipitea Law & Rutherford House Business adjacent to Parliament, and Te Aro Architecture & Design',
          'Massey University Wellington (Pukeahu campus) — houses Toi Rauwhārangi College of Creative Arts (massey.ac.nz/about/colleges-schools-and-institutes/college-of-creative-arts/) covering industrial/visual design, commercial music, fine arts & screen production',
          'Specialist & regional institutes — national conservatoires Toi Whakaari (NZ Drama School) and New Zealand School of Dance in Newtown, Le Cordon Bleu NZ, plus Porirua/Petone/Lower Hutt institutes Whitireia and WelTec and Open Polytechnic',
        ],
        sourceUrls: [
          'https://www.wgtn.ac.nz/international/applying/how-to-apply',
          'https://www.massey.ac.nz/about/colleges-schools-and-institutes/college-of-creative-arts/',
          'https://www.studywithnewzealand.govt.nz/',
        ],
      },
      {
        headingEn: 'NCEA University Entrance equivalents, creative folios/auditions, and NZQA English outcomes',
        bodyEn:
          'Undergraduate admission across Wellington’s universities matches your overseas secondary qualification against New Zealand University Entrance (NCEA Level 3 equivalents such as CIE/GCE A-Levels, IB Diploma, or recognized 12-year overseas boards) paired with two-year-valid IELTS Academic, TOEFL iBT, or PTE Academic bands.\n\nNotice sharp disciplinary additions across Wellington’s signature faculties: Pipitea LLB Part II progression screens first-year university law GPA severely, Toi Rauwhārangi design/screen majors at Massey Pukeahu assess creative portfolios where specified, and Newtown’s Toi Whakaari / NZSD select primarily by live or recorded audition.',
        bullets: [
          'Academic & English clearance: recognized secondary/bachelor credential + IELTS Academic, PTE Academic, or TOEFL iBT',
          'Creative & performing tracks: check portfolio specifications at Massey Toi Rauwhārangi or audition deadlines at Toi Whakaari/NZSD',
          'Bridging routes: foundation studies certificates and English for Academic Purposes (EAP) pathways into degree Year 1',
        ],
        sourceUrls: [
          'https://www.wgtn.ac.nz/international/applying/how-to-apply',
          'https://www.massey.ac.nz/about/colleges-schools-and-institutes/college-of-creative-arts/',
        ],
      },
      {
        headingEn: 'Direct Pūaha / institutional online portals and Offer of Place issuance',
        bodyEn:
          'New Zealand operates zero centralized national undergraduate clearinghouse: international candidates lodge dossiers directly inside Victoria University of Wellington’s Pūaha applicant portal (wgtn.ac.nz/international/applying/how-to-apply), Massey University’s online portal, or each specialist institute’s admissions system (with Trimester 1 / Semester 1 starting late February/March and Trimester 2 / Semester 2 starting July).\n\nSatisfying conditional clauses, signing the international acceptance agreement, and remitting Year-1 tuition plus compulsory insurance generates the official Offer of Place and fee receipt required by Immigration New Zealand.',
        bullets: [
          'Lodge directly via VUW’s Pūaha portal (wgtn.ac.nz) or Massey’s international portal — no national clearinghouse fee',
          'Upload certified transcripts, grading scales, passport scan, two-year-valid English scores, and any creative folio',
          'Receive your unconditional Offer of Place and official tuition receipt ahead of INZ visa lodgement',
        ],
        sourceUrls: ['https://www.wgtn.ac.nz/international/applying/how-to-apply'],
      },
      {
        headingEn: 'Catered halls vs hillside flatting in Kelburn/Te Aro/Newtown and Tenancy Services bonds',
        bodyEn:
          'First-year international undergraduates commonly apply early (often by October for February intake) for catered or self-catered university halls of residence around Kelburn, The Terrace, and Te Aro, whereas returning and postgraduate students enter Wellington’s "flatting" market across walkable inner suburbs (Kelburn, Aro Valley, Te Aro, Mount Victoria, Mount Cook, Newtown) or Hutt Valley/Porirua rail corridors.\n\nInspect older timber hillside flats carefully for Healthy Homes insulation, double-glazing, and winter heating, and budget upfront for up to four weeks’ refundable bond (which landlords must lodge legally with NZ Government Tenancy Services) plus rent in advance; verify indicative NZD budgets on studywithnewzealand.govt.nz/.',
        bullets: [
          'Compare catered/self-catered university halls against shared flats in Kelburn, Te Aro, Aro Valley, Mt Cook & Newtown',
          'Check Healthy Homes heating and insulation standards when viewing older hillside timber flats',
          'Factor upfront Tenancy Services bond (up to 4 weeks’ rent) and fortnightly rent-in-advance into arrival cash flow',
        ],
        sourceUrls: ['https://www.studywithnewzealand.govt.nz/'],
      },
      {
        headingEn: 'Public-sector, fintech/SaaS, and creative-screen economy plus INZ Student Visa rules',
        bodyEn:
          'Wellington’s employment landscape reflects its status as seat of government and digital/creative hub — anchored by Crown ministries, policy think-tanks, cloud-accounting/fintech engineering, and film/game production rather than heavy manufacturing.\n\nTerm-time and holiday work hours on a Fee Paying Student Visa, annual NZD living-fund proof, and post-graduation visa eligibility are governed exclusively by Immigration New Zealand (immigration.govt.nz/study/). Under New Zealand’s Immigration Advisers Licensing Act, this guide provides general educational information only, not immigration advice — verify active visa conditions on immigration.govt.nz or consult an IAA-licensed immigration adviser.',
        sourceUrls: ['https://www.immigration.govt.nz/study/'],
      },
      {
        headingEn: 'Pastoral Care Code of Practice, Metlink Snapper concessions, and campus support',
        bodyEn:
          'Every New Zealand provider enrolling international students must be a signatory to the Education (Pastoral Care of Tertiary and International Learners) Code of Practice administered by NZQA, mandating structured orientation, accommodation oversight, mental-health counselling, and transparent refund/grievance procedures.\n\nAcross Greater Wellington, enrolled full-time tertiary students load a verified Tertiary Concession onto a Metlink Snapper card for discounted off-peak/commuter bus and Hutt/Kapiti/Johnsonville rail travel between campuses.',
        sourceUrls: [
          'https://www.studywithnewzealand.govt.nz/',
          'https://www.wgtn.ac.nz/international/applying/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are Victoria University of Wellington’s three central campuses split by subject?',
        answerEn:
          'Kelburn hosts Humanities, Social Sciences, Science, Engineering, and central library hubs; Pipitea (next to Parliament and the courts) houses the Faculty of Law and Wellington School of Business and Government; and Te Aro houses Architecture and Design Innovation (wgtn.ac.nz).',
        sourceUrls: ['https://www.wgtn.ac.nz/international/applying/how-to-apply'],
      },
      {
        questionEn: 'What does Massey University teach at its Wellington Pukeahu campus?',
        answerEn:
          'Massey’s Wellington campus centres on Toi Rauwhārangi — its College of Creative Arts (massey.ac.nz/about/colleges-schools-and-institutes/college-of-creative-arts/) — delivering design, fine arts, commercial music, and screen/creative-media programmes alongside selected health and communication tracks.',
        sourceUrls: ['https://www.massey.ac.nz/about/colleges-schools-and-institutes/college-of-creative-arts/'],
      },
      {
        questionEn: 'When do creative-arts or drama applicants in Wellington need a portfolio or audition?',
        answerEn:
          'Specific Toi Rauwhārangi specialisations at Massey Wellington request creative portfolios alongside NCEA UE equivalents (check exact major rules on massey.ac.nz), while specialist national schools Toi Whakaari and New Zealand School of Dance select via winter/spring auditions.',
        sourceUrls: ['https://www.massey.ac.nz/about/colleges-schools-and-institutes/college-of-creative-arts/'],
      },
      {
        questionEn: 'Where do international students verify legal work-hour limits on a New Zealand Student Visa?',
        answerEn:
          'Part-time term-time work hours, scheduled-break full-time permissions, and research-degree work rules are set on your visa eVisa conditions by Immigration New Zealand — check active rules directly at immigration.govt.nz/study/.',
        sourceUrls: ['https://www.immigration.govt.nz/study/'],
      },
      {
        questionEn: 'What housing checks matter most when renting a shared student flat in Wellington?',
        answerEn:
          'Inspect compliance with New Zealand’s Healthy Homes heating/insulation standards (important on windy hillside streets), confirm weekly rent per room versus power/broadband bills, and ensure any bond is lodged officially with Tenancy Services (studywithnewzealand.govt.nz/).',
        sourceUrls: ['https://www.studywithnewzealand.govt.nz/'],
      },
      {
        questionEn: 'How do international applicants submit applications to Wellington universities?',
        answerEn:
          'Apply directly online to each institution — for example via Victoria University of Wellington’s Pūaha portal (wgtn.ac.nz/international/applying/how-to-apply) or Massey’s online portal — before using your unconditional Offer of Place and tuition receipt to apply at immigration.govt.nz/study/.',
        sourceUrls: [
          'https://www.wgtn.ac.nz/international/applying/how-to-apply',
          'https://www.immigration.govt.nz/study/',
        ],
      },
    ],
  },

  'paramedicine-degrees-in-australia-and-new-zealand': {
    descriptionEn:
      'Pre-hospital Paramedicine degrees & statutory practitioner registration across Australia (AHPRA Paramedicine Board since Dec 2018, paramedicineboard.gov.au) and New Zealand (Te Kaunihera Manapou Paramedic Council under HPCA Act since Jan 2020, paramediccouncil.org.nz).',
    sections: [
      {
        headingEn: 'Statutory title protection across Australia (2018) and New Zealand (2020)',
        bodyEn:
          'Out-of-hospital emergency clinical care has transitioned from unregulated state ambulance diplomas into a statutorily title-protected health profession on both sides of the Tasman. Across Australia, "Paramedic" entered the National Registration and Accreditation Scheme in late 2018 under the Paramedicine Board of Australia and AHPRA (paramedicineboard.gov.au/Registration.aspx).\n\nAcross Aotearoa New Zealand, paramedics became regulated health practitioners on 1 January 2020 under the Health Practitioners Competence Assurance (HPCA) Act, governed by Te Kaunihera Manapou — Paramedic Council (paramediccouncil.org.nz/). Graduating from a university degree and holding active statutory practitioner registration are two distinct legal stages. This guide provides general educational information, not clinical, licensing, or immigration advice.',
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Registration.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
      {
        headingEn: 'Three-year Bachelor of Paramedicine syllabi and front-line ambulance road placements',
        bodyEn:
          'Initial entry in both countries centres on a three-year full-time AQF/NZQF Level 7 undergraduate degree — titled Bachelor of Paramedicine in Australia, or Bachelor of Health Science in Paramedicine in New Zealand (delivered strictly by accredited providers such as AUT in Auckland and Whitireia in Greater Wellington, alongside approved Australian state university cohorts).\n\nCoursework pairs human pathophysiology, ECG cardiology, emergency pharmacology, trauma resuscitation, obstetric/paediatric emergencies, and mental-health crisis de-escalation with high-fidelity simulation suites and hundreds of rostered clinical shift hours riding alongside jurisdictional ambulance crews (such as Ambulance Victoria, NSW Ambulance, QAS, St John / Hato Hone St John, or Wellington Free Ambulance).',
        bullets: [
          'Three-year Level 7 clinical curriculum blending pathophysiology, trauma resuscitation, ECG interpretation & emergency pharmacology',
          'Mandatory rostered front-line ambulance shift placements requiring vaccinations, criminal checks, physical fitness & driver-licensing readiness',
          'Offered only by Board-approved Australian universities or Paramedic Council-accredited New Zealand campuses',
        ],
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
      {
        headingEn: 'Jurisdictional ambulance graduate internships versus private, aeromedical, and industrial roles',
        bodyEn:
          'Registered paramedics compete for graduate paramedic intern intakes operated by state/statutory emergency ambulance services, as well as private event-medical providers, mine-site/offshore industrial emergency response teams, aeromedical retrieval units, and urgent community-care clinics (progressing with postgraduate critical-care study toward Intensive Care / Extended Care Paramedic scopes).\n\nNote carefully for international students: several Australian state government ambulance services check citizenship, permanent residency, or unrestricted multi-year work-visa conditions during graduate intern recruitment, so verify state ambulance employer eligibility rules directly before assuming immediate public-service placement.',
        sourceUrls: ['https://www.paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx'],
      },
      {
        headingEn: 'Australian licensure: AHPRA Paramedicine Board approved programmes and the 2-year graduate window',
        bodyEn:
          'To use the protected title "Paramedic" anywhere in Australia, graduates lodge an online registration dossier with the Paramedicine Board of Australia via AHPRA (paramedicineboard.gov.au/Registration.aspx, Students-and-graduates.aspx), satisfying criminal-history, English-language (AHPRA’s health-practitioner English standard), fitness/impairment, and professional-indemnity declarations.\n\nPer the Board’s student-and-graduate guidance, newly minted graduates of an approved Australian paramedicine programme who apply within two years of completing their degree are exempt from the Board’s ongoing recency-of-practice hour threshold (and Australian students enrolled in approved courses are placed on AHPRA’s Student Register by their education provider).',
        bullets: [
          'Statutory Australian authority: Paramedicine Board of Australia via AHPRA (paramedicineboard.gov.au)',
          'Confirm your exact campus and degree code appear on AHPRA’s Approved Programs of Study search prior to enrolment',
          'Apply within 24 months of degree completion to utilize the graduate exemption from recency-of-practice rules',
        ],
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Registration.aspx',
          'https://www.paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx',
        ],
      },
      {
        headingEn: 'New Zealand licensure: Te Kaunihera Manapou Paramedic Council and Annual Practising Certificates',
        bodyEn:
          'In New Zealand, graduates of Te Kaunihera Manapou-accredited NZ qualifications (AUT’s BHSc in Paramedicine or Whitireia’s BHSc Paramedic degree — verify current prescribed qualifications at paramediccouncil.org.nz/) apply upon graduation for registration in the Paramedic scope of practice AND must hold a current Annual Practising Certificate (APC) to work clinically.\n\nPractitioners registered across the Tasman can also examine Trans-Tasman Mutual Recognition Act (TTMRA) cross-registration pathways between AHPRA’s Paramedicine Board and New Zealand’s Paramedic Council, whereas paramedics trained outside Australia/NZ undergo separate international equivalence assessment.',
        sourceUrls: ['https://paramediccouncil.org.nz/'],
      },
      {
        headingEn: 'Pre-application accreditation checks, driver-licence lead times, and migration non-advice boundaries',
        bodyEn:
          'Before accepting an international paramedicine offer, audit three practical hurdles: (1) confirm active accreditation on paramedicineboard.gov.au or paramediccouncil.org.nz/, (2) check driver-licensing and emergency-driving prerequisites required by university ambulance placement partners and graduate employers, and (3) meet AHPRA/Council health-practitioner English floors (commonly IELTS 7.0 / PTE 65 across bands unless qualifying under recognized English-schooling pathways).\n\nSkilled-occupation listings and Temporary Graduate (Subclass 485) or NZ Post Study Work Visa rules sit entirely under the Australian Department of Home Affairs and Immigration New Zealand — consult official immigration portals or a MARA-registered / IAA-licensed migration adviser for individual visa guidance.',
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Registration.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university degrees qualify graduates for Paramedic registration in Australia and New Zealand?',
        answerEn:
          'In Australia, you must complete an undergraduate Bachelor of Paramedicine (or approved graduate-entry conversion degree) listed on paramedicineboard.gov.au; in New Zealand, you complete a prescribed NZ qualification (such as AUT’s or Whitireia’s BHSc in Paramedicine) recognized at paramediccouncil.org.nz/.',
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
      {
        questionEn: 'When did Paramedicine become a legally regulated health profession in Australia and New Zealand?',
        answerEn:
          'Australia brought paramedics under AHPRA and the Paramedicine Board of Australia in late 2018 (paramedicineboard.gov.au/Registration.aspx), and New Zealand commenced statutory registration under Te Kaunihera Manapou Paramedic Council on 1 January 2020 (paramediccouncil.org.nz/).',
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Registration.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
      {
        questionEn: 'Am I automatically registered as a paramedic on the day my university confers my degree?',
        answerEn:
          'No — degree conferral establishes academic eligibility, after which you must submit a separate practitioner application (and obtain an Annual Practising Certificate in New Zealand) meeting criminal-history, fitness, and English-language standards.',
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
      {
        questionEn: 'How does the Australian Paramedicine Board’s two-year graduate registration window work?',
        answerEn:
          'Graduates who lodge an AHPRA Paramedicine Board registration application within two years of finishing a Board-approved Australian degree do not have to satisfy the ongoing recency-of-practice requirement; check current rules on paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx.',
        sourceUrls: ['https://www.paramedicineboard.gov.au/Qualifications/Students-and-graduates.aspx'],
      },
      {
        questionEn: 'What non-academic check should international paramedicine applicants verify before enrolling?',
        answerEn:
          'Check vaccination/infection-control rules, AHPRA/Council clinical English standards, driver-licence requirements for ambulance placements, and whether public state ambulance graduate-intern intakes accept temporary post-study work visa holders.',
        sourceUrls: [
          'https://www.paramedicineboard.gov.au/Registration.aspx',
          'https://paramediccouncil.org.nz/',
        ],
      },
    ],
  },

  'optometry-degrees-in-australia-and-new-zealand': {
    descriptionEn:
      'OCANZ-accredited Optometry degrees & therapeutic ocular licensure in Australia (Optometry Board of Australia / AHPRA — BVisSci+MOptom, 4-year OD at Melbourne) and New Zealand (University of Auckland BOptom & ODOB at odob.health.nz).',
    sections: [
      {
        headingEn: 'Therapeutic ocular practice versus ophthalmology and optical dispensing',
        bodyEn:
          'Modern optometrists across Australia and New Zealand practise as primary-care eye clinicians — performing slit-lamp biomicroscopy, OCT retinal imaging, refraction, and scheduled topical therapeutic prescribing for anterior-eye disease and glaucoma co-management (distinct from surgical medical ophthalmologists and lens-fitting dispensing opticians).\n\nPractising lawfully requires completing a programme accredited by the Optometry Council of Australia and New Zealand (ocanz.org/accreditation/programs-of-study/) followed by statutory practitioner registration with AHPRA’s Optometry Board of Australia (optometryboard.gov.au/) or New Zealand’s Optometrists and Dispensing Opticians Board (odob.health.nz/). This guide provides general educational information, not clinical, licensing, or immigration advice.',
        sourceUrls: [
          'https://www.optometryboard.gov.au/',
          'https://ocanz.org/accreditation/programs-of-study/',
          'https://odob.health.nz/site/registration/registered/overview',
        ],
      },
      {
        headingEn: 'OCANZ-accredited Australian university architectures: combined BVisSci/MOptom, Melbourne OD, and 3.5-year Deakin',
        bodyEn:
          'Under the National Scheme administered via AHPRA (ahpra.gov.au/, optometryboard.gov.au/), only degrees accredited by OCANZ (ocanz.org/accreditation/programs-of-study/) and approved by the Optometry Board of Australia confer domestic graduate eligibility (including scheduled-medicines therapeutic endorsement baked into modern accredited curricula).\n\nAustralian providers structure OCANZ-accredited training across three distinct university models: combined five-year (or accelerated 3.5-year) double/packaged Bachelor of Vision Science + Master of Optometry sequences (such as UNSW Sydney’s BVisSci/MClinicalOptom, QUT, Flinders, University of Canberra, and Deakin’s accelerated 10-trimester Waurn Ponds programme) alongside the University of Melbourne’s four-year graduate-entry Doctor of Optometry (OD) and UWA’s postgraduate Doctor of Optometry.',
        bullets: [
          'Joint trans-Tasman accrediting council: OCANZ (ocanz.org/accreditation/programs-of-study/); Australian regulator: Optometry Board of Australia (AHPRA)',
          'Combined school-leaver pathways: Bachelor of Vision Science + Master of Optometry (e.g. UNSW Sydney, QUT, Flinders, Canberra, Deakin accelerated trimester track)',
          'Graduate-entry doctoral pathways: 4-year Doctor of Optometry (OD) at the University of Melbourne and UWA Doctor of Optometry',
          'Inspect OCANZ’s current accredited-programs table to confirm active therapeutic endorsement approval and campus delivery',
        ],
        sourceUrls: [
          'https://ocanz.org/accreditation/programs-of-study/',
          'https://www.optometryboard.gov.au/',
        ],
      },
      {
        headingEn: 'New Zealand’s sole accredited school: University of Auckland BOptom and ODOB licensure',
        bodyEn:
          'In Aotearoa New Zealand, domestic pre-registration optometry training is delivered through a single OCANZ-accredited qualification: the five-year Bachelor of Optometry (BOptom) taught at Waipapa Taumata Rau — University of Auckland’s Grafton clinical health campus (ocanz.org/accreditation/programs-of-study/).\n\nGraduates apply to New Zealand’s Optometrists and Dispensing Opticians Board (odob.health.nz/site/registration/registered/overview) for registration in the Optometrist scope of practice (with scheduled therapeutic medicines authority integrated) plus an Annual Practising Certificate. Because OCANZ accredits across both countries, an OCANZ-accredited Australian or Auckland degree carries reciprocal academic recognition on both sides of the Tasman.',
        sourceUrls: [
          'https://ocanz.org/accreditation/programs-of-study/',
          'https://odob.health.nz/site/registration/registered/overview',
        ],
      },
      {
        headingEn: 'High-ATAR / Year-1 BSc Stage-2 gates, GAMSAT/OAT graduate selection, and clinical IELTS',
        bodyEn:
          'Because clinical eye-clinic chairs are tightly capped across fewer than ten Australasian universities, entry thresholds are rigorous. School-leaver tracks such as UNSW Sydney demand top-percentile ATAR / IB / A-Level science profiles; the University of Auckland admits students into Part II BOptom competitively after completing specified Year-1 BSc / Biomedical Science core papers, MMI interviews, and GPA ranking; and Melbourne’s graduate-entry OD screens biomedicine bachelor GPAs alongside GAMSAT (or OAT/MCAT for offshore international applicants).\n\nInternational entrants must also satisfy elevated clinical English thresholds (commonly IELTS Academic 7.0 overall with 6.5–7.0 sub-bands or equivalent PTE Academic / TOEFL iBT / OET scores — check AHPRA’s English registration standard early at ahpra.gov.au/).',
        bullets: [
          'School-leaver combined degrees: top-band secondary Chemistry/Physics/Mathematics grades (or Auckland Year-1 BSc + MMI selection into Part II)',
          'Graduate-entry Doctor of Optometry (Melbourne / UWA): biomedicine/vision-science prerequisites + GAMSAT/OAT/MCAT per university rules',
          'Clinical English gates: verify both university admission floors and AHPRA/ODOB practitioner registration English standards (ahpra.gov.au/)',
          'Beware standalone 3-year Bachelor of Vision Science offers without the linked Master of Optometry if clinical licensure is your goal',
        ],
        sourceUrls: [
          'https://www.ahpra.gov.au/',
          'https://ocanz.org/accreditation/programs-of-study/',
        ],
      },
      {
        headingEn: 'Transitioning from final clinical externships to AHPRA or ODOB registration rolls',
        bodyEn:
          'Final-year optometry trainees complete extended metropolitan, rural, hospital-ophthalmology, and pediatric/low-vision clinical externships before lodging their practitioner application with AHPRA’s Optometry Board of Australia (optometryboard.gov.au/) or New Zealand’s ODOB (odob.health.nz/site/registration/registered/overview), documenting criminal-history checks, professional indemnity insurance, and English compliance.\n\nOptometrists who earned their primary qualification outside Australia or New Zealand cannot use this domestic graduate route — they sit the separate OCANZ Competency in Optometry Examination (COE) and ocular therapeutics assessments.',
        sourceUrls: [
          'https://www.optometryboard.gov.au/',
          'https://odob.health.nz/site/registration/registered/overview',
          'https://ocanz.org/accreditation/programs-of-study/',
        ],
      },
      {
        headingEn: 'Regional eye-health practice, Subclass 485 / NZ Post Study Work visas, and regulatory verification',
        bodyEn:
          'Registered optometrists practise across independent community practices, national corporate clinics, public hospital ophthalmology outpatient teams, and rural outreach clinics.\n\nInternational graduates planning onshore employment examine Australia’s Temporary Graduate visa (Subclass 485) or New Zealand’s Post Study Work Visa alongside skilled-migration occupation lists. Visa rules and ANZSCO/OSCA occupation lists are set solely by Home Affairs and Immigration New Zealand — verify active immigration criteria on official government portals or consult a MARA-registered / IAA-licensed migration adviser.',
        sourceUrls: [
          'https://www.ahpra.gov.au/',
          'https://odob.health.nz/site/registration/registered/overview',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is the authoritative list of accredited optometry degrees across Australia and New Zealand?',
        answerEn:
          'The Optometry Council of Australia and New Zealand publishes the definitive trans-Tasman list of accredited university programmes (and any conditions) at ocanz.org/accreditation/programs-of-study/.',
        sourceUrls: ['https://ocanz.org/accreditation/programs-of-study/'],
      },
      {
        questionEn: 'Can I register as an Australian optometrist with only a 3-year Bachelor of Vision Science?',
        answerEn:
          'No — in Australia’s combined-degree universities (such as UNSW, QUT, Flinders, Canberra, or Deakin), you must complete BOTH the Bachelor of Vision Science and the accredited Master of Optometry (or a 4-year graduate-entry Doctor of Optometry at Melbourne/UWA) to qualify for Optometry Board of Australia registration (optometryboard.gov.au/).',
        sourceUrls: [
          'https://www.optometryboard.gov.au/',
          'https://ocanz.org/accreditation/programs-of-study/',
        ],
      },
      {
        questionEn: 'Which university teaches accredited optometry in New Zealand?',
        answerEn:
          'The University of Auckland teaches New Zealand’s sole OCANZ-accredited optometry degree — the five-year Bachelor of Optometry (BOptom), leading to registration with ODOB (odob.health.nz/site/registration/registered/overview).',
        sourceUrls: [
          'https://ocanz.org/accreditation/programs-of-study/',
          'https://odob.health.nz/site/registration/registered/overview',
        ],
      },
      {
        questionEn: 'Are Australian OCANZ-accredited optometry degrees recognized in New Zealand and vice versa?',
        answerEn:
          'Yes — because OCANZ (ocanz.org/accreditation/programs-of-study/) accredits programmes jointly for both countries (and Trans-Tasman Mutual Recognition applies to registered practitioners), graduates of an OCANZ-accredited degree in either country meet the academic qualification standard across both boards.',
        sourceUrls: [
          'https://ocanz.org/accreditation/programs-of-study/',
          'https://odob.health.nz/site/registration/registered/overview',
        ],
      },
      {
        questionEn: 'How does selection into the University of Auckland BOptom or Melbourne OD work?',
        answerEn:
          'Auckland selects into Part II BOptom after a competitive common first year of BSc/Biomedical Science courses plus an MMI interview, whereas Melbourne’s four-year Doctor of Optometry is a postgraduate degree selecting bachelor graduates via GPA and GAMSAT/OAT/MCAT.',
        sourceUrls: ['https://ocanz.org/accreditation/programs-of-study/'],
      },
      {
        questionEn: 'Why must international optometry students check AHPRA English standards before graduation?',
        answerEn:
          'Even after earning an Australian optometry degree in English, initial AHPRA registration (ahpra.gov.au/, optometryboard.gov.au/) enforces its own Health Practitioner English Language Skills Registration Standard (such as higher IELTS/PTE/OET single- or two-sitting scores unless holding 6 years of qualifying English schooling).',
        sourceUrls: ['https://www.ahpra.gov.au/', 'https://www.optometryboard.gov.au/'],
      },
    ],
  },

  'beyond-top-ranked-new-zealand-universities-comparing-all-eight': {
    descriptionEn:
      'Specialization-first breakdown of all 8 public New Zealand universities under Universities NZ (universitiesnz.ac.nz) — Auckland & Otago vs Canterbury Engineering, Massey Veterinary/Aviation, Victoria Wellington Law/Policy, Waikato Management/CS, AUT Applied Health/Tech, and Lincoln Agritech.',
    sections: [
      {
        headingEn: 'All eight public Crown universities inside New Zealand’s CUAP quality framework',
        bodyEn:
          'Aotearoa New Zealand charters exactly eight universities — every one of them a public, autonomous research-led institution coordinated through Universities New Zealand — Te Pōkai Tara (universitiesnz.ac.nz/universities) with degree approvals audited peer-to-peer by the Committee on University Academic Programmes (CUAP) onto Levels 7–10 of the New Zealand Qualifications Framework.\n\nWhile global generalist rankings focus heavily on institutional publication volume at Auckland and Otago, New Zealand allocates scarce national professional schools (such as Veterinary Science, Forestry, Optometry, Aviation, and Viticulture) deliberately across the entire eight-campus network. Inspect official .ac.nz portals and studywithnewzealand.govt.nz/ by discipline first.',
        bullets: [
          'Waipapa Taumata Rau — University of Auckland (Auckland)',
          'Ōtākou Whakaihu Waka — University of Otago (Dunedin, plus Christchurch & Wellington clinical campuses)',
          'Te Wānanga Aronui o Tāmaki Makau Rau — Auckland University of Technology / AUT (Auckland)',
          'Te Herenga Waka — Victoria University of Wellington (Wellington)',
          'Te Whare Wānanga o Waitaha — University of Canterbury (Christchurch)',
          'Te Kunenga ki Pūrehuroa — Massey University (Palmerston North, Auckland Albany & Wellington)',
          'Te Whare Wānanga o Waikato — University of Waikato (Hamilton & Tauranga coastal campus)',
          'Te Whare Wānaka o Aoraki — Lincoln University (Lincoln, Selwyn District near Christchurch)',
        ],
        sourceUrls: [
          'https://www.universitiesnz.ac.nz/universities',
          'https://www.studywithnewzealand.govt.nz/',
        ],
      },
      {
        headingEn: 'Medical-school hosts and comprehensive scale: University of Auckland versus University of Otago',
        bodyEn:
          'Auckland and Otago share New Zealand’s two historic medical schools yet offer contrasting student geographies. Based across central City, Grafton, and Newmarket precincts in New Zealand’s largest commercial metropolis (1.7M+ population), the University of Auckland pairs broad engineering, commerce, law, and architecture faculties with New Zealand’s sole Optometry and Pharmacy-at-Auckland cohorts.\n\nOn the South Island, the University of Otago (founded 1869) anchors Dunedin’s walkable North Dunedin collegiate quarter — known for its Health Sciences First Year (HSFY) gateway into Medicine, New Zealand’s sole Bachelor of Dental Surgery (BDS) faculty, Physiotherapy, Pharmacy, and Surveying.',
        sourceUrls: ['https://www.universitiesnz.ac.nz/universities'],
      },
      {
        headingEn: 'Exclusive national faculties and disciplinary niches across the other six universities',
        bodyEn:
          'Looking past the two oldest campuses uncovers exclusive national monopolies and specialized laboratory ecosystems across the remaining six Crown universities (universitiesnz.ac.nz/universities):',
        bullets: [
          'University of Canterbury (Ilam campus, Christchurch) — recognized strength in Civil, Structural, Earthquake, Chemical, Mechanical & Forestry Engineering (home to NZ’s sole School of Forestry) and Antarctic/aerospace sciences',
          'Massey University (Manawatū Palmerston North, Albany & Wellington) — hosts New Zealand’s sole AVMA-accredited Bachelor of Veterinary Science (BVSc), Bachelor of Aviation (professional pilot track), food technology, and Toi Rauwhārangi creative arts',
          'Victoria University of Wellington — steps from Parliament and the Supreme Court at Pipitea/Kelburn/Te Aro, noted for public law, international relations, public policy, earth/Antarctic climate science, and architectural design',
          'University of Waikato (Hamilton & Tauranga) — Triple-Crown (AACSB, EQUIS, AMBA) Waikato Management School, cybersecurity/AI computing, Māori & Indigenous studies, and Tauranga coastal marine science (plus planned graduate medical developments)',
          'AUT (Central, North & South Auckland) — practice-embedded health sciences (paramedicine, physiotherapy, podiatry, oral health), hospitality, communications, and engineering technology with compulsory workplace learning',
          'Lincoln University (20 minutes from Christchurch) — specialist land-based research campus dedicated to agribusiness, viticulture & oenology, landscape architecture, valuation/property, and environmental management',
        ],
        sourceUrls: [
          'https://www.universitiesnz.ac.nz/universities',
          'https://www.studywithnewzealand.govt.nz/',
        ],
      },
      {
        headingEn: 'Matching professional accreditation, campus rent economics, and NCEA UE equivalents',
        bodyEn:
          'Evaluate New Zealand’s eight universities on four concrete criteria rather than a single global rank number: first, statutory professional monopoly (if you want Veterinary Science you must pick Massey; Dentistry requires Otago; Forestry requires Canterbury); second, Engineering New Zealand Washington Accord vs Sydney Accord accreditation; third, weekly accommodation rent (Palmerston North, Dunedin, Lincoln/Christchurch, and Hamilton generally undercut central Auckland and Wellington); and fourth, direct country-specific entry equivalents and two-year IELTS/TOEFL/PTE floors published on each .ac.nz admissions page.',
        bullets: [
          'Check exclusive professional-school locations (Veterinary at Massey, Dentistry at Otago, Forestry at Canterbury, Optometry at Auckland)',
          'Verify Engineering New Zealand, Triple-Crown business, or NZ health-council accreditation per degree code',
          'Compare weekly hall and shared-flatting rents between Auckland/Wellington and Christchurch, Dunedin, Hamilton, or Palmerston North',
          'Note that domestic-rate PhD tuition policy applies uniformly to onshore international PhD candidates across all 8 NZ universities',
        ],
        sourceUrls: [
          'https://www.studywithnewzealand.govt.nz/',
          'https://www.universitiesnz.ac.nz/universities',
        ],
      },
      {
        headingEn: 'CUAP statutory parity and separating NZ Student Visa rules from Australian policy',
        bodyEn:
          'Because CUAP and Universities New Zealand audit academic standards across all eight universities onto identical NZQF Level 7 (Bachelor), Level 8 (Honours/PGDip), Level 9 (Master’s), and Level 10 (Doctoral) tiers — and Immigration New Zealand treats NZQF Level 7+ bachelor’s/postgraduate degrees from all eight identically under national visa rules — choosing Canterbury, Waikato, Lincoln, Massey, Victoria, or AUT carries full statutory equivalence.\n\nThis guide provides general educational information, not immigration advice — verify active Fee Paying Student Visa financial proof and post-study settings directly at immigration.govt.nz/study/study-visas/.',
        sourceUrls: [
          'https://www.universitiesnz.ac.nz/universities',
          'https://www.immigration.govt.nz/study/study-visas/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are there any private universities among New Zealand’s eight universities?',
        answerEn:
          'No — all eight New Zealand universities (Auckland, Otago, AUT, Victoria University of Wellington, Canterbury, Massey, Waikato, and Lincoln) are public Crown institutions quality-assured through Universities New Zealand and CUAP (universitiesnz.ac.nz/universities).',
        sourceUrls: ['https://www.universitiesnz.ac.nz/universities'],
      },
      {
        questionEn: 'Which New Zealand universities hold sole national faculties like Veterinary Science or Dentistry?',
        answerEn:
          'Massey University in Palmerston North operates New Zealand’s sole Veterinary Science (BVSc) school, Otago in Dunedin operates the sole Dentistry (BDS) school, Canterbury in Christchurch hosts the sole School of Forestry, and Auckland hosts the sole Optometry school.',
        sourceUrls: ['https://www.universitiesnz.ac.nz/universities'],
      },
      {
        questionEn: 'Do all eight New Zealand universities offer the domestic PhD tuition rate to onshore international doctoral students?',
        answerEn:
          'Under New Zealand government doctoral policy (studywithnewzealand.govt.nz/), new international PhD students residing in New Zealand while conducting doctoral research qualify for domestic-tier PhD tuition across all eight public universities; verify residency conditions on each university’s doctoral page.',
        sourceUrls: ['https://www.studywithnewzealand.govt.nz/'],
      },
      {
        questionEn: 'Does Immigration New Zealand favour Auckland or Otago over the other six universities for visas?',
        answerEn:
          'No — Immigration New Zealand (immigration.govt.nz/study/study-visas/) evaluates visa rules by NZQF qualification level (Levels 7–10) and provider category across all eight public universities equally.',
        sourceUrls: ['https://www.immigration.govt.nz/study/study-visas/'],
      },
      {
        questionEn: 'Where do I compare official entry requirements across all eight New Zealand universities?',
        answerEn:
          'Start on studywithnewzealand.govt.nz/ and universitiesnz.ac.nz/universities, then open each individual .ac.nz international admissions portal directly (since each university accepts direct online applications with no central clearinghouse).',
        sourceUrls: [
          'https://www.studywithnewzealand.govt.nz/',
          'https://www.universitiesnz.ac.nz/universities',
        ],
      },
    ],
  },

  'monthly-student-budget-by-city-australia-and-new-zealand': {
    descriptionEn:
      'City-tiered weekly-to-monthly student budgeting across Australia (AUD, studyaustralia.gov.au) and New Zealand (NZD, studywithnewzealand.govt.nz) — weekly rent convention (×52÷12), OSHC vs NZ student insurance, Opal/Myki/AT HOP concessions, and Home Affairs vs INZ visa fund floors.',
    sections: [
      {
        headingEn: 'Converting Australasian weekly rent quotes (× 52 ÷ 12) into a realistic monthly AUD/NZD ledger',
        bodyEn:
          'One arithmetic quirk catches nearly every incoming international student off guard in both Australia and New Zealand: residential leases, university halls, and shared-flat rooms are advertised and collected **per week** (or fortnightly), NEVER as a calendar-month rent — and multiplying weekly rent by 4 understates your annual rent by a full four weeks! Always multiply advertised weekly AUD or NZD rent by **52 and divide by 12** (roughly 4.333 weeks/month) when constructing a monthly worksheet.\n\nPair official national calculators on studyaustralia.gov.au/en/life-in-australia/living-and-education-costs and studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living with your admitting university’s city accommodation schedule.',
        bullets: [
          'Accommodation rent (convert weekly AUD/NZD rate × 52 ÷ 12, plus upfront 4-week state/Tenancy Services rental bond)',
          'Supermarket groceries (Woolworths/Coles/Aldi in AU; Woolworths NZ/PAK’nSAVE/New World in NZ)',
          'Metropolitan transit cards (Opal in NSW, Myki in VIC, Translink Go Card in QLD, AT HOP in Auckland, Snapper/Metrocard in NZ)',
          'Electricity, gas, water & NBN/Fibre broadband (where excluded from private shared-house leases)',
          'Compulsory visa medical cover — Australian OSHC paid upfront across visa duration vs NZ compliant student insurance',
          'Course consumables, SIM mobile data, and Student Services & Amenities Fees (SSAF / SSF)',
        ],
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
      {
        headingEn: 'Three cost-of-living city tiers across Australian state capitals and New Zealand university towns',
        bodyEn:
          'Urban housing markets divide Australasian study destinations into three broad rent tiers. At the top tier sit inner Sydney (Kensington/Camperdown/Ultimo) and inner Melbourne (Parkville/Clayton corridors), alongside central Auckland and hillside Wellington in New Zealand. A middle tier spans Brisbane, Perth, Adelaide, Canberra, and Gold Coast in Australia alongside Christchurch and Tauranga/Hamilton in New Zealand.\n\nRegional and collegiate cities — such as Geelong, Wollongong, Newcastle, Townsville, Toowoomba, Hobart, or Armidale in Australia, and Dunedin or Palmerston North in New Zealand — generally post lower shared-house room rates and shorter walkable commutes.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
      {
        headingEn: 'Catered residential colleges vs PBSA studios vs shared flatting and state Bond Authorities',
        bodyEn:
          'Compare total inclusive contract length before signing housing agreements: catered residential colleges (common around Parkville, Sydney, St Lucia, Crawley, Dunedin, and Christchurch) bundle three daily meals, academic tutorials, Wi-Fi, and power across 36–40 teaching weeks, whereas commercial Purpose-Built Student Accommodation (PBSA) studios and off-campus private share-houses typically lock 44-to-52-week leases.\n\nWhen renting privately off campus, ensure your refundable four-week security bond is lodged with the statutory state Rental Bond Board / RTBA (Australia) or Tenancy Services (New Zealand) rather than held informally.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
      {
        headingEn: 'Transit concession nuances (NSW/VIC international rules vs QLD/SA/WA/NZ) and grocery discipline',
        bodyEn:
          'Check state public-transit concession rules carefully before estimating daily travel: while Queensland (50c/concession Translink policies), South Australia, Western Australia, ACT, and New Zealand regional networks (AT HOP / Metlink tertiary concessions) extend tertiary student fares broadly, full-fee international undergraduates in New South Wales (Opal) and Victoria (Myki, outside optional discounted annual iUSEpass schemes) generally pay adult commuter fares unless on eligible government scholarships.\n\nChoosing a shared flat along a direct busway/light-rail corridor and shopping at discount grocers (Aldi in Australia; PAK’nSAVE in New Zealand) trims hundreds of dollars monthly.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
      {
        headingEn: 'Statutory visa solvency floors (Home Affairs Subclass 500 vs INZ) and fortnightly work caps',
        bodyEn:
          'Separately from your personal city spreadsheet, your visa file must document the exact statutory 12-month living-cost minimum fixed in immigration regulations — indexed in AUD by Australia’s Department of Home Affairs for Subclass 500 (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500) and set in NZD (commonly pro-rated per month or full year of study) by Immigration New Zealand (immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/).\n\nNever count projected casual wages toward visa financial evidence, and respect fortnightly/weekly term-time work ceilings once onshore. This guide provides general educational information, not financial or immigration advice — verify active AUD and NZD statutory fund requirements directly on immi.homeaffairs.gov.au and immigration.govt.nz.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why is multiplying weekly Australian or New Zealand rent by 4 an accounting mistake?',
        answerEn:
          'Because a 52-week year averages 4.333 weeks per calendar month, multiplying weekly rent by 4 under-budgets by four full weeks per year; always calculate monthly rent as (weekly rent × 52) ÷ 12 alongside studyaustralia.gov.au and studywithnewzealand.govt.nz calculators.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
      {
        questionEn: 'Do international students in Sydney and Melbourne automatically get half-price student train/tram fares?',
        answerEn:
          'Not on standard adult cards — NSW Opal and Victorian Myki restrict standard domestic tertiary concessions on full-fee international cohorts (though participating Victorian campuses offer the discounted annual iUSEpass), whereas states like QLD, SA, WA and NZ metro networks offer broader tertiary concessions; check your city transit operator.',
        sourceUrls: ['https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs'],
      },
      {
        questionEn: 'How do Australia’s OSHC and New Zealand’s international student insurance billing differ?',
        answerEn:
          'Australian Subclass 500 applicants normally purchase Overseas Student Health Cover (OSHC) upfront for the entire proposed visa duration prior to visa grant (immi.homeaffairs.gov.au), whereas New Zealand providers typically invoice compliant travel/medical insurance annually alongside tuition.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
      {
        questionEn: 'Where do I verify the exact AUD or NZD living-cost figure required for my student visa?',
        answerEn:
          'Check the Australian Department of Home Affairs Subclass 500 Document Checklist Tool at immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500 for Australia, and Immigration New Zealand’s Student Fund Requirements page at immigration.govt.nz for New Zealand.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/',
        ],
      },
      {
        questionEn: 'Which university cities in Australia and New Zealand typically offer lower student rents than Sydney or Auckland?',
        answerEn:
          'Adelaide, Perth, regional Victorian/NSW/Queensland campuses (Geelong, Wollongong, Newcastle, Toowoomba), and New Zealand South Island / regional cities (Dunedin, Christchurch, Palmerston North, Hamilton) generally post lower weekly room rates than inner Sydney, Melbourne, or central Auckland.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs',
          'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living',
        ],
      },
    ],
  },

  'english-test-admission-vs-visa-australia-new-zealand': {
    descriptionEn:
      'Dual-gate divergence between academic Senate waivers (Medium-of-Instruction letters, internal campus diagnostics, ELICOS CoEs) and border migration controls in Australia (immi.homeaffairs.gov.au) and New Zealand (nzqa.govt.nz, immigration.govt.nz).',
    sections: [
      {
        headingEn: 'Why holding a faculty Offer of Place does not assure border migration clearance',
        bodyEn:
          'Prospective scholars heading to Australian or New Zealand campuses cross two autonomous language-screening jurisdictions: autonomous faculty admissions committees evaluating classroom comprehension, and sovereign border agencies enforcing statutory migration codes at the Department of Home Affairs (immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language) or Immigration New Zealand alongside NZQA regulatory frameworks (immigration.govt.nz, nzqa.govt.nz).\n\nWhenever a dean’s office grants a discretionary Medium-of-Instruction (MOI) waiver, relies on an internal university diagnostic quiz, or accepts a non-biometric web sitting outside migration schedules, candidates risk discovering after deposit remittance that their visa dossier still lacks compliant statutory proof.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language',
          'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/english-language-requirements/',
        ],
      },
      {
        headingEn: 'Australian Subclass 500 mismatch traps: MOI waivers, packaged ELICOS floors, and biometric venues',
        bodyEn:
          'Under Australian Migration Regulations governing Subclass 500 (immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language, studyaustralia.gov.au/en/plan-your-move/language-testing-organisations), case officers apply Ministerial thresholds covering three distinct tiers — direct-coursework minimums, 10-week packaged ELICOS minimums, and 20-week packaged ELICOS minimums — alongside narrow citizenship or five-year onshore/anglophone schooling exemptions and a strict 24-month certificate ceiling.\n\nThree common admission-versus-visa traps recur in ImmiAccount filings: first, an offshore Medium-of-Instruction letter from a non-exempt university rarely waives Home Affairs certificate demands even when an Australian registrar waived faculty testing; second, every home-computer web delivery (TOEFL Home, IELTS Online, OET@Home) is disqualified at the border; and third, packaged ELICOS CoEs still demand clearing Home Affairs’ statutory packaged floor.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language',
          'https://www.studyaustralia.gov.au/en/plan-your-move/language-testing-organisations',
        ],
      },
      {
        headingEn: 'New Zealand’s bifurcated architecture: CUAP university autonomy vs NZQA Rule 18 & INZ case-officer audits',
        bodyEn:
          'Aotearoa coordinates academic offers and border scrutiny differently from Canberra’s ImmiAccount matrix. Under NZQA’s Programme Approval, Recognition and Accreditation framework (nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/), polytechnics and private colleges must benchmark non-exempt enrolments strictly against NZQA’s statutory proficiency schedule (mandating supervised venue certificates issued within 24 months and barring home-computer deliveries), whereas the eight public Crown universities govern admission thresholds under CUAP academic charters.\n\nEven so, Immigration New Zealand officers adjudicating RealMe files (immigration.govt.nz) retain statutory discretion to inspect underlying certificates and query bona fide study readiness whenever unconventional institutional waivers appear.',
        sourceUrls: [
          'https://www2.nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/',
          'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/english-language-requirements/',
        ],
      },
      {
        headingEn: 'Pre-registration alignment protocol so a single certificate clears faculty and border desks',
        bodyEn:
          'Prevent duplicate examination fees and deferred semester starts by reconciling both rulebooks prior to scheduling a seat:',
        bullets: [
          'Audit overlap across your faculty syllabus page AND border schedules (Australia: immi.homeaffairs.gov.au; NZ polytechnics/PTEs: nzqa.govt.nz schedule + .ac.nz registry)',
          'Reserve strictly a supervised, biometric physical venue — avoiding "@Home" or web-delivered formats',
          'Target whichever composite and four-module threshold sits higher between faculty prerequisites (e.g. clinical 7.0) and Subclass 500 direct/ELICOS tiers',
          'Confirm single-session vs single-module resit policies across both your academic deanery/AHPRA board AND migration authorities',
          'Verify certificate issuance falls inside the 24-month validity span on both semester orientation day AND visa filing day',
        ],
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language',
          'https://www2.nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/',
        ],
      },
      {
        headingEn: 'Resolving an MOI-waived or home-delivered offer prior to ImmiAccount or RealMe submission',
        bodyEn:
          'Applicants already holding a faculty offer issued via an offshore Medium-of-Instruction letter, internal campus quiz, or home-delivered certificate should halt before paying visa lodgement charges: inspect immi.homeaffairs.gov.au first to see whether you qualify under a statutory passport, five-year anglophone schooling, or completed onshore Senior Secondary / AQF Certificate IV+ clause, and otherwise complete a supervised venue sitting before uploading visa evidence.\n\nThis guide supplies general educational context, not legal or migration advice — consult active Ministerial rules directly at immi.homeaffairs.gov.au, studyaustralia.gov.au, immigration.govt.nz, and nzqa.govt.nz.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language',
          'https://www.studyaustralia.gov.au/en/plan-your-move/language-testing-organisations',
          'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/english-language-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'If an Australian university waives testing based on my Medium-of-Instruction (MOI) letter, does Home Affairs waive it too?',
        answerEn:
          'Not automatically — an institutional MOI waiver satisfies only the university’s academic senate; unless you independently meet a statutory citizenship or qualifying-schooling exemption on immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language, ImmiAccount may still require a supervised venue score.',
        sourceUrls: ['https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language'],
      },
      {
        questionEn: 'How do I ensure one supervised sitting satisfies both my faculty offer and border officials?',
        answerEn:
          'Schedule a physical biometric venue recognized by both your admitting institution AND border authorities (immi.homeaffairs.gov.au or nzqa.govt.nz / .ac.nz charters) and clear the stricter composite and module thresholds within 24 months of filing.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language',
          'https://www2.nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/',
        ],
      },
      {
        questionEn: 'Why do New Zealand polytechnics and private colleges follow stricter fixed language tables than New Zealand’s eight universities?',
        answerEn:
          'NZQA’s statutory Programme Approval Rules bind ITPs and PTEs directly to NZQA’s published proficiency outcomes table (nzqa.govt.nz), whereas the eight public universities set academic entry via CUAP — though Immigration New Zealand (immigration.govt.nz) can audit language evidence across any student-visa file.',
        sourceUrls: [
          'https://www2.nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/',
          'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/english-language-requirements/',
        ],
      },
      {
        questionEn: 'Where should applicants check transition dates whenever Australian or New Zealand migration test rules change?',
        answerEn:
          'Verify effective test-sitting cut-off dates directly on immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language and studyaustralia.gov.au for Australia, and on immigration.govt.nz alongside nzqa.govt.nz for New Zealand.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language',
          'https://www.studyaustralia.gov.au/en/plan-your-move/language-testing-organisations',
          'https://www2.nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/',
        ],
      },
    ],
  },

  'how-to-study-in-new-zealand-complete-guide': {
    descriptionEn:
      'End-to-end roadmap to studying in Aotearoa New Zealand (studywithnewzealand.govt.nz) — NZQF Levels 7–10 across all 8 public Crown universities, direct .ac.nz portals, Pastoral Care Code of Practice, RealMe Fee Paying Student Visa filing, and arrival setup.',
    sections: [
      {
        headingEn: 'Aotearoa New Zealand’s NZQF Levels 7–10 tertiary sequence and Pastoral Care Code',
        bodyEn:
          'New Zealand anchors every degree inside the ten-level New Zealand Qualifications Framework (NZQF): Bachelor’s degrees sit at Level 7, Bachelor Honours and Postgraduate Diplomas at Level 8, Master’s degrees at Level 9, and PhDs at Level 10 (studywithnewzealand.govt.nz). Alongside vocational polytechnics (Te Pūkenga / regional ITP divisions) and NZQA-audited Private Training Establishments (PTEs), Aotearoa charters exactly eight public Crown universities quality-assured through Universities New Zealand (Te Pōkai Tara) and CUAP.\n\nBy law, no institution may enrol an international student unless it is an active signatory to NZQA’s Education (Pastoral Care of Tertiary and International Learners) Code of Practice. Verify active Code signatory status, tuition schedules, and immigration rules directly on official portals before paying deposits.',
        sourceUrls: [
          'https://www.studywithnewzealand.govt.nz',
          'https://www.immigration.govt.nz/study/study-visas/',
        ],
      },
      {
        headingEn: 'Stage 1 — Shortlist NZQF degrees by statutory accreditation, intake semester, and city',
        bodyEn:
          'Map your target qualification level and professional licensing board before comparing campus brochures (studywithnewzealand.govt.nz): check Engineering New Zealand (Washington/Sydney Accord), Nursing Council of NZ, Teaching Council, or Veterinary/Dental campus monopolies across the North Island (Auckland, Hamilton/Tauranga, Palmerston North, Wellington) and South Island (Christchurch, Lincoln, Dunedin).\n\nNew Zealand’s southern-hemisphere academic year opens Semester 1 in late February or early March and Semester 2 in July (with November–February summer research or trimester intakes on designated courses). Note also that onshore international PhD candidates pay domestic-tier doctoral tuition rates across all eight universities.',
        bullets: [
          'Match your target NZQF tier: Level 7 Bachelor’s, Level 8 PGDip/Honours, Level 9 Master’s (120–240 points), or Level 10 PhD',
          'Check Semester 1 (Feb/Mar) versus Semester 2 (July) commencing availability and closing dates per .ac.nz faculty page',
          'Compare North Island and South Island campus cities by subject accreditation and weekly room-rent budgets',
        ],
        sourceUrls: ['https://www.studywithnewzealand.govt.nz'],
      },
      {
        headingEn: 'Stage 2 — Lodge direct online applications on .ac.nz portals and secure an Offer of Place',
        bodyEn:
          'Unlike UCAS in the UK or state TACs in Australia, New Zealand runs no centralized national clearinghouse for international students — you submit online applications directly to each university’s own international portal (frequently with zero application fee for direct offshore submissions), uploading certified academic transcripts, grading-scale legends, passport bio-page, and two-year-valid IELTS Academic, TOEFL iBT, or PTE Academic scores.\n\nCandidates who clear academic and English prerequisites receive an unconditional Offer of Place (or clear remaining conditions on a Conditional Offer of Place, remit first-year tuition plus compulsory international medical/travel insurance, and obtain an official tuition-payment receipt).',
        sourceUrls: ['https://www.studywithnewzealand.govt.nz'],
      },
      {
        headingEn: 'Stage 3 — Lodge your Fee Paying Student Visa via Immigration New Zealand’s RealMe portal',
        bodyEn:
          'Holding an unconditional Offer of Place and tuition receipt unlocks online visa submission via an Immigration New Zealand RealMe account (immigration.govt.nz/study/study-visas/). Standard Fee Paying Student Visa dossiers combine your compliant Offer of Place, tuition/accommodation receipts, statutory annual NZD living-cost solvency evidence (or Funds Transfer Scheme / FTS bank arrangements where required for specific nationalities), panel-physician chest X-ray / medical eMedical certificates, and police clearance certificates.\n\nThis guide provides general educational information, not legal or immigration advice — under New Zealand’s Immigration Advisers Licensing Act, verify active evidentiary checklists on immigration.govt.nz or consult an IAA-licensed adviser.',
        bullets: [
          'Create a RealMe login and upload a Code-signatory unconditional Offer of Place plus official tuition receipt',
          'Document Immigration New Zealand’s statutory annual NZD maintenance funds (or approved FTS transfer schedule)',
          'Complete eMedical panel-physician chest X-ray/medical exams and police clearances — verify rules at immigration.govt.nz',
        ],
        sourceUrls: ['https://www.immigration.govt.nz/study/study-visas/'],
      },
      {
        headingEn: 'Stage 4 — Structure NZD tuition, compliant student insurance, and weekly housing cash flow',
        bodyEn:
          'Separate annual NZD tuition invoices from weekly onshore living outgoings (studywithnewzealand.govt.nz): New Zealand halls of residence and private shared "flats" bill rent weekly or fortnightly (plus up to four weeks’ refundable bond lodged with NZ Government Tenancy Services), while compliant travel-and-medical insurance mandated under the Pastoral Care Code is normally billed on your university fee statement.\n\nConfirm whether your Fee Paying Student Visa eVisa carries the standard part-time in-term work endorsement (and full-time scheduled holiday or research-master’s/PhD work rights) on immigration.govt.nz/study/study-visas/, without relying on future casual wages to satisfy upfront visa fund proofs.',
        sourceUrls: [
          'https://www.studywithnewzealand.govt.nz',
          'https://www.immigration.govt.nz/study/study-visas/',
        ],
      },
      {
        headingEn: 'Stage 5 — Biosecurity arrival, IRD tax registration, NZ bank activation, and O-Week',
        bodyEn:
          'Once your electronic eVisa grant letter arrives, lock in catered/self-catered university halls or inspected Healthy Homes private accommodation and prepare strictly for New Zealand MPI border biosecurity declarations upon landing (declaring all food, plant matter, outdoor hiking boots, or prescription medicines).\n\nDuring international Orientation Week (O-Week), complete in-person passport and visa verification with campus international services, open a local New Zealand student bank account, apply online to Inland Revenue (IRD) for an IRD tax number before starting any part-time campus job, and load your tertiary transit concession card.',
        sourceUrls: [
          'https://www.studywithnewzealand.govt.nz',
          'https://www.immigration.govt.nz/study/study-visas/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are New Zealand’s eight public universities regulated compared with ITPs and PTEs?',
        answerEn:
          'All eight New Zealand universities are public Crown research universities audited through Universities New Zealand / CUAP across NZQF Levels 7–10, while regional polytechnics (ITPs) and Private Training Establishments (PTEs) are quality-assured directly by NZQA (studywithnewzealand.govt.nz).',
        sourceUrls: ['https://www.studywithnewzealand.govt.nz'],
      },
      {
        questionEn: 'Do international undergraduates apply to New Zealand universities through a single national portal?',
        answerEn:
          'No — New Zealand has no national undergraduate admissions clearinghouse; you apply directly online via each university’s own .ac.nz international admissions portal (studywithnewzealand.govt.nz).',
        sourceUrls: ['https://www.studywithnewzealand.govt.nz'],
      },
      {
        questionEn: 'Which documents from my New Zealand university are required before lodging a Student Visa on RealMe?',
        answerEn:
          'You normally require a formal unconditional Offer of Place from an NZQA Pastoral Care Code-signatory provider together with your official tuition-fee payment receipt (or scholarship award letter) before applying via RealMe at immigration.govt.nz/study/study-visas/.',
        sourceUrls: ['https://www.immigration.govt.nz/study/study-visas/'],
      },
      {
        questionEn: 'Where should I verify current NZD living-fund requirements and eVisa work rules?',
        answerEn:
          'Check Immigration New Zealand’s official student visa pages at immigration.govt.nz/study/study-visas/ alongside city budgeting resources on studywithnewzealand.govt.nz before assembling financial evidence.',
        sourceUrls: [
          'https://www.immigration.govt.nz/study/study-visas/',
          'https://www.studywithnewzealand.govt.nz',
        ],
      },
    ],
  },

  'entry-requirements-for-australian-universities': {
    descriptionEn:
      'AQF Levels 5–10 entry criteria across TEQSA-registered Australian universities (studyaustralia.gov.au) — Year-12 ATAR country conversions & subject prerequisites, WAM/GPA postgraduate benchmarks, CRICOS codes, ELICOS/Diploma pathways, and Subclass 500 English rules.',
    sections: [
      {
        headingEn: 'Course-level AQF tiers and mandatory CRICOS registration for onshore study',
        bodyEn:
          'Australian higher education operates without a single nationwide cut-off: every TEQSA-registered university sets faculty-by-faculty entry thresholds mapped to the Australian Qualifications Framework — AQF Level 7 (3-year Bachelor or 4-year embedded Honours), AQF Level 8 (Graduate Certificate / Graduate Diploma / Honours), AQF Level 9 (Master’s by Coursework or Extended), and AQF Level 10 (Doctoral / PhD) (studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study).\n\nFor international applicants requiring an onshore Student visa (Subclass 500), an additional legal prerequisite applies: the specific campus delivery mode MUST carry an active Commonwealth Register of Institutions and Courses for Overseas Students (CRICOS) code.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
      {
        headingEn: 'Academic thresholds: ATAR equivalencies, subject prerequisites, WAM/GPA, and HDR proposals',
        bodyEn:
          'Admissions assessors translate overseas transcripts onto Australian parity scales published on each university’s international country table (studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study): undergraduate entry converts overseas Year-12 credentials (such as GCE A-Levels, IB Diploma points, SAT/AP combinations, or Indian CBSE/ISC best-four percentages) into an equivalent selection rank alongside compulsory subject prerequisites (for example calculus-based Mathematical Methods, Chemistry, or Physics for Engineering and Biomedicine).\n\nAQF Level 9 Master’s coursework programmes screen AQF Level 7 bachelor comparability, Weighted Average Mark (WAM) or 4.0/7.0 GPA conversions, and cognate major credit rules (1-year, 1.5-year, or 2-year duration tiers), while Higher Degrees by Research (MPhil/PhD) require First/Upper-Second Honours or research-thesis equivalence plus principal-supervisor sign-off.',
        bullets: [
          'AQF Level 7 Undergraduate — Year-12 ATAR-equivalent selection rank + compulsory subject prerequisites (Maths/Sciences/Folio)',
          'AQF Level 8–9 Postgraduate Coursework — recognized Bachelor’s degree meeting WAM/GPA floor + cognate vs non-cognate volume-of-learning tier',
          'AQF Level 10 Doctoral / HDR — substantial prior research thesis component, academic referees, and confirmed supervisory panel',
        ],
        sourceUrls: ['https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study'],
      },
      {
        headingEn: 'Faculty English bands versus Home Affairs Subclass 500 test-centre instruments',
        bodyEn:
          'Australian universities publish tiered English schedules by discipline — baseline coursework degrees typically start around IELTS Academic 6.5 (no band below 6.0) or equivalent PTE Academic, TOEFL iBT, or Cambridge C1 Advanced scores, whereas AHPRA-regulated health degrees, accredited Initial Teacher Education (AITSL), and Juris Doctor / LLB degrees enforce 7.0–7.5 overall and sub-band minimums.\n\nCrucially, university English policies and Australian Department of Home Affairs Student visa (Subclass 500) legislative instruments (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500) operate independently: Home Affairs rejects remote/at-home test editions, enforces strict 24-month test-date recency, and specifies separate direct-entry versus packaged-ELICOS minimum scores.',
        bullets: [
          'Secure test-centre editions of IELTS Academic, PTE Academic, TOEFL iBT, Cambridge C1, or OET (health courses)',
          'Check discipline-elevated sub-band rules on Law, Nursing, Medicine, Allied Health, and Initial Teacher Education',
          'Verify Home Affairs Subclass 500 legislative test-score floors and test-date rules separately at immi.homeaffairs.gov.au',
        ],
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
      {
        headingEn: 'Faculty-specific selection tests, creative folios, and cognate credit assessments',
        bodyEn:
          'Competitive professional faculties layer non-grade hurdles atop academic transcripts (studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study): Medicine and Dentistry require ISAT, UCAT ANZ, GAMSAT, or MCAT scores paired with Multiple Mini Interviews (MMIs); Initial Teacher Education requires a non-academic personal-attributes capability assessment (such as Casper or Teaching Questionnaire); Architecture, Fine Arts, and Music require digital design portfolios or auditions; and MBA/executive master’s programmes evaluate GMAT/GRE or verified managerial experience.\n\nApplicants seeking Recognition of Prior Learning (RPL) or credit transfer must also supply unit-by-unit official syllabus outlines for faculty mapping.',
        sourceUrls: ['https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study'],
      },
      {
        headingEn: 'Packaged Foundation, AQF Level 5 Diploma-to-Year-2, and ELICOS bridging CoEs',
        bodyEn:
          'Applicants holding an 11-year secondary certificate, a Year-12 score slightly below direct Bachelor entry, or an English score within packaged range commonly utilize university-owned or affiliated pathway colleges (studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study): Foundation Studies programmes bridge into Year 1 of a Bachelor’s degree, AQF Level 5 Higher Education Diplomas articulate with 8 units (1 year) of credit directly into Bachelor Year 2 upon meeting progression WAMs, and ELICOS academic-English blocks precede conditional offers under packaged Confirmations of Enrolment (CoEs).\n\nThis guide provides general educational information, not immigration advice — verify packaged CoE, Genuine Student (GS), and Subclass 500 rules directly on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language exams satisfy both Australian universities and Subclass 500 visa rules?',
        answerEn:
          'In-person test-centre sittings of IELTS Academic, PTE Academic, TOEFL iBT, Cambridge C1 Advanced, and (for health fields) OET are widely recognized, provided your test date and score satisfy both your university faculty table and current Home Affairs Subclass 500 rules (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500).',
        sourceUrls: [
          'https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
      {
        questionEn: 'Why do Master’s degrees at the same Australian university list 1-year, 1.5-year, and 2-year versions?',
        answerEn:
          'Under Australian Qualifications Framework (AQF Level 9) volume-of-learning rules, a 2-year track admits graduates from any discipline, whereas 1.5-year and 1-year tracks award advanced standing to applicants holding a cognate bachelor’s degree or AQF Level 8 Honours in the same field (studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study).',
        sourceUrls: ['https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study'],
      },
      {
        questionEn: 'How do Foundation Programs differ from Higher Education Diplomas for Australian undergraduate entry?',
        answerEn:
          'Foundation Programs prepare Year-11 or non-equivalent Year-12 students to enter Year 1 of a Bachelor’s degree, whereas an AQF Level 5 Higher Education Diploma teaches first-year university units in smaller classes and articulates eligible completers directly into Year 2 of the linked Bachelor’s degree.',
        sourceUrls: ['https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study'],
      },
    ],
  },

  'unsw-sydney-admission-guide': {
    descriptionEn:
      'Applying to UNSW Sydney (unsw.edu.au) — Kensington & Paddington Sydney campuses, UNSW Apply Online vs UAC International, the UNSW3+ three-term calendar (T1 Feb / T2 Jun / T3 Sep + 48 UoC annual load), UNSW College pathways, and Subclass 500 CoE steps.',
    sections: [
      {
        headingEn: 'UNSW Sydney’s Kensington & Paddington campuses and CRICOS degree scope',
        bodyEn:
          'Headquartered on its 38-hectare Kensington campus in Sydney’s eastern suburbs (served directly by Sydney’s L2/L3 Randwick and Kingsford Light Rail from Central Station) alongside the Paddington Art & Design campus and UNSW Canberra, UNSW Sydney anchors Australia’s Group of Eight in Engineering, Computer Science, Business (AGSM), Law & Justice, Built Environment, and Medicine & Health (unsw.edu.au/study/how-to-apply).\n\nBecause selection ranks, assumed knowledge, annual Units of Credit (UoC) tuition rates, and commencing term availability shift each academic cycle, cross-check your exact four-digit UNSW program code and CRICOS code on unsw.edu.au before submitting.',
        sourceUrls: ['https://www.unsw.edu.au/study/how-to-apply'],
      },
      {
        headingEn: 'UNSW Apply Online direct portal versus UAC International and HDR pre-submission',
        bodyEn:
          'UNSW routes applicants through distinct admission channels based on citizenship status and secondary curriculum (unsw.edu.au/study/how-to-apply): Australian/New Zealand citizens, Australian Permanent Residents, and Permanent Humanitarian visa holders apply as domestic cohorts via UAC, whereas everyone else applies as an international fee-paying candidate.\n\nMost offshore international undergraduate and postgraduate coursework candidates lodge directly through the **UNSW Apply Online** portal (or via an official UNSW-appointed education agent). However, international students currently completing an Australian Year 12 qualification (such as NSW HSC or interstate Year 12) or an onshore IB Diploma apply through **UAC International**, BMed/MD Medicine candidates observe early specialized UCAT ANZ/ISAT and interview deadlines, and PhD / Master by Research applicants secure supervisor alignment and HDR clearance prior to formal submission.',
        bullets: [
          'Offshore international UG & PG coursework: lodge via UNSW Apply Online (unsw.edu.au/study/how-to-apply) or a UNSW agent',
          'International students sitting an Australian Year 12 or onshore IB Diploma in Australia/NZ: apply via UAC International',
          'Check early cut-offs for BMed/MD Medicine (ISAT/UCAT ANZ + interview) and HDR supervisor pre-approval for PhD/MPhil',
        ],
        sourceUrls: ['https://www.unsw.edu.au/study/how-to-apply'],
      },
      {
        headingEn: 'The UNSW3+ academic calendar: T1 (Feb), T2 (Jun), T3 (Sep), and 48-UoC annual loads',
        bodyEn:
          'Unlike standard two-semester Australian universities, UNSW operates the **UNSW3+** three-term calendar comprising three 10-week teaching terms (each containing a dedicated mid-term Flexibility Week) starting in **Term 1 (February)**, **Term 2 (June)**, and **Term 3 (September)**, plus an optional condensed Summer Term in January (unsw.edu.au/study/your-future/about-trimesters).\n\nUnder UNSW3+, a standard single course carries 6 Units of Credit (UoC), and a standard full-time international annual load equals **48 UoC (eight courses per year)** — letting students enrol in three courses in two terms and two courses in the remaining term (for example a 3+3+2 or 3+2+3 rhythm) while satisfying CRICOS full-time progression rules. Always confirm which terms (T1, T2, or T3) open for commencing entry on your specific degree.',
        sourceUrls: ['https://www.unsw.edu.au/study/your-future/about-trimesters'],
      },
      {
        headingEn: 'Direct-entry academic tables, UNSW English waivers, and UNSW College pathways',
        bodyEn:
          'UNSW evaluates undergraduate direct entry using published international secondary tables (converting GCE A-Levels, IB Diploma scores, SAT/AP combinations, Gaokao, or Indian CBSE/ISC scores onto UNSW’s selection scale) alongside assumed subject knowledge such as Mathematics Extension 1 or Physics, while postgraduate coursework programmes evaluate bachelor WAM conversions and cognate background (unsw.edu.au/study/how-to-apply).\n\nApplicants must also clear their faculty’s English policy tier (higher for Law, Medicine, Business, and Teaching than standard STEM bands). Students falling short of direct academic or English floors can package Kensington-based **UNSW College** pathways — including UNSW Foundation Studies, 12-month UNSW Diplomas (in Engineering, Computer Science, Science, Business, Architecture, or Media, articulating into Bachelor Year 2), or the University English Entry Course (UEEC).',
        sourceUrls: ['https://www.unsw.edu.au/study/how-to-apply'],
      },
      {
        headingEn: 'Accepting Online, OSHC coverage, eCoE issuance, and Subclass 500 visa rules',
        bodyEn:
          'Successful candidates accept through UNSW’s Accept Online portal, remit the required commencement tuition deposit, and arrange continuous Overseas Student Health Cover (OSHC) so UNSW Admissions can generate the electronic Confirmation of Enrolment (eCoE) needed for Australian Student visa (Subclass 500) lodgement (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500).\n\nEven when using UNSW’s internal UEEC English pathway, double-check that your underlying test-centre IELTS/PTE/TOEFL score and Genuine Student documentation meet active Home Affairs legislative instruments. This guide provides general educational information, not immigration advice — verify current Subclass 500 rules directly on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.unsw.edu.au/study/how-to-apply',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does course load work across the year under UNSW’s three-term (UNSW3+) calendar?',
        answerEn:
          'UNSW runs Term 1 (February), Term 2 (June), and Term 3 (September) plus an optional January Summer Term; full-time international students normally complete eight 6-UoC courses (48 Units of Credit) per year, split as 3, 3, and 2 courses across the three terms (unsw.edu.au/study/your-future/about-trimesters).',
        sourceUrls: ['https://www.unsw.edu.au/study/your-future/about-trimesters'],
      },
      {
        questionEn: 'Who counts as a domestic versus an international applicant at UNSW Sydney?',
        answerEn:
          'Australian citizens, New Zealand citizens, Australian Permanent Residents, and Australian Permanent Humanitarian visa holders are assessed as domestic applicants; all other nationalities and temporary visa holders apply via UNSW’s international route (unsw.edu.au/study/how-to-apply).',
        sourceUrls: ['https://www.unsw.edu.au/study/how-to-apply'],
      },
      {
        questionEn: 'When does an international student apply to UNSW through UAC instead of UNSW Apply Online?',
        answerEn:
          'International applicants completing an Australian Year 12 curriculum (such as the NSW HSC) or an onshore IB Diploma apply via UAC International, whereas offshore international undergraduate and postgraduate coursework applicants submit directly through UNSW Apply Online or an authorised UNSW agent.',
        sourceUrls: ['https://www.unsw.edu.au/study/how-to-apply'],
      },
      {
        questionEn: 'What pathway options exist at Kensington if my grades or English fall just below direct UNSW entry?',
        answerEn:
          'UNSW College delivers UNSW Foundation Studies into Year 1, accredited UNSW Diplomas (Engineering, CS, Business, Science, Media, Architecture) articulating straight into Bachelor Year 2, and the University English Entry Course (UEEC) — check packaging rules on unsw.edu.au/study/how-to-apply.',
        sourceUrls: ['https://www.unsw.edu.au/study/how-to-apply'],
      },
    ],
  },

  'nursing-courses-in-australia-for-international-students': {
    descriptionEn:
      'ANMAC-accredited Nursing degrees in Australia for international students — 3-year Bachelor of Nursing vs 2-year Master of Nursing Practice, 800+ clinical placement hours, NMBA & AHPRA Division 1 RN registration standards (nursingmidwiferyboard.gov.au), and English rules.',
    sections: [
      {
        headingEn: 'Division 1 Registered Nurse (RN) university pathways versus VET Enrolled Nursing',
        bodyEn:
          'Australia divides regulated nursing scopes between Division 2 Enrolled Nurses (ENs, trained via vocational TAFE/VET Diplomas of Nursing) and **Division 1 Registered Nurses (RNs)** educated at university on the Australian Qualifications Framework (nursingmidwiferyboard.gov.au, studyaustralia.gov.au). International students targeting RN practice choose between a three-year AQF Level 7 **Bachelor of Nursing** (for school-leavers, or 2-year accelerated advanced-standing tracks for overseas-diploma nurses) and a two-year AQF Level 9 **graduate-entry Master of Nursing Practice** (for holders of a non-nursing bachelor’s degree meeting human-biology prerequisites).\n\nThis guide summarizes academic and statutory licensure structures for educational reference — it is not clinical, career, or immigration advice.',
        sourceUrls: [
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.studyaustralia.gov.au',
        ],
      },
      {
        headingEn: 'ANMAC programme accreditation, AHPRA Student Register, and NMBA RN licensure',
        bodyEn:
          'Under Australia’s Health Practitioner Regulation National Law, the **Australian Nursing and Midwifery Accreditation Council (ANMAC)** audits university nursing curricula, the **Nursing and Midwifery Board of Australia (NMBA)** approves qualifying programmes and sets Registered Nurse Standards for Practice, and **AHPRA** (ahpra.gov.au) maintains the national register (automatically placing enrolled nursing students onto the AHPRA Student Register during clinical training).\n\nBefore accepting any nursing offer, search AHPRA/NMBA’s official **Approved Programs of Study** database (nursingmidwiferyboard.gov.au) to confirm your exact campus and course title lead to Division 1 General Registration as a Registered Nurse (distinct from non-registration postgraduate nursing leadership/education master’s degrees designed for already-licensed nurses!).',
        bullets: [
          'ANMAC accredits university nursing curricula; NMBA approves courses for Division 1 RN registration',
          'AHPRA administers the Student Register during study and practitioner registration upon degree completion',
          'Distinguish pre-registration RN degrees (BN / pre-registration MNursPrac) from post-registration clinical master’s tracks',
          'Confirm active campus approval directly on nursingmidwiferyboard.gov.au and ahpra.gov.au prior to tuition deposit',
        ],
        sourceUrls: [
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
      {
        headingEn: 'NMBA English Language Skills Registration Standard (7.0 across four skills) at admission AND graduation',
        bodyEn:
          'Unlike general university degrees that accept IELTS 6.0–6.5 sub-bands or short ELICOS waivers, ANMAC-accredited pre-registration Australian nursing faculties align **course admission English** closely with the **NMBA English Language Skills Registration Standard** (nursingmidwiferyboard.gov.au). Under NMBA’s test pathway, applicants normally present IELTS Academic 7.0 overall with a minimum 7.0 in Listening, Reading, Writing, and Speaking (or equivalent PTE Academic 65 across all four communicative skills, OET B/350 across all four sub-tests, or TOEFL iBT thresholds, subject to NMBA’s strict single-sitting or eligible two-sitting/6-month combination rules).\n\nCrucially, even after completing a 3-year Australian Bachelor of Nursing in English, international graduates who lack six years of qualifying school/tertiary English under NMBA’s extended-education pathway must STILL present a valid NMBA-compliant English score when applying to AHPRA at graduation.',
        sourceUrls: [
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
      {
        headingEn: '800+ hours of unpaid rostered clinical hospital placements and pre-clinical compliance',
        bodyEn:
          'To satisfy ANMAC Registered Nurse Accreditation Standards, every approved pre-registration Australian nursing degree integrates a **minimum of 800 hours of unpaid, supervised workplace clinical experience** (excluding campus simulation-lab hours) across acute medical-surgical hospital wards, mental health, aged care, perioperative/emergency settings, and community health.\n\nBefore stepping onto a state health department ward in Semester 1, international nursing students must clear strict mandatory clinical compliance checks: full adult and healthcare-worker vaccination serology (Hepatitis B immunity, MMR, Varicella, dTpa, seasonal influenza, TB screening), an Australian National Police Check (plus home-country criminal clearance), a state Working with Children Check (WWCC / Blue Card), CPR certification, and N95 respiratory mask fit-testing.',
        sourceUrls: [
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.studyaustralia.gov.au',
        ],
      },
      {
        headingEn: 'CRICOS intake caps, GradStart hospital transition years, and Subclass 500 verification',
        bodyEn:
          'Because hospital clinical-placement beds are capped per health district, Australian nursing schools frequently close international intakes months ahead of February (Semester 1) or mid-year entries once clinical quotas fill — apply early via official university portals and budget for clinical uniforms, travel to outer-suburban/regional placement hospitals, and annual tuition updates (studyaustralia.gov.au).\n\nOnshore study requires an Australian Student visa (Subclass 500) with OSHC, while post-graduation hospital transition-to-practice ("GradStart") recruitment, ANMAC migration skills assessments, and Temporary Graduate (Subclass 485) visas remain independent competitive processes. This is general information, not immigration advice — verify active rules on nursingmidwiferyboard.gov.au, ahpra.gov.au, and Home Affairs portals.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au',
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can someone with a non-nursing bachelor’s degree qualify as a Registered Nurse in Australia in two years?',
        answerEn:
          'Yes — several Australian universities offer ANMAC-accredited two-year graduate-entry Master of Nursing Practice (or Master of Nursing Studies) degrees for applicants holding a prior bachelor’s degree (often requiring an anatomy/human-biology prerequisite unit); confirm NMBA approval on nursingmidwiferyboard.gov.au.',
        sourceUrls: ['https://www.nursingmidwiferyboard.gov.au'],
      },
      {
        questionEn: 'How do ANMAC, the NMBA, and AHPRA divide responsibility for Australian nursing degrees?',
        answerEn:
          'ANMAC accredits university nursing curricula (including the 800-hour clinical placement minimum), the NMBA sets national nursing registration standards and approves qualifying courses, and AHPRA processes student and graduate practitioner registrations (ahpra.gov.au, nursingmidwiferyboard.gov.au).',
        sourceUrls: [
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
      {
        questionEn: 'Why do Australian Bachelor of Nursing offers demand IELTS 7.0 / PTE 65 across every band upfront?',
        answerEn:
          'ANMAC accreditation standards require universities to verify English capability matching the NMBA’s 7.0-equivalent four-skill practitioner registration benchmark prior to clinical placements, and AHPRA re-verifies NMBA English compliance when you apply for RN registration upon graduating.',
        sourceUrls: [
          'https://www.nursingmidwiferyboard.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
      {
        questionEn: 'Does graduating from an Australian Bachelor of Nursing assure AHPRA licensure, a hospital job, or PR?',
        answerEn:
          'No — degree completion provides the academic qualification only; graduates must lodge a separate AHPRA/NMBA registration dossier, compete independently for state/private graduate nurse intakes, and satisfy federal Department of Home Affairs visa criteria without any assured employment or residency outcome.',
        sourceUrls: [
          'https://www.ahpra.gov.au',
          'https://www.studyaustralia.gov.au',
        ],
      },
    ],
  },

  'health-and-medical-courses-in-australia': {
    descriptionEn:
      'Medicine, Dentistry, Pharmacy & Allied Health degrees in Australia — AHPRA’s 15 National Boards vs NASRHP self-regulated professions (ahpra.gov.au), 5–6 yr BMed/MD (ISAT/UCAT ANZ) vs 4-yr graduate MD (GAMSAT/MCAT), PGY1 medical internships, and CRICOS rules.',
    sections: [
      {
        headingEn: 'Mapping Australia’s regulated clinical degrees: AHPRA’s 15 Boards versus NASRHP allied health',
        bodyEn:
          'Australia’s clinical higher-education sector extends well beyond medicine into two distinct regulatory families (studyaustralia.gov.au, ahpra.gov.au). Under the Health Practitioner Regulation National Law, **AHPRA and 15 National Boards** statutorily regulate Medicine, Dentistry/Oral Health, Pharmacy, Physiotherapy, Occupational Therapy, Medical Radiation Practice (Radiography/Radiation Therapy/Nuclear Medicine), Podiatry, Psychology, Optometry, Paramedicine, Nursing & Midwifery, Chiropractic, Osteopathy, Chinese Medicine, and Aboriginal & Torres Strait Islander Health Practice.\n\nMeanwhile, major hospital and rehabilitation professions outside AHPRA — notably **Speech Pathology** (Speech Pathology Australia), **Dietetics** (Dietitians Australia), **Social Work** (AASW), **Audiology**, and ** Clinical Exercise Physiology** (ESSA) — accredit university degrees through member peak bodies under the National Alliance of Self Regulating Health Professions (NASRHP). This guide provides general educational information, not medical, clinical, or career advice.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
      {
        headingEn: 'School-leaver 5-to-6-year BMed/MD tracks versus 4-year graduate-entry Doctor of Medicine & Allied Master’s',
        bodyEn:
          'Entry architecture splits sharply by university across Medicine, Dentistry, and Allied Health (studyaustralia.gov.au): several Australian medical schools admit school-leavers directly into 5-year or 6-year integrated **BMedSt/MD or MBBS** sequences (or assured provisional undergraduate-to-MD pathways), whereas institutions such as Melbourne, Sydney, UQ (graduate route), ANU, Deakin, Macquarie, Wollongong, and Flinders focus heavily on 4-year **graduate-entry Doctor of Medicine (MD)** or Doctor of Dental Medicine (DMD) cohorts following a prior bachelor’s degree.\n\nThe exact same bifurcation governs Physiotherapy, Occupational Therapy, Pharmacy, Speech Pathology, and Dietetics: students either complete a 4-year AQF Level 7/8 Bachelor Honours degree straight from Year 12 OR complete a 3-year Biomedicine/Health Science bachelor’s degree followed by an accredited 2-year AQF Level 9 graduate-entry clinical Master’s / Extended Master’s.',
        bullets: [
          'Direct school-leaver clinical degrees: 5–6 yr Medicine/Dentistry & 4-yr Honours Physiotherapy, OT, Pharmacy, Radiography, Speech Pathology',
          'Graduate-entry clinical degrees: 4-yr Doctor of Medicine (MD) / DMD & 2–3 yr accredited Master of Physiotherapy / OT / Dietetics / Audiology',
          'Non-clinical health degrees: 3-yr Biomedical Science, Public Health (MPH), Health Informatics & Epidemiology',
          'Higher Degrees by Research (MPhil / PhD) across medical research institutes and university clinical faculties',
        ],
        sourceUrls: ['https://www.studyaustralia.gov.au'],
      },
      {
        headingEn: 'Aptitude exams (ISAT, UCAT ANZ, GAMSAT, MCAT), MMI stations, and international seat quotas',
        bodyEn:
          'Clinical schools cap onshore international seats strictly according to teaching-hospital bed allocations and laboratory ratios, pairing high GPA / ATAR thresholds with standardized aptitude exams and **Multiple Mini Interviews (MMIs)**: offshore school-leaver Medicine/Dentistry tracks commonly require the **ACER International Student Admissions Test (ISAT)** (or **UCAT ANZ** for onshore Year-12 cohorts), whereas 4-year graduate-entry MD and DMD schools require **GAMSAT** or **MCAT** submitted by May–June of the year preceding February entry.\n\nNotice also that Clinical Psychology requires an APAC-accredited 4-year Honours sequence PLUS a competitive 2-year Master of Psychology (or 5+1 internship) to reach general/endorsed AHPRA Psychology Board registration, and most clinical faculties enforce IELTS Academic 7.0 (or PTE 65 / OET B) across all four bands prior to enrolment.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
      {
        headingEn: 'Post-degree provisional registration: PGY1 medical internships and pharmacy/psychology supervised hours',
        bodyEn:
          'In several high-responsibility Australian health professions, earning an accredited university degree unlocks **Provisional Registration** rather than immediate unrestricted general licensure (ahpra.gov.au): AMC-accredited medical graduates must secure and complete a **12-month salaried PGY1 accredited hospital medical internship** before the Medical Board of Australia grants General Registration, and APC-accredited BPharm / MPharm graduates complete an ~1,575-hour supervised intern-pharmacist training year plus written and oral Pharmacy Board examinations.\n\nInternational medical applicants MUST inspect state Postgraduate Medical Council internship allocation priority tiers carefully before enrolling — domestic government-funded medical graduates sit in Priority Group 1, whereas full-fee international graduates compete in lower state ballot/merit priority groups or private/rural hospital intern tracks.',
        sourceUrls: ['https://www.ahpra.gov.au'],
      },
      {
        headingEn: 'Laboratory/clinical tuition bands, immunization clearances, and Subclass 500 verification',
        bodyEn:
          'Clinical Medicine, Dentistry, Veterinary, and laboratory-heavy Allied Health degrees sit in Australia’s highest international annual tuition bands (often A$50,000–A$95,000+ per year in Medicine/Dentistry), require mandatory pre-placement state hospital immunization serology and police/child-safety clearances, and demand active CRICOS enrolment for an Australian Student visa (Subclass 500) plus continuous OSHC (studyaustralia.gov.au).\n\nIf you plan to practise back in your home country (for example clearing India’s NMC FMGL internship/licensing rules, Singapore’s SMC schedule, Canada’s CaRMS, or USMLE/PLAB), verify home-regulator recognition BEFORE paying deposits. This guide provides general educational information, not medical, licensing, or immigration advice — verify active rules on ahpra.gov.au, studyaustralia.gov.au, and Department of Home Affairs portals.',
        sourceUrls: [
          'https://www.studyaustralia.gov.au',
          'https://www.ahpra.gov.au',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which aptitude tests do Australian medical and dental schools require from international applicants?',
        answerEn:
          'Undergraduate-entry BMed/MD and BDS programmes typically require ACER’s ISAT (or UCAT ANZ for onshore Year-12 applicants), while 4-year graduate-entry MD and DMD degrees require GAMSAT or MCAT, almost always followed by structured Multiple Mini Interviews (MMIs) (studyaustralia.gov.au).',
        sourceUrls: ['https://www.studyaustralia.gov.au'],
      },
      {
        questionEn: 'Are Speech Pathology, Dietetics, and Social Work regulated by AHPRA in Australia?',
        answerEn:
          'No — while AHPRA and 15 National Boards regulate Medicine, Nursing, Dentistry, Pharmacy, Physiotherapy, OT, Radiography, Optometry, Psychology, Podiatry, and Paramedicine (ahpra.gov.au), Speech Pathology, Dietetics, and Social Work are accredited by their respective NASRHP peak professional associations.',
        sourceUrls: ['https://www.ahpra.gov.au'],
      },
      {
        questionEn: 'Why must international medical students check state PGY1 hospital internship priority groups early?',
        answerEn:
          'Graduating from an Australian MD/MBBS grants Provisional Registration with the Medical Board of Australia (ahpra.gov.au); reaching full General Registration requires a 12-month PGY1 hospital internship, where state health departments allocate places to domestic Commonwealth-supported graduates ahead of international full-fee graduates.',
        sourceUrls: ['https://www.ahpra.gov.au'],
      },
      {
        questionEn: 'Does completing an Australian health science or medical degree assure AHPRA licensure or an internship?',
        answerEn:
          'No — degree conferral satisfies only the academic prerequisite; practitioner licensure requires meeting AHPRA/National Board English, criminal-history, recency, and (for Medicine/Pharmacy/Psychology) supervised-internship standards independently (ahpra.gov.au).',
        sourceUrls: [
          'https://www.ahpra.gov.au',
          'https://www.studyaustralia.gov.au',
        ],
      },
    ],
  },

  'new-zealand-post-study-work': {
    descriptionEn:
      'Immigration New Zealand’s Post Study Work Visa (PSWV, immigration.govt.nz/visas/post-study-work-visa/) — single-lifetime grant rule, NZQCF Level 7+ degree open work rights vs Qualifications Eligible list restrictions on Level 4–7 diplomas, 30-week onshore rule, and filing windows.',
    sections: [
      {
        headingEn: 'Statutory architecture of the Post Study Work Visa and the one-grant-per-lifetime cap',
        bodyEn:
          'Administered by Immigration New Zealand (immigration.govt.nz/visas/post-study-work-visa/), the **Post Study Work Visa (PSWV)** provides a temporary onshore work bridge for international students who complete an eligible full-time New Zealand qualification. One foundational rule governs every applicant’s long-term degree planning: **you can be granted a Post Study Work Visa only ONCE in your lifetime** — completing a second New Zealand degree later does NOT unlock a second PSWV.\n\nThis guide explains Immigration New Zealand’s structural rules for educational planning only and does not constitute immigration advice under the Immigration Advisers Licensing Act; verify active policy instructions directly on immigration.govt.nz before enrolling or applying.',
        sourceUrls: [
          'https://www.immigration.govt.nz/visas/post-study-work-visa/',
          'https://www.studywithnewzealand.govt.nz',
        ],
      },
      {
        headingEn: 'Degree duration mirroring vs sub-degree occupation locks on the Eligible Qualifications list',
        bodyEn:
          'Current INZ policy splits work conditions and visa duration sharply between **NZQCF Level 7 Bachelor’s, Level 8 Honours/PGDip, Level 9 Master’s, and Level 10 Doctoral degrees** on one side, and **Level 7 Graduate Diplomas plus Level 4–6 certificates/diplomas** on the other (immigration.govt.nz/visas/post-study-work-visa/):\n\nGraduates of eligible Level 9 Master’s and Level 10 Doctoral degrees (studied full-time onshore in New Zealand for at least 30 weeks) generally access the longest open-employer PSWV tier (up to three years), while Level 7 Bachelor’s and Level 8 Honours/PGDip durations mirror the time spent studying full-time onshore in New Zealand (or bridge across consecutive Bachelor-to-Honours/Master’s study). By contrast, non-degree Level 4–7 Graduate Diploma/Diploma completers qualify ONLY if their exact qualification sits on INZ’s **Qualifications Eligible for a Post Study Work Visa** list (such as specific initial-teacher-education or engineering-technician tracks) — AND their resulting PSWV restricts employment strictly to occupations directly tied to that qualification!',
        bullets: [
          'NZQCF Level 7 Bachelor’s, Level 8 PGDip/Honours, Level 9 Master’s & Level 10 PhD — grant open employer conditions (duration tied to NZ onshore study rules)',
          'NZQCF Level 7 Graduate Diplomas & Level 4–6 diplomas — qualify ONLY if listed on INZ’s Eligible Qualifications list, with occupation-restricted work conditions',
          'Single-lifetime rule — because you receive only one PSWV ever, weigh carefully whether to claim it after a Bachelor’s/PGDip or after a consecutive Master’s',
        ],
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
      {
        headingEn: 'Minimum full-time onshore weeks, NZD $5,000 bank funds, and the 3-month lodgement deadline',
        bodyEn:
          'Beyond holding an acceptable NZQCF qualification from an accredited New Zealand provider, PSWV applicants must clear strict operational checkpoints on immigration.govt.nz/visas/post-study-work-visa/: first, complete the mandatory minimum weeks of **full-time, in-person onshore study in New Zealand** (normally at least 30 weeks for Master’s/Bachelor’s/non-PhD tracks — offshore distance semesters outside approved thresholds reduce or void eligibility); second, lodge your online RealMe PSWV application **no later than 3 months after your Student Visa expires** (6 months for Doctoral candidates, or 12 months from the end of your earlier visa if you went straight on to a higher qualification that does not itself qualify); and third, submit recent bank statements evidencing at least **NZD $5,000** in available personal maintenance funds alongside final academic completion confirmation plus health and character clearances.',
        bullets: [
          'Satisfy minimum full-time onshore New Zealand teaching weeks (offshore online semesters can disqualify non-doctoral courses)',
          'Apply via RealMe within 3 months of your Student Visa expiry date (6 months if completing a PhD; 12 months in some cases of continued higher study)',
          'Document official qualification completion letter/transcript, NZD $5,000 available funds, and INZ health/police checks',
        ],
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
      {
        headingEn: 'Employer flexibility, Partner of a Worker rules, and distinction from Accredited Employer / Residence visas',
        bodyEn:
          'For NZQCF Level 7 Bachelor’s and Level 8–10 postgraduate degree holders, an open PSWV allows working for almost any New Zealand employer in any occupation without requiring the employer to run an Accredited Employer Work Visa (AEWV) Job Check first — giving graduates time to build New Zealand skilled employment history or satisfy professional registration board supervised-practice months (studywithnewzealand.govt.nz).\n\nNote that holding a temporary PSWV confers zero automatic transition to residence: subsequent long-term stays require qualifying independently under an employer-sponsored AEWV, Green List Straight-to-Residence / Work-to-Residence tier, or the 6-point Skilled Migrant Category Resident Visa.',
        sourceUrls: [
          'https://www.immigration.govt.nz/visas/post-study-work-visa/',
          'https://www.studywithnewzealand.govt.nz',
        ],
      },
      {
        headingEn: 'Auditing your exact course code on immigration.govt.nz BEFORE accepting an Offer of Place',
        bodyEn:
          'Because Graduate Diplomas (NZQCF Level 7) and 1-year non-Master’s diplomas frequently confuse prospective applicants — sharing "Level 7" with a 3-year Bachelor’s degree yet falling under occupation-locked Eligible List rules rather than open Bachelor rules — always check your exact NZQCF qualification type, total credits, and onshore teaching weeks against Immigration New Zealand’s live **Acceptable Qualifications** specification on immigration.govt.nz/visas/post-study-work-visa/ prior to paying tuition.\n\nThis page is general educational information, not legal or immigration advice; verify fees, processing times, partner work-visa eligibility, and current policy criteria directly on immigration.govt.nz.',
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Immigration New Zealand determine the length and work conditions of a Post Study Work Visa?',
        answerEn:
          'Level 9 Master’s and Level 10 Doctoral degrees (with ≥30 weeks onshore full-time study) and Level 7–8 degrees grant open-employer conditions (with Bachelor/PGDip lengths mirroring onshore study duration up to policy caps), whereas eligible Level 4–7 sub-degree diplomas restrict you to occupations tied to INZ’s Eligible Qualifications list — check exact rules at immigration.govt.nz/visas/post-study-work-visa/.',
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
      {
        questionEn: 'Can every Post Study Work Visa holder work for any employer in any job across New Zealand?',
        answerEn:
          'Only graduates whose PSWV was granted on the basis of an NZQCF Level 7 Bachelor’s degree or Level 8–10 Honours/PGDip/Master’s/Doctoral degree receive open occupation conditions; graduates qualifying via a Level 7 Graduate Diploma or Level 4–6 qualification on the Eligible List may work only in an occupation linked to that qualification.',
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
      {
        questionEn: 'Can I apply for a second New Zealand Post Study Work Visa if I complete another degree later?',
        answerEn:
          'No — Immigration New Zealand enforces a strict once-in-a-lifetime rule for the Post Study Work Visa (and holding one does not assure residence under Green List or Skilled Migrant pathways). This is general information, not immigration advice; verify options on immigration.govt.nz.',
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
      {
        questionEn: 'How soon after finishing my New Zealand course must I lodge my Post Study Work Visa application?',
        answerEn:
          'You must normally apply online via RealMe no later than 3 months after your Student Visa end date (or within 6 months for Doctoral degrees, or 12 months from the end of your earlier visa if you went straight on to a higher qualification that does not itself qualify), attaching official course-completion confirmation and at least NZD $5,000 in available funds — verify active checklists at immigration.govt.nz/visas/post-study-work-visa/.',
        sourceUrls: ['https://www.immigration.govt.nz/visas/post-study-work-visa/'],
      },
    ],
  },

  'ielts-vs-pte-for-australia-student-visa': {
    descriptionEn:
      'Head-to-head comparison of IELTS Academic (ielts.org) vs PTE Academic (pearsonpte.com) for Australia’s Subclass 500 Student visa (immi.homeaffairs.gov.au) — human Speaking vs Pearson VUE integrated cross-skill scoring, 0–9 bands vs 10–90 GSE scale, OSR rules, and test-centre requirements.',
    sections: [
      {
        headingEn: 'Test-centre IELTS Academic versus PTE Academic under Home Affairs Subclass 500 instruments',
        bodyEn:
          'Both **IELTS Academic** (co-owned by British Council, IDP, and Cambridge, ielts.org) and **PTE Academic** (delivered by Pearson VUE, pearsonpte.com) sit on the Australian Department of Home Affairs’ statutory list of approved English-language tests for the **Student visa (Subclass 500)** (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500) and across virtually all 40+ CRICOS-registered Australian universities.\n\nOne non-negotiable rule governs both exams equally for Australian migration: **you must sit the exam in person at an authorised biometric test centre** — Home Affairs rejects both *IELTS Online* and *PTE Academic Online* remote-proctored home editions without exception.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.ielts.org',
          'https://www.pearsonpte.com',
        ],
      },
      {
        headingEn: 'Task-design architecture: segregated IELTS sections vs PTE integrated cross-skill items',
        bodyEn:
          'While both examinations report Listening, Reading, Writing, and Speaking scores, their item mechanics reward noticeably different test-taking habits:',
        bullets: [
          'IELTS Academic (~2 hrs 45 mins, paper or computer at centre, ielts.org) — strictly segregated skills: 40-item Listening (30 mins), 3 long academic Reading texts (60 mins), Task 1 visual data/process summary + Task 2 250-word discursive essay Writing (60 mins), and an 11–14 minute live 1-on-1 interview with a certified human examiner across Parts 1–3.',
          'PTE Academic (~2 hours single sitting at a Pearson VUE booth with headset & QWERTY keyboard, pearsonpte.com) — heavily integrated cross-skill tasks: for example, Read Aloud feeds BOTH Speaking and Reading, Repeat Sentence, Retell Lecture, and Write from Dictation feed Listening + Speaking/Writing, and Summarize Written Text feeds Reading + Writing alongside a single 20-minute 200–300-word essay.',
          'Diagnostic tip — type a timed 250-word essay and sit one official timed mock from ielts.org and one from pearsonpte.com before choosing, because ambient headset speaking noise in a shared PTE room feels very different from a private IELTS examiner desk.',
        ],
        sourceUrls: [
          'https://www.ielts.org',
          'https://www.pearsonpte.com',
        ],
      },
      {
        headingEn: '0.0–9.0 half-band rounding versus Pearson’s 10–90 GSE scale and concordance shifts',
        bodyEn:
          'IELTS reports each skill in 0.5-band increments from 0.0 to 9.0 and rounds the four-skill arithmetic mean to the nearest half or whole band (for example, 6.25 rounds up to 6.5 overall; 6.125 rounds down to 6.0). PTE Academic reports integer scores from 10 to 90 on Pearson’s Global Scale of English (GSE), combining automated trait scoring (content, pronunciation, oral fluency, grammar, spelling, form) with human-in-the-loop quality checks on extended responses (pearsonpte.com).\n\nNever rely on outdated third-party "IELTS-to-PTE conversion charts" found on blogs: Australian universities, AHPRA health boards, and the Department of Home Affairs periodically revise their own statutory PTE-to-IELTS concordance thresholds independently (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500). Always read the exact integer PTE score and exact IELTS band published on your faculty page and on Home Affairs.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.ielts.org',
          'https://www.pearsonpte.com',
        ],
      },
      {
        headingEn: 'Score release speed, IELTS One Skill Retake (OSR) caveats, and digital TRF / myPTE verification',
        bodyEn:
          'Computer-delivered IELTS Academic at test centres and Pearson VUE PTE Academic both turn results around rapidly (commonly within 48 hours to 5 days, whereas paper-based IELTS takes up to 13 calendar days; verify current SLAs on ielts.org and pearsonpte.com). Score verification is electronic: universities and Home Affairs verify IELTS via your **Test Report Form (TRF) number** and PTE Academic via your **myPTE Score Report Code / institutional portal push**.\n\nIf considering **IELTS One Skill Retake (OSR)** (retaking a single module within 60 days of a computer-delivered IELTS sitting) versus PTE Academic (which always requires re-sitting the full 2-hour test), verify carefully FIRST: while Home Affairs specifies OSR acceptance rules on immi.homeaffairs.gov.au, specific Australian clinical faculties or professional registration boards (such as AHPRA boards) enforce their own single-sitting vs OSR rules.',
        sourceUrls: [
          'https://www.ielts.org',
          'https://www.pearsonpte.com',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
      {
        headingEn: 'Four-step decision workflow for Australian university offers and Subclass 500 lodgement',
        bodyEn:
          'Pick between IELTS Academic and PTE Academic systematically so a single sitting clears your unconditional CoE AND your ImmiAccount Subclass 500 file. This guide provides general educational information, not immigration advice — verify active legislative test-score tables on immi.homeaffairs.gov.au before booking.',
        bullets: [
          'Compare exact required minimums side-by-side: check your Australian university course page AND Home Affairs’ Subclass 500 table (direct entry vs 10/20-week packaged ELICOS) for both IELTS Academic and PTE Academic.',
          'Weigh Speaking & Writing mechanics: human conversation + two separate 60-minute essays/summaries (IELTS) vs booth microphone fluency + integrated dictation/retell tasks (PTE).',
          'Verify professional registration ripple effects early if studying Nursing, Medicine, Pharmacy, Teaching, or Allied Health (check AHPRA / AITSL test rules alongside admission rules).',
          'Book strictly an in-person test-centre sitting within the 24-month pre-lodgement validity window on ielts.org or pearsonpte.com.',
        ],
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.ielts.org',
          'https://www.pearsonpte.com',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Australia’s Department of Home Affairs accept IELTS Online or PTE Academic Online taken at home?',
        answerEn:
          'No — while test-centre editions of both IELTS Academic and PTE Academic are approved for Subclass 500 visas, Home Affairs rejects all at-home / remote-proctored online editions; check the active approved-test list on immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500.',
        sourceUrls: ['https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
      },
      {
        questionEn: 'How does Speaking and cross-skill scoring differ between IELTS Academic and PTE Academic?',
        answerEn:
          'IELTS Academic scores each of the four modules independently and conducts Speaking as a live 11–14 minute interview with a human examiner (ielts.org), whereas PTE Academic records Speaking via headset at a Pearson VUE workstation and uses integrated tasks (like Read Aloud and Write from Dictation) that contribute points to two skills simultaneously (pearsonpte.com).',
        sourceUrls: ['https://www.ielts.org', 'https://www.pearsonpte.com'],
      },
      {
        questionEn: 'Can I use IELTS One Skill Retake (OSR) for my Australian university course and Subclass 500 visa?',
        answerEn:
          'Home Affairs outlines IELTS One Skill Retake conditions for Subclass 500 on immi.homeaffairs.gov.au, whereas PTE Academic requires a full test retake; however, individual Australian universities and AHPRA health boards set their own OSR acceptance policies, so confirm with your faculty before relying on an OSR TRF.',
        sourceUrls: [
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
          'https://www.ielts.org',
        ],
      },
      {
        questionEn: 'Why shouldn’t I use a generic third-party IELTS-to-PTE conversion table when planning my target score?',
        answerEn:
          'Australian universities and the Department of Home Affairs publish and update their own official IELTS band and PTE integer requirements separately rather than using one universal conversion table — verify exact required scores directly on your university’s course page and immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500.',
        sourceUrls: ['https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
      },
    ],
  },
};

