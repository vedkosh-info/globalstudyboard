import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3B — Dedicated University Admission Guides for Europe (Part 1: 30 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const EUROPE_WAVE3B_GUIDES_P1: Guide[] = [
  {
    slug: 'tbilisi-state-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Tbilisi State University (TSU) Admission Guide: NAEC & NCEQE',
    descriptionEn:
      'Applying to Ivane Javakhishvili Tbilisi State University in Georgia: seven Tbilisi faculties, NAEC national exams vs foreign-citizen NCEQE recognition, and English or Georgian study routes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Tbilisi institution', value: 'Public research university in Georgia’s capital (founded 1918)' },
      { label: 'Academic structure', value: 'Exact & Natural Sciences, Humanities, Social Sciences, Psychology, Economics, Medicine, Law' },
      { label: 'Domestic selection', value: 'Unified National Examinations and Common Master’s Examination (NAEC)' },
      { label: 'Foreign-citizen route', value: 'NCEQE credential recognition + Ministry of Education enrolment decree' },
    ],
    sections: [
      {
        headingEn: 'Faculties in Tbilisi & Georgian vs foreign-language degree delivery',
        bodyEn:
          'Established in 1918 in Georgia’s capital, Ivane Javakhishvili Tbilisi State University (TSU) organises bachelor’s, master’s, doctoral, and professional curricula across the Faculty of Exact and Natural Sciences, Faculty of Humanities, Faculty of Social and Political Sciences, Faculty of Psychology and Educational Sciences, Faculty of Economics and Business, Faculty of Medicine, and Faculty of Law.\n\nMost TSU degree programmes are taught in Georgian, accompanied by a Georgian language preparatory course for speakers of other languages as well as designated foreign-language tracks — including English-taught programmes that require documented English proficiency.',
        sourceUrls: [
          'https://www.tsu.ge/en/page/%E1%83%A3%E1%83%9C%E1%83%98%E1%83%95%E1%83%94%E1%83%A0%E1%83%A1%E1%83%98%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98%E1%83%A1-%E1%83%A8%E1%83%94%E1%83%A1%E1%83%90%E1%83%AE%E1%83%94%E1%83%91',
          'https://www.tsu.ge/en/page/university-structure',
          'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
        ],
      },
      {
        headingEn: 'Application pathways across undergraduate, graduate & medical faculties',
        bodyEn:
          'Admission channel at TSU depends on citizenship and prior schooling. Georgian-educated candidates follow national testing administered by the National Assessment and Examinations Center (NAEC), whereas foreign citizens and eligible Georgian nationals schooled abroad apply through TSU’s international student admission workflow, completing any required faculty interview or subject assessment before ministerial enrolment.',
        sourceUrls: [
          'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
          'https://www.tsu.ge/en/page/university-structure',
        ],
      },
      {
        headingEn: 'Georgian domestic entry via Unified National & Common Master’s Exams',
        audience: 'domestic',
        bodyEn:
          'Georgian domestic school-leavers compete for bachelor’s seats through Georgia’s Unified National Examinations, while domestic graduates seeking second-cycle degrees sit the Common Master’s Examination alongside faculty-level evaluations at TSU.',
        sourceUrls: [
          'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
        ],
      },
      {
        headingEn: 'International NCEQE recognition, ministerial decree & visa verification',
        audience: 'international',
        bodyEn:
          'Foreign nationals apply without sitting the Unified National or Common Master’s Examinations: applicants submit translated academic records to TSU, provide an English proficiency certificate when targeting English-taught programmes, complete any faculty interview or exam, obtain prior-education recognition from Georgia’s National Center for Educational Quality Enhancement (NCEQE), and enrol once the Ministry of Education, Science and Youth of Georgia issues its formal decree.\n\nProspective medical students should verify home-country medical council licensing requirements before enrolling. Admission rules, tuition schedules, and Georgian D3 student immigration procedures change regularly — verify all details directly on tsu.ge and Georgia’s official consular authorities before applying.',
        sourceUrls: [
          'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
          'https://mfa.gov.ge/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do foreign citizens sit Georgia’s Unified National Examinations to enter TSU?',
        answerEn:
          'No. Foreign citizens (and eligible Georgian citizens educated abroad) apply via TSU’s international admission procedure using NCEQE credential recognition, faculty interviews/assessments, and a Ministry of Education, Science and Youth enrolment decree.',
        sourceUrls: [
          'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
        ],
      },
      {
        questionEn: 'Are all degree programmes at Tbilisi State University taught in English?',
        answerEn:
          'No. TSU teaches primarily in Georgian (and offers a Georgian preparatory course) alongside designated foreign-language and English-taught programmes that require an English proficiency certificate.',
        sourceUrls: [
          'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'tbilisi-state-university',
      'ilia-state-university',
      'georgian-technical-university',
    ],
    relatedGuideSlugs: [
      'mbbs-in-georgia-for-indian-students',
      'enic-naric-credential-recognition-explained',
      'how-to-study-in-europe-complete-guide-for-international-students',
    ],
    sources: [
      { label: 'About the University and History (1918) — Ivane Javakhishvili Tbilisi State University', url: 'https://www.tsu.ge/en/page/%E1%83%A3%E1%83%9C%E1%83%98%E1%83%95%E1%83%94%E1%83%A0%E1%83%A1%E1%83%98%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98%E1%83%A1-%E1%83%A8%E1%83%94%E1%83%A1%E1%83%90%E1%83%AE%E1%83%94%E1%83%91' },
      { label: 'University Structure and Faculties — Ivane Javakhishvili Tbilisi State University', url: 'https://www.tsu.ge/en/page/university-structure' },
      { label: 'Study at TSU: Admission Procedures & Required Documents — TSU', url: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1' },
      { label: 'Ministry of Foreign Affairs of Georgia — Consular & Visa Information', url: 'https://mfa.gov.ge/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Tbilisi State University admission guide',
      'TSU Georgia NCEQE international admission',
      'Ivane Javakhishvili Tbilisi State University faculties',
    ],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'hm-munich-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'HM Hochschule München Admission Guide: UAS Tracks & Portal',
    descriptionEn:
      'Guide to HM Hochschule München University of Applied Sciences in Munich: 14 engineering, computing, design, business & tourism departments, German vs English courses, and direct applications.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Bavarian institution', value: 'Public University of Applied Sciences across Munich (14 departments)' },
      { label: 'Degree levels offered', value: 'Practice-oriented Bachelor’s and Master’s programmes' },
      { label: 'Application channel', value: 'Direct submission via HM Hochschule München’s application portal' },
      { label: 'Instruction languages', value: 'Primarily German + selected English degrees & 100+ Courses in English' },
    ],
    sections: [
      {
        headingEn: 'Fourteen applied-science departments across Munich',
        bodyEn:
          'HM Hochschule München University of Applied Sciences organises Bachelor’s and Master’s education in Munich across 14 academic units, encompassing Architecture, Civil Engineering, Mechanical/Automotive/Aeronautical Engineering, Electrical Engineering and Information Technology, Applied Sciences and Mechatronics, Computer Science and Mathematics, Geoinformatics, Engineering and Management, the HM Business School, Applied Social Sciences, Design, and Tourism.\n\nMost full degree programmes at HM are taught in German, supplemented by selected English-taught degree tracks and a modular catalogue of more than 100 individual Courses in English across its departments.',
        sourceUrls: [
          'https://hm.edu/hochschule_muenchen/fakultaeten/index.en.html',
          'https://hm.edu/internationales/wege_an_die_hm/courses_in_english_1/index.en.html',
        ],
      },
      {
        headingEn: 'Direct online filing for Bachelor’s and Master’s degrees',
        bodyEn:
          'Candidates for first-cycle Bachelor’s and consecutive or continuing Master’s programmes apply directly through HM Hochschule München’s online application portal within seasonal winter- and summer-semester windows, checking department-specific aptitude, portfolio, or grade requirements prior to enrolment.',
        sourceUrls: [
          'https://hm.edu/studium_1/bewerbung/index.en.html',
        ],
      },
      {
        headingEn: 'German & EU/EEA entry and federal BAföG student support',
        audience: 'domestic',
        bodyEn:
          'Applicants holding a German Hochschulreife, Fachhochschulreife, or recognised EU/EEA school-leaving qualification register directly on HM’s application portal for German- or English-medium programmes, while eligible domestic students apply for federal BAföG grants and loans through Munich student services.',
        sourceUrls: [
          'https://hm.edu/studium_1/bewerbung/index.en.html',
        ],
      },
      {
        headingEn: 'Coming to HM foreign credential checks, Bavarian fees & German visas',
        audience: 'international',
        bodyEn:
          'International degree-seeking applicants consult HM’s Coming to HM guidance to confirm foreign secondary or undergraduate credential verification, required German or English language certificates, and online portal uploads.\n\nProspective non-EU/EEA students should check current Bavarian university fee policies (whether a Munich department charges service or international tuition fees or waives them), semester contributions, and German national study-visa financial proof requirements. Rules change regularly — verify current schedules on hm.edu and Germany’s official federal consular portals before applying.',
        sourceUrls: [
          'https://hm.edu/internationales/wege_an_die_hm/index.en.html',
          'https://hm.edu/internationales/wege_an_die_hm/courses_in_english_1/index.en.html',
          'https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English-taught study options exist at HM Hochschule München?',
        answerEn:
          'HM teaches most full degree programmes in German while offering selected English-taught programmes and over 100 individual Courses in English across its 14 Munich departments.',
        sourceUrls: [
          'https://hm.edu/internationales/wege_an_die_hm/courses_in_english_1/index.en.html',
        ],
      },
      {
        questionEn: 'Which degree levels are offered at HM Hochschule München?',
        answerEn:
          'As a Bavarian University of Applied Sciences (Hochschule für angewandte Wissenschaften), HM awards Bachelor’s and Master’s degrees submitted directly through its online application portal.',
        sourceUrls: [
          'https://hm.edu/studium_1/bewerbung/index.en.html',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'hm-munich',
      'tu-munich',
      'lmu-munich',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-germany-complete-guide',
      'bafoeg-german-federal-student-aid-grants-and-loans',
      'how-to-get-admission-in-tu-munich',
    ],
    sources: [
      { label: 'Departments and Interdisciplinary Schools — HM Hochschule München', url: 'https://hm.edu/hochschule_muenchen/fakultaeten/index.en.html' },
      { label: 'Application and Enrolment Overview — HM Hochschule München', url: 'https://hm.edu/studium_1/bewerbung/index.en.html' },
      { label: 'Coming to HM: International Degree-Seeking Students — HM Hochschule München', url: 'https://hm.edu/internationales/wege_an_die_hm/index.en.html' },
      { label: 'Courses in English & Language Overview — HM Hochschule München', url: 'https://hm.edu/internationales/wege_an_die_hm/courses_in_english_1/index.en.html' },
      { label: 'Studying in Germany: Visa & Residence Permit — Make it in Germany (Federal Government)', url: 'https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/visa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'HM Hochschule Muenchen admission guide',
      'Munich University of Applied Sciences application',
      'Coming to HM international students',
    ],
    tags: ['europe-admissions', 'germany-admissions-systems-in-depth', 'studying-engineering-in-europe-in-depth'],
  },
  {
    slug: 'universite-paris-cite-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Université Paris Cité Admission Guide: Parcoursup & Mon Master',
    descriptionEn:
      'Admissions guide to Université Paris Cité in Paris: Health, Sciences, Humanities & IPGP earth sciences, French LMD routes (Parcoursup & Mon Master), Études en France, and 21 doctoral schools.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Paris research merger', value: 'Public collegiate research university in Paris (formed 2019)' },
      { label: 'Three faculties + IPGP', value: 'Health, Sciences, Humanities & Social Sciences + Institut de physique du globe' },
      { label: 'French national portals', value: 'Parcoursup (L1), Mon Master (M1), Études en France & eCandidat' },
      { label: 'Doctoral ecosystem', value: '21 accredited doctoral schools across Paris Cité laboratories' },
    ],
    sections: [
      {
        headingEn: 'Health, Sciences, Humanities & IPGP earth sciences in central Paris',
        bodyEn:
          'Formed in 2019 in Paris, Université Paris Cité unites three major academic faculties — Health, Sciences, and Humanities and Social Sciences — alongside its component earth- and planetary-science institution, the Institut de physique du globe de Paris (IPGP).\n\nAcross Licence, Master, professional health, and doctoral levels, Université Paris Cité teaches most degree programmes in French while running dedicated international tracks and doctoral research training through 21 doctoral schools.',
        sourceUrls: [
          'https://u-paris.fr/en/universite-de-paris/',
          'https://u-paris.fr/en/faculties/',
          'https://u-paris.fr/language/en/doctoral-studies/',
        ],
      },
      {
        headingEn: 'Choosing between Parcoursup, Mon Master, direct portals & doctoral schools',
        bodyEn:
          'Entry platform at Université Paris Cité follows degree cycle and residence status: first-year undergraduate Licence (L1) and health access tracks route through Parcoursup or DAP/Études en France, first-year Master’s (M1) tracks use France’s Mon Master platform or Études en France / institutional portals, and PhD candidates apply via the relevant Paris Cité doctoral school with a supervisor-backed research project.',
        sourceUrls: [
          'https://u-paris.fr/en/find-your-program/',
          'https://u-paris.fr/language/en/doctoral-studies/',
          'https://www.campusfrance.org/en',
        ],
      },
      {
        headingEn: 'French & EU/EEA enrolment and CROUS social-criteria aid',
        audience: 'domestic',
        bodyEn:
          'Candidates holding or preparing a French Baccalauréat or equivalent EU/EEA secondary diploma submit undergraduate choices on Parcoursup, while domestic Licence graduates apply to Master’s Year 1 on Mon Master and check CROUS social-criteria grant (BCS) and CVEC student-life steps.',
        sourceUrls: [
          'https://u-paris.fr/en/find-your-program/',
        ],
      },
      {
        headingEn: 'Études en France countries, language proof & French VLS-TS visas',
        audience: 'international',
        bodyEn:
          'Non-EU applicants residing in Études en France countries submit dossiers via Campus France (or DAP for French-taught first-year Licence entry), whereas candidates outside that list follow the programme-specific application links in Université Paris Cité’s course catalogue, supplying French or English language documentation per track.\n\nReview current national versus differentiated non-EU registration fee policies at Université Paris Cité and long-stay student visa (VLS-TS) requirements via Campus France and France-Visas; regulations change regularly — verify current procedures on u-paris.fr and campusfrance.org before applying.',
        sourceUrls: [
          'https://u-paris.fr/en/find-your-program/',
          'https://u-paris.fr/language/en/doctoral-studies/',
          'https://www.campusfrance.org/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are doctoral programmes structured at Université Paris Cité?',
        answerEn:
          'Doctoral training at Université Paris Cité is organised across 21 doctoral schools spanning Health, Sciences, IPGP geosciences, and Humanities and Social Sciences.',
        sourceUrls: [
          'https://u-paris.fr/language/en/doctoral-studies/',
        ],
      },
      {
        questionEn: 'Are degrees at Université Paris Cité taught primarily in French or English?',
        answerEn:
          'Most undergraduate and graduate programmes are taught in French, alongside dedicated international English-taught tracks and bilingual or English research environments in the doctoral schools.',
        sourceUrls: [
          'https://u-paris.fr/en/find-your-program/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'universite-paris-cite',
      'sorbonne-university',
      'psl-university',
      'universite-paris-saclay',
    ],
    relatedGuideSlugs: [
      'parcoursup-vs-etudes-en-france-which-applies-to-you',
      'crous-bcs-student-social-criteria-grants-france',
      'how-to-get-admission-in-sorbonne-university',
    ],
    sources: [
      { label: 'About Université Paris Cité (Formed 2019)', url: 'https://u-paris.fr/en/universite-de-paris/' },
      { label: 'Faculties & IPGP — Université Paris Cité', url: 'https://u-paris.fr/en/faculties/' },
      { label: 'Course Catalogue & International Programmes — Université Paris Cité', url: 'https://u-paris.fr/en/find-your-program/' },
      { label: 'Doctoral Studies & 21 Doctoral Schools — Université Paris Cité', url: 'https://u-paris.fr/language/en/doctoral-studies/' },
      { label: 'Campus France — Official Study in France Portal', url: 'https://www.campusfrance.org/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Universite Paris Cite admission guide',
      'Paris Cite IPGP faculties doctoral schools',
      'apply Universite Paris Cite Etudes en France',
    ],
    tags: ['europe-admissions', 'france-admissions-pathways-in-depth', 'europe-universities'],
  },
  {
    slug: 'universite-paris-saclay-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Université Paris-Saclay Admission Guide: MSc & Grandes Écoles',
    descriptionEn:
      'How to apply to Université Paris-Saclay in Gif-sur-Yvette: UFR faculties, CentraleSupélec, AgroParisTech & ENS Paris-Saclay, English STEM/AI/economics Master’s, doctoral theses, and Études en France.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Saclay plateau cluster', value: 'Gif-sur-Yvette campus south of Paris uniting UFRs & grandes écoles' },
      { label: 'Component institutions', value: 'CentraleSupélec, AgroParisTech, ENS Paris-Saclay, Polytech & 4 UFRs' },
      { label: 'Language split', value: 'French undergraduate base + broad English MSc portfolio in STEM, AI & economics' },
      { label: 'Enrolment step', value: 'Academic admission followed by mandatory annual administrative registration' },
    ],
    sections: [
      {
        headingEn: 'Gif-sur-Yvette faculties & constituent grandes écoles on the Saclay plateau',
        bodyEn:
          'Headquartered in Gif-sur-Yvette south of Paris, Université Paris-Saclay brings together university faculties — UFR Sciences, UFR Médecine, UFR Pharmacie, and UFR Droit Economie Management — with Polytech Université Paris-Saclay and constituent grandes écoles CentraleSupélec, AgroParisTech, and ENS Paris-Saclay.\n\nUndergraduate Licence and health curricula run primarily in French, whereas graduate education includes a broad catalogue of English-taught Master’s degrees across physics, mathematics, engineering, artificial intelligence, life sciences, and economics.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/luniversite/about-universite-paris-saclay',
          'https://www.universite-paris-saclay.fr/en/education/masters-programmes-taught-english',
        ],
      },
      {
        headingEn: 'Master’s admissions, doctoral thesis proposals & administrative registration',
        bodyEn:
          'Graduate candidates apply to French- or English-taught Master’s tracks through Université Paris-Saclay’s Master’s admissions workflow, while doctoral applicants coordinate a research thesis proposal and funding plan with a Saclay laboratory and doctoral school. Every admitted student must also complete mandatory annual administrative registration to finalise enrolment.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment',
          'https://www.universite-paris-saclay.fr/en/admissions/student-registration',
          'https://www.universite-paris-saclay.fr/en/research/doctorate',
        ],
      },
      {
        headingEn: 'French & EU/EEA Licence, engineering & graduate entry routes',
        audience: 'domestic',
        bodyEn:
          'Domestic and EU/EEA applicants enter undergraduate degrees via national French admission procedures (or preparatory-class competitions for constituent grandes écoles), apply to Saclay Master’s calls online, complete annual administrative registration, and check CROUS grant eligibility.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admissions/student-registration',
          'https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment',
        ],
      },
      {
        headingEn: 'International students portal, Études en France & French visa steps',
        audience: 'international',
        bodyEn:
          'International undergraduate, Master’s, and doctoral applicants consult Université Paris-Saclay’s International Students portal to check whether their country of residence requires parallel Campus France / Études en France filing alongside institutional graduate applications, as well as French or English proficiency proof.\n\nConfirm current tuition/registration fee rules, pre-arrival formalities, and French VLS-TS student visa requirements directly on universite-paris-saclay.fr and campusfrance.org — immigration and fee policies change regularly.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/admission/international-students',
          'https://www.universite-paris-saclay.fr/en/education/masters-programmes-taught-english',
          'https://www.campusfrance.org/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Université Paris-Saclay offer Master’s programmes taught in English?',
        answerEn:
          'Yes. While undergraduate courses are delivered primarily in French, Université Paris-Saclay publishes a dedicated portfolio of English-taught Master’s degrees in science, engineering, AI, economics, and life sciences.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/education/masters-programmes-taught-english',
        ],
      },
      {
        questionEn: 'Which grandes écoles belong to Université Paris-Saclay?',
        answerEn:
          'Constituent schools within Université Paris-Saclay include CentraleSupélec, AgroParisTech, and ENS Paris-Saclay alongside Polytech Université Paris-Saclay and its UFR faculties.',
        sourceUrls: [
          'https://www.universite-paris-saclay.fr/en/luniversite/about-universite-paris-saclay',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'universite-paris-saclay',
      'universite-paris-cite',
      'psl-university',
      'sorbonne-university',
    ],
    relatedGuideSlugs: [
      'france-universities-vs-grandes-ecoles-explained',
      'campus-france-application-process',
      'how-to-get-admission-in-psl-university',
    ],
    sources: [
      { label: 'About Université Paris-Saclay & Constituent Grandes Écoles', url: 'https://www.universite-paris-saclay.fr/en/luniversite/about-universite-paris-saclay' },
      { label: 'Master’s Programmes Taught in English — Université Paris-Saclay', url: 'https://www.universite-paris-saclay.fr/en/education/masters-programmes-taught-english' },
      { label: 'Master’s Applications and Enrolment — Université Paris-Saclay', url: 'https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment' },
      { label: 'International Students Admissions Guide — Université Paris-Saclay', url: 'https://www.universite-paris-saclay.fr/en/admission/international-students' },
      { label: 'Student Registration & Administrative Enrolment — Université Paris-Saclay', url: 'https://www.universite-paris-saclay.fr/en/admissions/student-registration' },
      { label: 'Doctoral Programmes & Thesis Proposals — Université Paris-Saclay', url: 'https://www.universite-paris-saclay.fr/en/research/doctorate' },
      { label: 'Campus France — Official Study in France Portal', url: 'https://www.campusfrance.org/en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Universite Paris-Saclay admission guide',
      'Paris-Saclay Masters in English',
      'CentraleSupelec ENS AgroParisTech Saclay',
    ],
    tags: ['europe-admissions', 'france-admissions-pathways-in-depth', 'studying-engineering-in-europe-in-depth'],
  },
  {
    slug: 'amsterdam-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Amsterdam UAS (AUAS) Admission Guide: HBO & Studielink',
    descriptionEn:
      'Applying to Amsterdam University of Applied Sciences (Hogeschool van Amsterdam / AUAS): six applied faculties, 4-year HBO Bachelor’s & professional Master’s, Studielink registration, and Dutch visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Dutch HBO profile', value: 'Public University of Applied Sciences across six faculties in Amsterdam' },
      { label: 'Degree structure', value: '4-year professional Bachelor’s & follow-on / post-experience Master’s (MA, MSc, MBA)' },
      { label: 'Language portfolio', value: '100+ Dutch-taught courses (with Language Prep) + English-taught degrees' },
      { label: 'Registration portal', value: 'Studielink national enrolment + AUAS International Admissions check' },
    ],
    sections: [
      {
        headingEn: 'Six applied faculties in Amsterdam & four-year HBO degree model',
        bodyEn:
          'Amsterdam University of Applied Sciences (AUAS) delivers profession-oriented higher education (HBO) across six Amsterdam faculties: Applied Social Sciences and Law, Business and Economics, Digital Media and Creative Industries, Education, Health, Sport and Physical Activity, and Technology.\n\nAUAS offers more than 100 Dutch-taught programmes (supported by a Language Preparatory Programme for prospective Dutch-track learners) alongside English-taught four-year professional Bachelor’s degrees and applied Master’s tracks (MA, MSc, and MBA).',
        sourceUrls: [
          'https://www.amsterdamuas.com/about-auas',
          'https://www.amsterdamuas.com/about-auas/organisation/faculties',
          'https://www.amsterdamuas.com/study/education/bachelors',
        ],
      },
      {
        headingEn: 'Studielink enrolment for professional Bachelor’s & Master’s tracks',
        bodyEn:
          'Applicants to AUAS register their chosen four-year Bachelor’s or professional Master’s programme through Studielink, the Dutch national higher-education portal, and then complete AUAS credential verification, Study Choice Check, or post-experience Master’s work-history checks where specified by the programme.',
        sourceUrls: [
          'https://www.amsterdamuas.com/study/education/bachelors',
          'https://www.amsterdamuas.com/study/education/masters',
          'https://www.studielink.nl/',
        ],
      },
      {
        headingEn: 'Dutch HAVO/VWO/MBO & EU/EEA registration and statutory tuition',
        audience: 'domestic',
        bodyEn:
          'Holders of qualifying Dutch HAVO, VWO, or MBO-4 diplomas and EU/EEA nationals sign into Studielink (using DigiD for Dutch residents) to enrol in Dutch- or English-taught HBO programmes, paying Dutch statutory tuition where eligible and coordinating student finance via DUO.',
        sourceUrls: [
          'https://www.amsterdamuas.com/study/education/bachelors',
          'https://www.studielink.nl/',
        ],
      },
      {
        headingEn: 'AUAS International Admissions, diploma checks & Dutch entry visas',
        audience: 'international',
        bodyEn:
          'Non-EU/EEA candidates follow AUAS International Admissions instructions after registering in Studielink, submitting secondary or bachelor’s transcripts, documented English proficiency, and any required work-experience proof for post-experience Master’s degrees.\n\nAdmitted non-EU students pay institutional tuition rates and complete Dutch entry-visa and residence-permit formalities (including financial-means proof and housing preparation) through AUAS’s immigration office. Dutch IND rules and fee schedules change annually — verify current deadlines and requirements on amsterdamuas.com and Dutch immigration authorities before applying.',
        sourceUrls: [
          'https://www.amsterdamuas.com/study/international-admissions',
          'https://www.amsterdamuas.com/study/education/masters',
          'https://www.studielink.nl/',
          'https://ind.nl/en/residence-permits/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long are Bachelor’s degrees at Amsterdam University of Applied Sciences?',
        answerEn:
          'As a Dutch university of applied sciences (HBO), AUAS awards four-year professional Bachelor’s degrees combining classroom modules with applied projects and work placements.',
        sourceUrls: [
          'https://www.amsterdamuas.com/study/education/bachelors',
        ],
      },
      {
        questionEn: 'What Master’s degree types are offered at AUAS in Amsterdam?',
        answerEn:
          'AUAS offers follow-on and post-experience professional Master’s programmes awarding MA, MSc, or MBA credentials, where post-experience tracks verify relevant professional work history alongside prior diplomas.',
        sourceUrls: [
          'https://www.amsterdamuas.com/study/education/masters',
          'https://www.amsterdamuas.com/study/international-admissions',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'amsterdam-university-of-applied-sciences',
      'university-of-amsterdam',
      'vrije-universiteit-amsterdam',
    ],
    relatedGuideSlugs: [
      'wo-vs-hbo-dutch-universities-difference',
      'studielink-application-process-netherlands-explained',
      'netherlands-student-visa-and-residence-permit',
    ],
    sources: [
      { label: 'About Amsterdam University of Applied Sciences (AUAS)', url: 'https://www.amsterdamuas.com/about-auas' },
      { label: 'Six Faculties of AUAS', url: 'https://www.amsterdamuas.com/about-auas/organisation/faculties' },
      { label: 'Bachelor’s Degree Programmes — AUAS', url: 'https://www.amsterdamuas.com/study/education/bachelors' },
      { label: 'Professional Master’s Programmes — AUAS', url: 'https://www.amsterdamuas.com/study/education/masters' },
      { label: 'International Admissions, Immigration & Financial Guidance — AUAS', url: 'https://www.amsterdamuas.com/study/international-admissions' },
      { label: 'Studielink — Official Dutch Higher Education Enrolment Portal', url: 'https://www.studielink.nl/' },
      { label: 'Residence Permit for Study — Dutch Immigration and Naturalisation Service (IND)', url: 'https://ind.nl/en/residence-permits/study' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Amsterdam University of Applied Sciences admission',
      'AUAS HBO Bachelor Studielink',
      'Hogeschool van Amsterdam international admissions',
    ],
    tags: ['europe-admissions', 'netherlands-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'iulm-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'IULM University Milan Admission Guide: Degrees & Universitaly',
    descriptionEn:
      'Admissions guide to IULM University in Milan: Communication, Interpreting & Translation, and Arts/Fashion/Tourism faculties, Italian vs English tracks, Specialist Master’s, and Universitaly visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Milan institution', value: 'Private research university in Milan (established 1968)' },
      { label: 'Three faculties', value: 'Communication; Interpreting & Translation; Arts, Fashion & Tourism' },
      { label: 'Degree portfolio', value: '3-year Bachelor’s, 2-year Master’s, Specialist Master’s & PhD' },
      { label: 'Non-EU visa channel', value: 'IULM international evaluation + Universitaly pre-enrolment' },
    ],
    sections: [
      {
        headingEn: 'Communication, languages, fashion & tourism faculties in Milan',
        bodyEn:
          'Founded in 1968 in Milan, IULM University is a private Italian research institution organised into three focused faculties: the Faculty of Communication, the Faculty of Interpreting and Translation, and the Faculty of Arts, Fashion and Tourism.\n\nDegree programmes span three-year Bachelor’s (Laurea Triennale), two-year Master’s (Laurea Magistrale), one-year Specialist Master’s, and doctoral research — taught primarily in Italian alongside international English-taught tracks in communication, strategic media, hospitality, fashion, and tourism.',
        sourceUrls: [
          'https://www.iulm.it/en/iulm/chi-siamo/storia-e-missione',
          'https://www.iulm.it/en/iulm/ateneo/facolta',
          'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri',
        ],
      },
      {
        headingEn: 'IULM Orientation and Enrolments portal & entrance assessments',
        bodyEn:
          'Prospective Bachelor’s, two-year Master’s, Specialist Master’s, and PhD candidates apply directly through IULM University’s Orientation and Enrolments portal, completing programme-level admission assessments, language verification, and prior-qualification checks set out for each academic year.',
        sourceUrls: [
          'https://www.iulm.it/en/iulm/ateneo/facolta',
          'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri',
        ],
      },
      {
        headingEn: 'Italian & EU/EEA enrolment on IULM’s Milan campus',
        audience: 'domestic',
        bodyEn:
          'Holders of an Italian secondary or undergraduate qualification or EU equivalent apply through IULM University’s Orientation and Enrolments portal in Milan across Bachelor’s, two-year Master’s, Specialist Master’s, and doctoral tracks without requiring an Italian consular study visa.',
        sourceUrls: [
          'https://www.iulm.it/en/iulm/ateneo/facolta',
          'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri',
        ],
      },
      {
        headingEn: 'Foreign qualification checks, Universitaly pre-enrolment & Italian visas',
        audience: 'international',
        bodyEn:
          'Applicants holding non-Italian diplomas verify minimum years of schooling, Italian ministerial enrolment circulars, CIMEA / Declaration of Value documentation, and Italian or English language prerequisites on IULM’s international enrolment portal.\n\nNon-EU candidates residing outside Italy must also lodge mandatory visa pre-enrolment on Italy’s ministerial Universitaly portal to apply for a Type D national study visa and apply for a permesso di soggiorno after reaching Milan. Tuition bands and consular rules change every cycle — verify current details on iulm.it and Italy’s official visa portal before applying.',
        sourceUrls: [
          'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri',
          'https://vistoperitalia.esteri.it/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which academic areas do IULM University’s three faculties cover?',
        answerEn:
          'IULM comprises the Faculty of Communication, the Faculty of Interpreting and Translation, and the Faculty of Arts, Fashion and Tourism on its Milan campus.',
        sourceUrls: [
          'https://www.iulm.it/en/iulm/ateneo/facolta',
        ],
      },
      {
        questionEn: 'Do non-EU international applicants to IULM use Universitaly?',
        answerEn:
          'Yes. After completing IULM’s foreign-qualification check and admission steps, non-EU students residing abroad submit pre-enrolment via Universitaly for Italian diplomatic study-visa issuance.',
        sourceUrls: [
          'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'iulm-university',
      'bocconi-university',
      'politecnico-di-milano',
      'luiss-university',
    ],
    relatedGuideSlugs: [
      'universitaly-pre-enrolment-guide-for-international-students',
      'declaration-of-value-and-cimea-credential-recognition-italy',
      'how-to-get-admission-in-bocconi-university',
    ],
    sources: [
      { label: 'History and Mission (Founded 1968) — IULM University', url: 'https://www.iulm.it/en/iulm/chi-siamo/storia-e-missione' },
      { label: 'Three Faculties of IULM University — Milan', url: 'https://www.iulm.it/en/iulm/ateneo/facolta' },
      { label: 'Enrolment Prerequisites & Procedures for International Students — IULM', url: 'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri' },
      { label: 'Visto per l’Italia — Official Visa Portal (Italian Ministry of Foreign Affairs)', url: 'https://vistoperitalia.esteri.it/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'IULM University Milan admission guide',
      'IULM Communication Interpreting Fashion admission',
      'IULM international students Universitaly',
    ],
    tags: ['europe-admissions', 'italy-admissions-in-depth', 'studying-social-sciences-and-humanities-in-europe'],
  },
  {
    slug: 'university-of-basel-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Basel Admission Guide: Faculties & Enrolment',
    descriptionEn:
      'Applying to the University of Basel in Switzerland: Law, Medicine, Science, Humanities, Business & Psychology faculties, German Bachelor’s vs English/German Master’s, and Swiss permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Swiss institution', value: 'Public research university in Basel on the Upper Rhine (founded 1460)' },
      { label: 'Major faculties', value: 'Law, Medicine, Humanities & Social Sciences, Science, Business & Economics, Psychology' },
      { label: 'Teaching languages', value: 'Bachelor’s primarily in German; Master’s & PhD in German and English' },
      { label: 'Admissions office', value: 'Direct online filing via University of Basel Student Administration Office' },
    ],
    sections: [
      {
        headingEn: 'Basel faculties across life sciences, law, economics & psychology',
        bodyEn:
          'Founded in 1460 in northwestern Switzerland, the University of Basel delivers Bachelor’s, Master’s, doctoral, and regulated health degrees across faculties spanning Law, Medicine, Humanities and Social Sciences, Science, Business and Economics, and Psychology.\n\nUndergraduate Bachelor’s curricula at the University of Basel are taught primarily in German, whereas Master’s and doctoral programmes are taught in German, English, or bilingual formats depending on the faculty and discipline.',
        sourceUrls: [
          'https://www.unibas.ch/en/University/About-University/History.html',
          'https://www.unibas.ch/en/Faculties-Departments.html',
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Admission.html',
        ],
      },
      {
        headingEn: 'Online Services application & Student Administration Office review',
        bodyEn:
          'All Bachelor’s, Master’s, and doctoral candidates submit their application online to the University of Basel Student Administration Office via the university’s Online Services portal, where formal degree-recognition rules and subject-specific prerequisites are assessed under Basel’s admission regulations.',
        sourceUrls: [
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Application.html',
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Admission.html',
        ],
      },
      {
        headingEn: 'Swiss Matura & domestic admission (including Medicine quotas)',
        audience: 'domestic',
        bodyEn:
          'Holders of a Swiss federal or federally recognised cantonal Matura (or qualifying Swiss university degree) register online with the Student Administration Office; Human Medicine and Dental Medicine follow Swiss national capacity-regulated registration deadlines and aptitude testing.',
        sourceUrls: [
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Application.html',
        ],
      },
      {
        headingEn: 'Foreign secondary/degree equivalence, C1 German & cantonal permits',
        audience: 'international',
        bodyEn:
          'Applicants with foreign upper-secondary certificates or non-Swiss university degrees apply online through the Student Administration Office, verifying country-by-country equivalence rules (such as subject-composition checks or proof of a university place where required), C1 German certification for German-taught Bachelor’s study, or English credentials for English-medium Master’s and PhD tracks.\n\nReview current semester tuition fees and Canton of Basel-Stadt / Swiss State Secretariat for Migration (SEM) student entry-visa and residence-permit rules before applying; policies change regularly — verify all requirements on unibas.ch and official Swiss federal/cantonal portals.',
        sourceUrls: [
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Admission.html',
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Application.html',
          'https://www.sem.admin.ch/en/faq-entry',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the main language of instruction for Bachelor’s degrees at the University of Basel?',
        answerEn:
          'Bachelor’s programmes at the University of Basel are taught primarily in German and require documented German proficiency; English-taught degree tracks are concentrated at Master’s and doctoral levels.',
        sourceUrls: [
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Admission.html',
        ],
      },
      {
        questionEn: 'Where do international applicants submit their University of Basel application?',
        answerEn:
          'Both Swiss-qualified and foreign-qualified candidates apply directly online to the University of Basel Student Administration Office through its Online Services portal.',
        sourceUrls: [
          'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Application.html',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-basel',
      'university-of-zurich',
      'eth-zurich',
      'university-of-geneva',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-zurich',
      'apply-to-eth-zurich-international',
      'how-to-study-in-switzerland-from-india-complete-guide',
    ],
    sources: [
      { label: 'History of the University of Basel (Founded 1460)', url: 'https://www.unibas.ch/en/University/About-University/History.html' },
      { label: 'Faculties and Departments — University of Basel', url: 'https://www.unibas.ch/en/Faculties-Departments.html' },
      { label: 'Admission Regulations (Bachelor’s, Master’s & PhD) — University of Basel', url: 'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Admission.html' },
      { label: 'Online Application — University of Basel Student Administration Office', url: 'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Application.html' },
      { label: 'Entry & Residence FAQ — Swiss State Secretariat for Migration (SEM)', url: 'https://www.sem.admin.ch/en/faq-entry' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Basel admission guide',
      'unibas Student Administration Office application',
      'study at University of Basel Master English',
    ],
    tags: ['europe-admissions', 'europe-universities', 'studying-natural-sciences-and-maths-in-europe'],
  },
  {
    slug: 'stockholm-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Stockholm University Admission Guide: Antagning & Master’s',
    descriptionEn:
      'Step-by-step guide to Stockholm University (SU): Humanities, Media Studies, Social Sciences, Natural Sciences & Law, Swedish vs English degrees, and Universityadmissions.se.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Swedish capital roots', value: 'Public research institution in Stockholm (established 1878)' },
      { label: 'Core study areas', value: 'Humanities, Media Studies, Social Sciences, Natural Sciences & Law' },
      { label: 'National portals', value: 'Universityadmissions.se & Antagning.se ranked programme intake' },
      { label: 'Language breadth', value: 'Swedish & English degrees with an extensive English Master’s catalogue' },
    ],
    sections: [
      {
        headingEn: 'Humanities, media studies, social sciences, natural sciences & law since 1878',
        bodyEn:
          'Established in 1878 in Sweden’s capital, Stockholm University concentrates research and degree instruction across Humanities (including the Department of Media Studies), Social Sciences, Natural Sciences, and Law.\n\nDegree options span Bachelor’s and Master’s programmes across Swedish and English — anchored by a wide catalogue of international English-taught Master’s degrees — alongside departmental doctoral training.',
        sourceUrls: [
          'https://www.su.se/english/about-the-university',
          'https://www.su.se/english/about-the-university/contact/departments-and-centres',
          'https://www.su.se/english/education',
        ],
      },
      {
        headingEn: 'General & programme-specific checks on How to Apply',
        bodyEn:
          'Before lodging ranked degree choices on Universityadmissions.se or Antagning.se, Bachelor’s and Master’s candidates consult Stockholm University’s How to Apply guidance to match both general Swedish higher-education eligibility and programme-specific prerequisites; doctoral positions are advertised directly by SU departments.',
        sourceUrls: [
          'https://www.su.se/english/education/how-to-apply',
          'https://www.universityadmissions.se/intl/start',
        ],
      },
      {
        headingEn: 'Domestic, Nordic & EU/EEA entry on Antagning.se and CSN support',
        audience: 'domestic',
        bodyEn:
          'Applicants holding Swedish, Nordic, EU/EEA, or Swiss citizenship apply without Swedish application or tuition charges through Antagning.se or Universityadmissions.se, and eligible domestic learners arrange student grants and loans via CSN.',
        sourceUrls: [
          'https://www.su.se/english/education/how-to-apply',
          'https://www.universityadmissions.se/intl/start',
        ],
      },
      {
        headingEn: 'International round transcripts, language rules & Swedish residence permits',
        audience: 'international',
        bodyEn:
          'Citizens outside the EU/EEA and Switzerland submit ranked choices during Sweden’s international admission round on Universityadmissions.se, uploading country-specific transcript records and documented English proficiency.\n\nNon-EU/EEA degree entrants review Stockholm University’s tuition fee rules, scholarship announcements, and Swedish Migration Agency residence-permit requirements for higher education; rules change regularly — confirm current procedures on su.se and universityadmissions.se before applying.',
        sourceUrls: [
          'https://www.su.se/english/education/how-to-apply',
          'https://www.universityadmissions.se/intl/start',
          'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do international applicants submit Master’s choices for Stockholm University?',
        answerEn:
          'International Bachelor’s and Master’s applications are lodged centrally on Universityadmissions.se after checking general and programme-specific requirements on Stockholm University’s How to Apply page.',
        sourceUrls: [
          'https://www.su.se/english/education/how-to-apply',
          'https://www.universityadmissions.se/intl/start',
        ],
      },
      {
        questionEn: 'Which academic disciplines form Stockholm University’s core profile?',
        answerEn:
          'Founded in 1878, Stockholm University focuses on Humanities (including Media Studies), Social Sciences, Natural Sciences, and Law across its departments and research centres.',
        sourceUrls: [
          'https://www.su.se/english/about-the-university',
          'https://www.su.se/english/about-the-university/contact/departments-and-centres',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'stockholm-university',
      'kth-royal-institute',
      'uppsala-university',
      'lund-university',
    ],
    relatedGuideSlugs: [
      'universityadmissions-se-sweden-application-portal-explained',
      'sweden-student-residence-permit-guide',
      'how-to-get-admission-in-uppsala-university',
    ],
    sources: [
      { label: 'About Stockholm University (Founded 1878)', url: 'https://www.su.se/english/about-the-university' },
      { label: 'Faculties, Departments & Centres — Stockholm University', url: 'https://www.su.se/english/about-the-university/contact/departments-and-centres' },
      { label: 'Education & Study Programmes — Stockholm University', url: 'https://www.su.se/english/education' },
      { label: 'How to Apply & Entry Requirements — Stockholm University', url: 'https://www.su.se/english/education/how-to-apply' },
      { label: 'Universityadmissions.se — Official Swedish Admissions Portal', url: 'https://www.universityadmissions.se/intl/start' },
      { label: 'Residence Permit for Higher Education — Swedish Migration Agency (Migrationsverket)', url: 'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Stockholm University admission guide',
      'Stockholm University Masters English Universityadmissions.se',
      'Frescati Stockholm University how to apply',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'universidad-autonoma-de-madrid-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Universidad Autónoma de Madrid (UAM) Admission Guide',
    descriptionEn:
      'Applying to Universidad Autónoma de Madrid (UAM): Cantoblanco & Medicine faculties, Escuela Politécnica Superior, EDUAM doctoral school, Spanish Grado access, and international routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Madrid campuses', value: 'Cantoblanco main campus & Faculty of Medicine campus in Madrid' },
      { label: 'Eight schools/faculties', value: 'Sciences, Politécnica, Medicine, Economics, Law, Arts, Psychology, Education' },
      { label: 'Doctoral hub', value: 'Escuela de Doctorado UAM (EDUAM) research programmes' },
      { label: 'Instruction languages', value: 'Primarily Spanish + selected English courses & international options' },
    ],
    sections: [
      {
        headingEn: 'Cantoblanco & Medicine faculties plus Escuela Politécnica Superior',
        bodyEn:
          'Universidad Autónoma de Madrid (UAM) is a public research university in Madrid structured across Facultad de Ciencias, Escuela Politécnica Superior (engineering and computer science), Facultad de Medicina, Facultad de Ciencias Económicas y Empresariales, Facultad de Derecho, Facultad de Filosofía y Letras, Facultad de Psicología, and Facultad de Formación de Profesorado y Educación.\n\nMost undergraduate Grado and official Master’s degrees at UAM are taught in Spanish, complemented by selected English-medium courses, international study options, and doctoral research supervised within the Escuela de Doctorado UAM (EDUAM).',
        sourceUrls: [
          'https://www.uam.es/uam/en/vida-universitaria/facultades',
          'https://www.uam.es/uam/posgrado/escuela-doctorado',
          'https://www.uam.es/uam/en/studyabroad',
        ],
      },
      {
        headingEn: 'Undergraduate access vs direct official Master’s & EDUAM doctoral calls',
        bodyEn:
          'Undergraduate entry to UAM follows Spain’s public-university access rules (including UNEDasiss accreditation for foreign secondary diplomas), whereas official Master’s and Escuela de Doctorado UAM (EDUAM) doctoral candidates apply directly through UAM’s postgraduate admission routes with prior university transcripts and language documentation.',
        sourceUrls: [
          'https://www.uam.es/uam/en/vida-universitaria/facultades',
          'https://www.uam.es/uam/posgrado/escuela-doctorado',
          'https://www.uam.es/uam/en/studyabroad',
          'https://unedasiss.uned.es/home&idioma=en',
        ],
      },
      {
        headingEn: 'Spanish & EU/EEA undergraduate and postgraduate access in Madrid',
        audience: 'domestic',
        bodyEn:
          'Students holding a Spanish secondary qualification or an accredited EU/IB secondary diploma (verified via UNEDasiss where required) apply across UAM’s Cantoblanco and Medicine faculties, while domestic and EU university graduates apply directly to UAM’s official Master’s and EDUAM doctoral programmes.',
        sourceUrls: [
          'https://www.uam.es/uam/en/vida-universitaria/facultades',
          'https://www.uam.es/uam/posgrado/escuela-doctorado',
          'https://unedasiss.uned.es/home&idioma=en',
        ],
      },
      {
        headingEn: 'Non-EHEA degree equivalence, Spanish proficiency & consular study visas',
        audience: 'international',
        bodyEn:
          'International applicants verify secondary homologation / UNEDasiss requirements for Grado study or UAM’s foreign-degree access check for Master’s and EDUAM doctoral programmes, alongside Spanish proficiency (or English documentation on English-taught courses).\n\nConfirm Community of Madrid non-EU resident vs non-resident public tuition rules and Spanish long-stay study visa / TIE foreigner card procedures on uam.es and Spain’s diplomatic missions — visa and fee rules change regularly.',
        sourceUrls: [
          'https://www.uam.es/uam/en/studyabroad',
          'https://www.uam.es/uam/posgrado/escuela-doctorado',
          'https://unedasiss.uned.es/home&idioma=en',
          'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are UAM’s faculties located in Madrid?',
        answerEn:
          'UAM concentrates seven faculties and the Escuela Politécnica Superior on its Cantoblanco campus in northern Madrid, with the Facultad de Medicina operating on its dedicated clinical campus near La Paz Hospital.',
        sourceUrls: [
          'https://www.uam.es/uam/en/vida-universitaria/facultades',
        ],
      },
      {
        questionEn: 'Which body coordinates PhD admissions at Universidad Autónoma de Madrid?',
        answerEn:
          'Doctoral admissions and thesis supervision at UAM are coordinated through the Escuela de Doctorado UAM (EDUAM).',
        sourceUrls: [
          'https://www.uam.es/uam/posgrado/escuela-doctorado',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'universidad-autonoma-de-madrid',
      'complutense-university-of-madrid',
      'universidad-carlos-iii-de-madrid',
      'ie-university',
    ],
    relatedGuideSlugs: [
      'complutense-university-of-madrid-admission-guide',
      'how-to-study-in-spain-complete-guide',
      'dele-vs-siele-spanish-test-explained',
    ],
    sources: [
      { label: 'Faculties & Escuela Politécnica Superior — Universidad Autónoma de Madrid', url: 'https://www.uam.es/uam/en/vida-universitaria/facultades' },
      { label: 'Escuela de Doctorado UAM (EDUAM) — Postgraduate Studies (in Spanish)', url: 'https://www.uam.es/uam/posgrado/escuela-doctorado' },
      { label: 'Study Abroad & International Options — Universidad Autónoma de Madrid', url: 'https://www.uam.es/uam/en/studyabroad' },
      { label: 'UNEDasiss International University Admission Accreditation — Spain', url: 'https://unedasiss.uned.es/home&idioma=en' },
      { label: 'Consular & Study Visa Services — Spanish Ministry of Foreign Affairs', url: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-24',
    keywords: [
      'Universidad Autonoma de Madrid admission guide',
      'UAM Cantoblanco faculties EDUAM',
      'apply UAM Madrid international students',
    ],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'universidad-carlos-iii-de-madrid-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'UC3M Madrid Admission Guide: EvAU, Early Entry & Master’s',
    descriptionEn:
      'Step-by-step guide to Universidad Carlos III de Madrid (UC3M): four Madrid-region campuses, Spanish/bilingual/English degrees, PAU/EvAU vs Foreign Early Admission, and online graduate entry.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus footprint', value: 'Public research university across four campuses in the Madrid region' },
      { label: 'Core schools', value: 'Engineering & Science; Law; Social Sciences; Humanities, Communication & Library Science' },
      { label: 'Language options', value: 'Spanish, bilingual Spanish–English, and fully English-taught Bachelor’s & Master’s' },
      { label: 'Undergraduate channels', value: 'Madrid PAU/EvAU district + UC3M Early Admission for foreign students' },
    ],
    sections: [
      {
        headingEn: 'Engineering, law, social sciences & humanities across four UC3M campuses',
        bodyEn:
          'Universidad Carlos III de Madrid (UC3M) is a public Spanish university operating across four campuses in the Community of Madrid, organised around Engineering and Science, Law, Social Sciences, and Humanities, Communication and Library Science.\n\nUC3M stands out among Spanish public universities for offering Bachelor’s, official Master’s, and Doctoral School Ph.D. programmes across three language formats: Spanish-taught, bilingual Spanish–English, and fully English-taught tracks.',
        sourceUrls: [
          'https://www.uc3m.es/about-uc3m',
          'https://www.uc3m.es/bachelor-degree/home',
          'https://www.uc3m.es/postgraduate/home',
        ],
      },
      {
        headingEn: 'UC3M online admission platform for Master’s & Doctoral School Ph.D.s',
        bodyEn:
          'Both domestic and international graduate applicants register directly on UC3M’s online admission platform, fill out the electronic application form, and upload university transcripts, curriculum vitae, and English or Spanish language certificates for official Master’s programmes or Doctoral School Ph.D. research areas.',
        sourceUrls: [
          'https://www.uc3m.es/admission',
          'https://www.uc3m.es/postgraduate/home',
          'https://www.uc3m.es/phdprogram/home',
        ],
      },
      {
        headingEn: 'Spanish PAU/EvAU entrance & Madrid public-university district',
        audience: 'domestic',
        bodyEn:
          'Students in the Spanish secondary system sit the PAU / EvAU university entrance exam and apply to UC3M Bachelor’s degrees through the Community of Madrid single-district public pre-enrolment process, ranked by admission cut-off marks.',
        sourceUrls: [
          'https://www.uc3m.es/admission',
        ],
      },
      {
        headingEn: 'Foreign Early Admission for Bachelor’s, graduate files & Spanish visas',
        audience: 'international',
        bodyEn:
          'Students holding non-Spanish secondary diplomas can apply to UC3M’s English-taught or bilingual Bachelor’s tracks through UC3M’s dedicated Early Admission process for foreign students or via standard UNEDasiss / Spanish university access channels, while graduate candidates submit applications entirely online via the UC3M postgraduate platform.\n\nReview Community of Madrid public ECTS tuition tiers for EU versus non-EU non-resident students and Spanish study-visa / TIE card rules; regulations change every academic cycle — verify current deadlines and requirements on uc3m.es and your local Spanish consulate before applying.',
        sourceUrls: [
          'https://www.uc3m.es/bachelor-degree/home',
          'https://www.uc3m.es/postgraduate/home',
          'https://www.uc3m.es/admission',
          'https://unedasiss.uned.es/home&idioma=en',
          'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study an entire Bachelor’s or Master’s degree in English at UC3M?',
        answerEn:
          'Yes. UC3M offers fully English-taught and bilingual Spanish–English Bachelor’s, official Master’s, and Ph.D. programmes alongside Spanish-taught degrees.',
        sourceUrls: [
          'https://www.uc3m.es/bachelor-degree/home',
          'https://www.uc3m.es/postgraduate/home',
        ],
      },
      {
        questionEn: 'What undergraduate route does UC3M offer besides Madrid PAU/EvAU pre-enrolment?',
        answerEn:
          'UC3M runs an Early Admission process specifically for applicants with foreign secondary-school systems alongside standard Spanish university access.',
        sourceUrls: [
          'https://www.uc3m.es/bachelor-degree/home',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'universidad-carlos-iii-de-madrid',
      'universidad-autonoma-de-madrid',
      'complutense-university-of-madrid',
      'pompeu-fabra-university',
    ],
    relatedGuideSlugs: [
      'complutense-university-of-madrid-admission-guide',
      'how-to-study-in-spain-complete-guide',
      'spain-student-visa-guide-from-india',
    ],
    sources: [
      { label: 'About Universidad Carlos III de Madrid (Four Campuses)', url: 'https://www.uc3m.es/about-uc3m' },
      { label: 'UC3M Admissions (PAU/EvAU & Online Platform)', url: 'https://www.uc3m.es/admission' },
      { label: 'Bachelor’s Degrees & Early Admission — UC3M', url: 'https://www.uc3m.es/bachelor-degree/home' },
      { label: 'Official Master’s & Study in English — UC3M', url: 'https://www.uc3m.es/postgraduate/home' },
      { label: 'Doctoral School & Ph.D. Programmes — UC3M', url: 'https://www.uc3m.es/phdprogram/home' },
      { label: 'UNEDasiss International University Admission Accreditation — Spain', url: 'https://unedasiss.uned.es/home&idioma=en' },
      { label: 'Consular & Study Visa Services — Spanish Ministry of Foreign Affairs', url: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'UC3M admission guide',
      'Universidad Carlos III de Madrid English bachelor',
      'UC3M early admission international students',
    ],
    tags: ['europe-admissions', 'europe-languages-and-english-taught', 'more-european-study-countries'],
  },
  {
    slug: 'ie-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'IE University Spain Admission Guide: Bachelor’s & Master’s',
    descriptionEn:
      'Admissions guide to IE University in Spain: six schools spanning Business, Computer Science & AI, Architecture, Law & Social Sciences, direct rolling online applications, and Spanish study visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Spanish private university', value: 'Private research university in Spain with origins in 1973' },
      { label: 'Six academic areas', value: 'Business, CS & AI, Applied Math, Architecture, Social Sciences, Communication' },
      { label: 'Degree levels', value: 'English-taught Bachelor’s, dual degrees & Master’s programmes' },
      { label: 'Admissions model', value: 'Direct online application via IE University Admissions Department' },
    ],
    sections: [
      {
        headingEn: 'Six schools across business, AI, architecture, law & communication',
        bodyEn:
          'Tracing its origins to 1973, IE University is a private international university in Spain delivering English-taught Bachelor’s, five-year dual-degree, and Master’s programmes across Business Administration, Computer Science and Artificial Intelligence, Applied Mathematics, Architectural Studies, Behavior and Social Sciences, and Communication and Digital Media, alongside postgraduate programmes in management, finance, law, design, and technology.',
        sourceUrls: [
          'https://www.ie.edu/university/about/',
          'https://www.ie.edu/university/studies/academic-programs/',
          'https://www.ie.edu/masters/',
        ],
      },
      {
        headingEn: 'Direct online application to IE’s Admissions Department',
        bodyEn:
          'Unlike Spanish public universities that allocate seats through regional PAU cut-off districts, IE University evaluates Bachelor’s and Master’s candidates directly through its own online application portal, reviewing academic transcripts, admissions assessments, language proof, and personal interviews on a rolling basis.',
        sourceUrls: [
          'https://www.ie.edu/university/admission/',
          'https://www.ie.edu/masters/',
        ],
      },
      {
        headingEn: 'Spanish & EU/EEA secondary credentials for Bachelor’s enrolment',
        audience: 'domestic',
        bodyEn:
          'Applicants completing the Spanish Bachillerato, EU national diplomas, or the International Baccalaureate apply directly through IE’s online portal and subsequently submit legal Spanish university-access documentation required to register an official Spanish Grado title.',
        sourceUrls: [
          'https://www.ie.edu/university/admission/',
        ],
      },
      {
        headingEn: 'International secondary homologation/UNEDasiss, Master’s & Spanish visas',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates apply online in English through IE University’s Admissions Department, coordinating credential verification (UNEDasiss accreditation or Spanish Ministry homologation where required for official undergraduate registration) after receiving a conditional or final offer.\n\nNon-EU admittees apply for a Spanish national student visa through their home-country Spanish consulate and register for a TIE card in Spain after arrival. Private tuition schedules, scholarship deadlines, and Spanish immigration rules change regularly — verify all details on ie.edu and official Spanish consular sites before applying.',
        sourceUrls: [
          'https://www.ie.edu/university/admission/',
          'https://www.ie.edu/masters/',
          'https://unedasiss.uned.es/home&idioma=en',
          'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do applicants apply to IE University through Spain’s public pre-enrolment portal?',
        answerEn:
          'No. IE University is a private institution; both undergraduate and Master’s candidates submit applications directly online through IE University’s Admissions Department.',
        sourceUrls: [
          'https://www.ie.edu/university/admission/',
          'https://www.ie.edu/masters/',
        ],
      },
      {
        questionEn: 'Are IE University Bachelor’s and Master’s programmes taught in English?',
        answerEn:
          'Yes. IE University delivers an English-taught portfolio across its undergraduate dual/single degrees and postgraduate Master’s programmes in Spain.',
        sourceUrls: [
          'https://www.ie.edu/university/studies/academic-programs/',
          'https://www.ie.edu/masters/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'ie-university',
      'esade-barcelona',
      'universidad-carlos-iii-de-madrid',
      'bocconi-university',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-spain-complete-guide',
      'business-and-mba-courses-in-europe',
      'spain-student-visa-guide-from-india',
    ],
    sources: [
      { label: 'About IE University (Origins in 1973)', url: 'https://www.ie.edu/university/about/' },
      { label: 'Undergraduate Academic Programs — IE University', url: 'https://www.ie.edu/university/studies/academic-programs/' },
      { label: 'IE University Admissions — How to Apply', url: 'https://www.ie.edu/university/admission/' },
      { label: 'Master’s Programmes in Spain — IE University', url: 'https://www.ie.edu/masters/' },
      { label: 'UNEDasiss International University Admission Accreditation — Spain', url: 'https://unedasiss.uned.es/home&idioma=en' },
      { label: 'Consular & Study Visa Services — Spanish Ministry of Foreign Affairs', url: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'IE University Spain admission guide',
      'IE University Madrid Segovia application',
      'IE Masters and Bachelor admission Spain',
    ],
    tags: ['europe-admissions', 'europe-languages-and-english-taught', 'europe-courses-careers'],
  },
  {
    slug: 'universitat-autonoma-de-barcelona-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'UAB Barcelona Admission Guide: Catalan Pre-Enrolment & PAU',
    descriptionEn:
      'Guide to Universitat Autònoma de Barcelona (UAB): 15 faculties & schools from Biosciences and Veterinary Medicine to Engineering, Catalan/Spanish/English offer, PAU access, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Barcelona campus scale', value: 'Public research university spanning 15 faculties and schools' },
      { label: 'Broad disciplines', value: 'Engineering, Biosciences, Medicine, Veterinary, Economics, Law, Arts, Education' },
      { label: 'Teaching languages', value: 'Catalan & Spanish + English Bachelor’s, Master’s, PhDs & 300+ subjects' },
      { label: 'Undergraduate entry', value: 'Catalan University Pre-Enrolment via PAU or EU/bilateral credential' },
    ],
    sections: [
      {
        headingEn: 'Fifteen faculties and schools in Barcelona & Academic Offer in English',
        bodyEn:
          'Universitat Autònoma de Barcelona (UAB) is a public research university in Catalonia spanning 15 faculties and schools, including the School of Engineering, Faculty of Science, Faculty of Biosciences, Faculty of Medicine, Faculty of Veterinary Medicine, Faculty of Economics and Business Studies, Faculty of Law, Faculty of Communication Studies, Faculty of Political Science and Sociology, Faculty of Arts and Humanities, and Faculty of Education.\n\nUAB teaches across Catalan and Spanish while publishing a dedicated Academic Offer in English encompassing full Bachelor’s degrees, official Master’s programmes, PhD research, and over 300 English-taught undergraduate subjects.',
        sourceUrls: [
          'https://www.uab.cat/web/about-the-uab/the-uab/the-uab-in-figures-1345966606047.html',
          'https://www.uab.cat/web/studies/undergraduate/undergraduate-offer/university-faculties-and-schools-1345667079493.html',
          'https://www.uab.cat/web/international/academic-offer-in-english-1345839089227.html',
        ],
      },
      {
        headingEn: 'Catalan University Pre-Enrolment for Bachelor’s vs direct UAB graduate calls',
        bodyEn:
          'First-year Bachelor’s seats at UAB are allocated centrally through Catalonia’s University Pre-Enrolment portal based on university entrance marks (PAU and optional specific-phase subject weightings), whereas official Master’s and PhD applicants apply directly through UAB’s online postgraduate portals.',
        sourceUrls: [
          'https://www.uab.cat/web/studies/undergraduate/admission/university-entrance-qualifications-for-eu-citizens-or-bilateral-agreements-1345666835462.html',
          'https://www.uab.cat/web/international/academic-offer-in-english-1345839089227.html',
        ],
      },
      {
        headingEn: 'Spanish PAU & EU/bilateral-agreement undergraduate parity',
        audience: 'domestic',
        bodyEn:
          'Domestic PAU candidates, EU citizens, and students holding diplomas from bilateral-agreement systems (including the International Baccalaureate and European Baccalaureate) access UAB undergraduate pre-enrolment on the same general-stage footing once their UNEDasiss accreditation is issued, and can sit specific-stage subject exams to raise competitive cut-off scores.',
        sourceUrls: [
          'https://www.uab.cat/web/studies/undergraduate/admission/university-entrance-qualifications-for-eu-citizens-or-bilateral-agreements-1345666835462.html',
          'https://unedasiss.uned.es/home&idioma=en',
        ],
      },
      {
        headingEn: 'Non-EU homologation, graduate equivalence & Spanish consular visas',
        audience: 'international',
        bodyEn:
          'Non-EU undergraduate candidates outside bilateral treaties complete Spanish Ministry of Education secondary-diploma homologation prior to Catalan pre-enrolment, while non-EHEA Master’s and PhD applicants submit legalised/apostilled university records directly to UAB under its foreign-degree check (alongside Catalan, Spanish, or English proof matching the chosen track).\n\nVerify Catalan public ECTS fee schedules for non-EU non-residents and Spanish national study-visa / TIE requirements on uab.cat and Spain’s official consular websites — fees and immigration rules change regularly.',
        sourceUrls: [
          'https://www.uab.cat/web/international/academic-offer-in-english-1345839089227.html',
          'https://www.uab.cat/web/studies/undergraduate/admission/university-entrance-qualifications-for-eu-citizens-or-bilateral-agreements-1345666835462.html',
          'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UAB Barcelona teach courses in English as well as Catalan and Spanish?',
        answerEn:
          'Yes. Alongside Catalan- and Spanish-taught degrees, UAB’s Academic Offer in English includes full English-taught Bachelor’s and Master’s programmes, PhD supervision, and more than 300 undergraduate subjects.',
        sourceUrls: [
          'https://www.uab.cat/web/international/academic-offer-in-english-1345839089227.html',
        ],
      },
      {
        questionEn: 'How do EU or IB school-leavers qualify for undergraduate entry at UAB?',
        answerEn:
          'EU citizens and bilateral-agreement / IB diploma holders enter Catalan university pre-enrolment on the same basis as general-stage PAU holders using their UNEDasiss credential.',
        sourceUrls: [
          'https://www.uab.cat/web/studies/undergraduate/admission/university-entrance-qualifications-for-eu-citizens-or-bilateral-agreements-1345666835462.html',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'universitat-autonoma-de-barcelona',
      'pompeu-fabra-university',
      'esade-barcelona',
      'complutense-university-of-madrid',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-spain-complete-guide',
      'complutense-university-of-madrid-admission-guide',
      'dele-vs-siele-spanish-test-explained',
    ],
    sources: [
      { label: 'The UAB in Figures (15 Faculties & Schools)', url: 'https://www.uab.cat/web/about-the-uab/the-uab/the-uab-in-figures-1345966606047.html' },
      { label: 'University Faculties and Schools — UAB Barcelona', url: 'https://www.uab.cat/web/studies/undergraduate/undergraduate-offer/university-faculties-and-schools-1345667079493.html' },
      { label: 'Academic Offer in English — Universitat Autònoma de Barcelona', url: 'https://www.uab.cat/web/international/academic-offer-in-english-1345839089227.html' },
      { label: 'Undergraduate Entrance Qualifications for EU & Bilateral Systems — UAB', url: 'https://www.uab.cat/web/studies/undergraduate/admission/university-entrance-qualifications-for-eu-citizens-or-bilateral-agreements-1345666835462.html' },
      { label: 'UNEDasiss International University Admission Accreditation — Spain', url: 'https://unedasiss.uned.es/home&idioma=en' },
      { label: 'Consular & Study Visa Services — Spanish Ministry of Foreign Affairs', url: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Universitat Autonoma de Barcelona admission guide',
      'UAB Barcelona Academic Offer in English',
      'UAB Catalan pre-enrolment PAU',
    ],
    tags: ['europe-admissions', 'europe-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'university-of-bergen-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Bergen (UiB) Admission Guide: Master’s & GSU',
    descriptionEn:
      'Applying to the University of Bergen in western Norway: seven faculties from marine/natural science and medicine to fine art, Norwegian UG via Samordna opptak, English Master’s, and UDI rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Western Norway hub', value: 'Public research university in central Bergen (established 1946)' },
      { label: 'Seven faculties', value: 'Science & Tech, Medicine, Law, Social Sciences, Psychology, Humanities, Fine Art/Design' },
      { label: 'Undergraduate rule', value: 'Taught primarily in Norwegian via Samordna opptak (Norwegian courses available)' },
      { label: 'Graduate channels', value: 'Broad English-taught two-year Master’s tracks & salaried PhD fellowships' },
    ],
    sections: [
      {
        headingEn: 'Seven faculties in Bergen & Norwegian vs English language boundary',
        bodyEn:
          'Operating in coastal Bergen since 1946, the University of Bergen (UiB) comprises seven faculties: Science and Technology, Medicine, Law, Social Sciences, Psychology, Humanities, and Fine Art, Music and Design.\n\nBachelor’s and integrated professional degrees at UiB are taught primarily in Norwegian (and require documented Norwegian proficiency alongside Higher Education Entrance Qualification), whereas UiB offers a wide portfolio of two-year Master’s programmes in English, Norwegian-language courses, and English-friendly PhD research fellowships.',
        sourceUrls: [
          'https://www.uib.no/en/about-uib',
          'https://www.uib.no/en/about-uib/organization',
          'https://www.uib.no/en/studies',
        ],
      },
      {
        headingEn: 'Master’s application groups by citizenship & salaried PhD vacancies',
        bodyEn:
          'Master’s applicants apply online through UiB’s published application tracks (Søknadsweb), which group candidates by citizenship and residence status — separating non-EU/EEA international deadlines in late autumn from Nordic and EU/EEA/Swiss deadlines later in the cycle. Doctoral candidates apply directly to advertised salaried PhD research fellow vacancies rather than general student portals.',
        sourceUrls: [
          'https://www.uib.no/en/studies/admission-and-application',
          'https://www.uib.no/en/studies/admission-and-application/how-to-apply-for-a-masters-degree',
        ],
      },
      {
        headingEn: 'Norwegian, Nordic & EU/EEA entry via Samordna opptak and Lånekassen',
        audience: 'domestic',
        bodyEn:
          'Candidates meeting Norwegian-language and GSU entrance criteria apply to undergraduate and five-year integrated degrees through Norway’s central Samordna opptak portal; EU/EEA and Swiss citizens remain exempt from Norway’s international tuition fees, and eligible residents claim Lånekassen study support.',
        sourceUrls: [
          'https://www.uib.no/en/studies/admission-and-application',
          'https://www.samordnaopptak.no/info/english/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA Master’s deadlines, international tuition & UDI permits',
        audience: 'international',
        bodyEn:
          'Applicants from outside the EU/EEA and Switzerland apply in UiB’s earlier international Master’s window, submitting recognised bachelor’s transcripts, course descriptions, and documented English proficiency.\n\nNon-EU/EEA degree students are subject to Norwegian statutory international tuition fees unless covered by a published exemption category, and admitted candidates apply to the Norwegian Directorate of Immigration (UDI) for a student residence permit with subsistence-fund documentation. Deadlines, fee exemptions, and UDI rules change regularly — verify current requirements on uib.no and udi.no before applying.',
        sourceUrls: [
          'https://www.uib.no/en/studies/admission-and-application',
          'https://www.uib.no/en/studies/admission-and-application/how-to-apply-for-a-masters-degree',
          'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Bachelor’s programmes at the University of Bergen taught in English?',
        answerEn:
          'UiB teaches its Bachelor’s programmes primarily in Norwegian and requires documented Norwegian-language competence; international English-medium degree entry is focused on two-year Master’s programmes and PhD positions.',
        sourceUrls: [
          'https://www.uib.no/en/studies',
          'https://www.uib.no/en/studies/admission-and-application',
        ],
      },
      {
        questionEn: 'Do EU/EEA citizens pay tuition fees at the University of Bergen?',
        answerEn:
          'Norwegian, Nordic, EU/EEA, and Swiss citizens are exempt from tuition fees at public universities in Norway; non-EU/EEA degree students check UiB’s published tuition schedules and statutory exemption rules.',
        sourceUrls: [
          'https://www.uib.no/en/studies/admission-and-application',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-bergen',
      'norwegian-school-of-economics',
      'western-norway-university-of-applied-sciences',
      'university-of-oslo',
    ],
    relatedGuideSlugs: [
      'norway-university-admission-and-application-portal-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'how-to-get-admission-in-university-of-oslo',
    ],
    sources: [
      { label: 'About the University of Bergen (Since 1946)', url: 'https://www.uib.no/en/about-uib' },
      { label: 'Organization & Seven Faculties — University of Bergen', url: 'https://www.uib.no/en/about-uib/organization' },
      { label: 'Studies at UiB — University of Bergen', url: 'https://www.uib.no/en/studies' },
      { label: 'Admission and Application Overview — University of Bergen', url: 'https://www.uib.no/en/studies/admission-and-application' },
      { label: 'How to Apply for a Master’s Degree — University of Bergen', url: 'https://www.uib.no/en/studies/admission-and-application/how-to-apply-for-a-masters-degree' },
      { label: 'Samordna opptak — Norwegian Universities and Colleges Admission Service', url: 'https://www.samordnaopptak.no/info/english/' },
      { label: 'Want to Apply: Study Permit — Norwegian Directorate of Immigration (UDI)', url: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Bergen admission guide',
      'UiB Norway English Masters application',
      'study in Bergen Norway UDI tuition',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'norwegian-school-of-economics-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'NHH Bergen Admission Guide: Economics, CEMS & Samordna',
    descriptionEn:
      'Step-by-step guide to NHH Norwegian School of Economics in Bergen: six economics, finance & strategy departments, international BSc in Business, Economics & Data Science, MSc/CEMS, and PhDs.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Bergen specialist school', value: 'Public Norwegian business & economics institution under Ministry of Education' },
      { label: 'Six departments', value: 'Accounting/Law, Management Science, Economics, Finance, Strategy, Communication' },
      { label: 'English BSc track', value: 'International Bachelor in Business, Economics and Data Science' },
      { label: 'Graduate & research', value: 'MSc in Economics & Business Administration (incl. CEMS) + 6-track PhD' },
    ],
    sections: [
      {
        headingEn: 'Six economics & management departments on NHH’s Bergen campus',
        bodyEn:
          'Operating in Bergen under Norway’s Ministry of Education and Research, NHH Norwegian School of Economics organises research and degree teaching across six departments: Accounting, Auditing and Law; Business and Management Science; Economics; Finance; Strategy and Management; and Professional and Intercultural Communication.\n\nUnlike Norwegian public institutions that restrict English instruction to postgraduate study, NHH delivers an international English-taught Bachelor in Business, Economics and Data Science alongside its Norwegian-taught bachelor’s track, English- and Norwegian-taught MSc degrees (including Economics and Business Administration, Business and Data Science, and CEMS), and a PhD programme across all six departments.',
        sourceUrls: [
          'https://www.nhh.no/en/about-nhh/facts-and-figures/',
          'https://www.nhh.no/en/about-nhh/organisation/',
          'https://www.nhh.no/en/study-programmes/',
        ],
      },
      {
        headingEn: 'Samordna opptak vs direct NHH applications & PhD specialisations',
        bodyEn:
          'Norwegian-taught undergraduate seats route through Samordna opptak, whereas NHH’s international English-taught Bachelor’s and two-year Master’s tracks specify dedicated application windows, quantitative/ECTS subject prerequisites, and English documentation on NHH’s Study Programmes pages. Doctoral candidates apply directly to advertised PhD research scholar fellowships in one of NHH’s six departmental specialisations.',
        sourceUrls: [
          'https://www.nhh.no/en/study-programmes/',
          'https://www.nhh.no/en/study-programmes/phd-programme-at-nhh/',
          'https://www.samordnaopptak.no/info/english/',
        ],
      },
      {
        headingEn: 'Norwegian, Nordic & EU/EEA tuition-exempt entry and Lånekassen',
        audience: 'domestic',
        bodyEn:
          'Norwegian, Nordic, EU/EEA, and Swiss nationals study at NHH without statutory international tuition fees, applying via Samordna opptak for Norwegian-medium siviløkonom pathways or NHH’s graduate/international portals and claiming Lånekassen grants and loans where eligible.',
        sourceUrls: [
          'https://www.nhh.no/en/study-programmes/',
          'https://www.samordnaopptak.no/info/english/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA mathematics/ECTS checks, Norwegian tuition & UDI permits',
        audience: 'international',
        bodyEn:
          'International applicants outside the EU/EEA and Switzerland verify mathematics and economics credit minimums, language requirements, and earlier non-EU application deadlines for NHH’s English Bachelor’s or MSc tracks.\n\nAs a Norwegian state institution, NHH applies national non-EU/EEA tuition legislation (alongside published exemption rules), and admitted third-country students apply to UDI for a Norwegian study residence permit with documented subsistence funds. Deadlines, fee schedules, and UDI rules change regularly — verify all details on nhh.no and udi.no before applying.',
        sourceUrls: [
          'https://www.nhh.no/en/study-programmes/',
          'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NHH offer an undergraduate degree taught in English?',
        answerEn:
          'Yes. Alongside its Norwegian-taught bachelor’s track, NHH offers an international English-taught Bachelor in Business, Economics and Data Science in Bergen.',
        sourceUrls: [
          'https://www.nhh.no/en/study-programmes/',
        ],
      },
      {
        questionEn: 'Which specialisations are available in the PhD programme at NHH?',
        answerEn:
          'NHH’s PhD programme offers specialisations aligned with its six departments: Accounting, Business and Management Science, Economics, Finance, Strategy and Management, and Professional and Intercultural Communication.',
        sourceUrls: [
          'https://www.nhh.no/en/study-programmes/phd-programme-at-nhh/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'norwegian-school-of-economics',
      'bi-norwegian-business-school',
      'university-of-bergen',
      'copenhagen-business-school',
    ],
    relatedGuideSlugs: [
      'norway-university-admission-and-application-portal-explained',
      'business-and-mba-courses-in-europe',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
    ],
    sources: [
      { label: 'Facts and Figures — NHH Norwegian School of Economics', url: 'https://www.nhh.no/en/about-nhh/facts-and-figures/' },
      { label: 'Governance and Academic Organisation — NHH', url: 'https://www.nhh.no/en/about-nhh/organisation/' },
      { label: 'Bachelor’s, Master’s and PhD Study Programmes — NHH', url: 'https://www.nhh.no/en/study-programmes/' },
      { label: 'PhD Programme at NHH — Six Departmental Specialisations', url: 'https://www.nhh.no/en/study-programmes/phd-programme-at-nhh/' },
      { label: 'Samordna opptak — Norwegian Universities and Colleges Admission Service', url: 'https://www.samordnaopptak.no/info/english/' },
      { label: 'Want to Apply: Study Permit — Norwegian Directorate of Immigration (UDI)', url: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'NHH Norwegian School of Economics admission',
      'NHH Bergen Bachelor Business Economics Data Science',
      'NHH MSc CEMS Norway application',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-courses-careers'],
  },
  {
    slug: 'university-of-turku-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Turku (UTU) Admission Guide: Studyinfo & UTUGS',
    descriptionEn:
      'Admissions guide to the University of Turku in Finland: eight faculties including Turku School of Economics, Technology & Medicine, Studyinfo.fi January rounds, UTUGS PhDs, and Migri permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Finnish campus', value: 'Public research university in Turku, southwest Finland (established 1920)' },
      { label: 'Eight faculties', value: 'Technology, Science, Medicine, Turku School of Economics, Law, Social Sciences, Humanities, Education' },
      { label: 'National portal', value: 'Studyinfo.fi (Opintopolku) annual joint & international application rounds' },
      { label: 'Doctoral training', value: 'University of Turku Graduate School (UTUGS) English-friendly PhDs' },
    ],
    sections: [
      {
        headingEn: 'Eight faculties in Turku including Turku School of Economics & UTUGS',
        bodyEn:
          'Established in 1920 in southwestern Finland, the University of Turku (UTU) spans eight faculties: Technology, Science, Medicine, Turku School of Economics, Law, Social Sciences, Humanities, and Education.\n\nWhile national undergraduate and regulated professional curricula are taught primarily in Finnish, UTU runs international English-taught Bachelor’s and Master’s programmes (covering fields such as ICT, Biosciences, Physical Sciences, Economics, and Education) alongside doctoral research coordinated by the University of Turku Graduate School (UTUGS).',
        sourceUrls: [
          'https://www.utu.fi/en/university/history',
          'https://www.utu.fi/en/university/faculties',
          'https://www.utu.fi/en/study-at-utu/bachelors-and-masters-degree-programmes',
          'https://www.utu.fi/en/research/utugs',
        ],
      },
      {
        headingEn: 'Applying via Studyinfo.fi & UTUGS doctoral calls',
        bodyEn:
          'Candidates for UTU’s English-taught Bachelor’s and two-year Master’s programmes apply online through Finland’s national Studyinfo.fi portal during the annual January international application window, whereas UTUGS doctoral applicants apply during autumn and spring UTU call windows after arranging research supervision.',
        sourceUrls: [
          'https://www.utu.fi/en/study-at-utu/bachelors-and-masters-degree-programmes',
          'https://www.utu.fi/en/research/utugs',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
      {
        headingEn: 'Finnish Matriculation, EU/EEA fee exemption & Kela student financial aid',
        audience: 'domestic',
        bodyEn:
          'Finnish, Nordic, EU/EEA, and Swiss citizens study without tuition fees in both Finnish-taught (spring Joint Application on Opintopolku / Studyinfo.fi using Ylioppilastutkinto certificates or entrance exams) and English-taught tracks, with eligible residents claiming Kela student financial aid.',
        sourceUrls: [
          'https://www.utu.fi/en/study-at-utu/bachelors-and-masters-degree-programmes',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA tuition, Finland Scholarships & Migri residence permits',
        audience: 'international',
        bodyEn:
          'Citizens of non-EU/EEA countries applying to English-taught Bachelor’s or Master’s degrees submit verified educational documents and English proficiency proofs on Studyinfo.fi, and check statutory non-EU tuition fees and UTU / Finland Scholarship waivers (doctoral training in UTUGS carries no tuition fee).\n\nAdmitted third-country students apply electronically to the Finnish Immigration Service (Migri) for a residence permit for studies with documented living funds and insurance. Finnish application fees, tuition waivers, and residence-permit thresholds change regularly — verify current rules on utu.fi, Studyinfo.fi (Opintopolku), and Finland’s official immigration authorities before applying.',
        sourceUrls: [
          'https://www.utu.fi/en/study-at-utu/bachelors-and-masters-degree-programmes',
          'https://www.utu.fi/en/research/utugs',
          'https://opintopolku.fi/konfo/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do international English-taught Bachelor’s and Master’s applications open at UTU?',
        answerEn:
          'English-taught Bachelor’s and Master’s programmes at the University of Turku participate in Finland’s annual January application round on Studyinfo.fi for autumn intake.',
        sourceUrls: [
          'https://www.utu.fi/en/study-at-utu/bachelors-and-masters-degree-programmes',
        ],
      },
      {
        questionEn: 'What is UTUGS at the University of Turku?',
        answerEn:
          'The University of Turku Graduate School (UTUGS) coordinates all doctoral programmes across UTU’s eight faculties, offering structured doctoral training in English and Finnish.',
        sourceUrls: [
          'https://www.utu.fi/en/research/utugs',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-turku',
      'university-of-helsinki',
      'aalto-university',
      'tampere-university',
    ],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'how-to-get-admission-in-university-of-helsinki',
    ],
    sources: [
      { label: 'History of the University of Turku (Established 1920)', url: 'https://www.utu.fi/en/university/history' },
      { label: 'Eight Faculties — University of Turku', url: 'https://www.utu.fi/en/university/faculties' },
      { label: 'International Bachelor’s & Master’s Programmes — University of Turku', url: 'https://www.utu.fi/en/study-at-utu/bachelors-and-masters-degree-programmes' },
      { label: 'University of Turku Graduate School (UTUGS)', url: 'https://www.utu.fi/en/research/utugs' },
      { label: 'Studyinfo.fi (Opintopolku) — Official Finnish Admissions & Study Permit Guide', url: 'https://opintopolku.fi/konfo/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Turku admission guide',
      'UTU Finland Studyinfo English Masters',
      'Turku School of Economics UTUGS PhD',
    ],
    tags: ['europe-admissions', 'nordics-admissions-in-depth', 'europe-universities'],
  },
  {
    slug: 'universite-libre-de-bruxelles-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Université libre de Bruxelles (ULB) Admission Guide',
    descriptionEn:
      'Applying to Université libre de Bruxelles (ULB) in Brussels: Solvay Economics, Law, Social Sciences, STEM & Health faculties, 50+ English Master’s tracks, ULB Enrolment, and Belgian visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Brussels French-speaking hub', value: 'Public research university in Brussels (founded 1834)' },
      { label: 'Key faculties & schools', value: 'Solvay Economics/Management, Law & Criminology, Humanities, STEM, Life/Health' },
      { label: 'English degree offer', value: 'French base + 50+ English-taught programmes (mainly Master’s & Advanced Master’s)' },
      { label: 'Enrolment platform', value: 'Direct online dossier via ULB Enrolment Portal + PhD ULB' },
    ],
    sections: [
      {
        headingEn: 'Solvay Brussels School & ULB faculties across Belgium’s capital',
        bodyEn:
          'Founded in 1834 in Brussels, Université libre de Bruxelles (ULB) spans the Solvay Brussels School of Economics and Management, Faculty of Law and Criminology, Faculty of Philosophy and Social Sciences, Faculty of Letters, Translation and Communication, Faculty of Psychology, Educational Sciences and Speech and Language Therapy, Science and Technology faculties, and Life and Health Sciences.\n\nULB delivers the majority of its undergraduate curriculum in French alongside more than 50 English-taught programmes — concentrated at two-year Master’s and Advanced Master’s level — and structured doctoral training through PhD ULB.',
        sourceUrls: [
          'https://www.ulb.be/en/about-ulb',
          'https://www.ulb.be/en/masters-in-en',
          'https://www.ulb.be/en/your-phd',
        ],
      },
      {
        headingEn: 'Preparing an online dossier on ULB Enrolment & PhD ULB admission',
        bodyEn:
          'Bachelor’s, Master’s, and Advanced Master’s candidates prepare and lodge their application directly through the online ULB Enrolment portal within differing EU and non-EU calendar windows, while prospective doctoral researchers secure supervision within a ULB research unit before filing a PhD ULB admission file.',
        sourceUrls: [
          'https://www.ulb.be/en/enrolment/prepare-your-application',
          'https://www.ulb.be/en/your-phd',
        ],
      },
      {
        headingEn: 'Belgian CESS & EU/EEA enrolment in the Wallonia–Brussels Federation',
        audience: 'domestic',
        bodyEn:
          'Holders of a Belgian Certificat d’Enseignement Secondaire Supérieur (CESS) or EU/EEA secondary qualification (with Wallonia–Brussels Federation equivalence where required, and entrance exams in engineering or regulated health disciplines) register on ULB Enrolment under federation Minerval tuition tariffs.',
        sourceUrls: [
          'https://www.ulb.be/en/enrolment/prepare-your-application',
        ],
      },
      {
        headingEn: 'Non-EU degree recognition, differentiated fees & Belgian D visas',
        audience: 'international',
        bodyEn:
          'Non-EU international applicants follow ULB’s earlier foreign-student enrolment timeline, uploading secondary equivalence or recognised undergraduate diplomas, transcripts, and French or English language documentation per programme.\n\nReview Wallonia–Brussels Federation non-EU differentiated tuition rules, ARES scholarship eligibility, Campus France / CEF rules where applicable, and Belgian Immigration Office (DOFI) Type D student visa solvency requirements. Deadlines and fees change annually — verify all details on ulb.be and official Belgian consular portals before applying.',
        sourceUrls: [
          'https://www.ulb.be/en/enrolment/useful-information-for-foreign-students',
          'https://www.ulb.be/en/masters-in-en',
          'https://dofi.ibz.be/en/themes/third-country-nationals/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many English-taught programmes does Université libre de Bruxelles offer?',
        answerEn:
          'ULB offers more than 50 programmes taught in English — primarily two-year Master’s and post-master Advanced Master’s tracks — alongside its French-medium undergraduate and graduate catalogue.',
        sourceUrls: [
          'https://www.ulb.be/en/masters-in-en',
        ],
      },
      {
        questionEn: 'How do candidates apply to ULB in Brussels?',
        answerEn:
          'Applicants assemble and submit an online enrolment file directly on the ULB Enrolment portal, observing the earlier deadline set for non-European Union citizens.',
        sourceUrls: [
          'https://www.ulb.be/en/enrolment/prepare-your-application',
          'https://www.ulb.be/en/enrolment/useful-information-for-foreign-students',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'universite-libre-de-bruxelles',
      'vrije-universiteit-brussel',
      'ichec-brussels-management-school',
      'ku-leuven',
    ],
    relatedGuideSlugs: [
      'belgium-master-mind-and-ares-government-scholarships-guide',
      'how-to-get-admission-in-ku-leuven',
      'how-to-get-admission-in-ghent-university',
    ],
    sources: [
      { label: 'About Université libre de Bruxelles (Founded 1834)', url: 'https://www.ulb.be/en/about-ulb' },
      { label: 'English-Taught Master’s Programmes — ULB', url: 'https://www.ulb.be/en/masters-in-en' },
      { label: 'Prepare Your Application — ULB Enrolment', url: 'https://www.ulb.be/en/enrolment/prepare-your-application' },
      { label: 'Useful Information for International Students — ULB', url: 'https://www.ulb.be/en/enrolment/useful-information-for-foreign-students' },
      { label: 'PhD ULB Research & Doctoral Training', url: 'https://www.ulb.be/en/your-phd' },
      { label: 'Studying in Belgium — Belgian Immigration Office (IBZ / DOFI)', url: 'https://dofi.ibz.be/en/themes/third-country-nationals/study' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Universite libre de Bruxelles admission guide',
      'ULB Solvay Brussels Masters English',
      'ULB Enrolment international students Belgium',
    ],
    tags: ['europe-admissions', 'europe-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'vrije-universiteit-brussel-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Vrije Universiteit Brussel (VUB) Admission Guide: Degrees',
    descriptionEn:
      'Step-by-step admissions guide to Vrije Universiteit Brussel (VUB): Brussels Dutch- & English-taught Bachelor’s and Master’s degrees, Engineering, Bioengineering, Solvay Business & Belgian visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Flemish university in Brussels', value: 'Public research university in Brussels (established 1970)' },
      { label: 'Faculty breadth', value: 'Engineering, Sciences & Bioengineering, Medicine/Pharmacy, Solvay, Law, Humanities, Psychology' },
      { label: 'Instruction languages', value: 'Dutch-taught and English-taught Bachelor’s, Master’s & PhD tracks' },
      { label: 'Application route', value: 'Direct online application via Vrije Universiteit Brussel' },
    ],
    sections: [
      {
        headingEn: 'Brussels campuses & Dutch/English Bachelor’s and Master’s faculties',
        bodyEn:
          'Established as an independent university in 1970 in Brussels, Vrije Universiteit Brussel (VUB) teaches across faculties covering Engineering, Sciences and Bioengineering Sciences, Medicine and Pharmacy, Physical Education and Physiotherapy, Social Sciences and Solvay Business School, Law and Criminology, Languages and Humanities, and Psychology and Educational Sciences.\n\nPositioned under the Flemish Community higher-education framework inside Belgium’s bilingual capital, VUB delivers both Dutch-medium degrees and English-taught Bachelor’s, Master’s, Advanced Master’s, and doctoral tracks.',
        sourceUrls: [
          'https://www.vub.be/en/about-vub',
          'https://www.vub.be/en/about-vub/faculties-institutes-and-campuses/our-faculties',
          'https://www.vub.be/en/all-study-programmes-vub/bachelors-and-masters-programmes-vub',
        ],
      },
      {
        headingEn: 'Direct VUB online registration & faculty credential screening',
        bodyEn:
          'Prospective students select their Dutch- or English-taught programme in VUB’s study catalogue and submit their application directly through Vrije Universiteit Brussel’s online registration portal, where academic credential equivalence and programme language prerequisites are checked.',
        sourceUrls: [
          'https://www.vub.be/en/studying-vub/all-study-programmes-vub',
          'https://www.vub.be/en/all-study-programmes-vub/bachelors-and-masters-programmes-vub',
        ],
      },
      {
        headingEn: 'Flemish/Belgian & EEA registration under Flemish Community rules',
        audience: 'domestic',
        bodyEn:
          'Holders of a Flemish secondary diploma (or EEA equivalent) register on VUB’s portal under later EEA deadlines (observing Flemish entrance exams for Medicine/Dentistry and mandatory start tests where applicable) and pay Flemish statutory credit-based tuition.',
        sourceUrls: [
          'https://www.vub.be/en/all-study-programmes-vub/bachelors-and-masters-programmes-vub',
        ],
      },
      {
        headingEn: 'Non-EEA deadlines, Master Mind scholarships & Belgian Type D visas',
        audience: 'international',
        bodyEn:
          'Visa-requiring non-EEA applicants apply by VUB’s earlier spring deadline for autumn intake, submitting legalised transcripts, diploma certificates, and English or Dutch proficiency proof on VUB’s portal.\n\nCheck non-EEA institutional tuition rates per faculty, Flemish Government Master Mind scholarship deadlines, and Belgian Immigration Office (DOFI) Type D student visa blocked-solvency procedures; rules and fee schedules change annually — verify all details on vub.be and official Belgian consular sites before applying.',
        sourceUrls: [
          'https://www.vub.be/en/studying-vub/all-study-programmes-vub',
          'https://www.vub.be/en/about-vub',
          'https://dofi.ibz.be/en/themes/third-country-nationals/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Vrije Universiteit Brussel (VUB) differ from ULB in Brussels?',
        answerEn:
          'VUB operates within Belgium’s Dutch-speaking Flemish Community system (offering Dutch- and English-taught Bachelor’s and Master’s degrees), whereas ULB operates within the French-speaking Wallonia–Brussels Federation.',
        sourceUrls: [
          'https://www.vub.be/en/about-vub',
          'https://www.vub.be/en/studying-vub/all-study-programmes-vub',
        ],
      },
      {
        questionEn: 'Does VUB offer Bachelor’s as well as Master’s programmes in English?',
        answerEn:
          'Yes. VUB offers selected English-taught Bachelor’s programmes alongside an extensive list of English-taught Master’s and Advanced Master’s degrees across its Brussels faculties.',
        sourceUrls: [
          'https://www.vub.be/en/all-study-programmes-vub/bachelors-and-masters-programmes-vub',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'vrije-universiteit-brussel',
      'universite-libre-de-bruxelles',
      'ghent-university',
      'ku-leuven',
    ],
    relatedGuideSlugs: [
      'belgium-master-mind-and-ares-government-scholarships-guide',
      'how-to-get-admission-in-ghent-university',
      'how-to-get-admission-in-ku-leuven',
    ],
    sources: [
      { label: 'About Vrije Universiteit Brussel (Established 1970)', url: 'https://www.vub.be/en/about-vub' },
      { label: 'Our Faculties — Vrije Universiteit Brussel', url: 'https://www.vub.be/en/about-vub/faculties-institutes-and-campuses/our-faculties' },
      { label: 'All Study Programmes — VUB', url: 'https://www.vub.be/en/studying-vub/all-study-programmes-vub' },
      { label: 'Bachelor’s and Master’s Programmes — Vrije Universiteit Brussel', url: 'https://www.vub.be/en/all-study-programmes-vub/bachelors-and-masters-programmes-vub' },
      { label: 'Studying in Belgium — Belgian Immigration Office (IBZ / DOFI)', url: 'https://dofi.ibz.be/en/themes/third-country-nationals/study' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Vrije Universiteit Brussel admission guide',
      'VUB Brussels English Bachelor Master',
      'apply VUB Belgium non-EEA deadline',
    ],
    tags: ['europe-admissions', 'europe-universities', 'europe-languages-and-english-taught'],
  },
  {
    slug: 'medical-university-of-vienna-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Medical University of Vienna Admission Guide: Diplomas & PhD',
    descriptionEn:
      'Admissions guide to the Medical University of Vienna (MedUni Vienna): German-taught Human Medicine & Dentistry diploma programmes, Medical Informatics MSc, English 3-year PhDs, and OeAD permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Vienna clinical heritage', value: 'Public specialist medical university (1365 roots; independent since 2004)' },
      { label: 'Clinical departments', value: 'Medicine I, General Surgery, Neurology, Pediatrics, Clinical Pharmacology, Dentistry' },
      { label: 'Diploma language rule', value: 'Human Medicine & Dentistry diploma tracks taught in German' },
      { label: 'English research routes', value: 'Three-year PhD & doctoral programmes taught in English (+ Medical Informatics MSc)' },
    ],
    sections: [
      {
        headingEn: 'Clinical departments in Vienna & German diploma vs English PhD split',
        bodyEn:
          'Tracing its academic medical origins to 1365 and operating as an independent public specialist university since 2004, the Medical University of Vienna (MedUni Vienna) spans clinical departments including Medicine I, General Surgery, Neurology, Pediatrics and Adolescent Medicine, Clinical Pharmacology, and the University Clinic of Dentistry.\n\nLanguage of instruction follows degree level strictly: integrated diploma programmes in Human Medicine and Dentistry are taught in German, whereas MedUni Vienna’s three-year PhD and doctoral programmes are delivered in English (alongside postgraduate study in Medical Informatics).',
        sourceUrls: [
          'https://www.meduniwien.ac.at/web/en/about-us/history/',
          'https://www.meduniwien.ac.at/web/en/about-us/facts-figures/',
          'https://www.meduniwien.ac.at/web/en/about-us/organisation/university-departments/',
          'https://www.meduniwien.ac.at/web/en/studies-further-education/study-programmes/',
        ],
      },
      {
        headingEn: 'Diploma admission procedure vs Medical Informatics & PhD calls',
        bodyEn:
          'Candidates for Human Medicine and Dentistry follow MedUni Vienna’s annual online registration calendar and entrance-test procedure published on the Application & Admission portal. Graduates holding a relevant university degree apply separately to the Master’s programme in Medical Informatics or to thematic English-taught PhD calls.',
        sourceUrls: [
          'https://www.meduniwien.ac.at/web/en/studies-further-education/application-admission/',
          'https://www.meduniwien.ac.at/web/en/studies-further-education/phd-doctoral-programmes/',
        ],
      },
      {
        headingEn: 'Austrian & EU/EEA clinical quota rules and ÖH contribution',
        audience: 'domestic',
        bodyEn:
          'Applicants holding an Austrian Reifeprüfung or EU/EEA secondary qualification register during the spring entrance-procedure window under Austria’s statutory medical-seat quota rules and remit the Austrian Students’ Union (ÖH) contribution upon enrolment.',
        sourceUrls: [
          'https://www.meduniwien.ac.at/web/en/studies-further-education/application-admission/',
        ],
      },
      {
        headingEn: 'Third-country clinical credentials, English PhDs & Austrian permits',
        audience: 'international',
        bodyEn:
          'International applicants to Medicine or Dentistry verify secondary-credential recognition, advanced German-language proficiency, and quota rules on MedUni Vienna’s Application & Admission portal; international biomedical graduates targeting English-medium research apply directly to three-year PhD calls.\n\nConfirm current Austrian non-EU semester tuition rules and Austrian student residence permit (Aufenthaltsbewilligung – Studierender) financial and legalisation requirements via OeAD and Austrian consulates; regulations change regularly — verify on meduniwien.ac.at before applying.',
        sourceUrls: [
          'https://www.meduniwien.ac.at/web/en/studies-further-education/application-admission/',
          'https://www.meduniwien.ac.at/web/en/studies-further-education/phd-doctoral-programmes/',
          'https://oead.at/en/to-austria/entry-and-residence',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can undergraduate Medicine or Dentistry be studied in English at MedUni Vienna?',
        answerEn:
          'No. The integrated diploma programmes in Human Medicine and Dentistry at the Medical University of Vienna are taught in German; English-taught programmes are offered at PhD / doctoral level.',
        sourceUrls: [
          'https://www.meduniwien.ac.at/web/en/studies-further-education/study-programmes/',
          'https://www.meduniwien.ac.at/web/en/studies-further-education/phd-doctoral-programmes/',
        ],
      },
      {
        questionEn: 'What Master’s and doctoral degrees does MedUni Vienna offer?',
        answerEn:
          'Alongside German-taught clinical diplomas, MedUni Vienna offers a Master’s programme in Medical Informatics and English-taught three-year PhD and doctoral programmes across biomedical research themes.',
        sourceUrls: [
          'https://www.meduniwien.ac.at/web/en/studies-further-education/study-programmes/',
          'https://www.meduniwien.ac.at/web/en/studies-further-education/phd-doctoral-programmes/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'medical-university-of-vienna',
      'university-of-vienna',
      'tu-wien',
      'charite-berlin',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-austria-complete-guide',
      'how-to-get-admission-in-university-of-vienna',
      'phd-and-research-opportunities-in-europe',
    ],
    sources: [
      { label: 'History (1365; Independent 2004) — Medical University of Vienna', url: 'https://www.meduniwien.ac.at/web/en/about-us/history/' },
      { label: 'Facts & Figures — Medical University of Vienna', url: 'https://www.meduniwien.ac.at/web/en/about-us/facts-figures/' },
      { label: 'University Departments — Medical University of Vienna', url: 'https://www.meduniwien.ac.at/web/en/about-us/organisation/university-departments/' },
      { label: 'Degree Programmes — Medical University of Vienna', url: 'https://www.meduniwien.ac.at/web/en/studies-further-education/study-programmes/' },
      { label: 'Application & Admission — Medical University of Vienna', url: 'https://www.meduniwien.ac.at/web/en/studies-further-education/application-admission/' },
      { label: 'PhD & Doctoral Programmes — Medical University of Vienna', url: 'https://www.meduniwien.ac.at/web/en/studies-further-education/phd-doctoral-programmes/' },
      { label: 'Entry and Residence for Students — OeAD (Austria’s Agency for Education and Internationalisation)', url: 'https://oead.at/en/to-austria/entry-and-residence' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Medical University of Vienna admission guide',
      'MedUni Vienna Medicine Dentistry German PhD English',
      'apply Medical University of Vienna Austria',
    ],
    tags: ['europe-admissions', 'medicine-and-health-degrees-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'university-of-graz-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Graz Admission Guide: Faculties & Enrolment',
    descriptionEn:
      'Applying to the University of Graz in Styria, Austria: Humanities, Natural Sciences, Law, Social & Economic, and Environmental/Educational faculties, German vs English tracks, and Austrian permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Styrian campus', value: 'Public research university in Graz, southern Austria (founded 1585)' },
      { label: 'Core faculties', value: 'Humanities, Natural Sciences, Law, Social & Economic, Environmental/Educational' },
      { label: 'Language profile', value: 'Primarily German + selected English Master’s & doctoral options' },
      { label: 'Admission portal', value: 'University of Graz online registration & Academic Affairs review' },
    ],
    sections: [
      {
        headingEn: 'Styrian faculties in Graz & German/English study portfolio',
        bodyEn:
          'Founded in 1585 in Styria’s capital, the University of Graz delivers bachelor’s, diploma, master’s, and doctoral programmes across faculties covering Humanities, Natural Sciences, Law, Social and Economic Sciences, and Environmental, Regional and Educational Sciences.\n\nUndergraduate and diploma degrees at the University of Graz are taught primarily in German, supplemented by selected English-taught Master’s and doctoral tracks as well as international mobility modules.',
        sourceUrls: [
          'https://www.uni-graz.at/en/university/about-the-university/',
          'https://www.uni-graz.at/en/university/faculties/',
          'https://www.uni-graz.at/en/studies/prospective-students/',
        ],
      },
      {
        headingEn: 'Online registration steps & selective entrance procedures',
        bodyEn:
          'Prospective students complete online pre-registration on the University of Graz portal and check whether their chosen bachelor’s, diploma, or master’s field conducts a statutory Austrian entrance assessment (such as psychology, biology, pharmacy, business, or teacher training) before in-person or verified enrolment.',
        sourceUrls: [
          'https://www.uni-graz.at/en/studies/prospective-students/',
        ],
      },
      {
        headingEn: 'Austrian Matura & EU/EEA enrolment and Austrian student aid',
        audience: 'domestic',
        bodyEn:
          'Holders of an Austrian Reifeprüfung or EU/EEA equivalent enrol within standard winter- and summer-semester deadlines without third-country tuition fees during minimum study duration plus tolerance semesters, paying the statutory ÖH fee and checking Studienbeihilfe grants.',
        sourceUrls: [
          'https://www.uni-graz.at/en/studies/prospective-students/',
        ],
      },
      {
        headingEn: 'International credential legalisation, German/English proof & OeAD visas',
        audience: 'international',
        bodyEn:
          'Applicants with third-country secondary certificates or university degrees submit legalised/apostilled academic records and German or English language certificates during the earlier international deadline window.\n\nReview Austrian public university per-semester non-EU tuition rates and Austrian student residence permit (Aufenthaltsbewilligung – Studierender) rules via OeAD; deadlines, legalisation tiers, and immigration rules change regularly — verify current guidance on uni-graz.at and official Austrian authorities before applying.',
        sourceUrls: [
          'https://www.uni-graz.at/en/studies/prospective-students/',
          'https://www.uni-graz.at/en/community/international/',
          'https://oead.at/en/to-austria/entry-and-residence',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Bachelor’s programmes at the University of Graz taught in German or English?',
        answerEn:
          'Degree programmes at the University of Graz are taught primarily in German; English-medium full-degree options are offered mainly in selected Master’s and doctoral tracks.',
        sourceUrls: [
          'https://www.uni-graz.at/en/studies/prospective-students/',
        ],
      },
      {
        questionEn: 'How do international applicants start an application to the University of Graz?',
        answerEn:
          'International prospective students check credential-legalisation and language rules on the University of Graz Prospective Students portal and lodge their online registration ahead of the non-EU semester deadline.',
        sourceUrls: [
          'https://www.uni-graz.at/en/studies/prospective-students/',
          'https://www.uni-graz.at/en/community/international/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-graz',
      'university-of-vienna',
      'university-of-innsbruck',
      'wu-vienna',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-austria-complete-guide',
      'how-to-get-admission-in-university-of-vienna',
      'how-to-get-admission-in-wu-vienna',
    ],
    sources: [
      { label: 'About the University of Graz (Since 1585)', url: 'https://www.uni-graz.at/en/university/about-the-university/' },
      { label: 'Faculties — University of Graz', url: 'https://www.uni-graz.at/en/university/faculties/' },
      { label: 'Prospective Students & Admission — University of Graz', url: 'https://www.uni-graz.at/en/studies/prospective-students/' },
      { label: 'International Community — University of Graz', url: 'https://www.uni-graz.at/en/community/international/' },
      { label: 'Entry and Residence for Students — OeAD (Austria’s Agency for Education and Internationalisation)', url: 'https://oead.at/en/to-austria/entry-and-residence' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Graz admission guide',
      'Karl-Franzens-Universitaet Graz international admission',
      'study in Graz Austria Master English',
    ],
    tags: ['europe-admissions', 'europe-universities', 'more-european-study-countries'],
  },
  {
    slug: 'university-of-innsbruck-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Innsbruck Admission Guide: 160+ Programmes',
    descriptionEn:
      'Step-by-step guide to the University of Innsbruck in Tyrol, Austria: 160+ German & English study programmes from Geo- & Atmospheric Sciences and Engineering to Law and Business, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Tyrolean university', value: 'Public Alpine research university in Innsbruck (established 1669)' },
      { label: 'Catalogue breadth', value: '160+ Bachelor’s, diploma, Master’s, teacher-training & doctoral programmes' },
      { label: 'Distinctive faculties', value: 'Geo- & Atmospheric, Engineering, Architecture, STEM, Law, Business, Psychology' },
      { label: 'Central gateway', value: 'University of Innsbruck Admission Department online procedure' },
    ],
    sections: [
      {
        headingEn: 'Alpine science, engineering, law & humanities faculties in Innsbruck',
        bodyEn:
          'Established in 1669 in Tyrol, the University of Innsbruck offers more than 160 study programmes across faculties including Architecture, Biology, Business and Management, Chemistry and Pharmacy, Economics and Statistics, Educational Sciences, Engineering Sciences, Geo- and Atmospheric Sciences, Law, Language/Literature/Culture, Mathematics/Computer Science/Physics, Philosophy and History, Psychology and Sport Science, Social and Political Sciences, and Teacher Education.\n\nProgrammes span bachelor’s, diploma, master’s, teacher-training, and doctoral levels, taught in German alongside an extensive list of English-taught Master’s and PhD curricula.',
        sourceUrls: [
          'https://www.uibk.ac.at/en/about-us/',
          'https://www.uibk.ac.at/en/faculties/',
          'https://www.uibk.ac.at/en/programmes/',
        ],
      },
      {
        headingEn: 'Admission Department workflow & entrance-regulated subjects',
        bodyEn:
          'Applications for all degree levels pass through the University of Innsbruck Admission Department, which verifies prior diplomas, subject-specific entrance tests (where applicable to high-demand bachelor’s fields), and language proof for German- or English-medium programmes.',
        sourceUrls: [
          'https://www.uibk.ac.at/en/admission-department/admission/',
          'https://www.uibk.ac.at/en/programmes/',
        ],
      },
      {
        headingEn: 'Austrian, EU/EEA & South Tyrol / Alpine regional applicants',
        audience: 'domestic',
        bodyEn:
          'Holders of Austrian or EU/EEA secondary certificates and bachelor’s degrees follow the Admission Department’s EU registration calendar, exempt from third-country tuition within statutory study periods while paying the semester ÖH contribution.',
        sourceUrls: [
          'https://www.uibk.ac.at/en/admission-department/admission/',
        ],
      },
      {
        headingEn: 'Third-country document legalisation, language proof & Tyrol permits',
        audience: 'international',
        bodyEn:
          'Applicants holding school-leaving certificates or degrees from third countries submit certified, officially legalised/apostilled academic transcripts and German or English language certificates to the Admission Department within non-EU application windows.\n\nCheck statutory Austrian third-country semester tuition rates and Austrian student residence permit (Aufenthaltsbewilligung – Studierender) financial and housing rules via OeAD and Tyrol’s municipal/provincial authorities; rules change regularly — verify current details on uibk.ac.at before applying.',
        sourceUrls: [
          'https://www.uibk.ac.at/en/admission-department/admission/',
          'https://oead.at/en/to-austria/entry-and-residence',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Innsbruck offer English-taught degrees?',
        answerEn:
          'Yes. Among its more than 160 study programmes, the University of Innsbruck offers English-taught Master’s and doctoral degrees across natural sciences, computer science, economics, business, and atmospheric/environmental fields alongside German-taught programmes.',
        sourceUrls: [
          'https://www.uibk.ac.at/en/programmes/',
        ],
      },
      {
        questionEn: 'Which office processes foreign transcripts at the University of Innsbruck?',
        answerEn:
          'The University of Innsbruck Admission Department reviews certified and legalised school-leaving or university credentials and issues formal admission letters.',
        sourceUrls: [
          'https://www.uibk.ac.at/en/admission-department/admission/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-innsbruck',
      'university-of-vienna',
      'university-of-graz',
      'tu-wien',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-austria-complete-guide',
      'how-to-get-admission-in-tu-wien',
      'how-to-get-admission-in-university-of-vienna',
    ],
    sources: [
      { label: 'About the University of Innsbruck (Since 1669)', url: 'https://www.uibk.ac.at/en/about-us/' },
      { label: 'Faculties — University of Innsbruck', url: 'https://www.uibk.ac.at/en/faculties/' },
      { label: 'Admission to Study Programmes — University of Innsbruck', url: 'https://www.uibk.ac.at/en/admission-department/admission/' },
      { label: 'Study Programmes (160+) — University of Innsbruck', url: 'https://www.uibk.ac.at/en/programmes/' },
      { label: 'Entry and Residence for Students — OeAD (Austria’s Agency for Education and Internationalisation)', url: 'https://oead.at/en/to-austria/entry-and-residence' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Innsbruck admission guide',
      'Innsbruck Austria English Masters Admission Department',
      'study in Tyrol University of Innsbruck',
    ],
    tags: ['europe-admissions', 'europe-universities', 'studying-natural-sciences-and-maths-in-europe'],
  },
  {
    slug: 'medical-university-of-warsaw-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Medical University of Warsaw (WUM) Admission Guide: MD & DMD',
    descriptionEn:
      'Admissions guide to the Medical University of Warsaw (WUM): English Division 6-year Medicine & 5-year/long-cycle Dentistry (since 1993), 15 Polish health programmes, recruitment portal, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Warsaw clinical roots', value: 'Public Polish medical university in Warsaw (academic origins in 1809)' },
      { label: 'Polish health catalogue', value: '15 Polish-taught programmes in medicine, dentistry, pharmacy & health sciences' },
      { label: 'English Division (1993)', value: 'English-taught long-cycle Medicine & Dentistry + PhD studies' },
      { label: 'Recruitment channel', value: 'Medical University of Warsaw online recruitment & Studies in English portal' },
    ],
    sections: [
      {
        headingEn: 'Clinical education in Warsaw since 1809 & the English Division',
        bodyEn:
          'Tracing its academic medical teaching in Warsaw to 1809, the Medical University of Warsaw (Warszawski Uniwersytet Medyczny — WUM) delivers 15 Polish-language degree tracks spanning medicine, dentistry, pharmacy, nursing, and allied health sciences.\n\nThrough its English Division (operating since 1993 under the Faculty of Medicine alongside dental clinical units), WUM also offers full English-language long-cycle programmes in Medicine (6-year MD equivalent) and Dentistry, as well as doctoral research.',
        sourceUrls: [
          'https://ed.wum.edu.pl/faculty',
          'https://ed.wum.edu.pl/pl/about-us',
          'https://www.wum.edu.pl/en/studies-in-english-wum',
          'https://www.wum.edu.pl/en/ksztalcenie',
        ],
      },
      {
        headingEn: 'Online recruitment portal for English Division & Doctoral School',
        bodyEn:
          'Applicants to WUM’s English-taught Medicine and Dentistry tracks register on the Studies in English online recruitment system, submitting upper-secondary science grades (biology, chemistry, physics/mathematics), competency test scores where applicable, and English language proof; PhD candidates apply via WUM’s doctoral admissions track.',
        sourceUrls: [
          'https://www.wum.edu.pl/en/studies-in-english-wum',
        ],
      },
      {
        headingEn: 'Polish Matura recruitment for Polish-language clinical & health degrees',
        audience: 'domestic',
        bodyEn:
          'Polish citizens and eligible EU/Polish-speaking candidates apply via WUM’s Polish recruitment portal for state-funded full-time Polish-medium Medicine, Dentistry, Pharmacy, and health-science programmes ranked by extended Matura science results.',
        sourceUrls: [
          'https://www.wum.edu.pl/en/ksztalcenie',
        ],
      },
      {
        headingEn: 'International medical licensing check, tuition & Polish Type D visas',
        audience: 'international',
        bodyEn:
          'International applicants to the English Division upload apostilled/legalised secondary certificates, NAWA/kuratorium recognition documents where required, and English certification on WUM’s recruitment portal.\n\nProspective medical and dental students should verify home-country medical/dental council licensing and postgraduate internship rules before enrolling. Tuition rates, entrance competency exam rules, and Polish Type D national student visa requirements change regularly — verify current criteria on wum.edu.pl and Poland’s official consular authorities before applying.',
        sourceUrls: [
          'https://www.wum.edu.pl/en/studies-in-english-wum',
          'https://ed.wum.edu.pl/faculty',
          'https://www.nawa.gov.pl/en/',
          'https://www.gov.pl/web/udsc-en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which clinical degrees are taught in English at the Medical University of Warsaw?',
        answerEn:
          'Through its English Division (established in 1993), the Medical University of Warsaw offers English-taught long-cycle Medicine and Dentistry programmes alongside PhD training.',
        sourceUrls: [
          'https://www.wum.edu.pl/en/studies-in-english-wum',
          'https://ed.wum.edu.pl/faculty',
        ],
      },
      {
        questionEn: 'Should international medical applicants check home-country licensing rules?',
        answerEn:
          'Yes. Before enrolling in any European English-medium Medicine or Dentistry degree, applicants should verify current degree-recognition, internship, and licensing-exam rules with their home country’s statutory medical or dental council.',
        sourceUrls: [
          'https://www.wum.edu.pl/en/studies-in-english-wum',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'medical-university-of-warsaw',
      'university-of-warsaw',
      'jagiellonian-university',
      'semmelweis-university',
    ],
    relatedGuideSlugs: [
      'mbbs-in-poland-for-indian-students',
      'how-to-study-in-poland-complete-guide',
      'poland-student-visa-guide',
    ],
    sources: [
      { label: 'Faculty History (1809) — WUM English Division', url: 'https://ed.wum.edu.pl/faculty' },
      { label: 'About Us — Faculty of Medicine English Division (WUM)', url: 'https://ed.wum.edu.pl/pl/about-us' },
      { label: 'Studies in English — Medical University of Warsaw', url: 'https://www.wum.edu.pl/en/studies-in-english-wum' },
      { label: 'Academics & Polish Programmes — Medical University of Warsaw', url: 'https://www.wum.edu.pl/en/ksztalcenie' },
      { label: 'NAWA — Polish National Agency for Academic Exchange', url: 'https://www.nawa.gov.pl/en/' },
      { label: 'Office for Foreigners (UDSC) — Republic of Poland (gov.pl)', url: 'https://www.gov.pl/web/udsc-en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Medical University of Warsaw admission guide',
      'WUM English Division Medicine Dentistry Poland',
      'apply Medical University of Warsaw international',
    ],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'sgh-warsaw-school-of-economics-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'SGH Warsaw School of Economics Admission Guide: Collegia & ISR',
    descriptionEn:
      'Step-by-step guide to SGH Warsaw School of Economics: five research Collegia, English & Polish Bachelor’s, Master’s & SGH Doctoral School, ISR registration, entrance tests, and Polish visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Warsaw economics school', value: 'Public Polish business & economics university (established 1906)' },
      { label: 'Five SGH Collegia', value: 'Economic Analysis, Socio-Economics, World Economy, Business Admin, Management & Finance' },
      { label: 'Registration portal', value: 'SGH Internet Registration System (ISR) for 1st & 2nd cycle' },
      { label: 'Graduate & research', value: 'English & Polish Master’s tracks + SGH Doctoral School' },
    ],
    sections: [
      {
        headingEn: 'Five Collegia in Warsaw & bilingual Polish/English degree structure',
        bodyEn:
          'Founded in 1906 in central Warsaw, SGH Warsaw School of Economics (Szkoła Główna Handlowa w Warszawie) organises faculty research across five interdisciplinary Collegia — Economic Analysis, Socio-Economics, World Economy, Business Administration, and Management and Finance — rather than traditional departmental silos.\n\nSGH delivers full-time and part-time first-cycle (Bachelor’s) and second-cycle (Master’s) programmes in both Polish and English, alongside doctoral training in the SGH Doctoral School.',
        sourceUrls: [
          'https://www.sgh.waw.pl/en/history',
          'https://www.sgh.waw.pl/en/collegia-sgh',
          'https://www.sgh.waw.pl/en/first-cycle-study-programmes',
          'https://www.sgh.waw.pl/en/second-cycle-study-programmes',
        ],
      },
      {
        headingEn: 'SGH Internet Registration System (ISR) & SGH Doctoral School entry',
        bodyEn:
          'First-cycle and second-cycle candidates create an account in SGH’s Internet Registration System (ISR) to select Polish- or English-taught tracks, upload credentials, and book required SGH admission tests, while doctoral applicants apply separately under SGH Doctoral School recruitment rules.',
        sourceUrls: [
          'https://www.sgh.waw.pl/en/educational-offer/first-cycle-studies/admissions-to-undergraduate-studies-in-english-for-international-applicants',
          'https://www.sgh.waw.pl/en/educational-offer/admission-to-graduate-studies-in-english-for-international-applicants',
          'https://www.sgh.waw.pl/en/educational-offer/doctorate/sgh-doctoral-school',
        ],
      },
      {
        headingEn: 'Polish citizens & EU/EFTA Matura/test ranking on ISR',
        audience: 'domestic',
        bodyEn:
          'Polish citizens (and foreigners eligible under Polish citizen rules) apply on ISR using extended Matura scores plus SGH’s entrepreneurship/economics knowledge test where applicable, qualifying for tuition-free full-time Polish-taught seats.',
        sourceUrls: [
          'https://www.sgh.waw.pl/en/educational-offer/first-cycle-studies/admission-polish-citizens-first-cycle-studies-bachelors-degree',
        ],
      },
      {
        headingEn: 'International English-track online exam, NAWA recognition & Polish visas',
        audience: 'international',
        bodyEn:
          'Non-Polish international applicants for English-taught Bachelor’s degrees register in ISR, upload apostilled secondary diplomas (with NAWA verification where required) and B2+ English proof, and sit SGH’s online entrance exam for international undergraduate candidates; international Master’s applicants submit bachelor’s transcripts and language qualifications on ISR.\n\nCheck SGH’s published per-semester English-programme fees, NAWA / Banach scholarship eligibility, and Polish Type D student visa rules; admission rules and consular documentation change regularly — verify current details on sgh.waw.pl and gov.pl before applying.',
        sourceUrls: [
          'https://www.sgh.waw.pl/en/educational-offer/first-cycle-studies/admissions-to-undergraduate-studies-in-english-for-international-applicants',
          'https://www.sgh.waw.pl/en/educational-offer/admission-to-graduate-studies-in-english-for-international-applicants',
          'https://www.nawa.gov.pl/en/',
          'https://www.gov.pl/web/udsc-en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international undergraduate applicants to SGH sit an entrance test?',
        answerEn:
          'Yes. Non-Polish citizens applying to SGH’s English-taught first-cycle Bachelor’s programmes register in ISR, submit educational and English credentials, and complete SGH’s online entrance exam.',
        sourceUrls: [
          'https://www.sgh.waw.pl/en/educational-offer/first-cycle-studies/admissions-to-undergraduate-studies-in-english-for-international-applicants',
        ],
      },
      {
        questionEn: 'How is SGH academically organised instead of traditional faculties?',
        answerEn:
          'SGH groups its academic staff into five Collegia: Economic Analysis, Socio-Economics, World Economy, Business Administration, and Management and Finance, with degree curricula managed centrally.',
        sourceUrls: [
          'https://www.sgh.waw.pl/en/collegia-sgh',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'sgh-warsaw-school-of-economics',
      'university-of-warsaw',
      'krakow-university-of-economics',
      'prague-university-of-economics-and-business',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-poland-complete-guide',
      'nawa-and-banach-scholarships-for-poland-guide',
      'how-to-get-admission-in-university-of-warsaw',
    ],
    sources: [
      { label: 'History (1906) — SGH Warsaw School of Economics', url: 'https://www.sgh.waw.pl/en/history' },
      { label: 'Collegia — SGH Warsaw School of Economics', url: 'https://www.sgh.waw.pl/en/collegia-sgh' },
      { label: 'First-Cycle Study Programmes — SGH', url: 'https://www.sgh.waw.pl/en/first-cycle-study-programmes' },
      { label: 'Second-Cycle Study Programmes — SGH', url: 'https://www.sgh.waw.pl/en/second-cycle-study-programmes' },
      { label: 'First-Cycle Admission for Polish Citizens — SGH', url: 'https://www.sgh.waw.pl/en/educational-offer/first-cycle-studies/admission-polish-citizens-first-cycle-studies-bachelors-degree' },
      { label: 'Undergraduate Admissions in English for International Applicants — SGH', url: 'https://www.sgh.waw.pl/en/educational-offer/first-cycle-studies/admissions-to-undergraduate-studies-in-english-for-international-applicants' },
      { label: 'Graduate Admissions in English for International Applicants — SGH', url: 'https://www.sgh.waw.pl/en/educational-offer/admission-to-graduate-studies-in-english-for-international-applicants' },
      { label: 'The SGH Doctoral School', url: 'https://www.sgh.waw.pl/en/educational-offer/doctorate/sgh-doctoral-school' },
      { label: 'NAWA — Polish National Agency for Academic Exchange', url: 'https://www.nawa.gov.pl/en/' },
      { label: 'Office for Foreigners (UDSC) — Republic of Poland (gov.pl)', url: 'https://www.gov.pl/web/udsc-en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'SGH Warsaw School of Economics admission guide',
      'SGH ISR international entrance exam',
      'study economics Warsaw English SGH',
    ],
    tags: ['europe-admissions', 'europe-courses-careers', 'more-european-study-countries'],
  },
  {
    slug: 'agh-university-of-krakow-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'AGH University of Krakow Admission Guide: e-Rekrutacja & STEM',
    descriptionEn:
      'Applying to AGH University of Krakow in Poland: engineering, computing, robotics, energy, materials & geoscience faculties, 23 English BSc/MSc degrees, e-Rekrutacja portal, and Polish visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Kraków technical campus', value: 'Public Polish institute of technology in central Kraków' },
      { label: 'English & Polish scope', value: 'Nearly 70 Polish fields + 23 English BSc/MSc tracks + 17 PhD disciplines' },
      { label: 'Recruitment system', value: 'AGH e-Rekrutacja portal via Admission Centre / International Students Dept' },
      { label: 'STEM strengths', value: 'CS, Robotics, Electrical/Biomedical, Materials, Ceramics, Energy & Geology' },
    ],
    sections: [
      {
        headingEn: 'Engineering, computing, materials, energy & geoscience faculties in Kraków',
        bodyEn:
          'AGH University of Krakow is a public technical university in Kraków spanning faculties in Civil Engineering and Resource Management; Metals Engineering and Industrial Computer Science; Electrical Engineering, Automatics, Computer Science, and Biomedical Engineering; Computer Science, Electronics, and Telecommunications; Mechanical Engineering and Robotics; Geology, Geophysics, and Environmental Protection; Materials Science and Ceramics; Management; Energy and Fuels; Physics and Applied Computer Science; Applied Mathematics; and Humanities.\n\nAcross this campus, AGH delivers nearly 70 fields of study in Polish, 23 first- and second-cycle degree programmes taught entirely in English, and doctoral research across 17 scientific disciplines.',
        sourceUrls: [
          'https://www.agh.edu.pl/en/university/history-and-traditions',
          'https://www.agh.edu.pl/en/university/faculties-doctoral-school-units',
          'https://www.agh.edu.pl/en/admissions-studies',
        ],
      },
      {
        headingEn: 'Registering on AGH e-Rekrutacja for BSc, MSc & Doctoral School',
        bodyEn:
          'First-cycle (BSc / Inżynier) and second-cycle (MSc) candidates submit applications online through AGH’s e-Rekrutacja recruitment system — coordinated by the AGH Admission Centre for Polish nationals and the Department for International Students for foreign candidates — while PhD candidates apply to the AGH Doctoral School.',
        sourceUrls: [
          'https://www.agh.edu.pl/en/admissions-studies',
          'https://www.international.agh.edu.pl/en/studies/education-offer-bachelor-studies',
          'https://www.international.agh.edu.pl/en/studies/education-offer-master-studies',
        ],
      },
      {
        headingEn: 'Polish Matura ranking & tuition-free Polish-taught engineering',
        audience: 'domestic',
        bodyEn:
          'Polish citizens and EU/EFTA nationals eligible under Polish statutory rules apply via the AGH Admission Centre on e-Rekrutacja using Matura mathematics, physics, or informatics scores for first-cycle entry (or engineering graduation grades/exams for second-cycle entry).',
        sourceUrls: [
          'https://www.agh.edu.pl/en/admissions-studies',
        ],
      },
      {
        headingEn: 'International e-Rekrutacja checks, NAWA verification & Polish visas',
        audience: 'international',
        bodyEn:
          'International applicants select one of AGH’s 23 English-taught Bachelor’s or Master’s tracks (or Polish tracks) on e-Rekrutacja through the Department for International Students, uploading secondary/university diplomas, NAWA recognition statements where required by Polish law, mathematics/subject qualification results, and B2 English proof.\n\nConfirm AGH semester tuition schedules, Banach/NAWA scholarship rounds, and Polish Type D student visa financial and insurance requirements; rules change regularly — verify current timelines on international.agh.edu.pl and official Polish consular portals before applying.',
        sourceUrls: [
          'https://www.international.agh.edu.pl/en/studies/education-offer-bachelor-studies',
          'https://www.international.agh.edu.pl/en/studies/education-offer-master-studies',
          'https://www.nawa.gov.pl/en/',
          'https://www.gov.pl/web/udsc-en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many English-taught degree programmes does AGH University of Krakow offer?',
        answerEn:
          'AGH University of Krakow offers 23 first-cycle (Bachelor’s) and second-cycle (Master’s) programmes taught entirely in English alongside nearly 70 Polish-language study fields and 17 doctoral disciplines.',
        sourceUrls: [
          'https://www.agh.edu.pl/en/admissions-studies',
        ],
      },
      {
        questionEn: 'Which office handles non-Polish applications at AGH University of Krakow?',
        answerEn:
          'International candidates apply online in the e-Rekrutacja portal through AGH’s Department for International Students.',
        sourceUrls: [
          'https://www.international.agh.edu.pl/en/studies/education-offer-bachelor-studies',
          'https://www.international.agh.edu.pl/en/studies/education-offer-master-studies',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'agh-university-of-krakow',
      'jagiellonian-university',
      'krakow-university-of-economics',
      'university-of-warsaw',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-poland-complete-guide',
      'nawa-and-banach-scholarships-for-poland-guide',
      'how-to-get-admission-in-jagiellonian-university',
    ],
    sources: [
      { label: 'History and Traditions — AGH University of Krakow', url: 'https://www.agh.edu.pl/en/university/history-and-traditions' },
      { label: 'Faculties, Doctoral School & Basic Units — AGH', url: 'https://www.agh.edu.pl/en/university/faculties-doctoral-school-units' },
      { label: 'Admissions & Studies — AGH University of Krakow', url: 'https://www.agh.edu.pl/en/admissions-studies' },
      { label: 'Bachelor Studies Offer — AGH Department for International Students', url: 'https://www.international.agh.edu.pl/en/studies/education-offer-bachelor-studies' },
      { label: 'Master Studies Offer — AGH Department for International Students', url: 'https://www.international.agh.edu.pl/en/studies/education-offer-master-studies' },
      { label: 'NAWA — Polish National Agency for Academic Exchange', url: 'https://www.nawa.gov.pl/en/' },
      { label: 'Office for Foreigners (UDSC) — Republic of Poland (gov.pl)', url: 'https://www.gov.pl/web/udsc-en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'AGH University of Krakow admission guide',
      'AGH e-Rekrutacja English engineering Poland',
      'Department for International Students AGH Krakow',
    ],
    tags: ['europe-admissions', 'studying-engineering-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'czech-technical-university-in-prague-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'CTU Prague Admission Guide: Engineering Faculties & Degrees',
    descriptionEn:
      'Guide to Czech Technical University in Prague (ČVUT, 1707): Civil, Mechanical, Electrical, Nuclear, Architecture, Transport, Biomedical & IT faculties, Ing./PhD tracks, and Czech visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Prague foundation', value: 'Public Czech institute of technology in Prague (established 1707)' },
      { label: 'Eight ČVUT faculties', value: 'Civil, Mechanical, Electrical, Nuclear/Physical, Architecture, Transport, Biomedical, IT' },
      { label: 'Degree progression', value: '3- or 4-year Bachelor’s, Ing. / Ing. arch. Master’s & PhD supervision' },
      { label: 'Foreign-language offer', value: 'Czech primary stream + accredited degrees taught in English and Russian' },
    ],
    sections: [
      {
        headingEn: 'Nuclear, biomedical, transport, architecture & core STEM faculties since 1707',
        bodyEn:
          'Tracing its establishment in Prague to 1707, Czech Technical University in Prague (ČVUT / CTU) encompasses eight specialised faculties: Civil Engineering, Mechanical Engineering, Electrical Engineering, Nuclear Sciences and Physical Engineering, Architecture, Transportation Sciences, Biomedical Engineering, and Information Technology.\n\nAcross three- or four-year Bachelor’s programmes, follow-up Ing. and Ing. arch. Master’s curricula, and doctoral research, CTU teaches primarily in Czech while accrediting full degree tracks in English and Russian.',
        sourceUrls: [
          'https://www.cvut.cz/en/why-study-at-ctu',
          'https://www.cvut.cz/en/faculties-institutes-and-other-parts',
          'https://www.cvut.cz/en/accredited-bachelor-study-programmes-and-fields-of-study-taught-in-a-foreign-language',
        ],
      },
      {
        headingEn: 'Applying to individual ČVUT faculties & accredited research institutes',
        bodyEn:
          'Rather than operating a single university-wide intake form, each ČVUT faculty or accredited institute administers its own electronic application portal, entrance mathematics or design portfolio criteria, and doctoral supervisor matching.',
        sourceUrls: [
          'https://www.cvut.cz/en/why-study-at-ctu',
          'https://www.cvut.cz/en/doctoral-study-programmes',
        ],
      },
      {
        headingEn: 'Czech-language engineering & architecture entry in Prague',
        audience: 'domestic',
        bodyEn:
          'Candidates meeting Czech-language and faculty entrance conditions enrol in Czech-taught Bachelor’s, Ing. / Ing. arch., and PhD programmes across ČVUT’s Prague faculties under Czech public higher-education rules.',
        sourceUrls: [
          'https://www.cvut.cz/en/why-study-at-ctu',
        ],
      },
      {
        headingEn: 'Foreign-language bachelor/graduate admission, diploma recognition & visas',
        audience: 'international',
        bodyEn:
          'International candidates select an accredited English- or Russian-taught degree in ČVUT’s foreign-language catalogue and complete the host faculty’s credential-recognition procedure, language check, and doctoral supervisor confirmation where applicable.\n\nReview faculty-specific foreign-language tuition rates and Czech Ministry of the Interior long-term study visa or residence-permit documentation well ahead of autumn intake; admission schedules and consular rules change regularly — verify on cvut.cz and Czech diplomatic missions before applying.',
        sourceUrls: [
          'https://www.cvut.cz/en/accredited-bachelor-study-programmes-and-fields-of-study-taught-in-a-foreign-language',
          'https://www.cvut.cz/en/doctoral-study-programmes',
          'https://ipc.gov.cz/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which distinctive specialist faculties belong to CTU Prague?',
        answerEn:
          'Alongside Civil, Mechanical, Electrical, Architecture, and Information Technology, CTU Prague operates dedicated faculties of Nuclear Sciences and Physical Engineering, Transportation Sciences, and Biomedical Engineering.',
        sourceUrls: [
          'https://www.cvut.cz/en/faculties-institutes-and-other-parts',
        ],
      },
      {
        questionEn: 'In which languages does CTU Prague accredit degree programmes?',
        answerEn:
          'CTU delivers degrees primarily in Czech alongside accredited Bachelor’s, Ing./Ing. arch. Master’s, and PhD study programmes taught in English and Russian.',
        sourceUrls: [
          'https://www.cvut.cz/en/accredited-bachelor-study-programmes-and-fields-of-study-taught-in-a-foreign-language',
          'https://www.cvut.cz/en/doctoral-study-programmes',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'czech-technical-university-in-prague',
      'charles-university',
      'brno-university-of-technology',
      'prague-university-of-economics-and-business',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-czech-republic-complete-guide',
      'engineering-courses-in-europe-for-international-students',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'Why Study at CTU? (Founded 1707)', url: 'https://www.cvut.cz/en/why-study-at-ctu' },
      { label: 'Faculties, Institutes and Other Parts — CTU Prague', url: 'https://www.cvut.cz/en/faculties-institutes-and-other-parts' },
      { label: 'Accredited Foreign-Language Bachelor Programmes — CTU Prague', url: 'https://www.cvut.cz/en/accredited-bachelor-study-programmes-and-fields-of-study-taught-in-a-foreign-language' },
      { label: 'Doctoral Study Programmes — CTU Prague', url: 'https://www.cvut.cz/en/doctoral-study-programmes' },
      { label: 'Official Information Portal for Foreigners — Czech Ministry of the Interior', url: 'https://ipc.gov.cz/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Czech Technical University in Prague admission guide',
      'CVUT Prague English engineering FIT FEL',
      'CTU Prague nostrification admission',
    ],
    tags: ['europe-admissions', 'studying-engineering-in-europe-in-depth', 'more-european-study-countries'],
  },
  {
    slug: 'prague-university-of-economics-and-business-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Prague University of Economics (VŠE) Admission Guide: InSIS',
    descriptionEn:
      'Applying to Prague University of Economics and Business (VŠE): six business, finance, informatics & international relations faculties, InSIS e-applications, English & Czech degrees, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Prague Žižkov & South Town', value: 'Public Czech economics & business university (established 1953)' },
      { label: 'Six VŠE faculties', value: 'Finance & Accounting, International Relations, Business Admin, Informatics & Stats, Economics, Management' },
      { label: 'Campus system', value: 'VŠE InSIS online e-application & programme directory' },
      { label: 'Degree tracks', value: 'Accredited Czech-taught & English-taught Bachelor’s, Master’s & PhD' },
    ],
    sections: [
      {
        headingEn: 'Six economics, finance, management & informatics faculties at VŠE',
        bodyEn:
          'Established in 1953 as a public specialist university in Prague (with its Faculty of Management based in Jindřichův Hradec), Prague University of Economics and Business (Vysoká škola ekonomická v Praze — VŠE) spans six faculties: Finance and Accounting, International Relations, Business Administration, Informatics and Statistics, Economics, and Management.\n\nVŠE delivers accredited three-year Bachelor’s, two-year Master’s, and doctoral study programmes in Czech as well as English-taught international degree tracks.',
        sourceUrls: [
          'https://www.vse.cz/english/about-vse/profile/about-the-university/',
          'https://www.vse.cz/english/about-vse/profile/faculties/',
          'https://www.vse.cz/english/about-vse/accredited-study-programmes/',
        ],
      },
      {
        headingEn: 'Submitting e-applications in InSIS across VŠE faculties',
        bodyEn:
          'Candidates select their Czech- or English-taught degree in VŠE’s accredited study programmes directory and file an electronic application inside VŠE’s Integrated Study Information System (InSIS), completing faculty-specific online entrance tests, essays, or admission interviews by the spring deadline.',
        sourceUrls: [
          'https://www.vse.cz/english/about-vse/accredited-study-programmes/',
        ],
      },
      {
        headingEn: 'Czech-taught public degree admission without statutory tuition',
        audience: 'domestic',
        bodyEn:
          'Applicants fluent in Czech apply via InSIS to VŠE’s Czech-medium faculties (passing Czech/mathematics/language entrance checks per faculty) and study without statutory public tuition fees within standard programme length.',
        sourceUrls: [
          'https://www.vse.cz/english/about-vse/profile/about-the-university/',
          'https://www.vse.cz/english/about-vse/accredited-study-programmes/',
        ],
      },
      {
        headingEn: 'English-taught programme fees, diploma assessment & Czech study visas',
        audience: 'international',
        bodyEn:
          'International applicants to VŠE’s English-taught Bachelor’s, Master’s (including CEMS and Quantitative/Finance/Information Systems tracks), and PhD programmes upload prior education credentials for VŠE’s institutional recognition or Czech nostrification and complete online entrance steps in InSIS.\n\nEnglish-taught degrees carry annual tuition fees, and non-EU/EEA admittees apply for a Czech long-term study visa or residence permit through Czech diplomatic missions. Deadlines, fee schedules, and visa documentation change regularly — verify current criteria on vse.cz and official Czech Ministry of the Interior portals before applying.',
        sourceUrls: [
          'https://www.vse.cz/english/about-vse/accredited-study-programmes/',
          'https://ipc.gov.cz/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which six faculties make up Prague University of Economics and Business (VŠE)?',
        answerEn:
          'VŠE comprises Finance and Accounting, International Relations, Business Administration, Informatics and Statistics, Economics (in Prague), and Management (in Jindřichův Hradec).',
        sourceUrls: [
          'https://www.vse.cz/english/about-vse/profile/faculties/',
        ],
      },
      {
        questionEn: 'Where do applicants lodge an application to VŠE Prague?',
        answerEn:
          'All Czech- and English-track degree applications are submitted electronically through VŠE’s InSIS online system.',
        sourceUrls: [
          'https://www.vse.cz/english/about-vse/accredited-study-programmes/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'prague-university-of-economics-and-business',
      'charles-university',
      'czech-technical-university-in-prague',
      'sgh-warsaw-school-of-economics',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-czech-republic-complete-guide',
      'business-and-mba-courses-in-europe',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'About the University (Public, 1953) — Prague University of Economics and Business', url: 'https://www.vse.cz/english/about-vse/profile/about-the-university/' },
      { label: 'Faculties — Prague University of Economics and Business', url: 'https://www.vse.cz/english/about-vse/profile/faculties/' },
      { label: 'Accredited Study Programmes — VŠE Prague', url: 'https://www.vse.cz/english/about-vse/accredited-study-programmes/' },
      { label: 'Official Information Portal for Foreigners — Czech Ministry of the Interior', url: 'https://ipc.gov.cz/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Prague University of Economics and Business admission',
      'VSE Prague InSIS English Bachelor Master',
      'study business in Prague VSE',
    ],
    tags: ['europe-admissions', 'europe-courses-careers', 'more-european-study-countries'],
  },
  {
    slug: 'masaryk-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Masaryk University Brno Admission Guide: e-Application & MD',
    descriptionEn:
      'Step-by-step admissions guide to Masaryk University (MUNI) in Brno, Czechia: Medicine, Dentistry, Informatics, Science, Economics & Arts faculties, IS MUNI e-applications, and Czech visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Moravian hub in Brno', value: 'Public Czech research university in Brno (founded 1919)' },
      { label: 'Key MUNI faculties', value: 'Medicine, Science, Arts, Education, Pharmacy, Economics & Admin, Informatics, Social Studies' },
      { label: 'English clinical & STEM', value: 'Long-cycle General Medicine & Dentistry + BSc, MSc & PhD in English' },
      { label: 'Application system', value: 'Direct faculty e-application via Masaryk University Information System' },
    ],
    sections: [
      {
        headingEn: 'Brno faculties & Czech vs English clinical, IT and science degrees',
        bodyEn:
          'Founded in 1919 in Brno, Masaryk University (MUNI) teaches across faculties including Medicine, Science, Arts, Education, Pharmacy, Economics and Administration, Informatics, and Social Studies.\n\nAlongside its Czech-taught degree catalogue, MUNI offers full-degree English-taught programmes spanning long-cycle General Medicine and Dentistry, Bachelor’s and follow-up Master’s degrees in Science, Informatics, Economics, and Social Studies/Arts, and doctoral research.',
        sourceUrls: [
          'https://www.muni.cz/en/about-us',
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies',
          'https://www.muni.cz/en/admissions/phd-studies',
        ],
      },
      {
        headingEn: 'Faculty e-applications for Bachelor’s, long-cycle MD/DMD & PhD tracks',
        bodyEn:
          'Applicants submit an electronic application (e-application) directly to their chosen Masaryk University faculty: General Medicine and Dentistry evaluate biology, chemistry, and physics/mathematics entrance exams, whereas Bachelor’s, follow-up Master’s, and PhD faculties set independent assessment dates and supervisor requirements.',
        sourceUrls: [
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies/how-to-apply',
          'https://www.muni.cz/en/admissions/phd-studies',
        ],
      },
      {
        headingEn: 'Czech & Slovak applicants on Czech-medium e-application rounds',
        audience: 'domestic',
        bodyEn:
          'Czech-speaking applicants sit MUNI’s Learning Potential Test (TSP) and/or faculty subject exams via the e-application portal to enter tuition-free Czech-taught programmes under Czech public university law.',
        sourceUrls: [
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies/how-to-apply',
        ],
      },
      {
        headingEn: 'International diploma verification, medical licensing & Czech study visas',
        audience: 'international',
        bodyEn:
          'International applicants check separate EU and visa-requiring non-EU faculty deadlines, complete MUNI’s institutional verification of foreign secondary or bachelor’s education (or Czech nostrification), and sit any required online or test-centre entrance exams.\n\nProspective General Medicine and Dentistry students should verify home-country medical/dental council licensing requirements before enrolling. English-taught degree tuition fees and Czech long-term study visa / residence-permit rules change regularly — verify all details on muni.cz and official Czech consular authorities before applying.',
        sourceUrls: [
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies',
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies/how-to-apply',
          'https://ipc.gov.cz/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Masaryk University offer General Medicine and Dentistry in English?',
        answerEn:
          'Yes. Masaryk University’s Faculty of Medicine in Brno offers accredited long-cycle Master’s programmes in General Medicine and Dentistry taught in English alongside English BSc, MSc, and PhD degrees in other faculties.',
        sourceUrls: [
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies',
        ],
      },
      {
        questionEn: 'Are deadlines uniform across all Masaryk University faculties?',
        answerEn:
          'No. Each Masaryk University faculty sets its own e-application deadlines and entrance requirements, often closing non-EU visa-track applications earlier than EU rounds.',
        sourceUrls: [
          'https://www.muni.cz/en/admissions/bachelors-and-masters-studies/how-to-apply',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'masaryk-university',
      'brno-university-of-technology',
      'mendel-university-in-brno',
      'charles-university',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-czech-republic-complete-guide',
      'study-medicine-in-europe-in-english',
      'enic-naric-credential-recognition-explained',
    ],
    sources: [
      { label: 'About Masaryk University (Founded 1919)', url: 'https://www.muni.cz/en/about-us' },
      { label: 'Bachelor’s and Master’s Studies — Masaryk University', url: 'https://www.muni.cz/en/admissions/bachelors-and-masters-studies' },
      { label: 'How to Apply — Masaryk University', url: 'https://www.muni.cz/en/admissions/bachelors-and-masters-studies/how-to-apply' },
      { label: 'Ph.D. Studies — Masaryk University', url: 'https://www.muni.cz/en/admissions/phd-studies' },
      { label: 'Official Information Portal for Foreigners — Czech Ministry of the Interior', url: 'https://ipc.gov.cz/en/' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Masaryk University Brno admission guide',
      'MUNI Brno General Medicine Dentistry English',
      'Masaryk University e-application Informatics',
    ],
    tags: ['europe-admissions', 'europe-universities', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'semmelweis-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Semmelweis University Budapest Admission Guide: Medicine & BSc',
    descriptionEn:
      'Guide to Semmelweis University in Budapest (1769): Medicine, Dentistry, Pharmaceutical Sciences, Health Sciences, Public Admin & András Pető faculties, undivided English tracks, and visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Budapest clinical focus', value: 'Specialist medical & health institution in Budapest (founded 1769)' },
      { label: 'Six Semmelweis units', value: 'Medicine, Dentistry, Pharmaceutical Sciences, Health Sciences, Public Admin, András Pető' },
      { label: 'One-tier English tracks', value: 'Undivided General Medicine, Dentistry & Pharmaceutical Sciences + BSc/MSc' },
      { label: 'Prospective portal', value: 'Online Semmelweis application portal & programme-level entrance checks' },
    ],
    sections: [
      {
        headingEn: 'Budapest’s six specialist clinical, health & conductive-education faculties',
        bodyEn:
          'Founded in 1769 and headquartered in Budapest, Semmelweis University focuses wholly on biomedical, clinical, and allied-health disciplines across six faculties: Medicine, Dentistry, Pharmaceutical Sciences, Health Sciences, Health and Public Administration, and the András Pető Faculty.\n\nAlongside Hungarian-taught healthcare training, Semmelweis runs international English-language undivided programmes in General Medicine, Dentistry, and Pharmaceutical Sciences together with BSc, MSc, and doctoral health-science curricula.',
        sourceUrls: [
          'https://semmelweis.hu/english/about-semmelweis-university/history/',
          'https://semmelweis.hu/admission/about/facts-figures/',
          'https://semmelweis.hu/admission/programs/',
        ],
      },
      {
        headingEn: 'Programme-by-programme entrance selection on semmelweis.hu/admission',
        bodyEn:
          'Prospective students lodge an online file via Semmelweis University’s prospective-student portal, where each undivided clinical or BSc/MSc health track publishes its specific science entrance exam, oral interview, or prior-degree review criteria.',
        sourceUrls: [
          'https://semmelweis.hu/admission/',
          'https://semmelweis.hu/admission/programs/',
        ],
      },
      {
        headingEn: 'Domestic Hungarian health-science & clinical admission framework',
        audience: 'domestic',
        bodyEn:
          'Candidates schooled in Hungary apply to Hungarian-language clinical, nursing, physiotherapy, public-administration, and conductive-pedagogy tracks under Hungary’s national higher-education admission schedule and faculty rules.',
        sourceUrls: [
          'https://semmelweis.hu/admission/',
        ],
      },
      {
        headingEn: 'Home-country medical registration, tuition & Budapest residence permits',
        audience: 'international',
        bodyEn:
          'International applicants submit secondary or bachelor’s transcripts online for Semmelweis’s English-language undivided or BSc/MSc programmes.\n\nFuture physicians, dentists, and pharmacists planning clinical careers outside Hungary should check their home-country statutory medical/dental/pharmacy board’s recognition and licensing rules before enrolling. Non-EU/EEA admittees request a Hungarian student residence-permit visa through Hungarian consulates and Aliens Policing authorities; fees and consular criteria change regularly — confirm on semmelweis.hu before acting.',
        sourceUrls: [
          'https://semmelweis.hu/admission/',
          'https://semmelweis.hu/admission/programs/',
          'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undivided English clinical degrees are delivered at Semmelweis University?',
        answerEn:
          'Semmelweis University offers undivided English-language degrees in General Medicine, Dentistry, and Pharmaceutical Sciences alongside BSc and MSc health tracks.',
        sourceUrls: [
          'https://semmelweis.hu/admission/programs/',
        ],
      },
      {
        questionEn: 'What makes Semmelweis University’s faculty lineup distinct in Budapest?',
        answerEn:
          'Dedicated entirely to health and medicine, Semmelweis pairs Medicine, Dentistry, and Pharmaceutical Sciences with Health Sciences, Health and Public Administration, and the András Pető Faculty.',
        sourceUrls: [
          'https://semmelweis.hu/english/about-semmelweis-university/history/',
          'https://semmelweis.hu/admission/programs/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'semmelweis-university',
      'eotvos-lorand-university',
      'university-of-debrecen',
      'university-of-szeged',
    ],
    relatedGuideSlugs: [
      'mbbs-in-hungary-for-indian-students',
      'stipendium-hungaricum-scholarship-guide',
      'how-to-study-in-hungary-complete-guide',
    ],
    sources: [
      { label: 'History and Faculties — Semmelweis University', url: 'https://semmelweis.hu/english/about-semmelweis-university/history/' },
      { label: 'Facts and Figures (Founded 1769) — Semmelweis University', url: 'https://semmelweis.hu/admission/about/facts-figures/' },
      { label: 'For Prospective Students — Semmelweis University', url: 'https://semmelweis.hu/admission/' },
      { label: 'Academic Programs — Semmelweis University', url: 'https://semmelweis.hu/admission/programs/' },
      { label: 'Residence Permit for the Purpose of Study — Hungarian Directorate-General for Aliens Policing (OIF)', url: 'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Semmelweis University Budapest admission guide',
      'Semmelweis English Medicine Dentistry Pharmacy',
      'Andras Peto Semmelweis Budapest admission',
    ],
    tags: ['europe-admissions', 'mbbs-and-medicine-in-europe', 'medicine-and-health-degrees-in-europe-in-depth'],
  },
  {
    slug: 'corvinus-university-of-budapest-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'Corvinus University of Budapest Admission Guide: Tracks & PhD',
    descriptionEn:
      'Step-by-step admissions guide to Corvinus University of Budapest: eight economics, finance, data analytics & global studies institutes, English BSc/MSc/MBA/CDI PhDs, Stipendium Hungaricum, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Danube campus in Budapest', value: 'Specialist economics, management & social-science university in Budapest' },
      { label: 'Institute governance', value: 'Data Analytics, Economics, Finance, Global Studies, Marketing, Operations, Law, Sustainability' },
      { label: 'Degree portfolio', value: 'English & Hungarian Bachelor’s, Master’s, MBA & Corvinus Doctoral Schools (CDI)' },
      { label: 'Scholarship & fee channels', value: 'Direct Corvinus portal + Stipendium Hungaricum & Diaspora routes' },
    ],
    sections: [
      {
        headingEn: 'Eight disciplinary institutes on the Danube in Budapest',
        bodyEn:
          'Corvinus University of Budapest structures research and degree teaching across institutes rather than faculties, including the Institute of Data Analytics and Information Systems, Institute of Sustainable Development, Institute of Global Studies, Institute of Economics, Institute of Marketing and Communication Sciences, Institute of Operations and Decision Sciences, Institute of Finance, and Institute of Accounting and Law.\n\nProgrammes are delivered in both English and Hungarian across Bachelor’s, Master’s, executive/full-time MBA, and doctoral research within the Corvinus Doctoral Schools (CDI).',
        sourceUrls: [
          'https://www.uni-corvinus.hu/post/landing-page/about-corvinus-university-of-budapest/?lang=en',
          'https://www.uni-corvinus.hu/main-page/about-the-university/institutes/?lang=en',
          'https://www.uni-corvinus.hu/post/landing-page/phd/?lang=en',
        ],
      },
      {
        headingEn: 'Online Corvinus admissions, quantitative checks & CDI doctoral entry',
        bodyEn:
          'Self-financed international and graduate candidates submit translated diplomas, transcripts, mathematics/quantitative test results, and online interview components through the Corvinus admissions platform, whereas PhD candidates apply to one of the Corvinus Doctoral Schools (CDI) with a research proposal and academic references.',
        sourceUrls: [
          'https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en',
          'https://www.uni-corvinus.hu/post/landing-page/phd/?lang=en',
        ],
      },
      {
        headingEn: 'Hungarian domestic Felvi admission & Corvinus Scholarship seats',
        audience: 'domestic',
        bodyEn:
          'Domestic Hungarian applicants apply through Hungary’s centralised Felvi admission system using Érettségi points for Hungarian- and English-taught Corvinus seats (including foundation-funded Corvinus Scholarship tuition waivers where cut-offs are met).',
        sourceUrls: [
          'https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en',
        ],
      },
      {
        headingEn: 'Stipendium Hungaricum, Diaspora scholarships & Hungarian study permits',
        audience: 'international',
        bodyEn:
          'International Bachelor’s, Master’s, and PhD applicants apply either as fee-paying students directly via Corvinus’s online portal or through Hungary’s Stipendium Hungaricum and Hungarian Diaspora scholarship schemes (which follow earlier sending-partner nomination windows).\n\nNon-EU/EEA admittees apply for a Hungarian residence-permit visa for study via OIF and Hungarian consulates. Scholarship lists, tuition rates, and immigration rules change annually — verify current deadlines on uni-corvinus.hu and oif.gov.hu before applying.',
        sourceUrls: [
          'https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en',
          'https://www.uni-corvinus.hu/post/landing-page/phd/?lang=en',
          'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply to Corvinus through Stipendium Hungaricum?',
        answerEn:
          'Yes. Eligible international applicants can apply to Corvinus University of Budapest either as self-financed students on the Corvinus portal or via Stipendium Hungaricum and Hungarian Diaspora scholarship calls.',
        sourceUrls: [
          'https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en',
        ],
      },
      {
        questionEn: 'What does CDI stand for at Corvinus University of Budapest?',
        answerEn:
          'CDI refers to the Corvinus Doctoral Schools, which oversee English- and Hungarian-language PhD admissions across economics, business and management, international relations, and sociology/communication.',
        sourceUrls: [
          'https://www.uni-corvinus.hu/post/landing-page/phd/?lang=en',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'corvinus-university-of-budapest',
      'eotvos-lorand-university',
      'university-of-debrecen',
      'sgh-warsaw-school-of-economics',
    ],
    relatedGuideSlugs: [
      'stipendium-hungaricum-scholarship-guide',
      'how-to-study-in-hungary-complete-guide',
      'how-to-get-admission-in-eotvos-lorand-university',
    ],
    sources: [
      { label: 'About Corvinus University of Budapest', url: 'https://www.uni-corvinus.hu/post/landing-page/about-corvinus-university-of-budapest/?lang=en' },
      { label: 'Institutes — Corvinus University of Budapest', url: 'https://www.uni-corvinus.hu/main-page/about-the-university/institutes/?lang=en' },
      { label: 'Admissions Requirements — Corvinus University of Budapest', url: 'https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en' },
      { label: 'Corvinus Doctoral Schools (PhD) — Corvinus University of Budapest', url: 'https://www.uni-corvinus.hu/post/landing-page/phd/?lang=en' },
      { label: 'Residence Permit for the Purpose of Study — Hungarian Directorate-General for Aliens Policing (OIF)', url: 'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Corvinus University of Budapest admission guide',
      'Corvinus English business economics Stipendium Hungaricum',
      'Corvinus Doctoral Schools CDI Budapest',
    ],
    tags: ['europe-admissions', 'europe-courses-careers', 'europe-scholarships-in-depth'],
  },
  {
    slug: 'university-of-debrecen-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Debrecen Admission Guide: 13 Faculties & Entry',
    descriptionEn:
      'How to apply to the University of Debrecen (1912): 13 faculties spanning Engineering, Informatics, Agriculture, Music, Business, Law & Medicine, edu.unideb.hu exams, and study permits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Debrecen institution', value: 'Comprehensive public university in eastern Hungary (established 1912)' },
      { label: 'Multidisciplinary span', value: '13 faculties from Agriculture, Engineering, Informatics & Music to Medicine & Law' },
      { label: 'International catalogue', value: 'English undergraduate, undivided medical/dental/pharmacy, Master’s & PhD' },
      { label: 'Admissions portal', value: 'edu.unideb.hu online platform with entrance exams or interviews' },
    ],
    sections: [
      {
        headingEn: 'Engineering, informatics, agriculture, music, law & clinical faculties (1912)',
        bodyEn:
          'Established in 1912 in eastern Hungary, the University of Debrecen unites 13 faculties: Agricultural and Food Sciences and Environmental Management; Dentistry; Economics and Business; Education for Children and Special Educational Needs; Engineering; Health Sciences; Humanities; Informatics; Law; Medicine; Music; Pharmacy; and Science and Technology.\n\nAcross these campuses, Hungarian-taught curricula run side by side with an extensive English-taught offer covering Bachelor’s degrees, undivided clinical degrees, Master’s programmes, and doctoral schools.',
        sourceUrls: [
          'https://edu.unideb.hu/p/history',
          'https://edu.unideb.hu/p/faculties',
          'https://edu.unideb.hu/p/programs',
        ],
      },
      {
        headingEn: 'Filing on edu.unideb.hu & sitting programme entrance exams or interviews',
        bodyEn:
          'Applicants to Debrecen’s English-taught degrees upload secondary-school or prior university transcripts on the University of Debrecen online application platform and complete the entrance examination, academic interview, or musical audition specified for their target degree.',
        sourceUrls: [
          'https://edu.unideb.hu/p/application-and-admission',
          'https://edu.unideb.hu/p/programs',
        ],
      },
      {
        headingEn: 'National Hungarian admission for domestic degree tracks',
        audience: 'domestic',
        bodyEn:
          'Domestic students in Hungary apply to Hungarian-taught courses across Debrecen’s 13 faculties through Hungary’s national admissions procedure and faculty subject requirements.',
        sourceUrls: [
          'https://edu.unideb.hu/p/programs',
        ],
      },
      {
        headingEn: 'International credential checks, clinical council rules & student visas',
        audience: 'international',
        bodyEn:
          'International degree candidates verify transcript translation rules, tuition payment steps, and entrance-exam schedules on edu.unideb.hu.\n\nCandidates applying to Debrecen’s undivided Medicine, Dentistry, or Pharmacy degrees should verify home-country medical council licensing requirements before enrolling. Non-EU/EEA admittees also complete Hungarian student visa and residence-permit formalities; admission criteria, tuition, and immigration rules change annually — verify all details on edu.unideb.hu and Hungarian diplomatic portals.',
        sourceUrls: [
          'https://edu.unideb.hu/p/application-and-admission',
          'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which non-clinical STEM and arts faculties operate at the University of Debrecen?',
        answerEn:
          'Alongside its four medical and health faculties, Debrecen operates faculties of Engineering, Informatics, Science and Technology, Agricultural and Food Sciences and Environmental Management, Economics and Business, Law, Humanities, Child/Special-Needs Education, and Music.',
        sourceUrls: [
          'https://edu.unideb.hu/p/faculties',
        ],
      },
      {
        questionEn: 'How are international applicants evaluated on edu.unideb.hu?',
        answerEn:
          'After uploading transcripts on the University of Debrecen online platform, international candidates sit the programme-required entrance exam or interview before receiving an admission decision.',
        sourceUrls: [
          'https://edu.unideb.hu/p/application-and-admission',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-debrecen',
      'university-of-szeged',
      'semmelweis-university',
      'eotvos-lorand-university',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-hungary-complete-guide',
      'mbbs-in-hungary-for-indian-students',
      'stipendium-hungaricum-scholarship-guide',
    ],
    sources: [
      { label: 'History (1912) — University of Debrecen', url: 'https://edu.unideb.hu/p/history' },
      { label: 'Campuses and 13 Faculties — University of Debrecen', url: 'https://edu.unideb.hu/p/faculties' },
      { label: 'Application and Admission — University of Debrecen', url: 'https://edu.unideb.hu/p/application-and-admission' },
      { label: 'International Study Programs — University of Debrecen', url: 'https://edu.unideb.hu/p/programs' },
      { label: 'Residence Permit for the Purpose of Study — Hungarian Directorate-General for Aliens Policing (OIF)', url: 'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Debrecen admission guide',
      'edu.unideb.hu 13 faculties application',
      'Debrecen Engineering Informatics Medicine Music',
    ],
    tags: ['europe-admissions', 'europe-universities', 'mbbs-and-medicine-in-europe'],
  },
  {
    slug: 'university-of-szeged-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Szeged Admission Guide: DreamApply & Faculties',
    descriptionEn:
      'Step-by-step guide to the University of Szeged (SZTE): 12 faculties including Albert Szent-Györgyi Medical School, Bartók Béla Arts & Juhász Gyula Education, and DreamApply.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Szeged academic network', value: 'Public research university in southern Hungary with 12 faculties' },
      { label: 'Named SZTE schools', value: 'Albert Szent-Györgyi Medical, Bartók Béla Arts & Juhász Gyula Education' },
      { label: 'Submission platform', value: 'DreamApply portal for self-financed & international SZTE applicants' },
      { label: 'Language streams', value: 'Hungarian plus English & other foreign-language degree programmes' },
    ],
    sections: [
      {
        headingEn: 'Albert Szent-Györgyi, Bartók Béla, Juhász Gyula & nine peer faculties in Szeged',
        bodyEn:
          'The University of Szeged (SZTE) organises teaching and research across 12 faculties in southern Hungary: the Albert Szent-Györgyi Medical School, Bartók Béla Faculty of Arts, Faculty of Agriculture, Faculty of Humanities and Social Sciences, Faculty of Dentistry, Faculty of Economics and Business Administration, Faculty of Engineering, Faculty of Health Sciences and Social Studies, Faculty of Law and Political Sciences, Faculty of Pharmacy, Faculty of Science and Informatics, and Juhász Gyula Faculty of Education.\n\nAcross those 12 units, SZTE teaches Hungarian degree tracks alongside international study programmes delivered in English and other foreign languages across Bachelor’s, undivided clinical, Master’s, and PhD/doctoral levels.',
        sourceUrls: [
          'https://u-szeged.hu/about-us/faculties?folderID=28197&objectParentFolderId=36689',
          'https://u-szeged.hu/international-programs',
        ],
      },
      {
        headingEn: 'Using DreamApply for SZTE’s international degree programmes',
        bodyEn:
          'Unlike Hungarian institutions that run custom campus portals, SZTE processes international self-financed applications through the DreamApply system, where each Szeged faculty sets its own academic prerequisites, language benchmarks, and entrance examinations.',
        sourceUrls: [
          'https://u-szeged.hu/english/admissions',
          'https://u-szeged.hu/international-programs',
        ],
      },
      {
        headingEn: 'Domestic admission into SZTE’s Hungarian-medium faculties',
        audience: 'domestic',
        bodyEn:
          'Applicants competing in Hungary’s domestic higher-education cycle follow national scoring and faculty criteria published on SZTE’s admissions pages for Hungarian-taught courses.',
        sourceUrls: [
          'https://u-szeged.hu/english/admissions',
        ],
      },
      {
        headingEn: 'Scholarship vs self-financed tracks, medical licensing & visas',
        audience: 'international',
        bodyEn:
          'International applicants apply via DreamApply (or check scholarship routes linked from SZTE’s admissions hub) and complete required programme assessments.\n\nStudents enrolling in SZTE’s medical, dental, or pharmaceutical faculties with plans to practise abroad should verify home-country licensing-council criteria beforehand. Third-country nationals must also secure a Hungarian study visa and residence permit; tuition schedules, DreamApply dates, and immigration rules change regularly — check u-szeged.hu and official Hungarian consular authorities before applying.',
        sourceUrls: [
          'https://u-szeged.hu/english/admissions',
          'https://u-szeged.hu/international-programs',
          'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which online system does the University of Szeged use for international admissions?',
        answerEn:
          'International self-financed applicants submit their University of Szeged applications online through the DreamApply platform.',
        sourceUrls: [
          'https://u-szeged.hu/international-programs',
        ],
      },
      {
        questionEn: 'Which named faculties form part of the University of Szeged?',
        answerEn:
          'SZTE’s 12 faculties include the Albert Szent-Györgyi Medical School, Bartók Béla Faculty of Arts, and Juhász Gyula Faculty of Education alongside Science and Informatics, Law and Political Sciences, Economics, Engineering, Agriculture, Humanities, Dentistry, Pharmacy, and Health Sciences.',
        sourceUrls: [
          'https://u-szeged.hu/about-us/faculties?folderID=28197&objectParentFolderId=36689',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-szeged',
      'university-of-debrecen',
      'semmelweis-university',
      'eotvos-lorand-university',
    ],
    relatedGuideSlugs: [
      'how-to-study-in-hungary-complete-guide',
      'mbbs-in-hungary-for-indian-students',
      'stipendium-hungaricum-scholarship-guide',
    ],
    sources: [
      { label: 'Twelve Faculties of the University of Szeged', url: 'https://u-szeged.hu/about-us/faculties?folderID=28197&objectParentFolderId=36689' },
      { label: 'Admissions — University of Szeged', url: 'https://u-szeged.hu/english/admissions' },
      { label: 'International Study Programmes (DreamApply) — University of Szeged', url: 'https://u-szeged.hu/international-programs' },
      { label: 'Residence Permit for the Purpose of Study — Hungarian Directorate-General for Aliens Policing (OIF)', url: 'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=62&Itemid=816&lang=en' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Szeged admission guide',
      'SZTE DreamApply Albert Szent-Gyorgyi Medical School',
      'Bartok Bela Juhasz Gyula Szeged Hungary',
    ],
    tags: ['europe-admissions', 'europe-universities', 'mbbs-and-medicine-in-europe'],
  },
];
