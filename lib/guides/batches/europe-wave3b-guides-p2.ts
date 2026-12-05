import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3B — Dedicated University Admission Guides for Europe (Part 2: 29 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const EUROPE_WAVE3B_GUIDES_P2: Guide[] = [
  {
    slug: 'university-of-porto-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Porto Admission Guide: DGES & Graduate Calls',
    descriptionEn:
      'Applying to the University of Porto (U.Porto) in northern Portugal: 15 faculties & schools from Architecture and Engineering to Medicine, DGES 1st-cycle access, and international Master’s/PhD calls.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northern Portugal hub', value: 'Public research university in Porto across 15 organic units (founded 1911)' },
      { label: 'Faculties & schools', value: 'Architecture, Fine Arts, Engineering, Sciences, Medicine, Dental, Pharmacy, FEP, Law & more' },
      { label: 'Undergraduate channel', value: 'DGES National Call (domestic/EU) vs U.Porto International Student Statute' },
      { label: 'Postgraduate access', value: 'Direct faculty calls for 2nd-cycle Master’s & 3rd-cycle doctoral tracks' },
    ],
    sections: [
      {
        headingEn: 'Fifteen faculties and schools across Porto’s three campus poles',
        bodyEn:
          'Established in 1911 in northern Portugal, the University of Porto (U.Porto) unites 15 faculties and autonomous schools: Architecture, Fine Arts, Sciences, Nutrition and Food Sciences, Sport, Law, Engineering, Pharmacy, Arts and Humanities, Medicine, Dental Medicine, Psychology and Education Science, the School of Economics and Management, the School of Medicine and Biomedical Sciences, and the Nursing School.\n\nFirst-cycle bachelor’s (licenciatura) and integrated master’s degrees run primarily in Portuguese, complemented by bilingual and English-taught options among second-cycle master’s and third-cycle doctoral programmes.',
        sourceUrls: [
          'https://www.up.pt/portal/en/explore/about-uporto/history/',
          'https://www.up.pt/portal/en/explore/about-uporto/the-faculties/',
          'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/',
        ],
      },
      {
        headingEn: 'Direct faculty calls for 2nd-cycle Master’s & doctoral degrees',
        bodyEn:
          'Unlike first-cycle undergraduate admission, graduate entry at U.Porto is decentralised: holders of a bachelor’s degree or legal equivalent apply directly to the target Porto faculty during phased institutional calls for 2nd-cycle master’s or 3rd-cycle doctoral programmes.',
        sourceUrls: [
          'https://www.up.pt/portal/en/study/masters-degrees/applications-and-admissions/',
        ],
      },
      {
        headingEn: 'Portuguese & EU 1st-cycle National Call via DGES',
        audience: 'domestic',
        bodyEn:
          'Portuguese and EU secondary-school graduates compete for 1st-cycle bachelor’s and integrated master’s seats through Portugal’s National Call for Applications to Higher Education overseen by DGES (Direção-Geral do Ensino Superior), ranked by national secondary exam grades.',
        sourceUrls: [
          'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/',
          'https://www.dges.gov.pt/en',
        ],
      },
      {
        headingEn: 'International Student Statute, foreign recognition & Portuguese visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA undergraduate candidates apply directly under U.Porto’s International Student Statute (using recognised foreign secondary exams or Portuguese ENES equivalents plus Portuguese language proof), while international Master’s and PhD candidates lodge dossiers on faculty portals with apostilled transcripts and English or Portuguese credentials.\n\nConfirm U.Porto EU versus international annual tuition fees and Portuguese long-stay study visa / AIMA residence-permit documentation before applying; admission dates and consular rules change regularly — verify on up.pt and Portugal’s official diplomatic portals.',
        sourceUrls: [
          'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/',
          'https://www.up.pt/portal/en/study/masters-degrees/applications-and-admissions/',
          'https://www.dges.gov.pt/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do 1st-cycle and 2nd-cycle application routes differ at the University of Porto?',
        answerEn:
          'Domestic/EU 1st-cycle bachelor’s and integrated master’s applicants apply via Portugal’s DGES National Call (while non-EU undergraduates use U.Porto’s special international regime), whereas 2nd-cycle Master’s and doctoral candidates apply directly to individual U.Porto faculties.',
        sourceUrls: [
          'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/',
          'https://www.up.pt/portal/en/study/masters-degrees/applications-and-admissions/',
        ],
      },
      {
        questionEn: 'What is the main teaching language for undergraduate courses at U.Porto?',
        answerEn:
          'First-cycle bachelor’s and integrated master’s courses at the University of Porto are taught primarily in Portuguese; English-taught options are concentrated in selected Master’s and doctoral programmes.',
        sourceUrls: [
          'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-porto',
      'university-of-lisbon',
      'university-of-coimbra',
      'iscte-university-institute-of-lisbon',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-portugal-complete-guide',
      'ects-credit-system-explained-for-international-students',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'History (Established 1911) — University of Porto', url: 'https://www.up.pt/portal/en/explore/about-uporto/history/' },
      { label: 'The 15 Faculties & Schools — University of Porto', url: 'https://www.up.pt/portal/en/explore/about-uporto/the-faculties/' },
      { label: 'Bachelor’s & Integrated Master’s Admissions — University of Porto', url: 'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/' },
      { label: 'Master’s Degrees Admissions — University of Porto', url: 'https://www.up.pt/portal/en/study/masters-degrees/applications-and-admissions/' },
      { label: 'DGES — Portuguese Directorate-General for Higher Education', url: 'https://www.dges.gov.pt/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Porto admission guide',
      'UPorto DGES International Student Statute',
      'apply Masters University of Porto Portugal',
    ],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'carol-davila-university-of-medicine-and-pharmacy-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Carol Davila Bucharest Admission Guide: Medicine & Pharmacy',
    descriptionEn:
      'Step-by-step guide to Carol Davila University of Medicine and Pharmacy (UMFCD) in Bucharest: English 6-year Medicine & Dentistry, French 5-year Pharmacy, Romanian Nursing, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Bucharest clinical heritage', value: 'Public Romanian health sciences institution (academic roots in 1857)' },
      { label: 'Four UMFCD faculties', value: 'Faculty of Medicine, Faculty of Dentistry, Faculty of Pharmacy, Faculty of Nursing' },
      { label: 'Foreign-language tracks', value: '6-yr Medicine & Dentistry in English; 5-yr Pharmacy in French' },
      { label: 'Enrolment framework', value: 'Annual UMFCD international admission methodology + ministry letter' },
    ],
    sections: [
      {
        headingEn: 'Bucharest teaching hospitals & English/French/Romanian clinical tracks',
        bodyEn:
          'Tracing its academic clinical foundation in Bucharest to 1857, Carol Davila University of Medicine and Pharmacy (UMFCD) trains healthcare professionals across four faculties: Medicine, Dentistry, Pharmacy, and Midwifery and Nursing.\n\nLanguage delivery is differentiated by faculty: six-year long-cycle Medicine and six-year Dentistry run in both Romanian and English, five-year Pharmacy runs in Romanian and French, and nursing and allied-health bachelor’s tracks are delivered in Romanian, alongside specialist master’s and doctoral (PhD) research programmes.',
        sourceUrls: [
          'https://umfcd.ro/en/about-umpcd/history-of-umpcd/',
          'https://umfcd.ro/en/about-umpcd/umpcd-in-numbers/',
          'https://umfcd.ro/en/education/',
        ],
      },
      {
        headingEn: 'Annual UMFCD international methodology & file assessment',
        bodyEn:
          'Candidates for UMFCD’s English-taught Medicine and Dentistry modules or French-taught Pharmacy module submit secondary-school science records, language certificates, and medical clearance through the Carol Davila international admission portal under the university’s annually published selection methodology.',
        sourceUrls: [
          'https://umfcd.ro/en/education/',
        ],
      },
      {
        headingEn: 'Romanian Baccalaureate written competition for Romanian-taught seats',
        audience: 'domestic',
        bodyEn:
          'Holders of a Romanian Bacalaureat competing for state-subsidised or fee-paying Romanian-language seats across UMFCD’s four Bucharest faculties sit the national written admission examination in biology and chemistry/physics.',
        sourceUrls: [
          'https://umfcd.ro/en/education/',
        ],
      },
      {
        headingEn: 'Ministry acceptance letter, medical registration & Romanian D/SD visas',
        audience: 'international',
        bodyEn:
          'EU/EEA/Swiss candidates obtain CNRED secondary-diploma recognition, whereas non-EU candidates require a formal Letter of Acceptance to Studies from Romania’s Ministry of Education following UMFCD file evaluation.\n\nApplicants planning clinical practice outside Romania should check their home-country medical or dental council’s degree-recognition and licensing exam rules prior to accepting an offer. Non-EU admittees apply for a Romanian D/SD long-stay student visa and Inspectoratul General pentru Imigrări (IGI) residence permit; annual quotas, tuition, and consular rules change — confirm current schedules on umfcd.ro and Romanian diplomatic sites.',
        sourceUrls: [
          'https://umfcd.ro/en/education/',
          'https://umfcd.ro/en/about-umpcd/umpcd-in-numbers/',
          'https://cnred.edu.ro/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'In which languages does Carol Davila University teach Pharmacy versus Medicine?',
        answerEn:
          'UMFCD teaches six-year Medicine and Dentistry in Romanian and English, whereas five-year Pharmacy is offered in Romanian and French, and Nursing/allied health tracks are taught in Romanian.',
        sourceUrls: [
          'https://umfcd.ro/en/about-umpcd/umpcd-in-numbers/',
        ],
      },
      {
        questionEn: 'What document do non-EU admittees need before applying for a Romanian study visa?',
        answerEn:
          'Non-EU international candidates admitted under UMFCD’s methodology require the official Letter of Acceptance issued by the Romanian Ministry of Education before lodging a D/SD study visa file.',
        sourceUrls: [
          'https://umfcd.ro/en/education/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'carol-davila-university-of-medicine-and-pharmacy',
      'iuliu-hatieganu-university-of-medicine-and-pharmacy',
      'university-of-bucharest',
      'politehnica-bucharest',
    ],
    relatedGuideSlugs: [
      'mbbs-in-romania-and-bulgaria-for-indian-students',
      'study-medicine-in-europe-in-english',
      'eu-recognition-of-regulated-professions-explained',
    ],
    sources: [
      { label: 'History of UMPCD (1857) — Carol Davila University of Medicine and Pharmacy', url: 'https://umfcd.ro/en/about-umpcd/history-of-umpcd/' },
      { label: 'UMPCD in Numbers — Degree Programmes & Languages', url: 'https://umfcd.ro/en/about-umpcd/umpcd-in-numbers/' },
      { label: 'Education & Faculties — Carol Davila University', url: 'https://umfcd.ro/en/education/' },
      { label: 'CNRED — Romanian National Centre for Recognition and Equivalence of Diplomas', url: 'https://cnred.edu.ro/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Carol Davila University of Medicine and Pharmacy admission',
      'UMFCD Bucharest English Medicine Dentistry',
      'study medicine Bucharest Romania UMFCD',
    ],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'politehnica-bucharest-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'POLITEHNICA Bucharest Admission Guide: Engineering & CNRED',
    descriptionEn:
      'Admissions guide to National University of Science and Technology POLITEHNICA Bucharest: 13+ engineering faculties, English/French/German FILS tracks, CNRED diploma validation, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Romanian engineering hub', value: 'Technical university across Bucharest & Pitești (traditions since 1818)' },
      { label: 'Engineering faculties', value: 'Automatic Control & CS, Electronics/Telecom, Aerospace, Power, Robotics, Medical Eng & more' },
      { label: 'Foreign-language tracks', value: 'Engineering BSc & MSc tracks taught in English, French & German' },
      { label: 'Credential pathways', value: 'Direct Romanian Bacalaureat vs EU CNRED validation vs non-EU Letter of Acceptance' },
    ],
    sections: [
      {
        headingEn: 'Thirteen Bucharest engineering faculties & foreign-language degree streams',
        bodyEn:
          'Tracing its technical engineering heritage to 1818 and operating campuses in Bucharest and Pitești, the National University of Science and Technology POLITEHNICA Bucharest spans Electrical Engineering, Power Engineering, Automatic Control and Computer Science, Electronics/Telecommunications/IT, Mechanical Engineering and Mechatronics, Industrial Engineering and Robotics, Biotechnical Systems, Transports, Aerospace Engineering, Material Science, Applied Chemistry, Applied Sciences, and Medical Engineering.\n\nAlongside its Romanian-taught four-year engineering bachelor’s (240 ECTS), master’s, and doctoral schools, POLITEHNICA Bucharest delivers full degree tracks taught in English, French, and German.',
        sourceUrls: [
          'https://international.upb.ro/about-us/traditions-and-history',
          'https://upb.ro/en/faculties/',
          'https://international.upb.ro/admission/study-offers',
        ],
      },
      {
        headingEn: 'Applying across Romanian, English, French & German engineering tracks',
        bodyEn:
          'Admission channel at POLITEHNICA Bucharest depends on where the applicant’s prior diploma was awarded: Romanian credentials proceed directly to faculty registration, EU/EEA/Swiss credentials require national recognition first, and non-EU credentials pass through POLITEHNICA’s international relations evaluation.',
        sourceUrls: [
          'https://international.upb.ro/admission/applying',
          'https://international.upb.ro/admission/study-offers',
        ],
      },
      {
        headingEn: 'Romanian diploma holders & EU/EEA/Swiss CNRED validation',
        audience: 'domestic',
        bodyEn:
          'Graduates holding a Romanian secondary or undergraduate diploma apply directly to POLITEHNICA Bucharest faculties without external credential validation, while EU, EEA, and Swiss citizens validate foreign diplomas through Romania’s National Centre for Recognition and Equivalence of Diplomas (CNRED) to compete under domestic fee conditions.',
        sourceUrls: [
          'https://international.upb.ro/admission/applying',
          'https://cnred.edu.ro/en/',
        ],
      },
      {
        headingEn: 'Non-EU admission dossier, language certificates & Romanian study visas',
        audience: 'international',
        bodyEn:
          'Non-EU applicants submit translated academic transcripts, birth/medical certificates, and B2 English, French, or German proficiency proof (or apply for a Romanian preparatory language year) to POLITEHNICA Bucharest’s Department of International Relations to secure a Ministry of Education Letter of Acceptance.\n\nAfter acceptance and tuition payment, non-EU students request a Romanian D/SD long-stay study visa at their nearest Romanian embassy and register with IGI on arrival. Fee schedules and consular rules change regularly — verify current procedures on international.upb.ro and official Romanian immigration portals.',
        sourceUrls: [
          'https://international.upb.ro/admission/applying',
          'https://international.upb.ro/admission/study-offers',
          'https://cnred.edu.ro/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'In which foreign languages does POLITEHNICA Bucharest teach engineering degrees?',
        answerEn:
          'Alongside Romanian-taught programmes, POLITEHNICA Bucharest offers full bachelor’s and master’s engineering degrees taught in English, French, and German.',
        sourceUrls: [
          'https://international.upb.ro/admission/study-offers',
        ],
      },
      {
        questionEn: 'When is CNRED validation required at POLITEHNICA Bucharest?',
        answerEn:
          'EU, EEA, and Swiss citizens holding diplomas earned outside Romania obtain CNRED recognition prior to faculty enrolment, whereas holders of Romanian diplomas apply directly without CNRED validation.',
        sourceUrls: [
          'https://international.upb.ro/admission/applying',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'politehnica-bucharest',
      'university-of-bucharest',
      'babes-bolyai-university',
      'technical-university-of-sofia',
    ],
    relatedGuideSlugs: [
      'engineering-courses-in-europe-for-international-students',
      'enic-naric-credential-recognition-explained',
      'ects-credit-system-explained-for-international-students',
    ],
    sources: [
      { label: 'Traditions & History (1818) — POLITEHNICA Bucharest', url: 'https://international.upb.ro/about-us/traditions-and-history' },
      { label: 'Faculties — POLITEHNICA Bucharest', url: 'https://upb.ro/en/faculties/' },
      { label: 'Applying — POLITEHNICA Bucharest International Relations', url: 'https://international.upb.ro/admission/applying' },
      { label: 'Study Offers (English, French, German) — POLITEHNICA Bucharest', url: 'https://international.upb.ro/admission/study-offers' },
      { label: 'CNRED — Romanian National Centre for Recognition and Equivalence of Diplomas', url: 'https://cnred.edu.ro/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'POLITEHNICA Bucharest admission guide',
      'UPB Romania English engineering CNRED',
      'Automatic Control Computer Science Bucharest admission',
    ],
    tags: ['europe-admissions', 'studying-engineering-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'babes-bolyai-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Babeș-Bolyai University (UBB) Cluj Admission Guide: CCI',
    descriptionEn:
      'Applying to Babeș-Bolyai University (UBB) in Cluj-Napoca, Romania: multilingual Romanian/Hungarian/German/English/French degrees across 18+ faculties, CCI international tracks, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Transylvanian hub', value: 'Public research university in Cluj-Napoca, northwestern Romania' },
      { label: 'Five teaching languages', value: 'Degree lines in Romanian, Hungarian, German, English, and French' },
      { label: 'Broad faculty scope', value: 'Math & CS, Sciences, Law, Economics, Letters, Psychology, Theatre/Film, Engineering, Health' },
      { label: 'International gateway', value: 'Centre for International Cooperation (CCI) for EU & non-EU files' },
    ],
    sections: [
      {
        headingEn: 'Multilingual Cluj-Napoca faculties across STEM, humanities, business & arts',
        bodyEn:
          'Based in Cluj-Napoca, Babeș-Bolyai University (UBB) structures bachelor’s, master’s, and doctoral studies across faculties spanning Mathematics and Computer Science, Physics, Chemistry and Chemical Engineering, Biology and Geology, Geography, Environmental Science, Law, Letters, History and Philosophy, Sociology and Social Work, Psychology and Educational Sciences, Economics and Business Administration, European Studies, Business, Political/Administrative/Communication Sciences, Theatre and Film, Engineering, and Medical and Health Sciences.\n\nUncommon in European public higher education, UBB delivers full degree curricula across five languages — Romanian, Hungarian, German, English, and French — plus an optional Romanian preparatory year.',
        sourceUrls: [
          'https://www.ubbcluj.ro/en/despre/prezentare/istoric',
          'https://www.ubbcluj.ro/en/facultati/',
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/bachelor/',
        ],
      },
      {
        headingEn: 'Coordinating international files through UBB’s Centre for International Cooperation',
        bodyEn:
          'While candidates holding Romanian diplomas apply directly to individual UBB faculties, foreign-diploma holders route credential checks through UBB’s Centre for International Cooperation (CCI) before completing faculty-level written tests, portfolios, or grade rankings.',
        sourceUrls: [
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-eu-countries/bachelor-studies/',
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/bachelor/',
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/master-degree/',
        ],
      },
      {
        headingEn: 'Romanian Bacalaureat & EU/EEA/Swiss CNRED recognition routes',
        audience: 'domestic',
        bodyEn:
          'Romanian citizens apply directly to their chosen Cluj-Napoca faculty in July or September admission sessions, while EU, EEA, and Swiss nationals obtain CNRED diploma recognition through CCI to compete on identical tuition and budgeted-seat terms.',
        sourceUrls: [
          'https://www.ubbcluj.ro/en/facultati/',
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-eu-countries/bachelor-studies/',
          'https://cnred.edu.ro/en/',
        ],
      },
      {
        headingEn: 'Non-EU CCI application files, Ministry acceptance & Romanian study visas',
        audience: 'international',
        bodyEn:
          'Non-EU bachelor’s and master’s candidates submit legalised/apostilled transcripts and language certificates (English, French, German, Hungarian, or Romanian) to UBB’s Centre for International Cooperation so the Romanian Ministry of Education can issue a Letter of Acceptance.\n\nApplicants targeting regulated health or clinical programmes should verify home-country professional council recognition rules before enrolling. Non-EU admittees obtain a Romanian D/SD student visa and Cluj-Napoca IGI residence permit; tuition schedules and immigration rules change annually — verify current guidelines on cci.ubbcluj.ro and official Romanian consular portals.',
        sourceUrls: [
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/bachelor/',
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/master-degree/',
          'https://cnred.edu.ro/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which office manages foreign-diploma admissions at Babeș-Bolyai University?',
        answerEn:
          'UBB’s Centre for International Cooperation (CCI) processes credential recognition and Ministry of Education acceptance files for both EU/EEA/Swiss and non-EU international candidates.',
        sourceUrls: [
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-eu-countries/bachelor-studies/',
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/bachelor/',
        ],
      },
      {
        questionEn: 'In how many languages are degree programmes taught at UBB Cluj-Napoca?',
        answerEn:
          'Babeș-Bolyai University delivers degree programmes across five languages: Romanian, Hungarian, German, English, and French.',
        sourceUrls: [
          'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/bachelor/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'babes-bolyai-university',
      'iuliu-hatieganu-university-of-medicine-and-pharmacy',
      'university-of-bucharest',
      'politehnica-bucharest',
    ],
    relatedGuideSlugs: [
      'enic-naric-credential-recognition-explained',
      'english-taught-programs-in-europe',
      'ects-credit-system-explained-for-international-students',
    ],
    sources: [
      { label: 'Short History — Babeș-Bolyai University', url: 'https://www.ubbcluj.ro/en/despre/prezentare/istoric' },
      { label: 'Faculties Directory — Babeș-Bolyai University', url: 'https://www.ubbcluj.ro/en/facultati/' },
      { label: 'EU Bachelor Admissions — UBB Centre for International Cooperation', url: 'https://cci.ubbcluj.ro/admission-international-students/candidates-from-eu-countries/bachelor-studies/' },
      { label: 'Non-EU Bachelor Admissions — UBB Centre for International Cooperation', url: 'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/bachelor/' },
      { label: 'Non-EU Master Admissions — UBB Centre for International Cooperation', url: 'https://cci.ubbcluj.ro/admission-international-students/candidates-from-other-countries/master-degree/' },
      { label: 'CNRED — Romanian National Centre for Recognition and Equivalence of Diplomas', url: 'https://cnred.edu.ro/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Babes-Bolyai University Cluj admission guide',
      'UBB Cluj CCI international students English',
      'study Computer Science Business Cluj-Napoca UBB',
    ],
    tags: ['europe-admissions', 'europe-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'iuliu-hatieganu-university-of-medicine-and-pharmacy-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'UMF Cluj-Napoca (Iuliu Hațieganu) Admission Guide',
    descriptionEn:
      'Admissions guide to Iuliu Hațieganu University of Medicine and Pharmacy (UMF Cluj-Napoca): English & French 6-year Medicine/Dental Medicine, 5-year Pharmacy & Nursing dossier selection.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Cluj-Napoca medical school', value: 'Public Transylvanian medical & pharmacy institution (1776 roots)' },
      { label: 'Three faculties', value: 'Faculty of Medicine, Faculty of Dental Medicine, Faculty of Pharmacy' },
      { label: 'Trilingual clinical offer', value: '6-yr Medicine & Dental, 5-yr Pharmacy & 4-yr Nursing in English, French & Romanian' },
      { label: 'International selection', value: 'Online dossier scoring of secondary-school science grades & achievements' },
    ],
    sections: [
      {
        headingEn: 'Medicine, Dental Medicine & Pharmacy across three languages in Cluj-Napoca',
        bodyEn:
          'Tracing medical instruction in Cluj-Napoca to 1776, Iuliu Hațieganu University of Medicine and Pharmacy (UMF Cluj-Napoca) comprises three faculties: Medicine, Dental Medicine, and Pharmacy.\n\nUnlike institutions that limit foreign-language options to general medicine, UMF Cluj-Napoca delivers six-year Medicine, six-year Dental Medicine, five-year Pharmacy, and four-year Nursing across English, French, and Romanian streams alongside residency and doctoral training.',
        sourceUrls: [
          'https://umfcluj.ro/en/university/about/history/',
          'https://umfcluj.ro/en/university/faculties/',
          'https://umfcluj.ro/en/study-programmes/',
        ],
      },
      {
        headingEn: 'File-based academic evaluation for international English & French seats',
        bodyEn:
          'Both EU and non-EU applicants to UMF Cluj-Napoca’s English- and French-taught undergraduate clinical sections apply through the university’s online admission portal, where selection ranks candidates via structured file evaluation of secondary-school science grades, baccalaureate results, B2+ English or French certification, and documented extracurricular/academic achievements.',
        sourceUrls: [
          'https://umfcluj.ro/en/study-programmes/admission-undergraduate-studies/admission-international-candidates/',
        ],
      },
      {
        headingEn: 'Romanian-stream written admission competition in Cluj-Napoca',
        audience: 'domestic',
        bodyEn:
          'Candidates applying to Romanian-taught seats in Medicine, Dental Medicine, Pharmacy, Nursing, Physiotherapy, or Radiology sit UMF Cluj-Napoca’s competitive written multiple-choice examination under Romania’s national calendar.',
        sourceUrls: [
          'https://umfcluj.ro/en/study-programmes/',
        ],
      },
      {
        headingEn: 'CNRED vs non-EU Ministry validation, licensing checks & Cluj visas',
        audience: 'international',
        bodyEn:
          'Following UMF Cluj-Napoca’s file ranking, EU/EEA/Swiss admittees obtain CNRED secondary-diploma recognition while non-EU admittees receive a Romanian Ministry of Education Letter of Acceptance to apply for a long-stay study visa.\n\nStudents intending to practise medicine, dentistry, or pharmacy outside Romania should confirm home-country licensing-board recognition and postgraduate examination rules before enrolling. Tuition deposits, file-scoring rubrics, and Romanian immigration procedures change annually — verify all details on umfcluj.ro and Romanian embassies.',
        sourceUrls: [
          'https://umfcluj.ro/en/study-programmes/admission-undergraduate-studies/admission-international-candidates/',
          'https://cnred.edu.ro/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does UMF Cluj-Napoca select international applicants for English and French Medicine?',
        answerEn:
          'UMF Cluj-Napoca evaluates international candidates through an online dossier competition scoring high-school academic performance, baccalaureate grades, B2+ English or French proof, and documented achievements.',
        sourceUrls: [
          'https://umfcluj.ro/en/study-programmes/admission-undergraduate-studies/admission-international-candidates/',
        ],
      },
      {
        questionEn: 'Are Pharmacy and Nursing available in English or French at UMF Cluj-Napoca?',
        answerEn:
          'Yes. Alongside six-year Medicine and Dental Medicine, UMF Cluj-Napoca offers five-year Pharmacy and four-year Nursing tracks across English, French, and Romanian.',
        sourceUrls: [
          'https://umfcluj.ro/en/study-programmes/admission-undergraduate-studies/admission-international-candidates/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'iuliu-hatieganu-university-of-medicine-and-pharmacy',
      'babes-bolyai-university',
      'carol-davila-university-of-medicine-and-pharmacy',
      'medical-university-of-sofia',
    ],
    relatedGuideSlugs: [
      'mbbs-in-romania-and-bulgaria-for-indian-students',
      'study-medicine-in-europe-in-english',
      'cost-of-mbbs-in-europe-for-indian-students',
    ],
    sources: [
      { label: 'History (1776) — Iuliu Hațieganu University of Medicine and Pharmacy', url: 'https://umfcluj.ro/en/university/about/history/' },
      { label: 'Three Faculties — UMF Cluj-Napoca', url: 'https://umfcluj.ro/en/university/faculties/' },
      { label: 'Study Programmes Overview — UMF Cluj-Napoca', url: 'https://umfcluj.ro/en/study-programmes/' },
      { label: 'Admission for International Candidates — UMF Cluj-Napoca', url: 'https://umfcluj.ro/en/study-programmes/admission-undergraduate-studies/admission-international-candidates/' },
      { label: 'CNRED — Romanian National Centre for Recognition and Equivalence of Diplomas', url: 'https://cnred.edu.ro/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Iuliu Hatieganu University of Medicine and Pharmacy admission',
      'UMF Cluj-Napoca English French Medicine Dental',
      'apply UMF Cluj dossier evaluation',
    ],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'medical-university-of-sofia-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Medical University of Sofia Admission Guide: MD, DMD & PharmD',
    descriptionEn:
      'Applying to Medical University of Sofia (MU-Sofia) in Bulgaria: Medicine, Dental Medicine, Pharmacy & Public Health faculties, English vs Bulgarian tracks, RWB recognition, and Type D visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Sofia clinical campus', value: 'Public Bulgarian specialist health university (established 1917)' },
      { label: 'Four core faculties', value: 'Medicine, Dental Medicine, Pharmacy, and Public Health' },
      { label: 'International tracks', value: 'English-taught Medicine, Dental Medicine & Pharmacy + Bulgarian prep' },
      { label: 'Foreign-citizen steps', value: 'Regional Department of Education grade conversion + MU-Sofia entry tests' },
    ],
    sections: [
      {
        headingEn: 'Medicine, Dental Medicine, Pharmacy & Public Health in Bulgaria’s capital',
        bodyEn:
          'Founded in 1917 in Sofia, the Medical University of Sofia (MU-Sofia) organises clinical, pharmaceutical, and health-management education across the Faculty of Medicine, Faculty of Dental Medicine, Faculty of Pharmacy, and Faculty of Public Health.\n\nDegree programmes run in Bulgarian alongside dedicated English-taught international tracks in long-cycle Medicine, Dental Medicine, and Pharmacy, as well as Master’s and PhD/doctoral health-science and clinical research degrees.',
        sourceUrls: [
          'https://mu-sofia.bg/en/university-information/about-us/history/',
          'https://mu-sofia.bg/en/admission/faculty-of-medicine/',
          'https://mu-sofia.bg/en/admission/faculty-of-dental-medicine/',
          'https://mu-sofia.bg/en/admission/faculty-of-pharmacy/',
        ],
      },
      {
        headingEn: 'Foreign-citizen entrance examinations & secondary biology/chemistry rules',
        bodyEn:
          'Foreign citizens applying to MU-Sofia’s English-taught clinical programmes must hold an upper-secondary diploma listing Biology and Chemistry grades that grant university access in the issuing country, convert those marks to Bulgaria’s six-point scale via the Regional Department of Education (RUO Sofia-City), and sit MU-Sofia’s English, Biology, and Chemistry entrance tests.',
        sourceUrls: [
          'https://mu-sofia.bg/en/admission/admissions-of-foreign-citizen/',
        ],
      },
      {
        headingEn: 'Bulgarian domestic entrance exams for state-subsidised seats',
        audience: 'domestic',
        bodyEn:
          'Bulgarian nationals (and applicants competing under Bulgaria’s domestic quota) sit Bulgarian-language competitive written examinations in Biology and Chemistry to rank for state-funded and paid Bulgarian-medium seats.',
        sourceUrls: [
          'https://mu-sofia.bg/en/admission/faculty-of-medicine/',
          'https://mu-sofia.bg/en/admission/faculty-of-dental-medicine/',
        ],
      },
      {
        headingEn: 'Bulgarian Ministry certificate, clinical licensing & Type D study visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants require an official certificate from the Bulgarian Ministry of Education and Science after MU-Sofia ranking in order to apply for a Bulgarian Type D long-stay student visa and Directorate Migration residence card.\n\nProspective physicians, dentists, and pharmacists should verify home-country statutory council registration and licensing-exam rules before enrolling. Tuition fees, RUO legalisation deadlines, and Bulgarian consular rules change annually — confirm current procedures on mu-sofia.bg and official Bulgarian embassies.',
        sourceUrls: [
          'https://mu-sofia.bg/en/admission/admissions-of-foreign-citizen/',
          'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which secondary subjects are mandatory for English Medicine, Dental Medicine, and Pharmacy at MU-Sofia?',
        answerEn:
          'Applicants must present accredited secondary-school grades in Biology and Chemistry alongside passing MU-Sofia’s entrance examinations for foreign citizens.',
        sourceUrls: [
          'https://mu-sofia.bg/en/admission/admissions-of-foreign-citizen/',
        ],
      },
      {
        questionEn: 'Which faculties belong to the Medical University of Sofia?',
        answerEn:
          'MU-Sofia includes the Faculty of Medicine, Faculty of Dental Medicine, Faculty of Pharmacy, and Faculty of Public Health (alongside affiliated medical colleges).',
        sourceUrls: [
          'https://mu-sofia.bg/en/admission/faculty-of-medicine/',
          'https://mu-sofia.bg/en/admission/admissions-of-foreign-citizen/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'medical-university-of-sofia',
      'medical-university-of-plovdiv',
      'sofia-university',
      'carol-davila-university-of-medicine-and-pharmacy',
    ],
    relatedGuideSlugs: [
      'mbbs-in-romania-and-bulgaria-for-indian-students',
      'study-medicine-in-europe-in-english',
      'eu-recognition-of-regulated-professions-explained',
    ],
    sources: [
      { label: 'History (1917) — Medical University of Sofia', url: 'https://mu-sofia.bg/en/university-information/about-us/history/' },
      { label: 'Faculty of Medicine Admission — MU-Sofia', url: 'https://mu-sofia.bg/en/admission/faculty-of-medicine/' },
      { label: 'Faculty of Dental Medicine Admission — MU-Sofia', url: 'https://mu-sofia.bg/en/admission/faculty-of-dental-medicine/' },
      { label: 'Faculty of Pharmacy Admission — MU-Sofia', url: 'https://mu-sofia.bg/en/admission/faculty-of-pharmacy/' },
      { label: 'Admission of Foreign Citizens — Medical University of Sofia', url: 'https://mu-sofia.bg/en/admission/admissions-of-foreign-citizen/' },
      { label: 'Bulgarian Visa Services — Ministry of Foreign Affairs of the Republic of Bulgaria', url: 'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Medical University of Sofia admission guide',
      'MU-Sofia English Medicine Dental Pharmacy',
      'apply Medical University of Sofia foreign citizens',
    ],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'technical-university-of-sofia-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Technical University of Sofia Admission Guide: STEM & Tracks',
    descriptionEn:
      'Step-by-step guide to Technical University of Sofia (TU-Sofia) in Bulgaria: Automatics, Electrical, Power, Industrial & Mechanical faculties, foreign-language engineering tracks, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Bulgarian STEM campus', value: 'Public institute of technology in Sofia’s Darvenitsa district' },
      { label: 'Engineering faculties', value: 'Automatics, Electrical, Power Engineering, Industrial Tech, Mechanical & more' },
      { label: 'Instruction languages', value: 'Primarily Bulgarian + foreign-language BSc & MSc engineering faculties' },
      { label: 'Admission office', value: 'Direct credential & language-track verification with TU-Sofia' },
    ],
    sections: [
      {
        headingEn: 'Sofia engineering faculties & foreign-language degree divisions',
        bodyEn:
          'The Technical University of Sofia (TU-Sofia) is a public Bulgarian engineering institution spanning faculties such as Automatics, Electrical Engineering, Power Engineering and Power Machines, Industrial Technologies, and Mechanical Engineering.\n\nWhile most departments teach in Bulgarian, TU-Sofia operates dedicated foreign-language engineering divisions delivering Bachelor’s and Master’s degrees in English, German, and French alongside doctoral supervision.',
        sourceUrls: [
          'https://tu-sofia.bg/en/history',
          'https://tu-sofia.bg/en/faculties',
          'https://tu-sofia.bg/en/magistierski-programi',
        ],
      },
      {
        headingEn: 'Bachelor’s, Master’s & doctoral admissions at TU-Sofia',
        bodyEn:
          'Undergraduate and graduate applicants apply directly through TU-Sofia’s admissions office and target faculty, matching secondary mathematics/physics grades (for Bachelor’s) or recognised four-year engineering diplomas (for Master’s and PhD tracks) against the chosen Bulgarian or foreign-language curriculum.',
        sourceUrls: [
          'https://tu-sofia.bg/en/faculties',
          'https://tu-sofia.bg/en/magistierski-programi',
        ],
      },
      {
        headingEn: 'Bulgarian & EU/EEA state-subsidised and paid engineering quotas',
        audience: 'domestic',
        bodyEn:
          'Bulgarian and EU/EEA candidates apply for state-funded or fee-paying Bachelor’s and Master’s seats using Bulgarian DZI matriculation or TU-Sofia mathematics entrance exam scores.',
        sourceUrls: [
          'https://tu-sofia.bg/en/magistierski-programi',
        ],
      },
      {
        headingEn: 'International diploma recognition, language prep & Bulgarian D visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants submit apostilled/legalised secondary or bachelor’s transcripts to TU-Sofia for Bulgarian Ministry of Education certificate issuance, enrolling either directly into a foreign-language engineering track (with B2 proof) or into a one-year language and STEM preparatory course.\n\nAfter Ministry clearance, third-country students apply for a Bulgarian Type D study visa at a Bulgarian consulate. Semester fees and visa requirements change regularly — verify current details on tu-sofia.bg and Bulgaria’s official diplomatic missions before applying.',
        sourceUrls: [
          'https://tu-sofia.bg/en/faculties',
          'https://tu-sofia.bg/en/magistierski-programi',
          'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Technical University of Sofia offer engineering programmes outside Bulgarian?',
        answerEn:
          'Yes. Alongside its Bulgarian-taught faculties, TU-Sofia runs dedicated foreign-language engineering tracks at Bachelor’s and Master’s levels.',
        sourceUrls: [
          'https://tu-sofia.bg/en/faculties',
          'https://tu-sofia.bg/en/magistierski-programi',
        ],
      },
      {
        questionEn: 'How do international Master’s applicants apply to TU-Sofia?',
        answerEn:
          'Graduate candidates confirm prior engineering degree recognition, language-track requirements, and semester fees directly with TU-Sofia’s foreign-students admissions office.',
        sourceUrls: [
          'https://tu-sofia.bg/en/magistierski-programi',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'technical-university-of-sofia',
      'sofia-university',
      'politehnica-bucharest',
      'czech-technical-university-in-prague',
    ],
    relatedGuideSlugs: [
      'engineering-courses-in-europe-for-international-students',
      'enic-naric-credential-recognition-explained',
      'ects-credit-system-explained-for-international-students',
    ],
    sources: [
      { label: 'History — Technical University of Sofia', url: 'https://tu-sofia.bg/en/history' },
      { label: 'Faculties — Technical University of Sofia', url: 'https://tu-sofia.bg/en/faculties' },
      { label: 'Master’s Degree Programs — Technical University of Sofia', url: 'https://tu-sofia.bg/en/magistierski-programi' },
      { label: 'Bulgarian Visa Services — Ministry of Foreign Affairs of the Republic of Bulgaria', url: 'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Technical University of Sofia admission guide',
      'TU-Sofia foreign language engineering',
      'study engineering in Sofia Bulgaria',
    ],
    tags: ['europe-admissions', 'studying-engineering-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'medical-university-of-plovdiv-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Medical University of Plovdiv Admission Guide: Online Tests',
    descriptionEn:
      'Enrolling at Medical University of Plovdiv in southern Bulgaria: Plovdiv’s online registration portal, Biology & Chemistry exams + English diagnostic test, and four healthcare faculties.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Plovdiv city setting', value: 'Specialist Bulgarian healthcare institution in Plovdiv' },
      { label: 'Plovdiv faculties', value: 'Medicine, Dental Medicine, Pharmacy & Public Health' },
      { label: 'Diagnostic + STEM exam', value: 'Online Biology & Chemistry papers paired with an English diagnostic test' },
      { label: 'Registration gateway', value: 'Dedicated Medical University of Plovdiv online registration system' },
    ],
    sections: [
      {
        headingEn: 'Plovdiv’s four healthcare faculties & Bulgarian/English instruction',
        bodyEn:
          'Situated in Plovdiv in southern Bulgaria, Medical University of Plovdiv groups clinical, pharmaceutical, and community-health instruction across four faculties: the Faculty of Medicine, Faculty of Dental Medicine, Faculty of Pharmacy, and Faculty of Public Health.\n\nCourses run in Bulgarian alongside dedicated English-taught curricula in Medicine, Dental Medicine, and Pharmacy, complemented by Master’s and PhD/doctoral programmes across its faculties.',
        sourceUrls: [
          'https://mu-plovdiv.bg/en/about-us/',
          'https://mu-plovdiv.bg/en/faculties/',
          'https://mu-plovdiv.bg/en/admission/',
        ],
      },
      {
        headingEn: 'Online registration system, Biology/Chemistry sitting & English diagnostic',
        bodyEn:
          'Unlike paper-only workflows, foreign citizens create an account in Medical University of Plovdiv’s online registration system, sit scheduled online entrance exams in Biology and Chemistry together with an English language diagnostic test, and lodge secondary-school records.',
        sourceUrls: [
          'https://mu-plovdiv.bg/en/admission/',
        ],
      },
      {
        headingEn: 'Domestic Bulgarian admission across Plovdiv’s four faculties',
        audience: 'domestic',
        bodyEn:
          'Bulgarian domestic school-leavers follow Bulgaria’s national healthcare admissions timetable and sit Bulgarian-language entrance papers published by Medical University of Plovdiv.',
        sourceUrls: [
          'https://mu-plovdiv.bg/en/admission/',
        ],
      },
      {
        headingEn: 'Practising-licence verification, secondary records & Bulgarian visas',
        audience: 'international',
        bodyEn:
          'Foreign applicants confirm secondary-credential formatting, test sitting dates, and annual fee rules on Medical University of Plovdiv’s admission portal.\n\nCandidates who plan clinical careers outside Bulgaria should check their home jurisdiction’s statutory medical, dental, or pharmaceutical registration authority before accepting a place. Non-EU nationals also arrange a Bulgarian long-stay study visa and residence card; exam dates, fees, and consular policies shift regularly — verify on mu-plovdiv.bg and official Bulgarian missions before applying.',
        sourceUrls: [
          'https://mu-plovdiv.bg/en/admission/',
          'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Plovdiv’s entrance testing work for foreign citizens?',
        answerEn:
          'Foreign citizens register in Medical University of Plovdiv’s online system, sit online entrance exams in Biology and Chemistry plus an English language diagnostic test, and submit required secondary-school documents.',
        sourceUrls: [
          'https://mu-plovdiv.bg/en/admission/',
        ],
      },
      {
        questionEn: 'Which healthcare degrees can be studied in English in Plovdiv?',
        answerEn:
          'Medical University of Plovdiv delivers English-taught programmes in Medicine, Dental Medicine, and Pharmacy alongside Bulgarian-medium healthcare tracks.',
        sourceUrls: [
          'https://mu-plovdiv.bg/en/admission/',
          'https://mu-plovdiv.bg/en/faculties/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'medical-university-of-plovdiv',
      'medical-university-of-sofia',
      'iuliu-hatieganu-university-of-medicine-and-pharmacy',
      'carol-davila-university-of-medicine-and-pharmacy',
    ],
    relatedGuideSlugs: [
      'mbbs-in-romania-and-bulgaria-for-indian-students',
      'cost-of-mbbs-in-europe-for-indian-students',
      'study-medicine-in-europe-in-english',
    ],
    sources: [
      { label: 'About Us — Medical University of Plovdiv', url: 'https://mu-plovdiv.bg/en/about-us/' },
      { label: 'Faculties — Medical University of Plovdiv', url: 'https://mu-plovdiv.bg/en/faculties/' },
      { label: 'Admission & Online Exams — Medical University of Plovdiv', url: 'https://mu-plovdiv.bg/en/admission/' },
      { label: 'Bulgarian Visa Services — Ministry of Foreign Affairs of the Republic of Bulgaria', url: 'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Medical University of Plovdiv admission guide',
      'MU-Plovdiv online Biology Chemistry exam',
      'study medicine Plovdiv Bulgaria English',
    ],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'ilia-state-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Ilia State University (Iliauni) Tbilisi Admission Guide',
    descriptionEn:
      'Guide to Ilia State University (Iliauni, founded 2006) in Tbilisi: Arts & Sciences, Natural Sciences & Medicine, Business/Technology/Education & Law schools, and international entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Tbilisi foundation', value: 'Public research university in Tbilisi, Georgia (established 2006)' },
      { label: 'Four Iliauni schools', value: 'Arts & Sciences; Natural Sciences & Medicine; Business, Tech & Education; Law' },
      { label: 'English study tracks', value: 'English-taught Bachelor’s, Master’s, medical & international doctoral tracks' },
      { label: 'Admissions contact', value: 'International Students & Program Marketing Office + Georgian recognition' },
    ],
    sections: [
      {
        headingEn: 'Four interdisciplinary schools in Tbilisi established in 2006',
        bodyEn:
          'Established in 2006 in Tbilisi, Ilia State University (Iliauni) structures academic teaching and research across four schools: the School of Arts and Sciences, the School of Natural Sciences and Medicine, the School of Business, Technology and Education, and the School of Law.\n\nWhile Iliauni delivers degree programmes primarily in Georgian, it offers dedicated English-taught bachelor’s, master’s, medical, and international doctoral programmes.',
        sourceUrls: [
          'https://about.iliauni.edu.ge/en/history/',
          'https://iliauni.edu.ge/en/iliauni/AcademicDepartments',
          'https://iliauni.edu.ge/en/study',
        ],
      },
      {
        headingEn: 'International Students and Program Marketing Office vs national routing',
        bodyEn:
          'International applicants apply for Iliauni’s English-taught or Georgian-taught degrees through the International Students and Program Marketing Office and complete Georgia’s statutory education-recognition step, whereas domestic applicants enter through national testing and school-level graduate selection.',
        sourceUrls: [
          'https://iliauni.edu.ge/en/study',
          'https://international.iliauni.edu.ge/study-at-iliauni/',
        ],
      },
      {
        headingEn: 'Domestic Georgian admissions & postgraduate selection',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates in Georgia enter bachelor’s tracks via Georgia’s national admissions examinations and progress into master’s and doctoral study through Iliauni’s graduate selection rules.',
        sourceUrls: [
          'https://iliauni.edu.ge/en/study',
        ],
      },
      {
        headingEn: 'Prior-education recognition, medical licensing check & study visas',
        audience: 'international',
        bodyEn:
          'International candidates submit academic credentials and language documentation to Iliauni’s International Students Office to complete Georgian prior-education recognition prior to enrolment.\n\nApplicants considering Iliauni’s English medical curriculum should verify home-country medical council licensing requirements before enrolling. Tuition schedules and Georgian student immigration rules change regularly — verify current criteria on international.iliauni.edu.ge and official Georgian consular authorities before applying.',
        sourceUrls: [
          'https://international.iliauni.edu.ge/study-at-iliauni/',
          'https://mfa.gov.ge/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four schools operate at Ilia State University?',
        answerEn:
          'Ilia State University comprises the School of Arts and Sciences, School of Natural Sciences and Medicine, School of Business, Technology and Education, and School of Law.',
        sourceUrls: [
          'https://iliauni.edu.ge/en/iliauni/AcademicDepartments',
        ],
      },
      {
        questionEn: 'What English-taught degree levels are available at Iliauni?',
        answerEn:
          'Alongside its Georgian catalogue, Iliauni offers dedicated English-taught bachelor’s, master’s, medical, and international doctoral programmes.',
        sourceUrls: [
          'https://international.iliauni.edu.ge/study-at-iliauni/',
          'https://iliauni.edu.ge/en/study',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'ilia-state-university',
      'tbilisi-state-university',
      'georgian-technical-university',
      'batumi-shota-rustaveli-state-university',
    ],
    relatedGuideSlugs: [
      'mbbs-in-georgia-for-indian-students',
      'tbilisi-state-university-admission-guide',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'History (Founded 2006) — Ilia State University', url: 'https://about.iliauni.edu.ge/en/history/' },
      { label: 'Academic Schools & Departments — Ilia State University', url: 'https://iliauni.edu.ge/en/iliauni/AcademicDepartments' },
      { label: 'Study Programmes — Ilia State University', url: 'https://iliauni.edu.ge/en/study' },
      { label: 'Study at ILIAUNI — International Students Office', url: 'https://international.iliauni.edu.ge/study-at-iliauni/' },
      { label: 'Ministry of Foreign Affairs of Georgia — Consular & Visa Information', url: 'https://mfa.gov.ge/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Ilia State University admission guide',
      'Iliauni Tbilisi English MD Engineering Business',
      'study at Iliauni Georgia international students',
    ],
    tags: ['europe-admissions', 'more-european-study-countries', 'mbbs-and-medicine-in-europe'],
  },
  {
    slug: 'georgian-technical-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Georgian Technical University (GTU) Tbilisi Admission Guide',
    descriptionEn:
      'Step-by-step admissions guide to Georgian Technical University (GTU) in Tbilisi: 13 faculties across Construction, Energy, Mining, Informatics, Architecture & Design, and foreign enrolment.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Saburtalo campus', value: 'Public technical university in Tbilisi spanning 13 faculties' },
      { label: 'Core engineering units', value: 'Construction, Energy, Mining/Geology, Informatics, Transport/Mechanical, Architecture, Design' },
      { label: 'Teaching languages', value: 'Primarily Georgian + selected English & foreign-language STEM/design tracks' },
      { label: 'Enrolment routes', value: 'NAEC national exams (domestic) vs GTU foreign-student registration + NCEQE' },
    ],
    sections: [
      {
        headingEn: 'Thirteen engineering, architecture, informatics & agriscience faculties in Tbilisi',
        bodyEn:
          'Georgian Technical University (GTU) in Tbilisi spans 13 faculties and schools, including Construction, Energy, Mining and Geology, Chemical Technology and Metallurgy, Transportation and Mechanical Engineering, Architecture/Urban Planning/Design, Law and International Relations, Informatics and Control Systems, the International School of Design, and Agricultural Science and Biosystem Engineering.\n\nBachelor’s, master’s, and doctoral curricula at GTU are delivered primarily in Georgian alongside selected English- and foreign-language engineering, informatics, biomedical engineering, and design tracks.',
        sourceUrls: [
          'https://gtu.ge/en/GTU/Structure/faculties.php',
          'https://gtu.ge/en/apply/faq.php',
          'https://gtu.ge/en/apply/bachelor.php',
        ],
      },
      {
        headingEn: 'Bachelor’s, Master’s & PhD registration workflows at GTU',
        bodyEn:
          'Prospective students verify programme language and mathematical/technical prerequisites on GTU’s Admissions portal: domestic applicants enter through Georgia’s central exam cycle, while foreign citizens complete GTU’s online registration and ministerial credential-recognition procedure without sitting domestic Georgian exams.',
        sourceUrls: [
          'https://gtu.ge/en/apply/bachelor.php',
          'https://gtu.ge/en/apply/faq.php',
        ],
      },
      {
        headingEn: 'Georgian national exam placement & GTU Rector enrolment orders',
        audience: 'domestic',
        bodyEn:
          'Georgian school-leavers and graduates sit Unified National or Common Master’s exams and submit administrative registration documents within GTU’s autumn Rector enrolment dates.',
        sourceUrls: [
          'https://gtu.ge/en/apply/bachelor.php',
        ],
      },
      {
        headingEn: 'Foreign-student registration, NCEQE recognition & Georgian study visas',
        audience: 'international',
        bodyEn:
          'International applicants lodge translated diplomas/transcripts via GTU’s foreign-student registration portal, complete any programme language interview, obtain NCEQE educational recognition, and enrol upon issuance of the Georgian Ministry of Education order.\n\nConfirm current GTU foreign-language programme availability, annual fees, and Georgian D3 immigration / residence-permit rules directly on gtu.ge and Georgia’s consular portals before applying — policies change regularly.',
        sourceUrls: [
          'https://gtu.ge/en/apply/bachelor.php',
          'https://gtu.ge/en/apply/faq.php',
          'https://mfa.gov.ge/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are all Georgian Technical University programmes taught in English?',
        answerEn:
          'No. GTU teaches most undergraduate, master’s, and doctoral programmes in Georgian while offering selected accredited engineering, design, and informatics programmes in English and other foreign languages.',
        sourceUrls: [
          'https://gtu.ge/en/apply/bachelor.php',
          'https://gtu.ge/en/apply/faq.php',
        ],
      },
      {
        questionEn: 'How many faculties operate at Georgian Technical University?',
        answerEn:
          'GTU’s academic structure spans 13 faculties and schools covering civil construction, power, mining, chemical technology, mechanical/transport, informatics, architecture, design, agrisciences, and law/social fields.',
        sourceUrls: [
          'https://gtu.ge/en/GTU/Structure/faculties.php',
          'https://gtu.ge/en/apply/faq.php',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'georgian-technical-university',
      'tbilisi-state-university',
      'ilia-state-university',
      'technical-university-of-sofia',
    ],
    relatedGuideSlugs: [
      'engineering-courses-in-europe-for-international-students',
      'tbilisi-state-university-admission-guide',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'Faculties Structure — Georgian Technical University', url: 'https://gtu.ge/en/GTU/Structure/faculties.php' },
      { label: 'Admissions FAQ (13 Faculties) — Georgian Technical University', url: 'https://gtu.ge/en/apply/faq.php' },
      { label: 'Bachelor’s Programme Admissions — Georgian Technical University', url: 'https://gtu.ge/en/apply/bachelor.php' },
      { label: 'Ministry of Foreign Affairs of Georgia — Consular & Visa Information', url: 'https://mfa.gov.ge/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Georgian Technical University admission guide',
      'GTU Tbilisi engineering faculties international',
      'apply GTU Georgia bachelor master',
    ],
    tags: ['europe-admissions', 'studying-engineering-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'wageningen-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Wageningen University & Research (WUR) Admission Guide',
    descriptionEn:
      'Applying to Wageningen University & Research (WUR) in the Netherlands: five life-science, food, plant, animal & environmental groups, VWO equivalence, Studielink, Pre-Master’s, and IND permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Gelderland life-science campus', value: 'Public Dutch research university (WO) in Wageningen' },
      { label: 'Five Science Groups', value: 'Agrotechnology & Food, Animal, Environmental, Plant, and Social Sciences' },
      { label: 'Enrolment system', value: 'Studielink national registration + WUR OSIRIS / admissions upload' },
      { label: 'Language model', value: 'English-taught & Dutch-taught BScs + English-taught 2-year MScs & PhD' },
    ],
    sections: [
      {
        headingEn: 'Five life, food, agricultural & environmental Science Groups in Wageningen',
        bodyEn:
          'Wageningen University & Research (WUR) combines a public Dutch research university with applied research institutes around healthy food and the living environment, structured into five Science Groups: Agrotechnology and Food Sciences, Animal Sciences, Environmental Sciences, Plant Sciences, and Social Sciences.\n\nUndergraduate three-year BSc programmes run in Dutch and English (including English BScs in Food Technology, Environmental Sciences, Animal Sciences, Data Science for Global Challenges, Tourism, and Marine Sciences), while WUR’s two-year MSc programmes and PhD projects are taught in English.',
        sourceUrls: [
          'https://www.wur.nl/en/about-wur/organisation-profile',
          'https://www.wur.nl/en/education/bachelor/application-admission-bachelors',
          'https://www.wur.nl/en/education/master/application-admission-masters',
        ],
      },
      {
        headingEn: 'Studielink registration, subject prerequisites & Pre-Master’s bridging',
        bodyEn:
          'All BSc and MSc applicants initiate enrolment in Studielink and then upload academic transcripts, mathematics/chemistry/biology/physics subject proofs, and GPA/course descriptions in WUR’s application portal; candidates with minor subject gaps on MSc entry may be offered a tailored Pre-Master’s bridging programme where eligible.',
        sourceUrls: [
          'https://www.wur.nl/en/education/bachelor/application-admission-bachelors',
          'https://www.wur.nl/en/education/master/application-admission-masters',
          'https://www.studielink.nl/',
        ],
      },
      {
        headingEn: 'Dutch VWO / HBO-propedeuse & EU/EEA statutory tuition routes',
        audience: 'domestic',
        bodyEn:
          'Holders of a Dutch VWO diploma (with the required Nature & Technology or Nature & Health subject cluster) or qualifying HBO propaedeutic certificate plus subject exams register via Studielink (observing 15 January for any Numerus Fixus BSc and 1 May for regular Dutch/EU BScs) and qualify for statutory Dutch tuition and DUO finance.',
        sourceUrls: [
          'https://www.wur.nl/en/education/bachelor/application-admission-bachelors',
          'https://www.studielink.nl/',
        ],
      },
      {
        headingEn: 'Non-EU deadlines, VWO/WO equivalence, English proof & IND sponsorship',
        audience: 'international',
        bodyEn:
          'International non-EU/EEA applicants apply earlier in spring so WUR can assess VWO secondary equivalence (for BSc) or research-oriented bachelor’s GPA and methodology credits (for MSc), verify English proficiency, and sponsor Dutch MVV/VVR immigration through the IND.\n\nConfirm WUR’s annual non-EU institutional tuition rates, Africa/excellence scholarship deadlines, and IND living-cost proof thresholds before applying; dates and immigration figures change each academic year — verify on wur.nl and studielink.nl.',
        sourceUrls: [
          'https://www.wur.nl/en/education/bachelor/application-admission-bachelors',
          'https://www.wur.nl/en/education/master/application-admission-masters',
          'https://www.studielink.nl/',
          'https://ind.nl/en/residence-permits/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is Wageningen University & Research organised instead of traditional faculties?',
        answerEn:
          'WUR groups university chair groups and research institutes into five Science Groups: Agrotechnology and Food Sciences, Animal Sciences, Environmental Sciences, Plant Sciences, and Social Sciences.',
        sourceUrls: [
          'https://www.wur.nl/en/about-wur/organisation-profile',
        ],
      },
      {
        questionEn: 'Are Master’s degrees at Wageningen University taught in English?',
        answerEn:
          'Yes. Wageningen’s two-year on-campus MSc programmes are taught in English, alongside several English-taught and Dutch-taught three-year BSc tracks.',
        sourceUrls: [
          'https://www.wur.nl/en/education/bachelor/application-admission-bachelors',
          'https://www.wur.nl/en/education/master/application-admission-masters',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'wageningen-university',
      'utrecht-university',
      'university-of-groningen',
      'leiden-university',
    ],
    relatedGuideSlugs: [
      'studielink-application-process-netherlands-explained',
      'studying-chemistry-and-biology-in-the-netherlands',
      'netherlands-student-visa-and-residence-permit',
    ],
    sources: [
      { label: 'Organisation Profile (Five Science Groups) — Wageningen University & Research', url: 'https://www.wur.nl/en/about-wur/organisation-profile' },
      { label: 'Application & Admission Bachelor’s — Wageningen University & Research', url: 'https://www.wur.nl/en/education/bachelor/application-admission-bachelors' },
      { label: 'Application & Admission Master’s — Wageningen University & Research', url: 'https://www.wur.nl/en/education/master/application-admission-masters' },
      { label: 'Studielink — Official Dutch Higher Education Enrolment Portal', url: 'https://www.studielink.nl/' },
      { label: 'Residence Permit for Study — Dutch Immigration and Naturalisation Service (IND)', url: 'https://ind.nl/en/residence-permits/study' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Wageningen University admission guide',
      'WUR Netherlands Studielink food environmental sciences',
      'apply Wageningen Masters Bachelors',
    ],
    tags: ['europe-admissions', 'netherlands-admissions-in-depth', 'studying-natural-sciences-and-maths-in-europe'],
  },
  {
    slug: 'maastricht-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Maastricht University (UM) Admission Guide: Studielink & MyUM',
    descriptionEn:
      'Step-by-step admissions guide to Maastricht University (UM) in Limburg: Problem-Based Learning across six faculties, Studielink + MyUM portal, Numerus Fixus selection, and Dutch visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Limburg border city', value: 'Public international research university (WO) in Maastricht' },
      { label: 'Six UM faculties', value: 'Arts & Social Sciences, Business & Economics, Health/Medicine/Life, Law, Psychology, STEM' },
      { label: 'Two-step portal flow', value: 'Studielink registration followed by document upload in MyUM Portal' },
      { label: 'Selection & Fixus', value: '15 Jan Numerus Fixus tracks + Matching / Foundation Programme options' },
    ],
    sections: [
      {
        headingEn: 'Six faculties in Maastricht & international English-taught degree scope',
        bodyEn:
          'Located in the southernmost Dutch province of Limburg beside Belgium and Germany, Maastricht University (UM) spans six faculties: Arts and Social Sciences, the School of Business and Economics (SBE), Health, Medicine and Life Sciences (FHML), Law, Psychology and Neuroscience (FPN), and Science and Engineering (FSE, including University College Maastricht and University College Venlo).\n\nUM delivers a large share of its three-year Bachelor’s and one- or two-year Master’s catalogue — as well as PhD/doctoral research — in English using small-group Problem-Based Learning (PBL), alongside Dutch-language tracks in Dutch Law and clinical Medicine.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/about-um/faculties',
          'https://www.maastrichtuniversity.nl/study/admission-enrolment/applying-maastricht-university',
        ],
      },
      {
        headingEn: 'Registering via Studielink & uploading files in the MyUM Portal',
        bodyEn:
          'Every Maastricht applicant registers their programme in Studielink first and receives credentials for the MyUM Portal within 24–48 hours to upload diplomas, grade lists, curriculum vitae, and selection essays. Capacity-capped Numerus Fixus tracks (such as International Business, Psychology, Computer Science, European Public Health, or Medicine) enforce a strict 15 January Studielink deadline.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/study/admission-enrolment/applying-maastricht-university',
          'https://www.maastrichtuniversity.nl/support/your-studies-begin/admission-registration',
          'https://www.studielink.nl/',
        ],
      },
      {
        headingEn: 'Dutch VWO, DigiD Studielink login & statutory EEA tuition',
        audience: 'domestic',
        bodyEn:
          'Residents with a Dutch municipal registration log into Studielink via DigiD; holders of a Dutch VWO diploma or EEA equivalent pay Dutch statutory tuition rates (or Surinamese/Swiss equivalents) and coordinate DUO student finance.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/study/admission-enrolment/applying-maastricht-university',
          'https://www.maastrichtuniversity.nl/support/your-studies-begin/admission-registration',
          'https://www.studielink.nl/',
        ],
      },
      {
        headingEn: 'Non-EU credential handling fee, UM Visa Office & IND residence permits',
        audience: 'international',
        bodyEn:
          'Applicants holding non-Dutch diplomas undergo UM credential evaluation in MyUM (paying UM’s diploma-assessment handling fee where applicable) and submit English proficiency proof unless exempted by secondary schooling.\n\nNon-EU/EEA admittees observe earlier spring non-Fixus deadlines so the UM Visa Office can lodge MVV entry-visa and VVR residence-permit files with the Dutch IND after institutional tuition and living-cost proof are received. Deadlines, handling fees, and IND financial norms change annually — verify on maastrichtuniversity.nl and studielink.nl before applying.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/support/your-studies-begin/admission-registration',
          'https://www.maastrichtuniversity.nl/study/admission-enrolment/applying-maastricht-university',
          'https://www.studielink.nl/',
          'https://ind.nl/en/residence-permits/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the two portals used to apply to Maastricht University?',
        answerEn:
          'Applicants register their chosen degree in Studielink and then upload all transcripts, passport copies, and selection tasks inside Maastricht University’s MyUM Portal.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/study/admission-enrolment/applying-maastricht-university',
        ],
      },
      {
        questionEn: 'Which faculties operate at Maastricht University?',
        answerEn:
          'Maastricht University comprises Arts and Social Sciences, School of Business and Economics, Health/Medicine/Life Sciences, Law, Psychology and Neuroscience, and Science and Engineering.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/about-um/faculties',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'maastricht-university',
      'erasmus-university-rotterdam',
      'utrecht-university',
      'university-of-groningen',
    ],
    relatedGuideSlugs: [
      'studielink-application-process-netherlands-explained',
      'numerus-fixus-selection-procedure-netherlands',
      'university-colleges-liberal-arts-netherlands-guide',
    ],
    sources: [
      { label: 'Six Faculties — Maastricht University', url: 'https://www.maastrichtuniversity.nl/about-um/faculties' },
      { label: 'Applying to Maastricht University (Studielink & MyUM)', url: 'https://www.maastrichtuniversity.nl/study/admission-enrolment/applying-maastricht-university' },
      { label: 'Admission, Enrolment & Tuition Fees — Maastricht University', url: 'https://www.maastrichtuniversity.nl/support/your-studies-begin/admission-registration' },
      { label: 'Studielink — Official Dutch Higher Education Enrolment Portal', url: 'https://www.studielink.nl/' },
      { label: 'Residence Permit for Study — Dutch Immigration and Naturalisation Service (IND)', url: 'https://ind.nl/en/residence-permits/study' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Maastricht University admission guide',
      'UM MyUM Studielink Numerus Fixus',
      'study PBL Maastricht Netherlands',
    ],
    tags: ['europe-admissions', 'netherlands-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'chalmers-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Chalmers University of Technology Admission Guide: Gothenburg',
    descriptionEn:
      'Applying to Chalmers University of Technology in Gothenburg, Sweden: Swedish-only Bachelor’s vs English two-year Master’s across engineering, CS, architecture & maritime, and scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Gothenburg STEM university', value: 'Foundation-owned technical university at Johanneberg & Lindholmen' },
      { label: 'Nine+ departments', value: 'CS, Electrical, Mechanical, Architecture/Civil, Chemical, Life, Math, Tech Management' },
      { label: 'Strict language rule', value: 'All Bachelor’s & foundation tracks in Swedish; two-year Master’s in English' },
      { label: 'National portal', value: 'Universityadmissions.se (international MSc round + Chalmers scholarships)' },
    ],
    sections: [
      {
        headingEn: 'Gothenburg engineering departments & Swedish BSc vs English MSc boundary',
        bodyEn:
          'Based in Gothenburg across Johanneberg and Lindholmen, Chalmers University of Technology conducts research and education through departments spanning Architecture and Civil Engineering, Chemistry and Chemical Engineering, Communication and Learning in Science, Computer Science and Engineering, Electrical Engineering, Life Sciences, Mathematical Sciences, Mechanical Engineering, and Technology Management and Economics.\n\nChalmers draws a clear language boundary by cycle: all Bachelor’s programmes, technical foundation years, and merchant-marine undergraduate tracks are taught in Swedish (requiring documented Swedish proficiency), whereas Chalmers’s two-year Master’s programmes and doctoral positions are delivered in English.',
        sourceUrls: [
          'https://www.chalmers.se/en/departments/',
          'https://www.chalmers.se/en/education/application-and-admission/',
        ],
      },
      {
        headingEn: 'Applying to Chalmers Master’s on Universityadmissions.se & PhD posts',
        bodyEn:
          'International and domestic candidates for Chalmers’s two-year English-taught MSc tracks rank up to four Swedish choices on Universityadmissions.se during the First Admission Round (mid-October to mid-January for autumn intake) and upload required summary sheets/portfolios; PhD positions at Chalmers are advertised year-round as salaried research employment.',
        sourceUrls: [
          'https://www.chalmers.se/en/education/application-and-admission/',
          'https://www.universityadmissions.se/intl/start',
        ],
      },
      {
        headingEn: 'Swedish-taught civilingenjör / högskoleingenjör & EU/EEA fee waiver',
        audience: 'domestic',
        bodyEn:
          'Applicants with documented Swedish 3 / Tisus fluency apply via Antagning.se to Chalmers’s three-year engineering, architecture, and five-year civilingenjör tracks; Swedish, Nordic, EU/EEA, and Swiss citizens pay neither application nor tuition fees and access CSN student aid where eligible.',
        sourceUrls: [
          'https://www.chalmers.se/en/education/application-and-admission/',
        ],
      },
      {
        headingEn: 'Fee-paying MSc scholarships, English 6 equivalence & Swedish permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA Master’s candidates apply in the January First Admission Round on Universityadmissions.se, submitting a recognised STEM/architecture bachelor’s transcript, mathematics credit proofs, and English 6 equivalence.\n\nChalmers administers merit-based tuition scholarships (such as Avancez, IPOET, and Volvo/partner awards) for fee-paying non-EU/EEA applicants alongside Swedish Institute scholarships. Admitted students apply to Migrationsverket for a Swedish study residence permit; tuition, scholarship dates, and financial-support rules change annually — verify on chalmers.se and universityadmissions.se before applying.',
        sourceUrls: [
          'https://www.chalmers.se/en/education/application-and-admission/',
          'https://www.universityadmissions.se/intl/start',
          'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Chalmers University of Technology offer English-taught Bachelor’s degrees?',
        answerEn:
          'No. Chalmers states that all of its Bachelor’s programmes, foundation years, and preparatory courses are taught in Swedish and require documented Swedish-language proficiency; English-taught study starts at Master’s level.',
        sourceUrls: [
          'https://www.chalmers.se/en/education/application-and-admission/',
        ],
      },
      {
        questionEn: 'Can non-EU/EEA Master’s applicants apply for Chalmers tuition scholarships?',
        answerEn:
          'Yes. Fee-paying non-EU/EEA applicants who rank a Chalmers Master’s programme on Universityadmissions.se in the First Admission Round can submit Chalmers’s separate scholarship portal form.',
        sourceUrls: [
          'https://www.chalmers.se/en/education/application-and-admission/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'chalmers-university-of-technology',
      'kth-royal-institute',
      'university-of-gothenburg',
      'lund-university',
    ],
    relatedGuideSlugs: [
      'universityadmissions-se-sweden-application-portal-explained',
      'swedish-institute-and-nordic-scholarships-guide',
      'how-to-get-admission-in-kth-royal-institute',
    ],
    sources: [
      { label: 'Departments at Chalmers University of Technology', url: 'https://www.chalmers.se/en/departments/' },
      { label: 'Application and Admission — Chalmers University of Technology', url: 'https://www.chalmers.se/en/education/application-and-admission/' },
      { label: 'Universityadmissions.se — Official Swedish Admissions Portal', url: 'https://www.universityadmissions.se/intl/start' },
      { label: 'Residence Permit for Higher Education — Swedish Migration Agency (Migrationsverket)', url: 'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Chalmers University of Technology admission guide',
      'Chalmers Gothenburg Masters English scholarships',
      'apply Chalmers Universityadmissions.se',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'studying-engineering-in-europe-in-depth'],
  },
  {
    slug: 'university-of-gothenburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Gothenburg (GU) Admission Guide: Axel Adler',
    descriptionEn:
      'Step-by-step guide to the University of Gothenburg (GU) in western Sweden: 38 departments across Business/Economics/Law, Humanities, Social Sciences & Health, Universityadmissions.se, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Western Sweden city university', value: 'Public research university in Gothenburg (1891 origins; 1954 charter)' },
      { label: 'Organisational scale', value: 'Seven+ faculties & 38 departments incl. School of Business, Economics and Law' },
      { label: 'English degree scope', value: 'Extensive English Master’s portfolio + selected English Bachelor’s tracks' },
      { label: 'Autumn merit award', value: 'Axel Adler Scholarship for autumn-intake tuition-paying admittees' },
    ],
    sections: [
      {
        headingEn: 'Urban Gothenburg faculties including Business, Economics and Law',
        bodyEn:
          'Founded as Gothenburg University College in 1891 and formalised in 1954, the University of Gothenburg (GU) integrates 38 departments across seven faculties, including the Faculty of Humanities, Faculty of Social Sciences, and the School of Business, Economics and Law.\n\nWhile most bachelor’s programmes are taught in Swedish, GU delivers selected English-taught bachelor’s degrees alongside an extensive portfolio of international English-taught master’s programmes and doctoral training.',
        sourceUrls: [
          'https://www.gu.se/en/about-the-university-of-gothenburg/history-of-the-university-of-gothenburg',
          'https://www.gu.se/en/about-the-university-of-gothenburg/organisation',
          'https://www.gu.se/en/study-in-gothenburg/apply',
        ],
      },
      {
        headingEn: 'First Admission Round on Universityadmissions.se & priority ranking',
        bodyEn:
          'Candidates for GU’s international English-taught Bachelor’s and Master’s programmes apply through Universityadmissions.se in Sweden’s autumn-intake First Admission Round (mid-October to mid-January), checking programme-specific statements of purpose, portfolios, or GMAT/ECTS rules.',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply',
          'https://www.universityadmissions.se/intl/start',
        ],
      },
      {
        headingEn: 'Swedish, Nordic & EU/EEA Antagning.se entry and CSN finance',
        audience: 'domestic',
        bodyEn:
          'Swedish, Nordic, EU/EEA, and Swiss citizens apply via Antagning.se or Universityadmissions.se without Swedish application or tuition fees, and eligible domestic learners coordinate CSN study grants and loans.',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply',
          'https://www.universityadmissions.se/intl/start',
        ],
      },
      {
        headingEn: 'Axel Adler Scholarship, non-EU tuition & Migrationsverket permits',
        audience: 'international',
        bodyEn:
          'Fee-paying non-EU/EEA applicants who rank a University of Gothenburg programme as their first priority in the First Admission Round on Universityadmissions.se can apply for the Axel Adler tuition-waiver scholarship.\n\nAfter admission and first-instalment payment (or scholarship confirmation), non-EU/EEA students apply to the Swedish Migration Agency (Migrationsverket) for a residence permit for higher education. Deadlines, GMAT/English rules, and subsistence-fund figures change annually — verify on gu.se and universityadmissions.se before applying.',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply',
          'https://www.universityadmissions.se/intl/start',
          'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Axel Adler Scholarship at the University of Gothenburg?',
        answerEn:
          'The Axel Adler Scholarship is GU’s main tuition-fee waiver programme for fee-paying international applicants who apply in the First Admission Round on Universityadmissions.se for campus-based autumn programmes.',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply',
        ],
      },
      {
        questionEn: 'Does the University of Gothenburg offer any English-taught Bachelor’s degrees?',
        answerEn:
          'Yes. Unlike Chalmers next door, the University of Gothenburg offers selected English-taught Bachelor’s degrees alongside its wide English Master’s catalogue and Swedish-medium degrees.',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-gothenburg',
      'chalmers-university-of-technology',
      'lund-university',
      'stockholm-university',
    ],
    relatedGuideSlugs: [
      'universityadmissions-se-sweden-application-portal-explained',
      'sweden-student-residence-permit-guide',
      'how-to-get-admission-in-lund-university',
    ],
    sources: [
      { label: 'History of the University of Gothenburg (1891 / 1954)', url: 'https://www.gu.se/en/about-the-university-of-gothenburg/history-of-the-university-of-gothenburg' },
      { label: 'Organisation (Faculties & 38 Departments) — University of Gothenburg', url: 'https://www.gu.se/en/about-the-university-of-gothenburg/organisation' },
      { label: 'Apply & Axel Adler Scholarships — University of Gothenburg', url: 'https://www.gu.se/en/study-in-gothenburg/apply' },
      { label: 'Universityadmissions.se — Official Swedish Admissions Portal', url: 'https://www.universityadmissions.se/intl/start' },
      { label: 'Residence Permit for Higher Education — Swedish Migration Agency (Migrationsverket)', url: 'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Gothenburg admission guide',
      'GU Gothenburg Axel Adler Scholarship',
      'School of Business Economics and Law Gothenburg admission',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-scholarships-in-depth'],
  },
  {
    slug: 'bi-norwegian-business-school-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'BI Norwegian Business School Oslo Admission Guide',
    descriptionEn:
      'Enrolling at BI Norwegian Business School in Oslo: nine management, marketing, governance & analytics departments, BBA / Data Science / Digital Business degrees, MSc, Executive MBA, and BI Portal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Oslo business campus', value: 'Specialist Norwegian management school centred in Oslo' },
      { label: 'Nine BI departments', value: 'Operations, Culture, Leadership, Governance, Marketing, Entrepreneurship, Analytics, Finance, Economics' },
      { label: 'Oslo English BSc lineup', value: 'BBA, Data Science for Business & Digital Business' },
      { label: 'Self-hosted intake', value: 'Direct submission via the online BI Application Portal' },
    ],
    sections: [
      {
        headingEn: 'Leadership, marketing, entrepreneurship, governance & analytics in Oslo',
        bodyEn:
          'Centered in Oslo, BI Norwegian Business School structures research and instruction across nine departments: Accounting and Operations Management; Communication and Culture; Economics; Finance; Leadership and Organizational Behaviour; Law and Governance; Marketing; Strategy and Entrepreneurship; and Data Science and Analytics.\n\nOn BI’s Oslo campus, English-taught offerings span Bachelor’s degrees in Business Administration (BBA), Data Science for Business, and Digital Business alongside Master of Science tracks, an Executive MBA, and doctoral research.',
        sourceUrls: [
          'https://www.bi.no/en/research/find-department/',
          'https://www.bi.no/en/programmes-and-individual-courses/bachelor-programmes/',
          'https://www.bi.no/en/programmes-and-individual-courses/master-programmes/',
        ],
      },
      {
        headingEn: 'Submitting Bachelor, MSc, Executive MBA & PhD files on BI’s portal',
        bodyEn:
          'Rather than routing choices through state admission clearinghouses, BI processes domestic, Nordic, and overseas dossiers directly inside its own online BI Application Portal across undergraduate, MSc, executive, and doctoral levels.',
        sourceUrls: [
          'https://www.bi.no/en/programmes-and-individual-courses/admissions/',
        ],
      },
      {
        headingEn: 'Norwegian & Nordic enrolment on BI’s online portal',
        audience: 'domestic',
        bodyEn:
          'Norwegian and Nordic candidates lodge applications directly through BI’s online portal for Norwegian- or English-taught Bachelor, Master of Science, Executive MBA, and PhD tracks, reviewing BI fee schedules and domestic Lånekassen loan/grant options.',
        sourceUrls: [
          'https://www.bi.no/en/programmes-and-individual-courses/admissions/',
        ],
      },
      {
        headingEn: 'Overseas credential screening, BI fee schedules & UDI permits',
        audience: 'international',
        bodyEn:
          'Overseas candidates upload secondary diplomas or undergraduate transcripts and English credentials inside the BI Application Portal for Oslo’s BBA, Data Science for Business, Digital Business, MSc, Executive MBA, or PhD intakes.\n\nConfirm current BI tuition schedules, merit awards, and Norwegian immigration (UDI) study-permit subsistence rules ahead of enrolment; requirements shift each cycle — check bi.no and official Norwegian immigration authorities before acting.',
        sourceUrls: [
          'https://www.bi.no/en/programmes-and-individual-courses/admissions/',
          'https://www.bi.no/en/programmes-and-individual-courses/bachelor-programmes/',
          'https://www.bi.no/en/programmes-and-individual-courses/master-programmes/',
          'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English-taught undergraduate degrees run on BI’s Oslo campus?',
        answerEn:
          'BI delivers English-taught Bachelor’s programmes in Business Administration (BBA), Data Science for Business, and Digital Business on its Oslo campus.',
        sourceUrls: [
          'https://www.bi.no/en/programmes-and-individual-courses/bachelor-programmes/',
        ],
      },
      {
        questionEn: 'Which portal handles applications to BI Norwegian Business School?',
        answerEn:
          'All domestic, Nordic, and international applicants submit Bachelor, Master of Science, Executive MBA, and PhD applications directly through the online BI Application Portal.',
        sourceUrls: [
          'https://www.bi.no/en/programmes-and-individual-courses/admissions/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'bi-norwegian-business-school',
      'norwegian-school-of-economics',
      'university-of-oslo',
      'copenhagen-business-school',
    ],
    relatedGuideSlugs: [
      'norwegian-school-of-economics-admission-guide',
      'business-and-mba-courses-in-europe',
      'norway-university-admission-and-application-portal-explained',
    ],
    sources: [
      { label: 'Nine Academic Departments — BI Norwegian Business School', url: 'https://www.bi.no/en/research/find-department/' },
      { label: 'English-Taught Bachelor Programmes — BI Norwegian Business School', url: 'https://www.bi.no/en/programmes-and-individual-courses/bachelor-programmes/' },
      { label: 'Master of Science Programmes — BI Norwegian Business School', url: 'https://www.bi.no/en/programmes-and-individual-courses/master-programmes/' },
      { label: 'Admissions & How to Apply — BI Norwegian Business School', url: 'https://www.bi.no/en/programmes-and-individual-courses/admissions/' },
      { label: 'Want to Apply: Study Permit — Norwegian Directorate of Immigration (UDI)', url: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'BI Norwegian Business School admission guide',
      'BI Oslo BBA Data Science MSc application',
      'study business in Oslo BI scholarships',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-courses-careers'],
  },
  {
    slug: 'oslo-metropolitan-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'OsloMet (Oslo Metropolitan University) Admission Guide',
    descriptionEn:
      'How to apply to Oslo Metropolitan University (OsloMet) in Oslo: teacher education, health & social care, design & technology degrees, Samordna opptak vs English Master’s, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Oslo public university', value: 'Urban public university in Norway’s capital (OsloMet)' },
      { label: 'Applied focus areas', value: 'Teacher education, health & social care, social sciences, design & technology' },
      { label: 'First-cycle instruction', value: 'Norwegian-taught bachelor’s degrees routed through Samordna opptak' },
      { label: 'Postgraduate offer', value: 'Selected Master’s programmes in English + doctoral training' },
    ],
    sections: [
      {
        headingEn: 'Teacher education, health, social care, design & technology in Oslo',
        bodyEn:
          'Oslo Metropolitan University (OsloMet) is a public university in Oslo delivering bachelor’s, master’s, and doctoral programmes oriented around teacher education, health and social care, social sciences, design, and technology.\n\nUndergraduate instruction runs predominantly in Norwegian, supplemented by selected English-taught Master’s degrees and exchange modules.',
        sourceUrls: [
          'https://www.oslomet.no/en/about/',
          'https://www.oslomet.no/en/study/',
          'https://www.oslomet.no/en/study/master/',
        ],
      },
      {
        headingEn: 'Samordna opptak undergraduate routing vs OsloMet Master’s procedures',
        bodyEn:
          'Candidates applying to OsloMet’s Norwegian-taught bachelor’s programmes use Norway’s national Samordna opptak service, whereas applicants targeting OsloMet’s Master’s tracks follow the dedicated application instructions published under Study at OsloMet.',
        sourceUrls: [
          'https://www.oslomet.no/en/study/',
          'https://www.oslomet.no/en/study/master/',
          'https://www.samordnaopptak.no/info/english/',
        ],
      },
      {
        headingEn: 'Domestic, Nordic & EU/EEA applicants in Oslo',
        audience: 'domestic',
        bodyEn:
          'Norwegian and Nordic applicants apply through Samordna opptak for Norwegian-medium bachelor’s study and follow OsloMet’s domestic/EEA Master’s deadlines, while eligible domestic learners coordinate financial support with Lånekassen.',
        sourceUrls: [
          'https://www.oslomet.no/en/study/',
          'https://www.samordnaopptak.no/info/english/',
        ],
      },
      {
        headingEn: 'International Master’s requirements, tuition rules & Norwegian visas',
        audience: 'international',
        bodyEn:
          'International degree candidates review OsloMet’s English-taught Master’s list (or Norwegian-language entrance prerequisites for undergraduate tracks) and submit academic transcripts and language certificates within published international deadlines.\n\nCheck current Norwegian non-EU/EEA tuition regulations, exemption criteria, and UDI study residence-permit financial rules; schedules and immigration requirements change regularly — verify on oslomet.no and official Norwegian authorities before applying.',
        sourceUrls: [
          'https://www.oslomet.no/en/study/',
          'https://www.oslomet.no/en/study/master/',
          'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'In which language are bachelor’s degrees taught at OsloMet?',
        answerEn:
          'OsloMet delivers its undergraduate bachelor’s programmes predominantly in Norwegian via Samordna opptak, while offering selected Master’s programmes taught in English.',
        sourceUrls: [
          'https://www.oslomet.no/en/study/',
          'https://www.oslomet.no/en/study/master/',
        ],
      },
      {
        questionEn: 'Which professional disciplines anchor Oslo Metropolitan University?',
        answerEn:
          'OsloMet concentrates on teacher education, health and social care, social sciences, design, and technology.',
        sourceUrls: [
          'https://www.oslomet.no/en/about/',
          'https://www.oslomet.no/en/study/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'oslo-metropolitan-university',
      'university-of-oslo',
      'western-norway-university-of-applied-sciences',
      'norwegian-university-of-science-and-technology',
    ],
    relatedGuideSlugs: [
      'norway-university-admission-and-application-portal-explained',
      'how-to-get-admission-in-university-of-oslo',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
    ],
    sources: [
      { label: 'About OsloMet — Oslo Metropolitan University', url: 'https://www.oslomet.no/en/about/' },
      { label: 'Study at OsloMet — Admissions & Courses', url: 'https://www.oslomet.no/en/study/' },
      { label: 'English-Taught Master’s Programmes — OsloMet', url: 'https://www.oslomet.no/en/study/master/' },
      { label: 'Samordna opptak — Norwegian Universities and Colleges Admission Service', url: 'https://www.samordnaopptak.no/info/english/' },
      { label: 'Want to Apply: Study Permit — Norwegian Directorate of Immigration (UDI)', url: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Oslo Metropolitan University admission guide',
      'OsloMet English Masters application',
      'study at OsloMet Norway Pilestredet',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'western-norway-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Western Norway UAS (HVL) Bergen Admission Guide: Søknadsweb',
    descriptionEn:
      'Step-by-step guide to Western Norway University of Applied Sciences (HVL) across five campuses led by Bergen: Norwegian UG rules, Søknadsweb MSc dates, and UDI permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Five coastal campuses', value: 'Public Norwegian university across five campuses led from Bergen' },
      { label: 'Undergraduate language', value: 'Exclusively in Norwegian (NUCAS Norwegian proficiency mandatory)' },
      { label: 'Søknadsweb non-EU dates', value: 'Oct 1 – Dec 1 window for autumn English-taught Master’s entry' },
      { label: 'Søknadsweb EU/EEA dates', value: 'Feb 1 – Mar 1 (Apr 15 for Maritime Operations MSc)' },
    ],
    sections: [
      {
        headingEn: 'Five campuses led from Bergen & Norwegian-only undergraduate rule',
        bodyEn:
          'Western Norway University of Applied Sciences (HVL) is a multi-campus public Norwegian university operating across five western campuses led from Bergen.\n\nHVL delivers its undergraduate programmes exclusively in Norwegian (requiring documented Norwegian proficiency under NUCAS rules), while offering selected international Master’s programmes — including Maritime Operations — and doctoral training in English.',
        sourceUrls: [
          'https://www.hvl.no/en/about/',
          'https://www.hvl.no/en/studies-at-hvl/admission/',
        ],
      },
      {
        headingEn: 'Søknadsweb Master’s calendar split between EU/EEA & non-EU rounds',
        bodyEn:
          'Graduate candidates apply directly inside HVL’s Søknadsweb portal according to citizenship: non-EU/EEA applicants apply between 1 October and 1 December for the following August intake, whereas EU/EEA and Swiss candidates apply between 1 February and 1 March (with a 15 April deadline noted for the joint Master’s in Maritime Operations).',
        sourceUrls: [
          'https://www.hvl.no/en/studies-at-hvl/admission/',
        ],
      },
      {
        headingEn: 'Norwegian & EU/EEA applications via Samordna opptak and Søknadsweb',
        audience: 'domestic',
        bodyEn:
          'Norwegian-speaking undergraduates apply via Samordna opptak, while EU/EEA and Swiss bachelor’s-degree holders apply in HVL’s February–March Søknadsweb window without paying Norwegian non-EU/EEA tuition fees; eligible residents coordinate Lånekassen aid.',
        sourceUrls: [
          'https://www.hvl.no/en/studies-at-hvl/admission/',
          'https://www.samordnaopptak.no/info/english/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA October–December round, statutory tuition & UDI visas',
        audience: 'international',
        bodyEn:
          'Citizens from outside the EU/EEA and Switzerland submit recognised bachelor’s transcripts, course syllabi, English proficiency documentation, and financial declarations in Søknadsweb between 1 October and 1 December.\n\nNon-EU/EEA degree students at HVL are subject to Norwegian statutory tuition fees unless covered by an official exemption, and admitted candidates apply to UDI for a Norwegian student residence permit. Application dates, tuition rates, and UDI subsistence thresholds can change — verify current rules on hvl.no and udi.no before applying.',
        sourceUrls: [
          'https://www.hvl.no/en/studies-at-hvl/admission/',
          'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Western Norway University of Applied Sciences (HVL) offer English Bachelor’s degrees?',
        answerEn:
          'No. HVL states that all undergraduate degree programmes are taught exclusively in Norwegian and require documented Norwegian fluency; international English-medium degree admission begins at Master’s level.',
        sourceUrls: [
          'https://www.hvl.no/en/studies-at-hvl/admission/',
        ],
      },
      {
        questionEn: 'When do non-EU/EEA vs EU/EEA Master’s applications open in HVL’s Søknadsweb?',
        answerEn:
          'Non-EU/EEA candidates apply between 1 October and 1 December, whereas EU/EEA and Swiss candidates apply between 1 February and 1 March (15 April for Maritime Operations); always re-check dates on hvl.no.',
        sourceUrls: [
          'https://www.hvl.no/en/studies-at-hvl/admission/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'western-norway-university-of-applied-sciences',
      'university-of-bergen',
      'norwegian-school-of-economics',
      'oslo-metropolitan-university',
    ],
    relatedGuideSlugs: [
      'norway-university-admission-and-application-portal-explained',
      'university-of-bergen-admission-guide',
      'how-to-study-in-the-nordic-countries',
    ],
    sources: [
      { label: 'About Us (Five Campuses Led by Bergen) — Western Norway University of Applied Sciences', url: 'https://www.hvl.no/en/about/' },
      { label: 'Admission Rules, Søknadsweb Deadlines & Non-EU Tuition — HVL', url: 'https://www.hvl.no/en/studies-at-hvl/admission/' },
      { label: 'Samordna opptak — Norwegian Universities and Colleges Admission Service', url: 'https://www.samordnaopptak.no/info/english/' },
      { label: 'Want to Apply: Study Permit — Norwegian Directorate of Immigration (UDI)', url: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Western Norway University of Applied Sciences admission',
      'HVL Bergen Soknadsweb Masters deadlines',
      'Hogskulen pa Vestlandet international students',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'studying-engineering-in-europe-in-depth'],
  },
  {
    slug: 'copenhagen-business-school-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Copenhagen Business School (CBS) Admission Guide: Quota 1 & 2',
    descriptionEn:
      'Admissions guide to Copenhagen Business School (CBS) in Frederiksberg, Denmark: 11 business, economics & digitalisation departments, Quota 1 vs Quota 2 BSc entry, MSc ECTS checks, and SIRI visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Frederiksberg campus', value: 'Public Danish business university in metropolitan Copenhagen' },
      { label: 'Eleven departments', value: 'Finance, Economics, Accounting, Digitalization, Strategy, Marketing, Operations & more' },
      { label: 'Undergraduate quotas', value: 'Danish Quota 1 (GPA-based) & Quota 2 (holistic / March 15 deadline)' },
      { label: 'Graduate screening', value: 'Strict course-by-course ECTS syllabus matching + EU vs non-EU deadlines' },
    ],
    sections: [
      {
        headingEn: 'Eleven business, economics, digitalisation & governance departments at CBS',
        bodyEn:
          'Situated in Frederiksberg within Copenhagen, Copenhagen Business School (CBS) is a Danish public university organised across 11 departments: Accounting; Business Humanities and Law; Digitalization; Economics; Finance; International Economics, Government and Business; Management, Society and Communication; Marketing; Operations Management; Organization; and Strategy and Innovation.\n\nCBS delivers three-year Bachelor’s (BSc / HA), two-year Master’s (MSc / cand.merc. / cand.soc.), and PhD degrees across English-taught and Danish-taught programmes.',
        sourceUrls: [
          'https://www.cbs.dk/en/research/departments',
          'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission',
          'https://www.cbs.dk/en/study-programmes/master-programmes/application-and-admission',
        ],
      },
      {
        headingEn: 'Quota 1 vs Quota 2 Bachelor’s via Optagelse.dk & ECTS-mapped Master’s admission',
        bodyEn:
          'All CBS Bachelor’s applications — Danish, EU/EEA, and non-EU international — are submitted online through Denmark’s national portal Optagelse.dk under Denmark’s two-quota architecture: Quota 1 ranks qualifying GPAs directly, whereas Quota 2 (closing earlier on 15 March at 12:00 noon CET) evaluates holistic activities and international non-convertible grading scales alongside mandatory mathematics, history/social science, and English levels. At Master’s level, CBS checks exact undergraduate ECTS subject minimums (microeconomics, statistics, business administration, qualitative/quantitative methods) course by course.',
        sourceUrls: [
          'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission',
          'https://www.cbs.dk/en/study-programmes/master-programmes/application-and-admission',
          'https://www.optagelse.dk/',
        ],
      },
      {
        headingEn: 'Danish, Nordic & EU/EEA tuition-free status and SU student grants',
        audience: 'domestic',
        bodyEn:
          'Danish, Nordic, and EU/EEA citizens study at CBS without tuition fees, applying via Optagelse.dk for Bachelor’s degrees (15 March for Quota 2 / international exams; 5 July for Danish Quota 1) or CBS’s graduate portal by the EU deadline, and checking Danish SU grant rules.',
        sourceUrls: [
          'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission',
          'https://www.cbs.dk/en/study-programmes/master-programmes/application-and-admission',
          'https://www.optagelse.dk/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA January MSc deadline, Optagelse.dk Quota 2 & Danish SIRI permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA Master’s candidates face CBS’s earlier mid-January application deadline, submitting official transcripts, detailed syllabus descriptions proving required ECTS blocks, an application fee, and English proficiency proof; non-EU undergraduates apply via Optagelse.dk under the 15 March Quota 2 deadline.\n\nNon-EU/EEA students pay semester tuition unless awarded a limited Danish state tuition-waiver scholarship at CBS, and obtain an ST1 student residence permit through the Danish Agency for International Recruitment and Integration (SIRI). Deadlines, ECTS rules, and SIRI rules change regularly — verify on cbs.dk, optagelse.dk, and nyidanmark.dk before applying.',
        sourceUrls: [
          'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission',
          'https://www.cbs.dk/en/study-programmes/master-programmes/application-and-admission',
          'https://www.optagelse.dk/',
          'https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between Quota 1 and Quota 2 for CBS Bachelor’s admission?',
        answerEn:
          'Quota 1 assesses applicants solely by convertible upper-secondary GPA, whereas Quota 2 (required for non-convertible international diplomas and optional for holistic profiles) closes on 15 March and reviews broader academic and motivational criteria alongside subject levels.',
        sourceUrls: [
          'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission',
        ],
      },
      {
        questionEn: 'How does CBS evaluate eligibility for Master’s programmes?',
        answerEn:
          'CBS verifies whether an applicant’s bachelor’s degree contains the exact programme-specific ECTS credit minimums in quantitative methods, economics, management, or finance before ranking qualified applicants.',
        sourceUrls: [
          'https://www.cbs.dk/en/study-programmes/master-programmes/application-and-admission',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'copenhagen-business-school',
      'university-of-copenhagen',
      'technical-university-of-denmark',
      'aarhus-university',
    ],
    relatedGuideSlugs: [
      'denmark-university-application-portal-and-admission-explained',
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'how-to-get-admission-in-university-of-copenhagen',
    ],
    sources: [
      { label: 'Academic Departments at CBS — Copenhagen Business School', url: 'https://www.cbs.dk/en/research/departments' },
      { label: 'Bachelor Application and Admission (Quota 1 & 2) — CBS', url: 'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission' },
      { label: 'Master Application and Admission — Copenhagen Business School', url: 'https://www.cbs.dk/en/study-programmes/master-programmes/application-and-admission' },
      { label: 'Optagelse.dk — Official Danish Undergraduate Application Portal', url: 'https://www.optagelse.dk/' },
      { label: 'Residence Permit for Higher Education (ST1) — New to Denmark (SIRI)', url: 'https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Copenhagen Business School admission guide',
      'CBS Denmark Quota 1 Quota 2 Bachelor',
      'CBS Master ECTS application Frederiksberg',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-courses-careers'],
  },
  {
    slug: 'royal-danish-academy-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Royal Danish Academy Copenhagen Admission Guide: Portfolios',
    descriptionEn:
      'Applying to the Royal Danish Academy – Architecture, Design, Conservation on Holmen in Copenhagen: studio portfolios, home assignments, Danish BA vs English MA tracks, and SIRI visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Holmen harbour campus', value: 'Public specialist academy in Copenhagen under Ministry of Higher Education' },
      { label: 'Three disciplines', value: 'Architecture, Design, and Conservation (BA, MA & PhD)' },
      { label: 'Language split', value: 'Undergraduate largely Danish; English-taught Master’s in Architecture & Design' },
      { label: 'Core assessment', value: 'Curated design/architectural portfolio, home assignments & studio interviews' },
    ],
    sections: [
      {
        headingEn: 'Architecture, Design & Conservation on Copenhagen’s Holmen island',
        bodyEn:
          'Situated on Holmen in central Copenhagen, the Royal Danish Academy – Architecture, Design, Conservation unites three historic schools under one public institution awarding Bachelor’s, Master’s, and PhD degrees across Architecture, Design, and Cultural Heritage Conservation.\n\nUndergraduate Bachelor’s education runs primarily in Danish (requiring Danish proficiency on Danish-taught tracks), whereas the Academy offers international English-taught two-year Master’s programmes in Architecture and Design alongside doctoral fellowships.',
        sourceUrls: [
          'https://royaldanishacademy.com/en',
          'https://royaldanishacademy.com/en/educations',
          'https://royaldanishacademy.com/en/design-education',
          'https://royaldanishacademy.com/en/conservation-education',
        ],
      },
      {
        headingEn: 'Portfolio review, creative entrance assignments & studio selection',
        bodyEn:
          'Across Architecture, Design, and Conservation, selection hinges on artistic, spatial, or scientific aptitude rather than grades alone: Bachelor’s candidates complete entrance assignments/portfolios under Quota 2 or Quota 1 rules, while Master’s applicants submit a documented BA in architecture/design, an original project portfolio, motivation statement, and language certificates by the spring deadline.',
        sourceUrls: [
          'https://royaldanishacademy.com/en/educations',
          'https://royaldanishacademy.com/en/design-education',
        ],
      },
      {
        headingEn: 'Danish & EU/EEA tuition-exempt studio entry and SU finance',
        audience: 'domestic',
        bodyEn:
          'Danish, Nordic, and EU/EEA nationals pay no tuition fees for full-time BA or MA programmes at the Royal Danish Academy, submitting undergraduate files via Optagelse.dk (observing March entrance-test deadlines) and checking Danish SU grant eligibility.',
        sourceUrls: [
          'https://royaldanishacademy.com/en/educations',
          'https://royaldanishacademy.com/en/conservation-education',
          'https://www.optagelse.dk/',
        ],
      },
      {
        headingEn: 'International English MA portfolios, non-EU tuition & Danish ST1 permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants targeting English-taught Master’s programmes in Architecture or Design upload digital portfolios, studio/ECTS transcripts, and English proof by the Academy’s published international deadline.\n\nThird-country degree students pay semester tuition unless selected for a Danish government scholarship waiver and obtain an ST1 residence permit through SIRI after admission. Portfolio size caps, tuition fees, and SIRI immigration rules change annually — verify all details on royaldanishacademy.com and nyidanmark.dk before applying.',
        sourceUrls: [
          'https://royaldanishacademy.com/en/educations',
          'https://royaldanishacademy.com/en/design-education',
          'https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three disciplines are taught at the Royal Danish Academy in Copenhagen?',
        answerEn:
          'The Royal Danish Academy teaches accredited higher-education programmes across Architecture, Design, and Conservation on its Holmen campus in Copenhagen.',
        sourceUrls: [
          'https://royaldanishacademy.com/en',
          'https://royaldanishacademy.com/en/educations',
        ],
      },
      {
        questionEn: 'Are Master’s programmes offered in English at the Royal Danish Academy?',
        answerEn:
          'Yes. While most Bachelor’s tracks require Danish, the Royal Danish Academy offers international Master’s programmes taught in English in Architecture and Design.',
        sourceUrls: [
          'https://royaldanishacademy.com/en/educations',
          'https://royaldanishacademy.com/en/design-education',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'royal-danish-academy',
      'university-of-copenhagen',
      'copenhagen-business-school',
      'aalto-university',
    ],
    relatedGuideSlugs: [
      'denmark-university-application-portal-and-admission-explained',
      'how-to-get-admission-in-aalto-university',
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
    ],
    sources: [
      { label: 'Royal Danish Academy – Architecture, Design, Conservation', url: 'https://royaldanishacademy.com/en' },
      { label: 'Educations Overview — Royal Danish Academy', url: 'https://royaldanishacademy.com/en/educations' },
      { label: 'Design Education — Royal Danish Academy', url: 'https://royaldanishacademy.com/en/design-education' },
      { label: 'Conservation Education — Royal Danish Academy', url: 'https://royaldanishacademy.com/en/conservation-education' },
      { label: 'Optagelse.dk — Official Danish Undergraduate Application Portal', url: 'https://www.optagelse.dk/' },
      { label: 'Residence Permit for Higher Education (ST1) — New to Denmark (SIRI)', url: 'https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Royal Danish Academy admission guide',
      'KADK Holmen Copenhagen Architecture Design portfolio',
      'study architecture in Copenhagen English Masters',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-courses-careers'],
  },
  {
    slug: 'hanken-school-of-economics-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Hanken School of Economics Helsinki Admission Guide',
    descriptionEn:
      'Step-by-step admissions guide to Hanken School of Economics in Helsinki & Vaasa, Finland: Swedish & English BSc and MSc tracks, Main vs Rolling GMAT/GRE admission, and Migri permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Two Finnish campuses', value: 'Specialist economics & business university in Helsinki and Vaasa' },
      { label: 'Four departments', value: 'Finance & Economics; Management & Organisation; Marketing; Accounting & Commercial Law' },
      { label: 'Degree languages', value: 'English-taught Bachelor & Master tracks alongside Swedish-taught degrees' },
      { label: 'MSc entry routes', value: 'Main Admission Round (GPA or GMAT/GRE) & Rolling Admission (GMAT/GRE)' },
    ],
    sections: [
      {
        headingEn: 'Business, finance & commercial law across Helsinki and Vaasa',
        bodyEn:
          'Operating campuses in both Helsinki and Vaasa, Hanken School of Economics is a Finnish university dedicated exclusively to economics and business administration across four departments: Finance and Economics, Management and Organisation, Marketing, and Accounting and Commercial Law.\n\nAlongside its historic Swedish-language integrated BSc/MSc tracks, Hanken delivers an English-taught Bachelor in Business track in Helsinki, two-year English-taught Master of Science in Economics and Business Administration specialisations, and an English-friendly PhD programme.',
        sourceUrls: [
          'https://www.hanken.fi/en/departments-centres',
          'https://www.hanken.fi/en/apply/application',
        ],
      },
      {
        headingEn: 'BSc certificate/aptitude routes & MSc Main vs Rolling Admission',
        bodyEn:
          'Candidates for Hanken’s English-taught Bachelor’s degree apply on Studyinfo.fi via secondary-certificate (SAT/ACT/IB/EB/Finnish matriculation) or aptitude-test routes. Master’s candidates apply either in Hanken’s January Main Admission round (assessed by prior degree GPA or GMAT/GRE) or in Hanken’s earlier Rolling Admission window using qualifying GMAT/GRE scores and English proof.',
        sourceUrls: [
          'https://www.hanken.fi/en/apply/application',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
      {
        headingEn: 'Finnish/Swedish domestic entry, EU/EEA fee exemption & Kela aid',
        audience: 'domestic',
        bodyEn:
          'Swedish-speaking applicants enter Hanken’s integrated Helsinki or Vaasa programmes via Finnish certificate-based selection or the national economics entrance exam during the spring Joint Application; Finnish, Nordic, EU/EEA, and Swiss citizens pay no tuition fees and access Kela student aid.',
        sourceUrls: [
          'https://www.hanken.fi/en/apply/application',
        ],
      },
      {
        headingEn: 'Non-EU/EEA tuition, Hanken scholarship waivers & Migri residence permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA Bachelor’s and Master’s applicants upload verified academic records, ECTS prerequisite summaries, and English certificates via Studyinfo.fi, and can apply simultaneously for Hanken’s merit tuition scholarships (doctoral studies carry no tuition fee).\n\nAdmitted third-country students submit an electronic student residence-permit application to the Finnish Immigration Service (Migri). Finnish national application fees, tuition waivers, and residence-permit income thresholds change regularly — verify current criteria on hanken.fi, Studyinfo.fi (Opintopolku), and Finland’s official immigration authorities before applying.',
        sourceUrls: [
          'https://www.hanken.fi/en/apply/application',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Hanken’s Main Admission and Rolling Admission rounds differ for Master’s degrees?',
        answerEn:
          'Rolling Admission evaluates candidates continuously ahead of the January window based on a qualifying GMAT/GRE score and English proof, whereas the January Main Admission round assesses applicants by either GPA or GMAT/GRE alongside ECTS prerequisites.',
        sourceUrls: [
          'https://www.hanken.fi/en/apply/application',
        ],
      },
      {
        questionEn: 'In which cities does Hanken School of Economics teach?',
        answerEn:
          'Hanken operates campuses in central Helsinki (Töölö) and in Vaasa on Finland’s west coast.',
        sourceUrls: [
          'https://www.hanken.fi/en/departments-centres',
          'https://www.hanken.fi/en/apply/application',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'hanken-school-of-economics',
      'aalto-university',
      'university-of-helsinki',
      'arcada-university-of-applied-sciences',
    ],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'how-to-get-admission-in-aalto-university',
    ],
    sources: [
      { label: 'Departments and Centres — Hanken School of Economics', url: 'https://www.hanken.fi/en/departments-centres' },
      { label: 'Application Routes & Degree Admissions — Hanken School of Economics', url: 'https://www.hanken.fi/en/apply/application' },
      { label: 'Studyinfo.fi (Opintopolku) — Official Finnish Admissions & Study Permit Guide', url: 'https://opintopolku.fi/konfo/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Hanken School of Economics admission guide',
      'Hanken Helsinki English Bachelor Master GMAT',
      'apply Hanken Finland Studyinfo',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-courses-careers'],
  },
  {
    slug: 'arcada-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Arcada UAS Helsinki Admission Guide: Studyinfo & Schools',
    descriptionEn:
      'Applying to Arcada University of Applied Sciences in Helsinki: Swedish & English UAS Bachelor’s and Master’s across Business, Healthcare, Engineering & Culture via Studyinfo.fi.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Helsinki UAS campus', value: 'Multidisciplinary university of applied sciences in Helsinki' },
      { label: 'Two academic schools', value: 'School of Business and Healthcare; School of Engineering, Culture and Wellbeing' },
      { label: 'Degree levels', value: 'Applied UAS Bachelor’s and Master’s in Swedish & English' },
      { label: 'National portal', value: 'Studyinfo.fi national Finnish application timetable' },
    ],
    sections: [
      {
        headingEn: 'Two applied schools in Helsinki across Swedish & English',
        bodyEn:
          'Based in Helsinki, Arcada University of Applied Sciences organises multidisciplinary degree education into two schools: the School of Business and Healthcare and the School of Engineering, Culture and Wellbeing.\n\nArcada awards Bachelor’s and Master’s degrees in Swedish alongside English-taught Bachelor’s and Master’s programmes across business, engineering, and healthcare.',
        sourceUrls: [
          'https://www.arcada.fi/en/about-us/schools',
          'https://www.arcada.fi/en/study-arcada/application',
        ],
      },
      {
        headingEn: 'Applying via Studyinfo.fi for Bachelor’s & Master’s tracks',
        bodyEn:
          'Applications for Arcada’s English- and Swedish-taught Bachelor’s and Master’s programmes are submitted online through Finland’s national Studyinfo.fi portal within the published joint-application timetable.',
        sourceUrls: [
          'https://www.arcada.fi/en/study-arcada/application',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
      {
        headingEn: 'Finnish, Nordic & EU/EEA tuition-exempt admission and Kela aid',
        audience: 'domestic',
        bodyEn:
          'Finnish and EU/EEA candidates apply to Swedish- and English-taught Bachelor’s and Master’s programmes via Studyinfo.fi within national joint-application dates without paying non-EU tuition fees, and eligible residents claim Kela financial aid.',
        sourceUrls: [
          'https://www.arcada.fi/en/study-arcada/application',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA tuition schedules, language checks & Migri permits',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA candidates apply to English-taught Bachelor’s and Master’s programmes via Finland’s Studyinfo admissions timetable, upload required educational and language credentials, and check non-EU tuition schedules on arcada.fi.\n\nAdmitted third-country students apply electronically to the Finnish Immigration Service (Migri) for a student residence permit with verified living-cost funds and insurance. Dates, fees, and residence-permit requirements change annually — verify all details on arcada.fi, Studyinfo.fi (Opintopolku), and Finland’s official immigration authorities before applying.',
        sourceUrls: [
          'https://www.arcada.fi/en/study-arcada/application',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two schools organise teaching at Arcada in Helsinki?',
        answerEn:
          'Arcada comprises the School of Business and Healthcare and the School of Engineering, Culture and Wellbeing.',
        sourceUrls: [
          'https://www.arcada.fi/en/about-us/schools',
        ],
      },
      {
        questionEn: 'In which languages does Arcada deliver Bachelor’s and Master’s programmes?',
        answerEn:
          'Arcada delivers Bachelor’s and Master’s programmes in Swedish alongside English-taught Bachelor’s and Master’s tracks across business, engineering, and healthcare.',
        sourceUrls: [
          'https://www.arcada.fi/en/about-us/schools',
          'https://www.arcada.fi/en/study-arcada/application',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'arcada-university-of-applied-sciences',
      'hanken-school-of-economics',
      'aalto-university',
      'tampere-university',
    ],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'hanken-school-of-economics-admission-guide',
    ],
    sources: [
      { label: 'Academic Schools — Arcada University of Applied Sciences', url: 'https://www.arcada.fi/en/about-us/schools' },
      { label: 'How to Apply (Bachelor’s & Master’s) — Arcada', url: 'https://www.arcada.fi/en/study-arcada/application' },
      { label: 'Studyinfo.fi (Opintopolku) — Official Finnish Admissions & Study Permit Guide', url: 'https://opintopolku.fi/konfo/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Arcada University of Applied Sciences admission guide',
      'Arcada Helsinki English Bachelor Nursing Business Engineering',
      'Arcada Studyinfo Finland UAS',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'zurich-university-of-teacher-education-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'PH Zurich Teacher Education Admission Guide: C2 German',
    descriptionEn:
      'Admissions guide to Zurich University of Teacher Education (PH Zurich) near Zürich HB: Pre-Primary, Primary, Secondary & Vocational teacher training, strict C2 German rule, and Swiss permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Canton of Zurich campus', value: 'Public Swiss teacher-education university beside Zürich Hauptbahnhof' },
      { label: 'Degree scope', value: 'Bachelor’s & Master’s in Pre-Primary, Primary, Secondary & Vocational Teaching' },
      { label: 'Strict language rule', value: 'All degree programmes taught in German (C2 German proof if foreign-schooled)' },
      { label: 'Fee framework', value: 'Cantonal vs non-cantonal / foreign semester fee rules on phzh.ch' },
    ],
    sections: [
      {
        headingEn: 'Teacher training in central Zürich & German-only degree instruction',
        bodyEn:
          'Located beside Zürich’s main railway station, the Zurich University of Teacher Education (Pädagogische Hochschule Zürich — PH Zurich) trains educators for Swiss public schools across Pre-Primary and Primary Teacher Education as well as Secondary I, Upper-Secondary (Matura), and Vocational Teacher Education at Bachelor’s and Master’s levels.\n\nPH Zurich states explicitly that all of its degree programmes are taught in German (with only isolated modules offered in other languages for mobility/foreign-language didactics); no full degree can be completed in English.',
        sourceUrls: [
          'https://phzh.ch/en/about-phzh/',
          'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
        ],
      },
      {
        headingEn: 'Secondary II teaching qualifications & mandatory C2 German certification',
        bodyEn:
          'Admission requires a recognised Swiss Matura, specialised pedagogy Matura (FMS), assessment pass, or recognised university bachelor’s degree (for upper-secondary teaching tracks). Applicants whose qualifying secondary II certificate was not completed in a German-speaking school system must present a recognised CEFR C2 German language diploma upon application.',
        sourceUrls: [
          'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
        ],
      },
      {
        headingEn: 'Swiss Matura entrants & intercantonal semester fee determination',
        audience: 'domestic',
        bodyEn:
          'Holders of a Swiss Matura or cantonal teaching eligibility apply directly on PH Zurich’s portal for autumn or spring semester entry, completing residency/domicile questionnaires under the Intercantonal University of Teacher Education Agreement (FHB) to determine the standard cantonal semester fee.',
        sourceUrls: [
          'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
        ],
      },
      {
        headingEn: 'Foreign credential EDK/PH checks, non-domiciled surcharges & Swiss visas',
        audience: 'international',
        bodyEn:
          'International applicants verify foreign upper-secondary or prior-degree equivalence with PH Zurich (and EDK foreign teaching-diploma recognition if already qualified abroad), attach a Goethe/ÖSD/telc C2 German certificate, and check supplemental semester surcharges for applicants without Swiss/Liechtenstein tax domicile.\n\nNon-EU/EFTA candidates must also verify Canton of Zurich Migration Office and SEM student entry-visa rules; cantonal fee schedules and Swiss immigration conditions change regularly — confirm current requirements on phzh.ch and the Swiss State Secretariat for Migration (SEM) before applying.',
        sourceUrls: [
          'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
          'https://www.sem.admin.ch/en/faq-entry',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does PH Zurich offer any Bachelor’s or Master’s degree taught in English?',
        answerEn:
          'No. PH Zurich states that all degree programmes are taught in German (only selected individual modules run in other languages), and applicants without a German-language secondary II diploma must hold a C2 German certificate.',
        sourceUrls: [
          'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
        ],
      },
      {
        questionEn: 'Which school levels does PH Zurich prepare teachers for?',
        answerEn:
          'PH Zurich awards teaching degrees and diplomas across Pre-Primary and Primary education, Secondary Level I, Matura/Upper-Secondary schools, and Vocational education.',
        sourceUrls: [
          'https://phzh.ch/en/about-phzh/',
          'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'zurich-university-of-teacher-education',
      'university-of-zurich',
      'eth-zurich',
      'university-of-basel',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-switzerland-from-india-complete-guide',
      'how-to-get-admission-in-university-of-zurich',
      'goethe-zertifikat-and-german-cefr-levels-explained',
    ],
    sources: [
      { label: 'This is PH Zurich — Zurich University of Teacher Education', url: 'https://phzh.ch/en/about-phzh/' },
      { label: 'General Study Information (C2 German, Dates & Fees) — PH Zurich', url: 'https://phzh.ch/en/studies/degree-programmes/general-study-information/' },
      { label: 'Entry & Residence FAQ — Swiss State Secretariat for Migration (SEM)', url: 'https://www.sem.admin.ch/en/faq-entry' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'PH Zurich admission guide',
      'Zurich University of Teacher Education C2 German',
      'teacher training Switzerland PHZH',
    ],
    tags: ['europe-admissions', 'learning-european-languages-for-study-and-life', 'professional-recognition-in-europe'],
  },
  {
    slug: 'ichec-brussels-management-school-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'ICHEC Brussels Management School Admission Guide',
    descriptionEn:
      'Applying to ICHEC Brussels Management School across two campuses in Brussels: French/bilingual Bachelor’s, English Master’s in Business Management & Management Sciences, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Two Brussels campuses', value: 'Specialist university-level management school on two Brussels campuses' },
      { label: 'Core degree streams', value: 'Business Engineering, Business Management, and Management Sciences' },
      { label: 'Language progression', value: 'French or French/English bilingual Bachelor’s + English Master’s tracks' },
      { label: 'Governance system', value: 'Wallonia–Brussels Federation higher-education framework' },
    ],
    sections: [
      {
        headingEn: 'Business Engineering & Management across two campuses in Brussels',
        bodyEn:
          'Based on two campuses in Brussels, ICHEC Brussels Management School delivers Bachelor’s and Master’s education across Business Engineering, Business Management, and Management Sciences.\n\nUndergraduate Bachelor’s programmes run in French or French/English bilingual formats, whereas graduate applicants can enrol in dedicated English-taught Master’s tracks in Business Management and Management Sciences alongside French/bilingual options.',
        sourceUrls: [
          'https://www.ichec.be/en/about-ichec',
          'https://www.ichec.be/en/programmes',
        ],
      },
      {
        headingEn: 'Enrolling in Bachelor’s & English-track Master’s degrees at ICHEC',
        bodyEn:
          'Admission follows Belgium’s French Community (Wallonia–Brussels Federation) decree rules: Bachelor’s entrants present a Belgian CESS or official secondary equivalence, while Master’s entrants submit a recognised 180-ECTS business/economics/management bachelor’s degree (or complete bridging credits where eligible) plus B2+ English or French proof.',
        sourceUrls: [
          'https://www.ichec.be/en/programmes',
        ],
      },
      {
        headingEn: 'Belgian & EU/EEA enrolment and federation Minerval fees',
        audience: 'domestic',
        bodyEn:
          'Belgian and EU/EEA students register online within late-summer EU windows, obtaining Wallonia–Brussels Federation secondary diploma equivalence by the statutory July deadline when schooled outside Belgium and paying standard federation Minerval fees.',
        sourceUrls: [
          'https://www.ichec.be/en/programmes',
        ],
      },
      {
        headingEn: 'Non-EU spring admission files, differentiated fees & Belgian D visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants residing abroad submit their academic admission dossier earlier in spring, verifying secondary equivalence (for Bachelor’s) or quantitative/management bachelor’s background (for English-track Master’s) and Campus France / CEF rules where required.\n\nCheck Wallonia–Brussels Federation differentiated non-EU tuition rates and Belgian Immigration Office (DOFI) Type D student visa blocked-account solvency procedures; federation deadlines and visa rules change annually — verify on ichec.be and official Belgian consular sites before applying.',
        sourceUrls: [
          'https://www.ichec.be/en/about-ichec',
          'https://www.ichec.be/en/programmes',
          'https://dofi.ibz.be/en/themes/third-country-nationals/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international graduates study a Master’s entirely in English at ICHEC Brussels?',
        answerEn:
          'Yes. ICHEC offers dedicated English-taught tracks in its Master’s in Business Management and Master’s in Management Sciences in Brussels.',
        sourceUrls: [
          'https://www.ichec.be/en/programmes',
        ],
      },
      {
        questionEn: 'Are ICHEC Bachelor’s degrees taught solely in English?',
        answerEn:
          'No. Bachelor’s programmes in Business Management and Business Engineering at ICHEC are delivered in French or French/English bilingual tracks rather than English-only undergraduate formats.',
        sourceUrls: [
          'https://www.ichec.be/en/programmes',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'ichec-brussels-management-school',
      'universite-libre-de-bruxelles',
      'vrije-universiteit-brussel',
      'ku-leuven',
    ],
    relatedGuideSlugs: [
      'universite-libre-de-bruxelles-admission-guide',
      'belgium-master-mind-and-ares-government-scholarships-guide',
      'business-and-mba-courses-in-europe',
    ],
    sources: [
      { label: 'About ICHEC — ICHEC Brussels Management School', url: 'https://www.ichec.be/en/about-ichec' },
      { label: 'Bachelor, Master & English-Track Programmes — ICHEC', url: 'https://www.ichec.be/en/programmes' },
      { label: 'Studying in Belgium — Belgian Immigration Office (IBZ / DOFI)', url: 'https://dofi.ibz.be/en/themes/third-country-nationals/study' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'ICHEC Brussels Management School admission guide',
      'ICHEC Montgomery Brussels Master Business Management English',
      'study management Brussels ICHEC',
    ],
    tags: ['europe-admissions', 'europe-courses-careers', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'krakow-university-of-economics-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Krakow University of Economics (KUE) Admission Guide',
    descriptionEn:
      'How to enrol at Krakow University of Economics (UEK / KUE): four Colleges spanning Economics & Finance, Law, Public Administration & Management, and International Programs Office entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Kraków economics hub', value: 'Public Polish university of economics, law & administration in Kraków' },
      { label: 'Four KUE Colleges', value: 'Economics & Finance; Law; Economy & Public Administration; Management & Quality' },
      { label: 'Academic cycles', value: 'First-cycle, second-cycle & Doctoral School programmes' },
      { label: 'International support', value: 'KUE recruitment portal & International Programs Office' },
    ],
    sections: [
      {
        headingEn: 'Economics, Finance, Law, Public Administration & Management Colleges',
        bodyEn:
          'Krakow University of Economics (KUE / UEK) organises scholarship and teaching in southern Poland across four constituent Colleges: the College of Economics and Finance, the College of Law, the College of Economy and Public Administration, and the College of Management and Quality Sciences.\n\nAcross those four Colleges and the KUE Doctoral School, degree study is offered in Polish alongside English-taught first-cycle, second-cycle, and doctoral tracks.',
        sourceUrls: [
          'https://uek.krakow.pl/en/university/structure',
          'https://uek.krakow.pl/en/international-students',
        ],
      },
      {
        headingEn: 'First-cycle, second-cycle & Doctoral School admission channels',
        bodyEn:
          'Prospective students apply electronically via KUE’s recruitment portal for first-cycle undergraduate and second-cycle graduate programmes, while research candidates apply separately to the Doctoral School.',
        sourceUrls: [
          'https://uek.krakow.pl/en/international-students',
        ],
      },
      {
        headingEn: 'Polish & EU/EFTA admission on KUE’s recruitment portal',
        audience: 'domestic',
        bodyEn:
          'Polish citizens and EU/EFTA nationals apply for Polish- and English-taught first-cycle, second-cycle, and Doctoral School seats through KUE’s recruitment portal under statutory EU/domestic fee conditions.',
        sourceUrls: [
          'https://uek.krakow.pl/en/international-students',
        ],
      },
      {
        headingEn: 'International Programs Office, non-EU tuition & Polish study visas',
        audience: 'international',
        bodyEn:
          'Candidates outside the EU/EFTA coordinate prior-diploma verification, language certificates, and non-EU tuition schedules with KUE’s International Programs Office.\n\nAdmitted non-EU students obtain university acceptance documentation to apply for a Polish student visa at their nearest Polish consulate; fee schedules and immigration rules change regularly — confirm current requirements on uek.krakow.pl and official Polish consular sites before applying.',
        sourceUrls: [
          'https://uek.krakow.pl/en/international-students',
          'https://www.gov.pl/web/udsc-en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four Colleges form Krakow University of Economics?',
        answerEn:
          'KUE is organised into the College of Economics and Finance, College of Law, College of Economy and Public Administration, and College of Management and Quality Sciences.',
        sourceUrls: [
          'https://uek.krakow.pl/en/university/structure',
        ],
      },
      {
        questionEn: 'Which office supports non-EU degree applicants at KUE?',
        answerEn:
          'KUE’s International Programs Office coordinates foreign-student admission regulations, English-track documentation, and non-EU tuition procedures across first-cycle, second-cycle, and Doctoral School levels.',
        sourceUrls: [
          'https://uek.krakow.pl/en/international-students',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'krakow-university-of-economics',
      'jagiellonian-university',
      'agh-university-of-krakow',
      'sgh-warsaw-school-of-economics',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-poland-complete-guide',
      'poland-student-visa-guide',
      'sgh-warsaw-school-of-economics-admission-guide',
    ],
    sources: [
      { label: 'University Colleges & Structure — Krakow University of Economics', url: 'https://uek.krakow.pl/en/university/structure' },
      { label: 'International Students & Admission Regulations — Krakow University of Economics', url: 'https://uek.krakow.pl/en/international-students' },
      { label: 'Office for Foreigners (UDSC) — Republic of Poland (gov.pl)', url: 'https://www.gov.pl/web/udsc-en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Krakow University of Economics admission guide',
      'UEK Krakow English Bachelor Master',
      'study business finance Krakow Poland KUE',
    ],
    tags: ['europe-admissions', 'europe-courses-careers', 'more-european-study-countries'],
  },
  {
    slug: 'roma-tre-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Roma Tre University Admission Guide: Portale & Universitaly',
    descriptionEn:
      'Admissions guide to Roma Tre University in southern Rome: 13 departments across Architecture, Engineering, Economics, Law, Humanities & Science, Portale dello Studente, and Universitaly.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Southern Rome campus', value: 'Public research university in southern Rome (established 1992)' },
      { label: 'Thirteen departments', value: 'Architecture, Civil/CS/Aero & Industrial/Electronic Eng, Economics, Law, Science, Humanities' },
      { label: 'Enrolment portal', value: 'Roma Tre Portale dello Studente + annual admission notices' },
      { label: 'Non-EU visa route', value: 'Roma Tre international credential check + Universitaly pre-enrolment' },
    ],
    sections: [
      {
        headingEn: 'Thirteen departments across southern Rome since 1992',
        bodyEn:
          'Established in 1992 in southern Rome, Roma Tre University spans 13 academic departments including Architecture; Business Economics; Civil, Computer Science and Aeronautical Technologies Engineering; Economics; Education; Humanities; Industrial, Electronic and Mechanical Engineering; Law; Political Science; and Science.\n\nMost 1st-cycle and 2nd-cycle degree programmes run in Italian, complemented by designated English-taught degrees and international mobility tracks.',
        sourceUrls: [
          'https://www.uniroma3.it/en/about-us/history-and-values/',
          'https://www.uniroma3.it/en/about-us/where-we-are/',
          'https://www.uniroma3.it/en/students/prospective-students/international-students/',
        ],
      },
      {
        headingEn: 'Annual programme admission notices (Bandi) & Portale dello Studente',
        bodyEn:
          'Every Roma Tre Bachelor’s, Master’s, and PhD programme publishes an annual call for applications (Bando di ammissione) specifying TOLC or departmental entry tests, syllabus prerequisites, and registration steps inside Roma Tre’s online Portale dello Studente.',
        sourceUrls: [
          'https://www.uniroma3.it/en/students/prospective-students/international-students/',
        ],
      },
      {
        headingEn: 'Italian, EU & Italy-resident enrolment and ISEE fee brackets',
        audience: 'domestic',
        bodyEn:
          'Italian citizens, EU nationals, and non-EU citizens already holding valid Italian residence follow the domestic track in each programme’s Bando on Portale dello Studente and calculate income-indexed public university fees via ISEE Università ( plus Lazio Disco regional grants).',
        sourceUrls: [
          'https://www.uniroma3.it/en/students/prospective-students/international-students/',
        ],
      },
      {
        headingEn: 'Non-EU Universitaly pre-enrolment, CIMEA/DoV & Italian study visas',
        audience: 'international',
        bodyEn:
          'Non-EU candidates residing outside Italy complete Roma Tre’s preliminary academic qualification check (presenting 12 years of schooling or recognised bachelor’s transcripts, CIMEA Statement of Comparability / Declaration of Value, and B2 Italian or English proof) and simultaneously file mandatory visa pre-enrolment on Universitaly.\n\nAdmitted students apply for an Italian Type D study visa and register for a permesso di soggiorno within eight working days of reaching Rome. Annual Bandi deadlines, country fee bands, and Italian consular rules change regularly — verify on uniroma3.it and Italy’s official visa portal before applying.',
        sourceUrls: [
          'https://www.uniroma3.it/en/students/prospective-students/international-students/',
          'https://vistoperitalia.esteri.it/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Roma Tre University located within Rome?',
        answerEn:
          'Established in 1992, Roma Tre’s 13 academic departments are concentrated across southern Rome.',
        sourceUrls: [
          'https://www.uniroma3.it/en/about-us/history-and-values/',
          'https://www.uniroma3.it/en/about-us/where-we-are/',
        ],
      },
      {
        questionEn: 'Which extra portal must non-EU students living abroad use to enrol at Roma Tre?',
        answerEn:
          'Alongside registering in Roma Tre’s Portale dello Studente under the programme’s Bando, non-EU applicants living abroad must complete pre-enrolment on Universitaly for Italian Type D visa issuance.',
        sourceUrls: [
          'https://www.uniroma3.it/en/students/prospective-students/international-students/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'roma-tre-university',
      'sapienza-university-of-rome',
      'luiss-university',
      'university-of-bologna',
    ],
    relatedGuideSlugs: [
      'universitaly-pre-enrolment-guide-for-international-students',
      'declaration-of-value-and-cimea-credential-recognition-italy',
      'how-to-get-admission-in-luiss-university',
    ],
    sources: [
      { label: 'History and Values (Established 1992) — Roma Tre University', url: 'https://www.uniroma3.it/en/about-us/history-and-values/' },
      { label: 'Where We Are & 13 Departments — Roma Tre University', url: 'https://www.uniroma3.it/en/about-us/where-we-are/' },
      { label: 'International Students Admissions — Roma Tre University', url: 'https://www.uniroma3.it/en/students/prospective-students/international-students/' },
      { label: 'Visto per l’Italia — Official Visa Portal (Italian Ministry of Foreign Affairs)', url: 'https://vistoperitalia.esteri.it/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Roma Tre University admission guide',
      'Uniroma3 Portale dello Studente Universitaly',
      'study in Rome public university Roma Tre',
    ],
    tags: ['europe-admissions', 'italy-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'iscte-university-institute-of-lisbon-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Iscte Lisbon Admission Guide: Five Schools & Master’s',
    descriptionEn:
      'Applying to Iscte – University Institute of Lisbon in Entrecampos: Business, Sociology/Public Policy, Social Sciences, Digital Tech & Architecture schools, Portuguese UG vs English MSc/PhD.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Lisbon Entrecampos campus', value: 'Public Portuguese research university on Cidade Universitária edge' },
      { label: 'Five Iscte schools', value: 'Management, Sociology & Public Policy, Social Sciences, Applied Digital Tech, Tech & Architecture' },
      { label: 'Language profile', value: 'Portuguese Bachelor’s base + broad English-taught Master’s & PhD portfolio' },
      { label: 'Application management', value: 'DGES / International Student Statute (BSc) & Teaching Management Services (MSc/PhD)' },
    ],
    sections: [
      {
        headingEn: 'Five management, social-science, digital & architecture schools in Lisbon',
        bodyEn:
          'Iscte – University Institute of Lisbon (Iscte-IUL) is a public Portuguese research university organised into five autonomous schools: Escola de Gestão (Iscte Business School), Escola de Sociologia e Políticas Públicas, Escola de Ciências Sociais e Humanas, Escola de Tecnologias e Arquitectura, and Escola de Tecnologias Digitais Aplicadas.\n\nFirst-cycle bachelor’s (licenciatura) programmes are delivered primarily in Portuguese, whereas Iscte offers a substantial portfolio of English-taught Master’s and doctoral degrees across management, finance, economics, data/digital technologies, public policy, sociology, psychology, and architecture.',
        sourceUrls: [
          'https://www.iscte-iul.pt/iscte-en/schools',
          'https://www.iscte-iul.pt/study-8020/academic-information',
        ],
      },
      {
        headingEn: 'Phased Master’s & PhD calls via Iscte Teaching Management Services',
        bodyEn:
          'Second-cycle Master’s and third-cycle PhD admissions at Iscte run in multiple online application phases (early winter through spring/summer) managed directly by Iscte’s Teaching Management Services, evaluating prior 180-ECTS graduation grades, CVs, motivation letters, and English or Portuguese proficiency.',
        sourceUrls: [
          'https://www.iscte-iul.pt/study-8020/academic-information',
        ],
      },
      {
        headingEn: 'Portuguese & EU national access contest for 1st-cycle degrees',
        audience: 'domestic',
        bodyEn:
          'Portuguese and EU/EEA citizens apply to Iscte’s 1st-cycle bachelor’s degrees through Portugal’s national Concurso Nacional de Acesso (DGES) using national secondary examination scores and pay statutory Portuguese EU tuition.',
        sourceUrls: [
          'https://www.iscte-iul.pt/study-8020/academic-information',
          'https://www.dges.gov.pt/en',
        ],
      },
      {
        headingEn: 'International Student Statute (1st cycle), graduate fees & Portuguese visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA undergraduate candidates apply directly under Portugal’s International Student Statute (presenting ENEM, IB, A-Levels, Gaokao, or equivalent exams recognised by Iscte plus B1/B2 language proof), while international Master’s and PhD candidates apply online in the earlier graduate phases.\n\nNon-EU/EEA admittees review Iscte’s international tuition schedules and request a Portuguese D4 long-stay student visa and AIMA residence permit. Application phase dates, tuition fees, and consular rules change regularly — verify on iscte-iul.pt and official Portuguese embassies before applying.',
        sourceUrls: [
          'https://www.iscte-iul.pt/iscte-en/schools',
          'https://www.iscte-iul.pt/study-8020/academic-information',
          'https://www.dges.gov.pt/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five schools make up Iscte – University Institute of Lisbon?',
        answerEn:
          'Iscte comprises Escola de Gestão (Business School), Escola de Sociologia e Políticas Públicas, Escola de Ciências Sociais e Humanas, Escola de Tecnologias e Arquitectura, and Escola de Tecnologias Digitais Aplicadas.',
        sourceUrls: [
          'https://www.iscte-iul.pt/iscte-en/schools',
        ],
      },
      {
        questionEn: 'Does Iscte offer Master’s and PhD degrees taught in English?',
        answerEn:
          'Yes. While undergraduate bachelor’s tracks run mainly in Portuguese, Iscte offers numerous English-taught Master’s and doctoral degrees across business, digital technologies, architecture, and social sciences.',
        sourceUrls: [
          'https://www.iscte-iul.pt/iscte-en/schools',
          'https://www.iscte-iul.pt/study-8020/academic-information',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'iscte-university-institute-of-lisbon',
      'university-of-lisbon',
      'polytechnic-university-of-lisbon',
      'university-of-porto',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-portugal-complete-guide',
      'university-of-porto-admission-guide',
      'business-and-mba-courses-in-europe',
    ],
    sources: [
      { label: 'Five Academic Schools — Iscte Lisbon', url: 'https://www.iscte-iul.pt/iscte-en/schools' },
      { label: 'Academic Information & Teaching Management Services — Iscte', url: 'https://www.iscte-iul.pt/study-8020/academic-information' },
      { label: 'DGES — Portuguese Directorate-General for Higher Education', url: 'https://www.dges.gov.pt/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Iscte University Institute of Lisbon admission guide',
      'Iscte Business School Lisbon English Masters',
      'apply Iscte Portugal international students',
    ],
    tags: ['europe-admissions', 'europe-courses-careers', 'more-european-study-countries'],
  },
  {
    slug: 'polytechnic-university-of-lisbon-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Polytechnic University of Lisbon (IPL) Admission Guide',
    descriptionEn:
      'Step-by-step guide to Polytechnic University of Lisbon (IPL / Politécnico de Lisboa): eight constituent schools from ISEL Engineering and ISCAL Accounting to Health, Media & Arts, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Lisbon polytechnic network', value: 'Public metropolitan polytechnic federation of eight Lisbon schools' },
      { label: 'Constituent schools', value: 'ISEL Engineering, ISCAL Business, ESCS Media, ESSL Health, ESELx Education, ESML Music, ESTC Film' },
      { label: 'Degree levels', value: 'Applied Bachelor’s & Master’s programmes across metropolitan Lisbon' },
      { label: 'Instruction language', value: 'Primarily Portuguese + selected English subjects & Master’s/Erasmus modules' },
    ],
    sections: [
      {
        headingEn: 'Eight constituent applied schools across metropolitan Lisbon',
        bodyEn:
          'Polytechnic University of Lisbon (IPL) operates eight constituent public schools across the Lisbon metropolitan area, including ISEL (Lisbon School of Engineering), ISCAL (Lisbon Accounting and Business School), ESCS (School of Communication and Media Studies), ESSL (Lisbon School of Health), ESELx (Lisbon School of Education), ESML (Lisbon School of Music), and ESTC (Lisbon Theatre and Film School).\n\nIPL teaches its Bachelor’s and Master’s degree programmes primarily in Portuguese, with selected Erasmus+ and Master’s modules delivered in English.',
        sourceUrls: [
          'https://www.upl.pt/en/about-us/presentation',
          'https://www.upl.pt/en/study/courses-and-subjects-in-english',
        ],
      },
      {
        headingEn: 'Portuguese higher-education access routes & school Master’s calls',
        bodyEn:
          'Admission across IPL’s eight constituent Lisbon schools follows Portugal’s public polytechnic framework coordinated alongside the Directorate-General for Higher Education (DGES) for first-cycle bachelor’s routes (including specialized institutional contests where applicable) and school-managed calls for second-cycle Master’s programmes.',
        sourceUrls: [
          'https://www.upl.pt/en/about-us/presentation',
          'https://www.dges.gov.pt/en',
        ],
      },
      {
        headingEn: 'Portuguese & EU candidates across IPL’s eight Lisbon schools',
        audience: 'domestic',
        bodyEn:
          'Portuguese and EU candidates apply to Bachelor’s and Master’s programmes across IPL’s eight Lisbon schools via Portugal’s DGES higher-education access routes and constituent-school Master’s calls.',
        sourceUrls: [
          'https://www.upl.pt/en/about-us/presentation',
          'https://www.dges.gov.pt/en',
        ],
      },
      {
        headingEn: 'International Student Statute, Portuguese language & D4 study visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA applicants apply through IPL’s International Student Statute quotas (for 1st-cycle licenciatura, requiring recognised foreign secondary exams such as ENEM or equivalent plus B1/B2 Portuguese proficiency) or directly to an IPL constituent school’s 2nd-cycle Master’s call.\n\nConfirm Portuguese versus English module availability per school, IPL international tuition rates, and Portuguese D4 student visa / AIMA residence requirements before applying; school calendars and consular rules change annually — verify on upl.pt and official Portuguese diplomatic sites.',
        sourceUrls: [
          'https://www.upl.pt/en/about-us/presentation',
          'https://www.upl.pt/en/study/courses-and-subjects-in-english',
          'https://www.dges.gov.pt/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are full degree programmes at Polytechnic University of Lisbon taught in English?',
        answerEn:
          'IPL teaches its full degree programmes primarily in Portuguese across its eight Lisbon schools, while publishing selected courses, Erasmus+ packages, and Master’s modules delivered in English.',
        sourceUrls: [
          'https://www.upl.pt/en/study/courses-and-subjects-in-english',
        ],
      },
      {
        questionEn: 'Which engineering and business schools belong to Polytechnic University of Lisbon?',
        answerEn:
          'IPL’s constituent schools include ISEL (Lisbon School of Engineering) and ISCAL (Lisbon Accounting and Business School) alongside ESCS, ESELx, ESSL, ESML, and ESTC.',
        sourceUrls: [
          'https://www.upl.pt/en/about-us/presentation',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'polytechnic-university-of-lisbon',
      'university-of-lisbon',
      'iscte-university-institute-of-lisbon',
      'university-of-coimbra',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-portugal-complete-guide',
      'iscte-university-institute-of-lisbon-admission-guide',
      'do-you-need-to-learn-the-local-language-to-study-in-europe',
    ],
    sources: [
      { label: 'Presentation & Eight Schools — Polytechnic University of Lisbon', url: 'https://www.upl.pt/en/about-us/presentation' },
      { label: 'Courses and Subjects Taught in English — Polytechnic University of Lisbon', url: 'https://www.upl.pt/en/study/courses-and-subjects-in-english' },
      { label: 'DGES — Portuguese Directorate-General for Higher Education', url: 'https://www.dges.gov.pt/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Polytechnic University of Lisbon admission guide',
      'IPL Politecnico de Lisboa ISEL ISCAL ESCS',
      'apply IPL Lisbon International Student Statute',
    ],
    tags: ['europe-admissions', 'more-european-study-countries', 'europe-universities'],
  },
  {
    slug: 'brno-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Brno University of Technology (BUT) Admission Guide',
    descriptionEn:
      'How to apply to Brno University of Technology (BUT) in Moravia: Fine Arts, Business, Chemistry, Architecture, IT & Engineering faculties, Admission Office nostrification, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Brno campus network', value: 'Public Moravian institute of technology in Brno (BUT)' },
      { label: 'Eight BUT faculties', value: 'Fine Arts, Business & Management, Chemistry, Architecture, IT, Civil, Mechanical, Electrical' },
      { label: 'Statutory fee rule', value: 'Czech-taught tracks free of statutory tuition; English tracks charge fees' },
      { label: 'Applicant guidance', value: 'Online faculty e-application + BUT Admission Office nostrification help' },
    ],
    sections: [
      {
        headingEn: 'Engineering, IT, chemistry, architecture, business & fine arts in Brno',
        bodyEn:
          'Brno University of Technology (BUT) brings together eight faculties in southern Moravia: Civil Engineering, Mechanical Engineering, Electrical Engineering and Communication, Architecture, Chemistry, Business and Management, Fine Arts, and Information Technology.\n\nUnder Czech law, BUT delivers Czech-language study programmes free of statutory tuition while charging programme fees for Bachelor’s, Master’s, and doctoral degree studies taught in English.',
        sourceUrls: [
          'https://www.vut.cz/en/but/structure',
          'https://www.vut.cz/en/study-options/degree-studies-en',
        ],
      },
      {
        headingEn: 'Filing e-applications & working with BUT’s Admission Office',
        bodyEn:
          'Candidates submit an online e-application directly to one of BUT’s eight Brno faculties, while BUT’s central Admission Office guides international entrants through prior-diploma recognition (nostrification) and Czech pre-arrival formalities.',
        sourceUrls: [
          'https://www.vut.cz/en/study-options/degree-studies-en',
          'https://www.vut.cz/en/students/admission-office',
        ],
      },
      {
        headingEn: 'Czech & Slovak applicants on tuition-free Czech-taught degrees',
        audience: 'domestic',
        bodyEn:
          'Czech and Slovak applicants file online e-applications with their target BUT faculty to compete for statutory tuition-free Czech-medium seats across engineering, IT, chemistry, business, architecture, and fine arts.',
        sourceUrls: [
          'https://www.vut.cz/en/students/admission-office',
        ],
      },
      {
        headingEn: 'Nostrification, English-track fees & Brno student residence steps',
        audience: 'international',
        bodyEn:
          'International applicants choose an English-taught degree in BUT’s catalogue, complete the faculty’s online assessment and language verification, and arrange foreign-education recognition (nostrification) with guidance from BUT’s Admission Office.\n\nConfirm current English-programme tuition schedules and Czech student visa / long-term residence rules before applying; faculty deadlines and consular policies change regularly — verify on vut.cz and official Czech diplomatic portals.',
        sourceUrls: [
          'https://www.vut.cz/en/study-options/degree-studies-en',
          'https://www.vut.cz/en/students/admission-office',
          'https://ipc.gov.cz/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Brno University of Technology cover non-engineering fields like Art or Business?',
        answerEn:
          'Yes. Alongside Civil, Mechanical, Electrical, Chemical, and IT engineering, BUT includes a Faculty of Architecture, a Faculty of Business and Management, and a Faculty of Fine Arts.',
        sourceUrls: [
          'https://www.vut.cz/en/but/structure',
        ],
      },
      {
        questionEn: 'How do tuition rules differ between Czech-taught and English-taught study at BUT?',
        answerEn:
          'Czech-language programmes at BUT carry no statutory tuition fee under Czech public university law, whereas degree programmes delivered in English charge annual tuition set by each faculty.',
        sourceUrls: [
          'https://www.vut.cz/en/study-options/degree-studies-en',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'brno-university-of-technology',
      'masaryk-university',
      'czech-technical-university-in-prague',
      'mendel-university-in-brno',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-czech-republic-complete-guide',
      'czech-technical-university-in-prague-admission-guide',
      'engineering-courses-in-europe-for-international-students',
    ],
    sources: [
      { label: 'Organization Structure & Eight Faculties — Brno University of Technology', url: 'https://www.vut.cz/en/but/structure' },
      { label: 'Degree Studies in English (BSc, MSc & PhD) — BUT', url: 'https://www.vut.cz/en/study-options/degree-studies-en' },
      { label: 'Admission Office & International Procedures — BUT', url: 'https://www.vut.cz/en/students/admission-office' },
      { label: 'Official Information Portal for Foreigners — Czech Ministry of the Interior', url: 'https://ipc.gov.cz/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Brno University of Technology admission guide',
      'VUT Brno FIT FEEC FME English degrees',
      'apply BUT Brno Czechia international',
    ],
    tags: ['europe-admissions', 'studying-engineering-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'mendel-university-in-brno-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Mendel University in Brno (MENDELU) Admission Guide',
    descriptionEn:
      'Applying to Mendel University in Brno (MENDELU) in Brno & Lednice, Czechia: five AgriSciences, Forestry/Wood, Horticulture, Business & Regional Development faculties, and nostrification.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Brno & Lednice campuses', value: 'Public life, forestry, horticulture & economics university (founded 1919)' },
      { label: 'Five MENDELU faculties', value: 'AgriSciences; Forestry & Wood Tech; Business & Economics; Horticulture; Regional Dev' },
      { label: 'Degree cycles', value: 'Bachelor’s (Bc.), Master’s (Ing. / Ing. arch.) & Doctoral (Ph.D.)' },
      { label: 'Foreign credential step', value: 'Institutional MENDELU recognition vs general Czech nostrification' },
    ],
    sections: [
      {
        headingEn: 'Five life-science, forestry, horticulture & economics faculties since 1919',
        bodyEn:
          'Established in 1919 in Brno — with its Faculty of Horticulture located in the UNESCO cultural landscape of Lednice — Mendel University in Brno (MENDELU) comprises five faculties: AgriSciences, Forestry and Wood Technology, Business and Economics, Horticulture, and Regional Development and International Studies.\n\nMENDELU awards Bc., Ing. / Ing. arch., and Ph.D. degrees: Czech-language programmes carry no statutory tuition upon passing Czech-language entrance requirements, while accredited English-taught programmes are offered across all three cycles on a fee-paying basis.',
        sourceUrls: [
          'https://mendelu.cz/en/about-the-uni/',
          'https://mendelu.cz/en/admissions/study-at-mendelu/',
          'https://mendelu.cz/en/admissions/degree-programmes/',
        ],
      },
      {
        headingEn: 'Faculty applications & MENDELU institutional diploma verification',
        bodyEn:
          'Prospective students submit online applications directly to their chosen MENDELU faculty and complete online subject/English interviews or entrance tests. Because MENDELU holds institutional accreditation, international applicants can complete admission-specific internal evaluation of foreign secondary or bachelor’s diplomas directly through MENDELU (or submit general Czech nostrification).',
        sourceUrls: [
          'https://mendelu.cz/en/admissions/degree-programmes/',
          'https://mendelu.cz/en/admissions/recognition-of-foreign-education/',
        ],
      },
      {
        headingEn: 'Czech-taught admission & Czech-language entrance verification',
        audience: 'domestic',
        bodyEn:
          'Czech, Slovak, and international candidates who document required Czech-language competence and pass faculty entrance requirements study Czech-taught Bc., Ing., and Ph.D. tracks free of statutory public tuition.',
        sourceUrls: [
          'https://mendelu.cz/en/admissions/degree-programmes/',
        ],
      },
      {
        headingEn: 'English-track fees, internal credential check & Czech study visas',
        audience: 'international',
        bodyEn:
          'International applicants to English-taught AgriSciences, Forestry, Landscape/Horticulture, Informatics/Economics, or International Territorial Studies tracks apply ahead of spring visa deadlines, submit legalised/apostilled transcripts for MENDELU’s recognition check, and verify B2 English proficiency.\n\nNon-EU/EEA admittees apply for a Czech long-term study visa or residence permit at a Czech embassy after tuition deposit and dormitory/accommodation confirmation. Fee schedules, internal recognition fees, and Czech immigration rules change annually — verify all details on mendelu.cz and official Czech consular sites before applying.',
        sourceUrls: [
          'https://mendelu.cz/en/admissions/degree-programmes/',
          'https://mendelu.cz/en/admissions/recognition-of-foreign-education/',
          'https://ipc.gov.cz/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is MENDELU’s Faculty of Horticulture located?',
        answerEn:
          'While four MENDELU faculties sit on the main Černá Pole campus in Brno, the Faculty of Horticulture operates on its dedicated campus in Lednice in southern Moravia.',
        sourceUrls: [
          'https://mendelu.cz/en/about-the-uni/',
          'https://mendelu.cz/en/admissions/study-at-mendelu/',
        ],
      },
      {
        questionEn: 'How is foreign prior education recognised for admission to MENDELU?',
        answerEn:
          'Applicants with foreign diplomas can use either general Czech nostrification or MENDELU’s own institutional verification of foreign secondary or university education valid specifically for MENDELU admission.',
        sourceUrls: [
          'https://mendelu.cz/en/admissions/recognition-of-foreign-education/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'mendel-university-in-brno',
      'masaryk-university',
      'brno-university-of-technology',
      'wageningen-university',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-czech-republic-complete-guide',
      'masaryk-university-admission-guide',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'About MENDELU (Established 1919; 5 Faculties)', url: 'https://mendelu.cz/en/about-the-uni/' },
      { label: 'Faculties & Study at MENDELU', url: 'https://mendelu.cz/en/admissions/study-at-mendelu/' },
      { label: 'Degree Programmes & Tuition Rules — MENDELU', url: 'https://mendelu.cz/en/admissions/degree-programmes/' },
      { label: 'Recognition of Foreign Education (Nostrification) — MENDELU', url: 'https://mendelu.cz/en/admissions/recognition-of-foreign-education/' },
      { label: 'Official Information Portal for Foreigners — Czech Ministry of the Interior', url: 'https://ipc.gov.cz/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Mendel University in Brno admission guide',
      'MENDELU Brno AgriSciences Forestry Business English',
      'MENDELU foreign education recognition Czechia',
    ],
    tags: ['europe-admissions', 'studying-natural-sciences-and-maths-in-europe', 'more-european-study-countries'],
  },
];
