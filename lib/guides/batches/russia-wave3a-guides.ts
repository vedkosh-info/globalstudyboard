import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3A — Close-Out Dedicated Admission Guides for Russia & CIS (14 guides)
// (Completes 38/42 = 90.5% guided in russia; ETU LETI, SDU, TUIT timed out 000 & KNU no EN)
// Carefully aligned with every College record's englishTaught + instructionNote!
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const RUSSIA_WAVE3A_GUIDES: Guide[] = [
  // ─────────────────────────── Russia (3) ───────────────────────────
  {
    slug: 'moscow-polytechnic-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Moscow Polytechnic University Admission Guide',
    descriptionEn:
      'Applying to Moscow Polytechnic University (1865 roots): Transport, IT, Chemical Tech & Favorsky Book Art faculties, Russian-medium rules & Preparatory year.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Transport, engineering & Favorsky graphic-arts faculties in Moscow',
        bodyEn:
          'Tracing its origins to 1865 in Moscow, Moscow Polytechnic University delivers project-based Bachelor’s, five-year Specialist, Master’s, and Postgraduate degrees primarily in **Russian** across Information Technologies, Mechanical Engineering, Transport (automotive & rail), Chemical Technology & Biotechnology, Urban Studies, Economics & Management, Publishing & Journalism, Graphic Printing, and the Favorsky Institute of Graphics and Book Art.',
        sourceUrls: [
          'https://mospolytech.ru/en/about-university/history/',
          'https://mospolytech.ru/en/postupayushchim/programmy-obucheniya/',
        ],
      },
      {
        headingEn: 'Russian domestic entry: Personal Account, EGE & internal exams',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants submit documents through the Moscow Polytech online Personal Account (`pravila-priema`) for state-funded budget or fee-paying places, competing on Unified State Examination (EGE) subject scores or university creative/vocational entrance tests.',
        sourceUrls: ['https://mospolytech.ru/en/postupayushchim/priem-v-universitet/pravila-priema/'],
      },
      {
        headingEn: 'Foreign applicants: Preparatory Russian year, legalization & visas',
        audience: 'international',
        bodyEn:
          'Because Moscow Polytech’s degree programmes are taught primarily in Russian, foreign students without Russian fluency first enrol in its one-year **Preparatory Department** (`Podfak`) before sitting Moscow Polytech entrance tests for state-quota or commercial degree seats.\n\nApplicants submit notarized Russian translations of passports and transcripts, apostille or consular legalization, and foreign-education recognition (nostrification) where required to the Department for Work with Foreign Students to obtain a study visa invitation. Rules change frequently — verify current migration and admission deadlines on `mospolytech.ru` and official Russian government portals before acting.',
        sourceUrls: ['https://mospolytech.ru/en/postupayushchim/inostrannim-abiturientam/'],
      },
    ],
    faqs: [
      {
        questionEn: 'In which language are degrees taught at Moscow Polytechnic University?',
        answerEn:
          'Moscow Polytechnic University delivers its Bachelor’s, Specialist, Master’s, and Postgraduate programmes primarily in Russian and operates a Preparatory Department teaching Russian to incoming international students.',
        sourceUrls: ['https://mospolytech.ru/en/postupayushchim/inostrannim-abiturientam/'],
      },
      {
        questionEn: 'What document legalization steps apply to foreign credentials at Moscow Polytech?',
        answerEn:
          'Unless covered by a bilateral recognition treaty with Russia, foreign school/degree certificates require apostille or consular legalization, notarized Russian translation, and recognition (nostrification) where applicable.',
        sourceUrls: ['https://mospolytech.ru/en/postupayushchim/inostrannim-abiturientam/'],
      },
    ],
    relatedExamSlugs: ['torfl'],
    relatedCollegeSlugs: ['moscow-polytechnic-university', 'moscow-institute-of-physics-and-technology', 'rudn-university'],
    relatedGuideSlugs: [
      'russia-domestic-university-admission-ege-and-gosuslugi-guide',
      'what-the-preparatory-faculty-teaches-russia-cis',
    ],
    sources: [
      { label: 'History (1865) — Moscow Polytechnic University', url: 'https://mospolytech.ru/en/about-university/history/' },
      { label: 'Faculties & Educational Programmes — Moscow Polytech', url: 'https://mospolytech.ru/en/postupayushchim/programmy-obucheniya/' },
      { label: 'Admission Rules — Moscow Polytechnic University', url: 'https://mospolytech.ru/en/postupayushchim/priem-v-universitet/pravila-priema/' },
      { label: 'Admission for Foreign Applicants — Moscow Polytech', url: 'https://mospolytech.ru/en/postupayushchim/inostrannim-abiturientam/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Moscow Polytechnic University admission', 'Moscow Polytech Transport IT Favorsky', 'Mospolytech Preparatory Department', 'study engineering Moscow'],
    tags: ['russia-cis-admissions', 'russia-cis-universities'],
  },
  {
    slug: 'privolzhsky-research-medical-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Privolzhsky Research Medical University (PRMU) Guide',
    descriptionEn:
      'Step-by-step guide to Privolzhsky Research Medical University in Nizhny Novgorod (1920): General Medicine, Dentistry, Pharmacy, Foundation year & exams.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Clinical faculties & trauma/pediatric clinics in Nizhny Novgorod (1920)',
        bodyEn:
          'Established in 1920 on the Volga confluence in Nizhny Novgorod, Privolzhsky Research Medical University (PRMU / PIMUNN) trains clinicians across General Medicine, Pediatrics, Dentistry, Preventive Medicine, Pharmacy, Clinical Residency (**Ordinatura**), Master’s, and PhD tracks alongside its Faculty of International Medical Education.',
        sourceUrls: [
          'https://pimunn.ru/en/university/history/',
          'https://pimunn.ru/en/faculties/',
        ],
      },
      {
        headingEn: 'Russian domestic entry across Specialist, Residency & PhD tracks',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates apply to PRMU’s five- and six-year Specialist clinical faculties on Unified State Examination (EGE) Chemistry, Biology, and Russian scores (or college-graduate medical exams), and progress into Residency or Aspirantura.',
        sourceUrls: ['https://pimunn.ru/en/faculties/'],
      },
      {
        headingEn: 'Foreign applicant account, online/offline exams & Foundation year',
        audience: 'international',
        bodyEn:
          'International applicants register in the **PRMU Personal Applicant Account**, upload notarized Russian translations of their passport and secondary transcripts, apostille/consular legalization, credential recognition where required, and a medical certificate, and sit PRMU’s online or in-person entrance exams (or join PRMU’s one-year Foundation Preparatory Course in Russian, Chemistry, Biology, and Physics).\n\nStudents seeking licensure in their home country must also satisfy home-regulator rules prior to enrolment (e.g., NEET-UG for Indian nationals under NMC rules). Rules change frequently — verify visa invitation and health-regulator rules on **pimunn.ru** and official government portals before acting.',
        sourceUrls: [
          'https://pimunn.ru/en/admissions/foreign-applicants/',
          'https://pimunn.ru/en/foundation-preparatory-course/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What subjects are taught in PRMU Nizhny Novgorod’s 1-year Foundation course?',
        answerEn:
          'PRMU’s pre-medical Foundation (preparatory) programme teaches Russian language alongside Chemistry, Biology, and Physics.',
        sourceUrls: ['https://pimunn.ru/en/foundation-preparatory-course/'],
      },
      {
        questionEn: 'Which clinical Specialist faculties exist at Privolzhsky Research Medical University?',
        answerEn:
          'PRMU’s core clinical faculties cover General Medicine, Pediatrics, Dentistry, Preventive Medicine, and Pharmacy.',
        sourceUrls: ['https://pimunn.ru/en/faculties/'],
      },
    ],
    relatedExamSlugs: ['torfl'],
    relatedCollegeSlugs: ['privolzhsky-research-medical-university', 'nnstu-alekseev', 'minin-university', 'kazan-federal-university'],
    relatedGuideSlugs: [
      'nnstu-alekseev-nizhny-novgorod-admission-guide',
      'minin-university-nizhny-novgorod-admission-guide',
      'sechenov-university-admission-guide',
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'History (1920) — Privolzhsky Research Medical University', url: 'https://pimunn.ru/en/university/history/' },
      { label: 'Faculties — Privolzhsky Research Medical University', url: 'https://pimunn.ru/en/faculties/' },
      { label: 'Foreign Applicants Guide — PRMU Nizhny Novgorod', url: 'https://pimunn.ru/en/admissions/foreign-applicants/' },
      { label: '1-Year Online Foundation Course — PRMU', url: 'https://pimunn.ru/en/foundation-preparatory-course/' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-07',
    keywords: ['PRMU Nizhny Novgorod admission', 'Privolzhsky Research Medical University MBBS', 'PIMUNN Dentistry Foundation', 'study medicine Nizhny Novgorod'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'russia-cis-universities'],
  },
  {
    slug: 'north-western-state-medical-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'NWSMU Mechnikov Saint Petersburg Admission Guide (EMI)',
    descriptionEn:
      'Joining North-Western State Medical University named after I. I. Mechnikov in Saint Petersburg: EMI General Medicine, 3 online tests, Preparatory & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ministry of Health clinical university in Saint Petersburg (Mechnikov)',
        bodyEn:
          'Formed in 2011 in Saint Petersburg under the Ministry of Health of the Russian Federation through the merger of the Saint Petersburg Medical Academy of Postgraduate Studies and the Mechnikov State Medical Academy, NWSMU named after I. I. Mechnikov operates Russian-medium medical faculties alongside a dedicated **English Medium Instruction (EMI)** six-year Specialist programme in General Medicine and pre-university preparatory courses.',
        sourceUrls: [
          'https://szgmu.ru/eng/m/534/',
          'https://szgmu.ru/eng/s/171/',
          'https://szgmu.ru/eng/m/523/',
        ],
      },
      {
        headingEn: 'Russian-medium domestic admission in Saint Petersburg',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants submit Unified State Examination (EGE) or medical-college entrance results directly to the NWSMU Admissions Department in Saint Petersburg.',
        sourceUrls: ['https://szgmu.ru/eng/s/171/'],
      },
      {
        headingEn: 'Three 100-point online tests (EMI), Preparatory year & visa steps',
        audience: 'international',
        bodyEn:
          'International applicants targeting the **EMI General Medicine** Specialist track submit notarized Russian translations and legalized secondary transcripts to the NWSMU Admissions Department, sit **three online entrance tests in English, Chemistry, and Biology** (each graded on a 100-point scale), sign the study contract upon selection, and request a Russian study visa invitation — whereas foreign applicants choosing Russian-medium medical tracks can prepare first in NWSMU’s **Preparatory Department** (`szgmu.ru/eng/m/523/`).\n\nRules change frequently — verify your home medical council’s eligibility prerequisites (such as NEET-UG for Indian citizens) and official Russian visa rules before acting.',
        sourceUrls: [
          'https://szgmu.ru/eng/s/171/',
          'https://szgmu.ru/eng/m/523/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance tests are required for NWSMU Mechnikov’s English-medium General Medicine?',
        answerEn:
          'Applicants sit three online 100-point entrance tests conducted by NWSMU in English, Chemistry, and Biology.',
        sourceUrls: ['https://szgmu.ru/eng/s/171/'],
      },
      {
        questionEn: 'Does NWSMU Mechnikov offer a Preparatory Russian course?',
        answerEn:
          'Yes. NWSMU runs dedicated preparatory programmes in Saint Petersburg for international applicants preparing for Russian-medium medical study.',
        sourceUrls: ['https://szgmu.ru/eng/m/523/'],
      },
    ],
    relatedExamSlugs: ['torfl'],
    relatedCollegeSlugs: ['north-western-state-medical-university', 'saint-petersburg-state-university', 'sechenov-university'],
    relatedGuideSlugs: [
      'sechenov-university-admission-guide',
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'About NWSMU named after I. I. Mechnikov (2011)', url: 'https://szgmu.ru/eng/m/534/' },
      { label: 'Specialist General Medicine (EMI) & Online Tests — NWSMU', url: 'https://szgmu.ru/eng/s/171/' },
      { label: 'Preparatory Programmes — NWSMU Saint Petersburg', url: 'https://szgmu.ru/eng/m/523/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NWSMU Mechnikov admission', 'SZGMU Saint Petersburg EMI General Medicine', 'Mechnikov Medical University Russia', 'NWSMU entrance tests'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'russia-cis-universities'],
  },

  // ─────────────────────────── Kazakhstan (3) ───────────────────────────
  {
    slug: 'almaty-management-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Almaty Management University (AlmaU) Admission Guide',
    descriptionEn:
      'Applying to Almaty Management University (AlmaU, est. 1989) in Kazakhstan: Platonus registration, Management/IT/Law/Media schools, UNT & MBA/DBA/PhD.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Entrepreneurial schools & Graduate School of Business in Almaty (1989)',
        bodyEn:
          'Founded in 1989 in Almaty as one of Kazakhstan’s earliest business schools, Almaty Management University (AlmaU) spans Management, Digital Technologies & Economics, Law, the Sharmanov School of Health Sciences, Media & Film, Entrepreneurship, Hospitality & Tourism, Social Sciences & Transformative Humanities, and its Graduate School of Business (MBA & DBA), supported by dedicated language departments.',
        sourceUrls: [
          'https://almau.edu.kz/en/our-history/',
          'https://almau.edu.kz/en/higher-education-bachelor-s-degree/',
        ],
      },
      {
        headingEn: 'Kazakhstani domestic admission via UNT & Platonus',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers register in AlmaU’s **Platonus** system via the Admissions Committee using Kazakhstan Unified National Testing (UNT) certificates for state grants or fee-paying Bachelor’s places, while Master’s (scientific-pedagogical & profile) and PhD candidates sit national graduate tests and interviews.',
        sourceUrls: [
          'https://almau.edu.kz/en/admissions-committee/',
          'https://almau.edu.kz/en/master-s-degree/',
        ],
      },
      {
        headingEn: 'Virtual Admissions Committee for international Bachelor’s, MBA & PhD',
        audience: 'international',
        bodyEn:
          'Foreign citizens confirm available instruction languages for their target programme, complete interview/admission screening, and register in Platonus through AlmaU’s Virtual Admissions Committee (`almau.edu.kz/en/admissions-committee/`), submitting notarized transcripts and passport documentation to obtain a Kazakhstan Category C9 student visa invitation. Rules change frequently — confirm current visa and credential-recognition rules on `almau.edu.kz` and `gov.kz` before acting.',
        sourceUrls: [
          'https://almau.edu.kz/en/admissions-committee/',
          'https://almau.edu.kz/en/higher-education-bachelor-s-degree/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which online system manages applicant registration at AlmaU in Almaty?',
        answerEn:
          'AlmaU processes applicant registration and document uploads through the Platonus portal coordinated by the AlmaU Admissions Committee.',
        sourceUrls: ['https://almau.edu.kz/en/admissions-committee/'],
      },
      {
        questionEn: 'What postgraduate and executive degrees are offered at AlmaU?',
        answerEn:
          'Beyond Bachelor’s degrees, AlmaU offers scientific-pedagogical and profile Master’s degrees, MBA, DBA, and PhD programmes.',
        sourceUrls: ['https://almau.edu.kz/en/master-s-degree/'],
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan'],
    relatedCollegeSlugs: ['almaty-management-university', 'nazarbayev-university', 'al-farabi-kazakh-national-university'],
    relatedGuideSlugs: [
      'al-farabi-kazakh-national-university-admission-guide',
      'kazakhstan-unt-and-direct-admission-routes-explained',
    ],
    sources: [
      { label: 'Our History (1989) — Almaty Management University', url: 'https://almau.edu.kz/en/our-history/' },
      { label: 'Admissions Committee & Platonus — AlmaU', url: 'https://almau.edu.kz/en/admissions-committee/' },
      { label: 'Bachelor’s Degree Programmes — AlmaU', url: 'https://almau.edu.kz/en/higher-education-bachelor-s-degree/' },
      { label: 'Master’s Degree Programmes — AlmaU', url: 'https://almau.edu.kz/en/master-s-degree/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AlmaU Almaty admission', 'Almaty Management University MBA Platonus', 'study business Kazakhstan', 'AlmaU Bachelor'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'astana-medical-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Astana Medical University Admission Guide (Kazakhstan)',
    descriptionEn:
      'Step-by-step guide to Astana Medical University (est. 1964) in Kazakhstan’s capital: General Medicine, Dentistry, Pharmacy, Nursing, UNT & international rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Capital-city Ministry of Health university in Astana (1964)',
        bodyEn:
          'Established in 1964 in Kazakhstan’s capital Astana under the Ministry of Health of the Republic of Kazakhstan, Astana Medical University (AMU) operates a three-tier clinical education model spanning Bachelor’s & continuous integrated Medicine/Dentistry tracks, Master’s (Public Health, Healthcare Management), Clinical Residency, and PhD across General Medicine, Dentistry, Pharmacy, Nursing, Preventive Care, and Clinical Psychology.',
        sourceUrls: [
          'https://amu.edu.kz/en/about-university/',
          'https://amu.edu.kz/en/postupayushchim/abiturientam/obrazovatelnye-programmy/',
          'https://amu.edu.kz/en/about-university/Accreditation/',
        ],
      },
      {
        headingEn: 'Domestic Kazakhstani healthcare admission (UNT + psychometric)',
        audience: 'domestic',
        bodyEn:
          'Kazakhstani citizens apply for state grants or fee-based seats using Unified National Testing (UNT) Chemistry/Biology scores alongside the mandatory healthcare psychometric assessment.',
        sourceUrls: ['https://amu.edu.kz/en/postupayushchim/abiturientam/obrazovatelnye-programmy/'],
      },
      {
        headingEn: 'International eligibility, instruction languages & C9 visas',
        audience: 'international',
        bodyEn:
          'Astana Medical University’s institutional profile serves Kazakh- and Russian-medium departments alongside designated international cohorts — prospective overseas students must confirm active English-taught intake availability, secondary Chemistry/Biology equivalence (nostrification), and admission interviews directly with AMU prior to paying any fees.\n\nApplicants planning medical licensure outside Kazakhstan must meet home-country rules (such as NEET-UG for Indian citizens) and obtain a Kazakhstan Category C9 student visa. Verify rules on `amu.edu.kz` and official government portals before acting.',
        sourceUrls: [
          'https://amu.edu.kz/en/about-university/',
          'https://amu.edu.kz/en/about-university/Accreditation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which health professions are taught at Astana Medical University?',
        answerEn:
          'AMU’s educational programmes cover General Medicine, Dentistry, Pharmacy, Nursing, Public Health, Medical & Preventive Care, Clinical Psychology, Residency, and PhD tracks.',
        sourceUrls: ['https://amu.edu.kz/en/postupayushchim/abiturientam/obrazovatelnye-programmy/'],
      },
      {
        questionEn: 'Does Astana Medical University hold Kazakhstan Ministry of Health accreditation?',
        answerEn:
          'Yes. AMU operates under the Ministry of Health of the Republic of Kazakhstan with institutional and specialized programme accreditation.',
        sourceUrls: ['https://amu.edu.kz/en/about-university/Accreditation/'],
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan'],
    relatedCollegeSlugs: ['astana-medical-university', 'kazakh-national-medical-university', 'nazarbayev-university'],
    relatedGuideSlugs: [
      'kazakh-national-medical-university-admission-guide',
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'About Astana Medical University (1964)', url: 'https://amu.edu.kz/en/about-university/' },
      { label: 'Educational Programmes — Astana Medical University', url: 'https://amu.edu.kz/en/postupayushchim/abiturientam/obrazovatelnye-programmy/' },
      { label: 'Institutional & Specialized Accreditation — AMU', url: 'https://amu.edu.kz/en/about-university/Accreditation/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Astana Medical University admission', 'AMU Astana General Medicine Dentistry', 'study medicine Kazakhstan Astana', 'AMU accreditation'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'semey-medical-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Semey Medical University Admission Guide (Kazakhstan)',
    descriptionEn:
      'Applying to Semey Medical University in eastern Kazakhstan (opened 1953): Medicine, Public Health, Medical Foundation, Residency/PhD & international admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Eastern Kazakhstan clinical & teaching hospital network (1953)',
        bodyEn:
          'Opened in 1953 in Semey (Abai Region, with clinical branches in Pavlodar and Ust-Kamenogorsk), Semey Medical University (SMU) trains doctors, dentists, nurses, pharmacists, and public-health specialists across Kazakh, Russian, and international undergraduate medical cohorts, plus Clinical Residency and PhD dissertation specialties.',
        sourceUrls: [
          'https://smu.edu.kz/en/about-us/history/',
          'https://smu.edu.kz/en/about-us/',
        ],
      },
      {
        headingEn: 'Kazakhstan domestic UNT rules, Medical Foundation & Master’s',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply under Republic of Kazakhstan higher-education rules (`smu.edu.kz/en/admission/admission-rules/`) using UNT Chemistry/Biology scores and psychometric testing (with a Medical Foundation track also published), while Master’s candidates choose between scientific-pedagogical and profile healthcare tracks.',
        sourceUrls: [
          'https://smu.edu.kz/en/admission/admission-rules/',
          'https://smu.edu.kz/en/education-level/master-s-degree/',
        ],
      },
      {
        headingEn: 'International undergraduate medical pathway & visa verification',
        audience: 'international',
        bodyEn:
          'International school-leavers apply directly through Semey Medical University’s international undergraduate pathway (`bachelor-s-degree-for-international-students`), submitting translated secondary Chemistry/Biology transcripts, credential recognition documents, and Admission Committee interview clearance.\n\nConfirm active English-medium vs Russian/Kazakh instruction terms, home-regulator prerequisites (such as NEET-UG for Indian citizens), and Kazakhstan C9 visa rules on `smu.edu.kz` and `gov.kz` before acting.',
        sourceUrls: ['https://smu.edu.kz/en/education-level/bachelor-s-degree-for-international-students/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Where does Semey Medical University publish international undergraduate admission details?',
        answerEn:
          'SMU publishes dedicated guidance for foreign applicants on `smu.edu.kz/en/education-level/bachelor-s-degree-for-international-students/` alongside its Admission Rules page.',
        sourceUrls: ['https://smu.edu.kz/en/education-level/bachelor-s-degree-for-international-students/'],
      },
      {
        questionEn: 'What Master’s profiles are offered at Semey Medical University?',
        answerEn:
          'SMU’s Admission Committee admits graduates to both two-year scientific-pedagogical Master’s and profile Master’s programmes alongside Clinical Residency and PhD tracks.',
        sourceUrls: ['https://smu.edu.kz/en/education-level/master-s-degree/'],
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan'],
    relatedCollegeSlugs: ['semey-medical-university', 'astana-medical-university', 'kazakh-national-medical-university'],
    relatedGuideSlugs: [
      'kazakh-national-medical-university-admission-guide',
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'History (1953) — Semey Medical University', url: 'https://smu.edu.kz/en/about-us/history/' },
      { label: 'About SMU & Specialties — Semey Medical University', url: 'https://smu.edu.kz/en/about-us/' },
      { label: 'Admission Rules — Semey Medical University', url: 'https://smu.edu.kz/en/admission/admission-rules/' },
      { label: 'International Undergraduate Pathway — Semey Medical University', url: 'https://smu.edu.kz/en/education-level/bachelor-s-degree-for-international-students/' },
      { label: 'Master’s Degree Tracks — Semey Medical University', url: 'https://smu.edu.kz/en/education-level/master-s-degree/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Semey Medical University admission', 'SMU Semey Kazakhstan MBBS', 'Semey State Medical University international', 'SMU Kazakhstan'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'cis-universities-by-country-in-depth'],
  },

  // ─────────────────────────── Uzbekistan (4) ───────────────────────────
  {
    slug: 'turin-polytechnic-university-in-tashkent-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Turin Polytechnic University in Tashkent (TTPU) Guide',
    descriptionEn:
      'Joining Turin Polytechnic University in Tashkent (Politecnico di Torino branch, 2009): Italian-track & Uzbek-track BSc, English-taught MSc & PoliTo exchange.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Politecnico di Torino engineering branch in Tashkent (2009)',
        bodyEn:
          'Established in 2009 in Tashkent by Presidential Decree in partnership with Italy’s **Politecnico di Torino**, Turin Polytechnic University in Tashkent (TTPU) teaches Computer Engineering, Mechanical Engineering, Industrial Manufacturing Technologies, and Architecture & Civil Engineering — offering **Italian-track** (English/PoliTo-aligned) and **Uzbek-track** BSc curricula plus an **English-taught MSc**.',
        sourceUrls: [
          'https://turin.uz/about-ttpu/',
          'https://turin.uz/undergraduate-bachelor/',
          'https://turin.uz/master-graduate/',
        ],
      },
      {
        headingEn: 'TTPU undergraduate entrance exams & track selection',
        bodyEn:
          'Undergraduate applicants (domestic and international) apply directly to TTPU and sit the university’s entrance examinations depending on whether they select the Politecnico di Torino-modelled **Italian-track** BSc or the **Uzbek-track** BSc in Computer, Mechanical, Industrial Manufacturing, or Civil/Architectural Engineering.',
        sourceUrls: [
          'https://turin.uz/undergraduate-bachelor/',
          'https://turin.uz/international-students/',
        ],
      },
      {
        headingEn: 'English-taught MSc (with PoliTo mobility), PhD & international entry',
        bodyEn:
          'Graduate engineers apply to TTPU’s **English-taught Master of Science** (which includes structured two-semester exchange mobility opportunities at Politecnico di Torino in Italy) or apply for basic doctoral (PhD) research requiring a Master’s diploma, published work, and an entrance exam/interview.\n\nInternational applicants coordinate admission and Uzbekistan student-visa support via `turin.uz/international-students/`. Rules change frequently — verify current test dates, language requirements, and visa rules on `turin.uz` and official Uzbek portals before acting.',
        sourceUrls: [
          'https://turin.uz/master-graduate/',
          'https://turin.uz/international-students/',
          'https://turin.uz/phd/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Italian university awards/models degrees at TTPU in Tashkent?',
        answerEn:
          'TTPU operates in academic partnership with Politecnico di Torino (Italy), offering Italian-track BSc engineering degrees and an English-taught MSc with PoliTo exchange options.',
        sourceUrls: [
          'https://turin.uz/about-ttpu/',
          'https://turin.uz/international-students/',
        ],
      },
      {
        questionEn: 'What is required for PhD admission at Turin Polytechnic University in Tashkent?',
        answerEn:
          'Doctoral candidates submit a Master’s (or specialty) diploma, scientific publications, and research outline and complete TTPU’s doctoral entrance assessments/interview.',
        sourceUrls: ['https://turin.uz/phd/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['turin-polytechnic-university-in-tashkent', 'inha-university-in-tashkent', 'westminster-international-university-in-tashkent'],
    relatedGuideSlugs: [
      'inha-university-in-tashkent-admission-guide',
      'uzbekistan-admission-system-and-branch-campus-applications',
    ],
    sources: [
      { label: 'About TTPU (2009 Politecnico di Torino Partnership)', url: 'https://turin.uz/about-ttpu/' },
      { label: 'Undergraduate Italian-Track & Uzbek-Track BSc — TTPU', url: 'https://turin.uz/undergraduate-bachelor/' },
      { label: 'English-Taught Master of Science — TTPU', url: 'https://turin.uz/master-graduate/' },
      { label: 'International Students & PoliTo Mobility — TTPU', url: 'https://turin.uz/international-students/' },
      { label: 'PhD & Doctoral Admissions — TTPU Tashkent', url: 'https://turin.uz/phd/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Turin Polytechnic Tashkent admission', 'TTPU Politecnico di Torino Uzbekistan', 'TTPU English MSc', 'study engineering Tashkent'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'webster-university-in-tashkent-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Webster University in Tashkent Admission Guide (English)',
    descriptionEn:
      'Step-by-step guide to Webster University in Tashkent (2019 US campus): 100% English-taught BA/BS & MBA/MA TESOL/MHA degrees, GPA + IELTS/ESL & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'US-accredited English-medium campus in central Tashkent (2019)',
        bodyEn:
          'Established in 2019 under Uzbekistan Presidential Decree PQ-4245 (Center for the Implementation of Educational Programs of Webster University in Tashkent), the campus teaches **exclusively in English** and awards US Webster University diplomas recognised in Uzbekistan across Computer Science, MIS, Business Administration, Economics, International Relations, Media Studies, Psychology, MBA, MA TESOL, MA Education & Innovation, and Master of Health Administration (MHA).',
        sourceUrls: [
          'https://www.webster.uz/about',
          'https://www.webster.uz/projects/webster',
        ],
      },
      {
        headingEn: 'Direct online GPA + IELTS (or conditional ESL) admission — no DTM test',
        bodyEn:
          'Both Uzbek citizens and international applicants apply **directly online** (`webster.uz/projects/webster/admissions`) without sitting Uzbekistan’s state DTM exam: undergraduate entry evaluates secondary completion transcripts (school/lyceum/college diploma + minimum GPA) and **IELTS Academic** (or equivalent TOEFL/Duolingo, with conditional English as a Second Language placement for slightly lower bands), while MBA/MA/MHA applicants submit a recognised Bachelor’s transcript, CV, and English proficiency.',
        sourceUrls: ['https://www.webster.uz/projects/webster/admissions'],
      },
      {
        headingEn: 'International mobility across Webster campuses & Uzbek student visas',
        audience: 'international',
        bodyEn:
          'Citizens of any country enrol on equal academic terms, gain access to inter-campus study mobility within Webster’s global network, and coordinate Uzbekistan student-visa invitations and temporary residence registration with the Tashkent campus student-services team. Verify active intake deadlines and visa rules on `webster.uz` and official Uzbek portals before acting.',
        sourceUrls: [
          'https://www.webster.uz/about',
          'https://www.webster.uz/projects/webster/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are courses at Webster University in Tashkent taught in English?',
        answerEn:
          'Yes. All undergraduate and graduate courses at Webster University in Tashkent are taught in English and award a US Webster University degree recognised in Uzbekistan.',
        sourceUrls: ['https://www.webster.uz/about'],
      },
      {
        questionEn: 'Can students join Webster Tashkent if their IELTS score is slightly below direct entry?',
        answerEn:
          'Webster Tashkent offers conditional admission with English as a Second Language (ESL) coursework for eligible applicants meeting its conditional English band.',
        sourceUrls: ['https://www.webster.uz/projects/webster/admissions'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['webster-university-in-tashkent', 'westminster-international-university-in-tashkent', 'inha-university-in-tashkent'],
    relatedGuideSlugs: [
      'westminster-international-university-in-tashkent-admission-guide',
      'uzbekistan-admission-system-and-branch-campus-applications',
    ],
    sources: [
      { label: 'About Webster University in Tashkent (2019)', url: 'https://www.webster.uz/about' },
      { label: 'Bachelor’s & Master’s Programmes — Webster Tashkent', url: 'https://www.webster.uz/projects/webster' },
      { label: 'Admission Requirements (GPA, IELTS & ESL) — Webster Tashkent', url: 'https://www.webster.uz/projects/webster/admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Webster University Tashkent admission', 'Webster Uzbekistan MBA Computer Science', 'Webster Tashkent IELTS ESL', 'US university in Tashkent'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'samarkand-state-medical-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Samarkand State Medical University Admission Guide',
    descriptionEn:
      'Applying to Samarkand State Medical University in Uzbekistan (founded 1930): Medicine, Dentistry, Pediatrics, Pharmacy & International Faculty of Medicine.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Central Asia’s 1930 public medical university in Samarkand',
        bodyEn:
          'Founded in 1930 in historic Samarkand, Samarkand State Medical University (SamMU) spans General Medicine, Pediatrics, Dentistry, Pharmacy & Medical Biotechnology, Nursing, Pedagogy & Psychology, Healthcare Management, Postgraduate Residency/Master’s, and its dedicated **International Faculty of Medical Education**.',
        sourceUrls: [
          'https://www.sammu.uz/en/pages/information',
          'https://www.sammu.uz/en/pages/about_international_faculty',
          'https://www.sammu.uz/en/pages/about_postgraduate_faculty',
        ],
      },
      {
        headingEn: 'Uzbekistan domestic medical admission & postgraduate residency',
        audience: 'domestic',
        bodyEn:
          'Citizens of Uzbekistan apply for state-grant and contract places under Uzbekistan’s national medical admission tests across Uzbek- and Russian-medium faculties, and progress into Master’s and Clinical Residency via SamMU’s Faculty of Postgraduate Education.',
        sourceUrls: [
          'https://www.sammu.uz/en/pages/information',
          'https://www.sammu.uz/en/pages/about_postgraduate_faculty',
        ],
      },
      {
        headingEn: 'International Faculty of Medical Education, NEET/licensure & visas',
        audience: 'international',
        bodyEn:
          'Foreign applicants apply directly through SamMU’s **International Faculty of Medical Education** (`about_international_faculty`), submitting secondary Chemistry/Biology transcripts, passport translations, and institutional interview/assessment clearance (confirming English-medium vs Russian-medium cohort placement in writing on the official admission contract).\n\nVerify your home medical regulator’s rules (such as qualifying NEET-UG plus internship/licensing rules for Indian nationals) and Uzbekistan student-visa procedures on official portals before acting.',
        sourceUrls: ['https://www.sammu.uz/en/pages/about_international_faculty'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which unit handles foreign medical students at Samarkand State Medical University?',
        answerEn:
          'SamMU operates a dedicated International Faculty of Medical Education coordinating overseas admissions and clinical rotations in Samarkand.',
        sourceUrls: ['https://www.sammu.uz/en/pages/about_international_faculty'],
      },
      {
        questionEn: 'Does Samarkand State Medical University offer postgraduate clinical training?',
        answerEn:
          'Yes. Its Faculty of Postgraduate Education delivers clinical residency, Master’s specialties, and doctoral medical training.',
        sourceUrls: ['https://www.sammu.uz/en/pages/about_postgraduate_faculty'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['samarkand-state-medical-university', 'bukhara-state-medical-institute', 'national-university-of-uzbekistan'],
    relatedGuideSlugs: [
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
      'uzbekistan-admission-system-and-branch-campus-applications',
    ],
    sources: [
      { label: 'General Information (1930) — Samarkand State Medical University', url: 'https://www.sammu.uz/en/pages/information' },
      { label: 'International Faculty of Medical Education — SamMU', url: 'https://www.sammu.uz/en/pages/about_international_faculty' },
      { label: 'Faculty of Postgraduate Education — SamMU', url: 'https://www.sammu.uz/en/pages/about_postgraduate_faculty' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Samarkand State Medical University admission', 'SamMU International Faculty Medicine', 'MBBS Samarkand Uzbekistan', 'SamMU Dentistry'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'bukhara-state-medical-institute-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Bukhara State Medical Institute (BSMI) Admission Guide',
    descriptionEn:
      'Step-by-step guide to Bukhara State Medical Institute named after Abu Ali ibn Sino (1990): Medicine, Biomedicine, Faculty of International Medicine & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'State-accredited medical institute in Bukhara (established 1990)',
        bodyEn:
          'Established in October 1990 in Bukhara and named after Abu Ali ibn Sino, Bukhara State Medical Institute (BSMI) delivers state-accredited medical, dental, pediatric, biomedical, Master’s, Clinical Residency, and PhD/DSc programmes across its Faculty of Medicine, Faculty of Biomedicine, Faculty of Postgraduate Education, and **Faculty of International Medicine**.',
        sourceUrls: [
          'https://bsmi.uz/en/passport-of-the-institute/',
          'https://bsmi.uz/en/structure-of-faculties-and-departments/',
        ],
      },
      {
        headingEn: 'Uzbekistan domestic entry & Faculty of International Medicine',
        bodyEn:
          'Domestic students enter Uzbek- and Russian-medium clinical streams through Uzbekistan’s national testing schedule, while foreign applicants apply directly through BSMI’s **Faculty of International Medicine** (`bsmi.uz/en/faculty-of-international-medicine/`), confirming instruction language (English-taught international cohorts vs Russian/Uzbek tracks), secondary Chemistry/Biology transcripts, and joint-programme vs single-diploma terms.',
        sourceUrls: [
          'https://bsmi.uz/en/passport-of-the-institute/',
          'https://bsmi.uz/en/faculty-of-international-medicine/',
        ],
      },
      {
        headingEn: 'Home-country medical registration & Uzbekistan study visas',
        audience: 'international',
        bodyEn:
          'International medical applicants must verify duration, clinical internship rules, and prior entrance requirements mandated by their home country’s medical council (such as NEET-UG for Indian citizens under NMC regulations) before signing an enrolment contract, then obtain an Uzbekistan student visa through BSMI’s international office. Rules change frequently — verify on `bsmi.uz` and official government portals before acting.',
        sourceUrls: ['https://bsmi.uz/en/faculty-of-international-medicine/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which BSMI faculty coordinates international medical applicants in Bukhara?',
        answerEn:
          'Bukhara State Medical Institute’s Faculty of International Medicine manages admission, curriculum tracks, and support for overseas medical students.',
        sourceUrls: ['https://bsmi.uz/en/faculty-of-international-medicine/'],
      },
      {
        questionEn: 'What degree levels are accredited at Bukhara State Medical Institute?',
        answerEn:
          'BSMI’s official institute passport covers undergraduate medical/dental degrees, Master’s & clinical residency specialties, and PhD/DSc research degrees.',
        sourceUrls: ['https://bsmi.uz/en/passport-of-the-institute/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['bukhara-state-medical-institute', 'samarkand-state-medical-university', 'national-university-of-uzbekistan'],
    relatedGuideSlugs: [
      'samarkand-state-medical-university-admission-guide',
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
    ],
    sources: [
      { label: 'Passport of the Institute (1990) — Bukhara State Medical Institute', url: 'https://bsmi.uz/en/passport-of-the-institute/' },
      { label: 'Structure of Faculties & Departments — BSMI', url: 'https://bsmi.uz/en/structure-of-faculties-and-departments/' },
      { label: 'Faculty of International Medicine — BSMI Bukhara', url: 'https://bsmi.uz/en/faculty-of-international-medicine/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Bukhara State Medical Institute admission', 'BSMI Abu Ali ibn Sino MBBS', 'Bukhara International Medicine Uzbekistan', 'BSMI Bukhara'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'cis-universities-by-country-in-depth'],
  },

  // ─────────────────────────── Kyrgyzstan (3) ───────────────────────────
  {
    slug: 'american-university-of-central-asia-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'American University of Central Asia (AUCA) Bishkek Guide',
    descriptionEn:
      'Applying to the American University of Central Asia in Bishkek (1993, Bard College US dual degree): English-taught liberal arts BA/BS, AUCA exams, MBA & LLM.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'English-taught liberal arts & Bard College US partnership in Bishkek',
        bodyEn:
          'Founded in 1993 in Bishkek, Kyrgyz Republic, the American University of Central Asia (AUCA) teaches **primarily in English** across Applied Sciences (Software Engineering, Applied Mathematics), Entrepreneurship & Business Administration, Law, Social Sciences (Economics, Psychology, ICP), and Arts/Humanities & Communication — awarding both a Kyrgyz state diploma and, on eligible undergraduate majors, a US-accredited **Bard College** Bachelor of Arts degree.',
        sourceUrls: [
          'https://auca.kg/en/auca_at_a_glance/',
          'https://auca.kg/en/academics/',
        ],
      },
      {
        headingEn: 'Online AUCA admissions exams & New Generation Academy (NGA)',
        bodyEn:
          'Both Kyrgyzstani and international undergraduate applicants apply via `auca.kg/en/admissions/` and register for AUCA’s undergraduate admissions examinations (confirming subject components and any official standardized-test exemptions published for your intake on `auca.kg/en/admissions/`); students needing a bridge year can apply to AUCA’s **New Generation Academy (NGA)**.',
        sourceUrls: [
          'https://auca.kg/en/admissions/',
          'https://auca.kg/en/auca_at_a_glance/',
        ],
      },
      {
        headingEn: 'English-medium MBA, LL.M. & MA degrees plus Kyrgyz study visas',
        audience: 'international',
        bodyEn:
          'Bachelor’s graduates apply directly to AUCA for its MBA, MSc in Economics, LL.M., and MA tracks (Applied Psychology, Teaching MAT, Central Asian Studies, Anthropology, Journalism).\n\nAdmitted international students receive financial-aid consideration where eligible and coordinate Kyrgyz Republic study e-Visa / registration through AUCA’s international office. Rules change frequently — verify exam dates and visa rules on `auca.kg` and official Kyrgyz portals before acting.',
        sourceUrls: ['https://auca.kg/en/graduate_programs/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do AUCA undergraduates in Bishkek earn a US-accredited diploma?',
        answerEn:
          'Through AUCA’s partnership with Bard College (New York), graduates of eligible AUCA liberal-arts majors earn a US-accredited Bard College BA alongside their Kyrgyz Republic state diploma.',
        sourceUrls: ['https://auca.kg/en/auca_at_a_glance/'],
      },
      {
        questionEn: 'What preparatory option exists if an applicant’s English is below direct AUCA entry?',
        answerEn:
          'AUCA operates the one-year New Generation Academy (NGA) preparatory programme in English and academic readiness.',
        sourceUrls: ['https://auca.kg/en/auca_at_a_glance/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['american-university-of-central-asia', 'american-university-of-armenia', 'nazarbayev-university'],
    relatedGuideSlugs: [
      'american-university-of-armenia-admission-guide',
      'student-visa-overview-for-cis-countries',
    ],
    sources: [
      { label: 'AUCA at a Glance (1993; Bard College Partnership)', url: 'https://auca.kg/en/auca_at_a_glance/' },
      { label: 'Academic Divisions & Programmes — AUCA Bishkek', url: 'https://auca.kg/en/academics/' },
      { label: 'Admissions & Entrance Exams — AUCA', url: 'https://auca.kg/en/admissions/' },
      { label: 'Graduate Degree Programmes — AUCA Bishkek', url: 'https://auca.kg/en/graduate_programs/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AUCA Bishkek admission', 'American University Central Asia Bard College', 'AUCA Software Engineering MBA', 'English university Kyrgyzstan'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'international-higher-school-of-medicine-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'International Higher School of Medicine (IHSM) Bishkek Guide',
    descriptionEn:
      'Step-by-step guide to International Higher School of Medicine (IHSM, 2003) in Bishkek: English-taught General Medicine (MBBS), NEET-UG rule, MPH & PhD.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'English-medium medical school in Bishkek (established 2003)',
        bodyEn:
          'Established in 2003 in Bishkek (listed in WDOMS/FAIMER and teaching in **English** with clinical Russian/Kyrgyz patient-communication modules), the International Higher School of Medicine (IHSM / ISM) offers its Specialist General Medicine (MD/MBBS-equivalent) programme alongside a Master’s in Public Health (MPH), clinical residency tracks, and a PhD in Health Sciences.',
        sourceUrls: [
          'https://ism.edu.kg/our-history',
          'https://ism.edu.kg/undergraduate-program',
          'https://ism.edu.kg/master-programs',
          'https://ism.edu.kg/phd-programs',
        ],
      },
      {
        headingEn: '12-year Chemistry/Biology schooling, verbal exam & mandatory NEET-UG',
        bodyEn:
          'Undergraduate General Medicine applicants (`ism.edu.kg/undergraduate-applicants`) submit 12-year secondary school transcripts covering Chemistry, Biology, and English, passport copies, and — **mandatorily for Indian citizens** — a valid NTA **NEET-UG** qualification scorecard, then complete IHSM’s entrance interview and verbal examination.',
        sourceUrls: ['https://ism.edu.kg/undergraduate-applicants'],
      },
      {
        headingEn: 'MPH, Residency & PhD in Health Sciences plus Kyrgyz study visas',
        audience: 'international',
        bodyEn:
          'Medical and health-science graduates apply through IHSM’s Dean’s Office for Postgraduate Studies for the Master’s in Public Health (`ism.edu.kg/master-programs`), clinical residencies, or the PhD in Health Sciences (`ism.edu.kg/phd-programs`).\n\nAdmitted foreign students receive visa support for the Kyrgyz Republic Student Visa; always cross-check current NMC Foreign Medical Graduate Licentiate rules (course duration, internship, and registration) and Kyrgyz visa rules on official government portals before acting.',
        sourceUrls: [
          'https://ism.edu.kg/undergraduate-applicants',
          'https://ism.edu.kg/master-programs',
          'https://ism.edu.kg/phd-programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IHSM Bishkek require NEET-UG from Indian applicants?',
        answerEn:
          'Yes. IHSM’s official undergraduate applicant page explicitly requires a valid NEET-UG qualification from Indian citizens alongside 12 years of Chemistry, Biology, and English schooling and IHSM’s entrance interview/verbal exam.',
        sourceUrls: ['https://ism.edu.kg/undergraduate-applicants'],
      },
      {
        questionEn: 'What postgraduate degrees are taught at IHSM beyond General Medicine?',
        answerEn:
          'IHSM offers a Master’s in Public Health (MPH), clinical residency specialties, and a PhD in Health Sciences.',
        sourceUrls: [
          'https://ism.edu.kg/master-programs',
          'https://ism.edu.kg/phd-programs',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['international-higher-school-of-medicine', 'american-university-of-central-asia', 'kyrgyz-turkish-manas-university'],
    relatedGuideSlugs: [
      'russia-cis-mbbs-recognition-in-india-nmc-neet-fmge-next',
      'student-visa-overview-for-cis-countries',
    ],
    sources: [
      { label: 'Our History (2003; WDOMS/WFME) — IHSM Bishkek', url: 'https://ism.edu.kg/our-history' },
      { label: 'Undergraduate General Medicine Programme — IHSM', url: 'https://ism.edu.kg/undergraduate-program' },
      { label: 'Undergraduate Applicant Requirements — IHSM Bishkek', url: 'https://ism.edu.kg/undergraduate-applicants' },
      { label: 'Master’s in Public Health — IHSM', url: 'https://ism.edu.kg/master-programs' },
      { label: 'PhD in Health Sciences — IHSM Bishkek', url: 'https://ism.edu.kg/phd-programs' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IHSM Bishkek admission', 'International Higher School of Medicine Kyrgyzstan MBBS', 'ISM edu kg NEET', 'IHSM MPH PhD'],
    tags: ['russia-cis-admissions', 'russia-cis-mbbs', 'cis-universities-by-country-in-depth'],
  },
  {
    slug: 'kyrgyz-turkish-manas-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Kyrgyz-Turkish Manas University (KTMU) Bishkek Guide',
    descriptionEn:
      'Applying to Kyrgyz-Turkish Manas University in Bishkek (1995 interstate charter): Manas-ÖSYM & ORT exams, Turkish/Kyrgyz preparatory year & Graduate Institute.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Interstate Bologna-aligned campus in Bishkek (1995 charter)',
        bodyEn:
          'Founded in 1995 in Bishkek by intergovernmental charter between the Kyrgyz Republic and the Republic of Türkiye across 12 faculties on its Jal campus, Kyrgyz-Turkish Manas University (KTMU) delivers tuition-free interstate public education (confirm current tuition, housing, and living-cost terms on `manas.edu.kg`) primarily in **Turkish and Kyrgyz** — with English-supported courses in selected departments such as Computer Engineering, Management, and International Relations — plus a compulsory language **Preparatory Year** where needed.',
        sourceUrls: [
          'https://www.manas.edu.kg/en/about_manas/history',
          'https://www.manas.edu.kg/en/about_manas/ktmu_at_a_glance',
          'https://iro.manas.edu.kg/en/students',
        ],
      },
      {
        headingEn: 'Manas-ÖSYM exam, Kyrgyz ORT & Special Talent assessments',
        audience: 'domestic',
        bodyEn:
          'Citizens of the Kyrgyz Republic apply using either KTMU’s own **Manas-ÖSYM Student Selection and Placement Examination** or Kyrgyz **ORT** (General State Examination) scores, supplemented by Special Talent Examinations for Fine Arts, Music, and Sport Science units.',
        sourceUrls: ['https://www.manas.edu.kg/en/students/admission'],
      },
      {
        headingEn: 'International placements, Turkish YKS & Institute of Graduate Studies',
        audience: 'international',
        bodyEn:
          'Citizens of Türkiye place via Türkiye’s ÖSYM YKS central system, while applicants from other countries apply under KTMU Senate international quotas (`manas.edu.kg/en/students/admission`) and complete Turkish/Kyrgyz preparatory training before starting major courses.\n\nMaster’s (MS/MA) and PhD candidates apply directly through KTMU’s **Institute of Graduate Studies** (`lee.manas.edu.kg/en/apply`). Rules change frequently — verify annual application windows, fee/scholarship terms, and Kyrgyz visa registration rules with the International Relations Office before acting.',
        sourceUrls: [
          'https://www.manas.edu.kg/en/students/admission',
          'https://iro.manas.edu.kg/en/students',
          'https://lee.manas.edu.kg/en/apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the main languages of instruction at Kyrgyz-Turkish Manas University?',
        answerEn:
          'Instruction is primarily in Turkish and Kyrgyz (with English-supported courses in selected departments), and incoming students without proficiency complete KTMU’s Preparatory language year.',
        sourceUrls: ['https://iro.manas.edu.kg/en/students'],
      },
      {
        questionEn: 'How do Master’s and PhD applicants apply to Manas University?',
        answerEn:
          'Postgraduate applicants apply directly to KTMU’s Institute of Graduate Studies via `lee.manas.edu.kg/en/apply`.',
        sourceUrls: ['https://lee.manas.edu.kg/en/apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kyrgyz-turkish-manas-university', 'american-university-of-central-asia', 'al-farabi-kazakh-national-university'],
    relatedGuideSlugs: [
      'american-university-of-central-asia-admission-guide',
      'student-visa-overview-for-cis-countries',
    ],
    sources: [
      { label: 'History (1995 Interstate Charter) — Manas University', url: 'https://www.manas.edu.kg/en/about_manas/history' },
      { label: 'Manas at a Glance (12 Faculties) — KTMU', url: 'https://www.manas.edu.kg/en/about_manas/ktmu_at_a_glance' },
      { label: 'How to Apply (Manas-ÖSYM, ORT & International) — KTMU', url: 'https://www.manas.edu.kg/en/students/admission' },
      { label: 'International Students & Languages — KTMU IRO', url: 'https://iro.manas.edu.kg/en/students' },
      { label: 'Institute of Graduate Studies Admissions — KTMU', url: 'https://lee.manas.edu.kg/en/apply' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Kyrgyz Turkish Manas University admission', 'KTMU Bishkek Manas OSYM ORT', 'Manas University Graduate Institute', 'study in Bishkek'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },

  // ─────────────────────────── Armenia (1) ───────────────────────────
  {
    slug: 'russian-armenian-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Russian-Armenian University (RAU) Yerevan Admission Guide',
    descriptionEn:
      'Step-by-step guide to Russian-Armenian University in Yerevan (1997 interstate university): dual Russian & Armenian accreditation, 8 institutes, Aspirantura & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Interstate Russian & Armenian public university in Yerevan (1997)',
        bodyEn:
          'Founded in 1997 in Yerevan under an intergovernmental agreement between Russia and Armenia, Russian-Armenian University (RAU) awards diplomas accredited under Russian and Armenian state standards across Mathematics/Physics & High Technologies, Biomedicine & Pharmacy, Economics & Business, Law, Media/Advertising & Cinema, International Relations, Philology, and Oriental Studies — teaching primarily in **Russian** alongside selected English-taught tracks and Russian preparatory courses.',
        sourceUrls: [
          'https://rau.am/en/content/ocherk-istorii',
          'https://rau.am/en/content/sveden',
          'https://rau.am/en/content/prospectivestudents-faqs',
        ],
      },
      {
        headingEn: 'Undergraduate & Master’s entrance assessments in Yerevan',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants in Armenia apply across RAU’s Russian-sector and Armenian-sector state-funded and fee-paying seats through subject entrance examinations published in RAU’s official admission disclosures (`rau.am/en/content/sveden`).',
        sourceUrls: ['https://rau.am/en/content/sveden'],
      },
      {
        headingEn: 'International Cooperation desk, Aspirantura & Armenian residency',
        audience: 'international',
        bodyEn:
          'International Bachelor’s and Master’s candidates apply through RAU’s Department of International Cooperation (`prospectivestudents-faqs`), providing translated transcripts and Russian (or English for designated English-medium tracks) proficiency, while doctoral (`Aspirantura` & `Doktorantura`) candidates apply via `admission.rau.am/en/page/aspirantura-i-doktoratura`.\n\nVerify Armenian entry-visa and temporary student residence-card rules on official Armenian government portals before acting.',
        sourceUrls: [
          'https://rau.am/en/content/prospectivestudents-faqs',
          'https://admission.rau.am/en/page/aspirantura-i-doktoratura',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'In which languages does Russian-Armenian University teach?',
        answerEn:
          'RAU teaches primarily in Russian (within dual Russian and Armenian educational frameworks) alongside selected English-taught programmes and Russian language courses for foreign students.',
        sourceUrls: ['https://rau.am/en/content/prospectivestudents-faqs'],
      },
      {
        questionEn: 'Where do doctoral (Aspirantura) applicants apply at RAU Yerevan?',
        answerEn:
          'Postgraduate research and doctoral candidates apply to RAU’s Postgraduate Studies and Doctoral School Department (`admission.rau.am/en/page/aspirantura-i-doktoratura`).',
        sourceUrls: ['https://admission.rau.am/en/page/aspirantura-i-doktoratura'],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['russian-armenian-university', 'yerevan-state-university', 'american-university-of-armenia'],
    relatedGuideSlugs: [
      'yerevan-state-university-admission-guide',
      'armenia-university-admission-intakes-and-credential-evaluation',
    ],
    sources: [
      { label: 'History & Academic Institutes (1997) — RAU Yerevan', url: 'https://rau.am/en/content/ocherk-istorii' },
      { label: 'Educational Organization Disclosures — RAU', url: 'https://rau.am/en/content/sveden' },
      { label: 'Prospective International Student FAQs — RAU Yerevan', url: 'https://rau.am/en/content/prospectivestudents-faqs' },
      { label: 'Aspirantura & Doctoral Admissions — RAU Yerevan', url: 'https://admission.rau.am/en/page/aspirantura-i-doktoratura' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Russian Armenian University admission', 'RAU Yerevan dual diploma', 'RAU IT Biomedicine Economics', 'study in Yerevan Armenia'],
    tags: ['russia-cis-admissions', 'russia-cis-universities', 'cis-universities-by-country-in-depth'],
  },
];
