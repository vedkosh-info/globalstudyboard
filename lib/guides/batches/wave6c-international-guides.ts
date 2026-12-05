import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 6C — Dedicated University Admission Guides for 18 Categorized
// International Profiles Across 6 Peer Destinations:
//   - Europe (4): Sofia University, Sapienza University of Rome,
//     University of Coimbra, Batumi Shota Rustaveli State University
//   - USA (4): University of Virginia, UNC-Chapel Hill,
//     West Virginia University, Tulane University
//   - Canada (4): Acadia University, Laurentian University,
//     George Brown Polytechnic, Kwantlen Polytechnic University
//   - Australia & New Zealand (2): Torrens University Australia,
//     Le Cordon Bleu New Zealand
//   - Middle East (2): Canadian University Dubai, MBRU Dubai
//   - Russia & CIS (2): SDU University, Tashkent University of Information Technologies
//
// All facts and URLs verified live HTTP 200 against official Tier-1 portals on 2026-12-04.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE6C_INTERNATIONAL_GUIDES: Guide[] = [
  // ─────────────────────────── EUROPE (4) ───────────────────────────
  {
    slug: 'sofia-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Sofia University Admission Guide: NACID, Faculties & Visa D',
    descriptionEn:
      'Step-by-step admission guide to Sofia University St. Kliment Ohridski in Bulgaria: secular faculties, NACID secondary-grade recognition, EU vs non-EU tracks, and Type D visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & campus', value: 'Public research university in Sofia, Bulgaria (founded October 1, 1888)' },
      { label: 'Diploma recognition', value: 'NACID certificate with grades converted to the Bulgarian scale for foreign school-leavers' },
      { label: 'Medicine & Pharmacy transfers', value: 'EU transfer applicants sit Biology and Chemistry entrance exams in September if needed' },
      { label: 'Non-EU student visa step', value: 'Online Ministry of Education and Science document issued for Bulgarian Visa D' },
    ],
    sections: [
      {
        headingEn: 'Tsar Osvoboditel Rectorate & Sofia academic faculties since 1888',
        bodyEn:
          'Founded on October 1, 1888 in Sofia and named Sofia University St. Kliment Ohridski in 1905, Bulgaria’s oldest public university distributes teaching across central Rectorate buildings on Tsar Osvoboditel Boulevard and specialised district campuses on James Bourchier Boulevard, Tsarigradsko Shosse, Dragan Tsankov Boulevard, Moskovska Street, and Kozyak Street.\n\nSecular faculties cover History, Philosophy, Classical and Modern Philology, Slavic Studies, Law, Education, Educational Studies and the Arts, Journalism and Mass Communication, Economics and Business Administration, Mathematics and Informatics, Physics, Chemistry and Pharmacy, Biology, Geology and Geography, and Medicine.',
        sourceUrls: [
          'https://www.uni-sofia.bg/index.php/eng/the_university/history/academic_history',
          'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
        ],
      },
      {
        headingEn: 'Bulgarian & EU/EEA applicants, NACID conversion & EU transfer rules',
        audience: 'domestic',
        bodyEn:
          'Citizens of Bulgaria and other European Union member states apply under Sofia University’s EU-applicant stream. Candidates who completed secondary schooling outside Bulgaria must obtain an acknowledged secondary-education certificate from Bulgaria’s National Centre for Information and Documentation (NACID), recalculating subject grades on the Bulgarian grading scale.\n\nUnder the published 2026–2027 transfer rules, EU students may request a transfer only after completing the first or second academic year via a Bulgarian-language letter to the Rectorate, legalised transcripts, and—for Medicine or Pharmacy in English—proof of passed Biology and Chemistry entrance exams or registration by late August for Sofia University’s September sitting.',
        sourceUrls: [
          'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
        ],
      },
      {
        headingEn: 'English-taught bachelor’s, master’s & Bulgarian preparatory study',
        bodyEn:
          'Sofia University publishes distinct admission tracks for Bachelor’s degree programmes in English, Master’s degree programmes in English or other foreign languages, postgraduate doctoral study, and preparatory courses for learning Bulgarian as a foreign language. Applicants submit the original secondary or higher-education diploma and academic supplement together with official legalisations and Bulgarian translations.',
        sourceUrls: [
          'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
          'https://www.uni-sofia.bg/index.php/eng/the_university/faculties',
        ],
      },
      {
        headingEn: 'Non-EU admission, Ministry Visa D document & Sofia residence card',
        audience: 'international',
        bodyEn:
          'Non-EU international candidates submit original legalised and translated diplomas alongside the mandatory NACID grade-conversion certificate for programmes entered after secondary school; non-EU student transfers are not permitted for the 2026–2027 academic year.\n\nOnce a faculty issues its acceptance notice and Sofia University forwards the file within two weeks to the Bulgarian Ministry of Education and Science, non-EU admittees receive their Visa D supporting document online before applying for a long-term Bulgarian residence ID card after arrival. Rules change frequently — verify current 2026–2027 fees, deadlines, and consular Visa D steps on uni-sofia.bg before acting.',
        sourceUrls: [
          'https://www.uni-sofia.bg/index.php/eng/admission/international_students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who needs a NACID secondary-education recognition certificate for Sofia University?',
        answerEn:
          'Every applicant entering a bachelor’s or integrated post-secondary degree on the basis of a non-Bulgarian secondary school diploma must submit the NACID certificate showing subject grades recalculated into the Bulgarian grading scale, along with original legalised and translated diplomas.',
        sourceUrls: ['https://www.uni-sofia.bg/index.php/eng/admission/international_students'],
      },
      {
        questionEn: 'Can non-EU students transfer into Sofia University from another university for 2026–2027?',
        answerEn:
          'No. Sofia University’s international admissions notice states that transfers of non-EU citizens are not possible for the 2026–2027 academic year, whereas eligible EU-citizen transfers are restricted to students who have just completed year one or year two.',
        sourceUrls: ['https://www.uni-sofia.bg/index.php/eng/admission/international_students'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['sofia-university', 'medical-university-of-plovdiv', 'technical-university-of-sofia', 'medical-university-of-sofia'],
    relatedGuideSlugs: [
      'enic-naric-credential-recognition-explained',
      'how-to-find-english-taught-programmes-in-europe',
      'mbbs-in-europe-for-indian-students-neet-and-nmc-rules',
    ],
    sources: [
      { label: 'Sofia University St. Kliment Ohridski — Academic History (1888)', url: 'https://www.uni-sofia.bg/index.php/eng/the_university/history/academic_history' },
      { label: 'Sofia University St. Kliment Ohridski — Faculties Directory', url: 'https://www.uni-sofia.bg/index.php/eng/the_university/faculties' },
      { label: 'Sofia University — International Students Admission, NACID & Visa D (2026/2027)', url: 'https://www.uni-sofia.bg/index.php/eng/admission/international_students' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Sofia University admission guide', 'Sofia University St Kliment Ohridski international students', 'NACID Bulgaria diploma recognition', 'Bulgaria Visa D student admission'],
    tags: ['europe-admissions', 'europe-universities', 'europe-student-visas'],
  },

  {
    slug: 'sapienza-university-of-rome-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Sapienza University of Rome Admission: English Degrees & IMAT',
    descriptionEn:
      'Applying to Sapienza University of Rome: 11 faculties, 8 English-taught bachelor’s and 45 master’s programmes, online pre-selection, Italian B2 rules, Foundation Year, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & main campus', value: 'Public research university in Rome (founded 1303 as Studium Urbis; Piazzale Aldo Moro)' },
      { label: 'Academic structure', value: '11 faculties plus the School of Aerospace Engineering across Rome and Lazio' },
      { label: 'English-taught catalogue', value: '8 First-Cycle Bachelor’s and 45 Second-Cycle Master’s degree programmes' },
      { label: 'Italian-medium visa rule', value: 'Certified B2 Italian required for visa-seeking non-EU applicants in Italian-taught tracks' },
    ],
    sections: [
      {
        headingEn: 'Eleven Rome faculties & School of Aerospace Engineering',
        bodyEn:
          'Founded in 1303 in Rome as Studium Urbis and centred today on its campus near Roma Termini at Piazzale Aldo Moro alongside metropolitan and regional branches, Sapienza University of Rome organises teaching and research across 11 faculties plus the School of Aerospace Engineering.\n\nIts 11 faculties span Architecture; Arts and Humanities; Civil and Industrial Engineering; Economics; Information Engineering, Computer Science, and Statistics; Law; Mathematics, Physics, and Natural Sciences; Medicine and Dentistry; Medicine and Psychology; Pharmacy and Medicine; and Political Science, Sociology, and Communication Science.',
        sourceUrls: [
          'https://www.uniroma1.it/en/pagina/our-history',
          'https://www.uniroma1.it/en/pagina/faculties',
        ],
      },
      {
        headingEn: 'Online pre-selection for 8 English bachelor’s & 45 master’s degrees',
        bodyEn:
          'International applicants targeting an English-taught degree at Sapienza complete an online admission pre-selection evaluation from home before formal university enrolment. Sapienza’s published international offer comprises 8 English-taught First-Cycle Bachelor’s degree programmes and 45 English-taught Second-Cycle Master’s degree programmes (for 9 of those master’s degrees, online pre-selection also applies when choosing the Italian-taught curriculum).\n\nDoctoral (PhD) candidates, Advanced Professional Course (Italian Master) applicants, and Specialisation Programme trainees apply under each programme’s separate call for applications rather than the undergraduate/master’s pre-selection portal.',
        sourceUrls: [
          'https://www.uniroma1.it/en/pagina/applying-sapienza-international-student',
        ],
      },
      {
        headingEn: 'EU passport holders, foreign-qualified Italians & Italian-taught calls',
        audience: 'domestic',
        bodyEn:
          'Sapienza distinguishes admission workflows by EU vs non-EU passport status, current Italian residence, and country of qualification. Notably, Italian citizens holding a foreign secondary or university qualification must still complete Sapienza’s international-qualification verification steps alongside programme-specific admission calls and tests.',
        sourceUrls: [
          'https://www.uniroma1.it/en/pagina/applying-sapienza-international-student',
        ],
      },
      {
        headingEn: 'Non-EU study visas, certified Italian B2 & Sapienza Foundation Year',
        audience: 'international',
        bodyEn:
          'Non-EU applicants requiring an Italian student visa who apply to an Italian-taught bachelor’s or master’s degree must hold at least a certified B2 level in Italian, whereas English-taught tracks assess English proficiency and entrance tests (such as TOLC, CEnT-S, SAT, or IMAT for Medicine and Surgery in English) under each programme’s call.\n\nStudents who do not yet meet Italy’s statutory minimum years of schooling—or who want structured Italian-language preparation for state admission exams in Medicine, Architecture, Science, Engineering, or Humanities—can apply to the Italian-taught Sapienza University Foundation Year. Rules change frequently — verify annual calls, Universitaly visa steps, and enrolment deadlines on uniroma1.it before acting.',
        sourceUrls: [
          'https://www.uniroma1.it/en/pagina/applying-sapienza-international-student',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many English-taught bachelor’s and master’s programmes does Sapienza offer?',
        answerEn:
          'Sapienza’s international admissions page lists 8 First-Cycle Bachelor’s degree programmes and 45 Second-Cycle Master’s degree programmes taught entirely in English, evaluated first through online pre-selection.',
        sourceUrls: ['https://www.uniroma1.it/en/pagina/applying-sapienza-international-student'],
      },
      {
        questionEn: 'Who is the Sapienza University Foundation Year designed for?',
        answerEn:
          'Held in Italian, the Sapienza Foundation Year serves international students who lack the statutory minimum schooling years required for Italian university enrolment or who are preparing to sit Italian state university entrance tests in Medicine, Architecture, Science, Engineering, or Humanities.',
        sourceUrls: ['https://www.uniroma1.it/en/pagina/applying-sapienza-international-student'],
      },
    ],
    relatedExamSlugs: ['imat', 'tolc', 'cent-s', 'sat', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['sapienza-university-of-rome', 'university-of-bologna', 'university-of-padua', 'roma-tre-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-bologna',
      'how-to-get-admission-in-university-of-padua',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'Sapienza University of Rome — Our History (1303)', url: 'https://www.uniroma1.it/en/pagina/our-history' },
      { label: 'Sapienza University of Rome — 11 Faculties and School of Aerospace Engineering', url: 'https://www.uniroma1.it/en/pagina/faculties' },
      { label: 'Sapienza University of Rome — International Admissions, English Programmes & Foundation Year', url: 'https://www.uniroma1.it/en/pagina/applying-sapienza-international-student' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Sapienza University of Rome admission guide', 'Sapienza English taught degrees pre-selection', 'Sapienza Foundation Year Rome', 'study in Rome international students'],
    tags: ['europe-admissions', 'italy-admissions-in-depth', 'mbbs-and-medicine-in-europe'],
  },

  {
    slug: 'university-of-coimbra-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Coimbra Admission Guide: ENEM, SAT, IB & DGES',
    descriptionEn:
      'Complete admission guide to the University of Coimbra in Portugal: 8 faculties, DGES national entry vs international undergraduate exams (ENEM, SAT, AP, CLEP, IB, A-Level), master’s, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & heritage', value: 'Public Portuguese university founded in 1290; settled in Coimbra in 1537 (UNESCO site since 2013)' },
      { label: 'Three Coimbra campuses', value: 'Historic Alta/Sofia campus plus Engineering & Technology and Health Sciences campuses' },
      { label: 'Accepted international exams', value: 'ENEM, SAT, AP Exams, CLEP, A-Levels, IB, Gaokao/Liankao, PAES, Saber 11°, PGI' },
      { label: 'Study cycles offered', value: '1st Cycle Bachelor’s, Integrated Master’s, 2nd Cycle Master’s, 3rd Cycle PhD & Year Zero' },
    ],
    sections: [
      {
        headingEn: 'Eight faculties & three campuses on the Mondego River',
        bodyEn:
          'Founded in 1290 through the Scientiae Thesaurus Mirabilis charter and permanently based in Coimbra since 1537 (classified as a UNESCO World Heritage Site in 2013), the University of Coimbra combines its historic Alta and Sofia precinct with a second campus for Engineering and Technology and a third campus for Health Sciences.\n\nTeaching spans the Faculties of Arts and Humanities, Law, Medicine, Sciences and Technology (including Architecture, Informatics, Electrical and Computer, Mechanical, Chemical, and Civil Engineering), Pharmacy, Economics, Psychology and Education Sciences, and Sport Sciences and Physical Education, alongside the College of Arts and Institute for Interdisciplinary Research.',
        sourceUrls: [
          'https://www.uc.pt/en/sobrenos/history/',
          'https://www.uc.pt/en/facts/',
          'https://apps.uc.pt/courses/en/index',
        ],
      },
      {
        headingEn: 'Portuguese & EU national access (DGES) vs Coimbra direct cycles',
        audience: 'domestic',
        bodyEn:
          'Portuguese and EU/EEA national-status candidates enter 1st Cycle Bachelor’s and Integrated Master’s degrees through Portugal’s national higher-education competition administered by the Directorate-General for Higher Education (DGES) using Portuguese national entrance exams, or through special regimes such as Over-23, institution/course change, and degree-holder routes.\n\nApplications to 2nd Cycle Continuity and Advanced Specialisation Master’s programmes and 3rd Cycle Doctoral degrees are submitted directly through the University of Coimbra’s Academic Management Services.',
        sourceUrls: [
          'https://www.uc.pt/en/studyatuc/',
          'https://apps.uc.pt/courses/en/index',
          'https://www.dges.gov.pt/en',
        ],
      },
      {
        headingEn: 'International Bachelor’s & Integrated Master’s exam routes',
        bodyEn:
          'Non-EU/EEA international applicants applying to 1st Cycle Bachelor’s and Integrated Master’s degrees qualify through Coimbra’s International Student Statute using recognised secondary-leaving and university-access exams.\n\nAlongside Portuguese entrance exams, Brazil’s ENEM, China’s Gaokao/Liankao, Macao’s Joint Admission Examination, GCE A-Levels, and the International Baccalaureate (IB) Diploma, Coimbra accepts US SAT, AP Exams, and CLEP scores, Chile’s PAES, Colombia’s Examen 11 (Saber 11°), Cape Verde’s PGI, and exams covered under Resolution No. 619/2026 (with case-by-case Academic Management Services review for unlisted systems).',
        sourceUrls: [
          'https://www.uc.pt/en/studyatuc/international-students/',
          'https://www.uc.pt/en/studyatuc/international-students/bachelors-and-integrated-masters/outras-provas/',
        ],
      },
      {
        headingEn: 'Year Zero, Portuguese language courses, merit awards & study visas',
        audience: 'international',
        bodyEn:
          'Prospective international students who want academic or Portuguese-language preparation before starting a degree can apply to Coimbra’s Preparatory Programs, Year Zero, or Learn Portuguese courses, and admitted degree students are considered under published 1st Cycle and 2nd Cycle Merit Scholarship rules.\n\nNon-EU admittees arrange diploma recognition where required and apply for a Portuguese national study visa through their consular jurisdiction after receiving official admission documentation. Rules change frequently — verify current exam tables, tuition schedules, and Portuguese consular visa requirements on uc.pt and dges.gov.pt before acting.',
        sourceUrls: [
          'https://www.uc.pt/en/studyatuc/international-students/',
          'https://www.dges.gov.pt/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which international school-leaving and standardised tests does the University of Coimbra accept?',
        answerEn:
          'Coimbra’s published international undergraduate test list includes ENEM, IB Diploma, A-Levels, US SAT, AP Exams, and CLEP, China’s Gaokao/Liankao, Macao JAE, Chile’s PAES, Colombia’s Saber 11°, Cape Verde’s PGI, and Portuguese national admission exams, with case-by-case Academic Management Services review for other qualifications.',
        sourceUrls: ['https://www.uc.pt/en/studyatuc/international-students/bachelors-and-integrated-masters/outras-provas/'],
      },
      {
        questionEn: 'How are postgraduate degrees structured at the University of Coimbra?',
        answerEn:
          'Beyond 1st Cycle Bachelor’s and Integrated Study Cycle degrees, Coimbra’s course catalogue offers 2nd Cycle Continuity, Advanced Specialisation, and Lifelong Learning Master’s programmes as well as 3rd Cycle Doctoral studies.',
        sourceUrls: ['https://apps.uc.pt/courses/en/index'],
      },
    ],
    relatedExamSlugs: ['enem', 'sat', 'ap-exams', 'clep', 'a-levels', 'international-baccalaureate'],
    relatedCollegeSlugs: ['university-of-coimbra', 'university-of-porto', 'polytechnic-university-of-lisbon', 'iscte-university-institute-of-lisbon'],
    relatedGuideSlugs: [
      'polytechnic-university-of-lisbon-admission-guide',
      'enic-naric-credential-recognition-explained',
      'ects-credit-system-explained-for-international-students',
    ],
    sources: [
      { label: 'University of Coimbra — History (1290 Charter & 1537 Relocation)', url: 'https://www.uc.pt/en/sobrenos/history/' },
      { label: 'University of Coimbra — Facts & Figures (Public Institution & 2013 UNESCO Site)', url: 'https://www.uc.pt/en/facts/' },
      { label: 'University of Coimbra — Course Catalogue & Organisational Units', url: 'https://apps.uc.pt/courses/en/index' },
      { label: 'University of Coimbra — Study at UC (National & Direct Cycles)', url: 'https://www.uc.pt/en/studyatuc/' },
      { label: 'University of Coimbra — International Students Hub & Merit Scholarships', url: 'https://www.uc.pt/en/studyatuc/international-students/' },
      { label: 'University of Coimbra — Accepted International Undergraduate Exams (Resolution No. 619/2026)', url: 'https://www.uc.pt/en/studyatuc/international-students/bachelors-and-integrated-masters/outras-provas/' },
      { label: 'Directorate-General for Higher Education (DGES Portugal) — Higher Education Access', url: 'https://www.dges.gov.pt/en' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['University of Coimbra admission guide', 'study in Portugal with ENEM SAT IB', 'Coimbra international student statute', 'DGES Portugal university admission'],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },

  {
    slug: 'batumi-shota-rustaveli-state-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Batumi Shota Rustaveli State University Admission: MD & BSU',
    descriptionEn:
      'Admissions guide to Batumi Shota Rustaveli State University (BSU) in Adjara, Georgia: 7 faculties, English-taught Medical Doctor (MD) one-cycle track, Georgian degrees, and permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & heritage', value: 'Public state university on Rustaveli/Ninoshvili Street in Batumi, Adjara, Georgia (roots to 1935)' },
      { label: 'Academic structure', value: '7 faculties plus Vocational Programs Center, Master’s and Doctoral studies' },
      { label: 'English-medium degree', value: 'One-cycle Medical Doctor (MD) in the Faculty of Natural Sciences and Health Care' },
      { label: 'Post-arrival step', value: 'Georgian qualification recognition, student visa (where required) & Georgian residence permit' },
    ],
    sections: [
      {
        headingEn: 'Seven Black Sea faculties in Batumi from 1935 Teachers’ Institute roots',
        bodyEn:
          'Tracing its higher-education roots in Batumi to the 1935 Teachers’ Institute named after Shota Rustaveli in 1938, Batumi Shota Rustaveli State University (BSU) operates at 32/35 Rustaveli/Ninoshvili Street on Georgia’s Black Sea coast in the Autonomous Republic of Adjara.\n\nBSU’s seven faculties comprise Economics and Business (Business Administration, Economics, Finance), Exact Science and Education (Computer Sciences, Mathematics, Physics, Primary Education), Humanities, Law and Social Sciences (Law, International Relations, European Studies, Public Administration, Psychology), Natural Sciences and Health Care (Medical Doctor, Pharmacy, Physical Medicine and Medical Rehabilitation, Biology, Chemistry, Ecology, Geography), Technologies (Architecture, Civil, Electronics/Telecommunications/Internet, Oil and Gas, Food, and Agrarian Technologies), and Tourism.',
        sourceUrls: [
          'https://bsu.edu.ge/main/page/2-10/index.html?lang=en',
          'https://bsu.edu.ge/sub-25/program/2/index.html?lang=en',
        ],
      },
      {
        headingEn: 'Georgian national bachelor’s, one-cycle, master’s & vocational entry',
        audience: 'domestic',
        bodyEn:
          'Georgian domestic applicants enter BSU’s Georgian-taught undergraduate, one-cycle, postgraduate master’s, doctoral (PhD), and Center for Vocational Programs tracks under Ministry of Education and Science of Georgia national admission procedures and BSU’s published curriculum catalogue.',
        sourceUrls: [
          'https://bsu.edu.ge/sub-25/program/2/index.html?lang=en',
          'https://bsu.edu.ge/main/page/2-10/index.html?lang=en',
        ],
      },
      {
        headingEn: 'English-instructed Medical Doctor (MD) programme at BSU',
        bodyEn:
          'BSU’s English-instructed degree listing highlights the one-cycle Educational Program “Medical Doctor” (MD) delivered within the Faculty of Natural Sciences and Health Care. Prospective medical applicants should also check home-country medical-council rules (such as NMC NEET-UG and licensing rules for Indian citizens) before enrolling.',
        sourceUrls: [
          'https://bsu.edu.ge/main/page/2-126/index.html?lang=en',
          'https://bsu.edu.ge/sub-34/page/1900/index.html?lang=en',
        ],
      },
      {
        headingEn: 'Foreign degree-seeker steps, credential recognition & residence permits',
        audience: 'international',
        bodyEn:
          'International applicants apply through BSU’s “For Foreigners” degree-seeker framework, completing foreign qualification recognition through Georgia’s authorised education authorities and reviewing published Medical Doctor tuition fees, dormitory/housing guidance, and pre-departure visa requirements.\n\nAfter arriving in Batumi, international students complete post-arrival onboarding and apply for a Georgian student residence permit where required. Rules change frequently — verify current recognition steps, tuition schedules, and Georgian immigration requirements on bsu.edu.ge before acting.',
        sourceUrls: [
          'https://bsu.edu.ge/sub-34/page/1900/index.html?lang=en',
          'https://bsu.edu.ge/main/page/2-126/index.html?lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree programme is taught in English at Batumi Shota Rustaveli State University?',
        answerEn:
          'BSU’s Educational Programs Instructed in English page lists the one-cycle Medical Doctor (MD) programme hosted by the Faculty of Natural Sciences and Health Care.',
        sourceUrls: ['https://bsu.edu.ge/main/page/2-126/index.html?lang=en'],
      },
      {
        questionEn: 'What engineering and technology majors are listed in BSU’s Faculty of Technologies?',
        answerEn:
          'BSU’s undergraduate catalogue lists Architecture, Civil Engineering, Electronics, Telecommunications and Internet Engineering, Oil and Gas Engineering, Food Technology, and Agrarian Technologies.',
        sourceUrls: ['https://bsu.edu.ge/sub-25/program/2/index.html?lang=en'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['batumi-shota-rustaveli-state-university', 'tbilisi-state-university', 'ilia-state-university', 'georgian-technical-university'],
    relatedGuideSlugs: [
      'georgian-technical-university-admission-guide',
      'mbbs-in-georgia-for-indian-students',
      'mbbs-in-europe-for-indian-students-neet-and-nmc-rules',
    ],
    sources: [
      { label: 'Batumi Shota Rustaveli State University — History and Faculties', url: 'https://bsu.edu.ge/main/page/2-10/index.html?lang=en' },
      { label: 'BSU — Educational Programs Instructed in English (Medical Doctor MD)', url: 'https://bsu.edu.ge/main/page/2-126/index.html?lang=en' },
      { label: 'BSU — Catalogue of Educational Programs Across 7 Faculties', url: 'https://bsu.edu.ge/sub-25/program/2/index.html?lang=en' },
      { label: 'BSU — For Foreigners: Degree Seeker, Visa & Residence Permit Guide', url: 'https://bsu.edu.ge/sub-34/page/1900/index.html?lang=en' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Batumi Shota Rustaveli State University admission', 'BSU Batumi Medical Doctor MD English', 'study in Batumi Georgia', 'BSU Georgia faculties'],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'more-european-study-countries'],
  },

  // ─────────────────────────── USA (4) ───────────────────────────
  {
    slug: 'university-of-virginia-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Virginia (UVA) Admission: 12 Schools & Grad',
    descriptionEn:
      'Applying to the University of Virginia in Charlottesville: 12 academic schools, Arts & Sciences, Engineering, McIntire, Batten, Data Science, Darden, Law, Medicine, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Commonwealth campus', value: 'Public research university in Charlottesville serving the Commonwealth of Virginia' },
      { label: 'Academic structure', value: '12 schools spanning undergraduate, graduate, professional & certificate study' },
      { label: 'Largest school', value: 'College and Graduate School of Arts & Sciences (50+ UG majors, 24+ graduate programmes)' },
      { label: 'Graduate admissions', value: 'Decentralised applications managed individually by each of UVA’s 12 schools' },
    ],
    sections: [
      {
        headingEn: 'Charlottesville Grounds & UVA’s 12 academic schools',
        bodyEn:
          'Serving the Commonwealth of Virginia from Charlottesville, the University of Virginia (UVA) organises undergraduate, graduate, and professional instruction across 12 schools. The College and Graduate School of Arts & Sciences is the largest unit, encompassing more than 50 undergraduate majors and more than two dozen graduate programmes across the arts, humanities, social sciences, and physical sciences.\n\nAcross Grounds, UVA’s 12 schools also include the School of Engineering and Applied Science, School of Architecture, School of Data Science, McIntire School of Commerce, Frank Batten School of Leadership and Public Policy, School of Education and Human Development, School of Nursing, Darden School of Business, School of Law, School of Medicine, and School of Continuing and Professional Studies.',
        sourceUrls: [
          'https://www.virginia.edu/aboutuva/',
          'https://www.virginia.edu/academics/',
          'https://www.virginia.edu/graduate-admission/',
        ],
      },
      {
        headingEn: 'Virginia resident affordability & federal FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'As a public institution of the Commonwealth of Virginia, UVA distinguishes Virginia resident and out-of-state tuition and affordability schedules. U.S. citizens and eligible permanent residents complete the Free Application for Federal Student Aid (FAFSA) alongside UVA’s Tuition and Affordability instructions to be evaluated for federal grants, loans, work-study, and institutional aid.',
        sourceUrls: [
          'https://www.virginia.edu/aboutuva/',
          'https://www.virginia.edu/academics/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Decentralised graduate & professional admissions across 12 schools',
        bodyEn:
          'Graduate and professional admissions at UVA are school-specific rather than routed through a single university-wide form. Prospective master’s, doctoral, MBA, JD, and MD candidates select their target school from UVA’s Graduate Admission directory—such as the Graduate School of Arts & Sciences, School of Data Science, School of Engineering and Applied Science, Darden, McIntire, Batten, Law, Medicine, or Nursing—to follow that school’s application portal, prerequisite, and deadline rules.',
        sourceUrls: [
          'https://www.virginia.edu/graduate-admission/',
          'https://www.virginia.edu/academics/',
        ],
      },
      {
        headingEn: 'International Cavaliers: school-level requirements & F-1 status',
        audience: 'international',
        bodyEn:
          'International undergraduate and postgraduate applicants verify school-specific academic transcript, credential, and English-language expectations directly with their target UVA school before applying. Admitted degree-seeking students requiring U.S. student sponsorship complete SEVIS Form I-20 financial documentation for consular F-1 visa issuance.\n\nRules change frequently — verify current undergraduate and graduate deadlines, testing policies, and F-1 visa guidance on virginia.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.virginia.edu/graduate-admission/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many schools make up the University of Virginia, and how do graduate applicants apply?',
        answerEn:
          'UVA comprises 12 schools—including Arts & Sciences, Engineering and Applied Science, Data Science, Architecture, McIntire Commerce, Batten Public Policy, Education, Nursing, Continuing and Professional Studies, Darden Business, Law, and Medicine—and each school sets its own graduate admission policies and portal.',
        sourceUrls: ['https://www.virginia.edu/graduate-admission/', 'https://www.virginia.edu/academics/'],
      },
      {
        questionEn: 'How broad is the College and Graduate School of Arts & Sciences at UVA?',
        answerEn:
          'It is the largest of UVA’s 12 schools, offering more than 50 undergraduate majors and more than two dozen graduate programmes across liberal arts, social sciences, humanities, and physical sciences.',
        sourceUrls: ['https://www.virginia.edu/academics/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-virginia', 'virginia-tech', 'george-mason-university', 'university-of-north-carolina-at-chapel-hill'],
    relatedGuideSlugs: [
      'how-to-get-into-virginia-tech',
      'george-mason-university-admission-guide',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'University of Virginia — About UVA (Commonwealth Public Institution)', url: 'https://www.virginia.edu/aboutuva/' },
      { label: 'University of Virginia — Academics & 12 Schools Overview', url: 'https://www.virginia.edu/academics/' },
      { label: 'University of Virginia — Graduate Admission Directory Across 12 Schools', url: 'https://www.virginia.edu/graduate-admission/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 International Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['University of Virginia admission guide', 'UVA Charlottesville 12 schools', 'UVA graduate admission Darden Data Science Engineering', 'study at UVA'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-grad-school'],
  },

  {
    slug: 'university-of-north-carolina-at-chapel-hill-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UNC-Chapel Hill Admission Guide: EA/RD, GPA Testing & Grad',
    descriptionEn:
      'Complete guide to UNC-Chapel Hill admissions: Common App October 15 Early Action and January 15 Regular Decision, UNC System 2.8 GPA SAT/ACT policy, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Public heritage', value: 'Public research university in Chapel Hill, NC (opened to students in 1795)' },
      { label: 'First-year deadlines', value: 'Non-binding Early Action Oct 15; Regular Decision Jan 15; May 1 confirmation' },
      { label: 'First-year SAT/ACT rule', value: 'Optional with a weighted GPA of 2.8 or above on a 4.0 scale ($85 fee or waiver)' },
      { label: 'Graduate & professional', value: 'The Graduate School online portal plus professional schools (Kenan-Flagler, Law, Medicine, Gillings)' },
    ],
    sections: [
      {
        headingEn: 'Chapel Hill schools & Common Application first-year deadlines',
        bodyEn:
          'Opened to students in 1795 in Chapel Hill, North Carolina, the University of North Carolina at Chapel Hill spans the College of Arts and Sciences (including the Department of Computer Science in Brooks Computer Science Building), Kenan-Flagler Business School, Hussman School of Journalism and Media, Gillings School of Global Public Health, School of Data and Information Sciences, Eshelman School of Pharmacy, Adams School of Dentistry, and Schools of Medicine, Law, Nursing, Education, Government, Social Work, and Civic Life and Leadership.\n\nFirst-year undergraduates apply via the Common Application ($85 non-refundable fee or waiver) with an official transcript, school report, personal essay, and letter of recommendation. Non-binding Early Action closes October 15 (decisions by December 20 for verified North Carolina residents and February 15 for other applicants), Regular Decision closes January 15 (decisions March 31), and enrollment confirmation falls on May 1. Under the UNC System rule on Carolina’s first-year page, SAT or ACT scores are optional for applicants holding a weighted GPA of 2.8 or above on a 4.0 scale.',
        sourceUrls: [
          'https://www.unc.edu/about/',
          'https://www.unc.edu/schools/',
          'https://cs.unc.edu/about/',
          'https://admissions.unc.edu/apply/types-of-applications/first-year/',
        ],
      },
      {
        headingEn: 'North Carolina Residency Determination Service, Carolina Covenant & FAFSA',
        audience: 'domestic',
        bodyEn:
          'In-state tuition and the December 20 Early Action decision release for North Carolina residents require residency confirmation through North Carolina’s Residency Determination Service (RDS). Domestic applicants file the FAFSA to be considered for federal aid and institutional programmes such as the Carolina Covenant for eligible low-income students, and can optionally indicate interest in Honors Carolina, Global Gap Year Fellowship, or Carolina Global Launch on the Common App.',
        sourceUrls: [
          'https://admissions.unc.edu/apply/types-of-applications/first-year/',
          'https://www.unc.edu/about/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'The Graduate School & Chapel Hill professional degree admissions',
        bodyEn:
          'Master’s and doctoral research programmes administered by The Graduate School use UNC’s online Graduate School application instructions, where departments specify deadlines, academic transcripts, recommendations, and funding/fellowship consideration (including Royster Society and departmental assistantships). Candidates targeting professional degrees—such as JD, MD, DDS, PharmD, or MBA—check the relevant UNC professional school’s own admissions instructions.',
        sourceUrls: [
          'https://gradschool.unc.edu/admissions/',
          'https://gradschool.unc.edu/admissions/instructions/',
          'https://www.unc.edu/schools/',
        ],
      },
      {
        headingEn: 'International Tar Heels: transcripts, English proficiency & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year and graduate applicants submit official academic records and follow UNC’s international instructions for foreign transcripts and English-proficiency documentation before enrolling on F-1 student status.\n\nAdmitted international students complete financial certification to obtain Form I-20 prior to booking a U.S. consular visa interview. Rules change frequently — verify current GPA/testing policies, fees, and F-1 visa requirements on admissions.unc.edu, gradschool.unc.edu, and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.unc.edu/apply/types-of-applications/first-year/',
          'https://gradschool.unc.edu/admissions/instructions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are UNC-Chapel Hill’s Early Action and Regular Decision dates?',
        answerEn:
          'Non-binding Early Action is due October 15 (with decisions by December 20 for confirmed North Carolina residents and February 15 for all other applicants), Regular Decision is due January 15 (decisions March 31), and the enrollment confirmation deadline for both rounds is May 1.',
        sourceUrls: ['https://admissions.unc.edu/apply/types-of-applications/first-year/'],
      },
      {
        questionEn: 'When are SAT or ACT scores optional for UNC-Chapel Hill first-year applicants?',
        answerEn:
          'UNC-Chapel Hill’s first-year application guide states that SAT or ACT scores are optional for applicants presenting a weighted GPA of 2.8 or above on a 4.0 scale.',
        sourceUrls: ['https://admissions.unc.edu/apply/types-of-applications/first-year/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-north-carolina-at-chapel-hill', 'north-carolina-state-university', 'duke-university', 'university-of-virginia'],
    relatedGuideSlugs: [
      'how-to-get-into-nc-state',
      'how-to-get-into-duke',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'UNC-Chapel Hill — About the University (1795 Opening & Carolina Covenant)', url: 'https://www.unc.edu/about/' },
      { label: 'UNC-Chapel Hill — Academic Schools Directory', url: 'https://www.unc.edu/schools/' },
      { label: 'UNC Department of Computer Science — Brooks Building Overview', url: 'https://cs.unc.edu/about/' },
      { label: 'UNC Undergraduate Admissions — First-Year Application, Deadlines & GPA Rule', url: 'https://admissions.unc.edu/apply/types-of-applications/first-year/' },
      { label: 'UNC Graduate School — Graduate Admissions Overview', url: 'https://gradschool.unc.edu/admissions/' },
      { label: 'UNC Graduate School — Instructions for Graduate Applicants', url: 'https://gradschool.unc.edu/admissions/instructions/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['UNC Chapel Hill admission guide', 'UNC Early Action October 15 deadline', 'UNC System 2.8 GPA SAT ACT policy', 'UNC Graduate School admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-undergrad-admissions-strategy'],
  },

  {
    slug: 'west-virginia-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'West Virginia University (WVU) Admission: Rolling, Grad & Visas',
    descriptionEn:
      'Step-by-step admissions guide to West Virginia University in Morgantown: rolling freshman deadlines, test-optional policy, English score table, 2.75 GPA graduate entry, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Morgantown R1 & WVU System', value: 'Public land-grant R1 university founded 1867 (11 Morgantown colleges + Beckley & Keyser)' },
      { label: 'Freshman rolling deadlines', value: 'August 1 for Fall and December 1 for Spring via WVU App or Common App' },
      { label: 'Graduate baseline', value: 'Minimum 2.75/4.0 bachelor’s GPA, official transcripts & $75 graduate fee' },
      { label: 'Undergrad English options', value: 'IELTS 6.5, TOEFL iBT 79 (4.0 post-Jan 2026), Duolingo 105, PTE 53, SAT EBRW 570, ACT Eng 24' },
    ],
    sections: [
      {
        headingEn: 'Morgantown 11-college R1 campus, Byrd Health Sciences & WVU System',
        bodyEn:
          'Founded in 1867 in Morgantown as West Virginia’s public land-grant institution and accredited by the Higher Learning Commission, West Virginia University (WVU) delivers more than 300 baccalaureate, master’s, doctoral, and professional majors across 11 Morgantown colleges and schools, the five-school Robert C. Byrd Health Sciences Center, WVU Institute of Technology in Beckley, and WVU Potomac State College in Keyser.\n\nFirst-time freshmen apply year-round under WVU’s rolling admissions policy through the WVU application or the Common Application, with final material cutoffs of August 1 for Fall entry and December 1 for Spring entry. No essays or recommendation letters are required for general freshman review, and SAT/ACT scores are optional for an admissions decision (with superscoring available where submitted, and specific majors or scholarships able to require scores).',
        sourceUrls: [
          'https://www.wvu.edu/about-wvu/wvu-facts/',
          'https://catalog.wvu.edu/undergraduate/',
          'https://catalog.wvu.edu/undergraduate/admission/',
          'https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/',
        ],
      },
      {
        headingEn: 'West Virginia resident fees, HiSET/GED & domestic FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'WVU’s freshman application fee is US$20 for West Virginia residents and US$65 for out-of-state domestic applicants, and the Undergraduate Catalog also sets pathways for HiSET/GED holders, home-schooled students, AP/CLEP/IB credit, and transfers. Domestic students submit unofficial transcripts in WVU Gateway for initial review (followed by official high-school transcripts) and complete the FAFSA for federal and state financial aid.',
        sourceUrls: [
          'https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/',
          'https://catalog.wvu.edu/undergraduate/admission/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'First-time graduate admissions: 2.75 GPA standard & official transcripts',
        bodyEn:
          'Applicants to WVU master’s and doctoral programmes submit the online graduate application with a US$75 fee (waivers apply for current WVU/WVU Medicine employees, U.S. active-duty military/veterans, and AmeriCorps/Peace Corps members). Regular graduate admission requires a bachelor’s degree from an accredited institution with at least a 2.75 cumulative GPA on a 4.0 scale—though individual departments may enforce higher GPAs—and official undergraduate transcripts sent directly via Parchment, National Student Clearinghouse, or sealed mail.',
        sourceUrls: [
          'https://graduateadmissions.wvu.edu/how-to-apply/first-time-graduate-applicant',
          'https://nces.ed.gov/collegenavigator/?id=238032',
        ],
      },
      {
        headingEn: 'International Mountaineers: English minimums, exemptions & visas',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants pay a US$75 application fee and meet regular undergraduate English proficiency—with no sub-score minimums once the overall mark is met—via Academic IELTS 6.5, TOEFL iBT 79 through January 2026 or 4.0 after January 2026 (Home Edition accepted; TOEFL ITP and General IELTS not accepted), TOEFL Essentials 9.0, Duolingo English Test 105, PTE Academic/PTE Express 53, SAT EBRW 570, or ACT English 24. Exemptions cover citizens of WVU’s qualifying-country list (including Canada, the UK, Australia, New Zealand, Ireland, India, Nigeria, Ghana, Kenya, and others) as well as IB Diploma, GCSE/GCE English C/4+, or 24+ transferable English-medium university credits.\n\nAdmitted international students submit financial documents for Form I-20 issuance and enroll in required student health insurance. Rules change frequently — verify current major capacities, fees, and F-1 visa steps on wvu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/',
          'https://www.wvu.edu/admissions/undergraduate/how-to-apply/international-students/english-language-proficiency-requirements/',
          'https://catalog.wvu.edu/undergraduate/admission/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English-proficiency scores and exemptions apply to WVU international freshmen?',
        answerEn:
          'WVU’s regular undergraduate minimums are IELTS Academic 6.5, TOEFL iBT 79 (or 4.0 after January 2026), TOEFL Essentials 9.0, Duolingo 105, PTE Academic 53, SAT EBRW 570, or ACT English 24, with exemptions for listed qualifying nationalities, IB Diplomas, GCSE/GCE English C/4+, or 24+ transferable English-medium credits.',
        sourceUrls: ['https://www.wvu.edu/admissions/undergraduate/how-to-apply/international-students/english-language-proficiency-requirements/'],
      },
      {
        questionEn: 'What are WVU’s rolling freshman deadlines and minimum graduate GPA?',
        answerEn:
          'First-time freshman materials must arrive by August 1 for Fall or December 1 for Spring (earlier for capacity-restricted majors), while regular graduate admission requires at least a 2.75/4.0 undergraduate GPA unless a department sets a higher threshold.',
        sourceUrls: [
          'https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/',
          'https://graduateadmissions.wvu.edu/how-to-apply/first-time-graduate-applicant',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'pte-academic', 'sat', 'act', 'ged'],
    relatedCollegeSlugs: ['west-virginia-university', 'marshall-university', 'west-virginia-state-university', 'university-of-virginia'],
    relatedGuideSlugs: [
      'marshall-university-admission-guide',
      'west-virginia-state-university-admission-guide',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'West Virginia University — WVU Facts (1867 Land-Grant & R1 System)', url: 'https://www.wvu.edu/about-wvu/wvu-facts/' },
      { label: 'WVU 2026–27 Academic Catalog — Undergraduate Campus & Byrd Health Sciences Overview', url: 'https://catalog.wvu.edu/undergraduate/' },
      { label: 'WVU 2026–27 Academic Catalog — Undergraduate Admissions Policies', url: 'https://catalog.wvu.edu/undergraduate/admission/' },
      { label: 'WVU Undergraduate Admissions — Apply as a First-Time Freshman', url: 'https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/' },
      { label: 'WVU Undergraduate Admissions — International English Language Proficiency Requirements', url: 'https://www.wvu.edu/admissions/undergraduate/how-to-apply/international-students/english-language-proficiency-requirements/' },
      { label: 'WVU Graduate Admissions — First-Time Graduate Applicant Instructions', url: 'https://graduateadmissions.wvu.edu/how-to-apply/first-time-graduate-applicant' },
      { label: 'NCES College Navigator — West Virginia University (IPEDS ID 238032)', url: 'https://nces.ed.gov/collegenavigator/?id=238032' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['West Virginia University admission guide', 'WVU Morgantown freshman rolling deadline', 'WVU international IELTS TOEFL Duolingo scores', 'WVU graduate admissions 2.75 GPA'],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },

  {
    slug: 'tulane-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Tulane University Admission Guide: Newcomb-Tulane & Grad',
    descriptionEn:
      'Admissions guide to Tulane University in New Orleans: 1834 founding, Newcomb-Tulane College, 9 academic schools, graduate GRE and TOEFL/IELTS/Duolingo rules, IPEDS costs, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & location', value: 'Private AAU research university on St. Charles Avenue in New Orleans, Louisiana (founded 1834)' },
      { label: 'Undergraduate home', value: 'Newcomb-Tulane College across Tulane’s cross-disciplinary majors and minors' },
      { label: 'Graduate testing', value: 'Programme-specific GRE plus TOEFL, IELTS, and/or Duolingo English Test (DET)' },
      { label: 'Reported 2024–25 tuition', value: 'US$68,678 undergraduate tuition & fees; US$67,004 avg graduate tuition + US$2,306 fees (NCES)' },
    ],
    sections: [
      {
        headingEn: 'Newcomb-Tulane College & nine academic schools in New Orleans',
        bodyEn:
          'Founded in 1834 as The Medical College of Louisiana in New Orleans and a member of the Association of American Universities (AAU), Tulane University combines an undergraduate academic home—Newcomb-Tulane College, where all full-time undergraduates enter for advising, honours, and cross-disciplinary study—with nine academic schools.\n\nAcross its St. Charles Avenue and downtown New Orleans presence, Tulane’s graduate and professional schools include the Freeman School of Business, School of Science and Engineering, School of Liberal Arts, School of Architecture and Built Environment, Weatherhead School of Public Health and Tropical Medicine, School of Social Work, and School of Medicine.',
        sourceUrls: [
          'https://tulane.edu/about',
          'https://tulane.edu/academics',
          'https://tulane.edu/graduate-admission',
        ],
      },
      {
        headingEn: 'Undergraduate pathways, 2024–25 IPEDS cost schedule & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Tulane’s Admission & Aid hub organises separate entry tracks for first-year and transfer undergraduates, working adults, and online programmes. According to NCES College Navigator (IPEDS ID 160755), Tulane’s reported 2024–2025 undergraduate tuition and fees were US$68,678 (with US$18,868 on-campus food and housing, totalling US$91,686 estimated expenses), and 60% of full-time beginning undergraduates in 2023–2024 received institutional grant or scholarship aid.\n\nU.S. citizens and eligible non-citizens file the FAFSA alongside Tulane’s financial-aid requirements to be evaluated for federal grants, loans, work-study, and institutional need-based or merit aid.',
        sourceUrls: [
          'https://tulane.edu/admission-aid',
          'https://nces.ed.gov/collegenavigator/?id=160755',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate & doctoral admissions, GRE codes & PhD fellowships',
        bodyEn:
          'Graduate and professional candidates apply by school and programme through Tulane’s Graduate & Professional Admissions Application Portal, submitting academic transcripts, recommendation letters, and programme-specific statements of purpose, CVs, and GRE General Test scores (using school-specific ETS codes such as 6173 for Science and Engineering, 6197 for Freeman Business, 6809 for Weatherhead Public Health, 6183 for Liberal Arts, and 6798 for Architecture).\n\nTulane reports that graduate programmes award their own scholarships, fellowships, and assistantships, and most doctoral students receive a fellowship or assistantship comprising a stipend plus tuition waiver; NCES lists 2024–2025 average graduate tuition at US$67,004 plus US$2,306 in fees.',
        sourceUrls: [
          'https://tulane.edu/graduate-admission',
          'https://nces.ed.gov/collegenavigator/?id=160755',
        ],
      },
      {
        headingEn: 'International applicants: TOEFL, IELTS, Duolingo & F-1 visas',
        audience: 'international',
        bodyEn:
          'International graduate applicants demonstrate English proficiency through TOEFL, IELTS, and/or the Duolingo English Test (DET) according to their target school’s criteria, while international undergraduate candidates follow Tulane’s international undergraduate document and testing instructions.\n\nAdmitted students requiring F-1 sponsorship submit financial documentation for Form I-20 issuance before applying for a U.S. student visa. Rules change frequently — verify current 2026–2027 tuition, deadlines, and SEVIS visa rules on tulane.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://tulane.edu/graduate-admission',
          'https://tulane.edu/admission-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do undergraduate and graduate entry structures differ at Tulane University?',
        answerEn:
          'All full-time undergraduates enter Tulane through Newcomb-Tulane College regardless of major, whereas master’s, doctoral, and professional applicants apply directly to their specific Tulane school and programme.',
        sourceUrls: ['https://tulane.edu/academics', 'https://tulane.edu/graduate-admission'],
      },
      {
        questionEn: 'Which standardized and English proficiency tests are used in Tulane graduate admissions?',
        answerEn:
          'Depending on the programme, graduate applicants submit GRE General Test scores to their school’s ETS code, and international applicants typically establish English proficiency through TOEFL, IELTS, and/or the Duolingo English Test (DET).',
        sourceUrls: ['https://tulane.edu/graduate-admission'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'gre'],
    relatedCollegeSlugs: ['tulane-university', 'louisiana-state-university', 'xavier-university-of-louisiana', 'lsu-new-orleans'],
    relatedGuideSlugs: [
      'louisiana-state-university-admission-guide',
      'xavier-university-of-louisiana-admission-guide',
      'ds-160-form-for-f1-student-visa',
    ],
    sources: [
      { label: 'Tulane University — About Tulane (Founded 1834 & AAU Membership)', url: 'https://tulane.edu/about' },
      { label: 'Tulane University — Academics, Newcomb-Tulane College & Nine Schools', url: 'https://tulane.edu/academics' },
      { label: 'Tulane University — Admission & Aid Pathways', url: 'https://tulane.edu/admission-aid' },
      { label: 'Tulane University — Graduate Admission, GRE/TOEFL Codes & Doctoral Funding', url: 'https://tulane.edu/graduate-admission' },
      { label: 'NCES College Navigator — Tulane University of Louisiana (IPEDS ID 160755)', url: 'https://nces.ed.gov/collegenavigator/?id=160755' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Tulane University admission guide', 'Newcomb-Tulane College New Orleans', 'Tulane graduate admission GRE TOEFL Duolingo', 'Tulane tuition IPEDS'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'us-grad-school'],
  },

  // ─────────────────────────── CANADA (4) ───────────────────────────
  {
    slug: 'acadia-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Acadia University Admission Guide: Wolfville UG, CS & Grad',
    descriptionEn:
      'Step-by-step guide to Acadia University in Wolfville, Nova Scotia: 200+ degree options, March 1 scholarship deadline, Jodrey Computer Science, supervisor-first graduate entry, and study permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & campus', value: 'Public university in Wolfville, Annapolis Valley, Nova Scotia (founded 1838)' },
      { label: 'UG opening & scholarship date', value: 'Apply from Sept 21 / Oct 1; March 1 deadline for entrance scholarship consideration' },
      { label: 'International UG fee', value: 'CA$40 online application processing fee plus certified transcripts & English test' },
      { label: 'Graduate thesis rule', value: 'Prior faculty supervisor consent required before starting research master’s applications' },
    ],
    sections: [
      {
        headingEn: 'Wolfville campus faculties & Jodrey School of Computer Science',
        bodyEn:
          'Founded in 1838 in Wolfville between the Bay of Fundy and Nova Scotia’s Annapolis Valley, Acadia University offers more than 200 degree combinations across the Faculty of Arts, the Faculty of Pure & Applied Science (including the Jodrey School of Computer Science offering BCS, BACS with Game Development, Software Development, and Mobile/Ubiquitous Computing options, Data Analytics, and MSc thesis study, alongside Biology, Chemistry, Engineering BASc/CAS, Environmental Science, Geology, Mathematics & Statistics, Nutrition & Dietetics, Physics, and Psychology), and the Faculty of Professional Studies (Business Administration BBA, Community Development, Education BEd/MEd/PhD, Kinesiology, Music, and Nursing BScN).',
        sourceUrls: [
          'https://www2.acadiau.ca/about-acadia/history.html',
          'https://www2.acadiau.ca/academics.html',
          'https://cs.acadiau.ca/home.html',
        ],
      },
      {
        headingEn: 'Canadian high-school, transfer & Nova Scotia direct applications',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary-school, transfer, mature, and homeschooled applicants apply directly online through Acadia’s admissions portal—most bachelor’s degrees are four-year direct-entry programmes, while professional tracks such as the Bachelor of Education require prior university study.\n\nApplications open in autumn, and students seeking entrance scholarships (Acadia reports CA$8 million awarded annually in scholarships and financial aid) must apply by March 1 for mid-April scholarship notification.',
        sourceUrls: [
          'https://www2.acadiau.ca/academics.html',
          'https://www2.acadiau.ca/admissions.html',
          'https://www2.acadiau.ca/admissions/application-process/international-students.html',
        ],
      },
      {
        headingEn: 'Eighteen graduate programmes & mandatory supervisor consent',
        bodyEn:
          'Acadia offers 18 master’s and doctoral programmes—typically one to two years for master’s degrees such as MSc Computer Science, Biology, Chemistry, Geology, Environmental Science, Mathematics & Statistics, Applied Geomatics, Applied Kinesiology, MA English/Politics/Sociology, MEd/Counselling, and the PhD in Educational Studies.\n\nFor thesis-based research departments, applicants must email faculty members aligned with their research area and secure a prospective Acadia supervisor’s consent (and project/funding confirmation where required) before starting the formal graduate application.',
        sourceUrls: [
          'https://www2.acadiau.ca/academics.html',
          'https://www2.acadiau.ca/admissions/graduate-application.html',
        ],
      },
      {
        headingEn: 'International students: CA$40 fee, certified transcripts & Study Permit',
        audience: 'international',
        bodyEn:
          'International undergraduate applications open after September 21 (with the March 1 entrance-scholarship cutoff) and require a CA$40 online processing fee, certified sealed school/post-secondary transcripts, and official English-proficiency results where English is not the applicant’s first language; Acadia evaluates country-specific credentials individually across applicants from 50+ countries.\n\nAdmitted international students use their Acadia acceptance documentation to apply for an IRCC Canadian Study Permit (and provincial attestation letter where required). Rules change frequently — verify current programme availability by country, English minimums, and IRCC permit rules on acadiau.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www2.acadiau.ca/admissions/application-process/international-students.html',
          'https://www2.acadiau.ca/admissions/graduate-application.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Acadia University’s deadline for entrance scholarship consideration?',
        answerEn:
          'Undergraduate applicants must submit their application by March 1 to be considered for an Acadia entrance scholarship, with selected recipients notified by mid-April.',
        sourceUrls: ['https://www2.acadiau.ca/admissions/application-process/international-students.html'],
      },
      {
        questionEn: 'Do research master’s applicants need a supervisor before applying to Acadia?',
        answerEn:
          'Yes. Acadia’s graduate application guide instructs research-stream applicants to contact aligned departmental faculty and obtain a potential supervisor’s consent before submitting the online application.',
        sourceUrls: ['https://www2.acadiau.ca/admissions/graduate-application.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['acadia-university', 'dalhousie-university', 'cape-breton-university', 'mount-saint-vincent-university'],
    relatedGuideSlugs: [
      'dalhousie-university-admission-guide',
      'applying-to-canadian-universities-as-a-domestic-student',
      'getting-foreign-school-systems-recognised-in-canada',
    ],
    sources: [
      { label: 'Acadia University — History (Founded 1838 in Wolfville)', url: 'https://www2.acadiau.ca/about-acadia/history.html' },
      { label: 'Acadia University — Academic Faculties, 200+ Undergraduate Options & 18 Graduate Programs', url: 'https://www2.acadiau.ca/academics.html' },
      { label: 'Jodrey School of Computer Science — BCS, BACS & MSc Programs', url: 'https://cs.acadiau.ca/home.html' },
      { label: 'Acadia University — Admissions Hub & Scholarships Overview', url: 'https://www2.acadiau.ca/admissions.html' },
      { label: 'Acadia University — International Undergraduate Application Process & March 1 Deadline', url: 'https://www2.acadiau.ca/admissions/application-process/international-students.html' },
      { label: 'Acadia University — Graduate Application Process & Supervisor Consent', url: 'https://www2.acadiau.ca/admissions/graduate-application.html' },
      { label: 'IRCC — Study in Canada: Official Study Permit Rules', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Acadia University admission guide', 'Acadia Wolfville Nova Scotia international students', 'Jodrey School of Computer Science Acadia', 'Acadia graduate supervisor requirement'],
    tags: ['canada-admissions', 'atlantic-and-prairie-universities-canada', 'study-permit-canada'],
  },

  {
    slug: 'laurentian-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Laurentian University Admission: Bilingual English/French & Grad',
    descriptionEn:
      'Complete admission guide to Laurentian University in Greater Sudbury, Ontario: English and French programmes, Goodman Mines & McEwen Architecture, graduate deadlines, and study permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Bilingual Sudbury campus', value: 'Public bilingual (English/French) university in Greater Sudbury, Ontario (established 1960)' },
      { label: 'Signature schools', value: 'Goodman School of Mines, Harquail Earth Sciences, McEwen Architecture & Forensic Sciences' },
      { label: 'Intl graduate deadlines', value: 'June 15 (Sept intake), Oct 15 (Jan intake), Feb 15 (May intake), or earlier programme date' },
      { label: 'Language flexibility', value: 'English or French proficiency matched to programme medium (2-year test validity)' },
    ],
    sections: [
      {
        headingEn: 'Four faculties & bilingual English-French schools in Greater Sudbury',
        bodyEn:
          'Established in 1960 on Ramsey Lake Road in Greater Sudbury, Ontario, Laurentian University teaches in both English and French across four degree faculties—Arts; Education and Health; Management; and Science, Engineering and Architecture—supported by the Faculty of Graduate Studies.\n\nConstituent schools include the School of Engineering and Computer Science, Goodman School of Mines, Harquail School of Earth Sciences, McEwen School of Architecture, School of Business Administration, School of Nursing, School of Indigenous Relations, School of Kinesiology and Health Sciences, School of Social Work, and School of Speech-Language Pathology.',
        sourceUrls: [
          'https://laurentian.ca/about/facts-figures/history-laurentian-university',
          'https://laurentian.ca/academics/graduate-programs',
          'https://laurentian.ca/apply',
        ],
      },
      {
        headingEn: 'Canadian undergraduate & domestic graduate intake deadlines',
        audience: 'domestic',
        bodyEn:
          'Laurentian’s Apply hub provides dedicated guides for full-time Canadian undergraduate, part-time/non-degree, and Canadian graduate applicants. Domestic graduate candidates submit complete my.laurentian.ca checklists by August 1 for September entry, December 1 for January entry, or April 1 for May entry—unless an earlier programme-specific deadline applies, such as January 15 for Master of Social Work, February 1 for Master of Architecture, Clinical Psychology, MSc Nursing, MHA, or PhD Materials Sciences, and March 1 for Master of Science Communication.',
        sourceUrls: [
          'https://laurentian.ca/apply',
          'https://laurentian.ca/academics/admissions/graduate',
        ],
      },
      {
        headingEn: 'Master’s & PhD tracks in mining, boreal ecology, architecture & forensics',
        bodyEn:
          'Graduate offerings in English, French, hybrid, and online formats include M.Arch., M.A.Sc./M.Eng. and PhD in Engineering Science, M.Sc. Geology, M.Sc. Computational Sciences, Master of Forensic Science (MFS), MBA, Online Master of Health Administration (MHA), PhD in Biomolecular Sciences, PhD in Boreal Ecology, and French-medium master’s tracks such as Maîtrise en administration de la santé and orthophonie.',
        sourceUrls: [
          'https://laurentian.ca/academics/graduate-programs',
          'https://laurentian.ca/academics/admissions/graduate',
        ],
      },
      {
        headingEn: 'International deadlines, English/French waivers & IRCC Study Permit',
        audience: 'international',
        bodyEn:
          'International graduate applicants face earlier general deadlines—June 15 for September, October 15 for January, and February 15 for May (or any earlier programme-specific cutoff)—to leave time for study-permit processing.\n\nApplicants prove proficiency in either English or French according to their chosen programme’s medium: English exemptions cover 3 years of full-time study in an English-medium institution in a dominant-English country or Canada, IB English A (HL/SL) score 4+, GCE O-level English grade C+, or AS/A-levels taught in English, while others submit an approved test (completed within 2 years) or English Academic Preparation (EAP); French-programme candidates submit approved French tests (such as TEF, DELF/DALF, or TCF). Rules change frequently — verify current language tables and IRCC Study Permit rules on laurentian.ca and canada.ca before acting.',
        sourceUrls: [
          'https://laurentian.ca/academics/admissions/graduate',
          'https://laurentian.ca/academics/admissions/language-requirements',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Laurentian University’s general graduate deadlines differ for domestic vs international applicants?',
        answerEn:
          'Where no earlier programme-specific date applies, domestic graduate deadlines are August 1 (September), December 1 (January), and April 1 (May), whereas international graduate deadlines are June 15 (September), October 15 (January), and February 15 (May).',
        sourceUrls: ['https://laurentian.ca/academics/admissions/graduate'],
      },
      {
        questionEn: 'Who qualifies for an exemption from Laurentian’s English-proficiency test requirement?',
        answerEn:
          'Laurentian exempts applicants with 3 years of full-time English-school study in Canada or a dominant-English country, bilingual Francophone Canadians (or 3 Canadian high-school years plus ENG 4U), IB English A score 4+, O-level English grade C+, or AS/A-level subjects taught in English.',
        sourceUrls: ['https://laurentian.ca/academics/admissions/language-requirements'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic', 'tef-canada', 'delf-dalf'],
    relatedCollegeSlugs: ['laurentian-university', 'lakehead-university', 'university-of-ottawa', 'carleton-university'],
    relatedGuideSlugs: [
      'lakehead-university-admission-guide',
      'university-of-ottawa-admission-guide',
      'french-language-requirements-for-canada',
    ],
    sources: [
      { label: 'Laurentian University — History (Established 1960 & Bilingual Degree Heritage)', url: 'https://laurentian.ca/about/facts-figures/history-laurentian-university' },
      { label: 'Laurentian University — Graduate Programs Across Four Faculties', url: 'https://laurentian.ca/academics/graduate-programs' },
      { label: 'Laurentian University — Apply Hub for Canadian & International Applicants', url: 'https://laurentian.ca/apply' },
      { label: 'Laurentian University — Domestic, International & Program-Specific Graduate Deadlines', url: 'https://laurentian.ca/academics/admissions/graduate' },
      { label: 'Laurentian University — English & French Language Proficiency Requirements', url: 'https://laurentian.ca/academics/admissions/language-requirements' },
      { label: 'IRCC — Study in Canada: Official Study Permit Rules', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Laurentian University admission guide', 'Laurentian Sudbury bilingual admissions', 'Goodman School of Mines McEwen Architecture', 'Laurentian international graduate deadlines'],
    tags: ['canada-admissions', 'ontario-universities-and-ouac-in-depth', 'english-and-french-tests-for-canada-in-depth'],
  },

  {
    slug: 'george-brown-polytechnic-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'George Brown Polytechnic Admission: OCAS, Degrees & English',
    descriptionEn:
      'Applying to George Brown Polytechnic in downtown Toronto: Casa Loma, St. James & Waterfront campuses, OCAS vs direct international portal, English score table, and IRCC study permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Downtown Toronto campuses', value: 'Chartered 1967 (opened 1968); Casa Loma, St. James & Waterfront campuses (200+ programmes)' },
      { label: 'Domestic vs intl portals', value: 'Ontario Colleges (OCAS + CA$500 deposit) for domestic; direct International Portal for overseas' },
      { label: 'Degree/PG English minimums', value: 'IELTS 6.5 (min 6.0), TOEFL 84 degree / 88 PG, Duolingo 120, PTE 60, CAEL 70, Cambridge 176' },
      { label: 'Credit-only health exceptions', value: 'BScN Honours (S318), Practical Nursing (S121) & Dental tracks require an English course credit' },
    ],
    sections: [
      {
        headingEn: 'Four faculties across Casa Loma, St. James & Waterfront Toronto',
        bodyEn:
          'Founded in 1967 during Ontario’s public college establishment and opened in 1968 in downtown Toronto, George Brown Polytechnic delivers 200+ career-focused certificates, diplomas, honours bachelor’s degrees, apprenticeships, and postgraduate programmes across Casa Loma, St. James, and Waterfront campuses (plus locations at TMU, Sunnybrook, Fashion Exchange, and the Young Centre for the Performing Arts).\n\nFour faculties group its schools: Applied Science, Construction & Engineering Technology (Angelo DelZotto Construction Management, Architectural Studies, Computer Technology, Engineering Technologies, Skilled Trades); Business, Creative Industries, and Culinary Arts (Design, Management, Marketing & Financial Services, Media & Performing Arts, The Chef School); Community Services and Interdisciplinary Studies; and Health Sciences (Sally Horsfall Eaton School of Nursing, Allied Health, Dental Health).',
        sourceUrls: [
          'https://www.georgebrown.ca/about/history',
          'https://www.georgebrown.ca/why-george-brown/faculties-schools',
        ],
      },
      {
        headingEn: 'Ontario Colleges (OCAS) domestic applications, STU-VIEW & OSAP',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply to full-time George Brown programmes through Ontario Colleges (OCAS), track application milestones and any portfolio/assessment notices in STU-VIEW, confirm their chosen offer on OCAS, and secure their seat with the CA$500 non-refundable domestic tuition deposit by the offer-letter deadline. Eligible Ontario residents apply for OSAP alongside institutional bursaries and work-study.',
        sourceUrls: [
          'https://www.georgebrown.ca/apply',
          'https://www.ontariocolleges.ca/en/apply',
        ],
      },
      {
        headingEn: 'Published English proficiency thresholds & health-programme exceptions',
        bodyEn:
          'Where prior English-medium schooling does not satisfy language rules, George Brown’s published test table sets two main tiers (valid for 2 years to programme start): Diploma/Certificate entry accepts IELTS Academic 6.0 (no band below 5.5), TOEFL iBT 80 (min 20), Duolingo 110 (90 production), PTE Academic 54 (min 50), CAEL 60, Cambridge (B2 First/C1 Advanced/C2 Proficiency) 169 (min 162), or GBP EAP Level 8.\n\nBachelor’s Degrees and Postgraduate/Fast-Track/Master’s programmes require IELTS Academic 6.5 (no band below 6.0), TOEFL iBT 84 (min 21) for Bachelor’s or 88 (min 22) for Postgraduate, Duolingo 120 (100 production), PTE Academic 60 (min 55), CAEL 70 (writing 60), Cambridge 176 (min 169), or EAP Level 9. Five health programmes—Dental Technology (S100), Denturism (S101), Practical Nursing (S121), Dental Hygiene (S134), and Honours BScN (S318)—do not accept language test scores and require an eligible academic English course credit.',
        sourceUrls: [
          'https://www.georgebrown.ca/apply/admission-requirements/english-proficiency',
        ],
      },
      {
        headingEn: 'Direct International Application Portal, PGWP check & Study Permits',
        audience: 'international',
        bodyEn:
          'International applicants verify that their chosen intake is open to international students (and check George Brown’s PGWP-eligible programmes list if post-study work eligibility matters to their plans) before applying directly through the George Brown International Application Portal rather than OCAS.\n\nAdmitted students receive their Letter of Acceptance by email, pay the international fee deposit in the portal, and apply for an IRCC Study Permit. Rules change frequently — verify programme availability, PGWP rules, and IRCC permit requirements on georgebrown.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.georgebrown.ca/apply',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international applicants apply to George Brown Polytechnic through OCAS?',
        answerEn:
          'No. Domestic students apply and accept offers through Ontario Colleges (OCAS), whereas international students apply, accept offers, and pay tuition deposits directly in the George Brown International Application Portal.',
        sourceUrls: ['https://www.georgebrown.ca/apply'],
      },
      {
        questionEn: 'Which George Brown programmes require an academic English credit instead of IELTS or TOEFL?',
        answerEn:
          'George Brown’s English proficiency policy lists five exceptions that do not accept proficiency test scores: Dental Technology (S100), Denturism (S101), Practical Nursing (S121), Dental Hygiene (S134), and Bachelor of Science in Nursing Honours (S318).',
        sourceUrls: ['https://www.georgebrown.ca/apply/admission-requirements/english-proficiency'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic', 'cambridge-b2-first', 'cambridge-c1-advanced', 'cambridge-c2-proficiency'],
    relatedCollegeSlugs: ['george-brown-polytechnic', 'seneca-polytechnic', 'centennial-college', 'sheridan-college'],
    relatedGuideSlugs: [
      'seneca-polytechnic-admission-guide',
      'sheridan-college-admission-guide',
      'how-canadian-college-diplomas-are-taught-and-assessed',
    ],
    sources: [
      { label: 'George Brown Polytechnic — Institutional History (1967 Founding & Campuses)', url: 'https://www.georgebrown.ca/about/history' },
      { label: 'George Brown Polytechnic — Four Academic Faculties & Constituent Schools', url: 'https://www.georgebrown.ca/why-george-brown/faculties-schools' },
      { label: 'George Brown Polytechnic — Step-by-Step Domestic (OCAS) & International Application Guide', url: 'https://www.georgebrown.ca/apply' },
      { label: 'George Brown Polytechnic — English Language Proficiency Score Table & Health Exceptions', url: 'https://www.georgebrown.ca/apply/admission-requirements/english-proficiency' },
      { label: 'Ontario Colleges (OCAS) — Apply to Ontario Public Colleges & Polytechnics', url: 'https://www.ontariocolleges.ca/en/apply' },
      { label: 'IRCC — Study in Canada: Official Study Permit Rules', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['George Brown Polytechnic admission guide', 'George Brown Toronto international portal', 'George Brown IELTS TOEFL Duolingo scores', 'OCAS George Brown Polytechnic'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'study-permit-canada'],
  },

  {
    slug: 'kwantlen-polytechnic-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Kwantlen Polytechnic University (KPU) Admission: Metro Vancouver',
    descriptionEn:
      'Complete admission guide to Kwantlen Polytechnic University (KPU) across Surrey, Richmond & Langley: 7 faculties, laddered degrees, Calendar English minimums, and BC study permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Metro Vancouver campuses', value: 'Public BC polytechnic university established 1981 across Surrey, Richmond, Langley, Cloverdale & Civic Plaza' },
      { label: 'Academic structure', value: 'Arts, Health, Science, Trades & Technology, Melville Business, Wilson Design & ACP' },
      { label: 'Laddered credentials', value: 'Citations, certificates & associate/diploma credentials that bridge into bachelor’s degrees' },
      { label: 'Calendar English minimums', value: 'IELTS 6.5 (min 6.0), CAEL 70 (min 60), Duolingo 110, Accuplacer 260/250/6, or BC English 12 C+' },
    ],
    sections: [
      {
        headingEn: 'Five Metro Vancouver campuses & laddered polytechnic degrees',
        bodyEn:
          'Established by the Government of British Columbia in 1981 and gifted its name by the Kwantlen First Nation, Kwantlen Polytechnic University (KPU) teaches more than 16,000 students annually across five Metro Vancouver campuses: KPU Surrey, KPU Richmond, KPU Langley, KPU Tech (Cloverdale), and KPU Civic Plaza.\n\nSeven faculties and schools—Arts (21 departments/disciplines), Health (nursing, psychiatric nursing, traditional Chinese medicine, health care services), Science (including biology, chemistry, environmental protection, agriculture, horticulture, CAD/drafting, and brewing & brewery operations), Trades and Technology, Melville School of Business, Wilson School of Design, and Academic & Career Preparation—allow students to bridge certificates and diplomas into bachelor’s degrees alongside post-baccalaureate credentials.',
        sourceUrls: [
          'https://www.kpu.ca/about',
          'https://www.kpu.ca/faculties',
        ],
      },
      {
        headingEn: 'BC secondary English 12 C+, blended-grade rule & Trades admission',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduate, vocational, preparatory, and trades/apprenticeship applicants follow the KPU Admission Guide on kpu.ca/admission for intake deadlines, transcript submission, and confirmation deposits.\n\nUnder the KPU University Calendar, secondary-school English proficiency is met with C+ or higher in BC English Studies 12, English First Peoples 12, or Literary Studies 12 (including Adult Dogwood), IB English A (HL/SL) grade 3+, or AP English Language/Literature grade 2+; for provincially examinable courses, KPU uses whichever is higher between the classroom mark and the blended grade.',
        sourceUrls: [
          'https://www.kpu.ca/admission',
          'https://calendar.kpu.ca/admissions/english-proficiency-requirements/',
        ],
      },
      {
        headingEn: 'Undergraduate transfer credits & KPU pathway courses',
        bodyEn:
          'Post-secondary transfer and mature applicants can also satisfy KPU’s undergraduate English requirement through 3 credits of undergraduate English (C- or higher) or 60 credits / a two-year diploma or bachelor’s degree (minimum 2.0 CGPA) at a recognized English-medium post-secondary institution, or through KPU’s own ELST 0381/0383 and ENGQ 1091/1092/1099 upgrading courses.',
        sourceUrls: [
          'https://calendar.kpu.ca/admissions/english-proficiency-requirements/',
          'https://www.kpu.ca/faculties',
        ],
      },
      {
        headingEn: 'International testing options (2-year window) & BC Study Permits',
        audience: 'international',
        bodyEn:
          'Applicants qualifying by test within two years of the admission term can present IELTS Academic 6.5 overall (minimum 6.0 per band), CAEL 70 overall (no sub-score below 60), Duolingo English Test 110+, Accuplacer (Reading 260, Writing 250, WritePlacer 6), TOEFL iBT / PTE Academic per KPU’s Calendar table, or the KPU English Placement Test placing into ENGL 1100.\n\nAdmitted international students pay their confirmation deposit and apply for an IRCC Canadian Study Permit before course registration. Rules change frequently — verify current intake openings, fees, and IRCC permit rules on kpu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://calendar.kpu.ca/admissions/english-proficiency-requirements/',
          'https://www.kpu.ca/admission',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which campuses make up Kwantlen Polytechnic University in Metro Vancouver?',
        answerEn:
          'KPU operates five Metro Vancouver campuses: Surrey, Richmond, Langley, Cloverdale (KPU Tech), and Civic Plaza.',
        sourceUrls: ['https://www.kpu.ca/about'],
      },
      {
        questionEn: 'What IELTS, CAEL, Duolingo, and Accuplacer minimums appear in KPU’s University Calendar?',
        answerEn:
          'Taken within two years of the admission term, KPU’s Calendar lists IELTS Academic 6.5 (no band below 6.0), CAEL 70 (no sub-score below 60), Duolingo English Test 110+, and Accuplacer Reading 260 / Writing 250 / WritePlacer 6.',
        sourceUrls: ['https://calendar.kpu.ca/admissions/english-proficiency-requirements/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic', 'accuplacer', 'ap-exams', 'international-baccalaureate'],
    relatedCollegeSlugs: ['kwantlen-polytechnic-university', 'british-columbia-institute-of-technology', 'simon-fraser-university', 'university-of-the-fraser-valley'],
    relatedGuideSlugs: [
      'bcit-admission-guide',
      'simon-fraser-university-admission-guide',
      'studying-in-british-columbia-guide',
    ],
    sources: [
      { label: 'Kwantlen Polytechnic University — About KPU (1981 Establishment & 5 Metro Vancouver Campuses)', url: 'https://www.kpu.ca/about' },
      { label: 'KPU — Seven Academic Faculties, Melville Business & Wilson Design', url: 'https://www.kpu.ca/faculties' },
      { label: 'KPU — Admission Guide, Deadlines & International Study Permit Steps', url: 'https://www.kpu.ca/admission' },
      { label: 'KPU University Calendar — English Proficiency Requirements & Test Scores', url: 'https://calendar.kpu.ca/admissions/english-proficiency-requirements/' },
      { label: 'IRCC — Study in Canada: Official Study Permit Rules', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Kwantlen Polytechnic University admission guide', 'KPU Surrey Richmond Langley admissions', 'KPU IELTS CAEL Duolingo requirements', 'Melville School of Business Wilson School of Design'],
    tags: ['canada-admissions', 'western-canada-universities-bc-and-alberta', 'study-permit-canada'],
  },

  // ─────────────────────────── AUSTRALIA & NEW ZEALAND (2) ───────────────────────────
  {
    slug: 'torrens-university-australia-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Torrens University Australia Admission: Billy Blue, BMIHMS & Visas',
    descriptionEn:
      'Admissions guide to Torrens University Australia: Billy Blue Design, Blue Mountains Hotel Management (BMIHMS), non-ATAR Year 12 and portfolio pathways, RPL, and Subclass 500 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & heritage', value: 'Australian private university founded 2013, uniting Billy Blue Design & BMIHMS (est. 1991)' },
      { label: 'Study fields', value: 'Design & Creative Technology, Hospitality, Business, Health, Education & HDR' },
      { label: 'Domestic Year 12 flexibility', value: 'Year 12 certificate, Early Entry, creative portfolio/interview, VET/RPL, or ATAR where required' },
      { label: 'International route', value: 'Direct online portal or authorised education agent + Subclass 500 student visa' },
    ],
    sections: [
      {
        headingEn: 'Billy Blue Design, BMIHMS Hospitality, Business, Health & HDR',
        bodyEn:
          'Founded in 2013 by bringing together established Australian specialist colleges, Torrens University Australia delivers diplomas, bachelor’s degrees, postgraduate coursework, and Higher Degrees by Research across Design and Creative Technology (delivered through Billy Blue College of Design, incorporating CATC heritage), Hospitality (delivered through Blue Mountains International Hotel Management School, BMIHMS, established in 1991), Business, Health, and Education.',
        sourceUrls: [
          'https://www.torrens.edu.au/about/our-heritage',
          'https://www.torrens.edu.au/how-to-apply/international-student',
        ],
      },
      {
        headingEn: 'Australian Year 12 certificates, Early Entry, portfolios & mature RPL',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants (Australian and New Zealand citizens, Australian permanent residents, and humanitarian visa holders) can apply directly online or via relevant state Tertiary Admissions Centres. Torrens states that ATAR is not its primary entry criterion for most diplomas and bachelor’s degrees: recent school-leavers qualify with an Australian Year 12 certificate (checking individual course pages where a minimum ATAR or prerequisite subject applies), through the Early Entry programme prior to Year 12 exams, or via creative portfolios (for Design) and interviews.\n\nApplicants who finished Year 12 more than two years ago apply through the mature-age pathway using VET qualifications, work/life experience, or Recognition of Prior Learning (RPL) and credit transfer.',
        sourceUrls: [
          'https://www.torrens.edu.au/how-to-apply',
          'https://www.torrens.edu.au/how-to-apply/high-school-student',
        ],
      },
      {
        headingEn: 'Course-specific portfolios, resumes & Higher Degrees by Research',
        bodyEn:
          'Across both undergraduate and postgraduate intakes, applicants review the “Entry details” tab on their chosen Torrens course page for any extra requirements—such as creative portfolios, CVs/resumes, admissions interviews, or research proposals for Higher Degrees by Research.',
        sourceUrls: [
          'https://www.torrens.edu.au/how-to-apply/international-student',
          'https://www.torrens.edu.au/how-to-apply',
        ],
      },
      {
        headingEn: 'International applications, English pathways & Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International students apply directly through Torrens University’s online application portal or—as recommended by Torrens for Student visa (Subclass 500) applicants—with an authorised Torrens education agent, submitting academic transcripts and English proficiency scores (such as IELTS, TOEFL iBT, or PTE Academic, or enrolling via Torrens English language and pathway programmes).\n\nRules change frequently — verify current 2026 scholarships, CRICOS course availability, and Department of Home Affairs Subclass 500 student-visa rules on torrens.edu.au and immi.homeaffairs.gov.au before acting.',
        sourceUrls: [
          'https://www.torrens.edu.au/how-to-apply/international-student',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Australian Year 12 students always need an ATAR to enter Torrens University Australia?',
        answerEn:
          'Not for most courses. Torrens considers an Australian Year 12 certificate (or equivalent), Early Entry applications, creative portfolios for Design degrees, and interviews, although specific courses may still stipulate a minimum ATAR and subject prerequisites.',
        sourceUrls: ['https://www.torrens.edu.au/how-to-apply/high-school-student'],
      },
      {
        questionEn: 'Which specialist design and hotel schools form part of Torrens University Australia?',
        answerEn:
          'Torrens delivers its Design faculty through Billy Blue College of Design and its Hotel Management courses through Blue Mountains International Hotel Management School (BMIHMS).',
        sourceUrls: ['https://www.torrens.edu.au/about/our-heritage'],
      },
    ],
    relatedExamSlugs: ['atar', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['torrens-university-australia', 'flinders-university', 'university-of-adelaide', 'tafe-sa'],
    relatedGuideSlugs: [
      'flinders-university-admission-guide',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      'australia-student-visa-refusal-and-art-review-explained',
    ],
    sources: [
      { label: 'Torrens University Australia — Our Heritage (2013 Founding, Billy Blue & BMIHMS)', url: 'https://www.torrens.edu.au/about/our-heritage' },
      { label: 'Torrens University Australia — How to Apply Online (Domestic, Mature Age & RPL)', url: 'https://www.torrens.edu.au/how-to-apply' },
      { label: 'Torrens University Australia — High School Student Entry, Year 12 & Early Entry', url: 'https://www.torrens.edu.au/how-to-apply/high-school-student' },
      { label: 'Torrens University Australia — International Student Application & Subclass 500 Steps', url: 'https://www.torrens.edu.au/how-to-apply/international-student' },
      { label: 'Australian Department of Home Affairs — Student Visa (Subclass 500)', url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Torrens University Australia admission guide', 'Billy Blue College of Design admissions', 'BMIHMS Blue Mountains Hotel Management', 'Torrens University Subclass 500'],
    tags: ['anz-admissions', 'australian-universities-beyond-the-go8', 'anz-student-visas'],
  },

  {
    slug: 'le-cordon-bleu-new-zealand-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Le Cordon Bleu New Zealand Admission: Culinary, Bachelor & MAHM',
    descriptionEn:
      'Complete admission guide to Le Cordon Bleu New Zealand in central Wellington: Cuisine & Pâtisserie diplomas, Level 7 Bachelor’s, Level 9 Master of Applied Hospitality Management, and IELTS bands.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Central Wellington campus', value: 'Specialist culinary & hospitality school with cuisine/pâtisserie kitchens & Brasserie Le Cordon Bleu' },
      { label: 'Qualification ladder', value: 'NZQF Levels 2–5 Certificates/Diplomas, Level 7 Bachelor of Culinary Arts & Business, Level 9 Master’s' },
      { label: 'Minimum age & schooling', value: 'At least 16 years of age at programme start with secondary education base entry' },
      { label: 'English test window', value: 'IELTS Academic (or approved test) taken within 2 years — from 5.0 (Levels 2–3) up to Level 9 standards' },
    ],
    sections: [
      {
        headingEn: 'Wellington culinary kitchens, Diplôme tracks & Level 7/9 degrees',
        bodyEn:
          'Located in central Wellington with demonstration lecture theatres, specialised cuisine and pâtisserie kitchens, a culinary/wine/hospitality library, and the licensed training restaurant Brasserie Le Cordon Bleu, Le Cordon Bleu New Zealand teaches all programmes in English.\n\nCredentials span Certificates in Cuisine and Pâtisserie (Levels 2–3), Diplôme de Cuisine and Diplôme de Pâtisserie / Culinary Arts Diplomas (Levels 4–5), Diplôme Avancé Culinaire, Grand Diplôme, the Level 7 Bachelor of Culinary Arts and Business, and the Level 9 Master of Applied Hospitality Management (MAHM).',
        sourceUrls: [
          'https://www.cordonbleu.edu/new-zealand/wellington-campus-details/en',
          'https://www.cordonbleu.edu/new-zealand/welcome-to-new-zealand/en',
          'https://www.cordonbleu.edu/new-zealand/english-language-providers/en',
        ],
      },
      {
        headingEn: 'Master of Applied Hospitality Management (MAHM) & RPL options',
        bodyEn:
          'The Level 9 Master of Applied Hospitality Management combines managerial finance, people leadership and culture, and supply-chain management in an international hospitality context with practical internship application. Applicants with prior culinary or industry credentials can also consult Le Cordon Bleu New Zealand’s Recognition of Prior Learning (RPL) and Challenge Assessment policies.',
        sourceUrls: [
          'https://www.cordonbleu.edu/new-zealand/master-of-applied-hospitality-management/en',
          'https://www.cordonbleu.edu/new-zealand/how-to-apply/en',
        ],
      },
      {
        headingEn: 'Domestic Wellington enrolment, minimum age & scholarships',
        audience: 'domestic',
        bodyEn:
          'Domestic New Zealand applicants must be at least 16 years of age at programme commencement and meet the secondary-school or degree prerequisite for their chosen NZQF level, applying online or via the Wellington admissions office (enrol@cordonbleu.edu) and checking published domestic scholarship options.',
        sourceUrls: [
          'https://www.cordonbleu.edu/new-zealand/how-to-apply/en',
          'https://www.cordonbleu.edu/new-zealand/welcome-to-new-zealand/en',
        ],
      },
      {
        headingEn: 'International IELTS bands (2-year validity) & NZ student visas',
        audience: 'international',
        bodyEn:
          'Applicants whose first language is not English submit proficiency evidence completed within the last two years. Le Cordon Bleu New Zealand’s published table starts at IELTS Academic 5.0 (no band below 5.0) for Level 2–3 Certificates and IELTS Academic 5.5 (no band below 5.0/5.5) for Level 4–5 Culinary Arts Diplomas, rising to NZQA degree/postgraduate thresholds for the Level 7 Bachelor of Culinary Arts & Business and Level 9 MAHM.\n\nInternational admittees arrange Wellington accommodation independently (with school guidance available) and obtain a New Zealand student visa before travel. Rules change frequently — verify current intake dates, fees, refund terms, and Immigration New Zealand student-visa rules on cordonbleu.edu/new-zealand before acting.',
        sourceUrls: [
          'https://www.cordonbleu.edu/new-zealand/english-language-providers/en',
          'https://www.cordonbleu.edu/new-zealand/how-to-apply/en',
          'https://www.cordonbleu.edu/new-zealand/wellington-campus-details/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What higher-education degrees does Le Cordon Bleu New Zealand award alongside its culinary diplomas?',
        answerEn:
          'Beyond Cuisine, Pâtisserie, and Grand Diplôme qualifications, the Wellington campus delivers the Level 7 Bachelor of Culinary Arts and Business and the Level 9 Master of Applied Hospitality Management (MAHM).',
        sourceUrls: [
          'https://www.cordonbleu.edu/new-zealand/english-language-providers/en',
          'https://www.cordonbleu.edu/new-zealand/master-of-applied-hospitality-management/en',
        ],
      },
      {
        questionEn: 'What minimum age and English-score validity apply at Le Cordon Bleu New Zealand?',
        answerEn:
          'Applicants must be at least 16 years old when their programme starts, and non-native English speakers submit IELTS Academic (or approved equivalent) test scores taken within two years of entry.',
        sourceUrls: [
          'https://www.cordonbleu.edu/new-zealand/how-to-apply/en',
          'https://www.cordonbleu.edu/new-zealand/english-language-providers/en',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['le-cordon-bleu-new-zealand', 'yoobee-colleges', 'witt-western-institute-of-technology-at-taranaki', 'northtec'],
    relatedGuideSlugs: [
      'direct-application-to-new-zealand-universities-explained',
      'international-qualification-equivalence-for-new-zealand-universities',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'Le Cordon Bleu New Zealand — Wellington Campus Kitchens & Brasserie Facilities', url: 'https://www.cordonbleu.edu/new-zealand/wellington-campus-details/en' },
      { label: 'Le Cordon Bleu New Zealand — Programmes Overview in Wellington', url: 'https://www.cordonbleu.edu/new-zealand/welcome-to-new-zealand/en' },
      { label: 'Le Cordon Bleu New Zealand — Master of Applied Hospitality Management (MAHM)', url: 'https://www.cordonbleu.edu/new-zealand/master-of-applied-hospitality-management/en' },
      { label: 'Le Cordon Bleu New Zealand — English Proficiency Table & Language Providers', url: 'https://www.cordonbleu.edu/new-zealand/english-language-providers/en' },
      { label: 'Le Cordon Bleu New Zealand — How to Apply & Entry Requirements', url: 'https://www.cordonbleu.edu/new-zealand/how-to-apply/en' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Le Cordon Bleu New Zealand admission guide', 'Wellington culinary school NZ', 'Master of Applied Hospitality Management Wellington', 'Bachelor of Culinary Arts and Business NZ'],
    tags: ['anz-admissions', 'new-zealand-admissions-in-depth', 'anz-courses-careers'],
  },

  // ─────────────────────────── MIDDLE EAST (2) ───────────────────────────
  {
    slug: 'canadian-university-dubai-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'Canadian University Dubai (CUD) Admission: City Walk, MBA & DBA',
    descriptionEn:
      'Step-by-step admission guide to Canadian University Dubai at City Walk: 6 schools, Canadian transfer pathways, IELTS/TOEFL/PTE-A placement, 3-intake MBA & MITM, DBA, and UAE visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'City Walk Dubai campus', value: 'Private Dubai university opened in 2006 with Canadian partner transfer pathways' },
      { label: 'Six academic schools', value: 'Engineering/AST, Architecture & Interior Design, Management, Health/Sustainability, Communication & Creative Industries' },
      { label: 'MBA & MITM intakes', value: 'Three revolving intakes per year — Fall (September), Spring (January) & Summer (May)' },
      { label: 'English proficiency', value: 'IELTS, TOEFL iBT, PTE Academic (PTE-A), or CUD on-campus IELTS/Institutional TOEFL' },
    ],
    sections: [
      {
        headingEn: 'City Walk Dubai campus, six schools & Canadian partner pathways',
        bodyEn:
          'Opened in 2006 with early academic foundations alongside Centennial College and Athabasca University and now operating from Dubai’s City Walk district, Canadian University Dubai (CUD) offers undergraduate degrees, Canadian university transfer pathways, master’s programmes, postgraduate diplomas, and a Doctor of Business Administration (DBA).\n\nSix schools structure teaching: Engineering, Applied Science and Technology; Architecture and Interior Design; Management; Health Sciences, Digital Innovation and Sustainability; Communication (Digital Media & Journalism, Advertising & Integrated Marketing, Public Relations); and Creative Industries.',
        sourceUrls: [
          'https://www.cud.ac.ae/about/facts-and-history',
          'https://www.cud.ac.ae/faculties-and-departments',
        ],
      },
      {
        headingEn: 'UAE secondary transcripts, Math Placement & year-round applications',
        audience: 'domestic',
        bodyEn:
          'UAE citizens and residents apply online throughout the year for undergraduate, graduate, or DBA study on cud.ac.ae/admissions, completing any required Math Placement Test and meeting English proficiency through IELTS, TOEFL (including CUD’s on-campus Institutional TOEFL assessment), or PTE Academic (PTE-A).',
        sourceUrls: [
          'https://www.cud.ac.ae/admissions',
          'https://www.cud.ac.ae/prospective-students/requirements-and-placement-tests',
        ],
      },
      {
        headingEn: 'Revolving graduate review: September, January & May MBA/MITM intakes',
        bodyEn:
          'CUD’s postgraduate catalogue spans the MBA, Master in Information Technology Management (MITM), MSc tracks (Financial Technology, Project Management, Business Analytics, Artificial Intelligence, Digital Marketing & Consumer Analytics, Environmental AI, Design Innovation for Circular Economy), MPH, postgraduate diplomas, and the DBA.\n\nFor MBA and MITM, CUD runs three intakes annually—September (Fall), January (Spring), and May (Summer)—via cudportal.cud.ac.ae/apply with initial feedback typically in 3–4 working days; admissions interviews determine whether Pre-MBA courses are needed, while Pre-MITM is a built-in MITM requirement.',
        sourceUrls: [
          'https://www.cud.ac.ae/about/facts-and-history',
          'https://www.cud.ac.ae/prospective-students/graduate-programs-intake',
        ],
      },
      {
        headingEn: 'International students: foreign school equivalency & Dubai student visas',
        audience: 'international',
        bodyEn:
          'Applicants educated outside the UAE submit attested academic records, satisfy UAE Ministry of Education equivalency rules where required, and provide IELTS, TOEFL, or PTE-A scores (or sit CUD’s on-campus English placement assessment).\n\nCUD publishes dedicated Student Visa and accommodation/transportation fee guides for overseas students relocating to Dubai. Rules change frequently — verify current 2026–2027 tuition, MOE equivalency rules, and UAE student residence-visa requirements on cud.ac.ae before acting.',
        sourceUrls: [
          'https://www.cud.ac.ae/admissions',
          'https://www.cud.ac.ae/prospective-students/requirements-and-placement-tests',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When can postgraduate students start the MBA or MITM at Canadian University Dubai?',
        answerEn:
          'CUD offers three intakes a year—September (Fall), January (Spring), and May (Summer)—reviewed on a revolving basis through cudportal.cud.ac.ae/apply.',
        sourceUrls: ['https://www.cud.ac.ae/prospective-students/graduate-programs-intake'],
      },
      {
        questionEn: 'Which English-proficiency tests does Canadian University Dubai accept?',
        answerEn:
          'All CUD undergraduate and graduate programmes require English proficiency, accepted via IELTS, TOEFL, or PTE Academic (PTE-A), with on-campus IELTS and Institutional TOEFL testing also offered by the university.',
        sourceUrls: ['https://www.cud.ac.ae/prospective-students/requirements-and-placement-tests'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['canadian-university-dubai', 'american-university-in-dubai', 'heriot-watt-university-dubai', 'university-of-birmingham-dubai'],
    relatedGuideSlugs: [
      'how-uae-universities-are-licensed-and-accredited',
      'entry-permit-to-residence-visa-steps-in-the-gulf',
      'certificate-attestation-and-equivalency-for-the-gulf',
    ],
    sources: [
      { label: 'Canadian University Dubai — Facts, 2006 History, City Walk Campus & Degree List', url: 'https://www.cud.ac.ae/about/facts-and-history' },
      { label: 'Canadian University Dubai — Six Schools & Academic Departments', url: 'https://www.cud.ac.ae/faculties-and-departments' },
      { label: 'Canadian University Dubai — Admissions Overview & 2026–27 Academic Calendar', url: 'https://www.cud.ac.ae/admissions' },
      { label: 'Canadian University Dubai — English Placement Tests (IELTS, TOEFL & PTE-A)', url: 'https://www.cud.ac.ae/prospective-students/requirements-and-placement-tests' },
      { label: 'Canadian University Dubai — Graduate Programs Intake Schedule (Fall, Spring & Summer)', url: 'https://www.cud.ac.ae/prospective-students/graduate-programs-intake' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['Canadian University Dubai admission guide', 'CUD City Walk Dubai MBA MITM DBA', 'CUD Canadian transfer Dubai', 'study in Dubai IELTS PTE'],
    tags: ['middle-east-admissions', 'middle-east-universities', 'dubai-academic-clusters-and-free-zones-explained'],
  },

  {
    slug: 'mohammed-bin-rashid-university-of-medicine-and-health-sciences-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'MBRU Dubai Admission Guide: 6-Year MD, MMI, Casper & GME',
    descriptionEn:
      'Admissions guide to Mohammed Bin Rashid University of Medicine and Health Sciences (MBRU) in Dubai Healthcare City: 6-year MD timeline, entrance exam & MMI, Dental/Nursing, and Casper GME.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Dubai Healthcare City', value: 'Specialist medical & health sciences university launched Sept 2014 within Dubai Health' },
      { label: 'Academic colleges', value: 'College of Medicine, Hamdan Bin Mohammed Dental Medicine, Hind Bint Maktoum Nursing & Institute of Learning' },
      { label: '2027–28 6-Year MD cycle', value: 'Opens Oct 12, 2026; closes Jan 18, 2027; Entrance Exam Feb 13, 2027; MMI March 2027 (AED 160,000/yr*)' },
      { label: '2027–28 Residency & Internship', value: 'Opens Feb 15, 2027; mandatory Casper test sittings + Dubai in-person interviews & UAE Cross-Match' },
    ],
    sections: [
      {
        headingEn: 'Dubai Healthcare City colleges & three-phase 6-year MD curriculum',
        bodyEn:
          'Launched in September 2014 in Building 14 of Dubai Healthcare City as part of Dubai Health, Mohammed Bin Rashid University of Medicine and Health Sciences (MBRU) comprises the College of Medicine, the Hamdan Bin Mohammed College of Dental Medicine, the Hind Bint Maktoum College of Nursing and Midwifery, and the Institute of Learning (supported by the Khalaf Ahmad Al Habtoor Medical Simulation Center and Al Maktoum Medical Library).\n\nIts six-year undergraduate Doctor of Medicine (MD) follows a three-phase spiral curriculum—Phase 1 (1 year), Phase 2 (2 years), and Phase 3 (3 years)—with published annual tuition of AED 160,000* on the 2027–28 programme summary.',
        sourceUrls: [
          'https://www.mbru.ac.ae/about-mbru/history/',
          'https://www.mbru.ac.ae/academics/',
          'https://www.mbru.ac.ae/programs/doctor-of-medicine-md/',
        ],
      },
      {
        headingEn: '2027–28 six-year MD timeline: Jan 18 deadline, Feb 13 exam & MMI',
        bodyEn:
          'For the 2027–28 MD admission cycle, online applications open October 12, 2026 and close January 18, 2027 (also the English proficiency submission deadline). Shortlisted candidates sit the MBRU Entrance Exam on February 13, 2027, receive Multiple Mini Interview (MMI) notifications on March 1, 2027, and attend MMI rounds beginning March 19, 2027.\n\nSeparate admissions tracks accept high-school leavers, university students/graduates, and transfer applicants alongside postgraduate MSc Biomedical Sciences, Dental Medicine specialties, and Nursing/Midwifery programmes.',
        sourceUrls: [
          'https://www.mbru.ac.ae/programs/doctor-of-medicine-md/',
          'https://www.mbru.ac.ae/about-mbru/history/',
          'https://www.mbru.ac.ae/academics/',
        ],
      },
      {
        headingEn: 'UAE Graduate Medical Education: Casper, interviews & Cross-Match',
        audience: 'domestic',
        bodyEn:
          'MBRU’s 2027–28 Graduate Medical Education (GME) cycles open February 15, 2027. Medical Residency applications close April 1, 2027 with mandatory Casper Situational Judgment Test sittings on March 20 or April 4, 2027, portfolio scores on April 16, in-person Dubai specialty interviews on May 28–29, and UAE-wide Cross-Match coordination (across MBRU, DHA/Dubai private sites, DoH Abu Dhabi, and EHS) on June 28, 2027.\n\nInternship applications close April 30, 2027 (Medical Internship Casper sittings April 18 or May 2; Dental Internship and Medical Laboratory Technologists in-person interviews May 28, 2027).',
        sourceUrls: [
          'https://www.mbru.ac.ae/graduate-medical-education/residency-admissions/',
          'https://www.mbru.ac.ae/graduate-medical-education/internship-admissions/',
        ],
      },
      {
        headingEn: 'International MD & GME applicants: attestation, English & UAE visas',
        audience: 'international',
        bodyEn:
          'International applicants to MBRU submit English proficiency scores by the published cycle cutoff, follow MBRU’s Document Attestation and foreign-degree credential rules, and arrange travel to Dubai where in-person MMI or GME specialty interviews are required (plus home-country medical-council eligibility checks, such as NEET-UG for Indian citizens seeking future Indian registration).\n\nRules change frequently — verify current 2027–28 tuition, scholarship terms, licensing rules, and UAE student/trainee visa steps on mbru.ac.ae before acting.',
        sourceUrls: [
          'https://www.mbru.ac.ae/programs/doctor-of-medicine-md/',
          'https://www.mbru.ac.ae/graduate-medical-education/residency-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the key dates for MBRU’s 2027–28 six-year Doctor of Medicine (MD) intake?',
        answerEn:
          'Applications open October 12, 2026 and close January 18, 2027 (including English score submission), followed by the Entrance Exam on February 13, 2027, MMI notifications on March 1, 2027, and MMI interviews from March 19, 2027.',
        sourceUrls: ['https://www.mbru.ac.ae/programs/doctor-of-medicine-md/'],
      },
      {
        questionEn: 'Which situational judgment test is mandatory for MBRU Medical Residency and Medical Internship applicants?',
        answerEn:
          'Medical Residency and Medical Internship candidates must sit the Casper Situational Judgment Test on one of the two published 2027 sitting dates for their track.',
        sourceUrls: [
          'https://www.mbru.ac.ae/graduate-medical-education/residency-admissions/',
          'https://www.mbru.ac.ae/graduate-medical-education/internship-admissions/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'casper', 'emsat'],
    relatedCollegeSlugs: ['mohammed-bin-rashid-university-of-medicine-and-health-sciences', 'gulf-medical-university', 'university-of-sharjah', 'canadian-university-dubai'],
    relatedGuideSlugs: [
      'gulf-medical-university-ajman-admission-guide',
      'dha-vs-doh-vs-mohap-which-uae-health-authority-licenses-you',
      'entry-permit-to-residence-visa-steps-in-the-gulf',
    ],
    sources: [
      { label: 'MBRU — Institutional History (Launched September 2014 in Dubai Healthcare City)', url: 'https://www.mbru.ac.ae/about-mbru/history/' },
      { label: 'MBRU — Academic Colleges & Institute of Learning', url: 'https://www.mbru.ac.ae/academics/' },
      { label: 'MBRU — Six-Year Doctor of Medicine (MD) 2027–28 Timeline, Tuition & MMI', url: 'https://www.mbru.ac.ae/programs/doctor-of-medicine-md/' },
      { label: 'MBRU — 2027–28 Residency Admissions Timeline, Casper & UAE Cross-Match', url: 'https://www.mbru.ac.ae/graduate-medical-education/residency-admissions/' },
      { label: 'MBRU — 2027–28 Internship Admissions Timeline (Medical, Dental & Lab)', url: 'https://www.mbru.ac.ae/graduate-medical-education/internship-admissions/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['MBRU Dubai admission guide', 'Mohammed Bin Rashid University of Medicine MD 2027', 'MBRU Entrance Exam MMI Casper', 'Dubai Healthcare City medical school'],
    tags: ['middle-east-admissions', 'gulf-professional-licensing', 'gulf-degrees-and-fields'],
  },

  // ─────────────────────────── RUSSIA & CIS (2) ───────────────────────────
  {
    slug: 'sdu-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'SDU University Kazakhstan Admission: English Degrees, Fee & Visa',
    descriptionEn:
      'Complete admission guide to SDU University in Kaskelen (Almaty Region), Kazakhstan: 61 ECTS programmes (70% English-medium), US$200 fee, IELTS 5.5 waiver, Order №600 nostrification, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Kaskelen campus', value: 'Private research university in Kaskelen, Almaty Region, Kazakhstan (opened 1996)' },
      { label: 'ECTS & English medium', value: '61 programmes (29 UG, 24 Master’s, 8 PhD) — 70% taught in English under ECTS' },
      { label: '2026 international deadlines', value: 'Fall: apply by July 31, originals Aug 20; Spring: apply by Nov 30, originals Dec 20' },
      { label: '3-step international entry', value: 'US$200 Student Fee + portal upload → English Placement Test (or IELTS 5.5) & interview → Nostrification' },
    ],
    sections: [
      {
        headingEn: 'Kaskelen Smart Campus, four faculties & 70% English ECTS system',
        bodyEn:
          'Opened in 1996 and located at Abylai Khan 1/1 in Kaskelen (Karasai District, Almaty Region), SDU University teaches 61 educational programmes—29 undergraduate, 24 master’s, and 8 doctoral programmes—under the European Credit Transfer and Accumulation System (ECTS), with 70% of programmes delivered in English and 30% in English, Kazakh, or Russian.\n\nAcademic units span Computing and Applied Mathematics (Information Systems, Computer Science, Mathematical & Computer Modelling, Multimedia Science, Statistics & Data Science), Social Sciences, Business and Law (Finance, Accounting & Audit, Economics, Digital Marketing, Management, International Law, International Relations, TV & Multimedia Journalism), and Education and Humanities.',
        sourceUrls: [
          'https://sdu.edu.kz/en/about-us-3/',
          'https://sdu.edu.kz/en/international-admissions/',
        ],
      },
      {
        headingEn: 'Kazakhstan domestic UNT / CT entry & merit grant rules',
        audience: 'domestic',
        bodyEn:
          'Domestic Kazakhstani applicants enter bachelor’s, master’s, MBA, and doctoral programmes under Kazakhstan’s national UNT and Comprehensive Testing (CT) rules alongside SDU’s internal admissions policy and SPT/grant competitions; grant holders maintain a required semester GPA to retain tuition or Student House dormitory support.',
        sourceUrls: [
          'https://sdu.edu.kz/en/admissions/',
          'https://sdu.edu.kz/en/about-us-3/',
        ],
      },
      {
        headingEn: 'Three-step international admission, US$200 fee & IELTS 5.5 waiver',
        bodyEn:
          'International applicants follow a published three-step process on SDU’s Admissions Portal (or via the Study in Kazakhstan platform): Fall intake closes July 31, 2026 (original documents due August 20 for September classes) and Spring intake closes November 30, 2026 (originals due December 20 for January classes).\n\nStep 1 uploads passport, diploma and transcript, recommendation and motivational letters, 3×4 cm photo, and receipt for the US$200 Student Fee. Step 2 comprises an English Placement Test—waived with IELTS 5.5 overall (minimum 5.0 per section) or an SDU Extension Center B1 certificate—followed by an online speciality-coordinator interview; applicants below required language thresholds can enter SDU’s language course or University Foundation programme.',
        sourceUrls: [
          'https://sdu.edu.kz/en/international-admissions/',
        ],
      },
      {
        headingEn: 'Kazakhstan Order №600 nostrification & student visa onboarding',
        audience: 'international',
        bodyEn:
          'After Step 3 Acceptance Letter issuance and enrollment confirmation, Republic of Kazakhstan legislation (Order №600) requires all international students to complete recognition (nostrification) of prior educational certificates during their first semester of study, with SDU providing post-arrival guidance alongside student/dependent visa and Student House dormitory support.\n\nRules change frequently — verify current 2026–2027 fees, deadlines, and Kazakhstani student-visa regulations on sdu.edu.kz before acting.',
        sourceUrls: [
          'https://sdu.edu.kz/en/international-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can international applicants waive SDU University’s English Placement Test?',
        answerEn:
          'Applicants who upload an IELTS certificate of at least 5.5 overall (with no section below 5.0)—or an SDU Extension Center certificate at B1 level or higher—waive the English Placement Test and proceed to the online speciality-coordinator interview.',
        sourceUrls: ['https://sdu.edu.kz/en/international-admissions/'],
      },
      {
        questionEn: 'When must enrolled foreign students complete credential nostrification in Kazakhstan?',
        answerEn:
          'Under Kazakhstan’s Order №600 cited on SDU’s international admissions page, all international students must complete educational-document recognition (nostrification) within their first semester of study.',
        sourceUrls: ['https://sdu.edu.kz/en/international-admissions/'],
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan', 'ct-kazakhstan', 'ielts'],
    relatedCollegeSlugs: ['sdu-university', 'almaty-management-university', 'astana-medical-university', 'semey-medical-university'],
    relatedGuideSlugs: [
      'kazakhstan-unt-and-direct-admission-routes-explained',
      'student-visa-invitation-and-entry-permission-for-cis-countries',
      'how-cis-universities-differ-in-academic-strengths',
    ],
    sources: [
      { label: 'SDU University — About Us (1996 Opening, 61 ECTS Programmes & 70% English System)', url: 'https://sdu.edu.kz/en/about-us-3/' },
      { label: 'SDU University — Admissions Policy, Merit Grants & Student House', url: 'https://sdu.edu.kz/en/admissions/' },
      { label: 'SDU University — International Admissions 3-Step Process, Deadlines & Order №600', url: 'https://sdu.edu.kz/en/international-admissions/' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['SDU University Kazakhstan admission guide', 'Suleyman Demirel University Kaskelen Almaty', 'SDU University English programmes IELTS 5.5', 'study in Kazakhstan nostrification'],
    tags: ['russia-cis-admissions', 'cis-universities-by-country-in-depth', 'cis-student-visas-and-residence-permits-in-depth'],
  },

  {
    slug: 'tashkent-university-of-information-technologies-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'TUIT Tashkent Admission Guide: IT Faculties, Master’s & Uzbekistan',
    descriptionEn:
      'Admissions guide to Tashkent University of Information Technologies named after Muhammad al-Khwarizmi (TUIT): 8 ICT faculties, 2026–2027 admission portal, joint programmes, and Uzbekistan visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & location', value: 'Public ICT institute at 108 Amir Temur Avenue, Tashkent, Uzbekistan (established 1955)' },
      { label: 'Eight core ICT faculties', value: 'Computer & Software Engineering, Cybersecurity, Telecom, Radio/Mobile, TV, ICT Economics & Digital Ed' },
      { label: 'Study modes & levels', value: 'Bachelor’s, Master’s, PhD, correspondence & distance-learning tracks via admission.tuit.uz' },
      { label: 'International partnerships', value: 'TUIT-BSUIR Joint Faculty plus joint master’s/PhD Business IT announcements with Kookmin University' },
    ],
    sections: [
      {
        headingEn: 'Eight ICT faculties on Amir Temur Avenue in Tashkent since 1955',
        bodyEn:
          'Established in 1955 at 108 Amir Temur Avenue in Tashkent, Tashkent University of Information Technologies named after Muhammad al-Khwarizmi (TUIT) trains more than 4,000 IT specialists annually with over 1,000 academic staff.\n\nIts faculty directory spans Computer Engineering (AI, Robotics & Intelligent Systems, Multimedia, Computer Systems), Software Engineering, Cybersecurity (Information Security, Cryptology, Cybersecurity & Forensics), Telecommunication Technologies, Radio and Mobile Communications, Television Technologies, Economics and Management in the ICT Sector, and Digital Education and Technologies, alongside the TUIT-BSUIR Joint Faculty of Information Technologies.',
        sourceUrls: [
          'https://admission.tuit.uz/en/index.html',
          'https://tuit.uz/en/fakultetlar',
        ],
      },
      {
        headingEn: 'Uzbekistan 2026–2027 state-order & contract admissions on admission.tuit.uz',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants submit 2026–2027 Bachelor’s, Master’s, correspondence, and distance-learning applications through admission.tuit.uz under Uzbekistan’s Presidential Decree on higher-education admission and state-order placement, using national Knowledge and Qualification Assessment Agency testing and the joint Ministry list of approved certificates.',
        sourceUrls: [
          'https://admission.tuit.uz/en/index.html',
        ],
      },
      {
        headingEn: 'Master’s, doctoral & international joint IT programmes',
        bodyEn:
          'At postgraduate level, admission.tuit.uz publishes dedicated Master’s admission quotas, results, and doctoral research routes, alongside international partner initiatives across 35 countries—including joint grant announcements with Kookmin University (South Korea) for Master’s and PhD study in Business IT.',
        sourceUrls: [
          'https://admission.tuit.uz/en/index.html',
          'https://tuit.uz/en/fakultetlar',
        ],
      },
      {
        headingEn: 'Foreign citizens reception & Study in Uzbekistan visa guidance',
        audience: 'international',
        bodyEn:
          'Foreign citizens apply through TUIT’s Reception of Foreign Citizens and “News for foreign citizens” updates on admission.tuit.uz, while consulting TUIT’s Study in Uzbekistan page for official student accommodation, tuition-contract, and Uzbek student-visa procedures.\n\nRules change frequently — verify current 2026–2027 foreign-citizen quotas, language mediums, and Uzbekistan visa/registration rules on admission.tuit.uz and tuit.uz before acting.',
        sourceUrls: [
          'https://admission.tuit.uz/en/index.html',
          'https://tuit.uz/en/study-in-uzbekistan',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which computing and telecom faculties operate at TUIT in Tashkent?',
        answerEn:
          'TUIT’s faculty structure covers Computer Engineering, Software Engineering, Cybersecurity, Telecommunication Technologies, Radio and Mobile Communications, Television Technologies, Economics and Management in the ICT Sector, Digital Education and Technologies, and the TUIT-BSUIR Joint Faculty.',
        sourceUrls: ['https://tuit.uz/en/fakultetlar'],
      },
      {
        questionEn: 'Where do applicants track TUIT 2026–2027 Bachelor’s, Master’s, and foreign-citizen admissions?',
        answerEn:
          'Applicants submit documents and check quotas, approved certificate lists, and foreign-citizen updates on TUIT’s official admission portal at admission.tuit.uz.',
        sourceUrls: ['https://admission.tuit.uz/en/index.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tashkent-university-of-information-technologies', 'webster-university-in-tashkent', 'bukhara-state-medical-institute', 'samarkand-state-medical-university'],
    relatedGuideSlugs: [
      'national-university-of-uzbekistan-admission-guide',
      'how-cis-universities-differ-in-academic-strengths',
      'student-visa-invitation-and-entry-permission-for-cis-countries',
    ],
    sources: [
      { label: 'TUIT Admission Portal — 2026–2027 Admissions, 1955 Founding & Master’s/PhD Tracks', url: 'https://admission.tuit.uz/en/index.html' },
      { label: 'TUIT — Faculties & ICT Departments Directory', url: 'https://tuit.uz/en/fakultetlar' },
      { label: 'TUIT — Study in Uzbekistan Portal & Foreign Student Guidance', url: 'https://tuit.uz/en/study-in-uzbekistan' },
    ],
    lastVerified: '2026-12-04',
    keywords: ['TUIT Tashkent admission guide', 'Tashkent University of Information Technologies', 'study IT in Uzbekistan TUIT', 'admission.tuit.uz 2026'],
    tags: ['russia-cis-admissions', 'it-engineering-and-energy-specialisations-russia-cis', 'cis-universities-by-country-in-depth'],
  },
];
