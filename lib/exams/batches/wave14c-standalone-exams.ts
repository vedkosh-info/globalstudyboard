import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 14C — Standalone Statutory & National Entrance Examinations (6 live HTTP 200-verified exams across 5 peer destinations):
 *   1. vce           — Victorian Certificate of Education (VCAA & VTAC, Victoria, Australia) [Australia & New Zealand]
 *   2. sace          — South Australian Certificate of Education (SACE Board & SATAC) [Australia & New Zealand]
 *   3. german-abitur — Allgemeine Hochschulreife (German Abitur — KMK & Hochschulstart) [Europe]
 *   4. ossd          — Ontario Secondary School Diploma (Ontario Ministry of Education) [Canada]
 *   5. stpm-malaysia — Sijil Tinggi Persekolahan Malaysia (Malaysian Examinations Council / MPM) [East & Southeast Asia]
 *   6. hiset         — High School Equivalency Test (PSI Services LLC, USA) [USA]
 *
 * Every fact, credit rule, scoring threshold, fee, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false) official Tier-1 exam-board and receiving-university pages on 2026-12-13.
 */
export const WAVE14C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'vce',
    slug: 'vce',
    shortName: 'VCE',
    fullName: 'Victorian Certificate of Education (VCAA & VTAC, Victoria, Australia)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody:
      'Victorian Curriculum and Assessment Authority (VCAA) & Victorian Tertiary Admissions Centre (VTAC)',
    frequency:
      'Annual senior-secondary assessment schedule across Years 11 and 12 (Units 1–4), with external examinations and December results and ATAR release through VTAC',
    mode: 'offline',
    duration:
      'Two-year senior secondary programme (typically Years 11–12) combining school-based assessments and VCAA written, oral, performance, and externally assessed examinations',
    totalMarks:
      'VCAA VCE Study Scores (scaled by VTAC for ATAR calculation); VTAC calculates each student’s ATAR aggregate from the highest eligible English-group scaled score, the next three permissible scaled study scores, and up to two permissible increments (such as 10% of permissible fifth and sixth scaled scores or an approved Higher Education Study increment)',
    eligibility:
      'Secondary school students and adult learners enrolled through VCAA-authorised schools and international VCE providers, including the non-ATAR VCE Vocational Major (VM) applied-learning pathway.',
    websiteUrl: 'https://www.vcaa.vic.edu.au/curriculum/vce-curriculum/vce-curriculum',
    descriptionEn:
      'Awarded by the Victorian Curriculum and Assessment Authority (VCAA), the Victorian Certificate of Education (VCE) is Victoria’s senior secondary qualification providing pathways to university, TAFE, apprenticeships, and employment. Standard VCE studies span English (English, English as an Additional Language, English Language, and Literature), Mathematics (Foundation, General, Mathematical Methods, and Specialist Mathematics), Sciences, Humanities, Business and Economics, Performing and Visual Arts, Languages, and Technologies, assessed through school-based assessments plus VCAA written, oral, performance, and externally assessed examinations. For university admission through the Victorian Tertiary Admissions Centre (VTAC), VTAC scales VCAA VCE study scores and computes an Australian Tertiary Admission Rank (ATAR) aggregate from up to six studies: the highest eligible English-group scaled score, the next three highest permissible scaled scores, and up to two permissible increments — including 10% of permissible fifth and sixth scaled study scores or a Higher Education Study increment from one approved first-year university study taken through Higher Education Studies in the VCE as an unscored Unit 3–4 sequence. Paid VTAC applicants receive verified digital ATAR statements through My eQuals (with the 2026 VCE Results and ATAR Service scheduled from 7:00 am AET on Thursday 10 December 2026 and VTAC account access from 8:00 am AET) and may submit up to eight course preferences across Victorian universities and TAFE institutes. Victoria also offers the applied-learning VCE Vocational Major (16 units including VET at Certificate II or above, assessed strictly at school without exams or an ATAR) for vocational and non-ATAR tertiary pathways. Verify current VCE unit rules, subject prerequisites, and VTAC key dates directly on vcaa.vic.edu.au and vtac.edu.au.',
    collegesAccepting: [
      'u-melbourne',
      'rmit-university',
      'deakin-university',
      'swinburne-university-of-technology',
      'federation-university-australia',
      'victoria-university',
      'melbourne-polytechnic',
    ],
    sources: [
      {
        label: 'VCAA — Victorian Certificate of Education (VCE) Curriculum Overview',
        url: 'https://www.vcaa.vic.edu.au/curriculum/vce-curriculum/vce-curriculum',
      },
      {
        label: 'VCAA — VCE Examination Specifications, Past Examinations & External Assessment Reports',
        url: 'https://www.vcaa.vic.edu.au/assessment/vce/examination-specifications-past-examinations-and-examination-reports/examination-specifications-past-examinations-and-external-assessment-reports',
      },
      {
        label: 'VCAA — About the VCE Vocational Major (16-Unit Non-ATAR Applied-Learning Pathway)',
        url: 'https://www.vcaa.vic.edu.au/curriculum/vce-curriculum/about-vce-vocational-major',
      },
      {
        label: 'VCAA — Higher Education Studies in the VCE (Extension & Advanced Standing ATAR Increments)',
        url: 'https://www.vcaa.vic.edu.au/curriculum/vce-curriculum/higher-education-studies-vce',
      },
      {
        label: 'VCAA — Order Replacement Results & Certificates (VCE 1991–Present Record Scope)',
        url: 'https://www.vcaa.vic.edu.au/assessment/results/order-replacement-results-and-certificates',
      },
      {
        label: 'VTAC — Results and the ATAR (VCE Scaling, Primary Four + Increments, My eQuals & Participating Institutions)',
        url: 'https://vtac.edu.au/atar.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'sace',
    slug: 'sace',
    shortName: 'SACE',
    fullName: 'South Australian Certificate of Education (SACE Board & SATAC)',
    region: 'australia-nz',
    domain: 'undergraduate-admission',
    conductingBody:
      'SACE Board of South Australia & South Australian Tertiary Admissions Centre (SATAC)',
    frequency:
      'Two-stage senior secondary programme (typically Stage 1 in Year 11 and Stage 2 in Year 12), with annual Stage 2 written, oral, electronic, and moderated assessments feeding SATAC admissions',
    mode: 'both',
    duration:
      '200-credit two-stage secondary qualification (10 credits per one-semester subject; 20 credits per full-year subject), including 50 compulsory credits and at least 60 additional Stage 2 credits',
    totalMarks:
      'Stage 1 and Stage 2 subject grades (compulsory elements require C or higher at Stage 1 and C- or higher at Stage 2); for university entry, SATAC computes a university aggregate out of 90.00 from the highest 90 Stage 2 credits (scaled out of 20 per 20-credit TAS and 10 per 10-credit subject) and converts it to an ATAR percentile rank from 0.00 to 99.95',
    eligibility:
      'Students enrolled in South Australian schools (alongside Northern Territory NTCET candidates, adult learners, recognised VET/community learners, and SACE International students).',
    websiteUrl: 'https://www.sace.sa.edu.au/studying/your-sace/what-is-the-sace',
    descriptionEn:
      'Awarded by the SACE Board of South Australia (and mirrored by the Northern Territory Certificate of Education and Training, NTCET), the South Australian Certificate of Education (SACE) is a two-stage, 200-credit senior secondary qualification offering more than 60 subjects across nine learning areas alongside Vocational Education and Training (VET) and recognised learning credits. To complete the SACE, students must earn 50 compulsory credits — achieving a C grade or higher at Stage 1 and a C- grade or higher at Stage 2 — across Stage 1 Exploring Identities and Futures (10 credits), Literacy (20 credits of English), Numeracy (10 credits of Mathematics), and Stage 2 Activating Identities and Futures (10 credits), plus 150 elective credits including at least 60 credits at Stage 2. For undergraduate university admission via the South Australian Tertiary Admissions Centre (SATAC) — which processes entry for participating South Australian and Northern Territory institutions including Adelaide University, Flinders University, Charles Darwin University, Torrens University Australia, and TAFE SA — applicants must complete the SACE or NTCET, complete at least 90 Stage 2 credits (at least 60 credits from 20-credit Tertiary Admissions Subjects [TAS] or valid pairs plus 30 flexible credits from TAS and up to 20 credits of Recognised Studies), achieve C- or better in any Stage 2 course prerequisites, and obtain an ATAR. SATAC sums scaled scores across the highest 90 Stage 2 credits (from up to three attempts, including non-consecutive years) into a university aggregate out of 90.00 and assigns a nationally comparable ATAR from 0.00 to 99.95. Always confirm current Stage 2 TAS preclusions, prerequisite subjects, and SATAC dates on sace.sa.edu.au and satac.edu.au.',
    collegesAccepting: [
      'flinders-university',
      'torrens-university-australia',
      'tafe-sa',
    ],
    sources: [
      {
        label: 'SACE Board of South Australia — What Is the SACE? (200 Credits, Stage 1/2 & 50 Compulsory Credits)',
        url: 'https://www.sace.sa.edu.au/studying/your-sace/what-is-the-sace',
      },
      {
        label: 'SACE Board of South Australia — Planning Beyond SACE (90 Stage 2 Credits, 60 TAS & SATAC Entry)',
        url: 'https://www.sace.sa.edu.au/studying/your-sace/planning-beyond-sace',
      },
      {
        label: 'SATAC — Undergraduate Entry (SACE/NTCET Eligibility, C- Prerequisites & Interstate Grade Equivalents)',
        url: 'https://www.satac.edu.au/undergraduate-applications/undergraduate-entry',
      },
      {
        label: 'SATAC — ATAR Explained (90.00 University Aggregate, Scaled Scores, 3-Attempt Rule & 0.00–99.95 Rank)',
        url: 'https://www.satac.edu.au/atar',
      },
      {
        label: 'SATAC — Participating Institutions (South Australia & Northern Territory Universities and TAFE SA)',
        url: 'https://www.satac.edu.au/institutions',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'german-abitur',
    slug: 'german-abitur',
    shortName: 'Abitur',
    fullName: 'Allgemeine Hochschulreife (German Abitur — KMK & Hochschulstart)',
    region: 'europe',
    domain: 'undergraduate-admission',
    conductingBody:
      'Standing Conference of the Ministers of Education and Cultural Affairs (KMK) & the 16 German Federal States (Länder)',
    frequency:
      'Annual state-administered upper-secondary final examinations at the conclusion of the Gymnasiale Oberstufe (one-year introductory phase plus two-year qualification phase)',
    mode: 'offline',
    duration:
      'Four or five examination subjects (including at least two advanced-level subjects, central written tasks in nearly all states, and an optional two-semester project colloquium) at the close of the two-year qualification phase',
    totalMarks:
      'Overall qualification combining qualification-phase coursework credits and Abitur examination marks; Allgemeine Hochschulreife awarded upon at least satisfactory performance (average grade 4)',
    eligibility:
      'Students holding an intermediate school-leaving certificate qualifying for the Gymnasiale Oberstufe (or eligible vocational upper-secondary pathways) who satisfy their federal state’s qualification-phase performance requirements.',
    websiteUrl:
      'https://www.kmk.org/en/bildungsministerkonferenz/vertiefende-bildungsinhalte/educational-paths-and-qualifications/upper-secondary-level-gymnasiale-oberstufe-and-abitur.html',
    descriptionEn:
      'The German Abitur awards the Allgemeine Hochschulreife, Germany’s general higher education entrance qualification (HZB). Coordinated across Germany’s 16 federal states (Länder) through the Standing Conference of the Ministers of Education and Cultural Affairs (KMK), it concludes the upper secondary level (Gymnasiale Oberstufe) — structured into a one-year introductory phase and a two-year qualification phase across three subject areas — as the national Hochschulzugangsberechtigung. Candidates are examined in four or five subjects, of which at least two must be taken at an advanced level and at least two must come from German, a foreign language, and Mathematics, with all three areas of study represented (federal states may also allow a two-semester project paper plus colloquium as a fifth examination component). In nearly all federal states, written Abitur tasks are set centrally under KMK Uniform Examination Requirements (EPA) spanning over 40 subjects and the IQB Common Abitur Task Pool (adopted in March 2012 and first deployed for the 2017 Abitur across German, Mathematics, and continued English/French). Both qualification-phase marks and final examination scores enter the overall qualification and Abitur average grade, with at least satisfactory performance (average grade 4) required for award. For admission to Germany’s four nationwide capacity-restricted programmes (Human Medicine, Dentistry, Veterinary Medicine, and Pharmacy) via Hochschulstart, equal-status applicants — German HZB holders, EU/EEA citizens, and foreign or stateless applicants who earned a German HZB or European Baccalaureate (Bildungsinländer) — compete under identical selection rules, with Abiturbestenquote seats allocated across 16 federal-state quotas (Landesquoten). Applicants holding foreign school credentials outside those equal-status groups typically route through uni-assist, APS (where applicable), or direct university portals — confirm federal-state rules, subject prerequisites, and deadlines on kmk.org, hochschulstart.de, and your target German university’s admissions page.',
    collegesAccepting: [
      'tu-munich',
      'lmu-munich',
      'heidelberg',
      'rwth-aachen-university',
      'technical-university-of-berlin',
      'free-university-of-berlin',
      'karlsruhe-institute-of-technology',
      'university-of-freiburg',
      'university-of-bonn',
      'hm-munich',
    ],
    sources: [
      {
        label: 'KMK (English) — Upper Secondary Level (Gymnasiale Oberstufe) and Abitur (Structure, 4–5 Subjects, EPA & IQB Common Pool)',
        url: 'https://www.kmk.org/en/bildungsministerkonferenz/vertiefende-bildungsinhalte/educational-paths-and-qualifications/upper-secondary-level-gymnasiale-oberstufe-and-abitur.html',
      },
      {
        label: 'KMK (Deutsch) — Gymnasiale Oberstufe und Abitur (Allgemeine Hochschulreife & Durchschnittsnote 4)',
        url: 'https://www.kmk.org/bildungsministerkonferenz/vertiefende-bildungsinhalte/bildungswege-und-schulabschluesse/gymnasiale-oberstufe-und-abitur.html',
      },
      {
        label: 'Hochschulstart — Internationale Bewerbende (German HZB, Bildungsinländer, 16 Landesquoten & uni-assist Routes)',
        url: 'https://www.hochschulstart.de/informieren-planen/internationale-bewerbende',
      },
      {
        label: 'HM Hochschule München — Proof of Language Proficiency & German HZB (Abitur / Fachhochschulreife) Recognition',
        url: 'https://hm.edu/studium_1/studienberatung_1/foreign/sprache.en.html',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'ossd',
    slug: 'ossd',
    shortName: 'OSSD',
    fullName: 'Ontario Secondary School Diploma (Ontario Ministry of Education)',
    region: 'canada',
    domain: 'undergraduate-admission',
    conductingBody: 'Ontario Ministry of Education (Government of Ontario, Canada)',
    frequency:
      'Four-year secondary credit credential (Grades 9–12) completed across Ontario school semesters, with university admissions typically based on Grade 11 and Grade 12 4U/M course grades submitted before June graduation',
    mode: 'both',
    duration:
      '30 secondary school credits (18 compulsory + 12 optional for Grade 9 entry in 2023 or earlier; 17 compulsory + 13 optional for Grade 9 entry in 2024 or later), plus 40 community involvement hours, literacy, financial literacy (from 2025–2026 Grade 9 cohorts), and 2 online learning credits',
    totalMarks:
      'Course marks recorded on Ontario student transcripts; Ontario universities commonly evaluate an applicant’s OSSD alongside six Grade 12 4U/M-level subjects including Grade 12 English (ENG4U / EAE4U)',
    eligibility:
      'Secondary school students and adult learners enrolled in Ontario secondary schools and approved Ontario credit pathways.',
    websiteUrl: 'https://www.ontario.ca/page/earning-your-high-school-diploma',
    descriptionEn:
      'Awarded by the Ontario Ministry of Education, the Ontario Secondary School Diploma (OSSD) is Ontario’s statutory secondary graduation credential and the primary academic entry qualification for Ontario’s 23 publicly assisted universities, 24 colleges, and 9 Indigenous Institutes. Every candidate must complete 30 secondary credits alongside at least 40 hours of approved community involvement activities, the provincial secondary school literacy requirement (ordinarily passing the Ontario Secondary School Literacy Test, OSSLT), and — for Grade 9 cohorts starting in 2020–2021 or later, subject to an opt-out procedure — at least 2 online learning credits. Under the Ministry’s credit framework, students who began Grade 9 in 2023 or earlier complete 18 compulsory credits and 12 optional credits, whereas students beginning Grade 9 in 2024 or later complete 17 compulsory credits (adding 1 compulsory Grade 9 or 10 technological education credit and 1 STEM-related course group credit) and 13 optional credits; students starting Grade 9 in 2025–2026 or later must also meet Ontario’s financial literacy graduation requirement (earning at least 70% on Grade 10 Career Studies modules, worth 5% of the course mark, with two attempts, effective from 2026–2027). For direct undergraduate university entry, institutions specify Grade 12 4U/M-level prerequisites on top of the OSSD — for example, the University of Toronto requires an OSSD with six 4U/M subjects including Grade 12 English (ENG4U or EAE4U), with co-op components excluded and all graduation requirements completed by the end of June, while the University of Waterloo assesses Ontario applicants via the Ontario Universities’ Application Centre (OUAC). Confirm exact 4U/M subject prerequisites, repeated-course policies, and OUAC deadlines directly on ontario.ca and your target university’s admissions website.',
    collegesAccepting: ['u-toronto', 'waterloo'],
    sources: [
      {
        label: 'Government of Ontario — Earning Your High School Diploma (OSSD 30-Credit, OSSLT, Financial Literacy, Online Learning & 40-Hour Rules)',
        url: 'https://www.ontario.ca/page/earning-your-high-school-diploma',
      },
      {
        label: 'Government of Ontario — Learn About Colleges, Universities & Indigenous Institutes in Ontario (23 Universities, 24 Colleges, 9 Indigenous Institutes)',
        url: 'https://www.ontario.ca/page/learn-about-colleges-universities-and-indigenous-institutes-ontario',
      },
      {
        label: 'University of Toronto — Canadian High School Requirements (OSSD with Six 4U/M Subjects Including ENG4U/EAE4U)',
        url: 'https://future.utoronto.ca/requirements-canadian-high-schools',
      },
      {
        label: 'University of Waterloo — Undergraduate Admission Requirements (Ontario Curriculum & OUAC Application Pathway)',
        url: 'https://uwaterloo.ca/future-students/admissions/admission-requirements',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'stpm-malaysia',
    slug: 'stpm-malaysia',
    shortName: 'STPM',
    fullName: 'Sijil Tinggi Persekolahan Malaysia (Malaysian Examinations Council / MPM)',
    region: 'east-southeast-asia',
    domain: 'undergraduate-admission',
    conductingBody:
      'Malaysian Examinations Council (Majlis Peperiksaan Malaysia — MPM)',
    frequency:
      'Three-semester modular pre-university examination cycle (1.5 years), with written examinations administered at the end of each semester plus permitted semester retakes to improve grades',
    mode: 'offline',
    duration:
      'Three semesters (1.5 years) combining end-of-semester written papers and school-based coursework (PBS) across up to five chosen subjects',
    totalMarks:
      'Semester examination results issued each term alongside coursework marks; final subject results aggregate all three semesters and coursework, with the highest four subjects (including Pengajian Am) counted for Malaysian public university (IPTA) entry',
    eligibility:
      'Candidates holding the Sijil Pelajaran Malaysia (SPM, passing Bahasa Melayu — from which foreign candidates are exempt) obtained at least two years before taking STPM, or an MPM-approved equivalent overseas secondary qualification.',
    websiteUrl: 'https://www.mpm.edu.my/en/soalan-lazim/soalan-lazim-stpm/pengenalan-stpm',
    costUsd:
      'RM120.00 (MYR 120) basic registration fee plus RM90.00 per subject; RM50.00 per paper to repeat a semester sitting (verify current MPM fee schedule)',
    descriptionEn:
      'Administered by the Malaysian Examinations Council (Majlis Peperiksaan Malaysia — MPM), Sijil Tinggi Persekolahan Malaysia (STPM) is Malaysia’s national sixth-form pre-university examination used for entry to Malaysian public universities (IPTA) and recognised internationally as a pre-university qualification. Under MPM’s modular three-semester (1.5-year) structure, each subject syllabus is divided into three semester parts assessed through written examinations at the end of each semester together with mandatory school-based coursework (Pentaksiran Berasaskan Sekolah — PBS, applicable to all subjects except Chinese, Tamil, Literature in English, and Further Mathematics; candidates taking subjects outside their school package sit written Paper 5 or individual coursework). STPM operates as an open certificate (sijil terbuka) spanning 23 subjects — including General Studies (Pengajian Am), languages, humanities, economics, business studies, accounting, Mathematics (M), Mathematics (T), Further Mathematics, Information and Communication Technology, Physics, Chemistry, Biology, Sports Science, and Visual Arts. Candidates may register for a maximum of five subjects including Pengajian Am, and for Malaysian public university (IPTA) admission the highest four subjects including Pengajian Am are counted. MPM permits candidates to repeat semester examinations to improve results; published MPM STPM FAQ fees list a RM120.00 basic fee, RM90.00 per subject, and RM50.00 per repeated paper. Government-school candidates register once in Semester 1, while private-school and individual private candidates may register in Semesters 1, 2, or 3 through MPM’s online STPM portal. Always verify current registration windows, subject restrictions, fees, and university entry requirements directly on mpm.edu.my and your target university’s admissions portal.',
    collegesAccepting: [
      'um-malaya',
      'universiti-putra-malaysia',
      'universiti-kebangsaan-malaysia',
      'universiti-sains-malaysia',
    ],
    sources: [
      {
        label: 'Malaysian Examinations Council (MPM) — Pengenalan STPM (3-Semester Modular Structure, Written Exams, PBS Coursework & Retakes)',
        url: 'https://www.mpm.edu.my/en/soalan-lazim/soalan-lazim-stpm/pengenalan-stpm',
      },
      {
        label: 'Malaysian Examinations Council (MPM) — Pendaftaran STPM (SPM & Equivalent Overseas Eligibility and Online Registration)',
        url: 'https://www.mpm.edu.my/en/soalan-lazim/soalan-lazim-stpm/pendaftaran-stpm',
      },
      {
        label: 'Malaysian Examinations Council (MPM) — Pemilihan Matapelajaran (23 Subjects, Max 5 Subjects & Best-4 IPTA Rule)',
        url: 'https://www.mpm.edu.my/en/soalan-lazim/soalan-lazim-stpm/pemilihan-matapelajaran',
      },
      {
        label: 'Malaysian Examinations Council (MPM) — Bayaran Yuran (RM120 Basic Fee, RM90/Subject & RM50 Retake Paper Fee)',
        url: 'https://www.mpm.edu.my/en/soalan-lazim/soalan-lazim-stpm/bayaran-yuran',
      },
      {
        label: 'Malaysian Examinations Council (MPM) — Keputusan Peperiksaan (Semester Release & 3-Semester + Coursework Aggregation)',
        url: 'https://www.mpm.edu.my/en/soalan-lazim/soalan-lazim-stpm/keputusan-peperiksaan',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'hiset',
    slug: 'hiset',
    shortName: 'HiSET',
    fullName: 'High School Equivalency Test (PSI Services LLC, USA)',
    region: 'usa',
    domain: 'undergraduate-admission',
    conductingBody: 'PSI Services LLC (in partnership with participating U.S. states and territories)',
    frequency:
      'Year-round scheduling by individual subtest at approved test centres (computer or paper) or via online proctored HiSET Test at Home where authorised by the candidate’s state',
    mode: 'both',
    duration:
      'Five core subtests totalling 425 minutes in English (Mathematics 90 min, Science 80 min, Social Studies 70 min, Language Arts – Reading 65 min [80 min Spanish], Language Arts – Writing 120 min including one essay)',
    totalMarks:
      'Scaled score out of 20 per subtest (passing minimum 8/20 per subtest, 2/6 on the Writing essay, and 45/100 combined across all five subtests; College and Career Readiness benchmark is 15/20 per subtest and 4/6 on the essay)',
    eligibility:
      'Candidates meeting the minimum age, residency, non-graduation, and preparation rules set by a participating U.S. state or territory (verify state-specific rules and out-of-state eligibility via myHiSET).',
    websiteUrl: 'https://hiset.org/about-hiset/',
    descriptionEn:
      'Administered by PSI Services LLC, the HiSET (High School Equivalency Test) is an official state-authorised high school equivalency battery accepted across participating U.S. states and territories (including California, Colorado, Georgia, Hawaii, Illinois, Indiana, Iowa, Louisiana, Maine, Massachusetts, Michigan, Minnesota, Mississippi, Missouri, Montana, Nevada, New Hampshire, New Jersey, New Mexico, North Carolina, and U.S. territories) to demonstrate academic skills equivalent to a U.S. high school graduate for college admission, vocational training, and employment. The battery comprises five core subtests available in English or Spanish: Mathematics (90 minutes, multiple-choice with calculator permitted), Science (80 minutes, multiple-choice), Social Studies (70 minutes, multiple-choice), Language Arts – Reading (65 minutes in English or 80 minutes in Spanish, multiple-choice), and Language Arts – Writing (120 minutes, multiple-choice plus one essay prompt). Depending on state rules, candidates test in person on paper or computer at approved test centres or remotely via HiSET Test at Home using PSI’s Secure Browser on a desktop or laptop alongside a Wi-Fi-connected smartphone second camera; ADAAA testing accommodations are also available. To pass the HiSET battery, candidates must score at least 8 out of 20 on each subtest, at least 2 out of 6 on the Writing essay, and a combined scaled score of at least 45 out of 100 across all five subtests; scoring 15 out of 20 on a subtest (and 4 out of 6 on the essay) indicates College and Career Readiness (matching or exceeding 75% of graduating high school students). Official multiple-choice scores post on average within three business days and Writing scores within five business days, and individual U.S. universities set their own admission thresholds (for example, Nevada State University publishes a first-year HiSET requirement of 15 or higher). Confirm participating-state eligibility, fees, retake rules, and institutional admission thresholds directly on hiset.org and your target college’s admissions page.',
    collegesAccepting: ['nevada-state-university'],
    sources: [
      {
        label: 'HiSET (PSI Services LLC) — About the HiSET Exam (5 Subtests, Timings, Formats & English/Spanish Availability)',
        url: 'https://hiset.org/about-hiset/',
      },
      {
        label: 'HiSET (PSI Services LLC) — Get Your Scores & Credentials (8/20 Subtest, 45/100 Composite, 2/6 Essay & 15/20 CCR Benchmark)',
        url: 'https://hiset.org/get-your-scores/',
      },
      {
        label: 'HiSET (PSI Services LLC) — Exam Requirements by State or Jurisdiction (Participating States & Policies)',
        url: 'https://hiset.org/get-started/state-requirements/',
      },
      {
        label: 'HiSET (PSI Services LLC) — Online Proctored Tests (HiSET Test at Home, PSI Secure Browser & 2nd Camera Rules)',
        url: 'https://hiset.org/get-started/online-proctored-tests/',
      },
      {
        label: 'HiSET (PSI Services LLC) — Test Accommodations (ADAAA Policy & Approved Items)',
        url: 'https://hiset.org/get-started/test-accommodations/',
      },
      {
        label: 'Nevada State University — First-Year Student Admission Requirements (Published HiSET 15+ & GED 165–200 Thresholds)',
        url: 'https://nevadastate.edu/admissions/first-time-student/',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
