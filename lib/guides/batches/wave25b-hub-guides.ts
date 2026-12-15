import type { Guide } from '@/lib/guides';

/**
 * Wave 25B — 15 Net-New Dedicated Admission Guides Paired 1:1 with Wave 25B Institutions
 * (+ canonical merge-first pairing of Far Eastern University Manila to pre-existing
 * `far-eastern-university-feu-admission-guide` via `applyWave25BExistingGuideLinks`),
 * unlocking 8 brand-new regional city directories:
 * Charleston (SC), Cincinnati (OH), Knoxville (TN), Detroit (MI), Memphis (TN),
 * Manila (Philippines), Rohtak (Haryana), and Madurai (Tamil Nadu).
 *
 * Every fact, date, fee, address, division, test score, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE25B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. USA — Medical University of South Carolina (MUSC), Charleston ──────
  {
    slug: 'medical-university-of-south-carolina-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Medical University of South Carolina (MUSC) Admission Guide',
    descriptionEn:
      'MUSC Charleston admission guide: 6 health sciences colleges, 42 degree programs, MCAT/DAT/GRE/TOEFL code 5407, NACES evaluations, and F-1 I-20 timelines.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Academic health system',
        value: 'Founded in 1824 in Charleston (171 Ashley Avenue); 6 colleges, 42 health sciences degree programs, 3,200+ students, and 1,183 residents & fellows',
      },
      {
        label: 'Test codes & central portals',
        value: 'ETS/GMAC code 5407 (GRE, GMAT, TOEFL); AMCAS code 165 (MD & MD/PhD); AADSAS code 85 (DMD); PTCAS code 7338 (DPT)',
      },
      {
        label: 'State preference & fees',
        value: 'State-assisted institution giving preference to South Carolina residents; non-refundable application processing fee and matriculation fee',
      },
      {
        label: 'International & F-1 timelines',
        value: 'Certified English translations + NACES evaluations where required; acceptance deadlines for I-20: end of June (Fall), end of Oct (Spring), end of Apr (Summer)',
      },
    ],
    sections: [
      {
        headingEn: 'Six health sciences colleges and Charleston academic medical campus',
        bodyEn:
          'Founded in **1824** in **Charleston, South Carolina** (**171 Ashley Avenue, Charleston, SC 29425**), the **Medical University of South Carolina (MUSC)** is South Carolina’s comprehensive academic health system. Each year MUSC educates more than **3,200 students** across **42 health sciences degree programs** (spanning certificate, bachelor’s, master’s, and doctoral levels) and trains **1,183 residents and fellows** across its clinical enterprise.\n\n- **Six academic colleges:** Instruction is organized into the **College of Dental Medicine**, **College of Graduate Studies**, **College of Health Professions**, **College of Medicine**, **College of Nursing**, and **College of Pharmacy**.\n- **Residency preference & enrollment structure:** As a state-assisted institution, MUSC gives admission preference to South Carolina residents, with non-resident and international seats very limited in most programs. Applicants apply for one specific semester and program at a time (changing programs requires refiling with a separate filing fee), and accepted students confirm their seat with a written acceptance and non-refundable matriculation fee, typically within four weeks of an offer.',
        sourceUrls: [
          'https://www.musc.edu/about',
          'https://education.musc.edu/colleges-programs',
          'https://education.musc.edu/admissions-aid',
        ],
      },
      {
        headingEn: 'Application process, official test codes, and international F-1 requirements',
        bodyEn:
          'All MUSC applications are submitted online (no paper applications are mailed) through the **Office of University Admissions / Office of Student Admissions** (**MSC 203, Harper Student Center, 45 Courtenay Dr, Fl 3, Charleston, SC 29425-8917**) or the program’s designated central application service. Admitted students must also satisfy LifeNet pre-matriculation immunization and antibody-titer requirements at least **4 weeks** before classes begin.\n\n- **Official test score routing:** Depending on the college and program, MUSC may require **SAT**, **ACT**, **MCAT**, **GRE**, **DAT**, **PCAT**, **GMAT**, or **TOEFL** (and grants limited **CLEP** credit in the Colleges of Nursing and Health Professions). Send official **GRE**, **GMAT**, and **TOEFL** scores directly from testing agencies using institutional code **5407** (allow up to four weeks for delivery). Program-specific routing uses **AMCAS 165** (MD and MD/PhD), **AADSAS 85** (Doctor of Dental Medicine), and **PTCAS 7338** (Doctor of Physical Therapy); the **MS in Medical Sciences** treats test scores as optional (accepting unofficial MCAT/DAT scores or prior-year AMCAS/AADSAS scores).\n- **International applicants & Form I-20 rules:** Non-U.S. transcripts must be submitted in English with institutional/government certification, and most programs require professional credential evaluations from a **NACES** member agency (such as WES or IERF). Non-native English speakers must submit official **TOEFL** scores (code **5407**) unless granted an exception for extended U.S. study. MUSC’s **Center for Global Health** issues **Form I-20** after offer acceptance, matriculation fee payment, and submission of the F-1 Declaration of Finances proving 12 months of funding in USD; to allow 6+ weeks for consular processing, acceptance deadlines are **end of June** (Fall), **end of October** (Spring), and **end of April** (Summer). MUSC cannot issue Form I-20 for online programs, though international learners may enroll from outside the United States without a visa.\n\nThis guide provides general educational information, not legal or immigration advice — confirm program-specific prerequisites, tuition schedules, residency rules, and F-1 visa guidance directly on education.musc.edu and official U.S. consular sources.',
        sourceUrls: [
          'https://education.musc.edu/admissions-aid',
          'https://education.musc.edu/admissions-aid/apply',
          'https://education.musc.edu/admissions-aid/apply/test-score-submission',
          'https://education.musc.edu/admissions-aid/apply/international-applicants',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What institutional codes does MUSC use for GRE, TOEFL, MCAT, and DAT scores?',
        answerEn:
          'MUSC’s Enrollment Management institutional code is 5407 for GRE, GMAT, and TOEFL scores sent directly from the testing agency. Program-specific exceptions route scores through AMCAS (code 165 for MD and MD/PhD), AADSAS (code 85 for Doctor of Dental Medicine), and PTCAS (code 7338 for Doctor of Physical Therapy).',
        sourceUrls: ['https://education.musc.edu/admissions-aid/apply/test-score-submission'],
      },
      {
        questionEn: 'Can international students obtain an F-1 Form I-20 for MUSC online programs?',
        answerEn:
          'No. MUSC explicitly states that it cannot issue Form I-20 for online programs to obtain an F-1 student visa, although international students may enroll in online programs while residing outside the United States without applying for a U.S. visa.',
        sourceUrls: ['https://education.musc.edu/admissions-aid/apply/international-applicants'],
      },
    ],
    relatedExamSlugs: ['mcat', 'dat', 'gre', 'gmat', 'toefl', 'sat', 'act', 'clep'],
    relatedCollegeSlugs: [
      'medical-university-of-south-carolina',
      'college-of-charleston',
      'the-citadel',
    ],
    relatedGuideSlugs: [
      'college-of-charleston-admission-guide',
      'the-citadel-charleston-admission-guide',
    ],
    sources: [
      { label: 'MUSC — About MUSC & Facts at a Glance', url: 'https://www.musc.edu/about' },
      { label: 'MUSC — Colleges & Programs', url: 'https://education.musc.edu/colleges-programs' },
      { label: 'MUSC — Admissions & Aid Policies', url: 'https://education.musc.edu/admissions-aid' },
      { label: 'MUSC — Apply to MUSC', url: 'https://education.musc.edu/admissions-aid/apply' },
      { label: 'MUSC — Test Score Submission', url: 'https://education.musc.edu/admissions-aid/apply/test-score-submission' },
      { label: 'MUSC — International Applicants', url: 'https://education.musc.edu/admissions-aid/apply/international-applicants' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'MUSC Charleston admission guide',
      'Medical University of South Carolina TOEFL GRE code 5407',
      'MUSC international applicants F-1 I-20 NACES',
    ],
  },

  // ── 2. USA — The Citadel, Charleston ─────────────────────────────────────
  {
    slug: 'the-citadel-charleston-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'The Citadel Charleston Admission Guide',
    descriptionEn:
      'The Citadel Charleston admission guide: South Carolina Corps of Cadets, five academic schools, 31 majors, Citadel Graduate College evening & online routes.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campus & founding',
        value: 'Founded in 1842; 300-acre campus (27 buildings around a 10-acre parade ground) at 171 Moultrie Street, Charleston, SC 29409',
      },
      {
        label: 'Student bodies',
        value: 'Approx. 2,300 cadets in the South Carolina Corps of Cadets (no mandatory military service) + ~1,000 civilian evening/online Graduate College students',
      },
      {
        label: 'Academic structure',
        value: 'Five schools (Baker Business, Engineering, Humanities & Social Sciences, Swain Science & Mathematics, Zucker Education) + Krause School of Leadership & Ethics',
      },
      {
        label: 'Degree portfolio & ratio',
        value: '31 majors, 57 minors, 25+ graduate degrees (15+ concentrations), 9–10 grad certificates, 12 degree completion programs; 11:1 student-to-faculty ratio',
      },
    ],
    sections: [
      {
        headingEn: 'Charleston campus, five academic schools, and Cadet vs. civilian pathways',
        bodyEn:
          'Founded in **1842** on a **300-acre** campus at **171 Moultrie Street, Charleston, South Carolina 29409** (27 Romanesque-style buildings arranged around a 10-acre parade ground), **The Citadel** is a public military college serving both residential cadets and civilian evening/online learners. It reports an **11:1 student-to-faculty ratio** and **31 undergraduate majors** plus **57 minors**, with pre-health and pre-law (within political science) tracks.\n\n- **Five schools & Krause leadership unit:** Its academic departments (listed as sixteen departments across five schools on Schools and Departments) comprise the **Tommy & Victoria Baker School of Business** (Accounting & Finance; Management & Entrepreneurship; Marketing, Supply Chain Management & Economics), **School of Engineering** (Civil, Environmental & Construction; Electrical & Computer; Engineering Leadership & Program Management; Mechanical), **School of Humanities and Social Sciences** (Criminal Justice; English, Fine Arts & Communications; History; Intelligence & Security Studies; Modern Languages, Literatures & Cultures; Political Science; Psychology), **Swain Family School of Science and Mathematics** (Biology; Chemistry; Cyber and Computer Sciences; Health and Human Performance; Mathematical Sciences; Physics; Swain Department of Nursing), **Zucker Family School of Education**, and the **Krause School of Leadership and Ethics**.\n- **No mandatory military service:** Roughly **2,300 cadets** from about **45 states and a dozen countries** train under a structured cadet schedule and honor code in the **South Carolina Corps of Cadets**. Approximately **one-third** of each graduating class earns a U.S. Armed Forces commission via ROTC, while military service after graduation is not required.',
        sourceUrls: [
          'https://www.citadel.edu/about-the-citadel/',
          'https://www.citadel.edu/schools-and-departments/',
          'https://www.citadel.edu/admissions/',
        ],
      },
      {
        headingEn: 'Undergraduate Corps, veteran pathways, and The Citadel Graduate College',
        bodyEn:
          'Prospective students apply through distinct admissions tracks depending on whether they seek the residential cadet experience, veteran/active-duty enrollment, undergraduate degree completion, or postgraduate study.\n\n- **Corps of Cadets & veteran undergraduate routes:** First-year, transfer, and re-admitted cadet applicants apply to the South Carolina Corps of Cadets, while active-duty service members and veterans may enroll through dedicated Active Duty, Non-Cadet Veteran Day Student, and Degree Completion Veteran pathways alongside the Citadel Success Institute (CSI).\n- **The Citadel Graduate College (CGC):** Serving roughly **1,000 civilian students**, CGC delivers **25+ graduate degree programs** with **15+ concentration options**, **9 graduate certificate programs** (10+ across institutional summaries), and **12 undergraduate degree completion programs** in a civilian atmosphere where evening classes typically meet once per week and selected programs run **100% online**. Ninety-five percent of CGC faculty hold a Ph.D. or terminal degree in their discipline.\n\nThis guide provides general educational information, not legal, military, or immigration advice — confirm current undergraduate, graduate, and international admission requirements, tuition, and visa sponsorship rules directly on citadel.edu.',
        sourceUrls: [
          'https://www.citadel.edu/about-the-citadel/',
          'https://www.citadel.edu/admissions/',
          'https://www.citadel.edu/graduatecollege/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are cadets at The Citadel required to serve in the U.S. military after graduation?',
        answerEn:
          'No. The Citadel states that members of the South Carolina Corps of Cadets are not required to serve in the military after graduation, although approximately one-third of each graduating class earns a commission as an officer through ROTC.',
        sourceUrls: [
          'https://www.citadel.edu/about-the-citadel/',
          'https://www.citadel.edu/admissions/',
        ],
      },
      {
        questionEn: 'Can civilian students attend The Citadel without joining the Corps of Cadets?',
        answerEn:
          'Yes. The Citadel Graduate College enrolls roughly 1,000 civilian students in 25+ graduate degree programs, graduate certificates, and 12 undergraduate degree completion programs offered in the evening (typically once per week) or 100% online.',
        sourceUrls: [
          'https://www.citadel.edu/about-the-citadel/',
          'https://www.citadel.edu/graduatecollege/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'the-citadel',
      'college-of-charleston',
      'medical-university-of-south-carolina',
    ],
    relatedGuideSlugs: [
      'college-of-charleston-admission-guide',
      'medical-university-of-south-carolina-admission-guide',
    ],
    sources: [
      { label: 'The Citadel — About The Citadel', url: 'https://www.citadel.edu/about-the-citadel/' },
      { label: 'The Citadel — Schools and Departments', url: 'https://www.citadel.edu/schools-and-departments/' },
      { label: 'The Citadel — Admissions Overview', url: 'https://www.citadel.edu/admissions/' },
      { label: 'The Citadel — The Citadel Graduate College', url: 'https://www.citadel.edu/graduatecollege/' },
      { label: 'The Citadel — Academic Affairs', url: 'https://www.citadel.edu/academicaffairs/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'The Citadel Charleston admission guide',
      'South Carolina Corps of Cadets schools majors',
      'The Citadel Graduate College online evening programs',
    ],
  },

  // ── 3. USA — Cincinnati State Technical and Community College ────────────
  {
    slug: 'cincinnati-state-technical-and-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Cincinnati State Technical and Community College Guide',
    descriptionEn:
      'Cincinnati State admission guide: 4 Ohio locations, 4 divisions, 170+ associate/bachelor/certificate programs, 2,400 annual co-ops, and transfer tracks.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Four regional locations',
        value: 'Clifton (Cincinnati), Middletown, Evendale, and Harrison, Ohio — plus online learning options',
      },
      {
        label: 'Academic divisions',
        value: 'Four divisions: Business Technologies, Engineering and Information Technologies, Health and Public Safety, and Humanities and Sciences',
      },
      {
        label: 'Cooperative education',
        value: '2,400 co-op job placements annually with 600+ business and industry partners; average class size of 13 students',
      },
      {
        label: 'Transfer & degree scope',
        value: 'Associate’s, Bachelor’s, and technical certificates (130–170+ catalog offerings) with transfer agreements across 20+ four-year institutions',
      },
    ],
    sections: [
      {
        headingEn: 'Four campuses, four academic divisions, and cooperative education model',
        bodyEn:
          '**Cincinnati State Technical and Community College** has served Southwest Ohio for over 50 years across four locations — **Clifton**, **Middletown**, **Evendale**, and **Harrison** — combining small classes (**13 students** on average) with hands-on workplace learning.\n\n- **Four credit-bearing divisions:** College-credit associate degrees, bachelor’s degrees, and certificates are organized across **Business Technologies** (including culinary studies at the Midwest Culinary Institute), **Engineering and Information Technologies**, **Health and Public Safety**, and **Humanities and Sciences**, spanning **130** headline degree/certificate pathways (**170+** catalog offerings listed on Academics) across Business, Computers, Culinary, Education & Services, Engineering, Environment, Health & Wellness, Multimedia & Design, Public Safety, and Transportation.\n- **Co-op & workforce scale:** Cincinnati State operates one of the largest cooperative education programs among U.S. two-year colleges, generating **2,400 co-op placements** annually with more than **600 business and industry partners**, alongside custom workforce training delivered for **150+ area businesses**.',
        sourceUrls: [
          'https://www.cincinnatistate.edu/about-cincinnati-state/',
          'https://www.cincinnatistate.edu/academics/',
        ],
      },
      {
        headingEn: 'Admissions categories, transfer articulations, and financial aid tools',
        bodyEn:
          'Admissions and Financial Aid are coordinated through Cincinnati State’s online enrollment portal, with dedicated tracks tailored to each student’s background and transfer goals.\n\n- **Applicant pathways:** Separate admissions guidance is provided for **New Students**, **Transfer**, **Returning**, **Visiting**, **College Credit Plus (CCP)** high school learners, **Career Tech**, **Military & Veteran**, **Permanent Resident / Refugee / Asylee / DACA**, and **International** applicants.\n- **Four-year transfer pathways:** Cincinnati State maintains transfer agreements with **more than 20 four-year institutions** (and hundreds of regional course articulations) so students can complete an associate degree before transferring to a bachelor’s university. Applicants can estimate expenses using the college’s Net Price Calculator and verify Ohio tuition residency guidelines via the Bursar Office.\n\nThis guide provides general educational information, not legal, financial, or immigration advice — confirm current admission steps, residency classifications, tuition rates, and international F-1 deadlines directly on cincinnatistate.edu.',
        sourceUrls: [
          'https://www.cincinnatistate.edu/about-cincinnati-state/',
          'https://www.cincinnatistate.edu/admissions-aid/',
          'https://www.cincinnatistate.edu/academics/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Cincinnati State offer bachelor’s degrees as well as associate degrees?',
        answerEn:
          'Yes. Cincinnati State awards Associate’s degrees, Bachelor’s degrees, and technical certificates across its four academic divisions and also maintains transfer agreements with more than 20 four-year institutions.',
        sourceUrls: [
          'https://www.cincinnatistate.edu/about-cincinnati-state/',
          'https://www.cincinnatistate.edu/academics/',
        ],
      },
      {
        questionEn: 'How extensive is the cooperative education program at Cincinnati State?',
        answerEn:
          'Cincinnati State reports 2,400 co-op job placements each year in partnership with over 600 business and industry employers, alongside custom workforce training for more than 150 area businesses.',
        sourceUrls: ['https://www.cincinnatistate.edu/about-cincinnati-state/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'cincinnati-state-technical-and-community-college',
      'university-of-cincinnati',
      'art-academy-of-cincinnati',
    ],
    relatedGuideSlugs: [
      'university-of-cincinnati-admission-guide',
      'art-academy-of-cincinnati-admission-guide',
    ],
    sources: [
      { label: 'Cincinnati State — About Cincinnati State', url: 'https://www.cincinnatistate.edu/about-cincinnati-state/' },
      { label: 'Cincinnati State — Admissions & Financial Aid', url: 'https://www.cincinnatistate.edu/admissions-aid/' },
      { label: 'Cincinnati State — Academics & Divisions', url: 'https://www.cincinnatistate.edu/academics/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Cincinnati State Technical and Community College admission',
      'Cincinnati State co-op placements Ohio campuses',
      'Cincinnati State transfer agreements bachelor associate degrees',
    ],
  },

  // ── 4. USA — Art Academy of Cincinnati ───────────────────────────────────
  {
    slug: 'art-academy-of-cincinnati-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Art Academy of Cincinnati (AAC) Admission Guide',
    descriptionEn:
      'Art Academy of Cincinnati admission guide: BFA, AS Graphic Design & MAAE degrees, 8–15 piece SlideRoom portfolio, test-optional 2.5 GPA rule, deadlines.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campus & accreditation',
        value: 'Founded in 1869 (NASAD charter member since 1948); Over-the-Rhine campus at 1212 Jackson Street, Cincinnati, OH 45202 with 24-hour access to 100+ studios',
      },
      {
        label: 'Degrees & scale',
        value: 'BFA (9 majors), Associate of Science in Graphic Design, and summer MA in Art Education (MAAE); 8:1 student-to-faculty ratio; 259 total enrollment (2023)',
      },
      {
        label: 'Portfolio & application',
        value: 'AAC App or Common App + portfolio of 8–15 original works via SlideRoom, in-person appointment, National Portfolio Day, or virtual counselor review',
      },
      {
        label: 'GPA & test-optional policy',
        value: '2.5 unweighted high school GPA (test-optional; ACT 22+ or SAT 1060+ if below 2.5); 3.0 UG GPA for MAAE; final HS transcripts due July 1 (Fall) / Dec 1 (Spring)',
      },
    ],
    sections: [
      {
        headingEn: 'Over-the-Rhine studio campus, NASAD heritage, and visual arts degrees',
        bodyEn:
          'Tracing its origins to the **1869** McMicken School of Drawing and Design, becoming a charter member of the **National Association of Schools of Art and Design (NASAD)** in **1948**, and operating as an independent private not-for-profit college since **1998**, the **Art Academy of Cincinnati (AAC)** sits at **1212 Jackson Street, Cincinnati, Ohio 45202** in the Over-the-Rhine arts district. Its LEED-certified building provides **24-hour access to over 100 student studio spaces**, serving an enrollment that grew from 183 (2019) to **259 in 2023** (~190 undergraduate and 8 graduate students cited on About AAC) with an **8:1 student-to-faculty ratio**.\n\n- **Degree programs:** AAC awards the **Bachelor of Fine Arts (BFA)** across **Creative Writing**, **Design**, **Digital Arts**, **Animation**, **Illustration**, **Painting & Drawing**, **Photography**, **Print Media**, and **Sculpture** (with all majors available as minors), the two-year **Associate of Science in Graphic Design**, and a studio-centered summer **Master of Arts in Art Education (MAAE)** built for working artists and educators.\n- **Published entrance scholarships & outcomes:** AAC states that **100%** of incoming students receive an entrance scholarship and reports a **33%** acceptance rate for its BFA programs.',
        sourceUrls: [
          'https://www.artacademy.edu/about-aac/',
          'https://www.artacademy.edu/admissions/',
          'https://www.artacademy.edu/admissions/how-to-apply/',
        ],
      },
      {
        headingEn: 'Portfolio requirements, test-optional GPA rules, and international applicants',
        bodyEn:
          'Undergraduate and graduate applicants apply via the **AAC App** or **Common App** and undergo holistic review of academic achievement, artistic potential, and creative portfolio.\n\n- **8–15 work portfolio:** Submit **8–15 original works** of art, design, or creative writing via **SlideRoom**, an **in-person appointment**, a **National Portfolio Day** event, or a **virtual counselor meeting**. When submitting online, sketchbook or journal pages should occupy no more than two portfolio slots.\n- **GPA, SAT/ACT, and transcript deadlines:** First-year applicants are expected to hold at least a **2.5 unweighted cumulative high school GPA** (4.0 scale); AAC is **test-optional** for students meeting that threshold. Applicants with an unweighted GPA below 2.5 may still be considered by submitting an **ACT composite score of 22+** or **SAT total score of 1060+**. Official high school transcripts with graduation date and final GPA are due **July 1** (Fall) and **December 1** (Spring), along with official college, **AP**, **College Credit Plus (CCP)**, Dual Credit, or **IB** scores for credit transfer. Graduate (Master of Arts in Art Education) entry requires a **3.0 cumulative undergraduate GPA**.\n- **International & DACA applicants:** International candidates submit English-translated academic materials, passport or visa copies, financial documentation, and an **English Language Proficiency assessment** alongside the portfolio and application. AAC classifies DACA and undocumented students as domestic applicants.\n\nThis guide provides general educational information, not legal or immigration advice — confirm current tuition, portfolio guidelines, international English test minimums, and F-1 documentation directly on artacademy.edu.',
        sourceUrls: [
          'https://www.artacademy.edu/admissions/how-to-apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Art Academy of Cincinnati require SAT or ACT scores?',
        answerEn:
          'AAC is test-optional for undergraduate applicants who meet the minimum 2.5 unweighted high school GPA (4.0 scale). Applicants whose unweighted GPA is below 2.5 may still be considered by submitting an ACT composite of 22+ or SAT total of 1060+.',
        sourceUrls: ['https://www.artacademy.edu/admissions/how-to-apply/'],
      },
      {
        questionEn: 'How many pieces are required in an Art Academy of Cincinnati portfolio?',
        answerEn:
          'Both undergraduate and graduate applicants submit 8–15 original works of artwork, design, or creative writing via SlideRoom, in-person review, National Portfolio Day, or virtual appointment (with at most two slots used for sketchbook pages online).',
        sourceUrls: ['https://www.artacademy.edu/admissions/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ap-exams', 'international-baccalaureate'],
    relatedCollegeSlugs: [
      'art-academy-of-cincinnati',
      'university-of-cincinnati',
      'cincinnati-state-technical-and-community-college',
    ],
    relatedGuideSlugs: [
      'university-of-cincinnati-admission-guide',
      'cincinnati-state-technical-and-community-college-admission-guide',
    ],
    sources: [
      { label: 'Art Academy of Cincinnati — About AAC & History', url: 'https://www.artacademy.edu/about-aac/' },
      { label: 'Art Academy of Cincinnati — Admissions Overview', url: 'https://www.artacademy.edu/admissions/' },
      { label: 'Art Academy of Cincinnati — How to Apply', url: 'https://www.artacademy.edu/admissions/how-to-apply/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Art Academy of Cincinnati admission guide',
      'AAC BFA portfolio SlideRoom requirements',
      'Art Academy of Cincinnati test optional GPA SAT ACT',
    ],
  },

  // ── 5. USA — Pellissippi State Community College, Knoxville ──────────────
  {
    slug: 'pellissippi-state-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Pellissippi State Community College Admission Guide',
    descriptionEn:
      'Pellissippi State Knoxville admission guide: 4 campuses, 6 schools, A.A./A.S./A.A.S. degrees, Rocky Top Transfer, ESOL, and international admissions.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Four Knoxville-area campuses',
        value: 'Hardin Valley, Blount County, Magnolia Avenue, and Strawberry Plains campuses plus Online delivery',
      },
      {
        label: 'Degree & certificate types',
        value: 'Associate of Arts (A.A.), Associate of Fine Arts (A.F.A.), Associate of Science (A.S.), Associate of Science in Teaching (A.S.T.), A.A.S., and Certificates',
      },
      {
        label: 'Academic schools',
        value: 'Business; Communication, Arts & Media Technologies; Sciences & Nursing; Social Sciences, Education & Human Services; STEM; Academic Advancement',
      },
      {
        label: 'Career placement & transfer',
        value: 'Approximately 80% graduate placement rate reported for Career Programs; Rocky Top Transfer, Prior Learning Assessment, Dual Enrollment, and ESOL support',
      },
    ],
    sections: [
      {
        headingEn: 'Greater Knoxville campuses, six schools, and associate/certificate awards',
        bodyEn:
          '**Pellissippi State Community College** serves Knoxville and surrounding communities across four physical locations — **Hardin Valley**, **Blount County**, **Magnolia Avenue**, and **Strawberry Plains** — alongside **Online** coursework and Tennessee Board of Regents (TN eCampus) options.\n\n- **Academic schools:** Programs are organized into the **School of Business**, **School of Communication, Arts and Media Technologies**, **School of Sciences and Nursing**, **School of Social Sciences, Education and Human Services**, **School of Technology, Engineering and Mathematics**, and **School of Academic Advancement**.\n- **Credentials & career outcomes:** Students earn **Associate of Arts (A.A.)**, **Associate of Fine Arts (A.F.A.)**, **Associate of Science (A.S.)**, **Associate of Science in Teaching (A.S.T.)**, **Associate of Applied Science (A.A.S.)**, and short-term **Certificates** designed for workforce entry or four-year university transfer. Pellissippi State reports an approximate **80% placement rate** for graduates of its Career Programs.',
        sourceUrls: [
          'https://www.pstcc.edu/about/',
          'https://www.pstcc.edu/academics/',
        ],
      },
      {
        headingEn: 'Start Strong Center enrollment checklist, transfer pathways, and international entry',
        bodyEn:
          'New students start with the online application and follow the **Start Strong Center** enrollment checklist covering admissions, advising, financial aid, records, and orientation.\n\n- **Domestic & transfer pathways:** Admissions workflows support first-time students, **Adult Learners**, **Dual Enrollment** high schoolers, **Prior Learning Assessment (PLA)** candidates, and university transfer students — including the **Rocky Top Transfer** pathway and **Transfer Hub** — alongside citizenship verification, residency classification, and entrance testing where applicable.\n- **International admissions & ESOL:** International applicants follow Pellissippi State’s dedicated **International Admissions** and **Credential Evaluation** procedures, with **English for Speakers of Other Languages (ESOL)** courses available to support academic readiness.\n\nThis guide provides general educational information, not legal or immigration advice — confirm current application deadlines, Tennessee residency/financial-aid eligibility, placement testing, and F-1 documentation directly on pstcc.edu.',
        sourceUrls: [
          'https://www.pstcc.edu/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degrees and certificates can students earn at Pellissippi State?',
        answerEn:
          'Pellissippi State awards Associate of Arts (A.A.), Associate of Fine Arts (A.F.A.), Associate of Science (A.S.), Associate of Science in Teaching (A.S.T.), Associate of Applied Science (A.A.S.), and short-term workforce Certificates across six academic schools.',
        sourceUrls: [
          'https://www.pstcc.edu/about/',
          'https://www.pstcc.edu/academics/',
        ],
      },
      {
        questionEn: 'What university transfer resources does Pellissippi State list under Admissions?',
        answerEn:
          'Pellissippi State’s Admissions section lists the Rocky Top Transfer pathway and Transfer Hub alongside A.A., A.S., and A.S.T. degree pathways; confirm current course articulation requirements directly with Pellissippi State advising.',
        sourceUrls: [
          'https://www.pstcc.edu/admissions/',
          'https://www.pstcc.edu/academics/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'pellissippi-state-community-college',
      'university-of-tennessee-knoxville',
      'south-college-knoxville',
    ],
    relatedGuideSlugs: [
      'university-of-tennessee-knoxville-admission-guide',
      'south-college-knoxville-admission-guide',
    ],
    sources: [
      { label: 'Pellissippi State — About the College', url: 'https://www.pstcc.edu/about/' },
      { label: 'Pellissippi State — Admissions Getting Started', url: 'https://www.pstcc.edu/admissions/' },
      { label: 'Pellissippi State — Academics & Schools', url: 'https://www.pstcc.edu/academics/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Pellissippi State Community College admission guide',
      'Pellissippi State Knoxville campuses Rocky Top Transfer',
      'PSTCC associate degrees international admissions',
    ],
  },

  // ── 6. USA — South College, Knoxville ────────────────────────────────────
  {
    slug: 'south-college-knoxville-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'South College Knoxville Admission Guide',
    descriptionEn:
      'South College Knoxville admission guide: 150+ health, business, computing & doctoral programs, quarter intakes, USD 50–95 fees, TOEFL 80 iBT & NACES.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founding & Knoxville sites',
        value: 'Founded in 1882; Knoxville locations at 3904 Lonas Drive and 400 Goody’s Lane plus multi-city campuses, Online, and Competency-Based Education (CBE)',
      },
      {
        label: 'Academic calendar',
        value: 'Quarter system with four standard annual start periods: September/October, January, April, and June',
      },
      {
        label: 'Application fees',
        value: 'USD 50 (most programs), USD 60 (Doctor of Pharmacy, Doctor of Physical Therapy, and international graduate), USD 95 (Physician Assistant)',
      },
      {
        label: 'International benchmarks',
        value: 'Submit all documents 30 days prior to term registration; TOEFL 80 iBT / 550 PBT / 213 CBT (unless exempt), SAT/ACT or entrance test, and NACES evaluation',
      },
    ],
    sections: [
      {
        headingEn: 'Knoxville headquarters, quarter calendar, and professional degree divisions',
        bodyEn:
          'Founded in **1882**, **South College** is a private multi-campus university anchored in **Knoxville, Tennessee** (**3904 Lonas Drive, Knoxville, TN 37909** and **400 Goody’s Lane, Knoxville, TN 37922**) with regional campuses in Asheville, Nashville, Atlanta, Orlando, Pittsburgh, Indianapolis, Dallas, Marietta, and Columbus, plus **Online** and **Competency-Based Education (CBE)** tracks. Instruction follows a **quarter system** starting in **September/October**, **January**, **April**, and **June**.\n\n- **Career-focused academic divisions:** Across **150+ programs and concentrations**, secular divisions span **Business & Technology** (AS, BBA, BS Healthcare Administration, MBA, MHA, MS Accounting/HR, DBA), **Computer Science & Engineering** (AS/BS Computer Science, Cybersecurity, IT, Electrical Engineering Technology), **Health Sciences & Clinical Doctorates** (Nursing ASN/BSN/MSN/DNP/DNAP, Doctor of Pharmacy, Doctor of Physical Therapy, Doctor of Occupational Therapy, MHS Physician Assistant Studies, Doctor of Medical Science, Dental Hygiene, Imaging Science, Respiratory Therapy, Surgical Technology, MPH, MS Speech-Language Pathology), **Education** (AS/BS Teaching, MEd, EdS, EdD), **Legal Studies** (Criminal Justice, Paralegal, Legal Studies), and **Psychology** (AS, BS, MS).\n- **Campus availability notice:** South College notes that programs, credential levels, and scheduling options vary by campus and that not all online programs are authorized for residents of every U.S. state.',
        sourceUrls: [
          'https://www.south.edu/about/',
          'https://www.south.edu/admissions/',
          'https://www.south.edu/programs-matrix/',
        ],
      },
      {
        headingEn: 'Domestic, transfer, dual enrollment, and international admission requirements',
        bodyEn:
          'Applicants apply online or through South College Admissions, paying a non-refundable application fee of **USD 50** for most programs, **USD 60** for Doctor of Pharmacy (**PharmD**) and Doctor of Physical Therapy (**DPT**), and **USD 95** for Physician Assistant (**MHS PA**) applications (with Tennessee Promise, South College Promise, Tennessee Reconnect, and Yellow Ribbon funding available to qualifying domestic learners).\n\n- **Transfer & dual enrollment:** Undergraduate transfer general admission requires high school graduation or a **GED** plus at least **23 quarter hours** or **15 semester hours** from an accredited college with a minimum **2.0 cumulative GPA**. High school dual enrollment requires a minimum **2.5 high school GPA**, official high school transcript, and written approval from both a school administrator and parent/guardian.\n- **International applicants (30-day rule):** Non-U.S. citizens (and applicants from U.S. territories where secondary instruction was not in English) must submit all undergraduate general admission documents at least **30 days before term registration**, including the application fee (**USD 50** undergraduate / **USD 60** graduate), official **TOEFL** scores (**80 iBT**, **550 PBT**, or **213 CBT**; waived for current F-1 transfers from U.S. institutions or qualifying U.S. coursework), official **SAT**, **ACT**, or South College entrance examination scores for undergraduate entry, native-language academic records, and a certified English translation with a **NACES** member equivalency evaluation (such as WES, The Evaluation Company, IEE, Joseph Silny & Associates, or Evaluation Service, Inc.).\n\nThis guide provides general educational information, not legal, financial, or immigration advice — verify campus-specific clinical prerequisites, state online authorization, tuition, and F-1 documentation directly on south.edu.',
        sourceUrls: [
          'https://www.south.edu/admissions/',
          'https://www.south.edu/admissions/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the application fees and intake quarters at South College?',
        answerEn:
          'South College runs on a quarter calendar starting in September/October, January, April, and June. Standard application fees are USD 50 for most programs (and international undergraduate), USD 60 for PharmD, DPT, and international graduate applications, and USD 95 for Physician Assistant programs.',
        sourceUrls: [
          'https://www.south.edu/admissions/',
          'https://www.south.edu/admissions/international-students/',
        ],
      },
      {
        questionEn: 'What English proficiency and credential evaluations do international applicants need at South College?',
        answerEn:
          'International applicants must submit all documents 30 days prior to term registration, including official TOEFL scores of at least 80 iBT (550 PBT or 213 CBT) unless exempted by U.S. coursework or F-1 transfer, SAT/ACT or a college entrance exam for undergraduate general admission, and a NACES-certified English translation and equivalency evaluation.',
        sourceUrls: ['https://www.south.edu/admissions/international-students/'],
      },
    ],
    relatedExamSlugs: ['toefl', 'sat', 'act', 'ged'],
    relatedCollegeSlugs: [
      'south-college-knoxville',
      'university-of-tennessee-knoxville',
      'pellissippi-state-community-college',
    ],
    relatedGuideSlugs: [
      'university-of-tennessee-knoxville-admission-guide',
      'pellissippi-state-community-college-admission-guide',
    ],
    sources: [
      { label: 'South College — About South College & Program Divisions', url: 'https://www.south.edu/about/' },
      { label: 'South College — Admissions, Fees & Quarter Calendar', url: 'https://www.south.edu/admissions/' },
      { label: 'South College — International Student Admission Requirements', url: 'https://www.south.edu/admissions/international-students/' },
      { label: 'South College — Campus Locations & Programs Matrix', url: 'https://www.south.edu/programs-matrix/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'South College Knoxville admission guide',
      'South College TOEFL 80 iBT NACES international requirements',
      'South College PharmD DPT PA quarter calendar fees',
    ],
  },

  // ── 7. USA — College for Creative Studies (CCS), Detroit ─────────────────
  {
    slug: 'college-for-creative-studies-detroit-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'College for Creative Studies (CCS) Detroit Admission Guide',
    descriptionEn:
      'CCS Detroit admission guide: test-blind BFA/BA/BDes & MFA/MA/MPS degrees, SlideRoom portfolio, 2026–27 tuition (USD 55,950 UG / 58,440 Grad), April 1.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Midtown Detroit campus',
        value: 'Founded in 1906; 201 E. Kirby, Detroit, MI 48202 (next to the Detroit Institute of Arts); Fall 2026 enrollment: 1,123 UG + 70 Grad; 9:1 UG / 4:1 Grad ratios',
      },
      {
        label: 'Test-blind & portfolio',
        value: 'Free CCS native portal or Common App; strictly test-blind for SAT/ACT; 5–12 piece SlideRoom portfolio (USD 10 fee; free informal review option); GED accepted',
      },
      {
        label: '2026–27 published tuition',
        value: 'Undergraduate USD 55,950/yr (+ USD 1,420 avg required fees); Graduate USD 58,440/yr (+ USD 1,400 avg fees); identical tuition for domestic & international students',
      },
      {
        label: 'Key deadlines & English scores',
        value: 'UG Fall: Dec 1 EA / Feb 1 RD / Apr 1 Rolling (final intl deadline Apr 1); Grad: Jan 15 Priority / Feb 15 General; Grad English: TOEFL 80 (code 1035), IELTS 6.5, DET 110, PTE 56',
      },
    ],
    sections: [
      {
        headingEn: 'Midtown Detroit art & design degrees and 2026–2027 published costs',
        bodyEn:
          'Founded in **1906** as the Detroit Society of Arts and Crafts in **Midtown Detroit** (**201 E. Kirby, Detroit, MI 48202**, adjacent to the Detroit Institute of Arts), the **College for Creative Studies (CCS)** is a private nonprofit art and design college accredited by the Higher Learning Commission. Fall 2026 enrollment stands at **1,123 undergraduates** (**9:1** student-to-faculty ratio) and **70 graduate students** (**4:1** ratio, **42% international**).\n\n- **Undergraduate & graduate degrees:** CCS awards **BFA** degrees (120–121 credits: 75 studio + 46 general studies), reduced-credit **3-year BA** degrees (**90 credits** in Business for Creative Industries and Fashion Business Management), **BDes** transfer pathways, **MFA** (2-year, 60 credits), **MA** (30–36 credits), and a fully online 18-month **MPS in UX Design** (30 credits), spanning Transportation Design, Product Design, Illustration, Entertainment Arts, Animation, Film, Game Design, Communication Design, Fashion, Interior Design, Photography, Studio Art & Craft, Human-Centered Robotics, Color & Materials Design, Design for Sustainability, and UX Design.\n- **2026–2027 annual tuition & fees:** CCS charges the exact same tuition to in-state, out-of-state, and international students: **USD 55,950** undergraduate tuition (plus **USD 1,420** average required fees) and **USD 58,440** graduate tuition (plus **USD 1,400** average required fees), with average campus housing at **USD 8,540–8,940** and meal plans **USD 1,450–2,175**.',
        sourceUrls: [
          'https://www.ccsdetroit.edu/about-us/',
          'https://www.ccsdetroit.edu/admissions/choose-your-path/international/',
        ],
      },
      {
        headingEn: 'Test-blind admissions, SlideRoom portfolios, English scores, and international grants',
        bodyEn:
          'Applicants apply free through the **CCS native portal** (or **Common App** for undergraduate study), submitting transcripts (official **GED** results accepted in place of a high school transcript) and creative work via **SlideRoom**.\n\n- **Undergraduate test-blind policy & deadlines:** CCS is strictly **test-blind** for SAT and ACT in admissions and scholarship decisions. Most undergraduate majors require **5–12 portfolio pieces** uploaded to SlideRoom (**USD 10** SlideRoom fee, or a free informal review if unable to upload). Fall deadlines are **December 1** (Early Action), **February 1** (Regular Decision), and **April 1** (Rolling / final international deadline; May 1 deposit); Winter application deadline is **November 1** (November 30 deposit). Transfer applicants with foreign university credits are strongly encouraged to submit a **WES** or **ECE** course-by-course evaluation.\n- **Graduate requirements & English minimums:** Graduate deadlines are **January 15** (Priority), **February 15** (General), and **April 1** (final international visa deadline; May 1 deposit), requiring transcripts, resume/CV, **two recommendation letters** (up to three), and program-specific SlideRoom portfolios/slide decks and statements of purpose. Graduate English minimums are **TOEFL iBT 80** (527 PBT / 197 CBT; ETS code **1035**), **IELTS 6.5**, **Duolingo English Test 110**, **PTE Academic 56**, or **Michigan English Test 58 (B2)** (waivers may be requested when the prior degree was taught in English; undergraduate international applicants submit TOEFL, IELTS, Duolingo, SAT, or ACT unless waived for English-medium schooling).\n- **Automatic international awards:** All admitted students are automatically considered for CCS merit scholarships (requiring a **2.5 cumulative GPA** to renew; 2025/26 international averages were **USD 27,833/yr** BFA and **USD 29,500/yr** graduate), and foreign citizens also receive a **USD 1,500 International Student Grant** in their first enrolled semester each academic year.\n\nThis guide provides general educational information, not legal, financial, or immigration advice — confirm current portfolio rules, annual tuition/fee schedules, scholarship terms, and F-1 visa guidance directly on ccsdetroit.edu.',
        sourceUrls: [
          'https://www.ccsdetroit.edu/admissions/choose-your-path/undergraduate/',
          'https://www.ccsdetroit.edu/admissions/choose-your-path/graduate/',
          'https://www.ccsdetroit.edu/admissions/choose-your-path/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does College for Creative Studies require SAT or ACT scores for undergraduate admission?',
        answerEn:
          'No. CCS is test-blind for general undergraduate admission and scholarships — even if submitted, SAT or ACT scores are not used in general admission decisions (though international applicants may optionally use them alongside TOEFL, IELTS, or Duolingo to satisfy the English language requirement unless waived).',
        sourceUrls: ['https://www.ccsdetroit.edu/admissions/choose-your-path/undergraduate/'],
      },
      {
        questionEn: 'What are the graduate English proficiency minimums and international deadlines at CCS Detroit?',
        answerEn:
          'The final application deadline for international undergraduate and graduate applicants requiring a U.S. visa is April 1 (Graduate Priority is January 15, General February 15). Graduate English minimums are TOEFL iBT 80 (ETS code 1035), IELTS 6.5, Duolingo 110, PTE Academic 56, or MET 58 (B2), with English-medium degree waivers available.',
        sourceUrls: [
          'https://www.ccsdetroit.edu/admissions/choose-your-path/graduate/',
          'https://www.ccsdetroit.edu/admissions/choose-your-path/international/',
        ],
      },
    ],
    relatedExamSlugs: ['ged', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: [
      'college-for-creative-studies',
      'wayne-state-university',
      'wayne-county-community-college-district',
    ],
    relatedGuideSlugs: [
      'wayne-state-university-admission-guide',
      'wayne-county-community-college-district-admission-guide',
    ],
    sources: [
      { label: 'CCS — About Us, Degrees & 2026–2027 Fast Facts', url: 'https://www.ccsdetroit.edu/about-us/' },
      { label: 'CCS — Undergraduate Admissions (Test-Blind, Portfolio & Deadlines)', url: 'https://www.ccsdetroit.edu/admissions/choose-your-path/undergraduate/' },
      { label: 'CCS — Graduate Admissions & English Scores', url: 'https://www.ccsdetroit.edu/admissions/choose-your-path/graduate/' },
      { label: 'CCS — International Admissions & Scholarships', url: 'https://www.ccsdetroit.edu/admissions/choose-your-path/international/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'College for Creative Studies Detroit admission guide',
      'CCS Detroit test blind SlideRoom portfolio tuition 2026',
      'CCS Detroit international scholarships TOEFL 1035',
    ],
  },

  // ── 8. USA — Wayne County Community College District (WCCCD), Detroit ────
  {
    slug: 'wayne-county-community-college-district-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Wayne County Community College District (WCCCD) Guide',
    descriptionEn:
      'WCCCD Detroit admission guide: 6 Michigan campuses, 130+ associate & career programs, ACCUPLACER testing, senior tuition waiver, and international F-1.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Founding & campuses',
        value: 'Established in 1967 by the Michigan Legislature; District HQ at 801 W. Fort Street, Detroit, MI 48226 across 6 campuses + Mary Ellen Stempfle University Center',
      },
      {
        label: 'Programs & credentials',
        value: '130+ stackable Associate of Arts (A.A.), Associate of Science (A.S.), Associate of General Studies (A.G.S.), A.A.S., and certificate programs',
      },
      {
        label: 'Enrollment & placement',
        value: 'Submit admission application, take placement assessment testing (ACCUPLACER) at any of five campuses, meet an advisor, and arrange semester payment',
      },
      {
        label: 'International & adult tracks',
        value: 'Dedicated International Programs & Global Partnership Office (application + affidavit of support); Adult Education GED/HSE prep (age 18+, TABE exam)',
      },
    ],
    sections: [
      {
        headingEn: 'Six Detroit-area campuses and 130+ career and university-transfer pathways',
        bodyEn:
          'Established in **1967** by the Michigan Legislature (opening its first fall classes in 1969 and adopting its current name in 1997), **Wayne County Community College District (WCCCD)** serves Detroit and Wayne County from its district office at **801 W. Fort Street, Detroit, MI 48226** across six campus locations (including Curtis L. Ivery Downtown, Downriver, Eastern, Northwest, and Ted Scott campuses plus the Mary Ellen Stempfle University Center).\n\n- **130+ stackable credentials:** WCCCD offers **Associate of Arts (A.A.)**, **Associate of Science (A.S.)**, **Associate of General Studies (A.G.S.)**, **Associate of Applied Science (A.A.S.)**, and short-term certificates across eight career pathways: **Advanced Manufacturing & Skilled Trades** (Automotive, Aviation Mechanics, CNC, Mechatronics, Robotics, Welding), **Business & Computer Information** (Accounting, Business Analytics, Cybersecurity, CIS Software/Network/Web), **Communications & Language Arts**, **Education & Human Services**, **Health and Wellness Sciences** (Nursing, LPN-to-RN Bridge, Dental Hygiene, Pharmacy Tech, Physical Therapist Assistant, Radiologic & Surgical Technology), **Humanities and Social Sciences**, **Math, Life, Natural & Physical Sciences**, and **Public Safety & First Responders**.',
        sourceUrls: [
          'https://www.wcccd.edu/history-and-profile',
          'https://www.wcccd.edu/academic-and-career-programs',
        ],
      },
      {
        headingEn: 'Steps to enroll, assessment testing, and international student procedures',
        bodyEn:
          'WCCCD outlines a four-step enrollment sequence for new, transfer, returning, veteran, dual-enrollment, guest, and international learners.\n\n- **Domestic enrollment steps:** Prospective students (1) submit the WCCCD admission application, (2) complete placement assessment testing (with **ACCUPLACER** and **Advanced Placement Credit** options listed in Getting Started) at any of five campuses before class registration, (3) consult an academic advisor on degree selection, and (4) arrange tuition and fees via financial aid, scholarships, or a deferred payment plan before the semester deadline. Transfer students submit a transfer evaluation form and prior credentials to the District Records Office (801 W. Fort Street), while WCCCD district residents aged **60+** qualify for space-available tuition waivers (books and supplies excluded). Learners aged **18+** without a high school diploma may enter **Adult Education** (orientation + **TABE** exam) to prepare for a **GED/HSE**.\n- **International students (F-1 & Canadian citizens):** WCCCD serves Canadian citizens, prospective F-1 students outside the U.S., F-1 transfers, and visa change-of-status applicants. Applicants complete the international application and **affidavit of support** forms and submit them with supporting documentation to the **International Programs and Global Partnership Office** (**801 W. Fort Street, Detroit, MI 48226**; IPGP@wcccd.edu), which also administers F-1 reporting, concurrent enrollment, and OPT reporting forms.\n\nThis guide provides general educational information, not legal or immigration advice — verify current semester deadlines, tuition rates, ACCUPLACER placement policies, and F-1 documentation directly on wcccd.edu.',
        sourceUrls: [
          'https://www.wcccd.edu/steps-to-enroll',
          'https://www.wcccd.edu/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the four main steps to enroll at Wayne County Community College District?',
        answerEn:
          'WCCCD’s Steps to Enroll require applicants to (1) apply for admission, (2) complete placement assessment testing at any of five campuses prior to registering for classes, (3) consult with an academic advisor on educational goals and courses, and (4) pay or arrange tuition and fees by the semester deadline.',
        sourceUrls: ['https://www.wcccd.edu/steps-to-enroll'],
      },
      {
        questionEn: 'How do international students apply to WCCCD in Detroit?',
        answerEn:
          'International applicants (including Canadian citizens, overseas F-1 applicants, F-1 transfers, and change-of-status applicants) complete the WCCCD application and affidavit of support forms and submit them with supporting documents to the International Programs and Global Partnership Office at 801 W. Fort Street, Detroit, MI 48226.',
        sourceUrls: [
          'https://www.wcccd.edu/steps-to-enroll',
          'https://www.wcccd.edu/international-students',
        ],
      },
    ],
    relatedExamSlugs: ['accuplacer', 'ap-exams', 'ged'],
    relatedCollegeSlugs: [
      'wayne-county-community-college-district',
      'wayne-state-university',
      'college-for-creative-studies',
    ],
    relatedGuideSlugs: [
      'wayne-state-university-admission-guide',
      'college-for-creative-studies-detroit-admission-guide',
    ],
    sources: [
      { label: 'WCCCD — History & Profile', url: 'https://www.wcccd.edu/history-and-profile' },
      { label: 'WCCCD — Academic and Career Programs (130+ Offerings)', url: 'https://www.wcccd.edu/academic-and-career-programs' },
      { label: 'WCCCD — Steps to Enroll', url: 'https://www.wcccd.edu/steps-to-enroll' },
      { label: 'WCCCD — International Students', url: 'https://www.wcccd.edu/international-students' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'WCCCD Detroit admission guide',
      'Wayne County Community College District steps to enroll',
      'WCCCD international F-1 students ACCUPLACER nursing',
    ],
  },

  // ── 9. USA — University of Tennessee Health Science Center (UTHSC), Memphis
  {
    slug: 'university-of-tennessee-health-science-center-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Tennessee Health Science Center Admission Guide',
    descriptionEn:
      'UTHSC Memphis admission guide: 6 health sciences colleges across 4 Tennessee campuses, ~50 degree & certificate programs, and mandatory CAS portals.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Statewide health system',
        value: 'Memphis campus launched in 1911 (accredited by the Southern Association of Colleges and Schools); 3,100+ students and 1,416+ residents/fellows across Memphis, Knoxville, Chattanooga, and Nashville',
      },
      {
        label: 'Six colleges & scale',
        value: 'Dentistry, Graduate Health Sciences, Health Professions, Medicine, Nursing, and Pharmacy; 4 undergraduate & 30+ graduate/professional degrees (~50 programs)',
      },
      {
        label: 'Central application rule',
        value: 'Every UTHSC program requires applying via its central service (AMCAS, ADEA AADSAS, CASPA, CSDCAS, NursingCAS, OTCAS, PharmCAS, PTCAS, or UniCAS)',
      },
      {
        label: 'Document routing policy',
        value: 'Submit official transcripts and test scores directly to the central application service — sending them directly to UTHSC may delay completion',
      },
    ],
    sections: [
      {
        headingEn: 'Memphis flagship campus, four Tennessee sites, and six health colleges',
        bodyEn:
          'Launched in **Memphis** in **1911** and accredited by the **Southern Association of Colleges and Schools**, the **University of Tennessee Health Science Center (UTHSC)** serves as Tennessee’s statewide public academic health system, educating over **3,100 students** and **1,416+ residents and fellows** across campuses in **Memphis**, **Knoxville** (joined 1963), **Chattanooga** (1974), and **Nashville** (2014). Since 1911, UTHSC has educated nearly **57,000 healthcare professionals**.\n\n- **Six colleges & ~50 programs:** Across **four undergraduate** and **30+ graduate and professional degrees** (nearly **50** programs and professional certificates), instruction spans the **College of Dentistry** (BSDH Dental Hygiene, DDS, specialty residencies), **College of Graduate Health Sciences** (Biomedical Engineering MS/PhD [Joint W/UoM], Biomedical Sciences, Epidemiology, Health Outcomes & Policy Research, Nursing Science PhD, Pharmaceutical Sciences PhD, Pharmacology, Speech & Hearing Science, plus dual MD/PhD, DDS/PhD, DNP/PhD, PharmD/PhD, AuD/PhD), **College of Health Professions** (BSMLS, AuD, MSSLP, MOT/OTD, DPT, MHIIM, MSCLS, MCP, Pathologists’ Assistant), **College of Medicine** (MD, MMS-PA Physician Assistant), **College of Nursing** (BSN, RN-to-BSN, DNP incl. Nurse Anesthesia, PhD), and **College of Pharmacy** (PharmD).\n- **Clinical teaching network:** Core Memphis teaching hospital partners include Regional One Health, Methodist Le Bonheur Healthcare, Le Bonheur Children’s Hospital, Baptist Memorial Health Care, Memphis VA Medical Center, Saint Francis Hospital, and St. Jude Children’s Research Hospital.',
        sourceUrls: [
          'https://www.uthsc.edu/about/',
          'https://www.uthsc.edu/academics/',
          'https://www.uthsc.edu/academics/college-departments.php',
          'https://www.uthsc.edu/admissions/',
          'https://www.uthsc.edu/admissions/apply.php',
        ],
      },
      {
        headingEn: 'Mandatory central application services and document submission rules',
        bodyEn:
          'UTHSC centralizes admission intake through professional **Central Application Services (CAS)** coordinated with the **UTHSC Office of Admissions** (**910 Madison Avenue, Suite 530, Memphis, TN 38163**).\n\n- **Program-to-portal mapping:** Applicants apply through **AMCAS** (MD, MD/PhD), **ADEA AADSAS** (DDS, DDS/PhD), **CASPA** (MMS-PA Physician Assistant), **CSDCAS** (AuD, MSSLP), **NursingCAS** (BSN, DNP, Nursing Science PhD, DNP/PhD, graduate nursing certificates; RN-to-BSN uses the Nursing Application), **OTCAS** (MOT, OTD), **PharmCAS** (PharmD, PharmD/PhD), **PTCAS** (DPT), or **UniCAS** (BSDH, BSMLS, MHIIM, MSCLS, MCP, Pathologists’ Assistant, and Graduate Health Sciences MS/PhD tracks).\n- **Critical transcript & score warning:** UTHSC explicitly instructs applicants to submit **all official transcripts, test scores, and supporting documents directly through the central application service**; sending records directly to UTHSC before admission can prevent an application from being marked complete. UTHSC also participates in the **Southern Regional Education Board (SREB)** Electronic Campus and Academic Common Market.\n\nThis guide provides general educational information, not legal or immigration advice — confirm program-specific admission prerequisites, Tennessee residency rules, international documentation, and deadlines directly on uthsc.edu.',
        sourceUrls: [
          'https://www.uthsc.edu/admissions/',
          'https://www.uthsc.edu/admissions/apply.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should applicants send official transcripts and test scores directly to UTHSC when applying?',
        answerEn:
          'No. UTHSC states that all official transcripts, test scores, and supporting materials must be submitted through the program’s required central application service (such as AMCAS, ADEA AADSAS, NursingCAS, PharmCAS, CASPA, PTCAS, OTCAS, CSDCAS, or UniCAS), as sending them directly to UTHSC may prevent an application from being considered complete.',
        sourceUrls: ['https://www.uthsc.edu/admissions/apply.php'],
      },
      {
        questionEn: 'Which six colleges make up the University of Tennessee Health Science Center?',
        answerEn:
          'UTHSC comprises the Colleges of Dentistry, Graduate Health Sciences, Health Professions, Medicine, Nursing, and Pharmacy, operating across Memphis, Knoxville, Chattanooga, and Nashville.',
        sourceUrls: [
          'https://www.uthsc.edu/about/',
          'https://www.uthsc.edu/academics/college-departments.php',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-tennessee-health-science-center',
      'university-of-memphis',
      'southwest-tennessee-community-college',
    ],
    relatedGuideSlugs: [
      'university-of-memphis-admission-guide',
      'southwest-tennessee-community-college-admission-guide',
    ],
    sources: [
      { label: 'UTHSC — About UTHSC & Statewide Campuses', url: 'https://www.uthsc.edu/about/' },
      { label: 'UTHSC — Academics', url: 'https://www.uthsc.edu/academics/' },
      { label: 'UTHSC — College Departments and Academic Programs', url: 'https://www.uthsc.edu/academics/college-departments.php' },
      { label: 'UTHSC — Admissions Overview', url: 'https://www.uthsc.edu/admissions/' },
      { label: 'UTHSC — Apply to UT Health Science Center (Central Application Services)', url: 'https://www.uthsc.edu/admissions/apply.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UTHSC Memphis admission guide',
      'University of Tennessee Health Science Center AMCAS NursingCAS PharmCAS',
      'UTHSC six colleges programs Tennessee',
    ],
  },

  // ── 10. USA — Southwest Tennessee Community College, Memphis ─────────────
  {
    slug: 'southwest-tennessee-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Southwest Tennessee Community College Admission Guide',
    descriptionEn:
      'Southwest Tennessee Memphis admission guide: Macon Cove & Union Ave campuses, 110+ programs, 2-for-1 stacked credentials, PLA, and Tennessee Transfer.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Memphis TBR campuses',
        value: 'Tennessee Board of Regents institution serving Memphis from Macon Cove (5983 Macon Cove, Memphis, TN 38134) and Union Avenue campuses',
      },
      {
        label: 'Programs & stacked model',
        value: '110+ programs of study and 150+ credentials (on-campus, online, hybrid) with a “2-for-1” embedded certificate-to-degree pathway',
      },
      {
        label: 'Academic pathways',
        value: 'Business & Technologies, Health & Natural Sciences, Humanities/Social Sciences/Mathematics, Career Certificates, and Tennessee Transfer Pathways',
      },
      {
        label: 'Credit & aid supports',
        value: 'Prior Learning Assessment (PLA) for work/military experience; Tennessee Promise, Tennessee Reconnect, Dual Enrollment, and International Student checklists',
      },
    ],
    sections: [
      {
        headingEn: 'Memphis campuses, 110+ programs, and stacked 2-for-1 credential design',
        bodyEn:
          '**Southwest Tennessee Community College** is a **Tennessee Board of Regents** public institution serving Greater Memphis from its **Macon Cove Campus** (**5983 Macon Cove, Memphis, TN 38134**) and **Union Avenue Campus**, alongside online and hybrid instruction.\n\n- **110+ programs & 150+ credentials:** Pathways span **Business and Technologies**, **Health and Natural Sciences**, **Humanities, Social Sciences and Mathematics**, **Career Pathways Certificates**, and **Tennessee Transfer Pathways** designed for four-year university transfer.\n- **“2-for-1” stacked pathways & PLA:** Many degree programs embed industry-recognized technical certificates directly into associate degrees so students earn career credentials along the way (with Bronze, Silver, and Gold milestone pins recognizing dual-enrollment, certificate, and degree achievements). Learners with workplace or military training can also pursue college credit through **Prior Learning Assessment (PLA)**.',
        sourceUrls: [
          'https://www.southwest.tn.edu/academics/',
          'https://www.southwest.tn.edu/admissions/',
        ],
      },
      {
        headingEn: 'Admissions checklists, transfer tracks, and international enrollment',
        bodyEn:
          'Applicants begin online through **Southwest Admissions** (**Slate / PAWS**) and coordinate enrollment documents with the **Office of Admissions and Records** at either the Macon Cove Campus (Farris Building, Room 2140) or Union Avenue Campus (M Building, Room 110).\n\n- **Student-type checklists:** Dedicated checklists guide **First-Time Freshman**, **Transfer**, **Dual Enrollment**, **Returning**, and **International** students through transcript submission, citizenship and eligibility verification, test-score interpretation, academic advising, and New Student Orientation.\n- **Tennessee financial aid pathways:** Eligible domestic Tennessee residents can combine federal financial aid and supplemental college scholarships with **Tennessee Promise** and **Tennessee Reconnect** funding programs.\n\nThis guide provides general educational information, not legal, financial, or immigration advice — confirm current semester deadlines, tuition schedules, placement score guidelines, and F-1 documentation directly on southwest.tn.edu.',
        sourceUrls: [
          'https://www.southwest.tn.edu/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Southwest Tennessee Community College’s “2-for-1” model?',
        answerEn:
          'Southwest’s “2-for-1” model embeds industry-recognized technical certificates directly into associate degree pathways across its 110+ programs of study, allowing students to earn stackable workforce credentials while progressing toward a degree or university transfer.',
        sourceUrls: ['https://www.southwest.tn.edu/academics/'],
      },
      {
        questionEn: 'Can working adults earn credit for prior experience at Southwest Tennessee Community College?',
        answerEn:
          'Yes. Southwest offers Prior Learning Assessment (PLA) enabling students with prior work experience, military training, or documented prior learning to seek college credit toward a certificate or degree.',
        sourceUrls: ['https://www.southwest.tn.edu/academics/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'southwest-tennessee-community-college',
      'university-of-memphis',
      'university-of-tennessee-health-science-center',
    ],
    relatedGuideSlugs: [
      'university-of-memphis-admission-guide',
      'university-of-tennessee-health-science-center-admission-guide',
    ],
    sources: [
      { label: 'Southwest Tennessee Community College — Admissions', url: 'https://www.southwest.tn.edu/admissions/' },
      { label: 'Southwest Tennessee Community College — Academics & Pathways', url: 'https://www.southwest.tn.edu/academics/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Southwest Tennessee Community College admission guide',
      'Southwest Tennessee Memphis Macon Cove Union Avenue',
      'Southwest Tennessee 2-for-1 stacked credentials PLA',
    ],
  },

  // ── 11. EAST & SE ASIA — Technological University of the Philippines (TUP) ─
  // (Note: Far Eastern University Manila pairs canonically to existing
  //  `far-eastern-university-feu-admission-guide` via applyWave25BExistingGuideLinks below!)
  {
    slug: 'technological-university-of-the-philippines-manila-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Technological University of the Philippines (TUP) Guide',
    descriptionEn:
      'TUP Manila admission guide: 6 engineering & technology colleges, TUPGPAT graduate exam (PHP 900/1,050), foreign student USD fees, and 9(f) visa steps.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'History & Manila campus',
        value: 'Founded in 1901 (Manila Trade School under Act No. 74; university status via PD No. 1518); Ermita, Manila campus along Ayala Blvd & San Marcelino St',
      },
      {
        label: 'Six academic colleges',
        value: 'Engineering, Industrial Technology, Architecture & Fine Arts, Science, Industrial Education, and Management & Multidisciplinary Studies (+ ETEEAP)',
      },
      {
        label: 'Graduate TUPGPAT fees',
        value: 'Initial document evaluation at Office of Graduate Program (2/F CAP Bldg), followed by TUPGPAT exam fee of PHP 900 (Master’s) or PHP 1,050 (Doctoral)',
      },
      {
        label: 'Foreign student schedule',
        value: 'Entrance exam USD 50 (UG) / 75 (Master’s) / 100 (Doctoral); Foreign Student Fee USD 250 / 300 / 350 per semester; 9(f) Student Visa via OSA',
      },
    ],
    sections: [
      {
        headingEn: '1901 technological heritage, Ermita campus, and six academic colleges',
        bodyEn:
          'Tracing its founding to the **1901** Manila Trade School under Act No. 74 (later the Philippine School of Arts and Trades in 1910, relocated in **1916** to its **36,000-square-meter** main campus in **Ermita, Manila** along Ayala Boulevard and Calle San Marcelino, converted to PCAT under RA No. 2237 in 1959, and elevated to a state university under **Presidential Decree No. 1518**), the **Technological University of the Philippines (TUP)** is mandated to provide advanced vocational, technical, industrial, technological, and professional education leading to certificates, diplomas, and degrees.\n\n- **Six TUP colleges:** Instruction is organized across the **College of Engineering**, **College of Industrial Technology**, **College of Architecture & Fine Arts**, **College of Science**, **College of Industrial Education**, and **College of Management and Multidisciplinary Studies**, alongside the **Expanded Tertiary Education Equivalency and Accreditation Program (ETEEAP)**.',
        sourceUrls: [
          'https://www.tup.edu.ph/page/about',
          'https://www.tup.edu.ph/pages/about/tup-mandate',
          'https://www.tup.edu.ph/pages/about/vision-mission-core-values-strategic-goals',
        ],
      },
      {
        headingEn: 'Graduate TUPGPAT workflow, foreign student fees, and 9(f) visa procedures',
        bodyEn:
          'TUP publishes separate admission workflows for graduate candidates and international students through its Ermita, Manila offices.\n\n- **Graduate admission & TUPGPAT:** Applicants submit a long brown envelope to the **Director, Graduate Program** (Ayala Blvd., Ermita, Manila 1000) containing the accomplished TUP Graduate Application Form, a **100+ word statement essay** written on the reverse of the form, certified true copy of the **Transcript of Records**, **two sealed recommendation letters**, three passport-size ID photos, and (for foreign applicants) a Certificate of English proficiency as a second language. Candidates clearing initial evaluation obtain the **TUP Graduate Program Admission Test (TUPGPAT)** form at the Office of Graduate Program (2/F CAP Building), pay **PHP 900.00** (Master’s) or **PHP 1,050.00** (Doctoral) at the cashier, and schedule and sit the examination at the Guidance Office (G/F CLA Building).\n- **Foreign student admission, fees & 9(f) Student Visa:** Foreign applicants first submit high school records and diploma (undergraduate) or college transcript and diploma (graduate) for college evaluation, then take the TUP entrance examination (**USD 50.00** Baccalaureate, **USD 75.00** Master’s, **USD 100.00** Doctoral). Published foreign student charges list a per-semester Foreign Student Fee of **USD 250.00** (Baccalaureate), **USD 300.00** (Master’s), or **USD 350.00** (Doctoral), plus per-unit tuition (**PHP 150.00/unit** Baccalaureate, **PHP 600.00/unit** Master’s, **PHP 700.00/unit** Doctoral) and developmental/miscellaneous fees. Upon receiving a notice of acceptance, international students prepare Philippine Foreign Service Post–authenticated scholastic records, notarized Affidavit of Support with bank statements or grant notice, passport/birth certificate copies, and authenticated police clearance to secure a **9(f) Student Visa** and report to TUP’s **Office of Student Affairs (OSA)** upon arrival.\n\nThis guide provides general educational information, not legal or immigration advice — confirm current undergraduate admission calendars, updated PHP/USD tuition schedules, and Philippine Bureau of Immigration 9(f) visa rules directly on tup.edu.ph and official embassy sources.',
        sourceUrls: [
          'https://www.tup.edu.ph/pages/admission/graduate-programs',
          'https://www.tup.edu.ph/pages/admission/foreign-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What entrance exam and fee apply to graduate admissions at TUP Manila?',
        answerEn:
          'After clearing initial document evaluation with the Office of Graduate Program (including a 100+ word essay, certified transcript, and two sealed recommendation letters), applicants take the TUP Graduate Program Admission Test (TUPGPAT) at the Guidance Office (G/F CLA Building) after paying PHP 900.00 (Master’s) or PHP 1,050.00 (Doctoral).',
        sourceUrls: ['https://www.tup.edu.ph/pages/admission/graduate-programs'],
      },
      {
        questionEn: 'What fees and visa documents are published for foreign students at TUP Manila?',
        answerEn:
          'TUP’s Foreign Students page lists entrance exam fees of USD 50 (Baccalaureate), USD 75 (Master’s), and USD 100 (Doctoral), plus per-semester Foreign Student Fees of USD 250 / 300 / 350 alongside per-unit PHP tuition. Accepted students prepare authenticated scholastic records, notarized Affidavit of Support, passport/birth certificate copies, and police clearance for a 9(f) Student Visa.',
        sourceUrls: ['https://www.tup.edu.ph/pages/admission/foreign-students'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'technological-university-of-the-philippines',
      'mapua-university',
      'far-eastern-university-manila',
    ],
    relatedGuideSlugs: [
      'mapua-university-admission-guide',
      'far-eastern-university-feu-admission-guide',
    ],
    sources: [
      { label: 'TUP — About TUP & History (1901–Present)', url: 'https://www.tup.edu.ph/page/about' },
      { label: 'TUP — The TUP Mandate (Presidential Decree No. 1518)', url: 'https://www.tup.edu.ph/pages/about/tup-mandate' },
      { label: 'TUP — Vision, Mission, Core Values & Strategic Goals', url: 'https://www.tup.edu.ph/pages/about/vision-mission-core-values-strategic-goals' },
      { label: 'TUP — Graduate Programs Admission Procedure (TUPGPAT)', url: 'https://www.tup.edu.ph/pages/admission/graduate-programs' },
      { label: 'TUP — Foreign Students Admission & Fee Schedule', url: 'https://www.tup.edu.ph/pages/admission/foreign-students' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Technological University of the Philippines admission guide',
      'TUP Manila TUPGPAT graduate exam foreign student fees',
      'TUP Manila 9f student visa Ermita engineering colleges',
    ],
  },

  // ── 12. INDIA — Pt. B.D. Sharma University of Health Sciences, Rohtak ────
  {
    slug: 'pt-b-d-sharma-university-of-health-sciences-rohtak-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Pt. B.D. Sharma University of Health Sciences Rohtak Guide',
    descriptionEn:
      'UHSR Rohtak admission guide: Haryana Act 26 of 2008 health university, constituent PGIMS, PGIDS, Pharmacy, Nursing & Physiotherapy (66 BPT seats).',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Statutory status & campus',
        value: 'Established 2 June 2008 under Haryana Act 26 of 2008 (UGC 2(f) & 12(B), NAAC Grade A); 350-acre Rohtak campus with 12 hostels (~3,000 students)',
      },
      {
        label: 'PGIMS heritage & hospital',
        value: 'Builds on Medical College (1960, relocated to Rohtak 1962, PGIMS 1995); Chaudhary Ranbir Singh OPD Complex serves approx. 7,000–8,000 patients daily',
      },
      {
        label: 'Six constituent units',
        value: 'PGIMS, PGIDS (Dental Institution), College of Nursing, College of Pharmacy, College of Physiotherapy, and SIMH',
      },
      {
        label: 'Physiotherapy intakes',
        value: '5-year BPT (including 1-year compulsory internship; 66 annual seats) and 4-speciality MPT (11 seats each) under NCAHP 2025 competency-based curriculum',
      },
    ],
    sections: [
      {
        headingEn: 'Haryana state health university, 350-acre Rohtak campus, and constituent colleges',
        bodyEn:
          '**Pandit Bhagwat Dayal Sharma University of Health Sciences, Rohtak (UHSR)** was established on **2 June 2008** by the Haryana Legislature under **Haryana Act 26 of 2008** and is recognized by the **University Grants Commission (UGC)** under Sections **2(f) and 12(B)**, holding **NAAC Grade A** accreditation from its first assessment cycle. It builds on the clinical heritage of **PGIMS Rohtak** — founded as a Medical College in **1960**, relocated to Rohtak in **1962**, and upgraded to a Postgraduate Institute in **1995**.\n\n- **Residential campus & clinical volume:** Spread across a **350-acre** campus in Rohtak with **12 hostels** accommodating approximately **3,000 students**, the university’s Chaudhary Ranbir Singh OPD Complex serves an estimated **7,000–8,000 patients daily**.\n- **Constituent colleges & institutes:** Academic delivery spans **PGIMS** (medical sciences), **PGIDS** (dental institution), **College of Nursing**, **College of Pharmacy**, **College of Physiotherapy** (established 2009), and **SIMH**, alongside affiliated health sciences institutions across Haryana.',
        sourceUrls: [
          'https://www.uhsr.ac.in/about-university',
          'https://www.uhsr.ac.in/vision-and-mission',
          'https://www.uhsr.ac.in/college-physiotherapy',
        ],
      },
      {
        headingEn: 'Published programme structure, admission notices, and verification steps',
        bodyEn:
          'UHSR publishes session-wise admission portals, counselling notifications, and course prospectuses directly on **uhsr.ac.in**.\n\n- **Constituent Physiotherapy intake example:** The **College of Physiotherapy** offers a **5-year Bachelor of Physiotherapy (BPT)** (including one year of compulsory internship) with an annual intake of **66 seats**, plus **Master of Physiotherapy (MPT)** programmes across four specialities (**Musculoskeletal Sciences**, **Sports Sciences**, **Cardiopulmonary Sciences**, and **Neurological Sciences**) with **11 seats** per speciality, following the **NCAHP 2025** competency-based curriculum.\n- **Official prospectuses & notifications:** Course-specific admission prospectuses (such as the 2026–27 prospectus notices for Dental Hygienist and Dental Mechanic diploma programmes) and Admission Portal links are published under Academics on uhsr.ac.in (Admission enquiries: 01262-282113).\n\nThis guide provides general educational information, not legal or medical-licensing advice — verify current admission schedules, Haryana counselling rules, fee structures, and regulatory eligibility directly on uhsr.ac.in and applicable national health councils.',
        sourceUrls: [
          'https://www.uhsr.ac.in/about-university',
          'https://www.uhsr.ac.in/college-physiotherapy',
          'https://www.uhsr.ac.in/prospectus',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was Pt. B.D. Sharma University of Health Sciences, Rohtak established?',
        answerEn:
          'UHSR was established on 2 June 2008 by the Haryana Legislature under Haryana Act 26 of 2008 (building on PGIMS Rohtak, which originated as a Medical College in 1960 and moved to Rohtak in 1962) and is recognized by UGC under Sections 2(f) and 12(B).',
        sourceUrls: ['https://www.uhsr.ac.in/about-university'],
      },
      {
        questionEn: 'What are the constituent colleges and BPT/MPT intakes at UHSR Rohtak?',
        answerEn:
          'UHSR’s constituent institutions include PGIMS, PGIDS, College of Nursing, College of Pharmacy, College of Physiotherapy, and SIMH. The College of Physiotherapy publishes an annual intake of 66 seats for its 5-year BPT (including 1-year compulsory internship) and 11 seats per speciality across four MPT specialities.',
        sourceUrls: [
          'https://www.uhsr.ac.in/about-university',
          'https://www.uhsr.ac.in/college-physiotherapy',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'pt-b-d-sharma-university-of-health-sciences-rohtak',
      'iim-rohtak',
      'dlcsupva-rohtak',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-rohtak',
      'dlcsupva-rohtak-admission-guide',
    ],
    sources: [
      { label: 'UHSR Rohtak — About University', url: 'https://www.uhsr.ac.in/about-university' },
      { label: 'UHSR Rohtak — Vision and Mission', url: 'https://www.uhsr.ac.in/vision-and-mission' },
      { label: 'UHSR Rohtak — College of Physiotherapy (BPT & MPT)', url: 'https://www.uhsr.ac.in/college-physiotherapy' },
      { label: 'UHSR Rohtak — Admission Prospectus Notices', url: 'https://www.uhsr.ac.in/prospectus' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UHSR Rohtak admission guide',
      'Pt BD Sharma University of Health Sciences PGIMS PGIDS',
      'UHSR Rohtak College of Physiotherapy BPT MPT Haryana',
    ],
  },

  // ── 13. INDIA — DLCSUPVA, Rohtak ─────────────────────────────────────────
  {
    slug: 'dlcsupva-rohtak-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'DLCSUPVA Rohtak Admission Guide',
    descriptionEn:
      'DLCSUPVA Rohtak admission guide: Haryana state performing & visual arts university (Act 24 of 2014), 4 faculties (Design, Film & TV, Architecture, Arts).',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Statutory founding & code',
        value: 'Established on 5 August 2014 under Haryana Act No. 24 of 2014 in Rohtak, Haryana (AISHE Code: U-0751)',
      },
      {
        label: 'Four founding institutes',
        value: 'Integrated four Haryana Government Technical Institutions: SIFA (Fine Arts), SID (Design), SIFT (Film & TV), and SIUPA (Urban Planning & Architecture)',
      },
      {
        label: 'Four academic faculties',
        value: 'Faculty of Design, Faculty of Film and Television, Faculty of Planning and Architecture, and Faculty of Visual Arts',
      },
      {
        label: 'Academic levels & NEP',
        value: 'Under Graduate, Post Graduate, Ph.D., Diploma, and Certificate programmes governed by CBCS and National Education Policy (NEP) 2020 ordinances',
      },
    ],
    sections: [
      {
        headingEn: 'Rohtak state university integrating four arts, design, film, and planning institutes',
        bodyEn:
          '**Dada Lakhmi Chand State University of Performing and Visual Arts (DLCSUPVA), Rohtak** came into existence on **5 August 2014** under **Haryana Act No. 24 of 2014** (**AISHE Code: U-0751**) by integrating four Haryana Government Technical Institutions: the **State Institute of Fine Arts (SIFA)**, **State Institute of Design (SID)**, **State Institute of Film & Television (SIFT)**, and **State Institute of Urban Planning & Architecture (SIUPA)**.\n\n- **Four specialized faculties & departments:** Academic departments are structured into the **Faculty of Design** (Fashion Design, Product Design, Fashion & Lifestyle Design, Textile Design), **Faculty of Film and Television** (Acting, Audiography, Cinematography, Direction, Editing), **Faculty of Planning and Architecture**, and **Faculty of Visual Arts** (Animation & Multimedia, Applied Art, Painting, Sculpture, Printmaking).\n- **Studio & campus infrastructure:** Campus facilities listed by the university include studios, labs, a Central Auditorium, Mini Auditorium, Ramp Hall, Art Gallery, Open Air Theatre, library, sports facilities, and girls’ hostel accommodation.',
        sourceUrls: [
          'https://www.dlcsupva.ac.in/UI/AboutUS/History.aspx',
          'https://www.dlcsupva.ac.in/UI/AboutUS/VisionMission.aspx',
        ],
      },
      {
        headingEn: 'Programme levels, NEP 2020 framework, and online admission steps',
        bodyEn:
          'DLCSUPVA offers **Under Graduate**, **Post Graduate**, **Ph.D.**, **Diploma**, and **Certificate** programmes across its four faculties, adopting the **National Education Policy (NEP) 2020** alongside CBCS academic ordinances.\n\n- **How to apply & verify rules:** Prospective students consult the current **UG/PG Programme Prospectus** and **Ph.D. Prospectus**, review faculty-wise NEP examination schemes and Haryana **Reservation Policy** norms, and submit applications and fees through the **Apply Online** and **Online Fee Portal** links on dlcsupva.ac.in (enquiry line: 01262-242744).\n\nThis guide provides general educational information, not legal or financial advice — confirm current admission schedules, studio/aptitude assessment steps, seat matrices, and fee structures directly on dlcsupva.ac.in.',
        sourceUrls: [
          'https://www.dlcsupva.ac.in/UI/AboutUS/History.aspx',
          'https://www.dlcsupva.ac.in/programmeprofile',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four faculties operate at DLCSUPVA Rohtak?',
        answerEn:
          'DLCSUPVA operates the Faculty of Design (Fashion, Product, Fashion & Lifestyle, Textile), Faculty of Film and Television (Acting, Audiography, Cinematography, Direction, Editing), Faculty of Planning and Architecture, and Faculty of Visual Arts (Animation & Multimedia, Applied Art, Painting, Sculpture, Printmaking).',
        sourceUrls: ['https://www.dlcsupva.ac.in/UI/AboutUS/History.aspx'],
      },
      {
        questionEn: 'Is DLCSUPVA a Haryana state university, and what degree levels does it offer?',
        answerEn:
          'Yes. Established on 5 August 2014 under Haryana Act No. 24 of 2014 (AISHE code U-0751), DLCSUPVA offers Under Graduate, Post Graduate, Ph.D., Diploma, and Certificate programmes under CBCS and NEP 2020 ordinances.',
        sourceUrls: [
          'https://www.dlcsupva.ac.in/UI/AboutUS/History.aspx',
          'https://www.dlcsupva.ac.in/programmeprofile',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'dlcsupva-rohtak',
      'iim-rohtak',
      'pt-b-d-sharma-university-of-health-sciences-rohtak',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-rohtak',
      'pt-b-d-sharma-university-of-health-sciences-rohtak-admission-guide',
    ],
    sources: [
      { label: 'DLCSUPVA Rohtak — History & Four Faculties', url: 'https://www.dlcsupva.ac.in/UI/AboutUS/History.aspx' },
      { label: 'DLCSUPVA Rohtak — Vision & Mission', url: 'https://www.dlcsupva.ac.in/UI/AboutUS/VisionMission.aspx' },
      { label: 'DLCSUPVA Rohtak — Programme Profile & NEP 2020', url: 'https://www.dlcsupva.ac.in/programmeprofile' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'DLCSUPVA Rohtak admission guide',
      'Dada Lakhmi Chand State University Performing Visual Arts',
      'DLCSUPVA Design Film Television Architecture Visual Arts Haryana',
    ],
  },

  // ── 14. INDIA — Madurai Kamaraj University (MKU), Madurai ────────────────
  {
    slug: 'madurai-kamaraj-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Madurai Kamaraj University (MKU) Admission Guide',
    descriptionEn:
      'Madurai Kamaraj University admission guide: NAAC A++ (4th cycle), 600-acre Nagamalai campus, PG/M.Phil./Ph.D. schools, and International Students office.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campus & accreditation',
        value: 'Tamil Nadu state university (1965 Legislative Act / 1966 establishment); 600-acre campus at Nagamalai (13 km from Madurai); NAAC A++ (4th cycle, 2021) & UPE (2007)',
      },
      {
        label: 'Institutional scale',
        value: '77 departments grouped in 20 Schools (plus specialized centres) and 94 affiliated colleges; 46 PG, 43 M.Phil., and 50 Ph.D. programmes cited on International portal',
      },
      {
        label: 'Secular academic breadth',
        value: 'Biological/Biomedical Sciences, Biotechnology, Business Studies, Chemistry, Earth Sciences, Economics, Education, Energy/Environment, IT, Languages, Mathematics, Physics, Social Sciences',
      },
      {
        label: 'International office',
        value: 'Director International Students Affairs (Madurai 625 021; isa2019@mkuniversity.ac.in) with dedicated online international application and scholarship portal',
      },
    ],
    sections: [
      {
        headingEn: 'Nagamalai campus, NAAC A++ accreditation, and academic schools',
        bodyEn:
          '**Madurai Kamaraj University (MKU)** is a Tamil Nadu State Government University — created under a **1965** Tamil Nadu State Legislative Assembly Act (as recorded on MKU’s International portal) and established in **1966** (as recorded on About University). Attaining **University with Potential for Excellence (UPE)** status in **2007** and **NAAC A++** accreditation in its **4th cycle (2021)**, MKU occupies a **600-acre** campus at the foothill of **Nagamalai** on the Madurai–Theni highway (**Palkalai Nagar, Madurai 625 021**, about **13 km** from Madurai city) and oversees **94 affiliated colleges**.\n\n- **Postgraduate & doctoral schools:** MKU’s campus academic catalogue organizes **77 departments** across **20 Schools** and interdisciplinary centres, offering **46 postgraduate**, **43 M.Phil.**, and **50 Ph.D.** programmes (plus D.Sc. and D.Litt. research degrees). Secular postgraduate disciplines span **Biological Sciences** (Genomics, Biochemistry, Microbiology), **Biomedical Sciences**, **Biotechnology**, **Business Studies** (MBA, MBA Hospital Administration, M.Com.), **Chemistry**, **Earth & Atmospheric Sciences** (Geography, Earth Remote Sensing & Geo-IT), **Economics**, **Education** (M.Ed., M.P.Ed.), **Energy, Environment & Natural Resources** (Environmental Sciences, Marine Biology), **English & Foreign Languages**, **Historical Studies**, **Indian Languages**, **Information Technology** (MCA, M.Sc. Computer Science, M.Lib.I.Sc.), **Linguistics & Communication** (Journalism & Mass Communication, Visual Communication), **Mathematics**, **Performing Arts** (Folklore), **Physics**, **Social Sciences** (Sociology, Psychology, Political Science, Criminal Justice & Victimology), **Tamil Studies**, **Youth Empowerment**, and specialized centres for **Electronics & Instrumentation**, **Film & Electronic Media Studies**, **Tourism & Hotel Management**, and **Women’s Studies**.',
        sourceUrls: [
          'https://mkuniversity.ac.in/new/University/About_University',
          'https://mkuniversity.ac.in/new/University/Programme_Offered',
          'https://mkuniversity.ac.in/new/international/index',
        ],
      },
      {
        headingEn: 'Domestic postgraduate admissions and International Students Affairs',
        bodyEn:
          'Campus postgraduate, PG Diploma, and doctoral programmes operate under MKU’s **Choice Based Credit System (CBCS)** ordinances and are administered through **mkuniversity.ac.in** (with distance learning separately administered via the Directorate of Distance Education).\n\n- **Domestic applicants:** Review department-wise programme syllabi, CBCS forms, and session admission notifications published on mkuniversity.ac.in (Registrar contact: registrar@mkuniversity.ac.in; +91-0452-2458471). Note that prospective research applicants should verify current UGC regulatory status for M.Phil. versus Ph.D. programmes on official university notifications.\n- **International applicants:** Foreign candidates apply through MKU’s **International Students** portal (**Guidelines for Admissions**, **Online Application**, and **Scholarship** pages) and coordinate queries with the **Director International Students Affairs**, Madurai Kamaraj University, Madurai 625 021 (isa2019@mkuniversity.ac.in).\n\nThis guide provides general educational information, not legal or immigration advice — confirm active programme intakes, entrance/merit criteria, fees, and Indian Student Visa / FRRO compliance directly on mkuniversity.ac.in and official government portals.',
        sourceUrls: [
          'https://mkuniversity.ac.in/new/University/About_University',
          'https://mkuniversity.ac.in/new/University/Programme_Offered',
          'https://mkuniversity.ac.in/new/international/index',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Madurai Kamaraj University’s NAAC accreditation and campus size?',
        answerEn:
          'Madurai Kamaraj University earned an “A++” grade in its 4th NAAC cycle (2021) and University with Potential for Excellence status in 2007. Its main campus spans roughly 600 acres at Nagamalai, about 13 km from Madurai city.',
        sourceUrls: [
          'https://mkuniversity.ac.in/new/University/About_University',
          'https://mkuniversity.ac.in/new/international/index',
        ],
      },
      {
        questionEn: 'How do international students apply to Madurai Kamaraj University?',
        answerEn:
          'International applicants use the online application and admissions guidelines hosted by MKU’s International Students Affairs office (Director International Students Affairs, Madurai 625 021; isa2019@mkuniversity.ac.in), which also provides international scholarship information.',
        sourceUrls: ['https://mkuniversity.ac.in/new/international/index'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'madurai-kamaraj-university',
      'aiims-madurai',
      'thiagarajar-college-of-engineering-madurai',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-madurai',
      'thiagarajar-college-of-engineering-madurai-admission-guide',
    ],
    sources: [
      { label: 'Madurai Kamaraj University — About University (NAAC A++ & UPE)', url: 'https://mkuniversity.ac.in/new/University/About_University' },
      { label: 'Madurai Kamaraj University — Programmes Offered (PG, M.Phil., Ph.D.)', url: 'https://mkuniversity.ac.in/new/University/Programme_Offered' },
      { label: 'Madurai Kamaraj University — International Students Affairs', url: 'https://mkuniversity.ac.in/new/international/index' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Madurai Kamaraj University admission guide',
      'MKU Madurai NAAC A++ postgraduate PhD programmes',
      'Madurai Kamaraj University International Students Affairs',
    ],
  },

  // ── 15. INDIA — Thiagarajar College of Engineering (TCE), Madurai ────────
  {
    slug: 'thiagarajar-college-of-engineering-madurai-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Thiagarajar College of Engineering (TCE) Madurai Guide',
    descriptionEn:
      'TCE Madurai admission guide: 1957 govt-aided autonomous Anna University college, 12 B.E./B.Tech. streams, B.Arch. NATA (70/200), CDIO & PG/Ph.D.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Status & affiliation',
        value: 'Government-Aided Autonomous Institution established in 1957 in Madurai (625 015), affiliated to Anna University, Chennai and approved by AICTE',
      },
      {
        label: 'B.E. / B.Tech. route',
        value: 'Anna University single window counselling based on Tamil Nadu Higher Secondary Examination state-wise rank across 12 engineering/tech specialisations',
      },
      {
        label: 'B.Arch. NATA rule',
        value: '10+2 Higher Secondary pass with 50% aggregate & Mathematics + at least 70 out of 200 marks in NATA, allotted via Anna University single window system',
      },
      {
        label: 'Pedagogy & postgraduate scope',
        value: 'Competency-Based / Outcome-Based Education & CDIO framework (since 2018); B.Des., M.E./M.Tech., M.C.A., 5-yr M.Sc. Data Science, M.Plan., M.S. & Ph.D.',
      },
    ],
    sections: [
      {
        headingEn: '1957 autonomous engineering college, CDIO curriculum, and academic departments',
        bodyEn:
          'Established in **1957** in **Madurai, Tamil Nadu (625 015)**, **Thiagarajar College of Engineering (TCE)** is a **Government-Aided Autonomous Institution** affiliated to **Anna University, Chennai** and approved by the **All India Council for Technical Education (AICTE)**. TCE applies a **Competency-Based Curriculum** and **Outcome-Based Education**, adopting the **Conceive Design Implement Operate (CDIO)** framework in **2018** and launching institutional **MOOCs** in **2021**.\n\n- **Academic departments & degree portfolio:** TCE organizes instruction across **Civil Engineering**, **Computer Science and Engineering**, **Computer Science and Business Systems**, **Computer Applications**, **Applied Mathematics and Computational Science**, **Artificial Intelligence**, **Electronics and Communication Engineering**, **Electrical and Electronics Engineering**, **Fashion Technology**, **Information Technology**, **Mechanical Engineering**, **Mechatronics**, **Chemistry**, **Physics**, **Mathematics**, **Languages**, and **T’SEDA (Architecture, Design, Planning)** — supporting B.E., B.Tech., B.Arch., B.Des., M.E./M.Tech., M.C.A., 5-year M.Sc. (Data Science), M.Plan., M.S. (By Research), and Ph.D. programmes.',
        sourceUrls: [
          'https://www.tce.edu/about/about-the-college',
          'https://www.tce.edu/academics/departments',
          'https://www.tce.edu/about/vision-mission',
        ],
      },
      {
        headingEn: 'Anna University single window admissions for B.E./B.Tech. and B.Arch. (NATA)',
        bodyEn:
          'Undergraduate engineering and architecture seats at TCE are allotted through the **Anna University single window counselling system**, applying Government of Tamil Nadu reservation norms (**BC/MBC/DNC/SC/ST**) alongside categories for differently abled, ex-servicemen, sports, and other-state candidates.\n\n- **Twelve B.E. / B.Tech. programmes:** Ranks are calculated from marks obtained in the **Higher Secondary Examination** (Department of Education, Government of Tamil Nadu) across **B.E. Civil Engineering**, **B.E. Computer Science and Engineering**, **B.E. CSE (AI & Machine Learning)**, **B.E. Electrical and Electronics Engineering**, **B.E. Electronics and Communication Engineering**, **B.E. Mechanical Engineering**, **B.E. Mechatronics**, **B.E. Electrical and Computer Engineering**, **B.Tech. Computer Science and Business Systems**, **B.Tech. Information Technology**, **B.Tech. Fashion Technology**, and **B.Tech. Electronics Engineering (VLSI Design & Technology)**.\n- **B.Arch. NATA threshold:** Candidates applying to **B.Arch.** must have passed **10+2 Higher Secondary** with **50% aggregate marks** and **Mathematics** as a subject of study, and obtained at least **70 marks out of 200** in **NATA** (National Aptitude Test for Architecture) in any attempt, with seat allotment conducted via the Anna University single window system.\n\nThis guide provides general educational information, not legal or financial advice — confirm current Anna University / Tamil Nadu counselling schedules, NATA qualifying rules, postgraduate admission notifications, and fees directly on tce.edu and official state counselling portals.',
        sourceUrls: [
          'https://www.tce.edu/admission/be-btech',
          'https://www.tce.edu/admission/barch',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are B.E. and B.Tech. admissions conducted at Thiagarajar College of Engineering, Madurai?',
        answerEn:
          'B.E. and B.Tech. seats across TCE’s 12 undergraduate engineering and technology programmes are allotted through the Anna University single window system based on state-wise ranks calculated from Tamil Nadu Higher Secondary Examination marks, following Government of Tamil Nadu reservation norms.',
        sourceUrls: ['https://www.tce.edu/admission/be-btech'],
      },
      {
        questionEn: 'What NATA score is required for B.Arch. admission at TCE Madurai?',
        answerEn:
          'TCE’s B.Arch. Admissions page states that candidates must pass 10+2 Higher Secondary with 50% aggregate marks and Mathematics and obtain at least 70 marks out of 200 in NATA, with seat allotment handled via the Anna University single window system.',
        sourceUrls: ['https://www.tce.edu/admission/barch'],
      },
    ],
    relatedExamSlugs: ['nata'],
    relatedCollegeSlugs: [
      'thiagarajar-college-of-engineering-madurai',
      'aiims-madurai',
      'madurai-kamaraj-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-madurai',
      'madurai-kamaraj-university-admission-guide',
    ],
    sources: [
      { label: 'TCE Madurai — About the College (1957, Anna University, AICTE, CDIO)', url: 'https://www.tce.edu/about/about-the-college' },
      { label: 'TCE Madurai — Academic Departments', url: 'https://www.tce.edu/academics/departments' },
      { label: 'TCE Madurai — B.E. / B.Tech. Admission', url: 'https://www.tce.edu/admission/be-btech' },
      { label: 'TCE Madurai — B.Arch. Admissions (NATA)', url: 'https://www.tce.edu/admission/barch' },
      { label: 'TCE Madurai — Vision & Mission', url: 'https://www.tce.edu/about/vision-mission' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Thiagarajar College of Engineering Madurai admission guide',
      'TCE Madurai Anna University single window BE BTech',
      'TCE Madurai BArch NATA 70 marks Tamil Nadu',
    ],
  },
];

/**
 * Merge-first (§11.1a) hook pairing newly added `far-eastern-university-manila`
 * 1:1 with the pre-existing canonical `far-eastern-university-feu-admission-guide`
 * without creating a duplicate guide. Preserves the guide's original `lastVerified`
 * ('2026-07-15') and stamps `contentUpdated: '2026-12-14'`.
 */
export function applyWave25BExistingGuideLinks(guide: Guide): Guide {
  if (guide.slug !== 'far-eastern-university-feu-admission-guide') {
    return guide;
  }
  const mergedColleges = Array.from(
    new Set(['far-eastern-university-manila', ...guide.relatedCollegeSlugs]),
  );
  const mergedGuides = Array.from(
    new Set([
      ...guide.relatedGuideSlugs,
      'technological-university-of-the-philippines-manila-admission-guide',
    ]),
  );
  return {
    ...guide,
    relatedCollegeSlugs: mergedColleges,
    relatedGuideSlugs: mergedGuides,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
