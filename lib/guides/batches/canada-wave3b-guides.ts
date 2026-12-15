import type { Guide } from '@/lib/guides';

const IRCC_STUDY_PERMIT =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html';
const IRCC_PGWP =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html';
const CANADA_PROVINCIAL_AID =
  'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/province-apply.html';
const QUEBEC_AFE =
  'https://www.quebec.ca/en/education/student-financial-assistance/loans-bursaries-full-time-studies';
const QUEBEC_CAQ =
  'https://www.quebec.ca/en/education/study-quebec/temporary-selection-studies';
const ONTARIO_COLLEGES_APPLY =
  'https://www.ontariocolleges.ca/en/applying/how-to-apply';
const APPLY_ALBERTA = 'https://www.applyalberta.ca/';

export const CANADA_WAVE3B_GUIDES: Guide[] = [
  {
    slug: 'saint-marys-university-halifax-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Saint Mary’s University (Halifax) Guide: Sobey, Science & Arts',
    descriptionEn:
      'Saint Mary’s University in Halifax, Nova Scotia (1802 origins): Sobey School of Business, Mathematics & Computing Science, Faculty of Arts, and graduate research.',
    readMinutes: 6,
    keyFacts: [
      { label: 'City & origins', value: 'Halifax, Nova Scotia (established 1802)' },
      { label: 'Academic divisions', value: 'Sobey School of Business; Faculty of Science (incl. Math & Computing Science); Faculty of Arts' },
      { label: 'Degree tiers', value: 'Bachelor’s, master’s, and doctoral (PhD) programmes' },
      { label: 'Application route', value: 'Direct online portal via Saint Mary’s University' },
    ],
    sections: [
      {
        headingEn: 'Halifax 1802 research university: Sobey Business, Computing & Arts',
        bodyEn:
          'Rooted in Halifax, Nova Scotia, since 1802, Saint Mary’s University (SMU) structures English-taught bachelor’s, master’s, and doctoral studies across the Sobey School of Business, the Faculty of Science — housing the Department of Mathematics and Computing Science — the Faculty of Arts, and the Faculty of Graduate Studies and Research.\n\nProspective undergraduates choose a major track in Business, Science, or Arts and file directly through Saint Mary’s online portal rather than a centralized Maritime clearinghouse.',
        bullets: [
          'Sobey School of Business',
          'Faculty of Science (including Department of Mathematics and Computing Science)',
          'Faculty of Arts',
          'Faculty of Graduate Studies and Research (master’s and PhD)',
        ],
        sourceUrls: [
          'https://www.smu.ca/about/history.html',
          'https://www.smu.ca/academics/',
        ],
      },
      {
        headingEn: 'Canadian undergraduate major selection & Graduate Studies filing',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary-school seniors and post-secondary transfer candidates apply directly to Saint Mary’s online portal for Arts, Science, or Sobey Business majors, while master’s and PhD researchers submit dossiers directly to the Faculty of Graduate Studies and Research after reviewing departmental prerequisites.\n\nCanadian citizens and permanent residents arrange public student loans and bursaries through Nova Scotia Student Assistance or their home jurisdiction’s student-aid office.',
        sourceUrls: [
          'https://www.smu.ca/academics/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'SMU undergraduate & graduate language proofs and Halifax permits',
        audience: 'international',
        bodyEn:
          'Overseas bachelor’s and postgraduate candidates apply directly to SMU. Unless exempted by prior English-medium degree or school completion, both undergraduate and graduate admissions recognize IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, and Cambridge English.\n\nAfter admission, non-Canadian entrants secure a Nova Scotia attestation document if federally mandated, lodge an IRCC Study Permit application, and check Post-Graduation Work Permit (PGWP) rules. Rules change frequently — verify current language score tables, tuition, and permit steps on smu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.smu.ca/future-students/admissions/is-language-requirements.html',
          'https://www.smu.ca/gradstudies/graduate-studies-language-requirements.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where does Computing Science sit academically at Saint Mary’s University?',
        answerEn:
          'Computing Science is housed in the Department of Mathematics and Computing Science within SMU’s Faculty of Science, alongside the Sobey School of Business and Faculty of Arts.',
        sourceUrls: ['https://www.smu.ca/academics/'],
      },
      {
        questionEn: 'Do SMU’s graduate language rules accept the same six exam families as undergraduate entry?',
        answerEn:
          'Yes — both SMU’s undergraduate and Faculty of Graduate Studies language pages list IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, and Cambridge English alongside exempted English-medium degrees.',
        sourceUrls: [
          'https://www.smu.ca/future-students/admissions/is-language-requirements.html',
          'https://www.smu.ca/gradstudies/graduate-studies-language-requirements.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['saint-marys-university', 'dalhousie-university', 'mount-saint-vincent-university'],
    relatedGuideSlugs: [
      'dalhousie-university-admission-guide',
      'atlantic-canada-universities-guide',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'History of Saint Mary’s University (1802 Origins)', url: 'https://www.smu.ca/about/history.html' },
      { label: 'Academic Faculties and Sobey School of Business — Saint Mary’s University', url: 'https://www.smu.ca/academics/' },
      { label: 'Undergraduate English Language Requirements — Saint Mary’s University', url: 'https://www.smu.ca/future-students/admissions/is-language-requirements.html' },
      { label: 'Graduate English Language Requirements — Saint Mary’s University', url: 'https://www.smu.ca/gradstudies/graduate-studies-language-requirements.html' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Saint Marys University Halifax admission', 'Sobey School of Business SMU', 'SMU Nova Scotia graduate'],
    tags: ['canada-admissions', 'canada-universities', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'bishops-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Bishop’s University (Sherbrooke) Guide: Williams Business & CAQ',
    descriptionEn:
      'English-language liberal-arts college Bishop’s University in Sherbrooke, Quebec (founded 1843): Williams Business, Natural Sciences, CEGEP vs Grade 12, and Quebec CAQ.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & founding', value: 'Sherbrooke, Quebec (established 1843)' },
      { label: 'Academic structure', value: 'Williams School of Business; Natural Sciences & Math (incl. CS); Humanities; Social Sciences; School of Education' },
      { label: 'Language & levels', value: 'English-taught bachelor’s and master’s programmes' },
      { label: 'Quebec authorization', value: 'Temporary Selection for Studies (CAQ) required ahead of IRCC Study Permit' },
    ],
    sections: [
      {
        headingEn: 'English-medium liberal-arts campus in Sherbrooke since 1843',
        bodyEn:
          'Founded in 1843 in Sherbrooke in Quebec’s Eastern Townships, Bishop’s University operates in English across the Williams School of Business, Faculty of Natural Sciences and Mathematics (including Computer Science), Faculty of Humanities, Faculty of Social Sciences, and School of Education, conferring bachelor’s and selected master’s degrees.\n\nEvery candidate applies directly via Bishop’s University’s online admission process, with degree credit totals tailored to whether the entrant holds a Quebec CEGEP diploma or a Grade 12 / foreign secondary credential.',
        sourceUrls: [
          'https://www.ubishops.ca/about-bu/',
          'https://www.ubishops.ca/academics/',
          'https://www.ubishops.ca/admissions/admission-process/',
        ],
      },
      {
        headingEn: 'Quebec CEGEP DEC entrants, rest-of-Canada Grade 12 & AFE aid',
        audience: 'domestic',
        bodyEn:
          'Graduates of Quebec’s two-year CEGEP system enter shorter credit plans at Bishop’s than out-of-province Grade 12 graduates, who complete an extended foundation year within their degree.\n\nQuebec residents request public loans and bursaries through Aide financière aux études (AFE) on quebec.ca, whereas Canadians domiciled in other provinces apply through their home territorial or provincial aid plan.',
        sourceUrls: [
          'https://www.ubishops.ca/admissions/admission-process/',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'English proof, Quebec Temporary Selection (CAQ) & federal permits',
        audience: 'international',
        bodyEn:
          'Non-Canadian applicants submit direct applications to Bishop’s University and evidence English readiness via qualifying English-medium schooling or scores from IELTS Academic, TOEFL iBT, Duolingo English Test, PTE Academic, or Cambridge English.\n\nStudying in Sherbrooke requires two sequential immigration approvals: Quebec’s Temporary Selection for Studies (CAQ) followed by a federal IRCC Study Permit. Rules change frequently — check current tuition tiers, CAQ timelines, and federal study-permit rules on ubishops.ca, quebec.ca, and canada.ca before acting.',
        sourceUrls: [
          'https://www.ubishops.ca/admissions/admission-process/',
          'https://www.ubishops.ca/admissions/providing-proof-of-english-language-proficiency/',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Bishop’s University students need French proficiency for classroom instruction?',
        answerEn:
          'No — classroom instruction at Bishop’s is conducted in English, and admission requires proof of English proficiency via qualifying schooling or IELTS, TOEFL, Duolingo, PTE, or Cambridge.',
        sourceUrls: ['https://www.ubishops.ca/admissions/providing-proof-of-english-language-proficiency/'],
      },
      {
        questionEn: 'Why must international entrants to Bishop’s apply to both Quebec and IRCC?',
        answerEn:
          'Because Sherbrooke sits in Quebec, full-time international students obtain Quebec Temporary Selection for Studies (CAQ) on quebec.ca before lodging their federal IRCC Study Permit.',
        sourceUrls: [QUEBEC_CAQ, IRCC_STUDY_PERMIT],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['bishops-university', 'concordia-university', 'mount-allison-university'],
    relatedGuideSlugs: [
      'concordia-university-admission-guide',
      'quebec-aide-financiere-aux-etudes-afe-loans-and-bursaries-explained',
      'english-vs-french-universities-in-quebec',
      'champlain-college-lennoxville-sherbrooke-admission-guide',
      'cegep-de-sherbrooke-sram-admission-guide',
    ],
    sources: [
      { label: 'About Bishop’s University (Founded 1843)', url: 'https://www.ubishops.ca/about-bu/' },
      { label: 'Academic Faculties and Schools — Bishop’s University', url: 'https://www.ubishops.ca/academics/' },
      { label: 'Admission Process Overview — Bishop’s University', url: 'https://www.ubishops.ca/admissions/admission-process/' },
      { label: 'Providing Proof of English Language Proficiency — Bishop’s University', url: 'https://www.ubishops.ca/admissions/providing-proof-of-english-language-proficiency/' },
      { label: 'Loans and Bursaries Program (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-13',
    keywords: ['Bishops University Sherbrooke admission', 'Williams School of Business Quebec', 'English university Sherbrooke CAQ'],
    tags: ['canada-admissions', 'canada-universities', 'quebec-universities-and-the-cegep-system'],
  },
  {
    slug: 'university-of-northern-british-columbia-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'UNBC (Prince George) Guide: EducationPlannerBC, Science & Grad',
    descriptionEn:
      'University of Northern British Columbia in Prince George (1990 UNBC Act): Environment, Engineering, Medical Sciences, EducationPlannerBC UG/Grad, and CELPIP/IELTS.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus & statute', value: 'Prince George, British Columbia (established under the 1990 UNBC Act)' },
      { label: 'Faculties & divisions', value: 'Science & Engineering; Business & Economics; Environment; Human & Health Sciences; Medical Sciences; Indigenous Studies, Social Sciences & Humanities' },
      { label: 'Gateway platform', value: 'EducationPlannerBC for both bachelor’s and postgraduate applications' },
      { label: 'Level-specific tests', value: 'Cambridge C1 & Duolingo (UG; selected Grad) vs CELPIP (Grad) + IELTS/TOEFL/CAEL/PTE' },
    ],
    sections: [
      {
        headingEn: 'Northern BC research faculties & Medical Sciences in Prince George',
        bodyEn:
          'Created by the 1990 UNBC Act in Prince George, the University of Northern British Columbia (UNBC) spans bachelor’s, master’s, and PhD research across its Faculty of Science and Engineering, Faculty of Environment, Faculty of Human and Health Sciences, Division of Medical Sciences, Faculty of Business and Economics, and Faculty of Indigenous Studies, Social Sciences and Humanities.\n\nUnusually for a research university, both undergraduate and graduate applicants initiate their UNBC applications through EducationPlannerBC.',
        sourceUrls: [
          'https://www.unbc.ca/about-unbc/history',
          'https://www.unbc.ca/about-unbc/academic-structure',
          'https://www.unbc.ca/admissions/apply-now',
        ],
      },
      {
        headingEn: 'BC & Canadian EducationPlannerBC filing and graduate referee rules',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary-school and college-transfer candidates submit undergraduate choices via EducationPlannerBC, while domestic master’s and doctoral candidates also file via EducationPlannerBC after checking programme-specific supervisor, transcript, and reference requirements.\n\nBritish Columbia residents coordinate government student funding through StudentAid BC (out-of-province Canadians use their home provincial lender).',
        sourceUrls: [
          'https://www.unbc.ca/admissions/apply-now',
          'https://www.unbc.ca/programs-and-admissions/graduate/graduate-application-requirements',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'UG Cambridge C1 / Duolingo vs Graduate CELPIP & BC study permits',
        audience: 'international',
        bodyEn:
          'International entrants file on EducationPlannerBC. Notice how UNBC’s Academic Calendar separates language tests by tier: undergraduate admissions accept IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, or Cambridge C1 Advanced, whereas graduate admissions list IELTS Academic, TOEFL iBT, CAEL, PTE Academic, or CELPIP (accepting Duolingo only on designated graduate degrees).\n\nRules change frequently — verify programme-specific graduate rules, BC attestation requirements, and IRCC Study Permit / PGWP conditions on unbc.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.unbc.ca/calendar/undergraduate/international-admissions',
          'https://www.unbc.ca/calendar/graduate/admissions',
          'https://www.unbc.ca/programs-and-admissions/graduate/graduate-application-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do UNBC’s graduate English language exams differ from undergraduate options?',
        answerEn:
          'Both levels accept IELTS Academic, TOEFL iBT, CAEL, and PTE Academic, but Cambridge C1 Advanced is undergraduate-only, CELPIP appears on the graduate calendar, and Duolingo applies only to selected graduate programmes.',
        sourceUrls: [
          'https://www.unbc.ca/calendar/undergraduate/international-admissions',
          'https://www.unbc.ca/calendar/graduate/admissions',
        ],
      },
      {
        questionEn: 'Do master’s and PhD candidates at UNBC also apply via EducationPlannerBC?',
        answerEn:
          'Yes — UNBC routes both undergraduate and graduate online submissions through EducationPlannerBC alongside programme-specific graduate supporting files.',
        sourceUrls: [
          'https://www.unbc.ca/admissions/apply-now',
          'https://www.unbc.ca/programs-and-admissions/graduate/graduate-application-requirements',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: ['university-of-northern-british-columbia', 'university-of-victoria', 'thompson-rivers-university'],
    relatedGuideSlugs: [
      'educationplannerbc-application-guide',
      'thompson-rivers-university-admission-guide',
      'environmental-science-degrees-in-canada',
    ],
    sources: [
      { label: 'UNBC History (1990 UNBC Act)', url: 'https://www.unbc.ca/about-unbc/history' },
      { label: 'Academic Structure & Division of Medical Sciences — UNBC', url: 'https://www.unbc.ca/about-unbc/academic-structure' },
      { label: 'Apply Now via EducationPlannerBC — UNBC', url: 'https://www.unbc.ca/admissions/apply-now' },
      { label: 'Undergraduate Calendar: International Admissions — UNBC', url: 'https://www.unbc.ca/calendar/undergraduate/international-admissions' },
      { label: 'Graduate Calendar: Admissions & Language Proficiency — UNBC', url: 'https://www.unbc.ca/calendar/graduate/admissions' },
      { label: 'Programme-Specific Graduate Application Requirements — UNBC', url: 'https://www.unbc.ca/programs-and-admissions/graduate/graduate-application-requirements' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UNBC Prince George admission', 'University of Northern British Columbia CELPIP', 'UNBC EducationPlannerBC graduate'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'university-of-lethbridge-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Lethbridge Guide: Dhillon Business, Fine Arts & PhD',
    descriptionEn:
      'Southern Alberta’s University of Lethbridge (est. 1967): ApplyAlberta bachelor’s vs School of Graduate Studies, Dhillon Business, Fine Arts, ELP & ELR rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Southern Alberta base', value: 'Lethbridge, Alberta (chartered 1967)' },
      { label: 'Five faculties/schools', value: 'Arts & Science (incl. Math & CS); Dhillon School of Business; Education; Fine Arts; Health Sciences' },
      { label: 'Split intake portals', value: 'ApplyAlberta (undergraduate) vs School of Graduate Studies (master’s & doctoral)' },
      { label: 'Distinct Registrar pages', value: 'Undergraduate ELP (`ross/admissions/elp`) vs Graduate ELR (`ross/admissions/grad/elr`)' },
    ],
    sections: [
      {
        headingEn: 'Southern Alberta liberal-education & research faculties since 1967',
        bodyEn:
          'Chartered in 1967 in southern Alberta’s Oldman River valley, the University of Lethbridge (ULethbridge) structures undergraduate, master’s, and doctoral scholarship across the Faculty of Arts & Science (which houses Mathematics & Computer Science), the Dhillon School of Business, the Faculty of Education, the Faculty of Fine Arts, and the Faculty of Health Sciences.\n\nProspective undergraduates submit choices through Alberta’s shared ApplyAlberta system, whereas research and course-based master’s or PhD candidates submit dossiers directly to ULethbridge’s School of Graduate Studies.',
        bullets: [
          'Faculty of Arts & Science (including Mathematics & Computer Science)',
          'Dhillon School of Business',
          'Faculty of Education & Faculty of Fine Arts',
          'Faculty of Health Sciences & School of Graduate Studies',
        ],
        sourceUrls: [
          'https://www.ulethbridge.ca/about/history',
          'https://www.ulethbridge.ca/academics/faculties-and-schools',
          'https://www.ulethbridge.ca/admissions',
          'https://www.ulethbridge.ca/graduate-studies',
          APPLY_ALBERTA,
        ],
      },
      {
        headingEn: 'Automatic Alberta transcript routing & Graduate Studies review',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary seniors and post-secondary transfer learners file on ApplyAlberta — authorizing automated transcript retrieval across participating Alberta institutions — and track faculty-specific creative auditions, portfolios, or pedagogical prerequisites. Domestic MSc, MA, MEd, and doctoral researchers apply directly to ULethbridge’s graduate division and arrange statutory financial support through Alberta Student Aid or their home jurisdiction.',
        sourceUrls: [
          'https://www.ulethbridge.ca/admissions',
          'https://www.ulethbridge.ca/graduate-studies',
          APPLY_ALBERTA,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Registrar ELP vs ELR testing tables & study authorization',
        audience: 'international',
        bodyEn:
          'ULethbridge’s Registrar Office (ROSS) separates language benchmarks into two distinct schedules: first-degree entrants satisfy Undergraduate English Language Proficiency (ELP), while master’s and doctoral researchers satisfy Graduate English Language Requirements (ELR). Both schedules recognize exempted English-medium degrees/schooling alongside IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, and Cambridge English.\n\nImmigration and institutional policies shift regularly — confirm score validity windows, Alberta attestation exemptions for graduate degrees versus undergraduate intakes, and federal IRCC Study Permit / PGWP terms on ulethbridge.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.ulethbridge.ca/ross/admissions/elp',
          'https://www.ulethbridge.ca/ross/admissions/grad/elr',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why shouldn’t master’s or PhD candidates submit ULethbridge applications on ApplyAlberta?',
        answerEn:
          'ApplyAlberta handles undergraduate entry at ULethbridge; postgraduate master’s and doctoral dossiers are reviewed directly by ULethbridge’s School of Graduate Studies.',
        sourceUrls: [
          'https://www.ulethbridge.ca/admissions',
          'https://www.ulethbridge.ca/graduate-studies',
          APPLY_ALBERTA,
        ],
      },
      {
        questionEn: 'How does ULethbridge distinguish ELP from ELR in its Registrar documentation?',
        answerEn:
          'ELP (`ross/admissions/elp`) governs undergraduate English proficiency, while ELR (`ross/admissions/grad/elr`) sets graduate-level thresholds across IELTS, TOEFL, Duolingo, CAEL, PTE, and Cambridge.',
        sourceUrls: [
          'https://www.ulethbridge.ca/ross/admissions/elp',
          'https://www.ulethbridge.ca/ross/admissions/grad/elr',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-lethbridge', 'mount-royal-university', 'macewan-university'],
    relatedGuideSlugs: [
      'applyalberta-application-guide',
      'university-of-calgary-admission-guide',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'University of Lethbridge History (1967 Founding)', url: 'https://www.ulethbridge.ca/about/history' },
      { label: 'Faculties, Schools and Departments — University of Lethbridge', url: 'https://www.ulethbridge.ca/academics/faculties-and-schools' },
      { label: 'Undergraduate Admissions — University of Lethbridge', url: 'https://www.ulethbridge.ca/admissions' },
      { label: 'School of Graduate Studies — University of Lethbridge', url: 'https://www.ulethbridge.ca/graduate-studies' },
      { label: 'ApplyAlberta — Alberta Post-Secondary Application System', url: APPLY_ALBERTA },
      { label: 'Undergraduate English Language Proficiency (ELP) — ULethbridge', url: 'https://www.ulethbridge.ca/ross/admissions/elp' },
      { label: 'Graduate English Language Proficiency (ELR) — ULethbridge', url: 'https://www.ulethbridge.ca/ross/admissions/grad/elr' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Lethbridge admission', 'Dhillon School of Business ULethbridge', 'ULethbridge ELP ELR'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'mount-royal-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Mount Royal University (Calgary) Guide: Bissett Business & MET',
    descriptionEn:
      'Undergraduate entry at Mount Royal University in Calgary (founded 1910): ApplyAlberta, Bissett Business, Communication Studies, Computing, and MET/IELTS/CAEL rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'City & founding', value: 'Calgary, Alberta (established 1910)' },
      { label: 'Academic structure', value: 'Bissett School of Business; Communication Studies; Science & Technology (incl. Computing Sciences & Math); Arts; Health, Community & Education' },
      { label: 'Degree scope & portal', value: 'Bachelor’s-focused university via ApplyAlberta' },
      { label: 'Seven language exams', value: 'IELTS Academic, TOEFL iBT, Duolingo, CAEL, PTE Academic, Cambridge English & MET' },
    ],
    sections: [
      {
        headingEn: 'Calgary 1910 undergraduate campus: Bissett Business, Media & Tech',
        bodyEn:
          'Tracing its Calgary history to 1910, Mount Royal University (MRU) concentrates on undergraduate bachelor’s education across the Bissett School of Business, School of Communication Studies, Faculty of Science and Technology (including the School of Computing Sciences and Mathematics), Faculty of Arts, and Faculty of Health, Community and Education.\n\nAll prospective undergraduates file online via ApplyAlberta.',
        sourceUrls: [
          'https://www.mtroyal.ca/AboutMountRoyal/index.htm',
          'https://www.mtroyal.ca/ProgramsCourses/FacultiesSchoolsCentres/index.htm',
          'https://www.mtroyal.ca/Admission/Apply/index.htm',
        ],
      },
      {
        headingEn: 'ApplyAlberta undergraduate windows & Alberta Student Aid',
        audience: 'domestic',
        bodyEn:
          'Calgary, Alberta, and out-of-province Canadian secondary or post-secondary transfer applicants submit MRU choices on ApplyAlberta after verifying subject-group requirements and competitive averages on `mtroyal.ca`.\n\nDomestic students fund tuition and living costs through Alberta Student Aid or their home provincial student-loan body.',
        sourceUrls: [
          'https://www.mtroyal.ca/Admission/Apply/index.htm',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'MRU institutional English rule (incl. MET) & Calgary study permits',
        audience: 'international',
        bodyEn:
          'International freshmen apply through ApplyAlberta and clear Mount Royal’s institutional English language proficiency standard through qualifying study or scores from seven accepted tests: IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, Cambridge English, or the Michigan English Test (MET).\n\nRules change frequently — confirm current competitive averages, Alberta attestation steps, and IRCC Study Permit / PGWP policies on mtroyal.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.mtroyal.ca/Admission/Apply/index.htm',
          'https://www.mtroyal.ca/Admission/AdmissionRequirements/english-language-proficiency-requirement-institutional.htm',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Mount Royal University accept the Michigan English Test (MET)?',
        answerEn:
          'Yes — MRU’s institutional English proficiency page lists MET alongside IELTS Academic, TOEFL iBT, Duolingo, CAEL, PTE Academic, and Cambridge English.',
        sourceUrls: [
          'https://www.mtroyal.ca/Admission/AdmissionRequirements/english-language-proficiency-requirement-institutional.htm',
        ],
      },
      {
        questionEn: 'Which schools sit within Mount Royal University in Calgary?',
        answerEn:
          'MRU houses the Bissett School of Business, School of Communication Studies, and School of Computing Sciences and Mathematics alongside Arts, Science & Technology, and Health, Community and Education.',
        sourceUrls: ['https://www.mtroyal.ca/ProgramsCourses/FacultiesSchoolsCentres/index.htm'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['mount-royal-university', 'southern-alberta-institute-of-technology', 'university-of-calgary'],
    relatedGuideSlugs: [
      'sait-calgary-admission-guide',
      'applyalberta-application-guide',
      'university-of-calgary-admission-guide',
    ],
    sources: [
      { label: 'About Mount Royal University (Founded 1910)', url: 'https://www.mtroyal.ca/AboutMountRoyal/index.htm' },
      { label: 'Faculties, Schools and Centres — Mount Royal University', url: 'https://www.mtroyal.ca/ProgramsCourses/FacultiesSchoolsCentres/index.htm' },
      { label: 'Apply to Mount Royal University (ApplyAlberta)', url: 'https://www.mtroyal.ca/Admission/Apply/index.htm' },
      { label: 'Institutional English Language Proficiency Requirement — MRU', url: 'https://www.mtroyal.ca/Admission/AdmissionRequirements/english-language-proficiency-requirement-institutional.htm' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Mount Royal University Calgary admission', 'Bissett School of Business MRU', 'MRU ApplyAlberta MET'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'macewan-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'MacEwan University (Edmonton) Guide: Triffo Business & Nursing',
    descriptionEn:
      'Edmonton’s MacEwan University (founded 1971): undergraduate ApplyAlberta admission into Triffo Business, Nursing, Fine Arts & Communications, and Arts & Science.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Edmonton milestone', value: 'Established 1971 in Edmonton, Alberta' },
      { label: 'Undergraduate units', value: 'Faculty of Arts & Science; Triffo School of Business; Faculty of Fine Arts & Communications; Faculty of Nursing' },
      { label: 'Shared provincial hub', value: 'ApplyAlberta online portal (`macewan.ca/apply-enrol/`)' },
    ],
    sections: [
      {
        headingEn: 'Edmonton 1971 undergraduate institution: Triffo Business & Nursing',
        bodyEn:
          'Rooted in Edmonton’s post-secondary landscape since 1971, MacEwan University focuses exclusively on undergraduate education across four core academic units: the Faculty of Arts & Science, the Triffo School of Business, the Faculty of Fine Arts & Communications, and the Faculty of Nursing.\n\nInstead of running a separate graduate school, MacEwan channels its resources into four-year bachelor’s majors, honours tracks, and undergraduate credentials entered via ApplyAlberta.',
        bullets: [
          'Faculty of Arts & Science',
          'Triffo School of Business',
          'Faculty of Fine Arts & Communications',
          'Faculty of Nursing',
        ],
        sourceUrls: [
          'https://www.macewan.ca/about-macewan/history/',
          'https://www.macewan.ca/academics/faculties-schools/faculty-of-arts-science/',
          'https://www.macewan.ca/apply-enrol/admissions/application/apply-now/index.html',
        ],
      },
      {
        headingEn: 'Edmonton cohort selection, studio/clinical screening & student finance',
        audience: 'domestic',
        bodyEn:
          'High-school seniors and post-secondary transfer students across Canada lodge their MacEwan programme selections through ApplyAlberta, watching for studio evaluation prompts in Fine Arts & Communications and competitive science cutoffs in Nursing.\n\nEligible domestic undergraduates combine institutional awards with provincial funding from Alberta Student Aid or their home jurisdiction.',
        sourceUrls: [
          'https://www.macewan.ca/apply-enrol/admissions/application/apply-now/index.html',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Six accepted language test families & Edmonton visa preparation',
        audience: 'international',
        bodyEn:
          'Non-Canadian applicants initiate files on ApplyAlberta, dispatch verified secondary or college records, and clear MacEwan’s English Language Proficiency standard via recognized English-medium study or official scores from IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, or Cambridge English.\n\nVisa and campus regulations evolve annually — double-check open Edmonton intakes, clinical spoken-language rules, Alberta attestation documentation, and federal study/work authorization on macewan.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.macewan.ca/apply-enrol/admissions/application/apply-now/index.html',
          'https://www.macewan.ca/apply-enrol/admissions/requirements/english-language-proficiency/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does MacEwan University in Edmonton focus on undergraduate or doctoral degrees?',
        answerEn:
          'MacEwan is an undergraduate-centered public university conferring bachelor’s credentials across Arts & Science, Triffo Business, Fine Arts & Communications, and Nursing.',
        sourceUrls: [
          'https://www.macewan.ca/about-macewan/history/',
          'https://www.macewan.ca/academics/faculties-schools/faculty-of-arts-science/',
        ],
      },
      {
        questionEn: 'Where do applicants begin an online MacEwan application?',
        answerEn:
          'Both Canadian and overseas undergraduate applicants launch their submission through ApplyAlberta via MacEwan’s Apply Now gateway.',
        sourceUrls: ['https://www.macewan.ca/apply-enrol/admissions/application/apply-now/index.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['macewan-university', 'northern-alberta-institute-of-technology', 'university-of-alberta'],
    relatedGuideSlugs: [
      'northern-alberta-institute-of-technology-admission-guide',
      'university-of-alberta-admission-guide',
      'applyalberta-application-guide',
    ],
    sources: [
      { label: 'MacEwan University History (1971 Founding)', url: 'https://www.macewan.ca/about-macewan/history/' },
      { label: 'Faculty of Arts & Science — MacEwan University', url: 'https://www.macewan.ca/academics/faculties-schools/faculty-of-arts-science/' },
      { label: 'Apply Now via ApplyAlberta — MacEwan University', url: 'https://www.macewan.ca/apply-enrol/admissions/application/apply-now/index.html' },
      { label: 'English Language Proficiency Requirements — MacEwan University', url: 'https://www.macewan.ca/apply-enrol/admissions/requirements/english-language-proficiency/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['MacEwan University Edmonton admission', 'Triffo School of Business MacEwan', 'MacEwan Nursing ApplyAlberta'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'mount-saint-vincent-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Mount Saint Vincent University (MSVU Halifax) Admission Guide',
    descriptionEn:
      'MSVU in Halifax, Nova Scotia (1873 origins): Professional Studies, Science/CS, Arts & Education, direct online portal, and why Duolingo is UG/BEd-only (not Graduate).',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & origins', value: 'Halifax, Nova Scotia (established 1873)' },
      { label: 'Academic faculties', value: 'Science (incl. Computer Science); Professional Studies; Arts; Education' },
      { label: 'Key testing distinction', value: 'Duolingo accepted for Undergraduate & BEd, NOT accepted for Graduate Studies' },
    ],
    sections: [
      {
        headingEn: 'Halifax 1873 campus: Professional Studies, Science/CS, Arts & BEd',
        bodyEn:
          'Established in 1873 in Halifax, Nova Scotia, Mount Saint Vincent University (MSVU) awards bachelor’s, Bachelor of Education, master’s, and PhD degrees across the Faculty of Science (including Computer Science), Faculty of Professional Studies, Faculty of Arts, and Faculty of Education.\n\nCandidates across every credential tier apply directly online via MSVU’s Apply Now portal.',
        sourceUrls: [
          'https://www.msvu.ca/about-msvu/',
          'https://www.msvu.ca/academics/',
          'https://www.msvu.ca/future-students/apply-now/',
        ],
      },
      {
        headingEn: 'Direct Canadian undergraduate, BEd & graduate submissions',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary, transfer, Bachelor of Education, and postgraduate applicants submit files directly on `msvu.ca` after reviewing course prerequisites and supplemental resume or reference rules.\n\nDomestic students access public grants and loans via Nova Scotia Student Assistance or their home province.',
        sourceUrls: [
          'https://www.msvu.ca/future-students/apply-now/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'MSVU UG/BEd vs Graduate English exam split & Nova Scotia permits',
        audience: 'international',
        bodyEn:
          'MSVU enforces a strict tier split on its international English test page: undergraduate and Bachelor of Education applicants may submit IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic, whereas Graduate Studies accepts IELTS Academic, TOEFL iBT, CAEL, or PTE Academic and explicitly excludes Duolingo.\n\nRules change frequently — verify current score minimums, Nova Scotia attestation rules, and IRCC Study Permit / PGWP conditions on msvu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.msvu.ca/future-students/apply-now/',
          'https://www.msvu.ca/future-students/admission-requirements/international-students/english-test-score-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can MSVU master’s or doctoral applicants use the Duolingo English Test?',
        answerEn:
          'No. MSVU states that Duolingo is not accepted for Graduate Studies, which require qualifying English-medium study or IELTS Academic, TOEFL iBT, CAEL, or PTE Academic.',
        sourceUrls: [
          'https://www.msvu.ca/future-students/admission-requirements/international-students/english-test-score-requirements/',
        ],
      },
      {
        questionEn: 'Which four faculties organize academic programmes at MSVU in Halifax?',
        answerEn:
          'MSVU comprises the Faculty of Science (including Computer Science), Faculty of Professional Studies, Faculty of Arts, and Faculty of Education.',
        sourceUrls: ['https://www.msvu.ca/academics/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: ['mount-saint-vincent-university', 'saint-marys-university', 'dalhousie-university'],
    relatedGuideSlugs: [
      'saint-marys-university-halifax-admission-guide',
      'dalhousie-university-admission-guide',
      'become-a-teacher-in-canada',
    ],
    sources: [
      { label: 'About Mount Saint Vincent University (1873 Origins)', url: 'https://www.msvu.ca/about-msvu/' },
      { label: 'Academic Faculties and Programmes — MSVU', url: 'https://www.msvu.ca/academics/' },
      { label: 'Online Application Steps — MSVU', url: 'https://www.msvu.ca/future-students/apply-now/' },
      { label: 'International English Test Score Requirements — MSVU', url: 'https://www.msvu.ca/future-students/admission-requirements/international-students/english-test-score-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['MSVU Halifax admission', 'Mount Saint Vincent University Professional Studies', 'MSVU Graduate Duolingo rule'],
    tags: ['canada-admissions', 'canada-universities', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'cape-breton-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Cape Breton University (CBU Sydney) Guide: 5 Schools & Portals',
    descriptionEn:
      'Island campus in Sydney, Nova Scotia: Cape Breton University (1974 College of Cape Breton origin) across Shannon Business, Nursing, Science/Tech & Education.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Island city & statute', value: 'Sydney, Nova Scotia (1974 College of Cape Breton legislative origin)' },
      { label: 'Five constituent schools', value: 'Science & Technology; Shannon School of Business; Arts & Social Sciences; Education & Health; Nursing' },
      { label: 'Portal workflow', value: 'Self-service CBU online application account (bachelor’s & master’s)' },
    ],
    sections: [
      {
        headingEn: 'Cape Breton Island heritage & five Sydney academic schools',
        bodyEn:
          'Originating in 1974 with the legislative creation of the College of Cape Breton in Sydney, Nova Scotia, Cape Breton University (CBU) serves eastern Nova Scotia across five constituent schools: the School of Science and Technology, Shannon School of Business, School of Arts and Social Sciences, School of Education and Health, and School of Nursing.\n\nInstead of routing through a multi-campus clearinghouse, prospective bachelor’s and master’s entrants open a personal CBU application profile and upload supporting transcripts step by step.',
        bullets: [
          'School of Science and Technology',
          'Shannon School of Business',
          'School of Arts and Social Sciences',
          'School of Education and Health & School of Nursing',
        ],
        sourceUrls: [
          'https://www.cbu.ca/about-cbu/history/',
          'https://www.cbu.ca/academics/schools/',
          'https://www.cbu.ca/future-students/admissions/howtoapply/',
        ],
      },
      {
        headingEn: 'Maritime & Canadian online profile setup and clinical/BEd dates',
        audience: 'domestic',
        bodyEn:
          'School-leavers and post-secondary transfers within Canada create an online profile via `cbu.ca/future-students/admissions/howtoapply/`, watching earlier document cutoffs on selective cohorts in the School of Nursing and School of Education and Health.\n\nNova Scotians and students from elsewhere in Canada arrange statutory tuition loans and non-repayable grants through their home jurisdiction’s student-aid portal.',
        sourceUrls: [
          'https://www.cbu.ca/future-students/admissions/howtoapply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Overseas transcript evaluation, language bands & Sydney visas',
        audience: 'international',
        bodyEn:
          'Non-Canadian applicants lodge files directly through CBU’s online account system and clear CBU’s international language policy via recognized prior English-taught study or test results from IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nGovernment and institutional policies shift regularly — confirm open Sydney terms, Nova Scotia provincial attestation rules, and federal IRCC Study Permit and PGWP criteria by credential type on cbu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.cbu.ca/future-students/admissions/howtoapply/',
          'https://www.cbu.ca/future-students/admissions/admission-requirements/international-admissions/language-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How did Cape Breton University’s 1974 founding shape its Sydney academic structure?',
        answerEn:
          'Growing out of the 1974 College of Cape Breton, CBU combines applied technical, health, nursing, pedagogy, humanities, and Shannon School of Business degrees on one Sydney campus.',
        sourceUrls: ['https://www.cbu.ca/about-cbu/history/', 'https://www.cbu.ca/academics/schools/'],
      },
      {
        questionEn: 'How do applicants submit documents for CBU bachelor’s or master’s programmes?',
        answerEn:
          'Candidates register an individual CBU admissions account on cbu.ca and follow the step-by-step online submission checklist.',
        sourceUrls: ['https://www.cbu.ca/future-students/admissions/howtoapply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['cape-breton-university', 'saint-marys-university', 'acadia-university'],
    relatedGuideSlugs: [
      'atlantic-canada-universities-guide',
      'atlantic-immigration-program-for-graduates',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'CBU History (1974 Establishment) — Cape Breton University', url: 'https://www.cbu.ca/about-cbu/history/' },
      { label: 'Academic Schools Directory — Cape Breton University', url: 'https://www.cbu.ca/academics/schools/' },
      { label: 'How to Apply — Cape Breton University', url: 'https://www.cbu.ca/future-students/admissions/howtoapply/' },
      { label: 'International English Language Requirements — Cape Breton University', url: 'https://www.cbu.ca/future-students/admissions/admission-requirements/international-admissions/language-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Cape Breton University Sydney admission', 'Shannon School of Business CBU', 'CBU Nova Scotia apply'],
    tags: ['canada-admissions', 'canada-universities', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'red-river-college-polytechnic-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Red River College Polytechnic (RRC Polytech) Winnipeg Guide',
    descriptionEn:
      'RRC Polytech across Winnipeg and regional Manitoba campuses: general-entry vs competitive selection, Engineering/Construction Tech, IT, Health, Creative Arts & ELR.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses', value: 'Winnipeg and regional Manitoba campuses' },
      { label: 'Program areas', value: 'Engineering & Construction Tech; IT; Business & Management; Health Sciences; Creative Arts; Education' },
      { label: 'Selection queues', value: 'General-entry (chronological) vs competitive-admission tracks' },
      { label: 'Catalogue language rule', value: 'RRC Polytech ELR (IELTS, TOEFL iBT, Duolingo, CAEL, PTE Academic)' },
    ],
    sections: [
      {
        headingEn: 'Winnipeg & regional Manitoba polytechnic divisions and degrees',
        bodyEn:
          'Serving Winnipeg and regional Manitoba campuses, Red River College Polytechnic (RRC Polytech) is an institute of technology offering applied bachelor’s degrees and polytechnic credentials across Engineering and Construction Technology, Information Technology, Business and Management, Health Sciences, Creative Arts, and Education.\n\nDepending on demand, RRC Polytech routes applicants through either general-entry or competitive-admission processes.',
        sourceUrls: [
          'https://www.rrc.ca/about/',
          'https://www.rrc.ca/academics/',
          'https://www.rrc.ca/future-students/application-processes/',
        ],
      },
      {
        headingEn: 'General-entry vs competitive Manitoba queues & Student Aid',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants submit online directly to RRC Polytech, checking whether their chosen programme admits qualified candidates by application date (general entry) or ranks candidates competitively after a published cutoff.\n\nManitoba and rest-of-Canada learners apply for government student loans and bursaries through Manitoba Student Aid or their home province.',
        sourceUrls: [
          'https://www.rrc.ca/future-students/application-processes/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'RRC Polytech International intakes, Catalogue ELR & PGWP checks',
        audience: 'international',
        bodyEn:
          'Overseas candidates verify international-open seats on `rrc.ca/international/` and satisfy English Language Requirements (ELR) in the RRC Polytech Program & Course Catalogue using IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nRules change frequently — verify open Winnipeg intakes, Manitoba attestation letters, and IRCC field-of-study PGWP rules for polytechnic credentials on rrc.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.rrc.ca/international/',
          'https://catalogue.rrc.ca/Information/ELR',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do general-entry and competitive-admission tracks differ at RRC Polytech?',
        answerEn:
          'General-entry programmes offer seats in chronological order as applicants meet minimum prerequisites, whereas competitive-admission programmes rank qualified applicants against selection criteria.',
        sourceUrls: ['https://www.rrc.ca/future-students/application-processes/'],
      },
      {
        questionEn: 'Where are RRC Polytech’s official English score bands published?',
        answerEn:
          'Score bands for IELTS, TOEFL iBT, Duolingo, CAEL, and PTE Academic are published in the RRC Polytech Program & Course Catalogue (`catalogue.rrc.ca/Information/ELR`).',
        sourceUrls: ['https://catalogue.rrc.ca/Information/ELR'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['red-river-college-polytechnic', 'university-of-manitoba', 'manitoba-institute-of-trades-and-technology'],
    relatedGuideSlugs: [
      'university-of-manitoba-admission-guide',
      'canadian-college-credentials-explained',
      'prairie-universities-canada-manitoba-saskatchewan',
    ],
    sources: [
      { label: 'About Red River College Polytechnic (Winnipeg & Regional Campuses)', url: 'https://www.rrc.ca/about/' },
      { label: 'Academics and Program Areas — RRC Polytech', url: 'https://www.rrc.ca/academics/' },
      { label: 'Application Processes — RRC Polytech', url: 'https://www.rrc.ca/future-students/application-processes/' },
      { label: 'International Education — RRC Polytech', url: 'https://www.rrc.ca/international/' },
      { label: 'English Language Requirements (ELR) — RRC Polytech Catalogue', url: 'https://catalogue.rrc.ca/Information/ELR' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Red River College Polytechnic admission', 'RRC Polytech Winnipeg ELR', 'RRC Polytech competitive entry'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'manitoba-institute-of-trades-and-technology-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'MITT (Winnipeg) Guide: College Programs & International Support',
    descriptionEn:
      'Manitoba Institute of Trades and Technology (MITT) in Winnipeg: direct entry to post-secondary college programmes, international student supports, and IRCC field checks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & city', value: 'Institute of technology in Winnipeg, Manitoba' },
      { label: 'Application channel', value: 'Direct via MITT College Programs portal' },
      { label: 'International hub', value: 'MITT International Student Supports (`mitt.ca`)' },
    ],
    sections: [
      {
        headingEn: 'Winnipeg post-secondary career & trades training at MITT',
        bodyEn:
          'Situated in Winnipeg, Manitoba, the Manitoba Institute of Trades and Technology (MITT) is a public institute of technology focused on applied post-secondary college programmes oriented toward workforce entry.\n\nCandidates consult individual entries in MITT’s College Programs directory for academic prerequisites and intake dates before applying directly to MITT.',
        sourceUrls: [
          'https://mitt.ca/about/',
          'https://mitt.ca/programs/college-programs/',
        ],
      },
      {
        headingEn: 'Domestic Winnipeg college entry & Manitoba Student Aid',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents verify subject prerequisites on MITT’s College Programs pages and submit direct applications to MITT, arranging public student loans or grants through Manitoba Student Aid or their home province.',
        sourceUrls: [
          'https://mitt.ca/programs/college-programs/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'MITT International Student Supports, Manitoba PAL & PGWP rules',
        audience: 'international',
        bodyEn:
          'Prospective international students confirm open intakes, admission criteria, and onboarding assistance through MITT’s International Student Supports pages before lodging an application.\n\nBecause federal Post-Graduation Work Permit (PGWP) rules tie non-degree college eligibility to eligible fields of study, international candidates must check both Manitoba attestation steps and IRCC PGWP lists prior to enrolling. Rules change frequently — verify current programme eligibility and visa rules on mitt.ca and canada.ca before acting.',
        sourceUrls: [
          'https://mitt.ca/programs/college-programs/',
          'https://mitt.ca/student-services/international-support/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do MITT applicants check programme-by-programme prerequisites?',
        answerEn:
          'Academic prerequisites and open intake dates are published per credential inside MITT’s College Programs directory (`mitt.ca/programs/college-programs/`).',
        sourceUrls: ['https://mitt.ca/programs/college-programs/'],
      },
      {
        questionEn: 'Why should international MITT applicants review IRCC’s PGWP field-of-study list?',
        answerEn:
          'Under federal IRCC rules, graduates of non-degree college programmes must meet eligible field-of-study and language criteria to qualify for a Post-Graduation Work Permit.',
        sourceUrls: [
          'https://mitt.ca/student-services/international-support/',
          IRCC_PGWP,
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['manitoba-institute-of-trades-and-technology', 'red-river-college-polytechnic'],
    relatedGuideSlugs: [
      'red-river-college-polytechnic-admission-guide',
      'canadian-college-credentials-explained',
      'applied-fields-at-canadian-colleges',
    ],
    sources: [
      { label: 'About Manitoba Institute of Trades and Technology (MITT)', url: 'https://mitt.ca/about/' },
      { label: 'College Programs — MITT', url: 'https://mitt.ca/programs/college-programs/' },
      { label: 'International Student Supports — MITT', url: 'https://mitt.ca/student-services/international-support/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['MITT Winnipeg admission', 'Manitoba Institute of Trades and Technology', 'MITT international support'],
    tags: ['canada-admissions', 'studying-trades-and-applied-fields-canada'],
  },
  {
    slug: 'brandon-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Brandon University (Manitoba) Guide: Arts, Science & 5 Master’s',
    descriptionEn:
      'Southwestern Manitoba’s Brandon University: Arts, Science, Education & Physical Education plus specialized Master’s in Music, Psychiatric Nursing & Rural Development.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Prairie campus', value: 'Brandon, southwestern Manitoba (public university)' },
      { label: 'Undergraduate pillars', value: 'Arts; Science; Education and Physical Education' },
      { label: 'Named Master’s tracks', value: 'Education, Music, Psychiatric Nursing, Rural Development, and Science' },
    ],
    sections: [
      {
        headingEn: 'Prairie campus in Brandon & distinctive graduate specializations',
        bodyEn:
          'Situated in southwestern Manitoba’s regional hub of Brandon, Brandon University combines undergraduate Arts, Science, and Education and Physical Education programmes with a focused Faculty of Graduate Studies.\n\nAt master’s level, Brandon distinguishes itself on the Prairies through dedicated graduate tracks in Psychiatric Nursing, Rural Development, Music, Education, and Science — with both bachelor’s and graduate dossiers submitted directly to Brandon University.',
        bullets: [
          'Undergraduate Arts, Science, and Education & Physical Education',
          'Master’s in Psychiatric Nursing & Master’s in Rural Development',
          'Master’s in Music, Education, and Science (Faculty of Graduate Studies)',
        ],
        sourceUrls: [
          'https://www.brandonu.ca/future-students/programs/',
          'https://www.brandonu.ca/future-students/apply/',
          'https://www.brandonu.ca/graduate-studies/',
        ],
      },
      {
        headingEn: 'High-school, transfer & mature categories plus Graduate Studies',
        audience: 'domestic',
        bodyEn:
          'Brandon University Admissions separates domestic undergraduate entry into Canadian high-school, post-secondary transfer, and mature learner categories online, whereas applicants for Master’s degrees in Psychiatric Nursing, Rural Development, Music, Education, or Science submit materials directly to the Faculty of Graduate Studies.\n\nManitobans and out-of-province Canadians access government student loans and non-repayable bursaries via Manitoba Student Aid or their home jurisdiction.',
        sourceUrls: [
          'https://www.brandonu.ca/future-students/apply/',
          'https://www.brandonu.ca/graduate-studies/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Overseas seat checks, language benchmarks & Prairie study visas',
        audience: 'international',
        bodyEn:
          'Foreign nationals verify open degree seats and document deadlines on `brandonu.ca/future-students/apply/international/` and meet Brandon’s English proficiency benchmark via recognized English-medium study or test scores in IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nFederal and provincial rules evolve — re-check Manitoba attestation exemptions for master’s candidates versus undergraduate entrants and current IRCC Study Permit / PGWP terms on brandonu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.brandonu.ca/future-students/apply/international/',
          'https://www.brandonu.ca/future-students/apply/english-proficiency-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Brandon University offer graduate degrees in Psychiatric Nursing and Rural Development?',
        answerEn:
          'Yes — Brandon’s Faculty of Graduate Studies administers Master’s degrees in Psychiatric Nursing and Rural Development alongside Education, Music, and Science.',
        sourceUrls: ['https://www.brandonu.ca/graduate-studies/'],
      },
      {
        questionEn: 'Which three undergraduate applicant categories are handled on Brandon’s domestic portal?',
        answerEn:
          'Canadian high-school graduates, post-secondary transfer students, and mature learners apply directly online through Brandon University Admissions.',
        sourceUrls: ['https://www.brandonu.ca/future-students/apply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['brandon-university', 'university-of-manitoba', 'university-college-of-the-north'],
    relatedGuideSlugs: [
      'university-of-manitoba-admission-guide',
      'prairie-universities-canada-manitoba-saskatchewan',
      'rural-community-immigration-pilot-for-graduates',
    ],
    sources: [
      { label: 'Degree Programs — Brandon University', url: 'https://www.brandonu.ca/future-students/programs/' },
      { label: 'Admissions & How to Apply — Brandon University', url: 'https://www.brandonu.ca/future-students/apply/' },
      { label: 'International Students Admissions — Brandon University', url: 'https://www.brandonu.ca/future-students/apply/international/' },
      { label: 'Faculty of Graduate Studies — Brandon University', url: 'https://www.brandonu.ca/graduate-studies/' },
      { label: 'English Proficiency Requirements — Brandon University', url: 'https://www.brandonu.ca/future-students/apply/english-proficiency-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Brandon University Manitoba admission', 'Master of Psychiatric Nursing Rural Development', 'Brandon University apply'],
    tags: ['canada-admissions', 'canada-universities', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'university-college-of-the-north-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University College of the North (UCN): The Pas & Thompson Guide',
    descriptionEn:
      'Applying to University College of the North across The Pas, Thompson & northern Manitoba centres: Arts/Business/Science, Health, Education, Trades, IELTS/TOEFL & PAL.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Northern campuses', value: 'The Pas and Thompson main campuses + northern Manitoba regional learning centres' },
      { label: 'Four faculties', value: 'Arts, Business & Science; Education; Health; Skilled Trades, Apprenticeship & Technology' },
      { label: 'Listed English exams', value: 'IELTS Academic and TOEFL iBT' },
    ],
    sections: [
      {
        headingEn: 'Dual campuses in The Pas & Thompson plus northern learning centres',
        bodyEn:
          'Serving northern Manitoba from main campuses in The Pas and Thompson alongside regional learning centres, University College of the North (UCN) combines bachelor’s degrees with polytechnic diplomas and trades across four faculties: Arts, Business and Science; Education; Health; and Skilled Trades, Apprenticeship & Technology.\n\nCandidates submit direct online applications via UCN.',
        sourceUrls: [
          'https://ucn.ca/about-ucn/',
          'https://ucn.ca/faculties/',
          'https://ucn.ca/admissions-info/',
        ],
      },
      {
        headingEn: 'Northern Manitoba & Canadian admissions and provincial aid',
        audience: 'domestic',
        bodyEn:
          'Domestic learners apply online to The Pas, Thompson, or a regional UCN learning centre after checking course-specific Grade 12 prerequisites on `ucn.ca/admissions-info/`, pairing UCN study with Manitoba Student Aid or out-of-province government student loans.',
        sourceUrls: [
          'https://ucn.ca/admissions-info/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Eligible UCN international intakes, IELTS/TOEFL & PAL workflow',
        audience: 'international',
        bodyEn:
          'International applicants consult UCN’s International Students hub to verify which degree and diploma intakes accept overseas students, meet IELTS Academic or TOEFL iBT thresholds, and follow UCN’s Provincial Attestation Letter (PAL) procedure ahead of an IRCC Study Permit.\n\nRules change frequently — verify current open northern intakes, PAL steps, and IRCC PGWP eligibility on ucn.ca and canada.ca before acting.',
        sourceUrls: [
          'https://ucn.ca/international-students/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which northern Manitoba communities host UCN’s main campuses?',
        answerEn:
          'UCN runs main campuses in The Pas and Thompson, complemented by regional learning centres across northern Manitoba.',
        sourceUrls: ['https://ucn.ca/about-ucn/'],
      },
      {
        questionEn: 'What does UCN’s International Students page cover before applying?',
        answerEn:
          'It details eligible international degree and diploma intakes, IELTS Academic / TOEFL iBT proficiency rules, and Manitoba Provincial Attestation Letter steps.',
        sourceUrls: ['https://ucn.ca/international-students/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-college-of-the-north', 'brandon-university', 'red-river-college-polytechnic'],
    relatedGuideSlugs: [
      'brandon-university-admission-guide',
      'prairie-universities-canada-manitoba-saskatchewan',
      'post-graduation-work-permit-pgwp-explained',
    ],
    sources: [
      { label: 'About University College of the North (The Pas & Thompson)', url: 'https://ucn.ca/about-ucn/' },
      { label: 'Academic Faculties — University College of the North', url: 'https://ucn.ca/faculties/' },
      { label: 'Admissions Information — University College of the North', url: 'https://ucn.ca/admissions-info/' },
      { label: 'International Students — University College of the North', url: 'https://ucn.ca/international-students/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UCN Manitoba admission', 'University College of the North The Pas Thompson', 'UCN PAL IELTS'],
    tags: ['canada-admissions', 'canada-universities', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'saskatchewan-polytechnic-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Saskatchewan Polytechnic Guide: 4 Cities, FQFA & Competitive',
    descriptionEn:
      'Four-city network at Saskatchewan Polytechnic (Saskatoon, Regina, Moose Jaw & Prince Albert): FQFA chronological vs competitive seats, Agriculture & Digital Innovation.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Urban campus network', value: 'Saskatoon, Regina, Moose Jaw, and Prince Albert, Saskatchewan' },
      { label: 'Faculties & school', value: 'Technology & Skilled Trades; Digital Innovation, Arts & Sciences; Business; Nursing, Health & Community; School of Agriculture, Natural Resources & Sustainability' },
      { label: 'Two intake methods', value: 'First-Qualified / First-Admitted (FQFA) vs Competitive ranking' },
    ],
    sections: [
      {
        headingEn: 'Four-city Saskatchewan network & School of Agriculture / Sustainability',
        bodyEn:
          'Spanning urban campuses in Saskatoon, Regina, Moose Jaw, and Prince Albert, Saskatchewan Polytechnic organizes applied bachelor’s degrees and technical credentials across four faculties — Technology and Skilled Trades; Digital Innovation, Arts and Sciences; Business and Management; and Nursing, Health Sciences and Community Services — plus its specialized School of Agriculture, Natural Resources and Sustainability.\n\nProspective entrants browse the A–Z Program Listing to check campus city and selection method before submitting a direct online application.',
        bullets: [
          'Campuses in Saskatoon, Regina, Moose Jaw, and Prince Albert',
          'School of Agriculture, Natural Resources and Sustainability',
          'Digital Innovation, Arts & Sciences + Technology & Skilled Trades',
          'Business & Management + Nursing, Health Sciences & Community Services',
        ],
        sourceUrls: [
          'https://saskpolytech.ca/about/index.aspx',
          'https://saskpolytech.ca/programs-and-courses/browse-programs/a-z-listing.aspx',
        ],
      },
      {
        headingEn: 'Chronological FQFA queues vs Competitive ranking in Saskatchewan',
        audience: 'domestic',
        bodyEn:
          'Saskatchewan Polytechnic assigns every credential in its A–Z catalogue to one of two selection rules: First-Qualified / First-Admitted (FQFA), where seats go chronologically to applicants as soon as minimum transcripts clear, or Competitive admission, where high-demand cohorts rank qualified candidates after a fixed closing date.\n\nSaskatchewan residents and rest-of-Canada learners arrange public student loans and grants via Saskatchewan Student Aid or their home jurisdiction.',
        sourceUrls: [
          'https://saskpolytech.ca/admissions/apply-and-register/apply-to-a-program.aspx',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'International seat openings, language thresholds & work-permit checks',
        audience: 'international',
        bodyEn:
          'Non-Canadian applicants verify international-designated cohorts on `saskpolytech.ca/about/organization/international.aspx` and clear Sask Polytech’s English proficiency threshold via exempted English-medium study or test scores in IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nFederal rules change — confirm Saskatchewan attestation requirements and IRCC eligible field-of-study PGWP rules for polytechnic credentials on saskpolytech.ca and canada.ca before acting.',
        sourceUrls: [
          'https://saskpolytech.ca/about/organization/international.aspx',
          'https://saskpolytech.ca/admissions/admission-requirements/english-language-proficiency-requirements.aspx',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does timing matter differently for FQFA versus Competitive tracks at Sask Polytech?',
        answerEn:
          'FQFA tracks fill seats in date-received order once minimum academic and language rules are satisfied, whereas Competitive tracks evaluate and rank the entire applicant pool after the published cutoff.',
        sourceUrls: ['https://saskpolytech.ca/admissions/apply-and-register/apply-to-a-program.aspx'],
      },
      {
        questionEn: 'Which natural-resource school sits alongside Sask Polytech’s four faculties?',
        answerEn:
          'Alongside its Trades, Digital Innovation, Business, and Nursing/Health faculties, Sask Polytech operates the School of Agriculture, Natural Resources and Sustainability.',
        sourceUrls: ['https://saskpolytech.ca/about/index.aspx'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['saskatchewan-polytechnic', 'university-of-saskatchewan', 'university-of-regina'],
    relatedGuideSlugs: [
      'university-of-saskatchewan-admission-guide',
      'university-of-regina-admission-guide',
      'canadian-college-credentials-explained',
    ],
    sources: [
      { label: 'About Saskatchewan Polytechnic: Faculties, Schools & Campuses', url: 'https://saskpolytech.ca/about/index.aspx' },
      { label: 'A–Z Program Listing — Saskatchewan Polytechnic', url: 'https://saskpolytech.ca/programs-and-courses/browse-programs/a-z-listing.aspx' },
      { label: 'Apply to a Program — Saskatchewan Polytechnic', url: 'https://saskpolytech.ca/admissions/apply-and-register/apply-to-a-program.aspx' },
      { label: 'International Education — Saskatchewan Polytechnic', url: 'https://saskpolytech.ca/about/organization/international.aspx' },
      { label: 'English Language Proficiency Requirements — Saskatchewan Polytechnic', url: 'https://saskpolytech.ca/admissions/admission-requirements/english-language-proficiency-requirements.aspx' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Saskatchewan Polytechnic admission', 'Sask Polytech FQFA Saskatoon Regina', 'Sask Polytech Agriculture Nursing'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'first-nations-university-of-canada-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'First Nations University of Canada (FNUniv Regina) Guide',
    descriptionEn:
      'Indigenous-focused federated university in Regina (est. 1976): 10 FNUniv undergraduate areas from Journalism & Fine Arts to Health/Social Work, plus 3 Master’s.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Regina headquarters', value: 'Established 1976 in Regina, Saskatchewan (federated with University of Regina)' },
      { label: 'Ten Indigenous UG areas', value: 'Business/Public Admin; Education; Health; Social Work; Knowledge & Science; Journalism/Comm Arts; Studies; Languages; Literatures in English; Fine Arts' },
      { label: 'Graduate offerings', value: 'Master of Indigenous Education, Master of Indigenous Language Education & Master of Indigenous Social Work' },
    ],
    sections: [
      {
        headingEn: '1976 federated Regina institution & ten Indigenous degree fields',
        bodyEn:
          'Founded in 1976 in Regina and federated academically with the University of Regina, First Nations University of Canada (FNUniv) anchors undergraduate study in ten Indigenous-centered fields: Indigenous Business and Public Administration, Indigenous Education, Indigenous Health Studies, Indigenous Social Work, Indigenous Knowledge and Science, Indigenous Journalism and Communication Arts, Indigenous Studies, Indigenous Languages, Indigenous Literatures in English, and Indigenous Fine Arts.\n\nFNUniv’s graduate division confers three specialized master’s credentials: the Master of Indigenous Education, Master of Indigenous Language Education, and Master of Indigenous Social Work.',
        bullets: [
          'Indigenous Business & Public Administration, Health Studies & Social Work',
          'Indigenous Knowledge & Science, Education & Indigenous Studies',
          'Indigenous Journalism & Communication Arts, Languages, Literatures & Fine Arts',
          'Master’s in Indigenous Education, Language Education & Social Work',
        ],
        sourceUrls: [
          'https://www.fnuniv.ca/about-us/',
          'https://www.fnuniv.ca/academic/undergraduate-programs/',
          'https://www.fnuniv.ca/academic/graduate-programs/',
        ],
      },
      {
        headingEn: 'Federated Regina undergraduate entry & Indigenous Master’s filing',
        audience: 'domestic',
        bodyEn:
          'Domestic first-degree learners follow FNUniv’s Apply Now steps within its University of Regina federation, whereas postgraduate practitioners targeting Indigenous Education, Language Education, or Social Work apply through FNUniv Graduate Programs — combining study with band post-secondary sponsorship or Saskatchewan Student Aid.',
        sourceUrls: [
          'https://www.fnuniv.ca/admissions/apply-now/',
          'https://www.fnuniv.ca/academic/graduate-programs/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Overseas applicants to FNUniv & federal study authorization',
        audience: 'international',
        bodyEn:
          'Foreign nationals interested in FNUniv’s federated Regina programmes review academic eligibility, transcript rules, and application steps on `fnuniv.ca/admissions/international-students/` ahead of submission.\n\nImmigration policies change periodically — confirm Saskatchewan attestation requirements and federal IRCC Study Permit / PGWP conditions on fnuniv.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.fnuniv.ca/admissions/international-students/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which journalism, literary, and creative majors exist at FNUniv?',
        answerEn:
          'Alongside business, health, social work, education, and science, FNUniv teaches Indigenous Journalism and Communication Arts, Indigenous Languages, Indigenous Literatures in English, and Indigenous Fine Arts.',
        sourceUrls: ['https://www.fnuniv.ca/academic/undergraduate-programs/'],
      },
      {
        questionEn: 'What three master’s programmes are housed in FNUniv Graduate Programs?',
        answerEn:
          'Graduate candidates choose among the Master of Indigenous Education, Master of Indigenous Language Education, and Master of Indigenous Social Work.',
        sourceUrls: ['https://www.fnuniv.ca/academic/graduate-programs/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['first-nations-university-of-canada', 'university-of-regina', 'university-of-saskatchewan'],
    relatedGuideSlugs: [
      'university-of-regina-admission-guide',
      'prairie-universities-canada-manitoba-saskatchewan',
      'applying-to-canadian-universities-as-a-domestic-student',
    ],
    sources: [
      { label: 'About First Nations University of Canada (Established 1976)', url: 'https://www.fnuniv.ca/about-us/' },
      { label: 'Undergraduate Programs — First Nations University of Canada', url: 'https://www.fnuniv.ca/academic/undergraduate-programs/' },
      { label: 'Graduate Programs — First Nations University of Canada', url: 'https://www.fnuniv.ca/academic/graduate-programs/' },
      { label: 'Apply Now — First Nations University of Canada', url: 'https://www.fnuniv.ca/admissions/apply-now/' },
      { label: 'International Students — First Nations University of Canada', url: 'https://www.fnuniv.ca/admissions/international-students/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['First Nations University of Canada admission', 'FNUniv Regina federated', 'Master of Indigenous Social Work'],
    tags: ['canada-admissions', 'canada-universities', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'new-brunswick-college-of-craft-and-design-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'NBCCD (Fredericton) Guide: Studio Diplomas & UNB BAA Pathway',
    descriptionEn:
      'New Brunswick College of Craft and Design in Fredericton (founded 1938): Foundation Visual Arts, Ceramics, Fashion, Jewellery, 3D Digital Design & UNB BAA pathway.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Studio location & founding', value: 'Fredericton, New Brunswick (established 1938)' },
      { label: 'Studio areas (8)', value: 'Foundation Visual Arts; 3D Digital Design; Ceramics; Fashion Design; Graphic Design; Jewellery/Metal Arts; Photography/Videography; Textile Design' },
      { label: 'Degree articulation', value: 'Bachelor of Applied Arts (BAA) pathway with the University of New Brunswick (UNB)' },
    ],
    sections: [
      {
        headingEn: '1938 Fredericton craft & design studios plus UNB BAA articulation',
        bodyEn:
          'Founded in 1938 in Fredericton, New Brunswick, the New Brunswick College of Craft and Design (NBCCD) is a specialist studio institution teaching Foundation Visual Arts, 3D Digital Design, Ceramics, Fashion Design, Graphic Design, Jewellery/Metal Arts, Photography/Videography, Textile Design, Advanced Studio Practice, and Bachelor of Applied Arts (BAA) pathways in partnership with the University of New Brunswick (UNB).\n\nAll applications go directly online to NBCCD.',
        bullets: [
          'Foundation Visual Arts & Advanced Studio Practice',
          '3D Digital Design, Graphic Design & Photography/Videography',
          'Ceramics, Fashion Design, Jewellery/Metal Arts & Textile Design',
          'Bachelor of Applied Arts (BAA) pathway with UNB',
        ],
        sourceUrls: [
          'https://nbccd.ca/about/our-history/',
          'https://nbccd.ca/programs/',
          'https://nbccd.ca/admissions/how-to-apply/',
        ],
      },
      {
        headingEn: 'Canadian studio entry, BAA sequencing & New Brunswick aid',
        audience: 'domestic',
        bodyEn:
          'Canadian entrants apply directly to NBCCD in Fredericton for Foundation Visual Arts, two-year studio diplomas, Advanced Studio Practice, or the articulated UNB BAA, coordinating public student aid via New Brunswick Student Financial Services or their home province.',
        sourceUrls: [
          'https://nbccd.ca/admissions/how-to-apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'International NBCCD transcripts, four English exams & NB permits',
        audience: 'international',
        bodyEn:
          'International studio candidates submit an online application, academic transcripts, and English proficiency scores (IELTS Academic, TOEFL iBT, Duolingo English Test, or CAEL) directly to NBCCD.\n\nRules change frequently — verify studio deadlines, New Brunswick attestation letters, and credential-specific IRCC Study Permit / PGWP rules on nbccd.ca and canada.ca before acting.',
        sourceUrls: [
          'https://nbccd.ca/admissions/international-students/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does NBCCD’s Bachelor of Applied Arts (BAA) connect with UNB?',
        answerEn:
          'NBCCD in Fredericton pairs studio craft and design training with University of New Brunswick coursework under an articulated Bachelor of Applied Arts (BAA) pathway.',
        sourceUrls: ['https://nbccd.ca/programs/', 'https://nbccd.ca/admissions/how-to-apply/'],
      },
      {
        questionEn: 'Which studio media can students specialize in at NBCCD?',
        answerEn:
          'Specializations span 3D Digital Design, Ceramics, Fashion Design, Graphic Design, Jewellery/Metal Arts, Photography/Videography, and Textile Design following Foundation Visual Arts.',
        sourceUrls: ['https://nbccd.ca/programs/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael'],
    relatedCollegeSlugs: ['new-brunswick-college-of-craft-and-design', 'university-of-new-brunswick', 'ocad-university'],
    relatedGuideSlugs: [
      'university-of-new-brunswick-admission-guide',
      'ocad-university-admission-guide',
      'canadian-college-credentials-explained',
    ],
    sources: [
      { label: 'Our History (Founded 1938) — New Brunswick College of Craft and Design', url: 'https://nbccd.ca/about/our-history/' },
      { label: 'Studio & Design Programs — NBCCD', url: 'https://nbccd.ca/programs/' },
      { label: 'How to Apply — NBCCD', url: 'https://nbccd.ca/admissions/how-to-apply/' },
      { label: 'International Students — NBCCD', url: 'https://nbccd.ca/admissions/international-students/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NBCCD Fredericton admission', 'New Brunswick College of Craft and Design Ceramics Fashion', 'UNB BAA NBCCD'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'college-of-the-north-atlantic-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'College of the North Atlantic (CNA NL) Admission Guide',
    descriptionEn:
      'Newfoundland and Labrador’s public college CNA (Stephenville headquarters): Engineering Tech, Business & IT, Health Sciences, Applied Arts & Tourism, and Getting Started.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Administrative seat', value: 'Stephenville, Newfoundland and Labrador (provincial community college)' },
      { label: 'Academic clusters', value: 'Engineering Technology; Business & Information Technology; Health Sciences; Academics, Applied Arts & Tourism' },
      { label: 'Separate landing pages', value: 'Canadian Students (`cna.nl.ca/admissions/canadian-students`) vs Getting Started International' },
    ],
    sections: [
      {
        headingEn: 'Stephenville headquarters & Newfoundland public college clusters',
        bodyEn:
          'Administered from Stephenville in western Newfoundland, College of the North Atlantic (CNA) serves Newfoundland and Labrador as its public community college, delivering applied bachelor’s degrees alongside technical diplomas and certificates across four study clusters: Engineering Technology, Business & Information Technology, Health Sciences, and Academics, Applied Arts & Tourism.\n\nCNA maintains separate online admission entry points for Canadian residents and foreign nationals.',
        bullets: [
          'Engineering Technology',
          'Business & Information Technology',
          'Health Sciences',
          'Academics, Applied Arts & Tourism',
        ],
        sourceUrls: [
          'https://www.cna.nl.ca/about/',
          'https://www.cna.nl.ca/programs-courses/',
        ],
      },
      {
        headingEn: 'Newfoundland & Canadian secondary prerequisites and aid',
        audience: 'domestic',
        bodyEn:
          'Residents of Newfoundland and Labrador and applicants from across Canada review high-school subject minimums on `cna.nl.ca/admissions/canadian-students` before submitting an online CNA form, combining low Atlantic public college tuition with Newfoundland and Labrador Student Aid or home-province loan support.',
        sourceUrls: [
          'https://www.cna.nl.ca/admissions/canadian-students',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'CNA Getting Started roadmap, English exams & Atlantic permits',
        audience: 'international',
        bodyEn:
          'Foreign nationals begin on CNA’s dedicated Getting Started guide (`cna.nl.ca/Admissions/International/Getting-Started`) and International Students portal to check open seats and submit official scores from IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic where prior schooling does not waive testing.\n\nImmigration rules shift periodically — review Newfoundland and Labrador provincial attestation rules and federal IRCC eligible field-of-study PGWP criteria on cna.nl.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.cna.nl.ca/admissions/international-students',
          'https://www.cna.nl.ca/Admissions/International/Getting-Started',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four academic clusters group programmes at CNA in Newfoundland and Labrador?',
        answerEn:
          'CNA organizes courses across Engineering Technology, Business & Information Technology, Health Sciences, and Academics, Applied Arts & Tourism.',
        sourceUrls: ['https://www.cna.nl.ca/programs-courses/'],
      },
      {
        questionEn: 'What dedicated onboarding page does CNA publish for prospective overseas students?',
        answerEn:
          'CNA publishes an International Getting Started roadmap alongside its main International Students admissions portal on cna.nl.ca.',
        sourceUrls: [
          'https://www.cna.nl.ca/admissions/international-students',
          'https://www.cna.nl.ca/Admissions/International/Getting-Started',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['college-of-the-north-atlantic', 'memorial-university-of-newfoundland', 'nova-scotia-community-college'],
    relatedGuideSlugs: [
      'memorial-university-newfoundland-international-guide',
      'canadian-college-credentials-explained',
      'atlantic-immigration-program-for-graduates',
    ],
    sources: [
      { label: 'About College of the North Atlantic — CNA', url: 'https://www.cna.nl.ca/about/' },
      { label: 'Schools and Areas of Study — College of the North Atlantic', url: 'https://www.cna.nl.ca/programs-courses/' },
      { label: 'Canadian Students Admissions — College of the North Atlantic', url: 'https://www.cna.nl.ca/admissions/canadian-students' },
      { label: 'International Students Admissions — College of the North Atlantic', url: 'https://www.cna.nl.ca/admissions/international-students' },
      { label: 'International Students: Getting Started — CNA', url: 'https://www.cna.nl.ca/Admissions/International/Getting-Started' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['College of the North Atlantic admission', 'CNA Stephenville Newfoundland', 'CNA NL international'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'nova-scotia-community-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Nova Scotia Community College (NSCC) Guide: Ivany, IT & Akerley',
    descriptionEn:
      'NSCC (1996 Community Colleges Act): Halifax Metro (Ivany, IT & Akerley) and regional Nova Scotia campuses across Creative Industries, Applied Tech & Health.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statute & year', value: 'Established 1996 under Nova Scotia’s Community Colleges Act' },
      { label: 'Halifax Metro sites', value: 'Ivany, IT, and Akerley campuses plus regional Nova Scotia campuses' },
      { label: 'Academic schools', value: 'Access, Business, Creative Industries & Education; Applied Technology & Innovation; Health & Human Services' },
    ],
    sections: [
      {
        headingEn: '1996 Nova Scotia college network: Ivany, IT, Akerley & regional sites',
        bodyEn:
          'Constituted in 1996 under the Community Colleges Act, Nova Scotia Community College (NSCC) spans Halifax Metro’s Ivany, IT, and Akerley campuses alongside regional Nova Scotia sites.\n\nTeaching sits inside the School of Access, Business, Creative Industries and Education, the School of Applied Technology and Innovation, and the School of Health and Human Services, with direct online applications through NSCC.',
        sourceUrls: [
          'https://www.nscc.ca/about/college-leadership/historical-timeline/index.asp',
          'https://www.nscc.ca/admissions/applying/index.asp',
        ],
      },
      {
        headingEn: 'Domestic NSCC campus selection & Nova Scotia Student Assistance',
        audience: 'domestic',
        bodyEn:
          'Canadian applicants check subject and portfolio rules on NSCC’s Admission Requirements directory and apply online to their chosen Halifax Metro or regional campus, pairing enrollment with Nova Scotia Student Assistance or out-of-province student loans.',
        sourceUrls: [
          'https://www.nscc.ca/admissions/applying/index.asp',
          'https://www.nscc.ca/admissions/applying/admission-requirements/index.asp',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'NSCC International document/language rules & non-degree PGWP checks',
        audience: 'international',
        bodyEn:
          'International applicants verify open seats on `nscc.ca/international/` and satisfy NSCC’s document and language requirements via qualifying schooling or IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nRules change frequently — check Nova Scotia attestation rules and IRCC field-of-study PGWP eligibility for community-college credentials on nscc.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.nscc.ca/international/index.asp',
          'https://www.nscc.ca/international-students/admissions-and-costs/apply-to-nscc/international-requirements.aspx',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three NSCC campuses operate in Halifax Metro?',
        answerEn:
          'NSCC’s Halifax Metro sites are the Ivany, IT, and Akerley campuses, complemented by regional campuses across Nova Scotia.',
        sourceUrls: ['https://www.nscc.ca/admissions/applying/index.asp'],
      },
      {
        questionEn: 'How are NSCC’s academic schools structured?',
        answerEn:
          'NSCC organizes programmes across the School of Access, Business, Creative Industries and Education; the School of Applied Technology and Innovation; and the School of Health and Human Services.',
        sourceUrls: ['https://www.nscc.ca/admissions/applying/index.asp'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['nova-scotia-community-college', 'college-of-the-north-atlantic', 'saint-marys-university'],
    relatedGuideSlugs: [
      'canadian-college-credentials-explained',
      'applied-fields-at-canadian-colleges',
      'how-canadian-college-diplomas-are-taught-and-assessed',
    ],
    sources: [
      { label: 'Historical Timeline (1996 Community Colleges Act) — NSCC', url: 'https://www.nscc.ca/about/college-leadership/historical-timeline/index.asp' },
      { label: 'Apply to NSCC & Academic Areas — Nova Scotia Community College', url: 'https://www.nscc.ca/admissions/applying/index.asp' },
      { label: 'Admission Requirements — NSCC', url: 'https://www.nscc.ca/admissions/applying/admission-requirements/index.asp' },
      { label: 'NSCC International — Nova Scotia Community College', url: 'https://www.nscc.ca/international/index.asp' },
      { label: 'Document and Language Requirements — NSCC International', url: 'https://www.nscc.ca/international-students/admissions-and-costs/apply-to-nscc/international-requirements.aspx' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NSCC Halifax admission', 'Nova Scotia Community College Ivany Akerley', 'NSCC international'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'atlantic-and-prairie-universities-canada'],
  },
  {
    slug: 'yukon-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Yukon University (Whitehorse) Guide: Northern Degrees & SOVA',
    descriptionEn:
      'Yukon University in Whitehorse (1983 Yukon College origins; Canada’s first northern university): SOVA visual arts, direct eligibility rules, and IELTS/TOEFL/DET/PTE.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Base & heritage', value: 'Whitehorse, Yukon (1983 Yukon College origins; northern public university)' },
      { label: 'Specialist school', value: 'Yukon School of Visual Arts (SOVA)' },
      { label: 'Accepted English exams', value: 'IELTS Academic, TOEFL iBT, Duolingo English Test, and PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Whitehorse northern university heritage & Yukon School of Visual Arts',
        bodyEn:
          'Growing out of Yukon College (established 1983 in Whitehorse) into Canada’s first university north of 60°, Yukon University delivers bachelor’s degrees alongside northern college pathways and houses the Yukon School of Visual Arts (SOVA).\n\nAll applications go directly online through Yukon University’s admissions pages.',
        sourceUrls: [
          'https://www.yukonu.ca/about-us/our-history',
          'https://www.yukonu.ca/programs/all',
          'https://www.yukonu.ca/future-students/apply',
        ],
      },
      {
        headingEn: 'Yukon & Canadian eligibility checks and territorial student aid',
        audience: 'domestic',
        bodyEn:
          'Domestic entrants consult `yukonu.ca/future-students/apply/eligibility` for secondary-school course prerequisites before applying online, accessing territorial student grants and federal-provincial loans via Yukon or their home jurisdiction.',
        sourceUrls: [
          'https://www.yukonu.ca/future-students/apply',
          'https://www.yukonu.ca/future-students/apply/eligibility',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Future International Students hub, four English exams & Yukon permits',
        audience: 'international',
        bodyEn:
          'International candidates check eligible Whitehorse intakes on `yukonu.ca/international/future-students` and prove English proficiency via IELTS Academic, TOEFL iBT, Duolingo English Test, or PTE Academic.\n\nRules change frequently — verify open international seats, Yukon territorial attestation steps, and IRCC Study Permit / PGWP conditions on yukonu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.yukonu.ca/international/future-students',
          'https://www.yukonu.ca/future-students/apply/eligibility',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What visual-arts division forms part of Yukon University?',
        answerEn:
          'Yukon University includes the Yukon School of Visual Arts (SOVA) alongside its Whitehorse bachelor’s and applied programmes.',
        sourceUrls: ['https://www.yukonu.ca/about-us/our-history', 'https://www.yukonu.ca/programs/all'],
      },
      {
        questionEn: 'Which four English language exams are listed for Yukon University?',
        answerEn:
          'Yukon University accepts IELTS Academic, TOEFL iBT, Duolingo English Test, and PTE Academic alongside approved prior English-study exemptions.',
        sourceUrls: ['https://www.yukonu.ca/international/future-students'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['yukon-university', 'university-of-northern-british-columbia', 'university-college-of-the-north'],
    relatedGuideSlugs: [
      'university-of-northern-british-columbia-admission-guide',
      'applying-to-canadian-universities-as-a-domestic-student',
      'rural-community-immigration-pilot-for-graduates',
    ],
    sources: [
      { label: 'Our History (1983 Origins) — Yukon University', url: 'https://www.yukonu.ca/about-us/our-history' },
      { label: 'All Programs & Courses — Yukon University', url: 'https://www.yukonu.ca/programs/all' },
      { label: 'Apply for Admission — Yukon University', url: 'https://www.yukonu.ca/future-students/apply' },
      { label: 'Eligibility — Yukon University', url: 'https://www.yukonu.ca/future-students/apply/eligibility' },
      { label: 'Future International Students — Yukon University', url: 'https://www.yukonu.ca/international/future-students' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Yukon University Whitehorse admission', 'Yukon School of Visual Arts SOVA', 'Yukon University international'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'langara-college-vancouver-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Langara College (Vancouver) Guide: Regular Studies & LET Test',
    descriptionEn:
      'Vancouver’s Langara College (est. 1970, independent 1994): Regular Studies across Arts, Management, Nursing & Nutrition, Science, plus the Langara English Test (LET).',
    readMinutes: 6,
    keyFacts: [
      { label: 'Vancouver timeline', value: 'Founded 1970 in Vancouver; independent public college since 1994' },
      { label: 'Regular Studies units', value: 'Faculty of Arts; Faculty of Management; Faculty of Nursing & Nutrition; Faculty of Science' },
      { label: 'In-house placement exam', value: 'Langara English Test (LET) alongside IELTS Academic, TOEFL iBT, Duolingo & CAEL' },
    ],
    sections: [
      {
        headingEn: '1970 Vancouver origin, 1994 autonomy & Regular Studies faculties',
        bodyEn:
          'Established in Vancouver in 1970 and constituted as an independent British Columbia public college in 1994, Langara College organizes Regular Studies — spanning bachelor’s degrees, associate university-transfer credentials, and career diplomas — across four named faculties: Arts, Management, Nursing and Nutrition, and Science.\n\nInstead of assuming a single deadline across every subject, prospective entrants consult Langara’s Regular Studies admission pages for open-enrolment versus limited-enrolment term windows.',
        bullets: [
          'Faculty of Arts & Faculty of Science',
          'Faculty of Management',
          'Faculty of Nursing and Nutrition',
        ],
        sourceUrls: [
          'https://langara.ca/about-langara',
          'https://langara.ca/programs-courses',
        ],
      },
      {
        headingEn: 'Regular Studies domestic intake windows & BC transfer planning',
        audience: 'domestic',
        bodyEn:
          'High-school graduates and post-secondary transfers in Canada follow the filing instructions on `langara.ca/apply/apply-regular-studies`, checking prerequisite mathematics or science courses for Management, Science, or Nursing and Nutrition while arranging government financial support via StudentAid BC or their home jurisdiction.',
        sourceUrls: [
          'https://langara.ca/apply/apply-regular-studies',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Langara English Test (LET), external scores & study permits',
        audience: 'international',
        bodyEn:
          'Non-Canadian Regular Studies candidates review open cohorts on `langara.ca` and clear Langara’s English schedule either through its proprietary Langara English Test (LET) or via external scores from IELTS Academic, TOEFL iBT, Duolingo English Test, or CAEL.\n\nPolicy updates occur regularly — confirm term seat closures, BC provincial attestation steps, and federal IRCC Study Permit / PGWP eligibility by credential tier on langara.ca and canada.ca before acting.',
        sourceUrls: [
          'https://langara.ca/why-langara/international-student-experience',
          'https://langara.ca/apply/apply-regular-studies/english-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the Langara English Test (LET) fit into Regular Studies admission?',
        answerEn:
          'LET is Langara’s own English assessment accepted alongside external IELTS Academic, TOEFL iBT, Duolingo, and CAEL scores for Regular Studies entry and course placement.',
        sourceUrls: ['https://langara.ca/apply/apply-regular-studies/english-requirements'],
      },
      {
        questionEn: 'When did Langara become an independent public college in Vancouver?',
        answerEn:
          'Founded in 1970, Langara became an independent public college in 1994 and teaches across Arts, Management, Nursing and Nutrition, and Science.',
        sourceUrls: ['https://langara.ca/about-langara', 'https://langara.ca/programs-courses'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael'],
    relatedCollegeSlugs: ['langara-college', 'vancouver-community-college', 'british-columbia-institute-of-technology'],
    relatedGuideSlugs: [
      'bcit-admission-guide',
      'canadian-college-credentials-explained',
      'ubc-sfu-uvic-which-bc-university',
    ],
    sources: [
      { label: 'About Langara College (Established 1970, Independent 1994)', url: 'https://langara.ca/about-langara' },
      { label: 'Programs & Courses — Langara College', url: 'https://langara.ca/programs-courses' },
      { label: 'Apply for Regular Studies — Langara College', url: 'https://langara.ca/apply/apply-regular-studies' },
      { label: 'International Student Experience — Langara College', url: 'https://langara.ca/why-langara/international-student-experience' },
      { label: 'English Requirements — Langara College', url: 'https://langara.ca/apply/apply-regular-studies/english-requirements' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Langara College Vancouver admission', 'Langara English Test LET', 'Langara Regular Studies Nursing'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'vancouver-community-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Vancouver Community College (VCC): Broadway & Downtown Guide',
    descriptionEn:
      'Urban Broadway & Downtown campuses at Vancouver Community College (VCC): EducationPlannerBC seat checks, Bachelor of Hospitality Management, and IELTS/CAEL/DET.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Central Vancouver sites', value: 'Broadway Campus and Downtown Campus, Vancouver, BC' },
      { label: 'Featured degree', value: 'Bachelor of Hospitality Management alongside vocational diplomas & certificates' },
      { label: 'Portal routing', value: 'EducationPlannerBC (domestic seat queue) & VCC International portal' },
    ],
    sections: [
      {
        headingEn: 'Central Vancouver Broadway & Downtown campuses plus Hospitality degree',
        bodyEn:
          'Anchored by two inner-city Vancouver campuses — Broadway and Downtown — Vancouver Community College (VCC) blends hands-on vocational certificates and diplomas with applied degree study such as its four-year Bachelor of Hospitality Management.\n\nBecause many VCC cohorts operate on rolling seat queues rather than a single annual cutoff, checking open seat status precedes filing on EducationPlannerBC.',
        sourceUrls: [
          'https://www.vcc.ca/about/',
          'https://www.vcc.ca/programs-and-courses/',
          'https://www.vcc.ca/programs/bachelor-of-hospitality-management/',
        ],
      },
      {
        headingEn: 'Real-time Broadway/Downtown seat checks & EducationPlannerBC',
        audience: 'domestic',
        bodyEn:
          'Citizens and permanent residents inspect open cohort capacity across VCC’s Broadway and Downtown campuses on `vcc.ca/admission/how-to-apply/applying-to-vcc/` and submit their online form via EducationPlannerBC, combining study with StudentAid BC grants and loans.',
        sourceUrls: [
          'https://www.vcc.ca/admission/how-to-apply/applying-to-vcc/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Overseas VCC cohort list, four language tests & work-permit rules',
        audience: 'international',
        bodyEn:
          'Foreign nationals consult `vcc.ca/international-student/apply-to-vcc/how-to-apply/` to confirm which Broadway or Downtown cohorts accept overseas entrants and submit official results from IELTS Academic, TOEFL iBT, Duolingo English Test, or CAEL.\n\nVerify current rules carefully — federal IRCC PGWP field-of-study rules treat non-degree community-college diplomas differently from bachelor’s degrees such as Hospitality Management; check vcc.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.vcc.ca/international-student/apply-to-vcc/how-to-apply/',
          'https://www.vcc.ca/international-student/apply-to-vcc/english-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where in Vancouver does VCC teach, and does it award bachelor’s degrees?',
        answerEn:
          'VCC teaches at its Broadway and Downtown Vancouver campuses and awards applied degrees including the Bachelor of Hospitality Management alongside diplomas and certificates.',
        sourceUrls: [
          'https://www.vcc.ca/about/',
          'https://www.vcc.ca/programs/bachelor-of-hospitality-management/',
        ],
      },
      {
        questionEn: 'Why should applicants check seat status on vcc.ca before opening EducationPlannerBC?',
        answerEn:
          'VCC cohorts open and fill by term across Broadway and Downtown, so checking seat availability on vcc.ca ensures the chosen intake is accepting EducationPlannerBC submissions.',
        sourceUrls: ['https://www.vcc.ca/admission/how-to-apply/applying-to-vcc/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael'],
    relatedCollegeSlugs: ['vancouver-community-college', 'langara-college', 'british-columbia-institute-of-technology'],
    relatedGuideSlugs: [
      'langara-college-vancouver-admission-guide',
      'educationplannerbc-application-guide',
      'choosing-a-program-at-a-canadian-college',
    ],
    sources: [
      { label: 'About Vancouver Community College (Broadway & Downtown Campuses)', url: 'https://www.vcc.ca/about/' },
      { label: 'Programs and Courses — Vancouver Community College', url: 'https://www.vcc.ca/programs-and-courses/' },
      { label: 'Bachelor of Hospitality Management — VCC', url: 'https://www.vcc.ca/programs/bachelor-of-hospitality-management/' },
      { label: 'Applying to VCC (EducationPlannerBC) — VCC', url: 'https://www.vcc.ca/admission/how-to-apply/applying-to-vcc/' },
      { label: 'International Students: How to Apply — VCC', url: 'https://www.vcc.ca/international-student/apply-to-vcc/how-to-apply/' },
      { label: 'English Requirements (International) — VCC', url: 'https://www.vcc.ca/international-student/apply-to-vcc/english-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Vancouver Community College admission', 'VCC Broadway Downtown', 'VCC Bachelor of Hospitality Management'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'capilano-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Capilano University (CapU North Vancouver) Admission Guide',
    descriptionEn:
      'North Shore campus in North Vancouver: Capilano University (CapU) across Fine & Applied Arts, Global & Community Studies, Business, Arts/Sciences & Human Development.',
    readMinutes: 6,
    keyFacts: [
      { label: 'North Shore setting', value: 'North Vancouver, British Columbia (public teaching-focused university)' },
      { label: 'Five faculty clusters', value: 'Fine & Applied Arts; Business & Professional Studies; Arts & Sciences; Global & Community Studies; Education, Health & Human Development' },
      { label: 'Language benchmarks', value: 'IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'North Shore campus & Creative, Global and Human Development faculties',
        bodyEn:
          'Set on Metro Vancouver’s North Shore in North Vancouver, Capilano University (CapU) groups undergraduate bachelor’s degrees and applied credentials into five faculty clusters: Fine & Applied Arts; Business & Professional Studies; Arts & Sciences; Global & Community Studies; and Education, Health & Human Development.\n\nApplicants consult CapU’s Explore Our Areas of Study directory to match creative studio or academic prerequisites before starting the submission workflow on `capilanou.ca/admissions/`.',
        bullets: [
          'Fine & Applied Arts (creative & studio disciplines)',
          'Global & Community Studies + Business & Professional Studies',
          'Arts & Sciences + Education, Health & Human Development',
        ],
        sourceUrls: [
          'https://www.capilanou.ca/about-capu/',
          'https://www.capilanou.ca/programs--courses/search--select/explore-our-areas-of-study/',
        ],
      },
      {
        headingEn: 'North Vancouver domestic prerequisites, portfolios & BC student aid',
        audience: 'domestic',
        bodyEn:
          'Secondary seniors and college transfers in Canada review course-by-course academic rules — plus creative portfolio, audition, or interview checkpoints in Fine & Applied Arts — on `capilanou.ca/admissions/`, financing tuition via StudentAid BC or home-province student aid.',
        sourceUrls: [
          'https://www.capilanou.ca/admissions/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'CapU for International Students, test scores & study authorization',
        audience: 'international',
        bodyEn:
          'Prospective overseas entrants review cohort openings on `capilanou.ca/programs--courses/capu-for-you/international-students/` and clear CapU’s English Language Requirements via exempted English-medium schooling or official scores from IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nConfirm current federal and BC rules on capilanou.ca and canada.ca — including BC attestation documentation and IRCC Study Permit / PGWP terms — before acting.',
        sourceUrls: [
          'https://www.capilanou.ca/programs--courses/capu-for-you/international-students/',
          'https://www.capilanou.ca/admissions/apply-to-capu/admission-requirements/english-language-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does CapU group creative, global, and human-development disciplines?',
        answerEn:
          'Capilano University in North Vancouver teaches across five clusters: Fine & Applied Arts, Global & Community Studies, Business & Professional Studies, Arts & Sciences, and Education, Health & Human Development.',
        sourceUrls: [
          'https://www.capilanou.ca/programs--courses/search--select/explore-our-areas-of-study/',
        ],
      },
      {
        questionEn: 'Where does Capilano University publish international cohort and English rules?',
        answerEn:
          'Overseas guidance sits under CapU’s International Students hub alongside its dedicated English Language Requirements table on capilanou.ca.',
        sourceUrls: [
          'https://www.capilanou.ca/programs--courses/capu-for-you/international-students/',
          'https://www.capilanou.ca/admissions/apply-to-capu/admission-requirements/english-language-requirements/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['capilano-university', 'simon-fraser-university', 'langara-college'],
    relatedGuideSlugs: [
      'simon-fraser-university-admission-guide',
      'langara-college-vancouver-admission-guide',
      'arts-and-social-science-degrees-in-canada-explained',
    ],
    sources: [
      { label: 'About CapU — Capilano University', url: 'https://www.capilanou.ca/about-capu/' },
      { label: 'Explore Our Areas of Study & Faculties — Capilano University', url: 'https://www.capilanou.ca/programs--courses/search--select/explore-our-areas-of-study/' },
      { label: 'Admissions — Capilano University', url: 'https://www.capilanou.ca/admissions/' },
      { label: 'International Students — Capilano University', url: 'https://www.capilanou.ca/programs--courses/capu-for-you/international-students/' },
      { label: 'English Language Requirements — Capilano University', url: 'https://www.capilanou.ca/admissions/apply-to-capu/admission-requirements/english-language-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Capilano University North Vancouver admission', 'CapU Fine and Applied Arts', 'Capilano University international'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'university-of-the-fraser-valley-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of the Fraser Valley (UFV Abbotsford) Guide',
    descriptionEn:
      'Fraser Valley public university UFV in Abbotsford, BC: six academic faculties/colleges, EducationPlannerBC domestic vs `international.ufv.ca` overseas filing.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Fraser Valley seat', value: 'Abbotsford, British Columbia (bachelor’s & master’s public university)' },
      { label: 'Six academic divisions', value: 'College of Arts; Applied & Technical Studies; Business & Computing; Education, Community & Human Dev; Health Sciences; Science' },
      { label: 'Separate web portals', value: 'EducationPlannerBC (`ufv.ca`) vs UFV International (`international.ufv.ca`)' },
    ],
    sections: [
      {
        headingEn: 'Abbotsford campus & six Fraser Valley academic divisions',
        bodyEn:
          'Serving British Columbia’s Fraser Valley from Abbotsford, the University of the Fraser Valley (UFV) awards bachelor’s and master’s degrees across six academic divisions: the College of Arts, Faculty of Applied and Technical Studies, Faculty of Business and Computing, Faculty of Education, Community, and Human Development, Faculty of Health Sciences, and Faculty of Science.\n\nUFV splits application intake across two separate web domains depending on whether the candidate is a domestic resident or an international entrant.',
        bullets: [
          'College of Arts & Faculty of Science',
          'Faculty of Business and Computing & Faculty of Applied and Technical Studies',
          'Faculty of Health Sciences & Faculty of Education, Community, and Human Development',
        ],
        sourceUrls: [
          'https://www.ufv.ca/about/',
          'https://www.ufv.ca/programs/',
        ],
      },
      {
        headingEn: 'Fraser Valley & Canadian submissions on EducationPlannerBC',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary-school leavers, college transfers, and postgraduate applicants review prerequisite subjects on `ufv.ca/admissions/apply/` before lodging online forms via EducationPlannerBC and arranging government student aid through StudentAid BC or their home jurisdiction.',
        sourceUrls: [
          'https://www.ufv.ca/admissions/apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Dedicated `international.ufv.ca` portal, 4 tests (no CAEL) & visas',
        audience: 'international',
        bodyEn:
          'Unlike domestic applicants, foreign nationals submit transcripts and applications directly through UFV International (`international.ufv.ca/future-students/apply-to-ufv/`), where accepted standardized English options comprise IELTS Academic, TOEFL iBT, Duolingo English Test, and PTE Academic.\n\nRegulations evolve frequently — re-verify open Abbotsford cohorts, BC attestation procedures, and federal IRCC Study Permit / PGWP eligibility on international.ufv.ca and canada.ca before acting.',
        sourceUrls: [
          'https://international.ufv.ca/future-students/apply-to-ufv/',
          'https://international.ufv.ca/future-students/apply-to-ufv/english-language-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does UFV maintain a separate `international.ufv.ca` subdomain for overseas students?',
        answerEn:
          'UFV International (`international.ufv.ca`) centralizes overseas intake availability, transcript upload, and English proficiency review, whereas domestic candidates route through `ufv.ca` and EducationPlannerBC.',
        sourceUrls: [
          'https://www.ufv.ca/admissions/apply/',
          'https://international.ufv.ca/future-students/apply-to-ufv/',
        ],
      },
      {
        questionEn: 'Which six colleges and faculties award credentials at UFV in Abbotsford?',
        answerEn:
          'UFV comprises the College of Arts alongside faculties for Applied and Technical Studies, Business and Computing, Education/Community/Human Development, Health Sciences, and Science.',
        sourceUrls: ['https://www.ufv.ca/programs/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-the-fraser-valley', 'kwantlen-polytechnic-university', 'thompson-rivers-university'],
    relatedGuideSlugs: [
      'educationplannerbc-application-guide',
      'thompson-rivers-university-admission-guide',
      'capilano-university-admission-guide',
    ],
    sources: [
      { label: 'About University of the Fraser Valley — UFV', url: 'https://www.ufv.ca/about/' },
      { label: 'Programs & Fields of Study — University of the Fraser Valley', url: 'https://www.ufv.ca/programs/' },
      { label: 'Apply to UFV — University of the Fraser Valley', url: 'https://www.ufv.ca/admissions/apply/' },
      { label: 'UFV International: Apply to UFV', url: 'https://international.ufv.ca/future-students/apply-to-ufv/' },
      { label: 'English Language Requirements for International Students — UFV', url: 'https://international.ufv.ca/future-students/apply-to-ufv/english-language-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UFV Abbotsford admission', 'University of the Fraser Valley UFV International', 'UFV Business Computing'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'vancouver-island-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Vancouver Island University (VIU Nanaimo) Admission Guide',
    descriptionEn:
      'VIU in Nanaimo, BC (1936 origins): EducationPlannerBC domestic vs WorldVIU international entry across bachelor’s, master’s, trades, and ESL pathways.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & roots', value: 'Nanaimo, British Columbia (established 1936)' },
      { label: 'Academic areas', value: 'Arts, Humanities & Social Sciences; Art, Design & Performing Arts; Business & Management; Education' },
      { label: 'Application split', value: 'EducationPlannerBC (Canadian UG, Grad & Trades) vs WorldVIU / VIU International' },
    ],
    sections: [
      {
        headingEn: '1936 Nanaimo roots across undergraduate, graduate & creative tracks',
        bodyEn:
          'Tracing its Nanaimo, Vancouver Island heritage to 1936, Vancouver Island University (VIU) teaches bachelor’s and master’s degrees alongside trades and ESL pathways across Arts, Humanities and Social Sciences; Art, Design and Performing Arts; Business and Management; and Education.\n\nVIU separates gateways by status: Canadian applicants use EducationPlannerBC, while international students apply via WorldVIU / VIU International.',
        sourceUrls: [
          'https://www.viu.ca/about',
          'https://www.viu.ca/programs/',
          'https://www.viu.ca/apply',
        ],
      },
      {
        headingEn: 'Canadian UG, graduate & trades applications on EducationPlannerBC',
        audience: 'domestic',
        bodyEn:
          'Canadian undergraduate, graduate, and trades candidates submit online applications to VIU via EducationPlannerBC, coordinating loans and grants through StudentAid BC or their home province.',
        sourceUrls: [
          'https://www.viu.ca/admissions/',
          'https://www.viu.ca/apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'WorldVIU international applications, five language exams & permits',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate, graduate, and ESL pathway candidates apply directly via WorldVIU / VIU’s international steps on `viu.ca/apply` and prove English proficiency via IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nRules change frequently — verify Nanaimo deadlines, BC attestation letters, and IRCC Study Permit / PGWP conditions on viu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.viu.ca/apply',
          'https://www.viu.ca/admissions/international',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is WorldVIU in Vancouver Island University’s admission process?',
        answerEn:
          'WorldVIU is VIU’s international admission channel in Nanaimo for overseas undergraduate, graduate, and ESL pathway applicants, separate from domestic EducationPlannerBC filing.',
        sourceUrls: ['https://www.viu.ca/apply', 'https://www.viu.ca/admissions/international'],
      },
      {
        questionEn: 'Which five English language tests does VIU accept?',
        answerEn:
          'VIU accepts IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, and PTE Academic alongside ESL pathways and prior English-study exemptions.',
        sourceUrls: ['https://www.viu.ca/admissions/international'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['vancouver-island-university', 'university-of-victoria', 'camosun-college'],
    relatedGuideSlugs: [
      'university-of-victoria-admission-guide',
      'camosun-college-victoria-admission-guide',
      'educationplannerbc-application-guide',
    ],
    sources: [
      { label: 'About Vancouver Island University (1936 Origins)', url: 'https://www.viu.ca/about' },
      { label: 'Programs and Courses — Vancouver Island University', url: 'https://www.viu.ca/programs/' },
      { label: 'Admissions — Vancouver Island University', url: 'https://www.viu.ca/admissions/' },
      { label: 'How to Apply (Domestic & International) — VIU', url: 'https://www.viu.ca/apply' },
      { label: 'International Admissions — Vancouver Island University', url: 'https://www.viu.ca/admissions/international' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Vancouver Island University Nanaimo admission', 'WorldVIU apply', 'VIU BC graduate undergraduate'],
    tags: ['canada-admissions', 'canada-universities', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'camosun-college-victoria-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Camosun College (Victoria) Guide: Seat Tracker & Degrees',
    descriptionEn:
      'Camosun College in Victoria, BC (est. 1971): live Program Availability tracker, bachelor’s & college schools/centres, IELTS/TOEFL/CAEL/PTE rules, and BC permits.',
    readMinutes: 5,
    keyFacts: [
      { label: 'City & founding', value: 'Victoria, British Columbia (established 1971)' },
      { label: 'Pre-apply check', value: 'Live Program Availability status page (`camosun.ca/admissions/program-availability`)' },
      { label: 'Four language exams', value: 'IELTS Academic, TOEFL iBT, CAEL, and PTE Academic' },
    ],
    sections: [
      {
        headingEn: '1971 Victoria community college & Program Availability tracker',
        bodyEn:
          'Founded in 1971 in Victoria on southern Vancouver Island, Camosun College delivers applied bachelor’s degrees alongside college diplomas, certificates, and university-transfer courses across its schools and centres.\n\nBefore starting an application, prospective entrants consult Camosun’s live Program Availability page to confirm whether their target term is open, waitlisted, or closed.',
        sourceUrls: [
          'https://camosun.ca/about/camosun-college-history',
          'https://camosun.ca/about/schools-and-centres',
          'https://camosun.ca/admissions/program-availability',
        ],
      },
      {
        headingEn: 'Victoria domestic application steps & StudentAid BC',
        audience: 'domestic',
        bodyEn:
          'Canadian applicants check prerequisites and live seat status before applying as directed on `camosun.ca/admissions/how-apply`, financing studies via StudentAid BC or their home province.',
        sourceUrls: [
          'https://camosun.ca/admissions/how-apply',
          'https://camosun.ca/admissions/program-availability',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Camosun Future International hub, four English tests & PGWP rules',
        audience: 'international',
        bodyEn:
          'International applicants verify open seats via `camosun.ca/international/future` and meet Camosun’s international English proficiency standards through IELTS Academic, TOEFL iBT, CAEL, or PTE Academic.\n\nRules change frequently — verify live Victoria seat status, BC attestation letters, and IRCC field-of-study PGWP rules on camosun.ca and canada.ca before acting.',
        sourceUrls: [
          'https://camosun.ca/international/future',
          'https://camosun.ca/international/apply/admission-requirements/english-proficiency',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do Camosun College applicants check if a Victoria intake is open or waitlisted?',
        answerEn:
          'Camosun maintains a live Program Availability tracker at `camosun.ca/admissions/program-availability` for domestic and international cohorts.',
        sourceUrls: ['https://camosun.ca/admissions/program-availability'],
      },
      {
        questionEn: 'Which four English exams are listed for Camosun International?',
        answerEn:
          'Camosun’s international English proficiency page lists IELTS Academic, TOEFL iBT, CAEL, and PTE Academic.',
        sourceUrls: ['https://camosun.ca/international/apply/admission-requirements/english-proficiency'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['camosun-college', 'university-of-victoria', 'vancouver-island-university'],
    relatedGuideSlugs: [
      'university-of-victoria-admission-guide',
      'vancouver-island-university-admission-guide',
      'canadian-college-credentials-explained',
    ],
    sources: [
      { label: 'Camosun College History (Established 1971)', url: 'https://camosun.ca/about/camosun-college-history' },
      { label: 'Schools and Centres — Camosun College', url: 'https://camosun.ca/about/schools-and-centres' },
      { label: 'How to Apply — Camosun College', url: 'https://camosun.ca/admissions/how-apply' },
      { label: 'Program Availability — Camosun College', url: 'https://camosun.ca/admissions/program-availability' },
      { label: 'Future International Students — Camosun College', url: 'https://camosun.ca/international/future' },
      { label: 'English Proficiency for International Students — Camosun College', url: 'https://camosun.ca/international/apply/admission-requirements/english-proficiency' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Camosun College Victoria admission', 'Camosun Program Availability', 'Camosun International Victoria'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth', 'western-canada-universities-bc-and-alberta'],
  },
  {
    slug: 'algonquin-college-ottawa-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Algonquin College (Ottawa & Pembroke) Guide: OCAS & IEC',
    descriptionEn:
      'National-capital institute of technology Algonquin College (Ottawa, Pembroke & Online): `ontariocolleges.ca` domestic queue vs International Education Centre (IEC).',
    readMinutes: 6,
    keyFacts: [
      { label: 'Ontario valley sites', value: 'Ottawa, Pembroke, and Online delivery' },
      { label: 'Separate intake engines', value: '`ontariocolleges.ca` (domestic) vs Algonquin International Education Centre (IEC)' },
      { label: 'Three accepted tests', value: 'IELTS Academic, TOEFL iBT, and CAEL' },
    ],
    sections: [
      {
        headingEn: 'Ottawa Valley campuses, Online study & A–Z applied credentials',
        bodyEn:
          'Serving Canada’s capital region from Ottawa alongside its Pembroke campus and Online division, Algonquin College is an Ontario institute of technology conferring honours bachelor’s degrees alongside Ontario college diplomas, advanced diplomas, and post-graduate certificates.\n\nAlgonquin separates admission processing completely by citizenship/residency status: Canadian residents file through the province-wide `ontariocolleges.ca` hub, whereas foreign nationals apply through Algonquin’s International Education Centre (IEC).',
        sourceUrls: [
          'https://www.algonquincollege.com/about/',
          'https://www.algonquincollege.com/programs/',
          'https://www.algonquincollege.com/future-students/how-to-apply/',
        ],
      },
      {
        headingEn: 'OntarioColleges.ca equal-consideration calendar & OSAP funding',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers and adult learners rank Algonquin choices on `ontariocolleges.ca`, submitting transcripts ahead of Ontario’s equal-consideration milestone for oversubscribed Ottawa or Pembroke cohorts while applying for OSAP grants/loans or out-of-province student aid.',
        sourceUrls: [
          'https://www.algonquincollege.com/future-students/how-to-apply/',
          ONTARIO_COLLEGES_APPLY,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'IEC overseas portal, 3-test English list (IELTS/TOEFL/CAEL) & visas',
        audience: 'international',
        bodyEn:
          'Overseas entrants apply via Algonquin’s International Education Centre (`algonquincollege.com/international/`) and note its focused three-exam external testing table: IELTS Academic, TOEFL iBT, and CAEL.\n\nConfirm current federal and Ontario policies — including Ontario attestation rules and IRCC field-of-study PGWP rules distinguishing college diplomas/certificates from bachelor’s degrees — on algonquincollege.com and canada.ca before acting.',
        sourceUrls: [
          'https://www.algonquincollege.com/international/',
          'https://www.algonquincollege.com/international/home/english-language-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do domestic and international Algonquin applicants use different websites?',
        answerEn:
          'Ontario’s centralized `ontariocolleges.ca` portal processes domestic Algonquin seats, whereas Algonquin’s International Education Centre manages overseas seat availability, language verification, and Letters of Acceptance.',
        sourceUrls: [
          'https://www.algonquincollege.com/future-students/how-to-apply/',
          'https://www.algonquincollege.com/international/',
        ],
      },
      {
        questionEn: 'Which three external English proficiency exams appear on Algonquin IEC’s table?',
        answerEn:
          'Algonquin’s International Education Centre lists IELTS Academic, TOEFL iBT, and CAEL on its English language requirements page.',
        sourceUrls: [
          'https://www.algonquincollege.com/international/home/english-language-requirements/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael'],
    relatedCollegeSlugs: ['algonquin-college', 'carleton-university', 'university-of-ottawa'],
    relatedGuideSlugs: [
      'carleton-university-admission-guide',
      'university-of-ottawa-admission-guide',
      'canadian-college-credentials-explained',
    ],
    sources: [
      { label: 'About Algonquin College (Ottawa, Pembroke & Online)', url: 'https://www.algonquincollege.com/about/' },
      { label: 'A–Z Programs — Algonquin College', url: 'https://www.algonquincollege.com/programs/' },
      { label: 'How to Apply — Algonquin College', url: 'https://www.algonquincollege.com/future-students/how-to-apply/' },
      { label: 'How to Apply — OntarioColleges.ca', url: ONTARIO_COLLEGES_APPLY },
      { label: 'International Education Centre — Algonquin College', url: 'https://www.algonquincollege.com/international/' },
      { label: 'English Language Requirements — Algonquin International', url: 'https://www.algonquincollege.com/international/home/english-language-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Algonquin College Ottawa admission', 'Algonquin Pembroke Online', 'Algonquin International Education Centre'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth'],
  },
  {
    slug: 'algoma-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Algoma University (Sault Ste. Marie) Guide: 5 Faculties & Master’s',
    descriptionEn:
      'Northern Ontario’s Algoma University in Sault Ste. Marie (1965 origins): Cross-Cultural Studies, Computer Science & Tech, Business/Economics, Humanities & Science.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northern Ontario seat', value: 'Sault Ste. Marie, Ontario (1965 institutional origins)' },
      { label: 'Five faculties', value: 'Computer Science & Technology; Business & Economics; Cross-Cultural Studies; Humanities & Social Sciences; Science' },
      { label: 'Credential scope', value: 'Undergraduate bachelor’s and postgraduate master’s degrees' },
    ],
    sections: [
      {
        headingEn: '1965 Sault Ste. Marie roots & Cross-Cultural, Computing and Business faculties',
        bodyEn:
          'Tracing its Sault Ste. Marie origins in northern Ontario to 1965, Algoma University organizes bachelor’s and master’s scholarship across five distinct faculties: Computer Science & Technology, Business & Economics, Cross-Cultural Studies, Humanities and Social Sciences, and Science.\n\nApplicants consult Algoma’s How to Apply roadmap (`algomau.ca/admissions/how-to-apply/`) to match secondary, college-transfer, or bachelor’s transcripts to their chosen intake.',
        bullets: [
          'Faculty of Computer Science & Technology + Faculty of Science',
          'Faculty of Business & Economics',
          'Faculty of Cross-Cultural Studies + Faculty of Humanities and Social Sciences',
        ],
        sourceUrls: [
          'https://algomau.ca/about/our-history/',
          'https://algomau.ca/academics/',
        ],
      },
      {
        headingEn: 'Ontario 4U/4M, transfer & master’s steps plus OSAP support',
        audience: 'domestic',
        bodyEn:
          'Secondary seniors, Ontario college diploma transfers, and master’s applicants inside Canada follow the submission steps on `algomau.ca/admissions/how-to-apply/` and coordinate statutory grants and student loans through OSAP or their home jurisdiction.',
        sourceUrls: [
          'https://algomau.ca/admissions/how-to-apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Overseas Algoma entrants, language benchmarks & Ontario permits',
        audience: 'international',
        bodyEn:
          'Foreign nationals check open bachelor’s and master’s cohorts via `algomau.ca/students/international-students/` and clear Algoma’s English Language Requirements through recognized English-medium study or test scores in IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nGovernment regulations evolve — re-verify Ontario provincial attestation rules (noting graduate vs undergraduate distinctions) and IRCC Study Permit / PGWP terms on algomau.ca and canada.ca before acting.',
        sourceUrls: [
          'https://algomau.ca/students/international-students/',
          'https://algomau.ca/admissions/admissions-requirements/english-language-requirements/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which cross-cultural faculty distinguishes Algoma University’s academic structure?',
        answerEn:
          'Alongside Computer Science & Technology, Business & Economics, Humanities and Social Sciences, and Science, Algoma runs a dedicated Faculty of Cross-Cultural Studies.',
        sourceUrls: ['https://algomau.ca/academics/'],
      },
      {
        questionEn: 'Does Algoma University award master’s degrees as well as bachelor’s degrees?',
        answerEn:
          'Yes — Algoma confers both undergraduate bachelor’s degrees and postgraduate master’s programmes across its five faculties.',
        sourceUrls: ['https://algomau.ca/academics/', 'https://algomau.ca/admissions/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['algoma-university', 'nipissing-university', 'lakehead-university'],
    relatedGuideSlugs: [
      'lakehead-university-admission-guide',
      'comparing-major-ontario-universities',
      'applying-to-canada-with-academic-backlogs',
    ],
    sources: [
      { label: 'Our History (1965 Origins) — Algoma University', url: 'https://algomau.ca/about/our-history/' },
      { label: 'Academics & Faculties — Algoma University', url: 'https://algomau.ca/academics/' },
      { label: 'How to Apply — Algoma University', url: 'https://algomau.ca/admissions/how-to-apply/' },
      { label: 'International Students — Algoma University', url: 'https://algomau.ca/students/international-students/' },
      { label: 'English Language Requirements — Algoma University', url: 'https://algomau.ca/admissions/admissions-requirements/english-language-requirements/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Algoma University Sault Ste Marie admission', 'Algoma Cross-Cultural Studies CS', 'Algoma international'],
    tags: ['canada-admissions', 'canada-universities', 'ontario-universities-and-ouac-in-depth'],
  },
  {
    slug: 'nipissing-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Nipissing University (North Bay) Guide: Arts/Science, Ed & Grad',
    descriptionEn:
      'Lake Nipissing campus in North Bay, Ontario: Nipissing University’s Faculty of Arts and Science, Faculty of Education and Professional Studies & Graduate Studies.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northern Ontario city', value: 'North Bay, Ontario (public degree-granting university)' },
      { label: 'Three academic pillars', value: 'Faculty of Arts and Science; Faculty of Education and Professional Studies; School of Graduate Studies' },
      { label: 'Dedicated applicant hubs', value: '`future.nipissingu.ca` (undergraduate) & School of Graduate Studies (`nipissingu.ca`)' },
    ],
    sections: [
      {
        headingEn: 'North Bay public university: Arts & Science, Education & Graduate Studies',
        bodyEn:
          'Set in North Bay between Lake Nipissing and Trout Lake in northern Ontario, Nipissing University concentrates bachelor’s and master’s teaching inside two undergraduate faculties — the Faculty of Arts and Science and the Faculty of Education and Professional Studies — complemented by its School of Graduate Studies.\n\nUndergraduate entrants begin on Nipissing’s dedicated future-student hub (`future.nipissingu.ca`), whereas research and course-based master’s candidates consult the School of Graduate Studies.',
        bullets: [
          'Faculty of Arts and Science',
          'Faculty of Education and Professional Studies',
          'School of Graduate Studies (master’s programmes)',
        ],
        sourceUrls: [
          'https://www.nipissingu.ca/about',
          'https://www.nipissingu.ca/academics',
          'https://www.nipissingu.ca/academics/school-graduate-studies',
        ],
      },
      {
        headingEn: '`future.nipissingu.ca` undergraduate roadmap, Master’s & OSAP',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary-school seniors and post-secondary transfers follow the step-by-step instructions in Nipissing’s Undergraduate Application Guide (`future.nipissingu.ca/requirements/apply-undergrad/`), while domestic master’s candidates review departmental prerequisites via the School of Graduate Studies and arrange OSAP or home-province financial assistance.',
        sourceUrls: [
          'https://future.nipissingu.ca/requirements/apply-undergrad/',
          'https://www.nipissingu.ca/academics/school-graduate-studies',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'North Bay International Student Support & study-permit planning',
        audience: 'international',
        bodyEn:
          'Non-Canadian undergraduate and master’s candidates check open North Bay programmes, foreign transcript evaluation, and arrival guidance across `future.nipissingu.ca` and Nipissing’s International Student Support office prior to applying.\n\nFederal and provincial rules shift regularly — check Ontario attestation requirements (noting master’s vs undergraduate rules) and IRCC Study Permit / PGWP conditions on nipissingu.ca and canada.ca before acting.',
        sourceUrls: [
          'https://future.nipissingu.ca/requirements/apply-undergrad/',
          'https://future.nipissingu.ca/student-success/international-support/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are undergraduate and postgraduate portals separated at Nipissing University?',
        answerEn:
          'First-degree and professional-studies applicants use the Undergraduate Application Guide on `future.nipissingu.ca`, while master’s applicants consult the School of Graduate Studies on `nipissingu.ca`.',
        sourceUrls: [
          'https://future.nipissingu.ca/requirements/apply-undergrad/',
          'https://www.nipissingu.ca/academics/school-graduate-studies',
        ],
      },
      {
        questionEn: 'What support unit assists overseas students arriving in North Bay?',
        answerEn:
          'Nipissing’s International Student Support team (`future.nipissingu.ca/student-success/international-support/`) coordinates pre-arrival, orientation, and campus transition support.',
        sourceUrls: ['https://future.nipissingu.ca/student-success/international-support/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nipissing-university', 'algoma-university', 'laurentian-university'],
    relatedGuideSlugs: [
      'trent-university-admission-guide',
      'become-a-teacher-in-canada',
      'comparing-major-ontario-universities',
    ],
    sources: [
      { label: 'About Nipissing University — North Bay', url: 'https://www.nipissingu.ca/about' },
      { label: 'Academic Faculties — Nipissing University', url: 'https://www.nipissingu.ca/academics' },
      { label: 'Undergraduate Application Guide — Nipissing University', url: 'https://future.nipissingu.ca/requirements/apply-undergrad/' },
      { label: 'School of Graduate Studies — Nipissing University', url: 'https://www.nipissingu.ca/academics/school-graduate-studies' },
      { label: 'International Student Support — Nipissing University', url: 'https://future.nipissingu.ca/student-success/international-support/' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Nipissing University North Bay admission', 'Nipissing Education Professional Studies', 'Nipissing Graduate Studies'],
    tags: ['canada-admissions', 'canada-universities', 'ontario-universities-and-ouac-in-depth'],
  },
  {
    slug: 'mohawk-college-hamilton-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Mohawk College (Hamilton) Guide: Fennell, Aviation & IAHS',
    descriptionEn:
      'Hamilton’s Mohawk College: Fennell, Stoney Creek, Centre for Aviation Technology & Institute for Applied Health Sciences at McMaster (IAHS) degrees and diplomas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Four Hamilton-area sites', value: 'Fennell, Stoney Creek, Centre for Aviation Technology & McMaster IAHS' },
      { label: 'Dedicated specialist hubs', value: 'Institute for Applied Health Sciences at McMaster & Centre for Aviation Technology' },
      { label: 'Five language exams', value: 'IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL & PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Fennell, Stoney Creek, Airport Hangar & McMaster IAHS sites',
        bodyEn:
          'Headquartered in Hamilton at the western end of Lake Ontario, Mohawk College distributes full-time honours bachelor’s degrees, diplomas, and certificates across four distinct facilities: Fennell Campus, Stoney Creek Campus, the Centre for Aviation Technology, and the Institute for Applied Health Sciences at McMaster (IAHS).\n\nProspective students match their chosen programme to its specific Hamilton facility on `mohawkcollege.ca/programs` before beginning the Step-3 application workflow.',
        bullets: [
          'Fennell Campus & Stoney Creek Campus (Hamilton)',
          'Institute for Applied Health Sciences at McMaster (IAHS)',
          'Centre for Aviation Technology',
        ],
        sourceUrls: [
          'https://www.mohawkcollege.ca/about-mohawk',
          'https://www.mohawkcollege.ca/programs',
        ],
      },
      {
        headingEn: 'Hamilton prerequisite checks, selective IAHS/Aviation cohorts & OSAP',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers and mature entrants review secondary-school math, biology, chemistry, or physics requirements on `mohawkcollege.ca/future-students/apply` — noting intense demand at IAHS and Aviation — while arranging OSAP grants and loans or home-province aid.',
        sourceUrls: [
          'https://www.mohawkcollege.ca/future-students/apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Mohawk overseas cohorts, Step-3 English scores & PGWP checks',
        audience: 'international',
        bodyEn:
          'Foreign nationals verify open Hamilton cohorts via `mohawkcollege.ca/international-students` and satisfy Mohawk’s Step-3 English Language Requirements using IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nVerify current rules before paying deposits — confirm Ontario attestation letters and federal IRCC field-of-study PGWP rules for college credentials versus bachelor’s degrees on mohawkcollege.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.mohawkcollege.ca/international-students',
          'https://www.mohawkcollege.ca/future-students/step-3-apply/admission-requirements/english-language-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Mohawk College partner on health sciences and aviation spaces in Hamilton?',
        answerEn:
          'Mohawk teaches allied health programmes inside the Institute for Applied Health Sciences at McMaster (IAHS) and aviation maintenance/technology inside its dedicated Centre for Aviation Technology.',
        sourceUrls: ['https://www.mohawkcollege.ca/about-mohawk'],
      },
      {
        questionEn: 'Which five external English tests meet Mohawk’s Step-3 admission rule?',
        answerEn:
          'Mohawk’s English Language Requirements page accepts IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, and PTE Academic alongside qualifying English-medium schooling.',
        sourceUrls: [
          'https://www.mohawkcollege.ca/future-students/step-3-apply/admission-requirements/english-language-requirements',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['mohawk-college', 'mcmaster-university', 'sheridan-college'],
    relatedGuideSlugs: [
      'mcmaster-university-admission-guide',
      'sheridan-college-admission-guide',
      'canadian-college-credentials-explained',
    ],
    sources: [
      { label: 'About Mohawk College (Fennell, Stoney Creek, Aviation & McMaster IAHS)', url: 'https://www.mohawkcollege.ca/about-mohawk' },
      { label: 'Full-Time Degrees, Diplomas & Certificates — Mohawk College', url: 'https://www.mohawkcollege.ca/programs' },
      { label: 'Apply to Mohawk College', url: 'https://www.mohawkcollege.ca/future-students/apply' },
      { label: 'International Students — Mohawk College', url: 'https://www.mohawkcollege.ca/international-students' },
      { label: 'English Language Requirements — Mohawk College', url: 'https://www.mohawkcollege.ca/future-students/step-3-apply/admission-requirements/english-language-requirements' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Mohawk College Hamilton admission', 'Mohawk McMaster IAHS Aviation', 'Mohawk Stoney Creek Fennell'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth'],
  },
  {
    slug: 'fanshawe-college-london-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Fanshawe College (London, ON) Guide: 9 Schools, OCAS & OUAC',
    descriptionEn:
      'Fanshawe College in London & regional Ontario: 9 academic schools incl. Norton Wolf Aerospace & Kinlin Business, ontariocolleges.ca vs OUAC collaborative & International Hub.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses', value: 'London and regional southwestern Ontario campuses' },
      { label: 'Nine schools', value: 'Building Tech; Advanced Mfg/Transport; Norton Wolf Aerospace/IT/Defence; Kinlin Business; Health/Public Safety; Nursing; Arts; Hospitality/Creative; Community' },
      { label: 'Three portals', value: 'ontariocolleges.ca (domestic), OUAC (collaborative degrees) & Fanshawe International Hub' },
    ],
    sections: [
      {
        headingEn: 'London & regional Ontario institute spanning nine named schools',
        bodyEn:
          'Headquartered in London with regional Ontario campuses, Fanshawe College awards honours bachelor’s degrees, collaborative degrees, graduate certificates, diplomas, and certificates across nine schools: Donald J. Smith School of Building Technology and Design; School of Advanced Manufacturing and Transportation Technology; Norton Wolf School of Aerospace, Information & Defence Technologies; Lawrence Kinlin School of Business; School of Health Sciences & Public Safety; School of Nursing; School of Arts and Language; School of Hospitality & Creative Industries; and School of Community Studies.',
        sourceUrls: [
          'https://www.fanshawec.ca/about-fanshawe',
          'https://www.fanshawec.ca/programs-and-courses/schools',
        ],
      },
      {
        headingEn: 'OntarioColleges.ca standalone vs OUAC collaborative degrees & OSAP',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants use `ontariocolleges.ca` for standalone Fanshawe certificates, diplomas, honours bachelor’s degrees, and graduate certificates, and use OUAC when applying for collaborative university-college degrees — funding studies via OSAP or home-province aid.',
        sourceUrls: [
          'https://www.fanshawec.ca/admission-finance/how-to-apply/apply-now',
          ONTARIO_COLLEGES_APPLY,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Fanshawe International Hub, five language tests & Ontario permits',
        audience: 'international',
        bodyEn:
          'International applicants check seat availability via `fanshawec.ca/international` and clear Fanshawe’s English rules through IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nRules change frequently — verify open London intakes, Ontario attestation letters, and IRCC field-of-study PGWP rules on fanshawec.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.fanshawec.ca/international',
          'https://www.fanshawec.ca/admission-finance/before-applying/admission-requirements/english-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do domestic Fanshawe applicants file on OUAC rather than ontariocolleges.ca?',
        answerEn:
          'Standalone Fanshawe certificates, diplomas, honours bachelor’s degrees, and graduate certificates use `ontariocolleges.ca`, whereas collaborative degrees use OUAC.',
        sourceUrls: ['https://www.fanshawec.ca/admission-finance/how-to-apply/apply-now'],
      },
      {
        questionEn: 'Which aerospace and business schools operate at Fanshawe College?',
        answerEn:
          'Fanshawe’s nine schools include the Norton Wolf School of Aerospace, Information & Defence Technologies, the Donald J. Smith School of Building Technology and Design, and the Lawrence Kinlin School of Business.',
        sourceUrls: ['https://www.fanshawec.ca/programs-and-courses/schools'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['fanshawe-college', 'western-university', 'conestoga-college'],
    relatedGuideSlugs: [
      'western-university-admission-guide',
      'conestoga-college-admission-guide',
      'post-graduate-certificate-programs-in-canada',
    ],
    sources: [
      { label: 'About Fanshawe College (London & Regional Campuses)', url: 'https://www.fanshawec.ca/about-fanshawe' },
      { label: 'Academic Schools — Fanshawe College', url: 'https://www.fanshawec.ca/programs-and-courses/schools' },
      { label: 'Apply Now — Fanshawe College', url: 'https://www.fanshawec.ca/admission-finance/how-to-apply/apply-now' },
      { label: 'How to Apply — OntarioColleges.ca', url: ONTARIO_COLLEGES_APPLY },
      { label: 'International Students — Fanshawe College', url: 'https://www.fanshawec.ca/international' },
      { label: 'English Language Requirements — Fanshawe College', url: 'https://www.fanshawec.ca/admission-finance/before-applying/admission-requirements/english-requirements' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Fanshawe College London Ontario admission', 'Kinlin Business Norton Wolf Aerospace', 'Fanshawe OCAS OUAC'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth'],
  },
  {
    slug: 'centennial-college-toronto-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Centennial College (Toronto) Guide: 3 Faculties & Degrees',
    descriptionEn:
      'Centennial College in Toronto (founded 1966, Ontario’s first public college): Engineering Tech/Trades/Transportation, Global Business/Creative & Integrated Health.',
    readMinutes: 5,
    keyFacts: [
      { label: 'City & founding', value: 'Toronto, Ontario (established 1966; Ontario’s first public college)' },
      { label: 'Three faculties', value: 'Applied Sciences, Engineering Tech, Trades & Transportation; Global Business & Creative Industries; Integrated Health & Community Care' },
      { label: 'Degree directory', value: 'Honours bachelor’s degrees alongside college diplomas (`centennialcollege.ca`)' },
    ],
    sections: [
      {
        headingEn: '1966 Toronto public college & three interdisciplinary faculties',
        bodyEn:
          'Founded in 1966 in Toronto as Ontario’s first public college, Centennial College groups bachelor’s degrees and college diplomas across three faculties: the Faculty of Applied Sciences, Engineering Technology, Trades and Transportation; the Faculty of Global Business and Creative Industries; and the Faculty of Integrated Health and Community Care.',
        bullets: [
          'Faculty of Applied Sciences, Engineering Technology, Trades and Transportation',
          'Faculty of Global Business and Creative Industries',
          'Faculty of Integrated Health and Community Care',
        ],
        sourceUrls: [
          'https://www.centennialcollege.ca/about-centennial/',
          'https://www.centennialcollege.ca/about-centennial/faculties-and-schools/',
          'https://www.centennialcollege.ca/programs-and-courses/degree-programs',
        ],
      },
      {
        headingEn: 'Toronto domestic application steps & OSAP loans/grants',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary-school and adult learners follow the application steps on `centennialcollege.ca/admissions/how-to-apply/`, coordinating public grants and loans via OSAP or their home province.',
        sourceUrls: [
          'https://www.centennialcollege.ca/admissions/how-to-apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Centennial International Education, language rules & PGWP checks',
        audience: 'international',
        bodyEn:
          'Overseas candidates verify open Toronto seats on `centennialcollege.ca/international-education/international-students/` and clear Centennial’s Language Proficiency Information rules using IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, or PTE Academic.\n\nRules change frequently — verify open Toronto intakes, Ontario attestation letters, and IRCC field-of-study PGWP distinctions between diplomas and degree programmes on centennialcollege.ca and canada.ca before acting.',
        sourceUrls: [
          'https://www.centennialcollege.ca/international-education/international-students/',
          'https://www.centennialcollege.ca/admissions/language-proficiency-information',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are faculties organized at Centennial College in Toronto?',
        answerEn:
          'Centennial operates three overarching faculties: Applied Sciences, Engineering Technology, Trades and Transportation; Global Business and Creative Industries; and Integrated Health and Community Care.',
        sourceUrls: ['https://www.centennialcollege.ca/about-centennial/faculties-and-schools/'],
      },
      {
        questionEn: 'Does Centennial College award bachelor’s degrees in addition to diplomas?',
        answerEn:
          'Yes — Centennial publishes a dedicated Degree Programs directory (`centennialcollege.ca/programs-and-courses/degree-programs`) alongside its diploma and certificate offerings.',
        sourceUrls: ['https://www.centennialcollege.ca/programs-and-courses/degree-programs'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test', 'cael', 'pte-academic'],
    relatedCollegeSlugs: ['centennial-college', 'seneca-polytechnic', 'george-brown-polytechnic'],
    relatedGuideSlugs: [
      'seneca-polytechnic-admission-guide',
      'how-canadian-college-diplomas-are-taught-and-assessed',
      'post-graduate-certificate-programs-in-canada',
    ],
    sources: [
      { label: 'About Centennial College (Ontario’s First Public College, 1966)', url: 'https://www.centennialcollege.ca/about-centennial/' },
      { label: 'Faculties and Schools — Centennial College', url: 'https://www.centennialcollege.ca/about-centennial/faculties-and-schools/' },
      { label: 'Degree Programs — Centennial College', url: 'https://www.centennialcollege.ca/programs-and-courses/degree-programs' },
      { label: 'How to Apply — Centennial College', url: 'https://www.centennialcollege.ca/admissions/how-to-apply/' },
      { label: 'International Students — Centennial College', url: 'https://www.centennialcollege.ca/international-education/international-students/' },
      { label: 'Language Proficiency Information — Centennial College', url: 'https://www.centennialcollege.ca/admissions/language-proficiency-information' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Centennial College Toronto admission', 'Centennial Degree Programs Toronto', 'Centennial International'],
    tags: ['canada-admissions', 'canadian-college-diploma-programs-in-depth'],
  },
  {
    slug: 'inrs-quebec-graduate-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'INRS (Quebec) Graduate Guide: 4 Research Centres, MSc & PhD',
    descriptionEn:
      'Institut national de la recherche scientifique (INRS): French-medium graduate-only Université du Québec research centres in Quebec City, Montreal, Laval & Varennes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Mandate & language', value: 'Graduate-only (MSc & PhD) Université du Québec institution; French official language' },
      { label: 'Four research cities', value: 'Quebec City, Montreal, Laval, and Varennes' },
      { label: 'Four research centres', value: 'Eau Terre Environnement; Énergie Matériaux Télécommunications; Armand-Frappier Santé Biotechnologie; Urbanisation Culture Société' },
    ],
    sections: [
      {
        headingEn: 'Graduate-only French-language research centres across four cities',
        bodyEn:
          'Within the public Université du Québec network, the Institut national de la recherche scientifique (INRS) is a graduate-only research university whose official institutional language is French — it offers no undergraduate bachelor’s degrees.\n\nMaster’s and PhD research training takes place across four interdisciplinary centres in Quebec City, Montreal, Laval, and Varennes: Eau Terre Environnement; Énergie Matériaux Télécommunications; Armand-Frappier Santé Biotechnologie; and Urbanisation Culture Société.',
        bullets: [
          'Eau Terre Environnement Research Centre',
          'Énergie Matériaux Télécommunications Research Centre',
          'Armand-Frappier Santé Biotechnologie Research Centre',
          'Urbanisation Culture Société Research Centre',
        ],
        sourceUrls: [
          'https://inrs.ca/en/studies/future-students/',
          'https://inrs.ca/en/studies/graduate-programs/',
        ],
      },
      {
        headingEn: 'Matching an INRS research supervisor & online graduate filing',
        bodyEn:
          'Prospective MSc and doctoral researchers identify a faculty supervisor and research project inside one of the four INRS centres before lodging a direct online graduate application via `inrs.ca/en/studies/how-to-apply/`.',
        sourceUrls: [
          'https://inrs.ca/en/studies/how-to-apply/',
          'https://inrs.ca/en/studies/graduate-programs/',
        ],
      },
      {
        headingEn: 'Canadian research fellowships & Quebec AFE financial assistance',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents pair INRS graduate research support with federal Tri-Council awards and Quebec Aide financière aux études (AFE) loans and bursaries (or home-province aid).',
        sourceUrls: [
          'https://inrs.ca/en/studies/future-students/',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'International MSc/PhD admission, Quebec CAQ & federal permits',
        audience: 'international',
        bodyEn:
          'International graduate researchers confirm prior-degree equivalence, French institutional expectations, and supervisor alignment on `inrs.ca` before applying, then obtain Quebec Temporary Selection for Studies (CAQ) on `quebec.ca` prior to submitting an IRCC Study Permit.\n\nRules change frequently — verify current graduate funding, Quebec CAQ procedures, and federal IRCC rules on inrs.ca, quebec.ca, and canada.ca before acting.',
        sourceUrls: [
          'https://inrs.ca/en/studies/future-students/',
          'https://inrs.ca/en/studies/graduate-programs/',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does INRS admit undergraduate students in Quebec?',
        answerEn:
          'No — INRS is exclusively a graduate (master’s and PhD) public research university within the Université du Québec system.',
        sourceUrls: ['https://inrs.ca/en/studies/future-students/', 'https://inrs.ca/en/studies/graduate-programs/'],
      },
      {
        questionEn: 'What are the four interdisciplinary research centres at INRS?',
        answerEn:
          'INRS comprises Eau Terre Environnement, Énergie Matériaux Télécommunications, Armand-Frappier Santé Biotechnologie, and Urbanisation Culture Société across Quebec City, Montreal, Laval, and Varennes.',
        sourceUrls: ['https://inrs.ca/en/studies/future-students/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['institut-national-de-la-recherche-scientifique', 'ecole-de-technologie-superieure', 'universite-laval'],
    relatedGuideSlugs: [
      'ets-montreal-admission-guide',
      'universite-laval-admission-guide',
      'quebec-acceptance-certificate-caq-guide',
    ],
    sources: [
      { label: 'Future Students & Four Interdisciplinary Research Centres — INRS', url: 'https://inrs.ca/en/studies/future-students/' },
      { label: 'Graduate Programs — INRS', url: 'https://inrs.ca/en/studies/graduate-programs/' },
      { label: 'How to Apply for Graduate Admission — INRS', url: 'https://inrs.ca/en/studies/how-to-apply/' },
      { label: 'Loans and Bursaries Program (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-12-02',
    keywords: ['INRS Quebec graduate admission', 'Institut national de la recherche scientifique PhD', 'INRS Armand-Frappier Varennes'],
    tags: ['canada-admissions', 'graduate-study-in-canada-in-depth', 'quebec-universities-and-the-cegep-system'],
  },
];
