import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 7C — Dedicated University Admission Guides for 14 Newly Added City-Hub
// Universities Across 7 Peer Destinations (the other 2 Wave 7C Japan profiles —
// Ritsumeikan University and Nagoya Institute of Technology — reuse and link
// their existing canonical guides in lib/guides.ts):
//   - Europe (4): Åbo Akademi University, Turku University of Applied Sciences,
//     Graz University of Technology, Medical University of Graz
//   - Middle East (2): University of Jeddah, University of the Arts Sharjah
//   - Canada (1): Royal Roads University
//   - Russia & CIS (2): L.N. Gumilyov Eurasian National University, Astana IT University
//   - East & Southeast Asia (2): Kyoto Institute of Technology, Nagoya City University
//   - USA (1): Kapiʻolani Community College
//   - India (2): CEPT University, Andhra University
//
// All facts and URLs verified live HTTP 200 against official Tier-1 portals on 2026-12-06.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE7C_CITY_HUB_GUIDES: Guide[] = [
  // ─────────────────────────── EUROPE (4) ───────────────────────────
  {
    slug: 'abo-akademi-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Åbo Akademi University Admission: Studyinfo & Master’s',
    descriptionEn:
      'Step-by-step admission guide to Åbo Akademi University in Turku and Vaasa, Finland: Swedish-taught bachelor’s tracks, nine English-taught master’s programmes, Studyinfo, and language rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & status', value: 'Public Swedish-language research university in Finland (Turku main building at Tuomiokirkontori 3 & Vaasa campus)' },
      { label: 'Academic structure', value: 'Faculty of Human and Social Sciences & Faculty of Science and Engineering (5,564 students)' },
      { label: 'Language split', value: 'All bachelor’s degrees taught in Swedish; 9 international master’s degrees taught in English' },
      { label: 'Application portal', value: 'Finland’s national Studyinfo.fi portal (January annual round for English-taught master’s)' },
    ],
    sections: [
      {
        headingEn: 'Turku and Vaasa campuses & two research faculties',
        bodyEn:
          'Åbo Akademi University serves as Finland’s Swedish-language public research university, operating from its historic main campus around Tuomiokirkontori 3 in Turku alongside its coastal campus on Rantakatu 2 in Vaasa. Teaching and research across 5,564 enrolled students are organised under two multidisciplinary faculties: the Faculty of Human and Social Sciences (covering history, philosophy, speech therapy, psychology, languages, social policy, education, and social sciences) and the Faculty of Science and Engineering.\n\nProspective undergraduates should note an essential structural rule from the outset: every bachelor’s-level programme at Åbo Akademi University is delivered in Swedish, whereas candidates seeking English-medium study enter at postgraduate level through nine dedicated two-year international master’s programmes.',
        sourceUrls: [
          'https://www.abo.fi/en/about-abo-akademi-university/',
          'https://www.abo.fi/en/about-abo-akademi-university/faculties/',
          'https://www.abo.fi/en/study/apply/apply-to-the-bachelor-level/',
        ],
      },
      {
        headingEn: 'Nine English-taught international master’s programmes & English scores',
        bodyEn:
          'Åbo Akademi University’s nine English-taught Master’s Degree Programmes span Advanced Practice Nursing, Biomedical Imaging, Governance of Digitalization, Information Technology, International Law and Human Rights, Developmental and Educational Psychology (DYNAMIC), Social Exclusion, Sustainable Chemical and Process Engineering, and Teaching and Learning (delivered at the Vaasa campus). Eligible applicants hold a nationally recognised bachelor’s degree equivalent to at least 180 ECTS or three years of full-time higher education in a relevant field.\n\nApplicants prove English eligibility through IELTS Academic (minimum 6.5 overall, no section below 6.0; IELTS Online Academic and One Skill Retake accepted), TOEFL iBT (minimum 92 for tests before 21 January 2026 or 4.5 overall with no band below 4.0 from 21 January 2026 onward, institution code 9880; Home Edition accepted), PTE Academic or PTE Academic Online (minimum 68 overall, at least 61 in writing), or Cambridge C1 Advanced (pass level C) / C2 Proficiency (minimum C1). Two-year validity tests must remain valid throughout the entire January application window.',
        sourceUrls: [
          'https://www.abo.fi/en/study/apply/international-master-programmes/',
          'https://www.abo.fi/en/study/apply/language-requirements/',
        ],
      },
      {
        headingEn: 'Finnish & EU/EEA joint applications and Swedish-language routes',
        audience: 'domestic',
        bodyEn:
          'Applicants from Finland and EU/EEA states apply through Finland’s national joint application on Studyinfo.fi for either a five-year combined study right (three-year Bachelor’s plus two-year Master’s) or a standalone three-year degree, with reserved quotas for first-time applicants who have not previously completed a Finnish higher-education degree or accepted a post-autumn-2014 Finnish study right.\n\nFor Swedish-taught programmes, candidates satisfy Swedish language eligibility via the Finnish Matriculation Examination (mother tongue Swedish at Approbatur A or higher, or second national language Swedish at programme-tiered Laudatur, Eximia, Magna, or Cum laude grades), Finland’s National Certificate of Language Proficiency (YKI), or approved Nordic secondary/university credentials.',
        sourceUrls: [
          'https://www.abo.fi/en/study/apply/apply-to-the-bachelor-level/',
          'https://www.abo.fi/en/study/apply/swedish-language-requirements/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA Studyinfo fees, tuition waivers & Finnish residence permits',
        audience: 'international',
        bodyEn:
          'Candidates from outside the EU/EEA apply online at Studyinfo.fi during the single annual January application window (for example, 7 January to 21 January 2027, 15:00 Helsinki time, for late-August intake) and are subject to Finland’s national Studyinfo application fee introduced from 1 January 2025. Tuition-liable non-EU/EEA master’s applicants can apply for Åbo Akademi University’s tuition-fee scholarship waivers within the exact same online Studyinfo application form.\n\nAdmitted non-EU/EEA students apply for a Finnish student residence permit through the Finnish Immigration Service (Migri) after accepting their offer. This is general information, not immigration or financial advice; rules change frequently — verify current tuition rates, waiver tiers, and Studyinfo deadlines on abo.fi and studyinfo.fi before acting.',
        sourceUrls: [
          'https://www.abo.fi/en/study/apply/international-master-programmes/',
          'https://www.abo.fi/en/study/apply/apply-to-the-bachelor-level/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Åbo Akademi University offer English-taught bachelor’s degrees?',
        answerEn:
          'No. All undergraduate (bachelor-level) degree programmes at Åbo Akademi University are taught in Swedish and require documented Swedish proficiency prior to admission; English-taught degree entry begins at the master’s level across nine international programmes.',
        sourceUrls: [
          'https://www.abo.fi/en/study/apply/apply-to-the-bachelor-level/',
          'https://www.abo.fi/en/study/apply/international-master-programmes/',
        ],
      },
      {
        questionEn: 'Does Åbo Akademi University accept TOEFL Home Edition or IELTS One Skill Retake for English master’s admission?',
        answerEn:
          'Yes. Åbo Akademi University’s official English language requirements confirm acceptance of TOEFL iBT Home Edition (code 9880), IELTS Online (Academic), IELTS One Skill Retake, and PTE Academic Online, provided minimum overall and section scores are met and valid through the application deadline.',
        sourceUrls: ['https://www.abo.fi/en/study/apply/language-requirements/'],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'pte-academic',
      'cambridge-c1-advanced',
      'cambridge-c2-proficiency',
      'yki-finland',
    ],
    relatedCollegeSlugs: [
      'abo-akademi-university',
      'university-of-turku',
      'turku-university-of-applied-sciences',
      'hanken-school-of-economics',
    ],
    relatedGuideSlugs: [
      'university-of-turku-admission-guide',
      'turku-university-of-applied-sciences-admission-guide',
      'how-to-get-admission-in-university-of-helsinki',
    ],
    sources: [
      { label: 'Åbo Akademi University — About ÅAU (Turku & Vaasa Campuses)', url: 'https://www.abo.fi/en/about-abo-akademi-university/' },
      { label: 'Åbo Akademi University — Faculties Overview', url: 'https://www.abo.fi/en/about-abo-akademi-university/faculties/' },
      { label: 'Åbo Akademi University — Apply to the Bachelor Level', url: 'https://www.abo.fi/en/study/apply/apply-to-the-bachelor-level/' },
      { label: 'Åbo Akademi University — International Master’s Degree Programmes', url: 'https://www.abo.fi/en/study/apply/international-master-programmes/' },
      { label: 'Åbo Akademi University — English Language Requirements', url: 'https://www.abo.fi/en/study/apply/language-requirements/' },
      { label: 'Åbo Akademi University — Swedish Language Requirements', url: 'https://www.abo.fi/en/study/apply/swedish-language-requirements/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Åbo Akademi University admission guide', 'Abo Akademi English master programmes', 'Studyinfo Finland Turku universities', 'Abo Akademi Swedish language requirements'],
    tags: ['more-european-universities', 'more-european-study-countries'],
  },

  {
    slug: 'turku-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Turku UAS Admission Guide: Studyinfo, Path Studies & Degrees',
    descriptionEn:
      'Applying to Turku University of Applied Sciences (Turku AMK) in Finland: EduCity and Salo campuses, English BEng/BBA and Master School degrees, Open UAS Path Studies, and the One Study Right Rule.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses & ownership', value: 'Public UAS in Turku (EduCity) & Salo; owned by City of Turku (91%), Salo (6%) & University of Turku (3%)' },
      { label: 'Five faculties', value: 'Arts Academy, Business, Engineering, Health and Well-being, and ICT and Industrial Engineering' },
      { label: 'Degree credit scales', value: '210–240 ECTS Bachelor’s (3.5–4 years) & 60–90 ECTS Master School degrees (1.5–2 years)' },
      { label: 'Statutory rule', value: 'Finland’s One Study Right Rule applies to rounds starting after 1 August 2026' },
    ],
    sections: [
      {
        headingEn: 'Turku EduCity, Salo campus & five practice-oriented faculties',
        bodyEn:
          'Maintained by Turku University of Applied Sciences Ltd—jointly owned by the City of Turku (91%), the City of Salo (6%), and the University of Turku (3%)—Turku UAS (Turku AMK) educates roughly 13,500 degree students across its Turku (including EduCity) and Salo campuses. Academic teaching and Research, Development and Innovation (RDI) work span five faculties: Arts Academy, Business, Engineering, Health and Well-being, and ICT and Industrial Engineering.\n\nWhile over 50 degree programmes are taught in Finnish, Turku UAS publishes a wide English-taught portfolio: four-year (240 ECTS) Bachelor of Engineering tracks in Environmental Engineering, Mechanical Engineering, Biotechnology, Energy and Electrical Engineering, Industrial Engineering and Management, and ICT (Cyber-Physical Systems, Software Engineering, Data Engineering and AI), 3.5-year (210 ECTS) Bachelor of Business Administration and Social Services degrees, and 60–90 ECTS Master School programmes.',
        sourceUrls: [
          'https://www.turkuamk.fi/en/about-us/',
          'https://www.turkuamk.fi/en/about-us/organisation-and-management/',
          'https://www.turkuamk.fi/en/education/bachelors-degrees/',
          'https://www.turkuamk.fi/en/education/master-school/',
        ],
      },
      {
        headingEn: 'Studyinfo joint rounds, separate applications & Open UAS Path Studies',
        bodyEn:
          'Turku UAS runs two annual Studyinfo.fi joint application periods—the Spring first joint application in January (for example, 7–21 January 2027 for Autumn 2027 entry) for English-taught degrees and the Autumn joint application in August–September for Finnish- and English-taught intakes—alongside direct separate applications with distinct criteria.\n\nAs an alternative route, Open UAS Path Studies (for example, 17 November–1 December application window) allow students to complete first-year Bachelor’s or Master’s coursework alongside regular degree cohorts before applying for degree-student status via the Open UAS separate route.',
        sourceUrls: [
          'https://www.turkuamk.fi/en/education/bachelors-degrees/',
          'https://www.turkuamk.fi/en/education/master-school/',
          'https://www.turkuamk.fi/en/education/guide-for-applicants/',
        ],
      },
      {
        headingEn: 'Finnish & EU/EEA logins and Finland’s One Study Right Rule',
        audience: 'domestic',
        bodyEn:
          'Applicants holding Finnish online banking credentials, an electronic ID card, or mobile certificate manage applications and offer acceptance through My Studyinfo via Suomi.fi e-Identification (applicants without a Finnish Personal Identity Code receive automated personal Studyinfo links by email).\n\nUnder legislative amendments effective 1 August 2026 (the One Study Right Rule), accepting a new Finnish higher-education degree study right in application rounds starting after 1 August 2026 for studies beginning on or after 1 January 2027 terminates any existing Finnish degree study right at the same or lower level, so degrees are completed sequentially rather than simultaneously.',
        sourceUrls: [
          'https://www.turkuamk.fi/en/education/guide-for-applicants/',
        ],
      },
      {
        headingEn: 'Separate-application English/SAT/GMAT/GRE rules & non-EU tuition',
        audience: 'international',
        bodyEn:
          'For separate, rolling, or transfer applications to English-taught programmes, Turku UAS requires an organizer-verifiable certificate: IELTS Academic (minimum 6.0 overall), TOEFL iBT (minimum 60 before 21 January 2026, or 3.5 on the post-21 January 2026 scale), PTE Academic (minimum 55), Cambridge B2 First / C1 Advanced / C2 Proficiency (minimum 169 scale score), or TELC English B2–C1 university qualification (completed on or after 1 October 2021)—unless applying under a separate-application route that uses SAT, GMAT, or GRE.\n\nApplicants from outside the EU, EEA, or Switzerland pay Finland’s national Studyinfo application fee (in effect since 1 January 2025) and non-EU/EEA tuition fees for English-taught degrees. This is general guidance, not immigration or financial advice; rules change frequently — verify programme-specific selection methods, tuition scholarships, and Migri residence-permit rules on turkuamk.fi and studyinfo.fi before applying.',
        sourceUrls: [
          'https://www.turkuamk.fi/en/education/guide-for-applicants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Finland’s One Study Right Rule highlighted by Turku UAS?',
        answerEn:
          'Entering into force on 1 August 2026 for application rounds leading to studies starting on or after 1 January 2027, the One Study Right Rule terminates a student’s existing Finnish higher-education degree study right at the same or lower level if they accept a new degree study place.',
        sourceUrls: ['https://www.turkuamk.fi/en/education/guide-for-applicants/'],
      },
      {
        questionEn: 'How do Path Studies work at Turku University of Applied Sciences?',
        answerEn:
          'Path Studies allow Open UAS students to complete the first-year studies of a Turku UAS Bachelor’s or Master’s degree alongside regular degree students, creating a pathway to apply subsequently via the Open UAS separate application.',
        sourceUrls: [
          'https://www.turkuamk.fi/en/education/bachelors-degrees/',
          'https://www.turkuamk.fi/en/education/guide-for-applicants/',
        ],
      },
    ],
    relatedExamSlugs: [
      'ielts',
      'toefl',
      'pte-academic',
      'cambridge-b2-first',
      'cambridge-c1-advanced',
      'cambridge-c2-proficiency',
      'sat',
      'gmat',
      'gre',
    ],
    relatedCollegeSlugs: [
      'turku-university-of-applied-sciences',
      'university-of-turku',
      'abo-akademi-university',
      'arcada-university-of-applied-sciences',
    ],
    relatedGuideSlugs: [
      'university-of-turku-admission-guide',
      'abo-akademi-university-admission-guide',
      'how-to-get-admission-in-aalto-university',
    ],
    sources: [
      { label: 'Turku UAS — About Us (~13,500 Students; Turku & Salo Campuses)', url: 'https://www.turkuamk.fi/en/about-us/' },
      { label: 'Turku UAS — Organisation, Five Faculties & Municipal Shareholders', url: 'https://www.turkuamk.fi/en/about-us/organisation-and-management/' },
      { label: 'Turku UAS — Bachelor’s Degrees in English & Path Studies', url: 'https://www.turkuamk.fi/en/education/bachelors-degrees/' },
      { label: 'Turku UAS — Master School (60–90 ECTS UAS Master’s Degrees)', url: 'https://www.turkuamk.fi/en/education/master-school/' },
      { label: 'Turku UAS — Guide for Applicants, Language Certificates & One Study Right Rule', url: 'https://www.turkuamk.fi/en/education/guide-for-applicants/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Turku University of Applied Sciences admission', 'Turku AMK English bachelor master', 'Open UAS Path Studies Turku', 'One Study Right Rule Finland 2026'],
    tags: ['more-european-universities', 'more-european-study-countries'],
  },

  {
    slug: 'graz-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Graz University of Technology Admission: TUGRAZonline & C1',
    descriptionEn:
      'Complete admission guide to Graz University of Technology (TU Graz) in Austria: 7 faculties, 3 Graz campuses, German C1/A2 and English C1/B2 certificates, TUGRAZonline, and postal legalisation.',
    readMinutes: 7,
    keyFacts: [
      { label: 'Founded & campuses', value: 'Public technical university in Graz, Austria (founded 26 November 1811; Alte Technik, Neue Technik & Inffeldgasse)' },
      { label: 'Academic scale', value: '7 faculties, 96 institutes & 13,529 regular students' },
      { label: 'Language levels', value: 'German C1 for German degrees (A2 to enter VGUH prep); English C1 for English MSc & B2 for 5 BSc tracks' },
      { label: 'Third-country deadlines', value: '1 May – 15 August (Winter semester) & 1 December – 15 January (Summer semester)' },
    ],
    sections: [
      {
        headingEn: 'Joanneum origins (1811), three Graz campuses & seven faculties',
        bodyEn:
          'Tracing its founding to 26 November 1811 when Archduke Johann established the Joanneum in Graz, Graz University of Technology (TU Graz) operates across three central Styrian campus sites—Campus Alte Technik (Rechbauerstraße 12), Campus Neue Technik (Stremayrgasse 16), and Campus Inffeldgasse (Inffeldgasse 25D)—supporting 13,529 regular students across 96 institutes.\n\nTeaching and research are structured across seven faculties: Architecture; Civil Engineering; Electrical and Information Engineering; Computer Science and Biomedical Engineering; Mechanical Engineering and Economic Sciences; Mathematics, Physics and Geodesy; and Technical Chemistry, Chemical and Process Engineering, Biotechnology.',
        sourceUrls: [
          'https://www.tugraz.at/en/tu-graz/university/history',
          'https://www.tugraz.at/en/tu-graz/university/tu-graz-at-a-glance/tu-graz-at-a-glance',
          'https://www.tugraz.at/en/tu-graz/organisational-structure/overview-organisational-structure',
        ],
      },
      {
        headingEn: 'German C1/A2 & English C1/B2 language certificate rules',
        bodyEn:
          'German-taught degree programmes at TU Graz require CEFR C1 German demonstrated by a certificate no more than two years old—such as ÖSD, Goethe-Zertifikat, DSH, TestDaF (at least TDN4 in all four parts), DSD, or Telc German C1 / C1 University. Applicants who hold at least German A2 (within two years) at application can register as non-degree students via the University Preparation Programme Graz (VGUH) until completing C1.\n\nEnglish-taught Master’s degrees require CEFR C1 English (certificate ≤2 years old: TOEFL iBT 95, IELTS Academic 7.0, PTE Academic 76, Cambridge C1 Advanced min. 180/Grade C, Cambridge C2 Proficiency, or Telc English C1), while five Bachelor’s tracks—Acoustics, Music, and Information Engineering; Computer Science; Software Engineering and Management; Information and Computer Engineering; and Chemical and Process Engineering—require CEFR B2 English (≤5 years old: TOEFL iBT 72 or scale score 4, IELTS Academic 5.5, PTE Academic 59, Cambridge C1 Advanced 160, or Telc English B2) alongside German.',
        sourceUrls: [
          'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/proof-of-german-language-competence',
          'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/proof-of-english-language-competence',
        ],
      },
      {
        headingEn: 'Austrian & EU/EEA applicants and selective bachelor’s procedures',
        audience: 'domestic',
        bodyEn:
          'Holders of an Austrian or German-language secondary certificate or an EU/EEA bachelor’s degree apply via TUGRAZonline, benefiting from extended EU/EEA Master’s windows (1 May to 15 October for Winter semester; 1 December to 15 March for Summer semester). Separate admission procedures apply before enrolment for selected Bachelor’s programmes—specifically Architecture, Molecular Biology, Acoustics, Music, and Information Engineering, and the Teacher Education Programme—as well as designated admission-procedure Master’s degrees and Architecture MSc portfolio equivalence.',
        sourceUrls: [
          'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/overview-of-admission-to-degree-programmes-at-tu-graz',
          'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/masters-programme-without-admission-procedure-with-an-international-degree',
        ],
      },
      {
        headingEn: 'Third-country deadlines, TUGRAZonline + postal filing & VFS check',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA (third-country) applicants face stricter windows—1 May to 15 August for Winter semester and 1 December to 15 January for Summer semester. Applicants create a TUGRAZonline basic account (online.tugraz.at), upload PDFs to receive an application number, and post court/notary-certified copies of diplomatically legalised and translated diplomas (never raw originals) to the Registrar’s Office at Rechbauerstraße 12/I, 8010 Graz.\n\nApplicants who completed prior education in Algeria, Bangladesh, Egypt, Ethiopia, Ghana, India, Morocco, Nepal, Nigeria, Pakistan, or Sri Lanka must also complete TU Graz’s mandatory competence check at VFS Global before applying. This is general guidance, not immigration advice; rules change frequently — verify diplomatic legalisation lists, VFS Global steps, and Austrian student residence-permit timelines on tugraz.at and oead.at before acting.',
        sourceUrls: [
          'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/bachelors-programme-with-an-international-university-entrance-qualification',
          'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/masters-programme-without-admission-procedure-with-an-international-degree',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply to a German-taught Bachelor’s at TU Graz before reaching German C1?',
        answerEn:
          'Yes. If you submit a recognised German certificate at CEFR level A2 or higher (no more than two years old) with your application, you may register as a non-degree student and attend the University Preparation Programme Graz (VGUH) with a valid TU Graz admission letter until passing German C1.',
        sourceUrls: ['https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/proof-of-german-language-competence'],
      },
      {
        questionEn: 'Is uploading PDFs in TUGRAZonline sufficient for international Master’s admission at TU Graz?',
        answerEn:
          'No. After submitting your online application on TUGRAZonline and receiving your application number, you must print the form with that number and send notarised/court-certified copies of diplomatically certified and translated documents by post to the Registrar’s Office within the deadline.',
        sourceUrls: ['https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/masters-programme-without-admission-procedure-with-an-international-degree'],
      },
    ],
    relatedExamSlugs: [
      'osd',
      'dsh',
      'testdaf',
      'toefl',
      'ielts',
      'pte-academic',
      'cambridge-c1-advanced',
      'cambridge-c2-proficiency',
    ],
    relatedCollegeSlugs: [
      'graz-university-of-technology',
      'university-of-graz',
      'medical-university-of-graz',
      'tu-wien',
    ],
    relatedGuideSlugs: [
      'university-of-graz-admission-guide',
      'medical-university-of-graz-admission-guide',
      'how-to-get-admission-in-university-of-vienna',
    ],
    sources: [
      { label: 'TU Graz — History (Founded 26 November 1811)', url: 'https://www.tugraz.at/en/tu-graz/university/history' },
      { label: 'TU Graz — At a Glance (13,529 Students, 7 Faculties & 3 Campuses)', url: 'https://www.tugraz.at/en/tu-graz/university/tu-graz-at-a-glance/tu-graz-at-a-glance' },
      { label: 'TU Graz — Organisational Structure & Seven Faculties', url: 'https://www.tugraz.at/en/tu-graz/organisational-structure/overview-organisational-structure' },
      { label: 'TU Graz — Overview of Admission to Degree Programmes', url: 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/overview-of-admission-to-degree-programmes-at-tu-graz' },
      { label: 'TU Graz — Proof of German Language Competence (C1 & A2 VGUH)', url: 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/proof-of-german-language-competence' },
      { label: 'TU Graz — Proof of English Language Competence (C1 MSc & B2 BSc)', url: 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/proof-of-english-language-competence' },
      { label: 'TU Graz — Bachelor’s Admission with an International Qualification', url: 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/bachelors-programme-with-an-international-university-entrance-qualification' },
      { label: 'TU Graz — Master’s Admission with an International Degree', url: 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/masters-programme-without-admission-procedure-with-an-international-degree' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['TU Graz admission guide', 'Graz University of Technology international students', 'TUGRAZonline application VFS Global', 'TU Graz English Master C1 requirements'],
    tags: ['more-european-universities', 'more-european-study-countries'],
  },

  {
    slug: 'medical-university-of-graz-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Medical University of Graz Admission: UO 202, UO 203 & PhD',
    descriptionEn:
      'Step-by-step admission guide to Medical University of Graz in Austria: Campus Modules 1 & 2, Medicine (UO 202) and Dentistry (UO 203) entrance exams, § 64 foreign equivalence, and English PhD jobs.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Autonomous charter', value: 'Public medical university in Graz (autonomous January 2004 from 1863 medical faculty; ~5,800 students)' },
      { label: 'Clinical & campus hub', value: 'Campus Modules 1 (2017) & 2 (2023) plus 18 clinical departments at University Hospital Graz' },
      { label: 'Diploma admissions', value: 'Mandatory entrance examination & quota rule for Medicine (UO 202) and Dentistry (UO 203)' },
      { label: 'English doctoral route', value: '3-year funded PhD employment contract (30 hours/week; EUR 2,832.10 gross monthly base)' },
    ],
    sections: [
      {
        headingEn: 'Medical Science City Graz, Campus Modules 1 & 2 & clinical scale',
        bodyEn:
          'Originating as the Medical Faculty of the University of Graz in January 1863 and established as an autonomous public university in January 2004, the Medical University of Graz (Med Uni Graz) educates around 5,800 students alongside University Hospital Graz (18 university clinical departments, 36 divisions, and roughly 1,500 beds). Its modern 4.3-hectare campus combines Module 1 (completed 2017) and Module 2 (opened May 2023) with research hubs including Biobank Graz and the Center for Medical Research.\n\nDegree offerings span the German-taught diploma programmes in Human Medicine (UO 202) and Dentistry (UO 203), Master’s and Doctoral programmes in Nursing Science, postgraduate psychotherapy and continuing-education extensions, and English-taught PhD research programmes.',
        sourceUrls: [
          'https://www.medunigraz.at/en/facts-figures',
          'https://www.medunigraz.at/en/the-university',
        ],
      },
      {
        headingEn: 'Medicine (UO 202) & Dentistry (UO 203) entrance exam & quota rule',
        audience: 'domestic',
        bodyEn:
          'Every candidate applying to the Medicine diploma programme (UO 202) or the Dentistry diploma programme (UO 203) at Med Uni Graz must sit the annual entrance examination, with Medicine seats allocated under Austria’s statutory quota rule. Successful examinees who hold an Austrian Matura (or Austrian university entrance qualification exam) complete registration through MEDonline within statutory University Act admission deadlines (for example, 17 August–4 September for Winter semester general admission or 7 January–5 February for Summer semester).',
        sourceUrls: [
          'https://www.medunigraz.at/en/study-guidance/registration-and-admission',
        ],
      },
      {
        headingEn: 'English-taught PhD in Molecular Medicine & employed doctoral calls',
        bodyEn:
          'Unlike the German-medium clinical diploma tracks, Med Uni Graz advertises English-taught PhD positions—such as the PhD programme in Molecular Medicine covering cancer research, immunology, medical genetics, and pulmonary fibrosis—for holders of a Master’s-equivalent degree (including a written master’s thesis) in medicine or natural/life sciences.\n\nSelected PhD candidates receive a three-year working contract (30 hours per week: one initial year plus a two-year extension) with health insurance, social benefits, and a collective-agreement gross base salary stated at EUR 2,832.10 per month; English proficiency proof is submitted by selected candidates prior to formal PhD admission.',
        sourceUrls: [
          'https://www.medunigraz.at/en/doctoral-programs/phd-programm/phd-application-and-admission',
        ],
      },
      {
        headingEn: 'Foreign secondary certificates (§ 64 equivalence) & nostrification',
        audience: 'international',
        bodyEn:
          'International diploma applicants with non-Austrian school-leaving certificates must both win a seat via the entrance exam and satisfy general university entrance equivalence under § 64 of the Austrian Universities Act: at least 12 years of schooling granting full higher-education access in the issuing country plus six senior-secondary general subjects (two languages, mathematics, one natural science, one humanities subject, and one further general subject). Where schooling lasted 11 years or subjects are missing, the Rectorate may prescribe up to four supplementary exams (biology, physics, chemistry, mathematics, plus German) via the University Preparation Program; complete postal files must arrive by 5 September (Winter) or 5 February (Summer), while holders of foreign medical/dental degrees may apply for nostrification.\n\nThis is general information, not immigration or licensing advice; rules change frequently — verify MedAT/entrance-exam registration dates, PhD call openings (next call February 2027), and Austrian residence permits via medunigraz.at before acting.',
        sourceUrls: [
          'https://www.medunigraz.at/en/study-guidance/registration-and-admission/international-educational-background',
          'https://www.medunigraz.at/en/doctoral-programs/phd-programm/phd-application-and-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Medicine (UO 202) and PhD programmes taught in the same language at Med Uni Graz?',
        answerEn:
          'No. Diploma Medicine (UO 202), Dentistry (UO 203), and Nursing Science require German proficiency and entrance/equivalence clearance, whereas thematic PhD programmes such as Molecular Medicine are taught in English under funded 30-hour/week employment contracts.',
        sourceUrls: [
          'https://www.medunigraz.at/en/study-guidance/registration-and-admission/international-educational-background',
          'https://www.medunigraz.at/en/doctoral-programs/phd-programm/phd-application-and-admission',
        ],
      },
      {
        questionEn: 'What happens if a foreign secondary diploma has 11 years of schooling instead of 12?',
        answerEn:
          'Under § 64 of the Austrian Universities Act as applied by Med Uni Graz, if prior schooling lasted 11 years or lacks required senior-secondary general subjects, the Rectorate can prescribe up to four supplementary examinations completed through the University Preparation Program before full admission.',
        sourceUrls: ['https://www.medunigraz.at/en/study-guidance/registration-and-admission/international-educational-background'],
      },
    ],
    relatedExamSlugs: ['osd', 'testdaf', 'dsh'],
    relatedCollegeSlugs: [
      'medical-university-of-graz',
      'university-of-graz',
      'graz-university-of-technology',
      'medical-university-of-vienna',
    ],
    relatedGuideSlugs: [
      'medical-university-of-vienna-admission-guide',
      'university-of-graz-admission-guide',
      'graz-university-of-technology-admission-guide',
    ],
    sources: [
      { label: 'Medical University of Graz — Facts & Figures (Founded 2004; ~5,800 Students; Modules 1 & 2)', url: 'https://www.medunigraz.at/en/facts-figures' },
      { label: 'Medical University of Graz — The University Overview', url: 'https://www.medunigraz.at/en/the-university' },
      { label: 'Medical University of Graz — Registration & Admission (UO 202 & UO 203 Entrance Exam)', url: 'https://www.medunigraz.at/en/study-guidance/registration-and-admission' },
      { label: 'Medical University of Graz — International Educational Background (§ 64 Equivalence)', url: 'https://www.medunigraz.at/en/study-guidance/registration-and-admission/international-educational-background' },
      { label: 'Medical University of Graz — PhD Application & Admission (Molecular Medicine)', url: 'https://www.medunigraz.at/en/doctoral-programs/phd-programm/phd-application-and-admission' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Medical University of Graz admission guide', 'Med Uni Graz UO 202 Medicine entrance exam', 'Med Uni Graz Molecular Medicine PhD', 'study medicine Graz Austria'],
    tags: ['mbbs-and-medicine-in-europe', 'more-european-universities'],
  },

  // ─────────────────────────── MIDDLE EAST (2) ───────────────────────────
  {
    slug: 'university-of-jeddah-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'University of Jeddah Admission Guide: Faculties & Portals',
    descriptionEn:
      'Step-by-step guide to the University of Jeddah in Saudi Arabia: 2014 Royal Order charter, 125 programmes across Jeddah, Al-Kamil and Khulais, National Unified Admission, and international study.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & location', value: 'Saudi public university in Jeddah, Al-Kamil & Khulais (established 2014 via Royal Order No. 20937)' },
      { label: 'Institutional scale', value: '29,832 students, 2,237 faculty members & 125 academic programmes' },
      { label: 'Degree levels', value: 'Diploma, Bachelor’s, Master’s & Ph.D. programmes plus academic acceleration & dual enrollment' },
      { label: 'Domestic UG portal', value: 'Saudi National Unified Admission Platform & Deanship of Admission and Registration' },
    ],
    sections: [
      {
        headingEn: 'Jeddah, Al-Kamil & Khulais campuses and secular college portfolio',
        bodyEn:
          'Established in 2014 (1435 AH) under Royal Order No. 20937 approving the Higher Education Council’s decision, the University of Jeddah is a Saudi public research university serving 29,832 students across 125 academic programmes with 2,237 faculty members. Alongside its main Jeddah colleges, the university operates branch colleges in Al-Kamil and Khulais as well as the English Language Institute.\n\nSecular academic units span the College of Computer Science and Engineering (Computer Science, Cybersecurity, Artificial Intelligence, Data Science, Software Engineering, and Computer and Network Engineering), College of Engineering, College of Science, College of Medicine, College of Applied Medical Sciences, College of Business, College of Art and Design, Faculty of Education, Faculty of Social Sciences, College of Languages and Translation, College of Sports Sciences, and the Applied College.',
        sourceUrls: [
          'https://www.uj.edu.sa/en/about-university',
          'https://www.uj.edu.sa/en/academic-programs',
          'https://www.uj.edu.sa/en/future-students',
        ],
      },
      {
        headingEn: 'Direct specialisation, academic acceleration & graduate tracks',
        bodyEn:
          'The University of Jeddah structures its curriculum around labour-market integration through models such as direct specialisation, academic acceleration, and dual enrollment at undergraduate level, alongside general and private postgraduate programmes.\n\nPublished graduate offerings under the University Agency for Graduate Studies and Scientific Research include Master’s and Ph.D. pathways in fields such as Data Science, Cybersecurity, Business Management, Entrepreneurship and Creativity, Project Management, Human Resource Management, Educational Leadership, Curriculum and Instruction, and Special Education.',
        sourceUrls: [
          'https://www.uj.edu.sa/en/about-university',
          'https://www.uj.edu.sa/en/academic-programs',
        ],
      },
      {
        headingEn: 'Saudi domestic admission via the National Unified Admission Platform',
        audience: 'domestic',
        bodyEn:
          'Saudi citizens and eligible domestic applicants apply to bachelor’s and diploma programmes through Saudi Arabia’s National Unified Admission Platform and follow seat allocation and calendar milestones published by the University of Jeddah’s Deanship of Admission and Registration.',
        sourceUrls: [
          'https://www.uj.edu.sa/en/future-students',
        ],
      },
      {
        headingEn: 'International student channels, scholarships & Saudi student visas',
        audience: 'international',
        bodyEn:
          'Non-Saudi applicants apply through the official international-student admission portals linked under Bachelor’s, Diploma, and Graduate Studies on uj.edu.sa and Saudi Arabia’s unified national Study in Saudi framework, backed by the Scholarship and Student Exchange Management and Graduate Studies Institute for International Cooperation.\n\nAdmitted overseas students require official Ministry clearance before applying for a Saudi educational visa. This is general information, not immigration advice; rules change frequently — verify annual intake windows, Arabic/English language prerequisites, and scholarship terms directly on uj.edu.sa before acting.',
        sourceUrls: [
          'https://www.uj.edu.sa/en/about-university',
          'https://www.uj.edu.sa/en/future-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was the University of Jeddah established and how many programmes does it offer?',
        answerEn:
          'The University of Jeddah was established in 2014 (1435 AH) by Royal Order No. 20937 and lists 125 academic programmes across diploma, bachelor’s, master’s, and doctoral levels serving 29,832 students.',
        sourceUrls: [
          'https://www.uj.edu.sa/en/about-university',
          'https://www.uj.edu.sa/en/future-students',
        ],
      },
      {
        questionEn: 'Which portal handles domestic undergraduate applications to the University of Jeddah?',
        answerEn:
          'Domestic future students apply online through Saudi Arabia’s National Unified Admission Platform in coordination with the University of Jeddah’s Deanship of Admission and Registration.',
        sourceUrls: ['https://www.uj.edu.sa/en/future-students'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'university-of-jeddah',
      'effat-university',
      'dar-al-hekma-university',
      'kaust',
    ],
    relatedGuideSlugs: [
      'effat-university-jeddah-admission-guide',
      'dar-al-hekma-university-jeddah-admission-guide',
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    ],
    sources: [
      { label: 'University of Jeddah — About the University (Royal Order No. 20937, 2014)', url: 'https://www.uj.edu.sa/en/about-university' },
      { label: 'University of Jeddah — Academic Programs & Faculties', url: 'https://www.uj.edu.sa/en/academic-programs' },
      { label: 'University of Jeddah — Future Students & National Unified Admission Platform', url: 'https://www.uj.edu.sa/en/future-students' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['University of Jeddah admission guide', 'uj.edu.sa academic programs', 'universities in Jeddah Saudi Arabia', 'National Unified Admission Platform Jeddah'],
    tags: ['gulf-degrees-and-fields', 'gulf-student-visas-in-depth'],
  },

  {
    slug: 'university-of-the-arts-sharjah-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    titleEn: 'University of the Arts Sharjah Admission: Academies & Degrees',
    descriptionEn:
      'Applying to University of the Arts Sharjah (UAS) in University City, Sharjah, UAE: Academy of Performing Arts and Academy of Visual Arts CAA-accredited BFA, BA, BMus, MA, MFA & MIA degrees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & UAE licence', value: 'Two dedicated academy campuses in University City, Sharjah; licensed under UAE Ministerial Decree No. 15 (2026)' },
      { label: 'Accreditation', value: 'All degrees accredited by the UAE MOHESR Commission for Academic Accreditation (CAA)' },
      { label: 'Two academies', value: 'Academy of Performing Arts (BA, BMus, MFA) & Academy of Visual Arts (BFA, MA, MIA)' },
      { label: 'Application portal', value: 'Online MY UAS admissions portal (Spring & Fall intakes)' },
    ],
    sections: [
      {
        headingEn: 'University City Sharjah campuses & CAA-accredited arts academies',
        bodyEn:
          'Licensed by the United Arab Emirates Ministry of Higher Education and Scientific Research (MOHESR) under Ministerial Decree No. 15 (2026) with every degree accredited by the Commission for Academic Accreditation (CAA), University of the Arts Sharjah (UAS) unites two specialist academies—each housed on its own campus inside University City, Sharjah.\n\nThe Academy of Performing Arts awards the Bachelor of Arts in Acting, Musical Theatre, and Production Arts, the Bachelor of Music in Arabic Music Performance and Western Music Performance, and the Master of Fine Arts in Theatre and Live Performance.',
        sourceUrls: [
          'https://uas.ac.ae/about-uas/licence-accreditation',
          'https://uas.ac.ae/',
        ],
      },
      {
        headingEn: 'Academy of Visual Arts BFA, Curatorial MA & Adaptive Reuse MIA',
        bodyEn:
          'Complementing the stage and music disciplines, the Academy of Visual Arts delivers studio-based and practicum undergraduate degrees—Bachelor of Fine Arts, BFA in Art History and Museum Studies, BFA in Fashion Design and Textiles, BFA in Interior Design, and BFA in Visual Communication—alongside two postgraduate degrees: the Master of Arts in Curatorial Practice and the Master of Interior Architecture in Adaptive Reuse.',
        sourceUrls: [
          'https://uas.ac.ae/about-uas/licence-accreditation',
          'https://uas.ac.ae/academies/academy-of-visual-arts/admissions/select-future-major',
        ],
      },
      {
        headingEn: 'UAE National & resident applications via the MY UAS portal',
        audience: 'domestic',
        bodyEn:
          'UAE Nationals and UAE-resident secondary or bachelor’s graduates apply directly through the online MY UAS portal during published Spring and Fall admission windows (for example, Spring 2027 undergraduate applications running 1 November–15 December 2026), submitting required secondary/degree credentials, English proficiency proof, and programme-specific creative or audition materials.',
        sourceUrls: [
          'https://uas.ac.ae/',
          'https://uas.ac.ae/academies/academy-of-visual-arts/admissions/select-future-major',
        ],
      },
      {
        headingEn: 'International creative applicants, English proficiency & UAE visas',
        audience: 'international',
        bodyEn:
          'International candidates outside the UAE complete the same online MY UAS application, preparing attested academic transcripts, documented English language proficiency, and supporting visual-arts or performing-arts materials prior to portal submission.\n\nAdmitted overseas students coordinate UAE student-residence visa sponsorship after offer acceptance. This is general guidance, not immigration or financial advice; rules change frequently — verify Spring and Fall 2027 admission deadlines, portfolio/audition specifications, tuition, and UAE visa rules on uas.ac.ae before applying.',
        sourceUrls: [
          'https://uas.ac.ae/academies/academy-of-visual-arts/admissions/select-future-major',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are degrees from University of the Arts Sharjah accredited in the UAE?',
        answerEn:
          'Yes. University of the Arts Sharjah is licensed by the UAE Ministry of Higher Education and Scientific Research per Ministerial Decree No. 15 (2026), and all of its BA, BMus, BFA, MA, MFA, and MIA degrees hold Commission for Academic Accreditation (CAA) accreditation.',
        sourceUrls: ['https://uas.ac.ae/about-uas/licence-accreditation'],
      },
      {
        questionEn: 'What postgraduate degrees are offered at University of the Arts Sharjah?',
        answerEn:
          'UAS awards three CAA-accredited master’s degrees: the Master of Fine Arts in Theatre and Live Performance (Academy of Performing Arts), the Master of Arts in Curatorial Practice, and the Master of Interior Architecture in Adaptive Reuse (Academy of Visual Arts).',
        sourceUrls: ['https://uas.ac.ae/about-uas/licence-accreditation'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'university-of-the-arts-sharjah',
      'american-university-of-sharjah',
      'university-of-sharjah',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-american-university-of-sharjah',
      'how-to-get-admission-in-university-of-sharjah',
      'uae-university-zayed-and-sharjah-strengths-compared',
    ],
    sources: [
      { label: 'University of the Arts Sharjah — Licence & CAA Accreditation (Ministerial Decree No. 15 of 2026)', url: 'https://uas.ac.ae/about-uas/licence-accreditation' },
      { label: 'University of the Arts Sharjah — University City Sharjah Campuses & Intake Windows', url: 'https://uas.ac.ae/' },
      { label: 'University of the Arts Sharjah — Academy of Visual Arts Admissions Criteria', url: 'https://uas.ac.ae/academies/academy-of-visual-arts/admissions/select-future-major' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['University of the Arts Sharjah admission', 'UAS Sharjah Academy of Performing Arts Visual Arts', 'BFA MFA Sharjah University City CAA', 'study arts design UAE'],
    tags: ['gulf-degrees-and-fields', 'gulf-student-visas-in-depth'],
  },

  // ─────────────────────────── CANADA (1) ───────────────────────────
  {
    slug: 'royal-roads-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Royal Roads University Admission: Cohort Degrees & Transfers',
    descriptionEn:
      'Step-by-step admission guide to Royal Roads University in Greater Victoria, British Columbia: Colwood and Langford campuses, third-year transfer, graduate cohorts, and IELTS/TOEFL/PTE/DET tiers.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses in Greater Victoria', value: 'Colwood Campus (2005 Sooke Road, Victoria BC) & John Horgan Campus (798 Goldstream Ave, Langford BC)' },
      { label: 'Student profile', value: 'Public applied research university since 1995; 2,600+ students (75% in graduate programmes)' },
      { label: 'Two faculties', value: 'Faculty of Management & Faculty of Social and Applied Sciences (average class size 35)' },
      { label: 'English tests accepted', value: 'IELTS Academic (incl. One Skill Retake), TOEFL iBT (incl. MyBest), PTE Academic & Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Colwood & Langford campuses in Greater Victoria and two faculties',
        bodyEn:
          'Established as a British Columbia public applied-research university in 1995 (on a heritage site dating to 1940), Royal Roads University (RRU) operates on Southern Vancouver Island across its Colwood Campus (Hatley Park, 2005 Sooke Road, Victoria, BC) and the John Horgan Campus (798 Goldstream Avenue, Langford, BC), alongside online and blended cohorts. Roughly 75% of its 2,600+ students pursue graduate degrees, with an average class size of 35.\n\nAcademic programmes sit within two faculties: the Faculty of Management (Business, Executive Education, and Tourism and Hospitality) and the Faculty of Social and Applied Sciences (Leadership Studies, Communication and Culture, Education and Technology, Environment and Sustainability, Humanitarian Studies, and Interdisciplinary Studies).',
        sourceUrls: [
          'https://www.royalroads.ca/about-royal-roads',
          'https://www.royalroads.ca/about/academics/schools-faculties',
          'https://www.royalroads.ca/contact-us',
        ],
      },
      {
        headingEn: 'First-year, third-year degree completion & graduate English tiers',
        bodyEn:
          'RRU admits students into first-year undergraduate tracks, accelerated third-year undergraduate transfer completion, master’s cohorts, and applied doctorates (Doctor of Social Science and Doctor of Business Administration). Official English proficiency can be met via a recognised English-country diploma/degree, partner language pathways, or test scores valid within two years (RRU accepts IELTS Academic online and One Skill Retake, as well as TOEFL iBT Home Edition and MyBest Scores).\n\nPublished minimums are: First-year undergraduate — IELTS Academic 6.5 (no band <6.0), TOEFL iBT 88 (min. 20 each; or 4.5 on the 1–6 scale), PTE Academic 60 (min. 58), or DET 120 (min. 110); Third-year entry & most graduate programmes — IELTS 6.5 (6.5 writing/speaking, 6.0 listening/reading), TOEFL iBT 88 (24 writing, 20 others; or 4.5 overall with 5 writing), PTE 60 (60 writing/speaking, 58 others), or DET 120 (115 production, 110 others); MA in Professional Communication, DSocSci & DBA — IELTS 7.0 (min. 6.5 all bands), TOEFL iBT 100 (26 writing, 23 others; or 5.0 scale), PTE 68 (min. 60), or DET 130 (min. 120).',
        sourceUrls: [
          'https://www.royalroads.ca/future-students/international-students',
          'https://www.royalroads.ca/admission/english-language-requirements',
        ],
      },
      {
        headingEn: 'Canadian citizens, permanent residents & Flexible Admission',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents apply directly through RRU’s online application portal for on-campus, online, or blended delivery. Applicants whose formal academic transcripts do not follow a conventional route—particularly mid-career professionals entering third-year completion or graduate cohorts—can also request assessment under Royal Roads University’s Flexible Admission policy combining prior learning and relevant work experience.',
        sourceUrls: [
          'https://www.royalroads.ca/about-royal-roads',
          'https://www.royalroads.ca/about/academics',
        ],
      },
      {
        headingEn: 'International on-campus study, credential evaluation & IRCC permits',
        audience: 'international',
        bodyEn:
          'International students targeting study in Canada choose full-time on-campus programmes in Greater Victoria, submitting country-specific academic credentials (and international credential evaluations where required) plus direct testing-agency English score reports before receiving letters of support for study-permit processing.\n\nProspective international students should distinguish RRU’s on-campus programmes from purely online cohorts when checking Immigration, Refugees and Citizenship Canada (IRCC) study-permit and Post-Graduation Work Permit (PGWP) eligibility. This is general guidance, not immigration advice; rules change frequently — verify DLI/PGWP-eligible programme lists, BC provincial attestation letters, and tuition on royalroads.ca and canada.ca before applying.',
        sourceUrls: [
          'https://www.royalroads.ca/future-students/international-students',
          'https://www.royalroads.ca/future-students/international-students/admission-info-international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Royal Roads University accept TOEFL MyBest Scores and IELTS One Skill Retake?',
        answerEn:
          'Yes. Royal Roads University’s English language requirements explicitly accept IELTS Academic taken at a test centre or online, IELTS Academic One Skill Retake, TOEFL iBT Home Edition, and TOEFL MyBest Scores within the two-year validity window.',
        sourceUrls: ['https://www.royalroads.ca/admission/english-language-requirements'],
      },
      {
        questionEn: 'Which Royal Roads programmes require higher graduate English scores (IELTS 7.0 / TOEFL 100 / DET 130)?',
        answerEn:
          'The Master of Arts in Professional Communication, the Doctor of Social Science, and the Doctor of Business Administration require IELTS Academic 7.0 (min. 6.5 per band), TOEFL iBT 100 (or 5.0 on the 1–6 scale), PTE Academic 68, or Duolingo English Test 130.',
        sourceUrls: ['https://www.royalroads.ca/admission/english-language-requirements'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'royal-roads-university',
      'university-of-victoria',
      'camosun-college',
      'vancouver-island-university',
    ],
    relatedGuideSlugs: [
      'university-of-victoria-admission-guide',
      'camosun-college-victoria-admission-guide',
      'applying-to-canadian-universities-as-a-domestic-student',
    ],
    sources: [
      { label: 'Royal Roads University — About Royal Roads (Public University Since 1995)', url: 'https://www.royalroads.ca/about-royal-roads' },
      { label: 'Royal Roads University — Academics & Flexible Admission', url: 'https://www.royalroads.ca/about/academics' },
      { label: 'Royal Roads University — Schools & Faculties', url: 'https://www.royalroads.ca/about/academics/schools-faculties' },
      { label: 'Royal Roads University — Contact & Campuses (Colwood & John Horgan Langford Campus)', url: 'https://www.royalroads.ca/contact-us' },
      { label: 'Royal Roads University — International Students & Third-Year Transfer', url: 'https://www.royalroads.ca/future-students/international-students' },
      { label: 'Royal Roads University — Admission Info for International Students', url: 'https://www.royalroads.ca/future-students/international-students/admission-info-international-students' },
      { label: 'Royal Roads University — English Language Requirements', url: 'https://www.royalroads.ca/admission/english-language-requirements' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Royal Roads University admission guide', 'RRU Victoria Langford BC', 'Royal Roads third year transfer', 'Royal Roads IELTS TOEFL Duolingo scores'],
    tags: ['more-canadian-universities-in-depth', 'application-and-funding-essentials-canada'],
  },

  // ─────────────────────────── RUSSIA & CIS (2) ───────────────────────────
  {
    slug: 'eurasian-national-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Eurasian National University Admission: UNT, CT & Platonus',
    descriptionEn:
      'Step-by-step admission guide to L.N. Gumilyov Eurasian National University (ENU) in Astana, Kazakhstan: 13 faculties/institutes, UNT and CT cutoffs, AIS Platonus interviews, and Kultegin/Gumilyov scholarships.',
    readMinutes: 7,
    keyFacts: [
      { label: 'Founded & capital hub', value: 'National public research university in Astana, Kazakhstan (established 23 May 1996)' },
      { label: 'Academic structure', value: '13 faculties, institutes & graduate schools + Higher College ENU under Kazakhstan’s Bologna 3-cycle law' },
      { label: 'Domestic exams', value: 'UNT for 4-year Bachelor’s; CT (≥75/150 research-pedagogical or ≥30/70 professional) for Master’s' },
      { label: 'Foreign-citizen route', value: 'AIS Platonus online interview (April / July) + Kultegin & Gumilyov full scholarships' },
    ],
    sections: [
      {
        headingEn: 'Astana’s 1996 national university & 13 faculties, institutes and schools',
        bodyEn:
          'Founded by presidential decree on 23 May 1996 in Astana, L.N. Gumilyov Eurasian National University (ENU) operates under Kazakhstan’s Law on Education and Bologna three-cycle framework: four-year Bachelor’s degrees, one-year profile or two-year scientific-pedagogical Master’s degrees, and doctoral (PhD) programmes of at least three years.\n\nTeaching and research span 13 major academic divisions—Faculty of Law, Faculty of International Relations, Graduate School of Economics and Tourism, Institute of Digital Sciences and Artificial Intelligence, Institute of Natural Sciences, Faculty of Philology, Graduate School of Education, Faculty of Mechanics and Mathematics, Graduate School of Journalism and Social Sciences, Faculty of Transport and Energy, Faculty of Architecture and Civil Engineering, Institute of Physical and Technical Sciences, and Faculty of History—plus Higher College ENU.',
        sourceUrls: [
          'https://enu.kz/en/page/university%2Fenu-30%2Fenu-history',
          'https://enu.kz/en/page/university/faculties',
          'https://enu.kz/en/page/applicants',
        ],
      },
      {
        headingEn: 'Kazakhstani UNT bachelor’s thresholds & Master’s Comprehensive Testing',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduate applicants register on the National Testing Center (NTC) portal to sit Unified National Testing (UNT), meeting ENU’s 2026–2027 programme-group passing thresholds (for example, 100–125 points across pedagogical sciences, mathematics, informatics, and language teacher-training groups) before entering the state educational grant competition or fee-paying enrolment.\n\nMaster’s candidates register via app.testcenter.kz for Summer (1 June–8 July registration; 20 July–10 August testing) or Winter (28 October–10 November registration; 18 November–11 December testing) Comprehensive Testing (CT), requiring at least 75/150 points for scientific-pedagogical tracks (≥25 foreign language, ≥7 readiness, ≥7 per profile subject) or 30/70 points for professional master’s tracks, plus an Electronic Digital Signature (EDS) at enrolment.',
        sourceUrls: [
          'https://enu.kz/en/page/applicants/bachelor',
          'https://enu.kz/en/page/applicants/masters-program',
        ],
      },
      {
        headingEn: 'AIS Platonus foreign-citizen interviews & Kultegin / Gumilyov awards',
        bodyEn:
          'Foreign citizens apply to ENU Bachelor’s and Master’s degrees without sitting domestic UNT by registering online in AIS Platonus (edu.enu.kz/registration.html, «Applicant» – «Application for an interview») or in person at Kazhymukan Street 13A, Astana during two annual windows: document submission 1–31 March (online interview 6–10 April) or 15 June–25 July (online interview 14–26 July), with offline contract signing and enrollment completed before 28 August.\n\nAfter contractual enrollment, foreign students with high academic performance and research/social engagement can compete annually for the Kultegin scholarship (Bachelor’s — 2 places) and Gumilyov scholarship (Master’s — 2 places), each covering free tuition, university accommodation, and a monthly stipend.',
        sourceUrls: [
          'https://enu.kz/en/page/applicants/for-foreign-citizens',
        ],
      },
      {
        headingEn: 'Notarised translations, Form 075/u medical screening & Kazakh study visas',
        audience: 'international',
        bodyEn:
          'Foreign applicants submit notarised Kazakh or Russian translations of their passport and education diploma, proof of financial solvency, and medical clearance (HIV and tuberculosis results from their home health authority or arrival screening in Kazakhstan plus mandatory Form 075/u with chest fluorography under Order No. KR DSM-175/2020). Visa-requiring applicants tick «A study visa is required» inside AIS Platonus.\n\nThis is general guidance, not immigration or medical advice; rules change frequently — verify 2026–2027 contract tuition rates, interview syllabi, and Kazakh C9 study-visa steps on enu.kz before acting.',
        sourceUrls: [
          'https://enu.kz/en/page/applicants/for-foreign-citizens',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do foreign citizens apply to Eurasian National University, and when are interviews held?',
        answerEn:
          'Foreign citizens submit PDF documents either in person in Astana or online via AIS Platonus (1–31 March for 6–10 April online interviews, or 15 June–25 July for 14–26 July online interviews) and complete offline contract enrollment before 28 August.',
        sourceUrls: ['https://enu.kz/en/page/applicants/for-foreign-citizens'],
      },
      {
        questionEn: 'What do the Kultegin and Gumilyov scholarships cover for international students at ENU?',
        answerEn:
          'Awarded competitively to enrolled contractual foreign students (two Bachelor’s places under Kultegin and two Master’s places under Gumilyov), both scholarships provide full tuition exemption, accommodation, and a monthly stipend.',
        sourceUrls: ['https://enu.kz/en/page/applicants/for-foreign-citizens'],
      },
    ],
    relatedExamSlugs: ['unt-kazakhstan', 'ct-kazakhstan'],
    relatedCollegeSlugs: [
      'eurasian-national-university',
      'nazarbayev-university',
      'astana-medical-university',
      'astana-it-university',
    ],
    relatedGuideSlugs: [
      'astana-medical-university-admission-guide',
      'astana-it-university-admission-guide',
      'nazarbayev-university-kazakhstan-in-depth',
    ],
    sources: [
      { label: 'L.N. Gumilyov Eurasian National University — History (Established 23 May 1996)', url: 'https://enu.kz/en/page/university%2Fenu-30%2Fenu-history' },
      { label: 'L.N. Gumilyov Eurasian National University — Faculties & Institutes', url: 'https://enu.kz/en/page/university/faculties' },
      { label: 'L.N. Gumilyov Eurasian National University — Applicants & Bologna 3-Cycle Structure', url: 'https://enu.kz/en/page/applicants' },
      { label: 'L.N. Gumilyov Eurasian National University — Bachelor Admission & UNT Thresholds', url: 'https://enu.kz/en/page/applicants/bachelor' },
      { label: 'L.N. Gumilyov Eurasian National University — Master’s Program & CT Thresholds', url: 'https://enu.kz/en/page/applicants/masters-program' },
      { label: 'L.N. Gumilyov Eurasian National University — Admission for Foreign Citizens & Scholarships', url: 'https://enu.kz/en/page/applicants/for-foreign-citizens' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Eurasian National University admission guide', 'ENU Astana foreign citizens AIS Platonus', 'Kultegin Gumilyov scholarship Kazakhstan', 'UNT CT ENU Astana'],
    tags: ['more-russia-cis-universities', 'russia-cis-fields-and-careers-more'],
  },

  {
    slug: 'astana-it-university-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Astana IT University Admission Guide: AET, CT & My DU App',
    descriptionEn:
      'Applying to Astana IT University (AITU) in Kazakhstan: 3-year English-taught IT Bachelor’s across 6 schools, 2026–2027 KZT 2,500,000 fee, AET exam, M094/M072 CT Master’s, and My DU Mobile.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Degree duration & medium', value: '3-year Bachelor’s & 2-year Master’s degrees taught in English in Astana, Kazakhstan' },
      { label: 'Six academic schools', value: 'Software Engineering, AI & Data Science, Cybersecurity, Intelligent Systems, Creative Industries & Digital Public Admin' },
      { label: 'Published UG tuition', value: 'KZT 2,500,000 per year on the 2026–2027 Bachelor’s price list (state grants & discounts available)' },
      { label: 'Master’s intake windows', value: 'CT ≥75/150 (M094 IT & M072 Management); My DU Mobile + in-person originals by 28 August / 26 Dec–10 Jan' },
    ],
    sections: [
      {
        headingEn: 'Three-year English IT Bachelor’s degrees & six specialized schools',
        bodyEn:
          'Founded in Astana with the Nursultan Nazarbayev Educational Foundation to advance digital transformation, Astana IT University (AITU) delivers an accelerated three-year English-taught Bachelor’s curriculum and two-year English-taught Master’s degrees backed by international IT vendor labs (including Cisco, Huawei, and Kaspersky).\n\nUndergraduate programmes span six schools: School of Software Engineering (Software Engineering); School of Artificial Intelligence and Data Science (Computer Science, Big Data Analysis, Mathematical and Computational Science); School of Cybersecurity (Cybersecurity, Smart Security Technologies); School of Intelligent Systems (Industrial IoT, Electronic Engineering, Smart Technologies, Digital Technologies in Nuclear Power Engineering); School of Creative Industries (Media Technologies, Digital Journalism); and School of Digital Public Administration (Digital Public Administration, Digital Jurisprudence, AI Business, IT Management, IT Entrepreneurship).',
        sourceUrls: [
          'https://astanait.edu.kz/en/about-aitu',
          'https://astanait.edu.kz/en/bachelor',
          'https://astanait.edu.kz/en/master',
        ],
      },
      {
        headingEn: 'Undergraduate state grants, AET Entrance Exam & 2026–2027 fee schedule',
        audience: 'domestic',
        bodyEn:
          'School-leavers and college graduates apply to AITU either through Kazakhstan’s State Educational Grant Competition or on a paid basis, completing the AET Entrance Exam (or creative examinations for creative-industry tracks). AITU’s published 2026–2027 educational-services price list sets paid Bachelor’s tuition at KZT 2,500,000, alongside published fee-paying student discount and scholarship regulations.',
        sourceUrls: [
          'https://astanait.edu.kz/en/bachelor',
        ],
      },
      {
        headingEn: 'Master’s M094 & M072 Comprehensive Testing and My DU Mobile registration',
        bodyEn:
          'AITU’s nine two-year English-taught Master’s programmes fall under two Educational Program Groups: M094 Information Technology (Applied Data Analytics, Computational Sciences, Computer Science and Engineering, Secure Software Engineering, Media Technologies, and Applied Artificial Intelligence — tested on Algorithms and Data Structures plus Databases) and M072 Management (Project Management, Digital Public Administration and Services, and Digital Business and AI Technologies — tested on Management and Business Organization).\n\nCandidates sit National Testing Center Comprehensive Testing (CT) in Summer (20 July–10 August) or Winter (18 November–11 December), requiring at least 75/150 points (≥25 foreign language, ≥7 readiness, ≥7 in each major discipline), upload files in the My DU Mobile app, and deliver physical originals in person during 15–28 August or 26 December–10 January.',
        sourceUrls: [
          'https://astanait.edu.kz/en/master',
        ],
      },
      {
        headingEn: 'Foreign diploma nostrification, Form 075 medicals & international entry',
        audience: 'international',
        bodyEn:
          'Applicants holding foreign secondary or bachelor’s credentials must submit notarised translations together with official nostrification of foreign education documents, Form 075 medical clearance (including chest X-ray/doctor’s report and eGov dispensary certificates where applicable), and any available IELTS or TOEFL iBT/ITP certificates through My DU Mobile before presenting originals at the Astana Admissions Office.\n\nThis is general guidance, not immigration or financial advice; rules change frequently — verify current AET dates, credit-fee schedules, nostrification timelines, and Kazakh study-visa steps on astanait.edu.kz before applying.',
        sourceUrls: [
          'https://astanait.edu.kz/en/bachelor',
          'https://astanait.edu.kz/en/master',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long is a Bachelor’s degree at Astana IT University and what is the 2026–2027 fee?',
        answerEn:
          'Astana IT University’s Bachelor’s programmes run for three years in English, with paid tuition listed at KZT 2,500,000 on the published 2026–2027 price list alongside state-grant and fee-discount routes.',
        sourceUrls: ['https://astanait.edu.kz/en/bachelor'],
      },
      {
        questionEn: 'Can Master’s applicants complete Astana IT University enrollment solely through the My DU Mobile app?',
        answerEn:
          'No. Uploading documents and obtaining preliminary approval in the My DU Mobile app is only Step 2; full enrollment requires bringing original documents (including nostrification for foreign degrees and Form 075 medical records) in person by the enrollment deadline.',
        sourceUrls: ['https://astanait.edu.kz/en/master'],
      },
    ],
    relatedExamSlugs: ['ct-kazakhstan', 'unt-kazakhstan', 'ielts', 'toefl'],
    relatedCollegeSlugs: [
      'astana-it-university',
      'nazarbayev-university',
      'eurasian-national-university',
      'astana-medical-university',
    ],
    relatedGuideSlugs: [
      'eurasian-national-university-admission-guide',
      'nazarbayev-university-kazakhstan-in-depth',
      'astana-medical-university-admission-guide',
    ],
    sources: [
      { label: 'Astana IT University — About AITU & Accreditation', url: 'https://astanait.edu.kz/en/about-aitu' },
      { label: 'Astana IT University — Bachelor’s Schools, AET Exam & 2026–2027 Price List', url: 'https://astanait.edu.kz/en/bachelor' },
      { label: 'Astana IT University — Master’s Programs, CT (M094/M072) & My DU Mobile Steps', url: 'https://astanait.edu.kz/en/master' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Astana IT University admission guide', 'AITU Kazakhstan 3 year IT bachelor', 'Astana IT University CT M094 My DU', 'study computer science AI Astana'],
    tags: ['more-russia-cis-universities', 'russia-cis-fields-and-careers-more'],
  },

  // ─────────────────────────── EAST & SOUTHEAST ASIA (2) ───────────────────────────
  {
    slug: 'kyoto-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Kyoto Institute of Technology Admission: IGP, TOEIC & Design',
    descriptionEn:
      'Step-by-step admission guide to Kyoto Institute of Technology (KIT) in Matsugasaki, Kyoto: School of Science and Technology, Da Vinci AO exam, TOEIC graduate admissions, and the English IGP.',
    readMinutes: 6,
    keyFacts: [
      { label: 'National university', value: 'National University Corporation in Matsugasaki, Sakyo-ku, Kyoto (chartered 1949; 2004/2006 reorganisation)' },
      { label: 'Academic structure', value: 'Single undergraduate School of Science and Technology + Master’s & Doctoral fields incl. Chiang Mai Joint MArch' },
      { label: 'Regular graduate entry', value: 'Privately-financed April & late-September intakes (Japanese exams + official TOEIC score for most majors)' },
      { label: 'English graduate route', value: 'International Graduate Program (IGP): prior supervisor contact + CEFR B2 English test' },
    ],
    sections: [
      {
        headingEn: 'Matsugasaki campus in northeast Kyoto & School of Science and Technology',
        bodyEn:
          'Formed in 1949 from century-old Kyoto predecessor schools in applied arts/design and textile science and consolidated on its Matsugasaki campus (Sakyo-ku, Kyoto) in 1968, National University Corporation Kyoto Institute of Technology (KIT) unifies all undergraduate education under its School of Science and Technology.\n\nUndergraduate, Master’s, and Doctoral programmes span Applied Biology, Materials Science (Applied/Functional Chemistry, Innovative Materials, Materials Synthesis), Engineering Design (Electronics, Information Science, Mechanical Engineering / Mechanophysics / Mechanodesign), Design and Architecture (including the Joint Master’s Degree Program in Architecture with Chiang Mai University), and Fiber Science and Engineering (Advanced Fibro-Science and Biobased Materials Science).',
        sourceUrls: [
          'https://www.kit.ac.jp/en/about-us/history-en/',
          'https://www.kit.ac.jp/en/academic-programs/',
        ],
      },
      {
        headingEn: 'Japanese-medium undergraduate admission & the Da Vinci (AO) Exam',
        audience: 'domestic',
        bodyEn:
          'Regular undergraduate instruction at KIT is conducted in Japanese. Alongside standard national university entrance examinations, KIT’s Admission Center (established April 2001) administers the university’s Admissions Office (AO) entrance examination—known as the Da Vinci Exam—and assigns pre-enrollment academic coursework to admitted Da Vinci examinees ahead of matriculation.',
        sourceUrls: [
          'https://www.kit.ac.jp/en/research/admission-center/',
          'https://www.kit.ac.jp/en/prospective_student/masters-programs/',
        ],
      },
      {
        headingEn: 'Privately-financed Master’s (TOEIC) vs English-taught IGP admissions',
        bodyEn:
          'International graduate candidates choose between two distinct structures. First, Special Admissions for Privately-Financed International Graduate Students run twice yearly—late October application / early December exam for April intake, and mid-June application / mid-August exam for late-September intake—where entrance exams and most classes are in Japanese and most majors require an official TOEIC score.\n\nSecond, KIT’s International Graduate Program (IGP) delivers classes and research supervision in English. Before applying (for example, the 2–13 November 2026 Fall 2027 window), IGP applicants must contact a prospective KIT supervisor to agree on a research plan and hold an English proficiency test certifying at least CEFR level B2.',
        sourceUrls: [
          'https://www.kit.ac.jp/en/prospective_student/masters-programs/',
          'https://www.kit.ac.jp/en/prospective_student/international-graduate-program/',
        ],
      },
      {
        headingEn: 'MEXT EFM/STL scholarship quotas, Step 1–2 filing & Japan student visas',
        audience: 'international',
        bodyEn:
          'On its AY2027 IGP notice, KIT advises that MEXT University-Recommendation and KIT Fund scholarships are restricted to applicants in the EFM / STL sub-programs rather than the IGP General Program (EFM/STL candidates can be considered for both awards simultaneously, receiving one if selected), while embassy-recommended MEXT candidates apply via Japanese missions abroad.\n\nAdmitted international degree students enter Japan under the Student status of residence via a Certificate of Eligibility. This is general guidance, not immigration advice; rules change frequently — verify current IGP Form 1 email/Internet Application System instructions, national university tuition waivers, and COE steps on kit.ac.jp before acting.',
        sourceUrls: [
          'https://www.kit.ac.jp/en/prospective_student/international-graduate-program/',
          'https://www.kit.ac.jp/en/prospective_student/masters-programs/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English test is required for regular privately-financed Master’s admissions vs IGP at KIT?',
        answerEn:
          'Under Special Admissions for Privately-Financed International Graduate Students (conducted in Japanese for April and late-September entry), most programmes require an official TOEIC score, whereas the English-taught International Graduate Program (IGP) requires a test certifying at least CEFR B2 plus prior supervisor contact.',
        sourceUrls: [
          'https://www.kit.ac.jp/en/prospective_student/masters-programs/',
          'https://www.kit.ac.jp/en/prospective_student/international-graduate-program/',
        ],
      },
      {
        questionEn: 'What is the Da Vinci Exam at Kyoto Institute of Technology?',
        answerEn:
          'The Da Vinci Exam is KIT’s Admissions Office (AO) undergraduate entrance examination run by the KIT Admission Center, which also assigns mandatory pre-enrollment academic tasks to successful examinees.',
        sourceUrls: ['https://www.kit.ac.jp/en/research/admission-center/'],
      },
    ],
    relatedExamSlugs: ['toeic', 'ielts', 'toefl', 'eju'],
    relatedCollegeSlugs: [
      'kyoto-institute-of-technology',
      'kyoto-university',
      'ritsumeikan-university',
      'nagoya-institute-of-technology',
    ],
    relatedGuideSlugs: [
      'kyoto-university-admission-guide',
      'ritsumeikan-university-admission-guide',
      'living-as-a-student-in-kyoto',
    ],
    sources: [
      { label: 'Kyoto Institute of Technology — History (1949 Founding & School of Science and Technology)', url: 'https://www.kit.ac.jp/en/about-us/history-en/' },
      { label: 'Kyoto Institute of Technology — Academic Programs & Chiang Mai Joint MArch', url: 'https://www.kit.ac.jp/en/academic-programs/' },
      { label: 'Kyoto Institute of Technology — Admission Center & Da Vinci (AO) Exam', url: 'https://www.kit.ac.jp/en/research/admission-center/' },
      { label: 'Kyoto Institute of Technology — Master’s Programs & TOEIC Requirement', url: 'https://www.kit.ac.jp/en/prospective_student/masters-programs/' },
      { label: 'Kyoto Institute of Technology — International Graduate Program (IGP) AY2027', url: 'https://www.kit.ac.jp/en/prospective_student/international-graduate-program/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Kyoto Institute of Technology admission guide', 'KIT Kyoto IGP MEXT EFM STL', 'Da Vinci Exam Kyoto Institute of Technology', 'KIT Kyoto Design Architecture graduate'],
    tags: ['japan-even-more-universities'],
  },

  {
    slug: 'nagoya-city-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Nagoya City University Admission: 8 Faculties & Proxy Rules',
    descriptionEn:
      'Step-by-step admission guide to Nagoya City University (NCU) in Nagoya, Japan: four Nagoya campuses, eight undergraduate faculties, April/October graduate exams, and the in-Japan proxy postal rule.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & status', value: 'Municipal public research university in Nagoya, Japan (established April 1950)' },
      { label: 'Four Nagoya campuses', value: 'Sakurayama (Kawasumi), Takiko (Yamanohata), Tanabe-dori (Mizuho-ku) & Kita Chikusa (Chikusa-ku)' },
      { label: 'Academic breadth', value: '8 undergraduate faculties/schools (incl. Medicine, Pharmacy, Design & Data Science) & 7 graduate schools' },
      { label: 'Overseas filing rule', value: 'Direct overseas postal mail is not accepted; applicants abroad submit A4 forms via a proxy in Japan' },
    ],
    sections: [
      {
        headingEn: 'Four Nagoya campuses & eight municipal faculties since 1950',
        bodyEn:
          'Established in April 1950, Nagoya City University (NCU) is Nagoya’s municipal public comprehensive research university, distinct from both national Nagoya University and Nagoya Institute of Technology. Campus facilities span four Nagoya locations: Sakurayama Campus (Kawasumi, Mizuho-ku — hosting Medical School and University Hospital), Takiko Campus (Yamanohata, Mizuho-ku), Tanabe-dori Campus (Mizuho-ku — Pharmaceutical Sciences), and Kita Chikusa Campus (Chikusa-ku — Design and Architecture).\n\nNCU comprises eight undergraduate faculties/schools—Medical School, Faculty of Pharmaceutical Sciences, Faculty of Economics, School of Humanities and Social Sciences, School of Design and Architecture, School of Nursing, School of Biology and Integrated Sciences, and School of Data Science—paired with seven Graduate Schools.',
        sourceUrls: [
          'https://www.nagoya-cu.ac.jp/english/about/profile/history/',
          'https://www.nagoya-cu.ac.jp/english/faculty/',
        ],
      },
      {
        headingEn: 'Japanese-medium undergraduate entry & municipal university exams',
        audience: 'domestic',
        bodyEn:
          'Undergraduate education across NCU’s eight faculties and schools is delivered primarily in Japanese. Domestic candidates and Japanese-proficient applicants enter through Japan’s public-university examination tracks and faculty-specific screening guidelines published on NCU’s Japanese admissions portal.',
        sourceUrls: [
          'https://www.nagoya-cu.ac.jp/english/faculty/',
          'https://www.nagoya-cu.ac.jp/english/study/',
        ],
      },
      {
        headingEn: 'April & October graduate admissions, eligibility screening & research students',
        bodyEn:
          'NCU’s English international admissions pages publish Master’s, Doctoral (three-year Ph.D. and four-year clinical/medical/pharmaceutical Ph.D., including the Cooperative Major in Nanopharmaceutical Science), and non-degree Research Student guidelines across Medical Sciences, Pharmaceutical Sciences, Economics, Design and Architecture, and Nursing for both October and April enrollment.\n\nFor example, the Graduate School of Medical Sciences schedules October-enrollment exams in August and two April-enrollment exam sittings in November and February. Applicants without a standard Japanese 16-year/master’s qualification first submit prescribed Eligibility Screening forms (such as Forms M-4/D-4 or P2/P3) plus a faculty supervisor’s permission letter where required.',
        sourceUrls: [
          'https://www.nagoya-cu.ac.jp/english/faculty/',
          'https://www.nagoya-cu.ac.jp/english/faculty/admissions/med/',
          'https://www.nagoya-cu.ac.jp/english/faculty/admissions/phar/',
        ],
      },
      {
        headingEn: 'Mandatory in-Japan proxy rule, tuition waivers & Student residence status',
        audience: 'international',
        bodyEn:
          'A critical procedural rule highlighted across NCU’s graduate guidelines (including Medical Sciences and Economics) is that direct postal applications from overseas are not accepted: every prescribed form must be printed single-sided on A4 paper, and applicants residing outside Japan must entrust submission to a proxy residing in Japan.\n\nNCU’s International Exchange Center supports enrolled international students with MEXT Scholarships, Tuition Fee Waiver applications, dormitories, Japanese language classes, and Certificate of Eligibility / period-of-stay renewals. This is general guidance, not immigration advice; rules change frequently — verify faculty-specific guidebooks, eligibility-screening deadlines, and Japan Student visa procedures on nagoya-cu.ac.jp before acting.',
        sourceUrls: [
          'https://www.nagoya-cu.ac.jp/english/faculty/admissions/med/',
          'https://www.nagoya-cu.ac.jp/english/faculty/admissions/econ/',
          'https://www.nagoya-cu.ac.jp/english/study/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I mail a graduate application package directly from outside Japan to Nagoya City University?',
        answerEn:
          'No. NCU’s graduate admissions pages state that applications sent directly by post from overseas are not accepted; overseas applicants must print prescribed forms single-sided on A4 paper and submit them through a proxy residing in Japan.',
        sourceUrls: [
          'https://www.nagoya-cu.ac.jp/english/faculty/admissions/med/',
          'https://www.nagoya-cu.ac.jp/english/faculty/admissions/econ/',
        ],
      },
      {
        questionEn: 'Which campuses and faculties make up Nagoya City University?',
        answerEn:
          'Founded in 1950, NCU spans Sakurayama, Takiko, Tanabe-dori, and Kita Chikusa campuses in Nagoya across eight undergraduate units: Medicine, Pharmaceutical Sciences, Economics, Humanities and Social Sciences, Design and Architecture, Nursing, Biology and Integrated Sciences, and Data Science.',
        sourceUrls: [
          'https://www.nagoya-cu.ac.jp/english/about/profile/history/',
          'https://www.nagoya-cu.ac.jp/english/faculty/',
        ],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'ielts', 'toefl'],
    relatedCollegeSlugs: [
      'nagoya-city-university',
      'nagoya-university',
      'nagoya-institute-of-technology',
      'kyoto-institute-of-technology',
    ],
    relatedGuideSlugs: [
      'nagoya-university-admission-guide',
      'nagoya-institute-of-technology-admission-guide',
      'kyoto-institute-of-technology-admission-guide',
    ],
    sources: [
      { label: 'Nagoya City University — History (Established April 1950)', url: 'https://www.nagoya-cu.ac.jp/english/about/profile/history/' },
      { label: 'Nagoya City University — Eight Faculties, Seven Graduate Schools & Four Campuses', url: 'https://www.nagoya-cu.ac.jp/english/faculty/' },
      { label: 'Nagoya City University — Study at NCU (MEXT, Tuition Waivers & Dormitories)', url: 'https://www.nagoya-cu.ac.jp/english/study/' },
      { label: 'Nagoya City University — Graduate School of Medical Sciences Admissions', url: 'https://www.nagoya-cu.ac.jp/english/faculty/admissions/med/' },
      { label: 'Nagoya City University — Graduate School of Pharmaceutical Sciences Admissions', url: 'https://www.nagoya-cu.ac.jp/english/faculty/admissions/phar/' },
      { label: 'Nagoya City University — Graduate School of Economics Guidelines & Proxy Rule', url: 'https://www.nagoya-cu.ac.jp/english/faculty/admissions/econ/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Nagoya City University admission guide', 'NCU Nagoya graduate PhD medical pharmaceutical', 'Nagoya City University proxy application rule', 'public universities in Nagoya Japan'],
    tags: ['japan-even-more-universities'],
  },

  // ─────────────────────────── USA (1) ───────────────────────────
  {
    slug: 'kapiolani-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Kapiʻolani Community College Admission: UH Apply & F-1 Tiers',
    descriptionEn:
      'Step-by-step admission guide to Kapiʻolani Community College in Honolulu, Hawaiʻi: Diamond Head campus, ACCJC-accredited AA/AS degrees, $0/$25 UH application rules, and 3-tier F-1 English placement.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Public UH System community college on Diamond Head slopes in Honolulu (est. 1946; ACCJC accredited)' },
      { label: 'Credentials & credit', value: 'AA, AS, Academic Subject, Achievement & Competence certificates + AP, CLEP & IB credit' },
      { label: 'Domestic deadlines & fee', value: 'August 1 (Fall) & December 15 (Spring); $0 Hawaiʻi resident / stationed military, $25 non-resident' },
      { label: 'F-1 placement tiers', value: 'Paul S. Honda International Center places F-1 students into IEP, ESOL 94, or ESL 100 (updated Fall 2027 scores)' },
    ],
    sections: [
      {
        headingEn: 'Diamond Head campus in Honolulu, ACCJC accreditation & UH transfer pathways',
        bodyEn:
          'Founded in 1946 as Kapiʻolani Technical School and integrated into the University of Hawaiʻi System in 1965 (adopting its current name in 1966), Kapiʻolani Community College sits on the slopes of Diamond Head in Honolulu near Waikīkī and holds institutional accreditation from the Accrediting Commission for Community and Junior Colleges (ACCJC, reaffirmed 2026).\n\nAcademic pathways span Liberal Arts and Hawaiian Studies (Associate in Arts, AA), Business and Accounting, Computer Science and Information Technology, Culinary and Pastry Arts, Hospitality and Tourism, Education, Natural Sciences and Engineering, Social Sciences, and Allied Healthcare (Associate in Science degrees in Radiologic Technology, Respiratory Care, Physical Therapist Assistant, and Occupational Therapy Assistant), plus Prior Learning Assessment credit via AP Exams, CLEP, and International Baccalaureate.',
        sourceUrls: [
          'https://www.kapiolani.hawaii.edu/about/history/',
          'https://www.kapiolani.hawaii.edu/about/accreditation/',
          'https://www.kapiolani.hawaii.edu/programs/',
        ],
      },
      {
        headingEn: 'U.S. domestic five-step application, $0/$25 fee & Fall/Spring deadlines',
        audience: 'domestic',
        bodyEn:
          'Domestic first-time and transfer applicants apply online through the University of Hawaiʻi System portal by 1 August for Fall term or 15 December for Spring term. There is $0 application fee for Hawaiʻi residents and active-duty U.S. military personnel or eligible dependents stationed in Hawaiʻi (with military orders), and a non-refundable $25 fee for non-Hawaiʻi residents.\n\nAccepted students activate their MyUH account (myuh.hawaii.edu), complete First Year Experience Online New Student Orientation, satisfy Hawaiʻi health clearances, and meet with an academic counselor prior to second-semester registration.',
        sourceUrls: [
          'https://www.kapiolani.hawaii.edu/admissions/first-time/',
        ],
      },
      {
        headingEn: 'Three-level F-1 English placement: IEP, ESOL 94 & ESL 100 (plus Fall 2027 updates)',
        bodyEn:
          'Through the Paul S. Honda International Center (HIC), Kapiʻolani CC places incoming F-1 students into one of three English tiers using TOEFL (institution code 4377), IELTS, Duolingo English Test (DET), Cambridge English, TOEIC, or EIKEN: (1) Intensive English Program (IEP, non-credit preparatory — IELTS 4.5, DET 70/50 production, TOEIC 430, Cambridge PET, or EIKEN Pre-2); (2) ESOL 94 plus credit classes (IELTS 6.0, DET 95/75 production, TOEIC 650, Cambridge B2 First/FCE, or EIKEN 2A); or (3) ESL 100 college-level Foundation Writing plus full credit classes (IELTS 7.5, DET 125/105 production, TOEIC 945 with 180 Writing, Cambridge C1 Advanced/CAE, or EIKEN Grade 1).\n\nPublished score revisions taking effect in Fall 2027 adjust IELTS for ESL 100 from 7.5 to 7.0, while raising Duolingo thresholds from 95 to 105 for ESOL 94 and from 125 to 135 for ESL 100.',
        sourceUrls: [
          'https://www.kapiolani.hawaii.edu/admissions/international-f-1/',
          'https://www.kapiolani.hawaii.edu/support-and-campus-life/international-student-services/honda-international-center/',
        ],
      },
      {
        headingEn: 'International F-1 application forms, deferred $25 fee & Form I-20 timing',
        audience: 'international',
        bodyEn:
          'Applicants outside the United States who do not yet hold an F-1 visa are advised to apply three to six months ahead of international deadlines by submitting the UH System Application Form and the Supplementary Information Form for Undergraduate International Applications. International applicants do not pay the $25 non-refundable application fee at submission; instead, the $25 fee is billed only after acceptance and enrollment.\n\nAdmitted international students receive Form I-20 for U.S. SEVIS/F-1 visa processing. This is general guidance, not immigration or financial advice; rules change frequently — verify current international term deadlines, financial-support affidavit amounts, and USCIS/State Department F-1 rules on kapiolani.hawaii.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.kapiolani.hawaii.edu/admissions/international-f-1/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do international F-1 applicants pay the $25 application fee at Kapiʻolani Community College?',
        answerEn:
          'International F-1 applicants do not pay the $25 fee when submitting their application; the non-refundable $25 fee is charged only once the student is accepted and enrolls at Kapiʻolani Community College.',
        sourceUrls: ['https://www.kapiolani.hawaii.edu/admissions/international-f-1/'],
      },
      {
        questionEn: 'How are IELTS and Duolingo English Test placement scores changing at Kapiʻolani CC for Fall 2027?',
        answerEn:
          'Effective Fall 2027, the IELTS score required for direct ESL 100 placement changes from 7.5 to 7.0, while Duolingo English Test minimums increase from 95 to 105 for ESOL 94 and from 125 to 135 for ESL 100.',
        sourceUrls: ['https://www.kapiolani.hawaii.edu/admissions/international-f-1/'],
      },
    ],
    relatedExamSlugs: [
      'toefl',
      'ielts',
      'duolingo-english-test',
      'cambridge-b2-first',
      'cambridge-c1-advanced',
      'toeic',
      'ap-exams',
      'clep',
      'international-baccalaureate',
    ],
    relatedCollegeSlugs: [
      'kapiolani-community-college',
      'university-of-hawaii-at-manoa',
      'hawaii-pacific-university',
      'university-of-hawaii-at-hilo',
    ],
    relatedGuideSlugs: [
      'university-of-hawaii-at-manoa-admission-guide',
      'hawaii-pacific-university-admission-guide',
      'university-of-hawaii-at-hilo-admission-guide',
    ],
    sources: [
      { label: 'Kapiʻolani Community College — History (1946 Founding & UH System Integration)', url: 'https://www.kapiolani.hawaii.edu/about/history/' },
      { label: 'Kapiʻolani Community College — ACCJC Accreditation (Reaffirmed 2026)', url: 'https://www.kapiolani.hawaii.edu/about/accreditation/' },
      { label: 'Kapiʻolani Community College — Programs of Study (AA, AS & Certificates)', url: 'https://www.kapiolani.hawaii.edu/programs/' },
      { label: 'Kapiʻolani Community College — First-Time Domestic Students ($0/$25 Fee & Deadlines)', url: 'https://www.kapiolani.hawaii.edu/admissions/first-time/' },
      { label: 'Kapiʻolani Community College — International Students (F-1 Visa) & English Tiers', url: 'https://www.kapiolani.hawaii.edu/admissions/international-f-1/' },
      { label: 'Kapiʻolani Community College — Paul S. Honda International Center (HIC)', url: 'https://www.kapiolani.hawaii.edu/support-and-campus-life/international-student-services/honda-international-center/' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Kapiolani Community College admission guide', 'Kapiolani CC Honolulu F-1 IELTS Duolingo', 'UH community college transfer Manoa', 'Honda International Center Kapiolani'],
    tags: ['us-public-university-admissions', 'us-student-life-and-logistics'],
  },

  // ─────────────────────────── INDIA (2) ───────────────────────────
  {
    slug: 'cept-university-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'CEPT University Ahmedabad Admission: Studios, GATE & Aid',
    descriptionEn:
      'Step-by-step admission guide to CEPT University in Navrangpura, Ahmedabad: 5 faculties + Foundation Program, 5-year B.Arch/B.Des/BCE/BUD, 2-year PG & GATE scores, 20%–60% means aid, and zero NRI/management seats.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & recognition', value: 'Kasturbhai Lalbhai Campus, Navrangpura, Ahmedabad; Gujarat Act 2005, UGC 2(f) 2007 & GoI CoE (2023)' },
      { label: 'Academic structure', value: 'Faculties of Architecture, Planning, Technology, Design & Management + 1-year CEPT Foundation Program' },
      { label: 'Merit-only seat policy', value: 'Zero Management, NRI, or Donation seats at both undergraduate and postgraduate levels' },
      { label: 'Financial support', value: '20%–60% Pre-Admission Means Scholarship (< INR 12 lakh family income) + 50% bank-loan interest subsidy' },
    ],
    sections: [
      {
        headingEn: 'Kasturbhai Lalbhai Campus in Ahmedabad, five faculties & Foundation Year',
        bodyEn:
          'Tracing its academic roots to the School of Architecture founded in 1962 by the Ahmedabad Education Society, CEPT University (Centre for Environmental Planning and Technology) at Kasturbhai Lalbhai Campus on University Road, Navrangpura, Ahmedabad was incorporated by the Government of Gujarat in 2005, recognised under Section 2(f) of the UGC Act in 2007, named a Gujarat Centre of Excellence in 2022, and designated one of four Government of India Centres of Excellence in Urban Planning and Design since 2023.\n\nStudio-based education spans the Faculty of Architecture (1962), Faculty of Planning (1972), Faculty of Technology (1982), Faculty of Design (1991), and Faculty of Management (2013), anchored for all incoming undergraduates by the common one-year (40-credit) CEPT Foundation Program established in 2017.',
        sourceUrls: [
          'https://cept.ac.in/about-cept-university',
          'https://cept.ac.in/admission-at-cept/admissions-faqs',
        ],
      },
      {
        headingEn: 'Five-year UG degrees, two-year PG programmes, GATE & zero management seats',
        audience: 'domestic',
        bodyEn:
          'Active five-year (200-credit, 10-semester) undergraduate degrees comprise Bachelor’s in Architecture (B.Arch), Bachelor’s in Design (B.Des Hons. — Product, Communication, or Multidisciplinary pathways chosen after Year 2), studio-based Bachelor’s in Civil Engineering (BCE), and Bachelor’s in Urban Design (BUD; note that standalone Bachelor’s in Interior Design admissions have been closed since 2023). Full-time two-year postgraduate degrees span 17 specialised M.Arch, M.Plan, M.Tech, M.Des, and MBA tracks—including Building Energy Performance, Structural Engineering Design, Construction Engineering & Management, Urban Planning, Urban Management, and Real Estate—plus PhD programmes in Architecture, Planning, and Technology; CEPT also accepts GATE 2027 scores for postgraduate admissions.\n\nApplications are filed online at admissions.cept.ac.in (allowing multi-programme applications under one login), and CEPT enforces a strict policy of zero Management, NRI, or Donation seats.',
        sourceUrls: [
          'https://cept.ac.in/programs',
          'https://cept.ac.in/admission-at-cept',
          'https://cept.ac.in/programs/bachelors-in-architecture',
          'https://cept.ac.in/programs/bachelors-in-design',
          'https://cept.ac.in/admission-at-cept/admissions-faqs',
        ],
      },
      {
        headingEn: 'Pre-Admission Means Scholarships (20%–60%) & 50% loan-interest subsidy',
        bodyEn:
          'Roughly 25% of CEPT’s 2,100+ full-time students receive financial aid each year. Applicants from families with annual income below INR 12 lakh can submit a Pre-Admission Means Scholarship application simultaneously inside “My Application” immediately after paying the programme application fee—receiving a confirmed 20% to 60% tuition-fee scholarship at the time of admission.\n\nEnrolled students can also earn paid teaching and student assistantships and access a 50% subsidy on interest paid on education loans (through partner or hometown banks) under CEPT University criteria.',
        sourceUrls: [
          'https://cept.ac.in/admission-at-cept',
          'https://cept.ac.in/admission-at-cept/admissions-faqs',
        ],
      },
      {
        headingEn: 'International equivalence review, digital portfolio & video interview',
        audience: 'international',
        bodyEn:
          'Foreign nationals can submit admission enquiries and online applications year-round. Accounting for structural differences across Indian, European, and American credentials, each faculty evaluates international applications on academic equivalence, English-language transcripts/GPA, written and spoken English fluency, an uploaded digital studio/design portfolio, and a Stage II video-conferencing personal interview before issuing a formal offer letter for Indian Student Visa application.\n\nThis is general guidance, not immigration or financial advice; rules change frequently — verify programme-specific eligibility tests (such as CoA/NATA rules for B.Arch), annual tuition, and Indian Student Visa rules on cept.ac.in before applying.',
        sourceUrls: [
          'https://cept.ac.in/admission-at-cept/international-students-admission-information',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does CEPT University have Management, NRI, or Donation quota seats?',
        answerEn:
          'No. CEPT University’s official Undergraduate and Postgraduate Admissions FAQs explicitly state that there are no Management, NRI, or Donation seats in any programme.',
        sourceUrls: ['https://cept.ac.in/admission-at-cept/admissions-faqs'],
      },
      {
        questionEn: 'Who qualifies for CEPT University’s Pre-Admission Means Scholarship and how much does it cover?',
        answerEn:
          'Applicants with annual family income below INR 12 lakh can apply inside the admissions portal right after paying the programme application fee; awards range from 20% to 60% of total tuition fees and are communicated at admission.',
        sourceUrls: ['https://cept.ac.in/admission-at-cept/admissions-faqs'],
      },
    ],
    relatedExamSlugs: ['gate', 'nata', 'uceed', 'ceed'],
    relatedCollegeSlugs: [
      'cept-university',
      'nid-ahmedabad',
      'iim-ahmedabad',
      'spa-vijayawada',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nid-ahmedabad',
      'how-to-get-admission-in-iim-ahmedabad',
      'aiu-equivalence-certificate-foreign-boards-and-degrees-india',
    ],
    sources: [
      { label: 'CEPT University — About CEPT (1962 Founding School, 2005 University Act & 6 Academic Units)', url: 'https://cept.ac.in/about-cept-university' },
      { label: 'CEPT University — Undergraduate, Postgraduate & Doctoral Programs Directory', url: 'https://cept.ac.in/programs' },
      { label: 'CEPT University — Bachelor’s in Architecture (5 Years / 200 Credits)', url: 'https://cept.ac.in/programs/bachelors-in-architecture' },
      { label: 'CEPT University — Bachelor’s in Design (Hons.) Pathways & Foundation Year', url: 'https://cept.ac.in/programs/bachelors-in-design' },
      { label: 'CEPT University — Admission at CEPT & GATE 2027 Postgraduate Acceptance', url: 'https://cept.ac.in/admission-at-cept' },
      { label: 'CEPT University — Admissions FAQs (Zero NRI/Management Seats & 20%–60% Aid)', url: 'https://cept.ac.in/admission-at-cept/admissions-faqs' },
      { label: 'CEPT University — International Students Admission Information', url: 'https://cept.ac.in/admission-at-cept/international-students-admission-information' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['CEPT University admission guide', 'CEPT Ahmedabad BArch BDes Urban Planning', 'CEPT Pre Admission Means Scholarship', 'CEPT GATE postgraduate admission'],
    tags: ['university-specific-admissions'],
  },

  {
    slug: 'andhra-university-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'Andhra University Visakhapatnam Admission: Colleges & GATE',
    descriptionEn:
      'Step-by-step admission guide to Andhra University in Waltair, Visakhapatnam: 1926 Madras University Act charter, NAAC A++ (3.74), 8 constituent colleges, Engineering & Pharma tracks, and international admissions.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & accreditation', value: 'State public university at Waltair, Visakhapatnam (Madras University Act 1926; NAAC A++ score 3.74 through 2030)' },
      { label: 'Constituent colleges', value: 'Arts & Commerce, Science & Technology, Engineering (AUCE), Women’s Engineering, Law, Pharmacy, IASE & SIB' },
      { label: 'Engineering & Pharma scale', value: '160-acre AUCE North Campus (16 UG & 28 PG courses); B.Pharm, Pharm.D & 8 M.Pharm specialisations' },
      { label: 'Admissions & global office', value: 'Directorate of Admissions + Dean of International Student Affairs & International Students Hostel' },
    ],
    sections: [
      {
        headingEn: 'Waltair & North Campus in Visakhapatnam and eight constituent colleges',
        bodyEn:
          'Established in 1926 under the Madras University Act at Waltair Junction, Visakhapatnam, Andhra Pradesh and accredited by NAAC with an A++ grade (3.74/4.00 score valid for seven years from 2023 to 2030), Andhra University operates as a residential teaching-cum-affiliating public university overlooking the Bay of Bengal.\n\nOn-campus teaching spans eight constituent colleges and schools: College of Arts & Commerce (21 departments, 26+ PG programmes), College of Science & Technology (20 departments, 31 M.Sc. programmes, ~125 Ph.D.s/year), College of Engineering (AUCE, on the 160-acre North Campus with 16 UG and 28 PG programmes), College of Engineering for Women, Dr. B.R. Ambedkar College of Law (founded 1945), College of Pharmaceutical Sciences (pioneered 1937; B.Pharm, Pharm.D, and 8 M.Pharm specialisations), Institute of Advanced Studies in Education (IASE), and School of International Business (SIB), plus the Centre for Distance & Online Education.',
        sourceUrls: [
          'https://www.andhrauniversity.edu.in/history.php',
          'https://www.andhrauniversity.edu.in/administrative-setup.php',
          'https://www.andhrauniversity.edu.in/colleges/col-arts.php',
          'https://www.andhrauniversity.edu.in/colleges/col-engg.php',
          'https://www.andhrauniversity.edu.in/colleges/col-pharma.php',
          'https://www.andhrauniversity.edu.in/colleges/col-science.php',
          'https://www.andhrauniversity.edu.in/colleges/col-law.php',
        ],
      },
      {
        headingEn: 'State entrance counselling, Directorate of Admissions, GATE & UGC NET',
        audience: 'domestic',
        bodyEn:
          'Domestic students enter Andhra University’s undergraduate engineering, pharmacy, law, arts, commerce, and science degrees through Andhra Pradesh’s state common entrance and counselling channels alongside the university’s Directorate of Admissions (DOA).\n\nAt postgraduate and doctoral levels, AUCE supports GATE-qualified engineering pathways alongside state PG admissions, while research scholars across Arts & Commerce and Science & Technology qualify through UGC NET, JRF, CSIR NET, and AP SET fellowships.',
        sourceUrls: [
          'https://www.andhrauniversity.edu.in/administrative-setup.php',
          'https://www.andhrauniversity.edu.in/colleges/col-arts.php',
          'https://www.andhrauniversity.edu.in/colleges/col-engg.php',
        ],
      },
      {
        headingEn: 'Marine, coastal, pharmaceutical biotechnology & legal specialisations',
        bodyEn:
          'Reflecting its coastal Visakhapatnam setting and century-long research base, Andhra University houses distinctive departments rarely grouped on one state campus: Marine Engineering, Geo-Engineering, Naval/Coastal studies, Meteorology and Oceanography, Marine Living Resources, Nuclear Physics, Human Genetics, India’s first university Pharmaceutical Biotechnology division (within eight M.Pharm tracks), and LL.B., LL.M., and Ph.D. legal studies at Dr. B.R. Ambedkar College of Law.',
        sourceUrls: [
          'https://www.andhrauniversity.edu.in/colleges/col-engg.php',
          'https://www.andhrauniversity.edu.in/colleges/col-science.php',
          'https://www.andhrauniversity.edu.in/colleges/col-pharma.php',
          'https://www.andhrauniversity.edu.in/colleges/col-law.php',
        ],
      },
      {
        headingEn: 'Dean of International Student Affairs, hostel support & Indian visas',
        audience: 'international',
        bodyEn:
          'Andhra University hosts international degree and doctoral scholars (including over 100 international research scholars in the College of Arts & Commerce alone from countries across South Asia and Africa), coordinated through the Office of the Dean, International Student Affairs and Public Relations and a dedicated on-campus International Students Hostel.\n\nForeign applicants verify qualification equivalence, ICCR/Study in India or self-financed seat allotment, and formal admission letters before applying for an Indian Student Visa. This is general guidance, not immigration advice; rules change frequently — verify current DOA notifications, fee schedules, and FRRO registration steps on andhrauniversity.edu.in before acting.',
        sourceUrls: [
          'https://www.andhrauniversity.edu.in/administrative-setup.php',
          'https://www.andhrauniversity.edu.in/colleges/col-arts.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many constituent colleges operate on Andhra University’s Visakhapatnam campuses?',
        answerEn:
          'Andhra University lists eight campus constituent colleges/schools—Arts & Commerce, Science & Technology, Engineering (AUCE), Engineering for Women, Dr. B.R. Ambedkar College of Law, Pharmaceutical Sciences, IASE, and School of International Business—plus its Centre for Distance & Online Education.',
        sourceUrls: ['https://www.andhrauniversity.edu.in/administrative-setup.php'],
      },
      {
        questionEn: 'Which office supports overseas students and accommodation at Andhra University?',
        answerEn:
          'International admissions and scholar welfare are coordinated by the Dean of International Student Affairs and Public Relations at Waltair, backed by a dedicated Chief Warden and International Students Hostel on campus.',
        sourceUrls: [
          'https://www.andhrauniversity.edu.in/administrative-setup.php',
          'https://www.andhrauniversity.edu.in/colleges/col-arts.php',
        ],
      },
    ],
    relatedExamSlugs: ['gate', 'ugc-net', 'csir-net', 'ap-eapcet'],
    relatedCollegeSlugs: [
      'andhra-university',
      'iim-visakhapatnam',
      'dsnlu-visakhapatnam',
      'nit-andhra-pradesh',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-visakhapatnam',
      'how-to-get-admission-in-dsnlu-visakhapatnam',
      'aiu-equivalence-certificate-foreign-boards-and-degrees-india',
    ],
    sources: [
      { label: 'Andhra University — History (Established 1926 by Madras University Act)', url: 'https://www.andhrauniversity.edu.in/history.php' },
      { label: 'Andhra University — Administrative Setup, Constituent Colleges, DOA & International Affairs', url: 'https://www.andhrauniversity.edu.in/administrative-setup.php' },
      { label: 'Andhra University — College of Arts & Commerce (21 Departments & International Scholars)', url: 'https://www.andhrauniversity.edu.in/colleges/col-arts.php' },
      { label: 'Andhra University — College of Engineering (AUCE North Campus, 16 UG & 28 PG Programmes)', url: 'https://www.andhrauniversity.edu.in/colleges/col-engg.php' },
      { label: 'Andhra University — College of Pharmaceutical Sciences (B.Pharm, Pharm.D & 8 M.Pharm Tracks)', url: 'https://www.andhrauniversity.edu.in/colleges/col-pharma.php' },
      { label: 'Andhra University — College of Science & Technology (20 Departments & Oceanography/Genetics)', url: 'https://www.andhrauniversity.edu.in/colleges/col-science.php' },
      { label: 'Andhra University — Dr. B.R. Ambedkar College of Law', url: 'https://www.andhrauniversity.edu.in/colleges/col-law.php' },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Andhra University admission guide', 'AUCE Visakhapatnam BTech MTech GATE', 'Andhra University Pharmaceutical Sciences Law', 'Waltair Visakhapatnam public university'],
    tags: ['university-specific-admissions'],
  },
];
