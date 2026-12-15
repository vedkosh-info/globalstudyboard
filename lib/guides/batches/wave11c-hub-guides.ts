import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 11C — Dedicated University Admission Guides for 11 Newly Added Regional
// City-Hub Institutions Across 7 Peer Destinations:
//   - UK & Ireland (1 — Oxford, England): Ruskin College
//   - Europe (1 — Cluj-Napoca, Romania): Technical University of Cluj-Napoca
//   - Middle East (2 — Ras Al Khaimah, UAE): RAK Medical and Health Sciences
//     University, University of Stirling, Ras Al Khaimah
//   - Australia & New Zealand (2 — Wellington, New Zealand): Toi Whakaari:
//     New Zealand Drama School, New Zealand School of Dance
//   - Canada (2 — Kingston, Ontario): Royal Military College of Canada,
//     St. Lawrence College
//   - East & Southeast Asia (2 — Osaka, Japan): Osaka University of Economics,
//     Osaka Seikei University
//   - India (1 — Gangtok, Sikkim): The ICFAI University, Sikkim
//
// All facts and URLs verified live HTTP 200 against official Tier-1 subpages on 2026-12-07.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE11C_HUB_GUIDES: Guide[] = [
  // ─────────────────── UK & IRELAND (1 — Oxford, England) ───────────────────
  {
    slug: 'ruskin-college-oxford-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Ruskin College Oxford Admission Guide',
    descriptionEn:
      'Applying to Ruskin College in Old Headington, Oxford: University of West London Group honours degrees, Foundation Years, 33-week Access to HE Level 3 Diplomas, and UCAS W05 Campus K codes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Oxford campus', value: 'Ruskin Hall, Dunstan Road, Old Headington, Oxford OX3 9BZ (founded 1899; University of West London Group)' },
      { label: 'Honours & Foundation degrees', value: 'LLB (Hons) Law (M101 / M100), BA (Hons) Business Studies (N100 / N101), BSc (Hons) Social Sciences (L520 / L521) & BSc (Hons) Computer Science' },
      { label: 'Adult Level 3 Diplomas', value: '33-week Access to Higher Education Level 3 Diplomas (15 teaching hours/week) across Nursing, Health & Social Care, Social Science, Humanities & Business' },
      { label: 'Application routes', value: 'Direct online form at ruskin.ac.uk or UCAS using UWL institution code W05 and Ruskin College campus code K' },
    ],
    sections: [
      {
        headingEn: 'Ruskin Hall in Old Headington & University of West London Group degrees',
        bodyEn:
          'Founded in Oxford in 1899 to widen adult participation in higher learning and now operating as part of the **University of West London (UWL) Group**, Ruskin College is based at Ruskin Hall on Dunstan Road in Old Headington, Oxford (OX3 9BZ), three miles from Oxford city centre with Callaghan Library, residential accommodation, and Thornhill Park and Ride bus links.\n\nUndergraduate teaching focuses on full-time honours degrees and integrated four-year Foundation Year routes for learners returning to study or building academic prerequisites: the Qualifying Law Degree **LLB (Hons) Law** (with or without Foundation Year), **BA (Hons) Business Studies** (with or without Foundation Year), **BSc (Hons) Social Sciences** (with or without Foundation Year), **BSc (Hons) Computer Science** (covering algorithms, enterprise software, artificial intelligence, and cyber security), and the **BSc (Hons) Express Delivery Manager Degree Apprenticeship**.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/about-us',
          'https://www.ruskin.ac.uk/about-us/history',
          'https://www.ruskin.ac.uk/about-us/contact-us',
          'https://www.ruskin.ac.uk/study/degree-courses',
        ],
      },
      {
        headingEn: 'UCAS W05 Campus K codes, direct applications & Access to HE Level 3 routes',
        bodyEn:
          'Degree candidates can apply either directly through the course pages on ruskin.ac.uk or via UCAS by entering the University of West London institution code **W05**, Ruskin College campus code **K**, and the published UCAS course code — **N100** / **N101** for BA (Hons) Business Studies, **M101** / **M100** for LLB (Hons) Law, and **L520** / **L521** for BSc (Hons) Social Sciences (with UWL Clearing telephone support running from July to October). Applicants submit educational and employment history, personal statement details where requested, and one referee (contacted upon an offer), and may be invited to complete a writing assessment, interview, health check, or enhanced Disclosure and Barring Service (DBS) check where required by the course.\n\nAdults without A-Levels who live within the Oxfordshire area and are normally resident in the UK can also take Ruskin’s **Access to Higher Education Level 3 Diplomas** — nationally recognised A-Level-equivalent qualifications taught over 33 weeks at 15 hours per week across Health and Social Care, Nursing, Social Science, Humanities and Social Sciences, Health and Human Sciences, and Business Studies, alongside ESOL and free Functional Skills courses in Maths, English, and Digital Skills.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/how-to-apply',
          'https://www.ruskin.ac.uk/study/access-courses',
          'https://www.ruskin.ac.uk/study/degree-courses',
        ],
      },
      {
        headingEn: 'UK student finance, Tuition Fee Loans & Ruskin progression bursaries',
        audience: 'domestic',
        bodyEn:
          'Eligible UK undergraduate degree learners can apply through UK Government Student Finance for a **Tuition Fee Loan** covering annual higher-education tuition fees without upfront payment during study, alongside maintenance support where statutory residency and household criteria are met.\n\nLearners who complete an Access to Higher Education Diploma at Ruskin and continue onto an undergraduate degree at the college can also check eligibility for the **Ruskin College Progression Bursary** and **Ruskin College Alumni Bursary**. This summary is general guidance, not financial advice — verify current fee bands, loan rules, and bursary terms on Ruskin College, UWL, and GOV.UK Student Finance pages before enrolling.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/fees-and-funding',
          'https://www.gov.uk/student-finance',
        ],
      },
      {
        headingEn: 'International applicants: UWL Group eligibility & UK visa verification',
        audience: 'international',
        bodyEn:
          'Because Ruskin College’s Access to Higher Education Level 3 Diplomas are restricted on the official site to learners normally resident in the UK within the Oxfordshire area and its honours degrees operate within the University of West London Group, prospective non-UK applicants must confirm directly with the Ruskin College and UWL admissions team which Oxford-taught undergraduate courses accept international fee-paying applications and carry Confirmation of Acceptance for Studies (CAS) sponsorship.\n\nWhere an undergraduate offer is available to an applicant requiring immigration permission, UK Student route visa sponsorship, English language assessment, and financial maintenance evidence follow UK Visas and Immigration (UKVI) rules. Rules, course availability, and fees change every cycle — this is factual guidance only, not immigration or legal advice, so verify all details on ruskin.ac.uk and GOV.UK before applying.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/access-courses',
          'https://www.ruskin.ac.uk/study/fees-and-funding',
          'https://www.gov.uk/student-visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Ruskin College a constituent college of the University of Oxford?',
        answerEn:
          'No. Although located in Old Headington, Oxford since its 1899 founding in the city, Ruskin College is an independent adult residential and day college that forms part of the University of West London (UWL) Group rather than a constituent college of the University of Oxford.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/about-us',
          'https://www.ruskin.ac.uk/study/how-to-apply',
        ],
      },
      {
        questionEn: 'What UCAS institution and campus codes apply to Ruskin College degrees?',
        answerEn:
          'UCAS applicants enter the University of West London institution code W05 together with Ruskin College campus code K alongside the course code (such as M101 for LLB Law, N100 for BA Business Studies, or L520 for BSc Social Sciences), or apply directly on ruskin.ac.uk.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/how-to-apply',
        ],
      },
      {
        questionEn: 'How long are Ruskin College’s Access to Higher Education Level 3 Diplomas?',
        answerEn:
          'Ruskin’s Access to HE Level 3 Diplomas run for 33 weeks with 15 hours of teaching per week and are open to adults normally resident in the UK living in the Oxfordshire area who want an A-Level-equivalent route into nursing, healthcare, social sciences, humanities, or business degrees.',
        sourceUrls: [
          'https://www.ruskin.ac.uk/study/access-courses',
        ],
      },
    ],
    relatedCollegeSlugs: ['ruskin-college', 'university-of-oxford', 'oxford-brookes-university'],
    relatedExamSlugs: ['a-levels', 'btec-nationals'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-oxford',
      'oxford-brookes-university-admission-guide',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      {
        url: 'https://www.ruskin.ac.uk/about-us',
        label: 'About Ruskin College (Founded 1899; University of West London Group)',
      },
      {
        url: 'https://www.ruskin.ac.uk/about-us/history',
        label: 'Our History — Ruskin College Oxford',
      },
      {
        url: 'https://www.ruskin.ac.uk/about-us/contact-us',
        label: 'Contact & Ruskin Hall Campus Address (Oxford OX3 9BZ) — Ruskin College',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/degree-courses',
        label: 'Undergraduate Degree & Foundation Year Courses — Ruskin College',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/access-courses',
        label: 'Access to Higher Education Level 3 Diplomas — Ruskin College',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/how-to-apply',
        label: 'How to Apply & UCAS Codes (W05 / Campus K) — Ruskin College',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/fees-and-funding',
        label: 'Fees, Tuition Fee Loans & Bursaries — Ruskin College',
      },
      {
        url: 'https://www.gov.uk/student-finance',
        label: 'Student Finance for Undergraduates — GOV.UK',
      },
      {
        url: 'https://www.gov.uk/student-visa',
        label: 'Student Visa Rules — GOV.UK',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Ruskin College Oxford admission guide',
      'UCAS W05 Campus Code K Ruskin Hall',
      'Access to HE Level 3 Diploma Oxford',
      'University of West London Group Ruskin degrees',
    ],
    tags: ['more-uk-ireland-universities', 'uk-entry-routes-and-qualifications'],
  },

  // ─────────────────── EUROPE (1 — Cluj-Napoca, Romania) ───────────────────
  {
    slug: 'technical-university-of-cluj-napoca-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Technical University of Cluj-Napoca (UTCN) Admission Guide',
    descriptionEn:
      'Applying to UTCN in Cluj-Napoca and Baia Mare: 12 engineering, architecture, computing, and science faculties, admitereonline.utcluj.ro vs Non-EU EUR 100 dossier route, and Romanian Type D visa steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & alliance', value: 'Str. Memorandumului nr. 28, Cluj-Napoca (Observator & Mărăști campuses) + North University Centre of Baia Mare; EUT+ member' },
      { label: 'Faculty structure', value: '9 Cluj-Napoca engineering/architecture/IT faculties + 3 Baia Mare faculties (Engineering, Letters & Sciences) + 4 Transylvanian extensions' },
      { label: 'Admission portals', value: 'admitereonline.utcluj.ro (Romanian state-budget & fee seats); bri.utcluj.ro / sis.utcluj.app (EU-SEE & Non-EU international files)' },
      { label: 'Published Non-EU fees', value: 'EUR 100 non-refundable file fee; annual BSc/MSc tuition EUR 2,100–3,900 (Technical EUR 2,700, Architecture EUR 3,300; Preparatory Romanian EUR 2,430)' },
    ],
    sections: [
      {
        headingEn: 'Twelve faculties across Cluj-Napoca, Baia Mare & the EUT+ technical alliance',
        bodyEn:
          'Tracing its technical lineage to Cluj’s 1920 Higher Industrial School — reorganised into the Mechanics Institute in 1948, the Polytechnic Institute of Cluj in 1953, and the **Technical University of Cluj-Napoca (UTCN)** in 1992 before uniting with the North University of Baia Mare in 2012 — UTCN operates as a public advanced research and education polytechnic within the **European University of Technology (EUT+)** alliance and holds ARACIS High Degree of Confidence accreditation.\n\nIn Cluj-Napoca (supported by the central Observator and Mărăști residential campuses), UTCN comprises nine faculties: **Architecture and Urbanism**, **Automation and Computer Science**, **Automotive, Mechatronics and Mechanical Engineering**, **Civil Engineering**, **Electronics, Telecommunications and Information Technology**, **Materials and Environmental Engineering**, **Building Services Engineering**, **Electrical Engineering**, and **Industrial Engineering, Robotics and Production Management**. Its **North University Centre of Baia Mare (CUNBM)** adds three further faculties — Engineering, Letters, and Sciences — alongside regional university extensions in Alba Iulia, Bistrița, Satu Mare, and Zalău.',
        sourceUrls: [
          'https://utcluj.ro/despre/istoric',
          'https://utcluj.ro/student-la-utcn/facultati',
          'https://utcluj.ro/admitere/admitere-licenta',
        ],
      },
      {
        headingEn: 'Online portals, faculty exams vs file competitions & the Romanian Preparatory Year',
        bodyEn:
          'Undergraduate, master’s, and doctoral selection differs by citizenship category and programme track. On the national portal (**admitereonline.utcluj.ro**), candidates register an account, rank degree options, pay the registration fee, and complete either written/practical faculty entrance tests (such as mathematics or architectural drawing) or Baccalaureate grade-based dossier competitions depending on the faculty.\n\nThrough the International Relations Office (**bri.utcluj.ro** and **sis.utcluj.app**), EU/EEA/Swiss and non-EU candidates apply across bachelor’s, master’s, and PhD programmes taught in Romanian or international languages, or enrol first in UTCN’s nine-month **Preparatory Year of Romanian Language** in Cluj-Napoca when targeting Romanian-medium engineering tracks without prior B2 Romanian certification.',
        sourceUrls: [
          'https://utcluj.ro/admitere/admitere-licenta',
          'https://bri.utcluj.ro/en/admission_eu.php',
          'https://bri.utcluj.ro/en/admission_neu.php',
        ],
      },
      {
        headingEn: 'Romanian & EU/EEA candidates: state-budget seats, CNRED & dormitories',
        audience: 'domestic',
        bodyEn:
          'Romanian citizens compete on admitereonline.utcluj.ro for tuition-free state-budget places (**locuri la buget**) and tuition-paying seats (**locuri cu taxă**), with annual reclassification between budget and fee-paying places governed by UTCN credit and grade regulations.\n\nCitizens of EU, EEA, and Swiss Confederation states apply under equal tuition conditions after obtaining secondary-diploma recognition from Romania’s National Centre for Recognition and Equivalence of Diplomas (CNRED), and register local residence in Cluj-Napoca or Baia Mare after arrival. Always confirm current faculty exam subjects, seat quotas, and tax regulations directly on utcluj.ro before applying.',
        sourceUrls: [
          'https://utcluj.ro/admitere/admitere-licenta',
          'https://bri.utcluj.ro/en/admission_eu.php',
          'https://igi.mai.gov.ro/en/',
        ],
      },
      {
        headingEn: 'Non-EU international students: EUR 100 dossier fee, tuition tiers & Type D visa',
        audience: 'international',
        bodyEn:
          'Non-EU self-financed candidates without Romanian ethnicity pay a non-refundable **EUR 100** file-processing fee (net of bank transfer charges) before online evaluation. On UTCN’s published international fee schedule, full-time nine-month bachelor’s and master’s tuition is **EUR 2,700/year** for Technical, Sciences, and Mathematics programmes (**EUR 4,200/year** for 12-month PhD), **EUR 3,300/year** for Architecture in Cluj-Napoca (**EUR 4,800/year** PhD), **EUR 2,100/year** for Socio-Humanistic and Economics studies in Baia Mare (**EUR 2,880/year** PhD), **EUR 3,900/year** for Arts in Baia Mare (**EUR 5,280/year** PhD), and **EUR 2,430** for the nine-month Preparatory Year of Romanian Language.\n\nOnce UTCN forwards an approved file to the Romanian Ministry of Education for the **Letter of Acceptance to Studies**, non-EU candidates pay full annual tuition in advance (with annual renewal payment due by 15 October; 0.1% daily late penalty per UTCN’s Fees Regulation), apply for a **Type D long-stay student visa** at a Romanian diplomatic mission, and secure a residence permit from the General Inspectorate for Immigration (IGI) after arrival. This guide provides general factual guidance, not legal, immigration, or financial advice — verify current Tax Regulation updates and visa rules on bri.utcluj.ro and igi.mai.gov.ro before making any bank transfer.',
        sourceUrls: [
          'https://bri.utcluj.ro/en/fees.php',
          'https://bri.utcluj.ro/en/admission_neu.php',
          'https://igi.mai.gov.ro/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are UTCN’s faculties split between Cluj-Napoca and Baia Mare?',
        answerEn:
          'Nine faculties — covering Architecture and Urbanism, Automation and Computer Science, Electronics and Telecommunications, Civil, Electrical, Building Services, Mechanical/Automotive, Industrial/Robotics, and Materials/Environmental Engineering — sit in Cluj-Napoca, while three faculties (Engineering, Letters, and Sciences) operate at the North University Centre of Baia Mare.',
        sourceUrls: [
          'https://utcluj.ro/student-la-utcn/facultati',
          'https://bri.utcluj.ro/en/fees.php',
        ],
      },
      {
        questionEn: 'What is the non-EU file processing fee and annual engineering tuition at UTCN?',
        answerEn:
          'UTCN’s International Relations Office schedule lists a non-refundable EUR 100 file processing fee (applicant covers bank commissions) and EUR 2,700 per academic year for full-time non-EU bachelor’s and master’s technical programmes (EUR 3,300/year for Architecture), subject to annual Tax Regulation updates.',
        sourceUrls: [
          'https://bri.utcluj.ro/en/fees.php',
        ],
      },
      {
        questionEn: 'Where do Romanian versus non-EU applicants submit UTCN applications?',
        answerEn:
          'Romanian baccalaureate and graduate applicants apply exclusively via admitereonline.utcluj.ro, whereas non-EU international candidates submit their admission dossier through the International Relations Office platform linked on bri.utcluj.ro / sis.utcluj.app.',
        sourceUrls: [
          'https://utcluj.ro/admitere/admitere-licenta',
          'https://bri.utcluj.ro/en/index.php',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'technical-university-of-cluj-napoca',
      'babes-bolyai-university',
      'iuliu-hatieganu-university-of-medicine-and-pharmacy',
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'delf-dalf'],
    relatedGuideSlugs: [
      'babes-bolyai-university-admission-guide',
      'iuliu-hatieganu-university-of-medicine-and-pharmacy-admission-guide',
      'politehnica-bucharest-admission-guide',
    ],
    sources: [
      {
        url: 'https://bri.utcluj.ro/en/index.php',
        label: 'International Relations Office — Technical University of Cluj-Napoca',
      },
      {
        url: 'https://utcluj.ro/despre/istoric',
        label: 'History of UTCN (1920–Present) — Technical University of Cluj-Napoca',
      },
      {
        url: 'https://utcluj.ro/student-la-utcn/facultati',
        label: 'Faculties in Cluj-Napoca & Baia Mare — Technical University of Cluj-Napoca',
      },
      {
        url: 'https://utcluj.ro/admitere/admitere-licenta',
        label: 'Undergraduate Online Admission (admitereonline.utcluj.ro) — UTCN',
      },
      {
        url: 'https://bri.utcluj.ro/en/admission_eu.php',
        label: 'EU-SEE Citizens Admission — Technical University of Cluj-Napoca',
      },
      {
        url: 'https://bri.utcluj.ro/en/admission_neu.php',
        label: 'Non-EU Citizens Admission — Technical University of Cluj-Napoca',
      },
      {
        url: 'https://bri.utcluj.ro/en/fees.php',
        label: 'International Processing & Annual Tuition Fees — Technical University of Cluj-Napoca',
      },
      {
        url: 'https://igi.mai.gov.ro/en/',
        label: 'General Inspectorate for Immigration (Student Residence Permits) — Romania',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Technical University of Cluj-Napoca UTCN admission',
      'admitereonline utcluj ro engineering',
      'UTCN Non-EU tuition fees Romania',
      'Cluj-Napoca Baia Mare polytechnic admission',
    ],
    tags: ['more-european-universities', 'europe-languages-and-english-taught'],
  },

  // ─────────────────── MIDDLE EAST (2 — Ras Al Khaimah, UAE) ───────────────────
  {
    slug: 'rak-medical-and-health-sciences-university-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'RAK Medical and Health Sciences University (RAKMHSU) Admission Guide',
    descriptionEn:
      'Applying to RAKMHSU in Ras Al Khaimah: 6-year MD, 4-year Graduate-Entry MD, BDS, B.Pharm, Pharm.D, BSN/BSM, and MSN/MPH degrees, MOHESR equivalency, interviews, and sponsored UAE visas.',
    readMinutes: 7,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Al Qusaidat, Ras Al Khaimah, UAE (founded 2006); MOHESR accredited & WDOMS listed across 1,900+ clinical training beds' },
      { label: 'Colleges & centres', value: 'RAKCOMS (Medicine), RAKCODS (Dental), RAKCOP (Pharmacy), RAKCON (Nursing & Midwifery) & CHWD (Public Health / Epidemiology)' },
      { label: 'MD entry benchmarks', value: '6-yr MD: Grade 12 sciences + virtual interview (priority IELTS >5.0 / TOEFL iBT >61 / EmSAT 1100); 4-yr Graduate MD: BSc + IELTS 6.0+ / TOEFL 79+ / EmSAT 1400+' },
      { label: '2026–27 indicative fees', value: 'Per-semester tuition: MD AED 67,000, B.Pharm/Pharm.D AED 21,500, BSN AED 19,500, BSM AED 18,500, MPH/MEP AED 13,350 (+ annual/one-time fees)' },
    ],
    sections: [
      {
        headingEn: 'Four clinical colleges & public-health training on one Ras Al Khaimah campus',
        bodyEn:
          'Founded in 2006 in Al Qusaidat, Ras Al Khaimah and accredited by the UAE Ministry of Higher Education and Scientific Research (**MOHESR**), **RAK Medical and Health Sciences University (RAKMHSU)** trains clinicians across four constituent colleges and one specialist centre: **RAK College of Medical Sciences (RAKCOMS)**, **RAK College of Dental Sciences (RAKCODS)**, **RAK College of Pharmacy (RAKCOP)**, **RAK College of Nursing (RAKCON)**, and the **Centre for Health Workforce Development (CHWD)**.\n\nUndergraduate primary medical education now runs as the six-year, 223-credit **Doctor of Medicine (MD)** (replacing the legacy MBBS title while preserving equivalent clinical internship and licensing eligibility) alongside a four-year **Graduate-Entry MD** for life-science and STEM bachelor’s graduates. Sister colleges deliver the **Bachelor of Dental Surgery (BDS)** and **MDS** specialisations, **B.Pharm**, **Pharm.D** (including Post-Bachelor), **MS** and **PhD** in Pharmacy, **BSN**, **BSM (Midwifery)**, three Postgraduate Nursing Diplomas, five **MSN** tracks and a **PhD in Nursing**, plus **MPH** and **Master of Epidemiology in Practice (MEP)**.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/about',
          'https://www.rakmhsu.ac.ae/admissions',
          'https://www.rakmhsu.ac.ae/program-md',
        ],
      },
      {
        headingEn: 'Grade 12 curricula, MOE equivalency, English tests & mandatory virtual interviews',
        bodyEn:
          'Applicants initiate a save-and-resume file on **rakmhsu.ac.ae/admissions**. For the six-year MD, candidates present Grade 12 Physics, Chemistry, Biology, and Mathematics credentials tailored to their secondary board — including UAE curriculum tracks, American or SABIS diplomas (which require **SAT** Math and English scores for a UAE Ministry of Education **Equivalency Certificate**), the **International Baccalaureate** (six courses), or British IGCSE/GCSE plus AS/A-Level sciences with at least grade B. Priority in 6-year MD shortlisting goes to applicants holding **Academic IELTS above 5.0**, **TOEFL iBT above 61** (or paper-based above 500), or **EmSAT English 1100**, while 4-year Graduate-Entry MD applicants must present an accredited science/engineering bachelor’s degree plus **Academic IELTS 6.0+**, **TOEFL iBT 79+** (valid two years), or **EmSAT English 1400+** (valid 18 months).\n\nShortlisted applicants across MD and allied clinical degrees must pass a mandatory **Personal Interview** (conducted virtually via Google Meet or Zoom by the College Dean and senior faculty panel) before receiving a Provisional Offer Letter.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/program-md',
          'https://www.rakmhsu.ac.ae/admissions',
        ],
      },
      {
        headingEn: 'UAE nationals & residents: semester fee structure, Merit & Sibling concessions',
        audience: 'domestic',
        bodyEn:
          'On RAKMHSU’s 2026–27 indicative fee table, tuition is quoted **per semester** alongside annual clinical/lab/exam fees and one-time non-refundable Application (**AED 500**) and Admission (**AED 2,500**) fees (waived on MPH, MEP, and MDS): **AED 67,000/semester** for both 6-year MD and 4-year Graduate-Entry MD (plus AED 3,000 or AED 3,750/year other fees), **AED 21,500/semester** for B.Pharm and Pharm.D (with a published 50% Semester 1 tuition discount on B.Pharm), **AED 19,500/semester** for BSN, **AED 18,500/semester** for BSM, **AED 26,000/semester** for MSN and MS Pharmacy tracks, and **AED 13,350/semester** for MPH and MEP (BDS and MDS schedules are published directly on RAKCODS).\n\nUAE citizens and residents can also check Year 1 **MD Merit Scholarships** (20% tuition concession for 97%+ in Grade 12 / UAE NGSSE, with continuing GPA concessions), **Sibling Scholarships** (5%–25%), NAFIS healthcare support for eligible Emiratis, and Al Qasimi Foundation awards. Figures are indicative — confirm the binding schedule with RAKMHSU Admissions before paying.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/fees',
          'https://www.rakmhsu.ac.ae/program-md',
        ],
      },
      {
        headingEn: 'International applicants: non-Apostille attestation & RAKMHSU-sponsored UAE visa',
        audience: 'international',
        bodyEn:
          'Because the UAE is outside the Hague Apostille Convention, international applicants authenticate secondary or degree certificates through their home country’s state/education ministry, Ministry of Foreign Affairs, and the UAE Embassy abroad, followed by UAE MOFA attestation and **UAE Ministry of Education equivalency** where required.\n\nOnce an admitted student signs the offer letter and pays the initial tuition deposit, RAKMHSU’s student-visa office sponsors the electronic **UAE student entry permit**; after arrival in Ras Al Khaimah, students complete government medical fitness screening (blood test and chest X-ray), **Emirates ID** biometrics, health insurance registration, and annual residence visa renewal. Home-country medical licensing after graduation (for example NMC FMGL screening rules for Indian citizens or USMLE/PLAB/AMC pathways) depends on each regulator’s own statute. This is general guidance, not immigration, medical-licensing, or financial advice — verify all attestation, fee, and visa requirements directly with RAKMHSU and UAE authorities before acting.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/international-guide',
          'https://www.rakmhsu.ac.ae/fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Did RAKMHSU replace the MBBS title with the six-year Doctor of Medicine (MD)?',
        answerEn:
          'Yes. RAKMHSU’s MD programme page confirms that the six-year, 223-credit Doctor of Medicine (MD) entered after Grade 12 replaced the MBBS for new cohorts and carries the same primary medical qualification status for rotational internship, licensing, and postgraduate training.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/program-md',
        ],
      },
      {
        questionEn: 'Does RAKMHSU sponsor UAE student residence visas for international students?',
        answerEn:
          'Yes. Following offer acceptance and deposit payment, RAKMHSU normally acts as the UAE visa sponsor — submitting the electronic entry permit and guiding arriving students through government medical fitness screening, Emirates ID biometrics, and annual residence renewal.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/international-guide',
        ],
      },
      {
        questionEn: 'Are RAKMHSU’s published tuition figures annual or per semester?',
        answerEn:
          'Tuition figures on rakmhsu.ac.ae/fees (such as AED 67,000 for MD, AED 21,500 for B.Pharm/Pharm.D, and AED 19,500 for BSN) are per semester, while compulsory exam/lab/library charges are listed per annum alongside one-time AED 500 application and AED 2,500 admission fees.',
        sourceUrls: [
          'https://www.rakmhsu.ac.ae/fees',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'rak-medical-and-health-sciences-university',
      'american-university-of-ras-al-khaimah',
      'university-of-stirling-ras-al-khaimah',
      'mohammed-bin-rashid-university-of-medicine-and-health-sciences',
    ],
    relatedExamSlugs: ['emsat', 'ielts', 'toefl', 'sat', 'international-baccalaureate'],
    relatedGuideSlugs: [
      'american-university-of-ras-al-khaimah-admission-guide',
      'university-of-stirling-ras-al-khaimah-admission-guide',
      'mohammed-bin-rashid-university-of-medicine-and-health-sciences-admission-guide',
    ],
    sources: [
      {
        url: 'https://www.rakmhsu.ac.ae/about',
        label: 'About RAKMHSU (Founded 2006; MOHESR Accreditation) — RAK Medical and Health Sciences University',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/admissions',
        label: 'Admissions & Constituent Colleges — RAK Medical and Health Sciences University',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/program-md',
        label: 'Doctor of Medicine (6-Year MD & 4-Year Graduate-Entry MD) Criteria — RAKMHSU',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/international-guide',
        label: 'International Applicant Attestation & UAE Student Visa Guide — RAKMHSU',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/fees',
        label: 'Indicative Tuition Fees & Scholarships 2026–2027 — RAKMHSU',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'RAK Medical and Health Sciences University admission',
      'RAKMHSU 6-year MD Graduate-Entry MD fees',
      'Ras Al Khaimah BDS BPharm BSN nursing admission',
      'RAKMHSU MOHESR student visa UAE',
    ],
    tags: ['uae-higher-education-system-and-recognition', 'gulf-degrees-and-fields'],
  },
  {
    slug: 'university-of-stirling-ras-al-khaimah-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'University of Stirling, Ras Al Khaimah Campus Admission Guide',
    descriptionEn:
      'Studying at the University of Stirling RAK Campus in RAKEZ Academic Zone: Scottish-awarded 3- and 4-year Honours degrees, MSc Finance & MSc Big Data, SAT/IB/A-Level/CBSE cutoffs, and AED fees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus location', value: 'RAKEZ Academic Zone, Al Dhait South, Ras Al Khaimah, UAE (opened 2018; degrees awarded by University of Stirling, Scotland)' },
      { label: 'Degree portfolio', value: 'UG: BA Accounting & Finance, BA Business Studies, BSc Management, BSc Software Eng., BSc Computing Science, BSc Data Science & AI; PG: MSc Finance, MSc Big Data' },
      { label: 'Published AED tuition', value: 'UG tuition AED 40,000/yr + AED 1,500 exam + AED 1,500 lab/software; PG tuition AED 50,000/yr + AED 3,000 annual fees (+ AED 3,500 one-time registration; excl. 5% VAT)' },
      { label: 'English benchmarks', value: 'IELTS Academic/UKVI 6.0 (min 5.5), TOEFL iBT / Home Edition 78, PTE Academic 60 (min 59), or Cambridge C1 Advanced 169 (min 162)' },
    ],
    sections: [
      {
        headingEn: 'Scottish Honours & Master’s degrees in RAKEZ Academic Zone, Ras Al Khaimah',
        bodyEn:
          'Opened in 2018 at the entrance to Ras Al Khaimah City near Sheikh Mohammed Bin Zayed Road in the **RAKEZ Academic Zone (Al Dhait South)**, the **University of Stirling, Ras Al Khaimah Campus** delivers undergraduate and postgraduate degrees conferred directly by the University of Stirling in Scotland, supported by inter-emirate student bus routes.\n\nUndergraduate cohorts choose between four-year and advanced-credit three-year Honours pathways across **BA (Hons) Accounting and Finance**, **BA (Hons) Business Studies**, **BSc (Hons) Management**, **BSc (Hons) Software Engineering**, **BSc (Hons) Computing Science**, and **BSc (Hons) Data Science and Artificial Intelligence**, while postgraduate teaching centres on **MSc Finance** and **MSc Big Data**. Eligible undergraduates meeting required grades also have an optional non-final-year study-abroad year at the home campus in Stirling, Scotland (where UK international tuition rates apply).',
        sourceUrls: [
          'https://www.stir.ae/about-rak-campus',
          'https://www.stir.ae/entry-requirement',
          'https://www.stir.ae/fees-scholarship',
        ],
      },
      {
        headingEn: 'Four-year vs three-year Honours board benchmarks & postgraduate entry',
        bodyEn:
          'Stirling RAK publishes distinct school-leaving thresholds for its four-year Honours route versus its three-year Honours route (which grants 120 advanced-entry credits to qualifying boards):\n\nFor **four-year Honours entry**, published minimums are **British A-Levels CCD** (one sitting), **IB Diploma 26 points**, **CBSE / ICSE** or **FBISE** above **55%** in each Senior High School subject, or **UAE Ministry Tawjihiyya** / **American Curriculum** above **80%** per subject paired with **SAT 1000 overall** (at least 500 per section). For **three-year Honours entry**, thresholds rise to **British A-Levels CCC**, **IB 27 points**, **CBSE / ICSE** or **FBISE** above **60%** per subject, or **American Curriculum** above **80%** per subject with **SAT 1100 overall** (at least 600 per section). Postgraduate MSc entry normally requires a second-class Honours degree or equivalent (or substantial relevant professional experience), alongside personal and referee statements.',
        sourceUrls: [
          'https://www.stir.ae/entry-requirement',
          'https://www.stir.ae/admission-policy',
        ],
      },
      {
        headingEn: 'UAE domestic & resident students: AED tuition, Merit & 10% Financial Aid',
        audience: 'domestic',
        bodyEn:
          'On stir.ae/fees-scholarship, annual tuition (excluding 5% UAE VAT) is **AED 40,000/year** for undergraduate programmes (plus **AED 1,500** annual examination fee and **AED 1,500** lab/software fee) and **AED 50,000/year** for postgraduate MSc programmes (plus **AED 1,500** examination fee and **AED 1,500** software/training & placement fee), alongside a one-time non-refundable **AED 3,500** registration fee.\n\nUndergraduate entrants achieving above **90%** in final high school results qualify for an **AED 10,000** Year 1 Merit Scholarship (**AED 5,000** for **75%–90%** averages), adjusted against second-semester tuition, while students demonstrating financial need with at least a **60%** high-school average can apply with family income documentation for a **10% annual tuition reduction** (maintained with a 6.0 CGPA). Confirm current UAE recognition/equivalency rules for free-zone branch campuses and current fee schedules before enrolling.',
        sourceUrls: [
          'https://www.stir.ae/fees-scholarship',
          'https://www.stir.ae/about-rak-campus',
        ],
      },
      {
        headingEn: 'International students: English proficiency options, payment & UAE visa steps',
        audience: 'international',
        bodyEn:
          'Applicants whose first language is not English satisfy Stirling RAK’s language requirement with **IELTS Academic or UKVI 6.0** (minimum 5.5 in each sub-skill), **TOEFL iBT or Special Home Edition 78** (minimum Listening 17, Reading 18, Speaking 20, Writing 17), **PTE Academic 60** (minimum 59 per sub-skill), **Cambridge C1 Advanced 169** (minimum 162 per sub-skill), Trinity ISE II/III/IV Pass in all sub-skills, Aptis 4-skills CEFR B2, or LanguageCert International ESOL B2 Communicator High Pass.\n\nInternational students pay annual fees in one or two semester instalments before term start (with Merit and Financial Scholarships considered on a case-by-case basis) and complete UAE student entry permit, medical screening, and Emirates ID formalities through the campus student-visa service. This is general guidance, not immigration or financial advice — verify current VAT-inclusive fees, scholarship quotas, and UAE visa rules directly on stir.ae before acting.',
        sourceUrls: [
          'https://www.stir.ae/entry-requirement',
          'https://www.stir.ae/fees-scholarship',
          'https://www.stir.ae/admission-policy',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who awards degrees completed at the University of Stirling, Ras Al Khaimah Campus?',
        answerEn:
          'All Honours bachelor’s and MSc degrees taught at the RAKEZ Academic Zone campus in Ras Al Khaimah are processed and conferred directly by the University of Stirling in Scotland.',
        sourceUrls: [
          'https://www.stir.ae/about-rak-campus',
          'https://www.stir.ae/admission-policy',
        ],
      },
      {
        questionEn: 'What SAT score is required for American or UAE Tawjihiyya applicants at Stirling RAK?',
        answerEn:
          'Stirling RAK’s entry table specifies more than 80% in each Senior High School subject plus SAT 1000 overall (minimum 500 per section) for four-year Honours entry under UAE Ministry Tawjihiyya or American curricula, and SAT 1100 overall (minimum 600 per section) for three-year American-curriculum Honours entry.',
        sourceUrls: [
          'https://www.stir.ae/entry-requirement',
        ],
      },
      {
        questionEn: 'Can Stirling RAK undergraduates transfer to Scotland for part of their degree?',
        answerEn:
          'Yes, subject to meeting required academic grades: Stirling RAK’s fee schedule notes that undergraduates have an option to study for a non-final year at the University of Stirling home campus in Scotland, where UK international tuition fees apply for that year.',
        sourceUrls: [
          'https://www.stir.ae/fees-scholarship',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'university-of-stirling-ras-al-khaimah',
      'american-university-of-ras-al-khaimah',
      'rak-medical-and-health-sciences-university',
    ],
    relatedExamSlugs: [
      'sat',
      'international-baccalaureate',
      'ielts',
      'toefl',
      'pte-academic',
      'cambridge-c1-advanced',
    ],
    relatedGuideSlugs: [
      'american-university-of-ras-al-khaimah-admission-guide',
      'rak-medical-and-health-sciences-university-admission-guide',
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    ],
    sources: [
      {
        url: 'https://www.stir.ae/about-rak-campus',
        label: 'Ras Al Khaimah Campus (RAKEZ Academic Zone) — University of Stirling RAK',
      },
      {
        url: 'https://www.stir.ae/entry-requirement',
        label: 'Undergraduate & Postgraduate Entry Requirements — University of Stirling RAK',
      },
      {
        url: 'https://www.stir.ae/admission-policy',
        label: 'Admissions Policy — University of Stirling RAK',
      },
      {
        url: 'https://www.stir.ae/fees-scholarship',
        label: 'Tuition Fees & Merit / Financial Scholarships — University of Stirling RAK',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'University of Stirling Ras Al Khaimah admission',
      'Stirling RAK RAKEZ Academic Zone tuition fees',
      'UK Honours degree Ras Al Khaimah UAE',
      'Stirling RAK MSc Finance Big Data entry',
    ],
    tags: ['more-gulf-branch-campuses', 'gulf-scholarships-and-fees-in-depth'],
  },

  // ─────────────────── AUSTRALIA & NEW ZEALAND (2 — Wellington, New Zealand) ───────────────────
  {
    slug: 'toi-whakaari-new-zealand-drama-school-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Toi Whakaari: New Zealand Drama School Admission Guide',
    descriptionEn:
      'Applying to Toi Whakaari at Te Whaea in Wellington: BPA Acting, Design & Production, Costume & Scenic Construction Diplomas, Master of Creative Performance Practice, video monologues, and NZ fees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & status', value: 'Te Whaea: National Dance and Drama Centre, 11 Hutchison Road, Newtown, Wellington 6021; NZQA PTE & TEC-funded (est. 1970)' },
      { label: 'Qualifications', value: 'Bachelor of Performing Arts (Acting, Design, Production); NZ Diplomas in Costume Construction & Scenic Construction/Properties; Master of Creative Performance Practice' },
      { label: '2026 domestic tuition', value: 'BPA NZ$9,184; Costume or Scenic Construction Diploma NZ$9,540; Master of Creative Performance Practice NZ$14,052 (+ SSF & refundable NZ$200 bond)' },
      { label: 'Overseas auditions', value: 'International Student tick-box on course forms + video-linked personal statement responses & Acting video monologues' },
    ],
    sections: [
      {
        headingEn: 'Te Whaea conservatoire training in Newtown, Wellington since 1970',
        bodyEn:
          'Founded in 1970 by the Queen Elizabeth II Arts Council (now Creative New Zealand) under Nola Millar, gifted the name **Te Kura Toi Whakaari O Aotearoa: New Zealand Drama School** in 1988, and co-located since 1997 with the New Zealand School of Dance at **Te Whaea: National Dance and Drama Centre** (11 Hutchison Road, Newtown, Wellington 6021), Toi Whakaari is New Zealand’s NZQA-registered, Tertiary Education Commission (TEC)-funded specialist conservatoire for stage and screen arts.\n\nIts full-time undergraduate and diploma suite spans the three-year **Bachelor of Performing Arts (Acting)**, **Bachelor of Performing Arts (Design)**, and **Bachelor of Performing Arts (Production)** alongside the two-year **NZ Diploma in Costume Construction** and **NZ Diploma in Scenic Construction & Properties**, while practicing artists and graduates advance through the full- or part-time **Master of Creative Performance Practice**.',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/history',
          'https://www.toiwhakaari.ac.nz/nzqa-tec',
          'https://www.toiwhakaari.ac.nz/fees-and-scholarships',
        ],
      },
      {
        headingEn: 'Course-specific auditions, design/technical portfolios & video submissions',
        bodyEn:
          'Rather than ranking applicants solely by secondary-school exam totals, Toi Whakaari selects cohorts through studio auditions, practical workshops, creative portfolios, and panel interviews tailored to each discipline — evaluating vocal/physical readiness and monologue interpretation for BPA Acting, visual/spatial concepts for BPA Design, production-management aptitude for BPA Production, and craft/workshop skills for Costume and Scenic Construction.\n\nApplicants residing outside New Zealand complete the standard course application form (ticking **International Student** where applicable) and submit their Personal Statement responses via video link; overseas **BPA Acting** candidates also submit required audition monologues by video link (with the own-choice monologue permitted in the applicant’s native language).',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-acting',
          'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-design',
          'https://www.toiwhakaari.ac.nz/course/postgraduate-studies',
          'https://www.toiwhakaari.ac.nz/international-students',
        ],
      },
      {
        headingEn: 'New Zealand & Australian domestic students: 2026 tuition, SSF & Equipment Bond',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens, New Zealand permanent residents, and **Australian citizens and permanent residents** are classified as domestic students at Toi Whakaari. Published 2026 domestic annual tuition fees (inclusive of compulsory course costs, payable before Day 1 of Term 1 or via eligible StudyLink Student Loan / Fees Free arrangements) are **NZ$9,184** for the Bachelor of Performing Arts (Acting, Design, or Production), **NZ$9,540** for the NZ Diploma in Costume Construction or NZ Diploma in Scenic Construction & Properties, and **NZ$14,052** for the Master of Creative Performance Practice.\n\nStudents also pay the annual Student Services Fee (NZ$470–NZ$655 per EFTS in 2025, covering Massey Health access, pastoral counselling, and Te Whaea common facilities) plus a refundable **NZ$200 Equipment Bond**. Confirm current annual fee determinations directly on toiwhakaari.ac.nz before enrolling.',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/fees-and-scholarships',
          'https://www.toiwhakaari.ac.nz/international-students',
        ],
      },
      {
        headingEn: 'International students: course-page fees, Pastoral Care Code & NZ visa rules',
        audience: 'international',
        bodyEn:
          'Toi Whakaari is a signatory to New Zealand’s **Education (Pastoral Care of Tertiary and International Learners) Code of Practice 2021** and welcomes international students across its Wellington programmes. Because international tuition rates and closing dates differ from domestic TEC-subsidised fees and are published per programme on Toi Whakaari’s individual course pages and International Student Guide, overseas applicants should confirm exact international fees directly with the Toi Whakaari admissions team before submitting.\n\nAdmitted non-NZ/non-Australian students require an Immigration New Zealand Fee Paying Student Visa, approved medical and travel insurance, and living-cost evidence before travelling to Wellington. This guide offers factual information only, not immigration or financial advice — verify current visa and fee requirements with Toi Whakaari and Immigration New Zealand before acting.',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/nzqa-tec',
          'https://www.toiwhakaari.ac.nz/international-students',
          'https://www.toiwhakaari.ac.nz/fees-and-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Australian citizens treated as domestic students at Toi Whakaari?',
        answerEn:
          'Yes. Toi Whakaari’s International Students page explicitly notes that Australian citizens and Australian permanent residents are classified as domestic students in New Zealand.',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/international-students',
        ],
      },
      {
        questionEn: 'How do overseas Acting applicants audition for Toi Whakaari?',
        answerEn:
          'Overseas applicants submit their Personal Statement responses and Acting monologues via video links alongside the online course form, and may deliver their own-choice monologue in their native language if preferred.',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/international-students',
        ],
      },
      {
        questionEn: 'Where in Wellington is Toi Whakaari located?',
        answerEn:
          'Since 1997, Toi Whakaari has shared purpose-built studios, theatres, and the Nola Millar Library with the New Zealand School of Dance at Te Whaea: National Dance and Drama Centre, 11 Hutchison Road, Newtown, Wellington 6021.',
        sourceUrls: [
          'https://www.toiwhakaari.ac.nz/history',
          'https://www.toiwhakaari.ac.nz/nzqa-tec',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'toi-whakaari-new-zealand-drama-school',
      'new-zealand-school-of-dance',
      'le-cordon-bleu-new-zealand',
    ],
    relatedExamSlugs: ['ncea-ue', 'ielts'],
    relatedGuideSlugs: [
      'new-zealand-school-of-dance-admission-guide',
      'le-cordon-bleu-new-zealand-admission-guide',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      {
        url: 'https://www.toiwhakaari.ac.nz/history',
        label: 'History of Toi Whakaari (1970–Present) — Toi Whakaari: NZ Drama School',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/nzqa-tec',
        label: 'NZQA Registration, Pastoral Care Code & TEC Information — Toi Whakaari',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-acting',
        label: 'Bachelor of Performing Arts (Acting) — Toi Whakaari',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-design',
        label: 'Bachelor of Performing Arts (Design) — Toi Whakaari',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/course/postgraduate-studies',
        label: 'Postgraduate Studies (Master of Creative Performance Practice) — Toi Whakaari',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/international-students',
        label: 'International Students & Overseas Video Audition Rules — Toi Whakaari',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/fees-and-scholarships',
        label: '2026 Domestic Tuition Fees, SSF & Equipment Bond — Toi Whakaari',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Toi Whakaari New Zealand Drama School admission',
      'Bachelor of Performing Arts Acting Design Wellington',
      'Te Whaea costume scenic construction diploma',
      'Master of Creative Performance Practice NZ',
    ],
    tags: ['new-zealand-admissions-in-depth', 'more-study-cities-anz'],
  },
  {
    slug: 'new-zealand-school-of-dance-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'New Zealand School of Dance (NZSD) Admission Guide',
    descriptionEn:
      'Auditioning for the New Zealand School of Dance in Wellington: NZQF Level 6 & Level 7 Classical Ballet and Contemporary Dance diplomas, four-stage application, medical forms, and digital auditions.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Conservatoire & partners', value: 'Te Whaea, 11 Hutchison Road, Newtown, Wellington (est. 1967); official school of Royal New Zealand Ballet & NZ Dance Company; Prix de Lausanne partner' },
      { label: 'Full-time diplomas', value: '2-year NZ Diploma in Dance (Level 6) + 3rd-year NZSD Diploma in Dance Performance (Level 7, with up to 12-week company secondments)' },
      { label: 'Entry profile', value: 'Typical entry age 16–18 with NZ Year 11 equivalent; priority for RAD / IDTA / BBO / Cecchetti Advanced 1 or Ballet Australasia Intermediate' },
      { label: 'Audition routes & fees', value: 'In-person Wellington (NZD 170) or Melbourne/Sydney/Brisbane (NZD 180), or Digital Audition (NZD 190; non-refundable)' },
    ],
    sections: [
      {
        headingEn: 'Classical ballet & contemporary dance diplomas at Wellington’s Te Whaea',
        bodyEn:
          'Established in 1967 and training roughly eighty full-time dancers at **Te Whaea: National Dance and Drama Centre** in Newtown, Wellington, the **New Zealand School of Dance (NZSD)** serves through Memorandums of Understanding as the official school to both the **Royal New Zealand Ballet (RNZB)** and **The New Zealand Dance Company (NZDC)**, and has been a **Prix de Lausanne** Partner School since 2006.\n\nFull-time conservatoire progression spans two NZQA-recognised qualifications taught in English: the two-year **New Zealand Diploma in Dance (Level 6)** — combining classical ballet and contemporary dance technique with choreography, anatomy and physiology, nutrition, music studies, and dance history — followed by the third-year **New Zealand School of Dance Diploma in Dance Performance (Level 7)**, featuring winter Choreographic Season works, the annual Performance Season, and up to twelve-week professional company secondments.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/school',
          'https://www.nzschoolofdance.ac.nz/study-full-time',
          'https://www.nzschoolofdance.ac.nz/courses/level-6-diploma-in-dance',
        ],
      },
      {
        headingEn: 'Four-stage application, orthopaedic/medical forms & ballet grade benchmarks',
        bodyEn:
          'Full-time applicants generally enter between ages **16 and 18** (with interview-confirmed exceptions) after completing at least New Zealand Year 11 or overseas equivalent, with admission priority noted on NZSD’s study page for dancers holding **RAD Advanced 1**, **IDTA Advanced 1**, **BBO Advanced 1**, **Cecchetti Advanced 1**, or **Ballet Australasia Intermediate**.\n\nNZSD’s **How to Apply** workflow runs in four stages: (1) downloading and completing three separate PDFs — the **Medical Form**, **Orthopaedic Form**, and **Declaration Form** (co-signed by a parent or guardian if under 18); (2) preparing two colour JPEG photographs under 2 MB each (a 56×37 mm head-and-shoulders headshot and a front full-body shot); (3) attending an in-person audition class in **Wellington**, **Melbourne**, **Sydney**, or **Brisbane** — or uploading a **Digital Audition** following the Digital Audition Guide; and (4) paying the non-refundable audition fee (**NZD 170** in New Zealand, **NZD 180** in Australia, or **NZD 190** for Digital Auditions) and returning to the online form to click submit.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/how-to-apply',
          'https://www.nzschoolofdance.ac.nz/study-full-time',
          'https://www.nzschoolofdance.ac.nz/about',
        ],
      },
      {
        headingEn: 'Domestic classification across NZ, Australia, Niue, Cook Islands & Tokelau',
        audience: 'domestic',
        bodyEn:
          'NZSD’s full-time study page confirms that students from **New Zealand, Australia, Niue, the Cook Islands, and Tokelau** are classified as domestic students for tertiary study in New Zealand.\n\nDomestic dancers typically audition in person at Te Whaea in Wellington or at NZSD’s Australian audition venues (VCASS in Melbourne, Sydney Dance Company, or Academy of Queensland Ballet in Brisbane), and can check TEC-subsidised domestic tuition rates, Student Services Levy benefits (including on-site physiotherapy and Jetts gym membership), and StudyLink eligibility directly with the School Registrar.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/study-full-time',
          'https://www.nzschoolofdance.ac.nz/how-to-apply',
          'https://www.nzschoolofdance.ac.nz/school',
        ],
      },
      {
        headingEn: 'International dancers: Digital Auditions, Pastoral Care Code & Student Visas',
        audience: 'international',
        bodyEn:
          'Dancers applying from outside New Zealand and Australia submit a **Digital Audition** (NZD 190 fee) prior to finalising their online application, demonstrating English comprehension sufficient for studio and allied academic classes taught entirely in English.\n\nNZSD operates under New Zealand’s **Education (Pastoral Care of Tertiary and International Learners) Code of Practice 2021**; accepted international students arrange comprehensive medical/travel insurance (such as Uni-Care) and apply to **Immigration New Zealand** for a Student Visa before travelling to Wellington. Annual audition windows close the autumn prior to entry — this is general guidance, not immigration, medical, or financial advice, so verify current intake dates, international tuition schedules, and INZ visa rules on nzschoolofdance.ac.nz before applying.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/study-full-time',
          'https://www.nzschoolofdance.ac.nz/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the audition fees for New Zealand, Australian, and Digital applicants at NZSD?',
        answerEn:
          'NZSD’s How to Apply schedule lists non-refundable audition fees of NZD 170.00 in New Zealand, NZD 180.00 in Australia, and NZD 190.00 for Digital Auditions; applicants must return to the online form after payment to complete submission.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/how-to-apply',
        ],
      },
      {
        questionEn: 'Which countries qualify for domestic student status at the New Zealand School of Dance?',
        answerEn:
          'Students from New Zealand, Australia, Niue, the Cook Islands, and Tokelau are classified as domestic students for study at NZSD.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/study-full-time',
        ],
      },
      {
        questionEn: 'How do the Level 6 and Level 7 diplomas at NZSD fit together?',
        answerEn:
          'Students complete the two-year New Zealand Diploma in Dance (Level 6) in classical ballet and contemporary dance first, and may progress to the third-year NZSD Diploma in Dance Performance (Level 7), which includes choreographic seasons and up to twelve-week professional company placements.',
        sourceUrls: [
          'https://www.nzschoolofdance.ac.nz/study-full-time',
          'https://www.nzschoolofdance.ac.nz/courses/level-6-diploma-in-dance',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'new-zealand-school-of-dance',
      'toi-whakaari-new-zealand-drama-school',
      'le-cordon-bleu-new-zealand',
    ],
    relatedExamSlugs: ['ncea-ue', 'ielts'],
    relatedGuideSlugs: [
      'toi-whakaari-new-zealand-drama-school-admission-guide',
      'le-cordon-bleu-new-zealand-admission-guide',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      {
        url: 'https://www.nzschoolofdance.ac.nz/school',
        label: 'About NZSD, RNZB/NZDC Partnerships & Student Facilities — New Zealand School of Dance',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/about',
        label: 'Governance, Faculty & Entry Age FAQs — New Zealand School of Dance',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/study-full-time',
        label: 'Full-Time Level 6 & Level 7 Diplomas and International Entry — New Zealand School of Dance',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/courses/level-6-diploma-in-dance',
        label: 'New Zealand Diploma in Dance (Level 6) — New Zealand School of Dance',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/how-to-apply',
        label: 'Four-Stage Application, Medical/Orthopaedic Forms & Audition Fees — New Zealand School of Dance',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'New Zealand School of Dance NZSD audition guide',
      'NZ Diploma in Dance Level 6 Level 7 Wellington',
      'NZSD digital audition classical ballet contemporary',
      'Te Whaea dance conservatoire New Zealand',
    ],
    tags: ['new-zealand-admissions-in-depth', 'more-study-cities-anz'],
  },

  // ─────────────────── CANADA (2 — Kingston, Ontario) ───────────────────
  {
    slug: 'royal-military-college-of-canada-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Royal Military College of Canada (RMC Kingston) Admission Guide',
    descriptionEn:
      'Applying to Royal Military College of Canada in Kingston, Ontario: CAF Regular Officer Training Plan (ROTP) cadet degrees, RMC Online eligibility, and civilian-eligible Graduate Studies.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & status', value: 'Point Frederick, Kingston, Ontario; Canada’s bilingual (English & French) federal degree-granting military university' },
      { label: 'Academic faculties', value: 'Faculty of Social Sciences and Humanities, Faculty of Engineering, Faculty of Science & Division of Graduate Studies and Research (est. 1959)' },
      { label: 'Undergraduate entry', value: 'Regular Officer Training Plan (ROTP) for CAF officer cadets; UTPNCM/IBDP/CEOTP & RMC Online for eligible CAF, Regular Force spouses & federal staff' },
      { label: 'Civilian access', value: 'Non-military students are excluded from cadet undergraduate degrees (since Sept 2021), but civilians MAY apply to RMC Division of Graduate Studies' },
    ],
    sections: [
      {
        headingEn: 'Bilingual federal university faculties on Point Frederick in Kingston',
        bodyEn:
          'Situated on the Point Frederick peninsula in Kingston, Ontario, the **Royal Military College of Canada (RMC)** is a federal degree-granting university delivering bilingual (English and French) undergraduate and postgraduate education across three undergraduate faculties and a graduate division: the **Faculty of Social Sciences and Humanities** (BA Honours/Major in English, Culture, and Communication; French, Literature, and Culture; History; Political Science; Economics; Business Administration; and Military and Strategic Studies), the **Faculty of Engineering** (Chemical, Civil, Electrical, Computer, Mechanical, and Aerospace Engineering), and the **Faculty of Science** (BSc Honours/Major in Chemistry, Computer Science, Mathematics, Physics, and Space Science).\n\nEstablished by the RMC Senate in 1959, the **Division of Graduate Studies and Research** confers Master’s, Doctoral, graduate diploma, and graduate certificate programmes — including the MBA, Master of Public Administration (MPA), Master and PhD in War Studies, Cyber programmes, and graduate engineering and science degrees.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
          'https://www.rmc-cmr.ca/en/academic-wing/academic-programmes',
          'https://www.rmc-cmr.ca/en/registrars-office/admissions',
        ],
      },
      {
        headingEn: 'ROTP officer-cadet undergraduate entry vs civilian-eligible Graduate Studies',
        bodyEn:
          'Undergraduate and graduate admissions at RMC follow fundamentally different statutory eligibility rules published by the Office of the Registrar. Under RMC’s **September 2021 Senate eligibility rule**, non-military students are not permitted to enrol in undergraduate degrees open to Officer Cadets unless holding Senate legacy rights: high-school and post-secondary candidates enter cadet BA, BSc, and BEng degrees by enrolling in the **Canadian Armed Forces (CAF)** through the **Regular Officer Training Plan (ROTP)** (or Component Transfer for CAF Reservists), which pairs subsidized university study with mandatory athletics, bilingualism, and military occupation training.\n\nBy contrast, Note 1 of RMC’s Admissions policy explicitly confirms that the **Division of Graduate Studies** admits **both Canadian Armed Forces officers and civilian students**. Direct admission to RMC graduate diplomas and certificates requires a recognised university bachelor’s degree with at least a **B- (70%)** average in an appropriate preparatory discipline, while Master’s and PhD applicants meet individual departmental Honours/thesis standards.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/registrars-office/admissions',
          'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        ],
      },
      {
        headingEn: 'Canadian applicants: ROTP recruiting, CAF subsidized plans & RMC Online',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and eligible permanent residents applying to ROTP submit their application through Canadian Armed Forces Recruiting rather than OUAC, completing CAF aptitude, medical, security, and academic prerequisite screening for their chosen officer occupation and RMC faculty.\n\nServing Non-Commissioned Members and officers can also pursue subsidized undergraduate degrees through **UTPNCM**, **IBDP**, or **CEOTP**, while CAF members, spouses of Regular Force members, and term or indeterminate federal government employees may apply to eligible non-cadet undergraduate programmes and certificates through **RMC Online**. Verify current CAF recruiting eligibility and Undergraduate Calendar prerequisites on rmc-cmr.ca and canada.ca before applying.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/registrars-office/admissions',
          'https://www.rmc-cmr.ca/en/academic-wing/academic-programmes',
        ],
      },
      {
        headingEn: 'International & external graduate applicants: language proof & IRCC rules',
        audience: 'international',
        bodyEn:
          'Because undergraduate ROTP cadet entry requires enrolment in the Canadian Armed Forces, foreign nationals without CAF eligibility cannot apply to RMC’s undergraduate cadet degrees (aside from official military academy exchange arrangements). Prospective civilian international applicants considering civilian-eligible Master’s or PhD research tracks in the **Division of Graduate Studies** should first contact the relevant RMC academic department and Registrar to confirm whether their specific programme accepts non-Canadian civilian enrolments and security/facility clearances.\n\nRMC’s Graduate Studies Calendar stipulates that applicants whose prior university education was outside English or French (and whose first language is neither English nor French) must submit official language proficiency test scores for their chosen language of instruction, and non-Canadian civilians require an IRCC Study Permit. This is factual guidance only, not military-recruiting or immigration advice — verify all eligibility rules directly on rmc-cmr.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/registrars-office/admissions',
          'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can civilian students apply to undergraduate versus graduate degrees at RMC?',
        answerEn:
          'Since 7 September 2021, non-military students cannot enrol in undergraduate degrees open to Officer Cadets (which require CAF enrolment such as ROTP), whereas RMC’s Division of Graduate Studies is open to both Canadian Armed Forces officers and civilian graduate applicants.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/registrars-office/admissions',
          'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        ],
      },
      {
        questionEn: 'Who is eligible to study undergraduate courses through RMC Online?',
        answerEn:
          'RMC Online is open to serving Canadian Armed Forces members, spouses of Regular Force CAF members, and term or indeterminate employees of the Department of National Defence or other Canadian federal government departments for non-cadet programmes.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/registrars-office/admissions',
        ],
      },
      {
        questionEn: 'Does RMC require language test results for Graduate Studies?',
        answerEn:
          'Yes, where applicable: applicants whose previous university education was not conducted in English or French and whose first language is neither English nor French are normally required to submit official language proficiency test results for their programme’s language of instruction.',
        sourceUrls: [
          'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'royal-military-college-of-canada',
      'queens-university',
      'st-lawrence-college',
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'tef-canada', 'cael'],
    relatedGuideSlugs: [
      'queens-university-admission-guide',
      'st-lawrence-college-kingston-admission-guide',
      'applying-to-canadian-universities-as-a-domestic-student',
    ],
    sources: [
      {
        url: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
        label: 'Faculties, Departments, and Programmes — Royal Military College of Canada',
      },
      {
        url: 'https://www.rmc-cmr.ca/en/academic-wing/academic-programmes',
        label: 'Undergraduate & Graduate Academic Calendars — Royal Military College of Canada',
      },
      {
        url: 'https://www.rmc-cmr.ca/en/registrars-office/admissions',
        label: 'Admissions Eligibility, ROTP & RMC Online — Royal Military College of Canada',
      },
      {
        url: 'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        label: 'Admission to Graduate Studies — Royal Military College of Canada',
      },
      {
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        label: 'Study Permit Rules — Immigration, Refugees and Citizenship Canada (IRCC)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Royal Military College of Canada RMC Kingston admission',
      'Canadian Armed Forces ROTP undergraduate entry',
      'RMC Division of Graduate Studies civilian admission',
      'RMC Online eligibility Canada',
    ],
    tags: ['more-canadian-universities-in-depth', 'ontario-universities-and-ouac-in-depth'],
  },
  {
    slug: 'st-lawrence-college-kingston-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'St. Lawrence College (Kingston, Brockville & Cornwall) Admission Guide',
    descriptionEn:
      'Applying to St. Lawrence College in Eastern Ontario: OCAS code SLAW, BScN & Ontario Graduate Certificates, IAS CAD 100 Flywire portal, IELTS/TOEFL/PTE/CAEL scores, and country-specific test rules.',
    readMinutes: 7,
    keyFacts: [
      { label: 'Eastern Ontario campuses', value: 'Main campus at 100 Portsmouth Avenue, Kingston ON K7L 5A6, plus Brockville (2288 Parkedale Ave) & Cornwall (2 St. Lawrence Dr)' },
      { label: 'Program areas', value: 'Business, Community & Social Services, Health Sciences (incl. Honours BScN), Public Safety, Science & Technology, Skilled Trades, Veterinary & Graduate Certificates' },
      { label: 'Application portals', value: 'Domestic: ontariocolleges.ca (OCAS code SLAW); International: SLC OCAS International Application Service (IAS) with CAD 100 Flywire fee' },
      { label: 'English test cutoffs', value: 'Diplomas: IELTS 6.0 (min 5.5), TOEFL iBT 78 / 4, PTE 55, CAEL 60; Degrees & Grad Certs: IELTS 6.5 (min 6.0), TOEFL iBT 83 / 4.5, PTE 60 (CELPIP not accepted)' },
    ],
    sections: [
      {
        headingEn: 'Three Eastern Ontario campuses across diplomas, BScN & graduate certificates',
        bodyEn:
          'Headquartered at **100 Portsmouth Avenue in Kingston, Ontario** alongside regional campuses in **Brockville** and **Cornwall**, **St. Lawrence College (SLC)** is an Ontario public College of Applied Arts and Technology delivering career-focused certificates, two-year Ontario diplomas, three-year advanced diplomas, Honours Bachelor’s degrees (including the **Bachelor of Science in Nursing — BScN**), skilled-trades apprenticeships, and one- and two-year **Ontario Graduate Certificates**.\n\nAcademic schools span **Business**, **Community and Social Services**, **Health Sciences**, **Public Safety**, **Science & Technology**, **Skilled Trades**, and **Veterinary** studies, supported by credit-transfer and degree-completion pathways across Ontario and Canada.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/about/history-of-st-lawrence-college',
          'https://www.stlawrencecollege.ca/about/contact-us',
          'https://www.stlawrencecollege.ca/programs',
        ],
      },
      {
        headingEn: 'English proficiency score tiers & SLC’s country-specific test exclusions',
        bodyEn:
          'Applicants educated outside exempt English-speaking countries submit an approved test taken within the **last two years**. SLC’s published table sets two score tiers — one for **Certificates, Diplomas, and Advanced Diplomas**, and a higher tier for **Fast-Track, Graduate Certificate, and Degree** programmes.\n\nCritically, SLC’s official English-proficiency page states that **CELPIP is not accepted**, and that **international applicants from India are not eligible to submit Duolingo English Test (110 / 120), Cambridge English (173 / 180), Michigan English Test, or EIKEN results** as proof of English proficiency — applicants from India must therefore present IELTS Academic, TOEFL iBT, PTE Academic, CAEL, or Oxford ELLT (6 / 7).',
        bullets: [
          'IELTS Academic: 6.0 overall (no band below 5.5) for certificates/diplomas; 6.5 overall (no band below 6.0) for fast-track, graduate certificates, and degrees.',
          'TOEFL iBT or Home Edition: 78 (tests before 21 Jan 2026) or 4 (after 21 Jan 2026) for diplomas; 83 or 4.5 for fast-track, graduate certificates, and degrees.',
          'PTE Academic (online or in-person): 55 for diplomas; 60 for fast-track, graduate certificates, and degrees.',
          'CAEL (in-person or online): 60 overall across all credential levels.',
        ],
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency',
        ],
      },
      {
        headingEn: 'Canadian domestic applicants: ontariocolleges.ca (SLAW), ENG4C/4U & OSAP',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents apply through the **Ontario College Application Service (OCAS)** at ontariocolleges.ca under college code **SLAW**. Certificate, diploma, and advanced diploma applicants normally present an Ontario Secondary School Diploma (OSSD) with **ENG4C or ENG4U** (or SLC College Prep English / domestic **ACCUPLACER** placement), whereas Honours BScN applicants require **ENG4U at 70%+** alongside required Grade 12 U-level sciences and mathematics.\n\nEligible Ontario residents can apply for grants and loans through the **Ontario Student Assistance Program (OSAP)** and check the Ontario Learn and Stay Grant for eligible healthcare cohorts. Confirm programme-specific prerequisites in SLC’s 2027–28 Programs & Admissions Guide before applying.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/apply/admission-requirements',
          'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency',
          'https://www.ontario.ca/page/osap-ontario-student-assistance-program',
        ],
      },
      {
        headingEn: 'International IAS workflow: CAD 100 Flywire fee, LOA & IRCC PGWP check',
        audience: 'international',
        bodyEn:
          'International applicants apply online via the **SLC OCAS International Application Service (IAS)** portal (stlawrencecollege.ca/services/international/how-to-apply) in eight steps: creating an IAS account, uploading passport, certified transcripts/diplomas, and English test results, paying the non-refundable **CAD 100.00** application fee via **Flywire**, and **returning to the IAS portal to click SUBMIT** so the application is transmitted.\n\nAdmitted students pay the tuition deposit via Flywire, upload the receipt to IAS to secure their space, and use their Letter of Acceptance (LOA) and Ontario Provincial Attestation Letter (PAL, where required) to apply early for an **IRCC Study Permit** before uploading the study-permit approval back into IAS. Note that SLC states it does not provide financial assistance to international students, and applicants targeting post-study work should verify **PGWP-aligned program eligibility** under current IRCC field-of-study rules before paying any deposit. This is factual guidance only, not immigration or financial advice — verify all rules on stlawrencecollege.ca and canada.ca.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/how-to-apply',
          'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international applicants from India use Duolingo or CELPIP for St. Lawrence College?',
        answerEn:
          'No. SLC’s Proof of English Proficiency page states that CELPIP is not accepted for any applicant, and that international applicants from India are ineligible to submit Duolingo, Cambridge English, Michigan English Test, or EIKEN results (IELTS Academic, TOEFL iBT, PTE Academic, and CAEL remain accepted).',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency',
        ],
      },
      {
        questionEn: 'Why must international applicants return to the IAS portal after paying on Flywire?',
        answerEn:
          'Step 4 of SLC’s international application guide warns that paying the CAD 100.00 fee on Flywire alone does not transmit the file — applicants must return to the IAS portal and click SUBMIT for St. Lawrence College to receive the application.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/services/international/how-to-apply',
        ],
      },
      {
        questionEn: 'Which campuses belong to St. Lawrence College in Eastern Ontario?',
        answerEn:
          'St. Lawrence College operates three Eastern Ontario campuses along the St. Lawrence River corridor: Kingston (100 Portsmouth Avenue), Brockville (2288 Parkedale Avenue), and Cornwall (2 St. Lawrence Drive), plus SLC Online.',
        sourceUrls: [
          'https://www.stlawrencecollege.ca/about/contact-us',
          'https://www.stlawrencecollege.ca/services/international/how-to-apply',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'st-lawrence-college',
      'queens-university',
      'royal-military-college-of-canada',
      'george-brown-polytechnic',
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'cael', 'duolingo-english-test'],
    relatedGuideSlugs: [
      'queens-university-admission-guide',
      'royal-military-college-of-canada-admission-guide',
      'george-brown-polytechnic-admission-guide',
    ],
    sources: [
      {
        url: 'https://www.stlawrencecollege.ca/about/history-of-st-lawrence-college',
        label: 'History of St. Lawrence College — St. Lawrence College',
      },
      {
        url: 'https://www.stlawrencecollege.ca/about/contact-us',
        label: 'Kingston, Brockville & Cornwall Campus Addresses — St. Lawrence College',
      },
      {
        url: 'https://www.stlawrencecollege.ca/programs',
        label: 'Programs & Areas of Study — St. Lawrence College',
      },
      {
        url: 'https://www.stlawrencecollege.ca/apply/admission-requirements',
        label: 'Domestic Admission Requirements (OCAS SLAW) — St. Lawrence College',
      },
      {
        url: 'https://www.stlawrencecollege.ca/services/international/how-to-apply',
        label: 'International Eight-Step IAS Application Guide — St. Lawrence College',
      },
      {
        url: 'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency',
        label: 'Approved English Proficiency Tests & Country Exclusions — St. Lawrence College',
      },
      {
        url: 'https://www.ontario.ca/page/osap-ontario-student-assistance-program',
        label: 'Ontario Student Assistance Program (OSAP) — Government of Ontario',
      },
      {
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        label: 'Study Permit — Immigration, Refugees and Citizenship Canada (IRCC)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'St Lawrence College Kingston admission guide',
      'OCAS SLAW Brockville Cornwall Ontario',
      'St Lawrence College IAS Flywire English requirements',
      'SLC Honours BScN graduate certificates',
    ],
    tags: ['more-canadian-universities-in-depth', 'application-and-funding-essentials-canada'],
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (2 — Osaka, Japan) ───────────────────
  {
    slug: 'osaka-university-of-economics-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Osaka University of Economics (OUE) Admission Guide',
    descriptionEn:
      'Applying to Osaka University of Economics in Higashiyodogawa-ku, Osaka: five undergraduate faculties, Kitahama graduate school options, UCARO A/B/C/D schedules, and EJU international admission.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & origins', value: 'Osumi Campus (2-2-8 Osumi, Higashiyodogawa-ku, Osaka 533-8533) + Kitahama & Settsu campuses; 1932 predecessor, 1949 OUE charter' },
      { label: '5 undergraduate faculties', value: 'Economics, Business Administration (incl. Evening Div. II), Information Technology & Social Sciences, Human Sciences, International Co-Creativity & Innovation' },
      { label: '4 graduate schools', value: 'Economics (M/D), Business Administration (M/D), Business Information System (M), Human Sciences (M — incl. Clinical Psychology)' },
      { label: 'Admission routes', value: 'Domestic: UCARO General Selection (A/B/D & Common Test C), Recommendation & AO; International: JASSO EJU Japanese + OUE document & oral exam' },
    ],
    sections: [
      {
        headingEn: 'Five social-science & business faculties across Osumi and Kitahama in Osaka',
        bodyEn:
          'Tracing its origins to Naniwa Higher Commercial School in 1932 (reopened as Showa Higher Commercial School in 1935 under Kyoto Imperial University economist Dr. Iwao Kokusho and chartered under its current name in 1949), **Osaka University of Economics (OUE / 大経大)** enrolls roughly 8,100 undergraduates and 170 graduate students at its urban **Osumi Campus** (2-2-8 Osumi, Higashiyodogawa-ku, Osaka-shi), 15–20 minutes from Osaka-Umeda and Shin-Osaka via Kami-Shinjo or Zuiko 4-chome stations.\n\nUndergraduate study spans five Japanese-medium faculties: the **Faculty of Economics**, **Faculty of Business Administration** (including an evening Second Division), **Faculty of Information Technology and Social Sciences**, **Faculty of Human Sciences**, and the **Faculty of International Co-Creativity and Innovation** (opened in April 2024). Postgraduate teaching across the **Graduate Schools of Economics, Business Administration, Business Information System, and Human Sciences** includes daytime courses at Osumi and weekday-evening/Saturday professional and tax-accountant thesis tracks in central Osaka (**Kitahama** / Umeda).',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/english/history_data.html',
          'https://www.osaka-ue.ac.jp/english/graduateschools.html',
          'https://www.osaka-ue.ac.jp/english/access_en.html',
          'https://www.osaka-ue.ac.jp/education/graduate/entranceexamination.html',
        ],
      },
      {
        headingEn: 'UCARO General Selection (A/B/C/D) vs EJU International Entrance Examination',
        bodyEn:
          'Undergraduate Japanese-medium admission separates domestic examination schedules from the dedicated **International Student Entrance Examination (国際留学生入試)**. On the domestic side, applicants register through the **UCARO** online portal across General Selection **Schedule A**, **Schedule B**, **Schedule C** (utilising Japan’s January **Common Test for University Admissions** across 4-subject, 3-subject, or highest-two-subject scoring models), and late **Schedule D**, alongside School Recommendation, Comprehensive (AO), Commercial/Technical Qualification, and Sports pathways.\n\nUnder OUE’s English-language **International Student Support** requirements, foreign nationals who have completed 12 years of schooling outside Japan (with no more than three years in a Japanese high school) sit the **Japanese** subject test of JASSO’s **Examination for Japanese University Admission for International Students (EJU)** (June or November session) and undergo OUE’s two-stage **document screening** and **oral examination**. Graduate international applicants apply in the autumn or spring windows for Master’s tracks in Business Administration, Business Information System, Economics, or Human Sciences.',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/entrance/admissions/ippan/ippanabcd.html',
          'https://www.osaka-ue.ac.jp/english/support.html',
          'https://www.osaka-ue.ac.jp/entrance/admissions/other/ryugaku.html',
          'https://www.osaka-ue.ac.jp/education/graduate/entranceexamination.html',
        ],
      },
      {
        headingEn: 'Domestic students: UCARO deadlines, two-step enrolment fees & JASSO support',
        audience: 'domestic',
        bodyEn:
          'Japanese senior-secondary applicants register on UCARO in January for General Selection A/B/C (February for late Schedule D) and complete two-step admission-fee and semester-tuition payment between mid-February and early March upon acceptance.\n\nEligible Japanese households can combine MEXT’s **Higher Education Tuition Support New System** and **JASSO** scholarships with OUE’s institutional merit, remote-region, and emergency scholarship schemes (osaka-ue.ac.jp/entrance/). Confirm exact subject weightings and score-adjustment rules in OUE’s current Entrance Examination Guidelines before filing.',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/entrance/admissions/ippan/ippanabcd.html',
          'https://www.osaka-ue.ac.jp/entrance/',
        ],
      },
      {
        headingEn: 'International students: November–December filing, COE & Student status',
        audience: 'international',
        bodyEn:
          'Note OUE’s early international calendar: for the 2027 intake, the **International Student Entrance Examination** application postmark window runs from **30 November to 8 December 2026**, with Stage 1 document results on **12 January 2027**, Stage 2 oral examinations on **2 February 2027**, final results on **15 February 2027**, and enrolment payments due by **26 February / 8 March 2027** (requiring prior request of the official printed/PDF application packet).\n\nAdmitted foreign nationals must qualify for Japan’s **Student** status of residence under the Immigration Control and Refugee Recognition Act, coordinating Certificate of Eligibility (COE) sponsorship, orientation, and Global Commons support with OUE’s International Student Office. This is general guidance, not immigration or financial advice — verify current 募集要項 (application guidelines), tuition tables, and Japanese immigration rules on osaka-ue.ac.jp and studyinjapan.go.jp before acting.',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/entrance/admissions/other/ryugaku.html',
          'https://www.osaka-ue.ac.jp/english/support.html',
          'https://www.studyinjapan.go.jp/en/planning/immigration-procedures/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Osaka University of Economics require the EJU for international undergraduate admission?',
        answerEn:
          'Yes. OUE’s International Student Support page specifies that applicants for the International Student Entrance Examination must take the Japanese subject test of JASSO’s EJU (June or November session) and submit their score report alongside document screening and an oral examination.',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/english/support.html',
        ],
      },
      {
        questionEn: 'What new undergraduate faculty did Osaka University of Economics launch in 2024?',
        answerEn:
          'In April 2024, OUE opened the Faculty of International Co-Creativity and Innovation as its fifth undergraduate faculty alongside Economics, Business Administration, Information Technology and Social Sciences, and Human Sciences.',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/english/history_data.html',
        ],
      },
      {
        questionEn: 'Are OUE graduate programmes taught in English or Japanese?',
        answerEn:
          'Undergraduate and graduate degree instruction at OUE is conducted in Japanese (with graduate applicants submitting Japanese language certification and research plans per graduate school guidelines).',
        sourceUrls: [
          'https://www.osaka-ue.ac.jp/education/graduate/entranceexamination.html',
          'https://www.osaka-ue.ac.jp/english/support.html',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'osaka-university-of-economics',
      'osaka-university',
      'osaka-seikei-university',
    ],
    relatedExamSlugs: ['eju', 'jlpt'],
    relatedGuideSlugs: [
      'osaka-university-admission-guide',
      'osaka-seikei-university-admission-guide',
      'kobe-university-admission-guide',
    ],
    sources: [
      {
        url: 'https://www.osaka-ue.ac.jp/english/history_data.html',
        label: 'History and Data (1932–Present; 5 Faculties) — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/english/graduateschools.html',
        label: 'Graduate Schools — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/english/support.html',
        label: 'International Student Support & EJU Requirement — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/english/access_en.html',
        label: 'Campus Map & Access (Osumi & Kitahama) — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/entrance/',
        label: 'Entrance Information Portal — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/entrance/admissions/ippan/ippanabcd.html',
        label: 'General Selection A/B/C/D & UCARO Registration — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/entrance/admissions/other/ryugaku.html',
        label: 'International Student Entrance Examination Dates — Osaka University of Economics',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/education/graduate/entranceexamination.html',
        label: 'Graduate School Entrance Examination Overview — Osaka University of Economics',
      },
      {
        url: 'https://www.studyinjapan.go.jp/en/planning/immigration-procedures/',
        label: 'Immigration Procedures & Student Status of Residence — Study in Japan (JASSO)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Osaka University of Economics OUE admission guide',
      'OUE Osumi Kitahama UCARO General Selection',
      'Osaka University of Economics EJU international exam',
      'International Co-Creativity Innovation Osaka',
    ],
    tags: ['japan-even-more-universities'],
  },
  {
    slug: 'osaka-seikei-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Osaka Seikei University Admission Guide',
    descriptionEn:
      'Applying to Osaka Seikei University at Aikawa & Ekimae in Osaka: seven faculties (Economics, Management, Global Tourism, Education, Arts, Data Science & Nursing), Post@net, and EJU 220 / JLPT N2 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Osaka campuses', value: 'Aikawa Campus (3-10-62 Aikawa) & Ekimae Campus (1-3-7 Aikawa), Higashiyodogawa-ku, Osaka 533-0007 (Osaka Seikei Gakuen est. 1933)' },
      { label: '7 faculties & graduate school', value: 'Economics, Management, Global Tourism & Management, Education, Arts, Data Science, Nursing Science + Graduate School' },
      { label: 'International Japanese cutoffs', value: 'EJU Japanese (Reading + Listening/Listening-Reading) 220+, JLPT N2+, JPT 525+, or J.TEST (A–C) 600+ (taken on/after 1 April 2023)' },
      { label: 'Application portal & fees', value: 'Post@net online registration; Common Test exam fee JPY 10,000/schedule; Special International Student Exam fee JPY 35,000' },
    ],
    sections: [
      {
        headingEn: 'Seven faculties across Aikawa and Ekimae campuses in Higashiyodogawa-ku, Osaka',
        bodyEn:
          'Operated by **Osaka Seikei Gakuen** (founded in 1933) across its **Aikawa Campus** (3-10-62 Aikawa, Higashiyodogawa-ku, Osaka 533-0007) and **Ekimae Campus** (1-3-7 Aikawa) beside Hankyu Aikawa Station, **Osaka Seikei University (大阪成蹊大学)** has expanded rapidly into a seven-faculty urban private university.\n\nUndergraduate bachelor’s programmes span the newly established **Faculty of Economics** (Business Economics, Public Policy, Information Business, and Global courses), **Faculty of Management** (Management, Food Business, Public Management, and Sports Management), **Faculty of Global Tourism & Management**, **Faculty of Education** (Primary, Early Childhood, English, and Health & Physical Education), **Faculty of Arts** (including animation, illustration, fine art, and interior/architectural design), **Faculty of Data Science**, and **Faculty of Nursing Science**, alongside the **Osaka Seikei University Graduate School**.',
        sourceUrls: [
          'https://univ.osaka-seikei.jp/en/about/',
          'https://univ.osaka-seikei.jp/en/faculties/',
          'https://univ.osaka-seikei.jp/examinee/',
        ],
      },
      {
        headingEn: 'Post@net pathways, Common Test 2-to-5-subject tracks & Arts portfolio rules',
        bodyEn:
          'All applicants register online through **Post@net** via the Osaka Seikei Admissions Navi portal (osaka-seikei-nyushi.jp/nyushi-university/) before mailing or hand-delivering required certificates to the Admissions Office at Aikawa Campus. Domestic selection covers Comprehensive Selection (AO, including practical studio or report options), Art Competition Selection, School Recommendation, General Entrance (Schedules A–D with 2- and 3-subject entrance scholarship qualification in Management and Education), and **Common Test Selection** (early/mid/late schedules offering 2-subject through 5-subject combinations at **JPY 10,000** per schedule).\n\nUnder the **Special Entrance Examination for International Students (特別入試【外国人留学生】 — Schedules A & B)**, candidates complete a 15-minute individual interview including Japanese aloud-reading; **Faculty of Arts** applicants additionally complete a 15-minute written Japanese concept statement and a 10-minute portfolio interview bringing one certified original artwork. Note that Economics Global Course is excluded from the Special International Student track, whereas intra-faculty second-choice ranking (and optional second-choice concurrent assessment for Osaka Seikei Junior College) carries no extra exam fee.',
        sourceUrls: [
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/index.html',
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/kyotsu/',
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
        ],
      },
      {
        headingEn: 'Japanese domestic students: Common Test scholarships & concurrent discounts',
        audience: 'domestic',
        bodyEn:
          'Domestic examinees applying after sitting the January Common Test can self-score before filing early/mid/late Common Test applications and combine General Entrance + Common Test schedules under Osaka Seikei’s concurrent-application fee reduction rules.\n\nOn the published Common Test scholarship table, qualifying entrants to the **Faculty of Economics Global Course** meeting external English-test tiers can earn up to **JPY 3,000,000** in four-year tuition reductions (including study-abroad stipends), while high-scoring Common Test entrants in Business Economics, Public Policy, and Information Business can qualify for Career Academy merit tuition waivers across Years 2–4. Always confirm current 2027 student recruitment guidelines (2027学生募集要項) on osaka-seikei-nyushi.jp.',
        sourceUrls: [
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/kyotsu/',
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/index.html',
        ],
      },
      {
        headingEn: 'International students: Student residence requirement & EJU 220 / JLPT N2 cutoffs',
        audience: 'international',
        bodyEn:
          'Read Osaka Seikei’s eligibility clause carefully before paying the **JPY 35,000** international examination fee: the Special International Student Exam guidelines specify that candidates must be non-Japanese nationals aged 18+ by 1 April 2027 with 12 years of foreign schooling (or MEXT-designated qualifications such as the **International Baccalaureate**), **must already hold Japan’s “Student” (留学) status of residence at the time of application** (submitting copies of their Residence Card and municipal Certificate of Residence 住民票), and must present one of four Japanese proficiency scores taken on or after 1 April 2023.\n\nApplicants currently residing outside Japan without 留学 status must first check direct overseas eligibility or accredited Japanese-language-school pathway rules with the Admissions Office and Japan’s Immigration Services Agency. This is general guidance, not immigration or financial advice — verify all residence and document rules on osaka-seikei-nyushi.jp and studyinjapan.go.jp before applying.',
        bullets: [
          'EJU Japanese (Reading + Listening/Listening-Reading): 220 points or higher.',
          'JLPT (Japanese-Language Proficiency Test): N2 or higher.',
          'JPT (Japanese Proficiency Test): 525 points or higher.',
          'J.TEST (Practical Japanese Test, A–C Level): 600 points or higher.',
        ],
        sourceUrls: [
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
          'https://www.studyinjapan.go.jp/en/planning/immigration-procedures/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What EJU or JLPT score is required for Osaka Seikei University’s Special International Student Exam?',
        answerEn:
          'Applicants must submit one of four Japanese tests taken on or after 1 April 2023: EJU Japanese (Reading + Listening/Listening-Reading) 220 or above, JLPT N2 or higher, JPT 525 or above, or J.TEST (A–C Level) 600 or above.',
        sourceUrls: [
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
        ],
      },
      {
        questionEn: 'Does Osaka Seikei’s Special International Student Exam require current Student residence status in Japan?',
        answerEn:
          'Yes. Item 5 of Osaka Seikei’s published Special International Student Exam eligibility criteria requires the applicant’s status of residence at the time of application to be Student (留学), documented by a Residence Card copy and original municipal Juminhyo.',
        sourceUrls: [
          'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
        ],
      },
      {
        questionEn: 'Which seven undergraduate faculties operate at Osaka Seikei University?',
        answerEn:
          'Osaka Seikei University comprises the Faculties of Economics, Management, Global Tourism & Management, Education, Arts, Data Science, and Nursing Science across its Aikawa and Ekimae campuses in Higashiyodogawa-ku, Osaka.',
        sourceUrls: [
          'https://univ.osaka-seikei.jp/en/faculties/',
          'https://univ.osaka-seikei.jp/examinee/',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'osaka-seikei-university',
      'osaka-university',
      'osaka-university-of-economics',
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'international-baccalaureate'],
    relatedGuideSlugs: [
      'osaka-university-admission-guide',
      'osaka-university-of-economics-admission-guide',
      'ritsumeikan-university-admission-guide',
    ],
    sources: [
      {
        url: 'https://univ.osaka-seikei.jp/en/about/',
        label: 'About Us & Educational Philosophy — Osaka Seikei University',
      },
      {
        url: 'https://univ.osaka-seikei.jp/en/faculties/',
        label: 'Undergraduate Faculties & Graduate School — Osaka Seikei University',
      },
      {
        url: 'https://univ.osaka-seikei.jp/examinee/',
        label: 'Prospective Students & Campus Locations — Osaka Seikei University',
      },
      {
        url: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/index.html',
        label: '2027 Entrance Examination Overview — Osaka Seikei University Admissions Navi',
      },
      {
        url: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/kyotsu/',
        label: 'Common Test Entrance Examination & Scholarships — Osaka Seikei University',
      },
      {
        url: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
        label: 'Special Entrance Examination for International Students — Osaka Seikei University',
      },
      {
        url: 'https://www.studyinjapan.go.jp/en/planning/immigration-procedures/',
        label: 'Immigration Procedures & Student Residence Status — Study in Japan (JASSO)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Osaka Seikei University admission guide',
      'Osaka Seikei Aikawa Ekimae seven faculties',
      'Osaka Seikei Special International Exam EJU 220 JLPT N2',
      'Post@net Osaka Seikei Common Test',
    ],
    tags: ['japan-even-more-universities'],
  },

  // ─────────────────── INDIA (1 — Gangtok, Sikkim) ───────────────────
  {
    slug: 'icfai-university-sikkim-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'The ICFAI University, Sikkim (Gangtok) Admission Guide',
    descriptionEn:
      'Applying to The ICFAI University, Sikkim on Ranka Road, Gangtok: UGC & BCI-approved Law, Management, IT, Liberal Arts & Hospitality degrees, CLAT/ILSAT & MAT/ATMA weightage, and 3-tier fees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Gangtok campus & Act', value: 'Ranka Road, Lower Sichey, Gangtok, Sikkim 737101; Act 9 of 2004, UGC Sec 2(f) & 22, BCI-approved Law & AIU/ACU member' },
      { label: '5 faculties & NEP options', value: 'Management & Commerce, Science & Technology, Law, Liberal Arts, Hotel & Tourism Management + PhD (3-yr UG & 4-yr Hons / Research)' },
      { label: 'Entrance test weightage', value: '50%+ in 10+2 / Graduation; CLAT, LSAT & ILSAT scores carry weightage for BBA-LL.B/BA-LL.B/LL.B; MAT & ATMA scores add advantage in MBA' },
      { label: 'Three-tier fee schedule', value: 'Separate Non-Domicile, Domicile (NE states, GTA, WB, Bihar, Jharkhand, Bhutan & Nepal) & Sikkim Govt. Quota semester rates (+ Rs 2,000 exam fee & Rs 5,000 refundable caution)' },
    ],
    sections: [
      {
        headingEn: 'Five faculties & NEP 4-year Honours framework in Lower Sichey, Gangtok',
        bodyEn:
          'Established under Section 4(2) of **The ICFAI University, Sikkim Act 2004** (Act 9 of 2004, included under Schedule Part I of the Sikkim Private Universities Act, 2025) on a 6.5-acre campus at **Ranka Road, Lower Sichey, Gangtok (737101)**, **The ICFAI University, Sikkim** is notified under **UGC Act Sections 2(f) and 22**, holds **Bar Council of India (BCI)** approval for its integrated and three-year law degrees, and is a member of the Association of Indian Universities (AIU) and Association of Commonwealth Universities (ACU).\n\nAcademic programmes span five faculties: **Management & Commerce** (BBA, B.Com, MBA, M.Com), **Science & Technology** (BCA, MCA across AI & Data Science, Cloud Computing, Full Stack Development, and Cyber Security), **Law** (5-year BBA-LL.B Hons., 5-year BA-LL.B Hons., 3-year LL.B, and LL.M), **Liberal Arts** (BA/Hons./Research across English, Economics, Political Science, Sociology, Public Administration, International Relations, Civil Services, and Mass Communication & Journalism, plus MA Economics & Political Science), and **Hotel & Tourism Management** (BHM, BTTM, MTTM), alongside full- and part-time **Ph.D.** programmes. Non-law undergraduate tracks follow the **NEP multiple-exit/re-entry structure** — 40 credits (+4-credit summer vocational course) for a 1-year UG Certificate, 80 credits (+4-credit vocational course) for a 2-year UG Diploma, **120 credits** for a 3-year UG Degree, and **160 credits** for a 4-year Honours or Honours with Research degree.',
        sourceUrls: [
          'https://www.iusikkim.edu.in/aboutus/about-university',
          'https://www.iusikkim.edu.in/aboutus/recognitions-accreditations',
          'https://www.iusikkim.edu.in/contact-us',
          'https://www.iusikkim.edu.in/programs/ugprograms/bba',
        ],
      },
      {
        headingEn: 'Eligibility marks, CLAT/ILSAT Law weightage, MAT/ATMA MBA advantage & scrutiny',
        bodyEn:
          'Standard undergraduate eligibility across BBA, B.Com, BCA, BHM/BTTM, Liberal Arts, and 5-year integrated Law requires a **pass in 10+2 (any discipline) with 50% and above aggregate marks** from a recognised board (final-year 10+2 examinees awaiting results may also apply; MCA requires BCA/CS/Engineering or BSc/BCom/BA with Mathematics plus bridge courses as applicable at 50%+).\n\nFor the **5-year BBA-LL.B (Hons.)**, **BA-LL.B (Hons.)**, and **3-year LL.B**, scores in **CLAT**, **LSAT**, and the **ICFAI Law School Admission Test (ILSAT)** carry selection weightage subject to Bar Council of India norms, while **MAT** and **ATMA** scores provide an added advantage in **MBA** admissions. On the 2026 Admissions Calendar, completed applications close on **31 August**, followed by faculty-by-faculty **registration with scrutiny of original certificates** in Gangtok from **1–5 September** before classes commence in early September.',
        sourceUrls: [
          'https://www.iusikkim.edu.in/programs/ugprograms/bba-llb-hons',
          'https://www.iusikkim.edu.in/admissions/fee-structure',
          'https://www.iusikkim.edu.in/admissions/admission-calendar',
        ],
      },
      {
        headingEn: 'Indian domestic students: Sikkim Govt. Quota, Domicile & Non-Domicile fee tiers',
        audience: 'domestic',
        bodyEn:
          'ICFAI University Sikkim’s published Fee Structure divides semester programme fees into three residency tiers — **Sikkim Government Quota (GQ)** (students allotted through the Government of Sikkim), **Domicile (D)** (covering students from **North East states, the GTA Region, West Bengal, Bihar, and Jharkhand**, plus Bhutan and Nepal), and **Non-Domicile (ND)** (rest of India).\n\nFor example, published semester programme fees span **Rs 16,000 (GQ) / Rs 22,000 (D) / Rs 28,000 (ND)** for 3- and 4-year Liberal Arts BA tracks, **Rs 23,000 (GQ) / Rs 32,000 (D) / Rs 42,500 (ND)** for 2-year MA and 1-year MCA tracks, and **Rs 48,500 (GQ) / Rs 68,000 (D) / Rs 97,000 (ND)** for the MBA track — plus a compulsory **Rs 2,000 per semester Exam Fee** and a one-time refundable **Rs 5,000 Caution Deposit** paid with Semester 1 via the university’s online portal, NEFT/IMPS, or Demand Draft payable at Gangtok. Eligible students can also apply on the National Scholarship Portal and check entry-level merit scholarships on iusikkim.edu.in.',
        sourceUrls: [
          'https://www.iusikkim.edu.in/admissions/fee-structure',
          'https://www.iusikkim.edu.in/aboutus/about-university',
        ],
      },
      {
        headingEn: 'Bhutan, Nepal & international applicants: Domicile parity & student visa rules',
        audience: 'international',
        bodyEn:
          'Notably for cross-border Himalayan applicants, the Footnote on iusikkim.edu.in/admissions/fee-structure explicitly includes **students from Bhutan and Nepal within the Domicile (D) fee tier** alongside North East and Eastern Indian states.\n\nInternational applicants from outside India present AIU-equivalent 10+2 or bachelor’s transcripts, passport/citizenship identity documents, and — for nationalities requiring a visa to study in India — a valid **Indian Student Visa** and Foreigners Regional Registration Office (**FRRO**) registration, plus any Sikkim Protected/Restricted Area Permit clearance applicable to foreign nationals visiting Gangtok. This is factual guidance only, not immigration, legal, or financial advice — verify current fee schedules, BCI age/equivalence norms, and Indian Ministry of Home Affairs / FRRO rules before applying.',
        sourceUrls: [
          'https://www.iusikkim.edu.in/admissions/fee-structure',
          'https://www.iusikkim.edu.in/aboutus/recognitions-accreditations',
          'https://www.iusikkim.edu.in/contact-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who qualifies for the Domicile fee tier at The ICFAI University, Sikkim?',
        answerEn:
          'According to the note on ICFAI University Sikkim’s official Fee Structure page, the Domicile category covers students from India’s North East states, the GTA Region, West Bengal, Bihar, and Jharkhand, as well as students from Bhutan and Nepal (distinct from Sikkim Government Quota seats allotted by the Government of Sikkim).',
        sourceUrls: [
          'https://www.iusikkim.edu.in/admissions/fee-structure',
        ],
      },
      {
        questionEn: 'Are ICFAI University Sikkim’s Law degrees approved by the Bar Council of India?',
        answerEn:
          'Yes. The university’s Recognitions & Accreditations page confirms Bar Council of India (BCI) approval for its 5-year BBA-LL.B (Hons.), 5-year BA-LL.B (Hons.), and 3-year LL.B programmes alongside UGC Section 2(f) and Section 22 recognition.',
        sourceUrls: [
          'https://www.iusikkim.edu.in/aboutus/recognitions-accreditations',
          'https://www.iusikkim.edu.in/programs/ugprograms/bba-llb-hons',
        ],
      },
      {
        questionEn: 'How does the NEP multiple-exit structure work in ICFAI Sikkim undergraduate degrees?',
        answerEn:
          'Students earn a UG Certificate after Year 1 (40 credits plus a 4-credit summer vocational course), a UG Diploma after Year 2 (80 credits plus a 4-credit summer vocational course), a 3-year UG Degree at 120 credits, or a 4-year Honours / Honours with Research degree at 160 credits, with re-entry permitted within three years and completion within seven years.',
        sourceUrls: [
          'https://www.iusikkim.edu.in/programs/ugprograms/bba',
        ],
      },
    ],
    relatedCollegeSlugs: [
      'icfai-university-sikkim',
      'sikkim-university',
      'sikkim-manipal-university',
    ],
    relatedExamSlugs: ['clat', 'mat', 'cuet-ug'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-sikkim-university',
      'how-to-get-admission-in-sikkim-manipal-university',
    ],
    sources: [
      {
        url: 'https://www.iusikkim.edu.in/aboutus/about-university',
        label: 'About The ICFAI University, Sikkim (Act 2004 & Five Faculties)',
      },
      {
        url: 'https://www.iusikkim.edu.in/aboutus/recognitions-accreditations',
        label: 'Recognitions & Accreditations (UGC, BCI, AICTE, AIU & ACU) — The ICFAI University, Sikkim',
      },
      {
        url: 'https://www.iusikkim.edu.in/contact-us',
        label: 'Contact Us (Ranka Road, Lower Sichey, Gangtok 737101) — The ICFAI University, Sikkim',
      },
      {
        url: 'https://www.iusikkim.edu.in/programs/ugprograms/bba',
        label: 'BBA & NEP 3-Year / 4-Year Credit Framework — The ICFAI University, Sikkim',
      },
      {
        url: 'https://www.iusikkim.edu.in/programs/ugprograms/bba-llb-hons',
        label: 'BBA-LL.B (Hons.) Eligibility & CLAT/ILSAT Weightage — The ICFAI University, Sikkim',
      },
      {
        url: 'https://www.iusikkim.edu.in/admissions/admission-calendar',
        label: 'Admissions Calendar 2026 — The ICFAI University, Sikkim',
      },
      {
        url: 'https://www.iusikkim.edu.in/admissions/fee-structure',
        label: 'Fee Structure & Domicile / Sikkim Govt. Quota Rules — The ICFAI University, Sikkim',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'ICFAI University Sikkim Gangtok admission guide',
      'IU Sikkim BBA LLB CLAT ILSAT weightage',
      'ICFAI Sikkim Domicile Govt Quota fee structure',
      'Ranka Road Lower Sichey Gangtok private university',
    ],
    tags: [],
  },
];
