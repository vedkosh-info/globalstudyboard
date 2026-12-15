import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 9B Batch 2 (2026-12-06) — Subject- and institution-specific differentiation
 * for 13 Americas & Australia/NZ guides (`usa` 5, `canada` 4, `australia-nz` 4)
 * resolving all same-region full-body Jaccard overlap pairs in the 0.41–0.43 band.
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE9B_AMERICAS_ANZ_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'portland-state-university-admission-guide': {
    descriptionEn:
      'Portland State University (PSU) admissions along downtown Portland’s South Park Blocks: Maseeh Engineering & CS, Urban & Public Affairs, WUE & Washington Border tuition, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'South Park Blocks Schools, Maseeh Engineering & Test-Free Freshman Entry',
        bodyEn:
          'Situated along the South Park Blocks in downtown Portland, Oregon, Portland State University (PSU) delivers urban public research degrees through the Maseeh College of Engineering & Computer Science, the College of Urban & Public Affairs, The School of Business, the College of Liberal Arts & Sciences, the College of the Arts, the College of Education, the School of Social Work, and the joint OHSU-PSU School of Public Health.\n\nIncoming freshmen submit PSU’s institutional application, the Common App, or the Coalition Application and are evaluated on secondary GPA across Oregon’s college-preparatory subject pattern without requiring SAT or ACT scores.',
      },
      {
        headingEn: 'Oregon Tuition-Free Degree, Washington Border Policy, WUE & FAFSA',
        bodyEn:
          'PSU’s Student Finance office differentiates tuition across four domestic billing tiers — Oregon resident rates, Washington Border Policy rates for residents of qualifying bordering Washington counties, Western Undergraduate Exchange (WUE) discounts, and general non-resident rates — alongside PSU’s Tuition-Free Degree coverage for Pell-eligible Oregon residents.\n\nEligible U.S. citizens and permanent residents file the FAFSA (or ORSAA for qualifying Oregon students) to access federal aid, Oregon Opportunity Grants, and institutional PSU awards.',
      },
      {
        headingEn: 'Postgraduate Admissions in Urban Planning, Public Health & Engineering',
        bodyEn:
          'Candidates targeting master’s or doctoral degrees in urban and regional planning, public administration, computer science, electrical/civil/mechanical engineering, social work, or joint OHSU-PSU public health apply directly through PSU’s Graduate School portal under department-set review dates.',
      },
      {
        headingEn: 'International Viking Admissions: Language Proof, Transcripts & Form I-20',
        bodyEn:
          'International freshman and transfer candidates provide official secondary and post-secondary academic records (with certified English translations) and satisfy PSU’s English-language requirement via TOEFL iBT, IELTS Academic, PTE Academic, or another PSU-recognised pathway.\n\nAdmitted international students upload financial documentation to PSU’s Office of International Student and Scholar Services for SEVIS Form I-20 issuance ahead of F-1 visa interviews. This is general information, not immigration advice; rules change frequently — verify current deadlines and SEVIS requirements on pdx.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platforms can first-year applicants use for Portland State University?',
        answerEn:
          'Freshmen can apply to Portland State University via PSU’s own online application, the Common App, or the Coalition Application.',
      },
      {
        questionEn: 'Which English-proficiency tests are listed on PSU’s international freshman page?',
        answerEn:
          'PSU’s international first-year requirements accept TOEFL iBT, IELTS Academic, and PTE Academic alongside approved English-pathway options.',
      },
    ],
  },

  'physics-and-mathematics-degrees-in-canada': {
    descriptionEn:
      'Undergraduate BSc / BMath Physics, Pure & Applied Mathematics, and Statistics in Canada: proof vs modelling streams, optics/condensed-matter labs, co-op work-permit checks, and career paths.',
    sections: [
      {
        headingEn: 'Scope of Canadian Physics, Mathematics & Statistics Curricula',
        bodyEn:
          'Canadian BSc (and dedicated BMath) degrees in physics progress from classical mechanics, electromagnetism, waves, and special relativity into quantum mechanics, statistical thermodynamics, photonics/optics, and subatomic or condensed-matter physics alongside multi-variable calculus and experimental labs.\n\nUniversity mathematics departments typically start with differential/integral calculus, linear algebra, and discrete proof writing before splitting into pure mathematics, applied mathematics, actuarial/financial mathematics, and probability/statistics. Inspect individual department calendars (univcan.ca) to verify exact degree designations.',
      },
      {
        headingEn: 'Choosing Between Proof-Centric Pure Streams & Applied / Statistical Tracks',
        bodyEn:
          'Students in mathematical and physical sciences decide early how much abstract proof versus computational modelling they want. Pure mathematics centres on axiomatic proof across real/complex analysis, abstract algebra, and topology, whereas applied mathematics and statistics emphasize differential-equation modelling, numerical linear algebra, stochastic processes, and statistical inference.\n\nMany Canadian faculties let undergraduates pair majors or honours specializations — such as mathematical physics, scientific computing, or statistics with machine-learning electives — often after a common Year-1 science or math gateway.',
        bullets: [
          'Pure stream: rigorous theorem-proving across analysis, algebra, number theory, and topology',
          'Applied & statistical stream: PDE modelling, numerical computation, probability, and statistical inference',
          'Interdisciplinary honours options: mathematical physics, actuarial/quant math, and scientific computing',
          'Gateway vs direct-major declaration rules vary by university — check official faculty calendars',
        ],
      },
      {
        headingEn: 'Experimental Physics Laboratories, Honours Theses & Scientific Computing',
        bodyEn:
          'Undergraduate physics majors spend substantial hours in optics, electronics, cryogenics, or modern-physics laboratories learning error analysis, data acquisition, and experimental design, frequently culminating in a fourth-year supervised honours thesis.\n\nMathematics and statistics majors build proficiency in scientific computing environments and statistical programming through upper-year modelling seminars or summer undergraduate research awards. Honours-stream GPA thresholds are set per department — confirm prerequisites on official faculty pages.',
      },
      {
        headingEn: 'Grade 12 Calculus/Physics Prerequisites & English-Proficiency Tests',
        bodyEn:
          'Direct or gateway admission requires strong senior-secondary preparation in Grade 12 Calculus / Advanced Functions (plus Grade 12 Physics and often Chemistry for physics streams). International school-leavers whose prior instruction was not in English additionally submit accepted test scores such as IELTS Academic, TOEFL iBT, PTE Academic, or the Duolingo English Test where listed.\n\nSubject codes, competitive grade cut-offs, and accepted language tests differ across provinces and institutions — confirm current admission tables on your target university’s official site.',
      },
      {
        headingEn: 'Postgraduate Research, Quantitative Roles & Labour-Market Verification',
        bodyEn:
          'Graduates in physics, mathematics, and statistics pursue MSc/PhD research (across physics, applied math, biostatistics, ocean/atmospheric science, or quantum computing) or quantitative roles in statistical data analysis, software engineering, instrumentation R&D, education, and actuarial or quantitative risk analysis (where professional society exams typically apply).\n\nDegree completion alone guarantees neither employment nor salary levels; consult Canada’s official Job Bank (jobbank.gc.ca) for neutral occupational context, and verify any co-op work-permit requirements directly with IRCC (canada.ca).',
      },
    ],
    faqs: [
      {
        questionEn: 'How do pure mathematics, applied mathematics, and statistics differ at Canadian universities?',
        answerEn:
          'Pure mathematics focuses on abstract structures and formal proofs, applied mathematics models physical/engineering/economic systems with differential equations and computation, and statistics focuses on probability and inference from data; check each university’s department calendar for joint honours options.',
      },
      {
        questionEn: 'How much laboratory and research training is included in a Canadian physics BSc?',
        answerEn:
          'Physics programmes integrate multi-year experimental lab courses in instrumentation, optics, and data analysis, with Honours tracks typically offering a supervised fourth-year research thesis; confirm exact lab sequences on the official department website.',
      },
      {
        questionEn: 'Do physics or mathematics degrees lead directly into actuarial or quantitative finance jobs?',
        answerEn:
          'They build strong mathematical and statistical foundations valued in quantitative and actuarial roles, though actuarial and regulated finance paths normally require separate professional examinations and programming skills, and no degree guarantees placement.',
      },
      {
        questionEn: 'Do Canadian universities admit directly into Physics or Math or via general first-year Science?',
        answerEn:
          'Both models exist: some faculties admit straight into a named Physics, Mathematics, or Statistics major, while others admit into a first-year Physical/Mathematical Sciences cohort before second-year plan selection based on first-year grades.',
      },
      {
        questionEn: 'Do international co-op students in physics or math need a co-op work permit?',
        answerEn:
          'Paid co-op terms are available in many Canadian science and math faculties; international students undertaking mandatory work placements must satisfy IRCC co-op work-permit rules on canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html. This is general information, not immigration advice — verify officially.',
      },
    ],
  },

  'simon-fraser-university-admission-guide': {
    descriptionEn:
      'Simon Fraser University (SFU) undergraduate admissions in British Columbia: Burnaby/Vancouver/Surrey campuses, EducationPlannerBC, 5-course Grade 12 & 70% English Studies 12 rule, FIC pathway, and IRCC PAL/study permit.',
    sections: [
      {
        headingEn: 'SFU’s Tri-Campus Trimester Profile in Metro Vancouver',
        bodyEn:
          'Simon Fraser University (SFU) is a comprehensive public research university in British Columbia operating across three Metro Vancouver campuses — Burnaby Mountain, downtown Vancouver, and Surrey — with an established co-operative education (co-op) system and trimester scheduling (Fall, Spring, and Summer intakes) across Arts and Social Sciences, Science, Beedie School of Business, Applied Sciences (Computing & Engineering), Communication/Art/Technology, Environment, Education, and Health Sciences.\n\nBecause SFU evaluates international high-school credentials under its own approved-course lists and competitive faculty ranges, verify all dates, tuition schedules, and grade requirements directly on sfu.ca.',
        bullets: [
          'Public research university across Burnaby, Vancouver, and Surrey in British Columbia',
          'Operates Fall, Spring, and Summer intakes alongside extensive co-op degree options',
          'Eight undergraduate faculties with distinct course prerequisites on sfu.ca',
        ],
      },
      {
        headingEn: 'Filing Through EducationPlannerBC vs Fraser International College (FIC)',
        bodyEn:
          'Undergraduate applications to SFU — like other British Columbia public post-secondary institutions — initiate on EducationPlannerBC (EPBC), where candidates create a provincial profile, pick SFU, designate their target degree and Fall/Spring/Summer term, and remit the application fee.\n\nInternational school-leavers choose between two entry doors: direct admission into an SFU faculty for applicants meeting competitive Grade 12 and English bars, or on-campus pathway enrolment at Fraser International College (FIC) designed to transition into Year 2 of participating SFU degrees upon meeting transfer GPAs.',
        bullets: [
          'Submit direct SFU undergraduate applications through EducationPlannerBC (EPBC)',
          'Direct entry suits applicants meeting SFU’s competitive faculty grade and English standards',
          'Fraser International College (FIC) provides an on-campus pathway alternative on Burnaby Mountain',
        ],
      },
      {
        headingEn: 'Five Approved Grade 12 Courses & the 70% English Studies 12 Rule',
        bodyEn:
          'SFU’s baseline academic threshold requires completion of a recognised secondary credential including at least five approved Grade 12 academic subjects (mapped to your country’s curriculum on sfu.ca), one of which must be English Studies 12 — or an SFU-recognised equivalent — achieved at 70% or higher. That senior-secondary English course rule applies alongside, not instead of, SFU’s English Language Requirement.\n\nIndividual faculties layer specific mathematics, physics, chemistry, or portfolio prerequisites onto that five-course base, and historical admission averages published on sfu.ca serve strictly as past guidance rather than guaranteed cut-offs.',
        bullets: [
          'Minimum five approved Grade 12 academic courses (or international curriculum equivalents)',
          'Mandatory minimum 70% in English Studies 12 or approved equivalent',
          'Additional faculty-specific Grade 11/12 mathematics and science prerequisites apply',
          'Published historical grade ranges are indicative only, never an admission guarantee',
        ],
      },
      {
        headingEn: 'Satisfying SFU’s Separate English Language Requirement',
        bodyEn:
          'Applicants educated outside an SFU-exempted English-medium school system must demonstrate English Language Requirement proficiency in addition to the 70% Grade 12 English subject rule, submitting official scores from SFU-approved proficiency exams or equivalent academic English coursework.\n\nCandidates whose proficiency scores sit below SFU’s direct-entry threshold can review SFU’s English-language preparation options or FIC’s pathway rules; always check active score minimums directly on sfu.ca’s English Language Requirement page.',
        bullets: [
          'Assessed separately from the 70% English Studies 12 academic subject requirement',
          'Met via SFU-approved standardised English tests or qualifying English-medium study',
          'FIC or SFU language preparation routes exist if direct test scores fall short',
        ],
      },
      {
        headingEn: 'EPBC Submission, SFU goSFU Document Upload & Winter–Spring Offer Windows',
        bodyEn:
          'SFU’s undergraduate workflow moves through three distinct stages: first, submit your program and intake selection with fee payment on EducationPlannerBC; second, activate your SFU applicant credentials and upload interim/predicted or final transcripts, official English test reports, and supplemental faculty items (such as Beedie or contemporary-arts submissions) early.\n\nThird, monitor your SFU applicant portal for admission decisions — for Fall-intake international high-school candidates, SFU typically releases offers across winter and spring, though exact timing depends on curriculum and faculty.',
        bullets: [
          'Stage 1: File program/term selection and application fee via EducationPlannerBC',
          'Stage 2: Upload transcripts, official English scores, and faculty supplements on SFU’s portal',
          'Stage 3: Track admission decisions on your SFU account (typically winter–spring for Fall high-school entry)',
        ],
      },
      {
        headingEn: 'DLI Offer Acceptance, BC Provincial Attestation Letter & IRCC Study Permit',
        bodyEn:
          'Holding an SFU admission letter does not by itself authorize entry or study in Canada. After accepting an offer from SFU (a Designated Learning Institution) and paying any required deposit, international undergraduates prepare their study-permit submission to Immigration, Refugees and Citizenship Canada (canada.ca), including a British Columbia Provincial Attestation Letter (PAL) where required under IRCC rules.\n\nThis guide provides general educational information, not immigration advice. Study-permit rules, PAL exemptions, and proof-of-funds amounts change frequently — verify every step on canada.ca before acting.',
        bullets: [
          'An SFU admission offer and an IRCC Canadian study permit are separate approvals',
          'SFU’s DLI Letter of Acceptance and, where required, a BC Provincial Attestation Letter (PAL) support the permit application',
          'Verify current PAL, financial-proof, and study-permit rules on canada.ca — not immigration advice',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application portal is used for undergraduate admission to Simon Fraser University?',
        answerEn:
          'International and domestic undergraduates apply to SFU through EducationPlannerBC (EPBC), selecting their target SFU faculty and Fall/Spring/Summer intake before uploading supporting documents to their SFU applicant account (or applying to Fraser International College for pathway entry).',
      },
      {
        questionEn: 'How does SFU’s English Studies 12 (70%) rule relate to IELTS/TOEFL?',
        answerEn:
          'SFU requires at least five approved Grade 12 courses including English Studies 12 (or equivalent) at 70%+, and separately requires applicants from non-English-medium schooling to satisfy SFU’s English Language Requirement; check both pages on sfu.ca.',
      },
      {
        questionEn: 'Where do I verify SFU’s accepted English-proficiency tests and minimum bands?',
        answerEn:
          'Accepted English exams, sub-score rules, and school-medium exemptions are updated directly on sfu.ca/students/admission/admission-requirements/english-language-requirement.html; check there before booking a test.',
      },
      {
        questionEn: 'When does SFU release Fall admission offers to international high-school applicants?',
        answerEn:
          'International secondary-school files are reviewed once required transcripts and language scores arrive, with Fall decisions generally released across winter and spring on the SFU applicant portal; confirm current deadlines on sfu.ca.',
      },
      {
        questionEn: 'How does Fraser International College (FIC) connect to SFU?',
        answerEn:
          'FIC operates on SFU’s Burnaby campus as a pathway college for international students who need academic or English bridging before transferring into second-year SFU degree coursework upon meeting required transfer GPAs.',
      },
      {
        questionEn: 'What immigration steps follow an SFU offer of admission?',
        answerEn:
          'After accepting SFU’s DLI offer, most foreign nationals must obtain a Canadian study permit from IRCC (canada.ca), accompanied where applicable by a British Columbia Provincial Attestation Letter (PAL). This is general information, not immigration advice — verify current rules on canada.ca.',
      },
    ],
  },

  'masters-degree-in-australia-guide': {
    descriptionEn:
      'Australian Master’s degrees (AQF Level 9) for international students: Master’s by Coursework vs Master’s by Research (MPhil), credit-recognition durations, CRICOS/Subclass 500 rules, and direct application.',
    sections: [
      {
        headingEn: 'AQF Level 9 Master’s Degrees: Coursework vs Research Pathways',
        bodyEn:
          'Under the Australian Qualifications Framework (AQF Level 9), universities deliver two primary master’s formats (plus extended professional master’s degrees in regulated fields). A Master’s Degree (Coursework) centres on structured seminar modules, graded assessments, industry capstones, or clinical/professional practicums. A Master’s Degree (Research) — often titled Master of Philosophy (MPhil) or Master of Research — devotes at least two-thirds of study volume to an externally examined thesis under academic supervision and frequently serves as doctoral preparation.',
        bullets: [
          'Master’s by Coursework — structured units, capstones, or accredited professional placements',
          'Master’s by Research — supervised independent thesis (~two-thirds+ research) aligned toward PhD progression',
        ],
      },
      {
        headingEn: 'Undergraduate GPA Equivalence, Cognate Background & English Proof',
        bodyEn:
          'Coursework master’s admissions evaluate your completed bachelor’s degree (comparing country-specific grade scales and whether your prior major is cognate or non-cognate to the target discipline), alongside work experience or portfolios only where a specialist degree specifies them. Research master’s applicants normally secure tentative supervisor alignment and submit a formal research proposal.\n\nNon-native English speakers submit valid IELTS Academic, TOEFL iBT, or PTE Academic scores meeting both the university’s course bar and Australian visa rules; confirm exact thresholds on the official university course page.',
      },
      {
        headingEn: 'Recognition of Prior Learning (RPL) & 1- to 2-Year Volume of Learning',
        bodyEn:
          'Australian coursework master’s degrees commonly advertise tiered durations — such as 1 year, 1.5 years, or 2 years full-time — depending on whether your prior bachelor’s degree is in a cognate discipline, includes an Australian-equivalent Honours year, or qualifies for Recognition of Prior Learning (credit exemptions).\n\nBecause CRICOS-registered study duration affects both total tuition and post-study visa eligibility rules, verify the exact full-time CRICOS duration and Semester 1 / Semester 2 / Trimester intakes on studyaustralia.gov.au and the university’s course page.',
      },
      {
        headingEn: 'Direct University Portals, CRICOS Registration & Curriculum Fit',
        bodyEn:
          'International postgraduate applicants apply directly through each Australian university’s online admissions portal (or an institution-authorised representative) rather than a single national clearinghouse. Compare CRICOS course registration, professional-body accreditation (such as Engineers Australia, ACS, CPA Australia/CA ANZ, or health boards), capstone vs research-project options, and unit handbooks.\n\nIf you consult global subject tables, attribute them explicitly to QS or Times Higher Education (THE) as one external input alongside curriculum fit.',
      },
      {
        headingEn: 'International Tuition, OSHC & Subclass 500 Student Visa Verification',
        bodyEn:
          'Annual international postgraduate fees and merit/RTP research scholarships vary across faculties and universities. On-campus international students must hold a CRICOS Confirmation of Enrolment (CoE), maintain Overseas Student Health Cover (OSHC), and satisfy Department of Home Affairs Student visa (subclass 500) financial, English, and Genuine Student criteria (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500).\n\nThis guide provides general educational guidance only — not immigration, legal, or financial advice. Rules change frequently; verify all fees, CRICOS details, and visa requirements on official Australian university and `.gov.au` portals before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Coursework and Research Master’s degrees differ in Australia?',
        answerEn:
          'A Coursework Master’s consists primarily of taught units paired with a capstone project or placement, whereas a Research Master’s centres on an independent, supervisor-guided thesis examined externally; check the AQF/course handbook on each university’s website.',
      },
      {
        questionEn: 'Is prior work experience required for an Australian Master’s degree?',
        answerEn:
          'Most disciplinary coursework and research master’s degrees admit directly from a qualifying bachelor’s degree without work experience, whereas executive or post-experience management programmes may stipulate professional experience; check the official course entry clause.',
      },
      {
        questionEn: 'Why do many Australian Master’s courses list 1-year, 1.5-year, and 2-year versions?',
        answerEn:
          'Australian universities adjust Master’s credit volume based on whether your bachelor’s degree is in the same (cognate) field or includes Honours/graduate-certificate credit; confirm your exact assessed CRICOS duration on the official course page.',
      },
      {
        questionEn: 'Does completing an Australian Master’s guarantee a Temporary Graduate visa or PR?',
        answerEn:
          'No. Employment, Temporary Graduate (subclass 485) eligibility, and skilled migration are separate Australian Government processes subject to changing Home Affairs rules, never guaranteed by enrolment. Verify current criteria on immi.homeaffairs.gov.au — this is general information, not immigration advice.',
      },
    ],
  },

  'university-of-new-hampshire-admission-guide': {
    descriptionEn:
      'University of New Hampshire (UNH) admissions across Durham, Manchester & Concord: CEPS marine/engineering, Peter T. Paul Business, Thompson 2-year associate tracks, Concord JD/IP law, Granite Guarantee, and Wildcat F-1 steps.',
    sections: [
      {
        headingEn: 'Durham Land/Sea/Space-Grant Faculties, Paul Business & Exclusive Common App Filing',
        bodyEn:
          'Centred on its residential campus in Durham — joined by urban UNH Manchester, the online/adult College of Professional Studies, and the UNH Franklin Pierce School of Law in Concord (unh.edu/academics/areas-study) — the University of New Hampshire (UNH) spans Engineering and Physical Sciences (CEPS), the Peter T. Paul College of Business and Economics, Life Sciences and Agriculture (housing two-year Thompson School applied associate degrees), Health and Human Services, and Liberal Arts (unh.edu/programs-of-study?level=Undergraduate).\n\nUnlike universities offering multiple institutional portals, UNH takes freshman applications exclusively via the Common App under Early Action or Regular Decision (admissions.unh.edu/apply/first-year) with optional SAT/ACT submission.',
      },
      {
        headingEn: 'In-State Tuition, New England Regional Breaks & NH Granite Guarantee',
        bodyEn:
          'UNH’s Access and Affordability schedules (unh.edu/admissions-aid/access-affordability) split undergraduate charges across New Hampshire residents, qualifying New England Regional Student Program (NERSP) majors, and out-of-state students — backing Pell-eligible New Hampshire freshmen with the zero-tuition-gap Granite Guarantee.\n\nEligible U.S. citizens and permanent residents submit the FAFSA (usa.gov/fafsa) ahead of UNH priority dates for federal grants/loans and Wildcat merit review.',
      },
      {
        headingEn: 'Durham Graduate School Research Degrees vs Concord JD & IP Law via LSAC',
        bodyEn:
          'MS, MA, and PhD candidates in ocean/marine engineering, Earth/space sciences, computing, economics, and humanities apply via the Durham UNH Graduate School (unh.edu/academics/areas-study), whereas Juris Doctor (JD) and Intellectual Property LLM candidates apply separately through LSAC to the UNH Franklin Pierce School of Law in Concord.',
      },
      {
        headingEn: 'International Wildcats: TOEFL/IELTS/DET/PTE Scores & OISS Form I-20',
        bodyEn:
          'Overseas freshman and transfer applicants submit the Common App with certified original/translated secondary and university records plus English scores from TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic (admissions.unh.edu/apply/international-students).\n\nAdmitted Wildcats clear financial proof with UNH’s Office of International Students and Scholars (OISS) for SEVIS Form I-20 issuance. General educational information only, not immigration advice — verify live UNH dates and federal F-1 rules on admissions.unh.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which four English tests satisfy UNH’s international undergraduate requirement?',
        answerEn:
          'UNH’s international undergraduate admissions page (admissions.unh.edu/apply/international-students) accepts TOEFL iBT, IELTS Academic, Duolingo English Test, and PTE Academic.',
      },
      {
        questionEn: 'Does UNH require SAT or ACT scores on Common App freshman applications?',
        answerEn:
          'No — UNH evaluates Common App first-year applications under a test-optional SAT/ACT policy (admissions.unh.edu/apply/first-year).',
      },
    ],
  },

  'international-student-guide-to-canada': {
    descriptionEn:
      'Planning degree or diploma study in Canada as an international student: verifying IRCC DLI status, English/French tests, PAL/CAQ & study-permit steps, off-campus work rules, and arrival.',
    sections: [
      {
        headingEn: 'How Canada’s Provincial Universities, Polytechnics & Colleges Operate',
        bodyEn:
          'In Canada, higher education is regulated at the provincial and territorial level across English-medium, French-medium, and bilingual public universities, polytechnics, and colleges, while study permits and border entry are governed federally by Immigration, Refugees and Citizenship Canada (IRCC, canada.ca).\n\nThis end-to-end orientation covers institutional verification, admissions testing, federal/provincial study-permit steps, budgeting, and arrival — presented strictly as neutral factual guidance rather than immigration, legal, or financial advice.',
      },
      {
        headingEn: 'Verifying Designated Learning Institution (DLI) Status & Program Fit',
        bodyEn:
          'Before paying an application fee, confirm on IRCC’s official Designated Learning Institution (DLI) directory (canada.ca) that the institution holds an active DLI number — and, if post-study work matters to you, check whether the specific campus and credential meet current Post-Graduation Work Permit (PGWP) eligibility rules.\n\nCompare official program calendars across provinces for prerequisite courses, co-op availability, language of instruction, and intake months; where external rankings are consulted, attribute them explicitly to QS, Times Higher Education, or Maclean’s.',
        bullets: [
          'Confirm an active DLI number (and program-level PGWP status) on IRCC’s canada.ca list',
          'Compare provincial prerequisite subjects, co-op structure, and Fall/Winter/Spring intakes',
          'Attribute any external rankings to QS, THE, or Maclean’s as one secondary input',
        ],
      },
      {
        headingEn: 'Provincial Portals vs Direct Applications & Language / Credential Proof',
        bodyEn:
          'Depending on the province, you apply either through a provincial hub (such as OUAC/OCAS in Ontario, ApplyAlberta, or EducationPlannerBC) or directly on the institution’s portal, submitting transcripts (plus credential evaluations where requested) and language scores — commonly IELTS Academic, TOEFL iBT, PTE Academic, or the Duolingo English Test for English-taught programs, or TEF/TCF/DALF for French-medium study.\n\nMinimum score bars, portfolio/video supplements, and application deadlines change each cycle; check the exact program page rather than relying on third-party summaries.',
      },
      {
        headingEn: 'IRCC Study Permit, Provincial Attestation Letter (PAL) & Quebec CAQ',
        bodyEn:
          'After accepting a DLI Letter of Acceptance, most foreign nationals apply online to IRCC for a Canadian study permit supported by financial-capacity documentation, identity/biometrics records, and — unless exempt under IRCC rules — a Provincial or Territorial Attestation Letter (PAL/TAL), or a Certificat d’acceptation du Québec (CAQ) for study in Quebec.\n\nAllocation caps, PAL exemptions, financial-proof minimums, and processing times change frequently. This is general information, not immigration advice — verify every requirement directly on canada.ca before applying.',
      },
      {
        headingEn: 'Tuition Budgeting, Merit Awards & IRCC Off-Campus Work Conditions',
        bodyEn:
          'International budgets must cover full-year international tuition, campus or private housing, winter clothing, books, health insurance, and federal proof-of-funds thresholds without counting on unconfirmed scholarships or part-time wages.\n\nEligible study-permit holders whose permit explicitly prints on-campus or off-campus work conditions may work only within the weekly hour caps and full-time enrolment rules set by IRCC (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html), and no scholarship or part-time job is guaranteed.',
      },
      {
        headingEn: 'Pre-Departure Preparation, Provincial Health Cover & Post-Study Checks',
        bodyEn:
          'Before travelling, follow IRCC’s official arrival checklist (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare-arrival.html) so your Port-of-Entry Letter of Introduction, DLI Letter of Acceptance, PAL/CAQ, and proof of funds are ready at border inspection, then enrol in your province’s public or mandatory institutional health-insurance plan through your international student office.\n\nGraduates who later explore a PGWP or federal/provincial immigration pathways must meet the IRCC rules in force at graduation — none are automatic.',
      },
    ],
    faqs: [
      {
        questionEn: 'What are the rules on working off campus while studying in Canada?',
        answerEn:
          'Off-campus work is permitted only if your study permit states that condition and you meet IRCC’s active full-time DLI enrolment and weekly hour limits on canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html. Rules change — verify officially; this is not immigration advice.',
      },
      {
        questionEn: 'Which English-language test should I book for Canadian university admission?',
        answerEn:
          'IELTS Academic, TOEFL iBT, PTE Academic, and the Duolingo English Test are widely accepted for admission, though each university sets its own minimum overall and sub-band thresholds (and separate IRCC language rules may apply at visa/post-graduation stages); check the official program page first.',
      },
      {
        questionEn: 'Can international students rely on scholarships to fund Canadian tuition?',
        answerEn:
          'Canadian universities and graduate departments award entrance scholarships and research assistantships, but undergraduate international funding is competitive and rarely covers full cost of attendance; confirm eligibility and deadlines on official institutional financial-aid pages.',
      },
      {
        questionEn: 'How does student health insurance work across Canadian provinces?',
        answerEn:
          'Health coverage is province-specific: some provinces admit eligible international students to provincial health plans (sometimes after a waiting period), while others require mandatory university/college international health plans; confirm your province’s rules on official student-services pages.',
      },
    ],
  },

  'wesleyan-university-admission-guide': {
    descriptionEn:
      'Wesleyan University admissions in Middletown, Connecticut: open curriculum, College of Letters / CSS / STS / Design & Engineering, ED I/II & RD, BA/MA & PhD sciences, and Cardinal F-1 steps.',
    sections: [
      {
        headingEn: 'Middletown Open Liberal-Arts Curriculum & Four Multidisciplinary Colleges',
        bodyEn:
          'Located on Foss Hill in Middletown, Connecticut (wesleyan.edu/academics/areas-of-study/), Wesleyan University combines an open undergraduate curriculum (no rigid core distribution checklist) with specialized multidisciplinary colleges — the College of Letters, the College of Social Studies, the College of Science and Technology Studies, and the College of Design and Engineering Studies.\n\nFreshman applicants file via the Common App, Coalition Application, or QuestBridge National College Match across Early Decision I, Early Decision II, and Regular Decision (wesleyan.edu/admission/undergraduate-admission/first-year.html) under Wesleyan’s test-optional SAT/ACT policy.',
      },
      {
        headingEn: 'Unified Private Comprehensive Schedule & Full Demonstrated-Need Grants',
        bodyEn:
          'Operating as an independent private institution (wesleyan.edu/admission/affordability-and-aid/), Wesleyan sets a single residential tuition-and-board schedule without state-residency tiers and meets 100% of calculated financial need for admitted U.S. undergraduates.\n\nDomestic financial-aid applicants submit both the FAFSA (usa.gov/fafsa) and institutional forms such as the CSS Profile by their decision round’s deadline.',
      },
      {
        headingEn: 'Distinctive BA/MA, MA & PhD Research Tracks Alongside Liberal Studies',
        bodyEn:
          'Setting it apart from undergraduate-only NESCAC peers like Bowdoin or Middlebury’s Vermont campus, Wesleyan runs active laboratory and ethnomusicology graduate departments conferring MA, fifth-year BA/MA, and PhD degrees across natural sciences, mathematics, computer science, and ethnomusicology plus Graduate Liberal Studies (wesleyan.edu/academics/graduate-academics.html).',
      },
      {
        headingEn: 'International Cardinals: Electing Aid at Application, Four English Tests & I-20',
        bodyEn:
          'Non-U.S. first-year candidates apply in the same ED/RD rounds (wesleyan.edu/admission/undergraduate-admission/international/), submitting school transcripts, electing at the time of application whether they wish to be evaluated in Wesleyan’s need-aware international aid pool, and providing TOEFL iBT, IELTS Academic, Duolingo English Test, or Cambridge C1 Advanced scores when secondary instruction was not in English.\n\nEnrolling Cardinals document funding for SEVIS Form I-20 issuance. General orientation only, not immigration advice — verify active policies on wesleyan.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Must first-year applicants report SAT or ACT scores to Wesleyan University?',
        answerEn:
          'No — Wesleyan evaluates Common App and Coalition freshman files test-optionally (wesleyan.edu/admission/undergraduate-admission/first-year.html).',
      },
      {
        questionEn: 'Which four English exams are listed on Wesleyan’s international freshman page?',
        answerEn:
          'Wesleyan’s international undergraduate page (wesleyan.edu/admission/undergraduate-admission/international/) accepts TOEFL iBT, IELTS Academic, Duolingo English Test, and Cambridge C1 Advanced.',
      },
    ],
  },

  'university-of-hawaii-at-hilo-admission-guide': {
    descriptionEn:
      'University of Hawaiʻi at Hilo (UH Hilo) admissions on Hawaiʻi Island: Marine/Natural Sciences, Ka Haka ʻUla Hawaiian Language, Inouye PharmD, WUE 150% tuition, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Hawaiʻi Island Colleges, Inouye Pharmacy & UH System Freshman Portal',
        bodyEn:
          'Situated on Hawaiʻi Island, the University of Hawaiʻi at Hilo (UH Hilo) delivers undergraduate and professional programmes across the College of Arts and Sciences, the College of Natural and Health Sciences (known for astronomy and marine science), the College of Business and Economics, the College of Agriculture, Forestry, and Natural Resource Management, Ka Haka ʻUla O Keʻelikōlani (College of Hawaiian Language), and the Daniel K. Inouye College of Pharmacy.\n\nIncoming freshmen apply via the UH System online portal, submitting official secondary transcripts and reviewing UH Hilo’s freshman page for college-preparatory coursework and optional SAT/ACT submission.',
      },
      {
        headingEn: 'Hawaiʻi Resident Tuition, WUE 150% Western Rate & FAFSA Aid',
        bodyEn:
          'UH Hilo’s Cashier’s Office publishes three undergraduate tuition tiers — Hawaiʻi resident rates, Western Undergraduate Exchange (WUE) rates set at 150% of resident tuition for eligible Western-state undergraduates, and standard non-resident tuition.\n\nU.S. citizens and eligible non-citizens file the FAFSA to be considered for federal Pell/Direct aid, Hawaiʻi state grants, and UH System scholarships.',
      },
      {
        headingEn: 'Graduate Division Degrees & PharmCAS Entry to Inouye Pharmacy',
        bodyEn:
          'Graduate applicants targeting master’s or doctoral degrees — including Tropical Conservation Biology and Environmental Science, Counseling Psychology, Hawaiian and Indigenous Language Revitalization, Doctor of Nursing Practice, and Pharmaceutical Sciences — apply via UH Hilo’s Graduate Division, whereas Doctor of Pharmacy (PharmD) candidates apply through PharmCAS and the Daniel K. Inouye College of Pharmacy.',
      },
      {
        headingEn: 'International Vulcan Admissions: Supplementary Form, Language Proof & Form I-20',
        bodyEn:
          'International undergraduate candidates follow UH Hilo’s international instructions, providing official transcripts with certified English translations, the supplementary International Student Information Form, and TOEFL iBT, IELTS Academic, or Duolingo English Test scores where required.\n\nVerified financial statements covering tuition and island living costs are required for SEVIS Form I-20 issuance ahead of F-1 visa interviews. This is general information, not immigration advice; rules change frequently — verify current deadlines and SEVIS rules on hilo.hawaii.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-proficiency tests are listed in UH Hilo’s international undergraduate instructions?',
        answerEn:
          'UH Hilo’s international undergraduate instructions list TOEFL iBT, IELTS Academic, and the Duolingo English Test alongside approved ESL pathway exemptions.',
      },
      {
        questionEn: 'Which professional health doctorates are offered at UH Hilo alongside Graduate Division degrees?',
        answerEn:
          'In addition to Graduate Division master’s and PhD tracks, UH Hilo offers the Doctor of Pharmacy (PharmD) at the Daniel K. Inouye College of Pharmacy and Doctor of Nursing Practice pathways.',
      },
    ],
  },

  'choosing-among-new-zealands-eight-universities-by-strength': {
    descriptionEn:
      'Comparing New Zealand’s eight statutory public universities (Auckland, Otago, Victoria Wellington, Canterbury, Massey, Lincoln, AUT & Waikato) by subject profile, North vs South Island cities, and NZQA/direct entry.',
    sections: [
      {
        headingEn: 'Structure of New Zealand’s Eight Statutory Public Universities',
        bodyEn:
          'New Zealand’s public university sector comprises exactly eight statutory, research-active universities operating under the Education and Training Act and quality-assured within the New Zealand Qualifications Framework (nzqa.govt.nz, studywithnewzealand.govt.nz).\n\nRather than concentrating quality in one or two campuses, New Zealand distributes specialist faculties — such as veterinary medicine, land-based agribusiness, clinical health sciences, architecture, and civil/earthquake engineering — across distinct North Island and South Island universities.',
      },
      {
        headingEn: 'Subject & Campus Orientation Across All Eight Universities',
        bodyEn:
          'Use the institutional profiles below as a neutral starting map — not a ranking — and always confirm specific majors, Honours structures, and professional accreditations on each university’s official website:',
        bullets: [
          'University of Auckland (auckland.ac.nz) — comprehensive research flagship in central Auckland across engineering, medicine, business, law, and sciences',
          'University of Otago (otago.ac.nz) — South Island residential campus in Dunedin (with Christchurch/Wellington clinical schools), prominent in health sciences and biomedical study',
          'Te Herenga Waka — Victoria University of Wellington — capital-city strengths in law, public policy, humanities, architecture, and creative arts',
          'University of Canterbury — Ōtautahi Christchurch campus recognised for civil/structural/mechanical engineering, forestry, and physical sciences',
          'Massey University — Manawatū (Palmerston North), Auckland, and Wellington; home to veterinary science, agrifood, aviation, and flexible distance study',
          'Lincoln University — specialist land-based campus near Christchurch focused on agriculture, viticulture, agribusiness, landscape architecture, and environment',
          'Auckland University of Technology (AUT) — applied urban university in Auckland spanning design, computing, allied health, hospitality, and engineering',
          'University of Waikato — Hamilton and Tauranga campuses offering management, computing/cybersecurity, Earth/coastal sciences, and law',
        ],
      },
      {
        headingEn: 'Shortlisting by Regulated / Specialist Subject & Limited-Entry Rules',
        bodyEn:
          'Start from your exact target degree rather than city size alone: veterinary science is concentrated at Massey, land-based agribusiness has a dedicated home at Lincoln, and first-year health-science gateways at Otago (HSFY) or Auckland carry competitive second-year clinical selection.\n\nInspect each candidate programme’s NZQF level, compulsory Year-1 papers, clinical/engineering practicum hours, and international tuition schedule on the university’s official course page.',
      },
      {
        headingEn: 'Weighing North Island vs South Island Cities, Living Costs & Trimesters',
        bodyEn:
          'Daily rent, transport, climate, and part-time or internship ecosystems differ noticeably between metropolitan Auckland, capital-city Wellington, South Island centres such as Christchurch/Lincoln and student-centred Dunedin, and regional North Island cities like Hamilton, Tauranga, and Palmerston North.',
        bullets: [
          'Verify which of the eight universities holds professional accreditation in your exact discipline',
          'Check competitive / limited-entry Year-2 progression rules (especially in clinical health and veterinary tracks)',
          'Compare city-level accommodation budgets and Semester 1 (Feb/Mar) vs Semester 2 (Jul) intakes',
          'Confirm current international tuition and entrance scholarships directly on each `.ac.nz` site',
        ],
      },
      {
        headingEn: 'Direct Institutional Applications & Immigration New Zealand Checks',
        bodyEn:
          'Because New Zealand has no single national undergraduate clearinghouse, international applicants submit online applications directly to their two or three shortlisted universities (at zero or stated institutional fees), receive an Offer of Place, and then apply for a Fee Paying Student Visa via Immigration New Zealand.\n\nThis guide provides general educational guidance, not immigration or financial advice; rules and fee schedules change annually — verify everything on studywithnewzealand.govt.nz, immigration.govt.nz, and each university’s official website.',
      },
    ],
    faqs: [
      {
        questionEn: 'How many public universities operate in New Zealand?',
        answerEn:
          'New Zealand has eight government-funded public research universities spanning the North and South Islands, each awarding degrees quality-assured within the New Zealand Qualifications Framework.',
      },
      {
        questionEn: 'Why should applicants shortlist New Zealand universities by subject rather than overall rank?',
        answerEn:
          'Several regulated or specialist disciplines — such as veterinary science at Massey, specialist land-based degrees at Lincoln, or clinical health pathways at Otago and Auckland — sit at specific universities, making course-level accreditation and curriculum fit decisive.',
      },
      {
        questionEn: 'Is there a central UCAS-style portal for applying to New Zealand universities?',
        answerEn:
          'No. International applicants apply directly through each New Zealand university’s own online admissions portal; confirm intake deadlines and document rules on each `.ac.nz` website.',
      },
      {
        questionEn: 'Which New Zealand universities are commonly shortlisted for health sciences or engineering?',
        answerEn:
          'Otago and Auckland (plus AUT in allied health) are widely examined for health sciences, while Canterbury and Auckland (alongside AUT, Waikato, Victoria Wellington, and Massey in specific branches) are examined for engineering; verify exact Engineering New Zealand or health-board accreditation per degree.',
      },
    ],
  },

  'express-entry-for-international-graduates': {
    descriptionEn:
      'IRCC Express Entry overview for international graduates in Canada: CEC, FSWP & FSTP eligibility, Comprehensive Ranking System (CRS) concepts, language/credential rules, and verifying on canada.ca.',
    sections: [
      {
        headingEn: 'Role of IRCC’s Express Entry Pool vs Permanent Residence Approval',
        bodyEn:
          'Express Entry is the federal online candidate-management system operated by Immigration, Refugees and Citizenship Canada (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html) to intake and rank profiles for skilled economic immigration.\n\nSubmitting an Express Entry profile is neither a visa nor an application for permanent residence; only candidates who receive an Invitation to Apply (ITA) in an IRCC draw may submit a formal PR application. This guide offers general factual context only — never legal or immigration advice — and all rules must be verified on canada.ca.',
      },
      {
        headingEn: 'The Three Federal Economic Programs Managed Inside Express Entry',
        bodyEn:
          'To enter the Express Entry pool, a candidate must satisfy the minimum statutory eligibility rules of at least one of three federal economic programs (in addition to eligible Provincial Nominee Program streams linked to Express Entry). Former international students who acquire skilled Canadian work experience on a Post-Graduation Work Permit most commonly examine the Canadian Experience Class (CEC), though eligibility depends entirely on current IRCC criteria.',
        bullets: [
          'Canadian Experience Class (CEC) — built around qualifying skilled work experience gained in Canada',
          'Federal Skilled Worker Program (FSWP) — points-grid federal program for skilled foreign/Canadian work histories',
          'Federal Skilled Trades Program (FSTP) — designated skilled-trades qualification and experience route',
        ],
      },
      {
        headingEn: 'How the Comprehensive Ranking System (CRS) Ranks Pool Candidates',
        bodyEn:
          'Eligible profiles in the pool receive a dynamic score under the Comprehensive Ranking System (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html) evaluating core human-capital factors (age, completed education, official-language proficiency in English and/or French, and Canadian work experience), spouse/partner factors, skill-transferability combinations, and additional-point factors such as qualifying Canadian post-secondary credentials, strong French proficiency, or an Express Entry-aligned provincial nomination.\n\nIRCC conducts general, program-specific, and category-based rounds of invitations; because minimum CRS cut-offs fluctuate with every draw, check live round histories directly on canada.ca.',
        bullets: [
          'Evaluates human capital, skill transferability, Canadian credentials, and English/French test levels',
          'Express Entry-linked Provincial Nominations and French proficiency carry dedicated CRS rules',
          'Draw cut-offs change every round across general, CEC, and category-based draws — verify on canada.ca',
        ],
      },
      {
        headingEn: 'IRCC-Approved Language Exams & Educational Credential Assessments (ECA)',
        bodyEn:
          'Every Express Entry program requires valid results from an IRCC-designated language test for immigration (note that immigration-approved English/French tests and CLB/NCLC mappings differ from university admissions tests such as Duolingo). Degrees completed outside Canada generally require an Educational Credential Assessment (ECA) from an IRCC-designated body, whereas eligible Canadian degrees follow IRCC’s domestic-credential documentation rules.\n\nBecause designated tests, validity windows, and TEER occupation rules change, confirm current requirements on canada.ca before booking exams.',
      },
      {
        headingEn: 'Planning Realistically Without Permanent-Residence Guarantees',
        bodyEn:
          'While completing an eligible Canadian credential and gaining skilled PGWP work experience can contribute CRS points toward Canadian education and Canadian experience factors, neither studying in Canada nor entering the Express Entry pool guarantees an ITA or permanent residence.\n\nTreat immigration rules as sovereign policies that IRCC revises regularly: verify every criterion on canada.ca and consult an authorized Regulated Canadian Immigration Consultant (RCIC) or Canadian immigration lawyer if you require case-specific advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does creating an Express Entry profile mean I have applied for permanent residence?',
        answerEn:
          'No. Express Entry is IRCC’s online pool that ranks candidates eligible for CEC, FSWP, or FSTP; you can submit a permanent-residence application only if IRCC issues you an Invitation to Apply (ITA) in a draw. Verify current rules on canada.ca — general information, not immigration advice.',
      },
      {
        questionEn: 'Is there a fixed CRS score that guarantees an Invitation to Apply?',
        answerEn:
          'No. Minimum CRS cut-offs shift from draw to draw depending on pool composition, draw size, and whether the round is general, program-specific (such as CEC), or category-based; check IRCC’s official rounds-of-invitations page on canada.ca.',
      },
      {
        questionEn: 'How does the Canadian Experience Class (CEC) relate to international graduates?',
        answerEn:
          'CEC (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html) evaluates qualifying skilled full-time (or equivalent part-time) work experience obtained in Canada with proper authorization — such as on a PGWP — excluding work performed while a full-time student; verify exact rules on canada.ca.',
      },
      {
        questionEn: 'Are university-admission English tests valid for Express Entry?',
        answerEn:
          'Only IRCC-designated immigration language tests (mapped to CLB/NCLC levels and within IRCC’s validity window) are accepted for Express Entry — tests used solely for university admission, such as the Duolingo English Test, are not accepted. Check IRCC’s designated-test list on canada.ca.',
      },
    ],
  },

  'uts-university-of-technology-sydney-admission-guide': {
    descriptionEn:
      'University of Technology Sydney (UTS) international admissions in Ultimo/Broadway: country-specific entry & design portfolios, English rules (vs Subclass 500 visa tests), UTS College pathways, and direct vs UAC routes.',
    sections: [
      {
        headingEn: 'UTS’s Central Sydney Precinct & Australian Technology Network Profile',
        bodyEn:
          'Situated across an urban precinct in Ultimo and Broadway beside Sydney’s central business and tech district, the University of Technology Sydney (UTS) is a public New South Wales research university and member of the Australian Technology Network (ATN), delivering practice-oriented degrees in computing and AI, engineering, architecture/design, business, communication, nursing/health, law, and science.\n\nUTS appears in independent tables published by QS and Times Higher Education (referenced on uts.edu.au/about/why-uts/ratings-and-rankings); because rankings and course fees change annually, verify all current figures directly on uts.edu.au.',
      },
      {
        headingEn: 'Country-Specific Academic Entry Tables & Design / Architecture Portfolios',
        bodyEn:
          'UTS publishes country-by-country and qualification-by-qualification academic entry tables for international undergraduate and postgraduate coursework applicants (uts.edu.au/for-students/admissions-entry/how-to-apply/international-applicants/academic-entry-requirements), mapping overseas Class 12 boards, IB, GCE A-Levels, and bachelor’s GPAs to UTS selection thresholds.\n\nSelect creative, design, and architecture degrees stipulate digital portfolio or interview components; assemble certified academic transcripts and course-specific supplements before lodging your file.',
        bullets: [
          'Check your secondary board or bachelor’s grading scale on UTS’s international academic-entry tables',
          'Review portfolio or personal-statement rules on specialist Design, Architecture, and postgraduate courses',
          'Prepare English-proficiency evidence matching your specific UTS faculty band',
          'Include certified transcripts, degree/completion certificates, and passport identification',
        ],
      },
      {
        headingEn: 'Course-Specific English Bands, Certified Translations & Visa Test Alignment',
        bodyEn:
          'Every UTS degree sets its own overall and sub-band English proficiency threshold satisfied via UTS-accepted standardised tests or recognised prior English-medium qualifications, and non-English academic records require certified translations (such as NAATI-accredited or official institutional translations).\n\nSeparately from UTS admission rules, Australia’s Student visa (subclass 500) recognises only Home Affairs-listed English tests (excluding the Duolingo English Test for visa purposes) — check both uts.edu.au and immi.homeaffairs.gov.au before booking.',
        bullets: [
          'Overall and writing/speaking sub-score minimums vary across UTS faculties (higher in Nursing, Education, and Law)',
          'Provide official English translations alongside original-language transcripts',
          'Cross-check Home Affairs Subclass 500 accepted English tests (DET is not accepted for the Australian student visa)',
          'Verify active UTS language schedules directly on uts.edu.au',
        ],
      },
      {
        headingEn: 'UTS College Foundation, Diploma & Academic English Packaged Pathways',
        bodyEn:
          'Applicants whose secondary credentials or English scores fall short of direct Year-1 entry can examine UTS College — UTS’s pathway provider offering UTS Foundation Studies, subject-stream Diplomas (which can articulate with credit toward Year 2 of designated UTS bachelor’s degrees upon meeting progression GPAs), and Academic English levels.\n\nEligible international students frequently apply for a packaged offer combining UTS College and their target UTS degree; confirm articulation credit rules via uts.edu.au.',
      },
      {
        headingEn: 'Autumn & Spring Intakes, Turnaround Guidance & CoE Buffer Time',
        bodyEn:
          'UTS operates main Autumn (February/March) and Spring (July/August) teaching sessions (plus Summer session on select courses), though not every degree opens in both intakes. UTS indicates on its international application guidance that complete coursework files are commonly assessed within roughly one to two weeks, subject to peak-cycle volume.\n\nSubmit well ahead of session deadlines so you have ample runway to satisfy offer conditions, pay tuition deposits, receive your CRICOS Confirmation of Enrolment (CoE), and lodge your Subclass 500 visa.',
      },
      {
        headingEn: 'Direct UTS Portal vs Authorised Representative vs UAC International',
        bodyEn:
          'International applicants holding overseas secondary or university qualifications apply either directly on the UTS International Online Application Portal or through a UTS-authorised representative / official UTS event.\n\nBy contrast, international students completing an Australian Year 12 qualification, the International Baccalaureate inside Australia, or New Zealand NCEA Level 3 apply for undergraduate entry through the Universities Admissions Centre (UAC). Confirm your exact channel on uts.edu.au/for-students/admissions-entry/how-to-apply/international-applicants.',
        bullets: [
          'UTS Online Application Portal — direct route for overseas secondary and degree qualifications',
          'UTS-authorised education representative or official UTS admissions event',
          'UAC — required if completing Australian Year 12, IB in Australia, or NZ NCEA Level 3',
          'Post-offer sequence: satisfy conditions → accept & arrange OSHC → receive CoE → apply for Subclass 500 visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is UTS located and which network does it belong to?',
        answerEn:
          'The University of Technology Sydney sits in central Sydney’s Ultimo/Broadway precinct in New South Wales and is a public member of the Australian Technology Network (ATN), recognised for computing, engineering, design, business, and health.',
      },
      {
        questionEn: 'When does an international applicant use UAC instead of the UTS portal?',
        answerEn:
          'Use UAC if you are an international school-leaver completing Australian Year 12, the IB Diploma in Australia, or New Zealand NCEA Level 3; applicants with overseas qualifications (such as CBSE/CISCE, overseas A-Levels/IB, or bachelor’s degrees) apply via the UTS International Portal or an authorised agent.',
      },
      {
        questionEn: 'How are English-language requirements structured at UTS?',
        answerEn:
          'Each UTS course sets specific overall and sub-band minimums met through UTS-accepted English tests, qualifying prior study, or approved Academic English programs; check your exact course page on uts.edu.au.',
      },
      {
        questionEn: 'How do UTS College Diplomas and Foundation Studies work?',
        answerEn:
          'UTS College offers UTS Foundation Studies, Academic English, and stream Diplomas that can articulate with credit into designated UTS bachelor’s degrees (often under a packaged offer) once stated progression grades are achieved.',
      },
      {
        questionEn: 'How quickly does UTS assess complete international coursework applications?',
        answerEn:
          'UTS’s international application guidance notes a typical assessment window of around one to two weeks for complete coursework files, though complex or incomplete submissions take longer — verify current timelines on uts.edu.au and apply early.',
      },
      {
        questionEn: 'Why should I check Subclass 500 English rules alongside UTS’s accepted tests?',
        answerEn:
          'Australia’s Department of Home Affairs maintains its own accepted-exam list for the Student visa (subclass 500), which does not accept the Duolingo English Test even if an institution lists alternative admission tests. This is general information, not immigration advice — verify on immi.homeaffairs.gov.au.',
      },
    ],
  },

  'kansas-state-university-admission-guide': {
    descriptionEn:
      'Kansas State University (K-State) admissions across Manhattan, Salina & Olathe: Carl R. Ice Engineering, APDesign, VMCAS Veterinary Medicine, priority merit scholarships, and F-1 ELP/I-20 steps.',
    sections: [
      {
        headingEn: 'Manhattan, Salina & Olathe Campuses, Ice Engineering & Priority Merit Review',
        bodyEn:
          'Operating from its main land-grant campus in Manhattan alongside aerospace/technology facilities in Salina and bioscience graduate centres in Olathe, Kansas State University (K-State) houses the Carl R. Ice College of Engineering, the College of Architecture, Planning and Design (APDesign), the College of Business Administration, the College of Agriculture, the College of Arts and Sciences, the College of Health and Human Sciences, the College of Education, and the College of Veterinary Medicine.\n\nIncoming freshmen apply via K-State’s online application or the Common App; filing by K-State’s published priority date automatically enters applicants into general university merit-scholarship review without a separate general scholarship essay.',
      },
      {
        headingEn: 'Kansas Resident Tuition, Midwest / Regional Waivers & FAFSA Stacking',
        bodyEn:
          'K-State’s Student Financial Assistance office separates Kansas resident and non-resident tuition schedules while offering regional out-of-state tuition programmes (including Missouri/Midwest and alumni heritage waivers where eligible).\n\nU.S. citizens and eligible non-citizens file the FAFSA by K-State priority deadlines to stack federal Pell Grants, Direct Loans, Kansas Comprehensive Grants, and K-State merit awards.',
      },
      {
        headingEn: 'K-State Salina Aviation Associates, Graduate School & VMCAS DVM',
        bodyEn:
          'Beyond Manhattan bachelor’s majors and applied aviation/technology associate degrees at K-State Salina, master’s and PhD applicants apply through the K-State Graduate School, whereas Doctor of Veterinary Medicine (DVM) candidates file through VMCAS and K-State’s College of Veterinary Medicine.',
      },
      {
        headingEn: 'International Wildcat Checklist: Original + Translated Transcripts, ELP & I-20',
        bodyEn:
          'International undergraduate candidates follow K-State’s step-by-step international guide, submitting official secondary and post-secondary transcripts in both the original language and official English translation, passport ID, and an Affidavit of Financial Support, while meeting English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced (or entering K-State’s English Language Program pathway).\n\nAdmitted, financially verified students receive SEVIS Form I-20 for F-1 student visa appointments. This is general information, not immigration advice; rules change frequently — verify current deadlines and SEVIS rules on k-state.edu and studyinthestates.dhs.gov before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do K-State freshmen need a separate application for general university merit scholarships?',
        answerEn:
          'No. Submitting the undergraduate admission application (on K-State’s portal or the Common App) by the published priority date automatically triggers review for general university merit scholarships.',
      },
      {
        questionEn: 'What transcript format does K-State require for international coursework?',
        answerEn:
          'K-State requires official transcripts for all secondary and post-secondary study in the original language paired with an official English translation.',
      },
    ],
  },

  'study-in-australia-vs-new-zealand': {
    descriptionEn:
      'Comparing Australia and New Zealand for international study: university scale (40+ vs 8 public universities), CRICOS/OSHC vs NZQF/Fee Paying Visa rules, Subclass 485 vs NZ Post Study Work, and cost components.',
    sections: [
      {
        headingEn: 'Comparing Two Southern-Hemisphere English-Medium Systems Without Declaring a Winner',
        bodyEn:
          'Australia (studyaustralia.gov.au) and New Zealand (studywithnewzealand.govt.nz) share Southern-Hemisphere academic calendars (major February/March and July intakes), Commonwealth-style three-year bachelor’s / four-year Honours structures, and English-medium research universities — yet differ substantially in institutional scale, visa-financial formulas, and post-study work rules. Use the structural criteria below to compare specific course offers on official `.gov.au` and `.govt.nz` portals.',
      },
      {
        headingEn: 'Sector Scale: Australia’s 40+ Universities vs New Zealand’s Eight Public Universities',
        bodyEn:
          'Australia’s higher-education sector spans more than forty universities (Group of Eight flagships, Australian Technology Network campuses, innovative/regional universities, and specialist providers) across major capitals and regional centres, whereas New Zealand concentrates public university research across eight statutory universities across its North and South Islands.\n\nBoth systems feature in independent QS and Times Higher Education (THE) rankings — attributed solely to those ranking bodies — and both handle most international coursework applications directly through institutional portals across two main annual intakes.',
        bullets: [
          'Australia: 40+ universities across major state capitals and regional study hubs',
          'New Zealand: 8 statutory public research universities with distinct subject concentrations',
          'External tables (QS, THE) are attributed to their issuers — compare exact CRICOS / NZQF curricula first',
        ],
      },
      {
        headingEn: 'Side-by-Side Cost Components (AUD vs NZD, OSHC vs NZ Travel/Medical Insurance)',
        bodyEn:
          'Because AUD and NZD exchange rates, tuition bands, and government proof-of-funds thresholds are revised regularly, compare total study cost using matched official line items rather than outdated rules of thumb: exact annual faculty tuition on the university fee page, government-mandated living-cost evidence on immi.homeaffairs.gov.au versus immigration.govt.nz, mandatory health insurance (Australian OSHC versus New Zealand approved medical/travel insurance), and student-visa application charges.',
        bullets: [
          'Programme-specific international tuition in AUD vs NZD on official university schedules',
          'Mandatory visa financial-capacity thresholds on Home Affairs (.gov.au) vs Immigration NZ (.govt.nz)',
          'Compulsory OSHC (Australia) vs approved student medical/travel insurance (New Zealand) plus visa fees',
        ],
      },
      {
        headingEn: 'In-Study Work Limits & Post-Study Visas (Subclass 485 vs NZ Post Study Work Visa)',
        bodyEn:
          'Both countries set statutory fortnightly/weekly term-time work-hour caps for eligible student-visa holders and operate distinct post-graduation work visas — Australia’s Temporary Graduate visa (subclass 485) and New Zealand’s Post Study Work Visa (which aligns non-degree and degree eligibility to NZQF level and Green List / qualification rules).\n\nThis is general information, not immigration advice. Work-hour limits, age ceilings, eligible qualifications, post-study durations, and skilled-migration points systems change frequently on immi.homeaffairs.gov.au and immigration.govt.nz, and studying in either country never guarantees a post-study visa, job, or permanent residence.',
      },
      {
        headingEn: 'Metropolitan Scale, Regional Settings & Campus Pace',
        bodyEn:
          'Australia offers multi-million-resident metropolitan job markets (Sydney, Melbourne, Brisbane, Perth, Adelaide) alongside designated regional cities across tropical to temperate climates, while New Zealand offers Auckland and Wellington alongside compact university cities such as Christchurch, Dunedin, Hamilton, and Palmerston North with immediate access to coastal and alpine environments.',
      },
      {
        headingEn: 'Making an Offer-by-Offer Decision Using Official Portals',
        bodyEn:
          'Because direct applications let you hold conditional or unconditional offers in both countries simultaneously, compare concrete offers side by side — checking accredited course content, net tuition after any verified university scholarship, current AUD/NZD visa proof-of-funds rules, and the current Subclass 500 vs NZ Fee Paying Student Visa checklist before paying a deposit.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is studying in New Zealand consistently cheaper than studying in Australia?',
        answerEn:
          'Not uniformly — total cost depends on currency rates (AUD vs NZD), city rent (for example Sydney or Auckland versus regional campuses), degree discipline, any university scholarship, and each government’s updated student-visa living-cost threshold. Compare official university and `.gov.au` / `.govt.nz` figures directly.',
      },
      {
        questionEn: 'Does Australia or New Zealand offer a guaranteed pathway to permanent residency?',
        answerEn:
          'Neither country guarantees post-study employment or permanent residency. Australia’s Subclass 485 / skilled visas and New Zealand’s Post Study Work Visa / Green List / Skilled Migrant rules differ by qualification level and occupation and change regularly; verify on immi.homeaffairs.gov.au and immigration.govt.nz — not immigration advice.',
      },
      {
        questionEn: 'How should I compare academic recognition between Australian and New Zealand degrees?',
        answerEn:
          'Public universities in both countries operate under national quality frameworks (TEQSA/AQF in Australia and NZQA/NZQF in New Zealand) and appear in external QS and THE tables; compare professional accreditation and unit syllabi for your specific major.',
      },
      {
        questionEn: 'Can I apply to universities in both Australia and New Zealand before choosing?',
        answerEn:
          'Yes. Because both countries process international applications per university rather than through a single shared quota, you can compare formal offers, scholarship terms, and current visa rules before accepting one Offer of Place / CoE.',
      },
    ],
  },
};
