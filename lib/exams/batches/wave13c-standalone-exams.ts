import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 13C — Standalone Statutory & National Entrance Examinations (6 live HTTP 200-verified exams):
 *   1. ege-russia          — Unified State Examination / Единый государственный экзамен (EGE / GIA-11, Russia) [Russia & CIS]
 *   2. clt                 — Classic Learning Test (CLT — Classic Learning Initiatives, USA) [USA]
 *   3. t-levels            — T Levels — Technical Level 3 Post-16 Qualifications (DfE, England) [UK & Ireland]
 *   4. welsh-baccalaureate — Welsh Baccalaureate & Level 3 Advanced Skills Baccalaureate Wales (WJEC) [UK & Ireland]
 *   5. tcf                 — Test de connaissance du français (TCF Tout Public & TCF DAP) [Europe, Canada & Middle East]
 *   6. une-georgia         — Unified National Examinations of Georgia (NAEC / Georgian Bachelor’s Entry) [Europe]
 *
 * Every fact, marking scale, tariff point rule, fee, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false) official Tier-1 exam-board and receiving-university pages on 2026-12-07.
 */
export const WAVE13C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'ege-russia',
    slug: 'ege-russia',
    shortName: 'EGE',
    fullName: 'Unified State Examination / Единый государственный экзамен (EGE / GIA-11, Russia)',
    region: 'russia',
    domain: 'undergraduate-admission',
    conductingBody:
      'Federal Service for Supervision in Education and Science (Rosobrnadzor) & Federal Institute of Pedagogical Measurements (FIPI), Russian Federation',
    frequency:
      'Annual national state-attestation schedule (early, main summer, and additional periods, plus one single-subject voluntary retake day under clause 97(1))',
    mode: 'offline',
    duration:
      'Standardised written subject sittings on official KIM forms in Russian across 15 disciplines (plus separate written and oral components for Foreign Languages, and computerised delivery for Informatics)',
    totalMarks:
      '100-point test-score scale per subject (5-point scale for Base Mathematics); Rosobrnadzor statutory minimum university-entry thresholds include Russian Language 36, Profile Mathematics 27, Physics 36, Chemistry 36, Biology 36, Informatics 40, Social Studies 42, Geography 37, History 32, Literature 32, and Foreign Languages 22',
    eligibility:
      'Graduates completing accredited Russian general upper-secondary education (Grade 11 / GIA-11, inside Russia or at accredited overseas Russian schools and diplomatic missions) and prior-year secondary or vocational graduates seeking Bakalavriat or Spetsialitet admission.',
    websiteUrl: 'https://obrnadzor.gov.ru/gia/gia-11/',
    descriptionEn:
      'Organised jointly by Russia’s Federal Service for Supervision in Education and Science (Rosobrnadzor) and regional education authorities using standardised Control Measuring Materials (KIM) developed by the Federal Institute of Pedagogical Measurements (FIPI), the Unified State Examination (Единый государственный экзамен — EGE) serves simultaneously as Russia’s compulsory Grade 11 secondary graduation attestation (GIA-11) and its nationwide competitive undergraduate entrance examination for four-year Bakalavriat and five-to-six-year Spetsialitet programmes. Conducted in Russian across 15 subjects (Russian Language, Mathematics, Physics, Chemistry, History, Social Studies, Informatics, Biology, Geography, Literature, and written-plus-oral English, German, French, Spanish, and Chinese), current-year school graduates sit Russian Language and Mathematics to earn their secondary certificate and add voluntary profile subjects required by their target university faculties. Per Rosobrnadzor’s official GIA-11 Results schedule, university admission requires meeting at least the statutory 100-point floor per subject (such as 36 in Russian Language, Physics, Chemistry, and Biology; 27 in Profile Mathematics; 40 in Informatics; and 42 in Social Studies, with individual universities and ministries often setting higher institutional floors), and current-year examinees may elect one voluntary single-subject retake on designated supplemental days under clause 97(1) of Joint Order No. 233/552. Foreign citizens without Russian citizenship typically qualify instead through university-administered internal entrance examinations or the Russian Government Scholarship Quota — verify exact EGE subject combinations, institutional minimum points, and Gosuslugi submission dates on obrnadzor.gov.ru, fipi.ru, and your target university’s official /sveden/ rules.',
    collegesAccepting: [
      'kazan-state-medical-university',
      'nnstu-alekseev',
      'minin-university',
    ],
    sources: [
      {
        label: 'Rosobrnadzor — GIA-11 / Unified State Examination (EGE) Statutory Mandate & Domestic/Overseas Administration',
        url: 'https://obrnadzor.gov.ru/gia/gia-11/',
      },
      {
        label: 'Rosobrnadzor — GIA-11 / EGE Results, 100-Point University Admission Minimums, Clause 97(1) Single-Subject Retake & Appeals',
        url: 'https://obrnadzor.gov.ru/gia/gia-11/rezultaty/',
      },
      {
        label: 'Federal Institute of Pedagogical Measurements (FIPI) — Unified State Examination (EGE) KIM Format & 15 Subject List',
        url: 'https://fipi.ru/ege',
      },
      {
        label: 'FIPI — Regulatory Orders Governing GIA-11 / EGE (Joint Order No. 233/552 & Amendments)',
        url: 'https://fipi.ru/ege/normativno-pravovye-dokumenty',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'clt',
    slug: 'clt',
    shortName: 'CLT',
    fullName: 'Classic Learning Test (CLT — Online & In-School U.S. College Entrance Exam)',
    region: 'usa',
    domain: 'undergraduate-admission',
    conductingBody: 'Classic Learning Initiatives, LLC (Annapolis, Maryland)',
    frequency:
      'Offered nearly every month throughout the academic year via remotely proctored at-home sittings (7:00 AM – 6:00 PM ET window) and scheduled in-school test dates',
    mode: 'both',
    duration:
      '2 hours (120 minutes) across three sections — Verbal Reasoning, Grammar & Writing, and Quantitative Reasoning — plus an optional essay on in-school sittings',
    totalMarks:
      'Composite CLT score across Verbal Reasoning, Grammar & Writing, and Quantitative Reasoning (for reference, Florida Bright Futures sets 95+ for FAS and 82+ for FMS for 2026–2027 graduates, and UCF’s Fall 2026 admitted freshman mid-range is 91–101); official results released within 3 weeks with unlimited free score sharing',
    eligibility:
      'Open to 11th- and 12th-grade secondary students, homeschooled learners, gap-year or adult applicants, and international applicants worldwide (no extra international testing surcharge).',
    websiteUrl: 'https://www.cltexam.com/tests/clt/',
    costUsd:
      'US$112 standard remotely proctored registration fee (includes Student Analytics and unlimited free score sharing with colleges; need-based financial assistance available up to full cost if requested >=2 weeks before registration close)',
    descriptionEn:
      'Administered by Annapolis-based Classic Learning Initiatives, LLC, the Classic Learning Test (CLT) is a two-hour college entrance examination accepted as a first-year admissions alternative to the SAT and ACT at more than 400 colleges across the United States — notably across all public universities in the State University System of Florida following the Florida Board of Governors’ September 2023 approval under Admission Regulation 6.005 (including the University of Florida, Florida State University, and the University of Central Florida, as well as Florida Bright Futures Florida Academic [95+] and Florida Medallion [82+] scholarship qualification). Taken either online at home via LockDown Browser with remote proctoring (open 7:00 AM to 6:00 PM Eastern Time on scheduled test days) or at participating high schools (online or select paper dates, with an optional essay), the exam evaluates Verbal Reasoning, Grammar and Writing, and Quantitative Reasoning using classic literary, historical, philosophical, and scientific texts without requiring prior classical-curriculum background. Registration costs US$112 (with no separate international student surcharge), includes unlimited free score reports to partner and public institutions, and delivers official scores within roughly three weeks. Because individual U.S. university systems and colleges determine whether CLT scores are accepted alongside or in place of SAT/ACT scores, confirm CLT acceptance and superscoring policies directly on cltexam.com and your target university’s freshman admissions page.',
    collegesAccepting: [
      'university-of-florida',
      'florida-state-university',
      'university-of-central-florida',
    ],
    sources: [
      {
        label: 'Classic Learning Test (CLT) — Official Exam Overview (2-Hour Format, 3 Sections, US$112 Fee & 3-Week Score Release)',
        url: 'https://www.cltexam.com/tests/clt/',
      },
      {
        label: 'Classic Learning Test (CLT) — Frequently Asked Questions (Eligibility, International Access, Unlimited Free Score Shares & Financial Assistance)',
        url: 'https://www.cltexam.com/faqs/',
      },
      {
        label: 'Classic Learning Test — CLT in Florida (September 2023 Florida Board of Governors Public University Approval & Bright Futures 95/82 Benchmarks)',
        url: 'https://www.cltexam.com/clt-florida/',
      },
      {
        label: 'University of Florida — Freshman Admission Requirements (Florida BOG Regulation 6.005 SAT, ACT and/or CLT Submission)',
        url: 'https://admissions.ufl.edu/apply/freshman/requirements',
      },
      {
        label: 'University of Central Florida — Freshman Admissions Profile (Fall 2026 Admitted Mid-Range 91–101 CLT Score)',
        url: 'https://www.ucf.edu/admissions/undergraduate/freshman/',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 't-levels',
    slug: 't-levels',
    shortName: 'T-Levels',
    fullName: 'T Levels — Technical Level 3 Post-16 Qualifications (Department for Education, England)',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody:
      'Department for Education (DfE, England) — tariffed for UK higher-education entry by UCAS',
    frequency:
      'Two-year full-time post-GCSE technical qualification cycle in England with annual summer certification and UCAS results transmission',
    mode: 'offline',
    duration:
      '2 academic years post-GCSE (~80% classroom and technical laboratory study plus ~20% mandatory employer industry placement lasting at least 315 hours / ~45 days; optional 1-year Level 2 T Level Foundation Year)',
    totalMarks:
      'Overall T Level Grade equivalent in size to 3 GCE A-Levels on the UCAS Tariff: Distinction* = 168 UCAS points (A*A*A*), Distinction = 144 (AAA), Merit = 120 (BBB), Pass (C or above on Core) = 96 (CCC), Pass (D or E on Core) = 72 (DDD), combining Core Component (A*–E), Occupational Specialism (Pass/Merit/Distinction), and completed 315-hour industry placement',
    eligibility:
      'Post-GCSE learners in England entering 16–19 further-education colleges and sixth-form providers (tuition-free in England if started before age 19) progressing to higher education, higher apprenticeships, or skilled technical employment.',
    websiteUrl: 'https://www.gov.uk/government/publications/introduction-of-t-levels/introduction-of-t-levels',
    descriptionEn:
      'Introduced in England in September 2020 by the Department for Education (DfE) in collaboration with employer panels, T Levels are two-year, post-GCSE Level 3 technical qualifications broadly equivalent in size and academic rigour to three GCE A-Levels. Unlike classroom-only qualifications or employer-based apprenticeships, every T Level splits learning into roughly 80% technical and academic study (comprising an A*–E graded Core Component — assessed via external examinations and an employer-set project — plus at least one Pass/Merit/Distinction graded Occupational Specialism) and 20% on a mandatory industry placement with an external employer lasting a minimum of 315 hours (approximately 45 days). Per DfE’s official GOV.UK T Levels guidance (updated November 2026), overall T Level certificates carry full three-A-Level UCAS Tariff allocations for university and higher-technical admission: Distinction* earns 168 UCAS points (matching A*A*A*), Distinction 144 points (AAA), Merit 120 points (BBB), Pass with C or above on the Core 96 points (CCC), and Pass with D or E on the Core 72 points (DDD), with partial UCAS Tariff allocations also published when either the Core or Occupational Specialism is passed alongside the industry placement. Because individual UK universities specify which T Level subject routes satisfy subject prerequisites for honours degrees, verify course-by-course T Level acceptance on ucas.com, tlevels.gov.uk, and each university’s entry-requirements page.',
    collegesAccepting: [
      'university-of-brighton',
      'bath-college',
    ],
    sources: [
      {
        label: 'Department for Education (GOV.UK) — Introduction of T Levels (Structure, 315-Hour Industry Placement, Grading & 72–168 UCAS Tariff Table)',
        url: 'https://www.gov.uk/government/publications/introduction-of-t-levels/introduction-of-t-levels',
      },
      {
        label: 'GOV.UK T Levels — About T Levels for Students (80/20 Classroom-to-Placement Split, 3-A-Level Equivalence & Foundation Year)',
        url: 'https://www.tlevels.gov.uk/students/about',
      },
      {
        label: 'UCAS — UCAS Tariff Points: How Level 3 Qualifications Map to UK Higher Education Entry',
        url: 'https://www.ucas.com/applying/before-you-apply/what-and-where-to-study/entry-requirements/ucas-tariff-points',
      },
      {
        label: 'University of Brighton — Undergraduate Entry Requirements (T-Levels, BTEC Diplomas, A-Levels & IB)',
        url: 'https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/entry-requirements/index.aspx',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'welsh-baccalaureate',
    slug: 'welsh-baccalaureate',
    shortName: 'Welsh Baccalaureate',
    fullName: 'Level 3 Advanced Skills Baccalaureate Wales (Welsh Baccalaureate — WJEC)',
    region: 'uk-ireland',
    domain: 'undergraduate-admission',
    conductingBody:
      'WJEC CBAC (regulated by Qualifications Wales; tariffed for UK higher-education entry by UCAS)',
    frequency:
      'Studied alongside GCE A-Levels and Level 3 vocational courses in Welsh sixth forms and colleges, with annual August Level 3 Results Day certification',
    mode: 'offline',
    duration:
      'Two-year post-16 Level 3 qualification (Qual Code 9503Q0) assessed across three structured project components — Global Community Project, Future Destinations Project, and Individual Project',
    totalMarks:
      'Level 3 qualification carrying UCAS Tariff points equivalent in size to one GCE A-Level (assessing four Integral Skills — Planning & Organisation, Critical Thinking & Problem-Solving, Creativity & Innovation, and Personal Effectiveness — plus Embedded Literacy, Numeracy, and Digital Competence)',
    eligibility:
      'Post-16 sixth-form and further-education learners in Wales (normally combining the qualification with two or three GCE A-Levels or vocational Level 3 diplomas) applying to Welsh and UK universities via UCAS.',
    websiteUrl: 'https://www.wjec.co.uk/qualifications/level-3-advanced-skills-baccalaureate-wales/',
    descriptionEn:
      'Awarded by WJEC CBAC and regulated by Qualifications Wales, the Level 3 Advanced Skills Baccalaureate Wales (Qual Code 9503Q0 — approved for first teaching from September 2023 and first awarded in Summer 2025 as the statutory successor to the Welsh Baccalaureate Advanced Skills Challenge Certificate) is Wales’s flagship post-16 skills qualification taken alongside GCE A-Levels and Level 3 vocational programmes. Through three assessed project investigations — the Global Community Project, the Future Destinations Project, and an extended Individual Project — learners develop and evidence four Integral Skills (Planning and Organisation, Critical Thinking and Problem-Solving, Creativity and Innovation, and Personal Effectiveness) together with Embedded Skills in Literacy, Numeracy, and Digital Competence. Recognised on the UCAS Tariff alongside A-Levels across Welsh universities (including Swansea University, Aberystwyth University, and Bangor University) and wider UK higher-education institutions, the qualification commonly counts either toward a candidate’s overall UCAS Tariff points offer or as one of three Level 3 grades alongside required subject-specific A-Levels. Because individual UK faculties (particularly clinical Medicine, Dentistry, or Mathematics-intensive degrees) distinguish general UCAS Tariff offers from three-subject A-Level offers, always verify how your target course treats the Advanced Skills Baccalaureate Wales / Welsh Baccalaureate on wjec.co.uk, ucas.com, and the university’s course page.',
    collegesAccepting: [
      'swansea-university',
      'aberystwyth-university',
      'bangor-university',
    ],
    sources: [
      {
        label: 'WJEC — Level 3 Advanced Skills Baccalaureate Wales (Qual Code 9503Q0, Integral/Embedded Skills, Three Projects & Replacement of Advanced Skills Challenge Certificate)',
        url: 'https://www.wjec.co.uk/qualifications/level-3-advanced-skills-baccalaureate-wales/',
      },
      {
        label: 'WJEC — Welsh Baccalaureate National/Foundation Skills Challenge Certificate Overview',
        url: 'https://www.wjec.co.uk/qualifications/welsh-baccalaureate-nationalfoundation/',
      },
      {
        label: 'UCAS — UCAS Tariff Points Guide for UK Higher Education Entry',
        url: 'https://www.ucas.com/applying/before-you-apply/what-and-where-to-study/entry-requirements/ucas-tariff-points',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'tcf',
    slug: 'tcf',
    shortName: 'TCF',
    fullName: 'Test de connaissance du français (TCF Tout Public & TCF DAP — Academic French Proficiency)',
    region: 'europe',
    regions: ['europe', 'canada', 'middle-east'],
    domain: 'language',
    conductingBody:
      'Official French-language assessment authorities & authorised examination centres worldwide',
    frequency:
      'Scheduled computer-based and paper examination sessions held year-round across approved French-language test centres worldwide',
    mode: 'both',
    duration:
      'Standardised French proficiency sitting requiring the three core academic components specified by receiving universities — Listening Comprehension (compréhension orale), Reading Comprehension (compréhension écrite), and Written Expression (expression écrite, mandatory in TCF DAP and optional/required in TCF Tout Public)',
    totalMarks:
      'CEFR-calibrated 6-level French proficiency scale (A1 to C2); Francophone undergraduate and graduate university admissions commonly require at least CEFR B2 (or C1 on selective humanities/law tracks) across listening, reading, and written expression, with certificates valid for 2 years',
    eligibility:
      'Applicants whose prior secondary or university education was not completed in French and who require official proof of French proficiency for Francophone or bilingual degree admission in France, Europe, Canada, or Sorbonne University Abu Dhabi.',
    websiteUrl: 'https://www.uottawa.ca/study/undergraduate-studies/language-requirements',
    descriptionEn:
      'The Test de connaissance du français (TCF) is a standardised, CEFR-calibrated French language proficiency examination widely accepted alongside DELF/DALF and TEF for admission to French-taught and bilingual higher-education programmes across France (including Sorbonne University), Francophone and bilingual Canadian universities (including Université de Montréal, University of Ottawa, Université Laval, HEC Montréal, and Laurentian University), and Sorbonne University Abu Dhabi. Unlike DELF and DALF diplomas — which certify a single chosen level and hold lifetime validity — TCF places candidates on the six-level Council of Europe scale (A1 through C2) and carries a strict two-year validity window (as confirmed by Sciences Po’s graduate language-test rules). Receiving institutions specify exact TCF variants and mandatory modules: for example, the University of Ottawa accepts only TCF Tout Public and TCF DAP at CEFR B2 with all three mandatory sections completed, while Université de Montréal and HEC Montréal likewise require candidates to sit Listening Comprehension (compréhension orale), Reading Comprehension (compréhension écrite), and Written Expression (expression écrite) for degree admission. Session schedules and test fees are set locally by approved test centres; confirm the exact TCF variant, required optional expression modules, and minimum CEFR sub-scores on your target university’s language-requirements page before booking.',
    collegesAccepting: [
      'sorbonne',
      'u-montreal',
      'university-of-ottawa',
      'universite-laval',
      'laurentian-university',
      'hec-montreal',
      'sorbonne-university-abu-dhabi',
    ],
    sources: [
      {
        label: 'University of Ottawa — Undergraduate French Language Requirements (TCF Tout Public & TCF DAP Only, 3 Mandatory Sections & CEFR B2)',
        url: 'https://www.uottawa.ca/study/undergraduate-studies/language-requirements',
      },
      {
        label: 'Université de Montréal — Accepted French Proficiency Tests (TCF Listening, Reading & Written Expression Requirements)',
        url: 'https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/',
      },
      {
        label: 'HEC Montréal — Accepted French Language Tests & CEFR Admission Thresholds',
        url: 'https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-french',
      },
      {
        label: 'Sciences Po — Graduate Language Requirements (Two-Year Validity Rule for Language Tests vs Lifetime Diplomas)',
        url: 'https://www.sciencespo.fr/admissions/en/graduate/language-requirements/',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'une-georgia',
    slug: 'une-georgia',
    shortName: 'Unified National Examinations',
    fullName: 'Georgia Unified National Examinations (NAEC Bachelor’s & State-Grant Admission)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody:
      'National Assessment and Examinations Center (NAEC), Ministry of Education, Science and Youth of Georgia',
    frequency: 'Once a year nationwide across Georgia (annual summer undergraduate admission & state-grant session)',
    mode: 'both',
    duration:
      'Multi-day national subject examinations covering Georgian Language and Literature, a compulsory Foreign Language (English, German, French, or Russian), and programme-specific third/fourth elective subjects (such as Mathematics, History, Biology, Chemistry, or Physics)',
    totalMarks:
      'Scaled competitive subject scores determining both domestic bachelor’s / integrated-degree seat allocation and Georgian state tuition-grant awards (including 32 fully state-funded undergraduate programmes documented at Georgian Technical University)',
    eligibility:
      'Holders of a complete general secondary education certificate applying for domestic Georgian-taught bachelor’s or integrated degrees in Georgia; foreign citizens and qualifying Georgian citizens educated abroad apply instead through the Ministry of Education, Science and Youth / NCEQE exam-exemption recognition procedure.',
    websiteUrl: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
    descriptionEn:
      'Administered annually across Georgia under the Ministry of Education, Science and Youth of Georgia by the National Assessment and Examinations Center (NAEC), the Unified National Examinations form Georgia’s statutory centralised merit gateway for domestic undergraduate (bachelor’s, Georgian-language preparatory, and integrated bachelor’s-master’s/medical) admission and state educational grant allocation at accredited Georgian universities — including Ivane Javakhishvili Tbilisi State University (TSU), Ilia State University, and Georgian Technical University (GTU). Domestic entrants sit compulsory papers in Georgian Language and Literature and a Foreign Language (choosing among English, German, French, or Russian, as documented in GTU’s Admissions FAQ), alongside degree-specific elective papers such as Mathematics, History, Biology, Chemistry, or Physics, competing simultaneously for university seats and partial, 100%, or fully state-sponsored priority-field tuition funding. Conversely, as documented on TSU’s official international admission portal, foreign citizens (and qualifying Georgian citizens who completed secondary schooling abroad) enrol without passing the Unified National Examinations by obtaining a university faculty consent/interview assessment, completing credential recognition at the National Center for Educational Quality Enhancement (NCEQE), and receiving an enrolment decree from the Ministry of Education, Science and Youth of Georgia. Verify annual subject quotas, domestic versus international eligibility boundaries, and language certificates directly with NAEC and your target Georgian university.',
    collegesAccepting: [
      'tsu',
      'ilia-state-university',
      'georgian-technical-university',
    ],
    sources: [
      {
        label: 'Ivane Javakhishvili Tbilisi State University (TSU) — Domestic Unified National Examinations vs Foreign-Citizen NCEQE / Ministry Decree Enrolment Procedure',
        url: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
      },
      {
        label: 'Georgian Technical University (GTU) — Admissions FAQ (Unified National Examinations, 4 Foreign-Language Options & 32 State-Sponsored Programmes)',
        url: 'https://gtu.ge/en/apply/faq.php',
      },
      {
        label: 'Ilia State University — Admissions Portal (Unified National Examinations & State Grant Rules)',
        url: 'https://admissions.iliauni.edu.ge/en/',
      },
    ],
    lastVerified: '2026-12-07',
  },
];
