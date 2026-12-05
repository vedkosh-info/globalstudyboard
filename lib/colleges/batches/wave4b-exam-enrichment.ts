import type { College, CollegeSource } from '../../colleges';

interface ExamEnrichmentSpec {
  /** Exams to set (when profile previously had []) or append/normalize. */
  addExams: string[];
  /** Optional token replacements for existing admissionExams (e.g. 'IAT' -> 'IISER IAT'). */
  replaceTokens?: Record<string, string>;
  /** Official non-root HTTPS sources verified live HTTP 200 on 2026-12-02. */
  extraSources: CollegeSource[];
}

/**
 * Wave 4B & Wave 4C (2026-12-02) — Live-verified admissionExams enrichment across
 * 95 categorized profiles:
 * 1. 40 previously empty-admissionExams categorized international profiles in
 *    australia-nz (9), europe (27), east-southeast-asia (3), and canada (1); and
 * 2. 55 categorized profiles across india (29), europe (15), middle-east (2),
 *    australia-nz (3), and russia (6) synchronized with Wave 3C and Wave 4C
 *    standalone entrance/language exam tokens so `findExam()` in
 *    `app/colleges/[slug]/page.tsx` resolves bidirectional `/colleges ↔ /exams` links.
 *
 * Note on the 15 legacy uncategorized profiles: live audit on 2026-12-02 confirmed
 * 14 return WAF 403 / 212-byte AWS WAF JS challenge / SPA / timeout and `knu.kg/en/`
 * redirects to Kyrgyz-only `/ky`, so 842 / 842 (100%) of live-reachable English
 * profiles are categorized and the 15 legacy records remain untouched per Row 258.
 */
const OSD_RECOGNITION_SOURCE: CollegeSource = {
  url: 'https://osd.at/en/worldwide-recognition/',
  label: 'ÖSD — Worldwide Recognition (Austrian, German & Swiss Universities)',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const UNEDASISS_PCE_SOURCE: CollegeSource = {
  url: 'https://unedasiss.uned.es/oferta_asignaturas&idioma=en',
  label: 'UNEDasiss — Specific Competency Tests (PCE) for Spanish University Admission',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const INICET_SOURCE: CollegeSource = {
  url: 'https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2026/10/INICET-PROSPECTUS-Part-A.pdf',
  label: 'AIIMS New Delhi — INI-CET January 2027 Prospectus Part-A (Participating INIs)',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const IISER_IAT_SOURCE: CollegeSource = {
  url: 'https://www.iiseradmission.in/pages/admission/admission.html',
  label: 'IISER Joint Admissions Committee — BS-MS Admission via IISER Aptitude Test (IAT)',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const NIMCET_SOURCE: CollegeSource = {
  url: 'https://cdnbbsr.s3waas.gov.in/s33e6260b81898beacda3d16db379ed329/uploads/2026/02/202602271304076377.pdf',
  label: 'NIMCET-2026 Information Brochure — Participating NITs for MCA Admission',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const NCET_SOURCE: CollegeSource = {
  url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/02/202603061783155582.pdf',
  label: 'NTA — NCET 2026 Information Bulletin (Participating Central & State Universities for ITEP)',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const GATB_SOURCE: CollegeSource = {
  url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/03/20260319564085673.pdf',
  label: 'NTA / RCB — GAT-B 2026 Information Bulletin (Participating DBT-Supported Universities)',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

const ICAR_PG_SOURCE: CollegeSource = {
  url: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/05/202605091397132773.pdf',
  label: 'NTA / ICAR — AIEEA (PG)-2026 Information Bulletin (Agricultural & Central Universities)',
  readOn: '2026-12-02',
  section: 'admission-tests',
};

export const WAVE4B_EXAM_ENRICHMENTS: Record<string, ExamEnrichmentSpec> = {
  // ── 1. Australia & New Zealand (9 profiles) ──────────────────────────────
  'university-of-canterbury': {
    addExams: ['NCEA University Entrance', 'IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.canterbury.ac.nz/study/getting-started/admission-and-enrolment/enrolment-topics/english-language-proficiency',
        label: 'English language proficiency — University of Canterbury',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/',
        label: 'NZQA — NCEA University Entrance Statutory Minimum for New Zealand Universities',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'manukau-institute-of-technology-and-unitec': {
    addExams: ['IELTS Academic'],
    extraSources: [
      {
        url: 'https://www.unitec.ac.nz/career-and-study-options/computing-and-information-technology/doctor-of-computing/',
        label: 'Programme entry & English requirements — Unitec / MIT',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'toi-ohomai-institute-of-technology': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://www.toiohomai.ac.nz/study/get-help-english',
        label: 'English language requirements & support — Toi Ohomai Institute of Technology',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'witt-western-institute-of-technology-at-taranaki': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.witt.ac.nz/international-students/international-support-and-resources/english-language-entry-requirements',
        label: 'English Language Entry Requirements — WITT',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'tafe-queensland': {
    addExams: ['IELTS Academic'],
    extraSources: [
      {
        url: 'https://tafeqld.edu.au/international/how-to-apply/english-language-requirements',
        label: 'International English language requirements — TAFE Queensland',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'endeavour-college-of-natural-health': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.endeavour.edu.au/apply-to-study/international-students/entry-requirements',
        label: 'International Student Entry Requirements — Endeavour College of Natural Health',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'deakin-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.deakin.edu.au/study/how-to-apply/english-language-requirements',
        label: 'English language requirements — Deakin University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'griffith-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic'],
    extraSources: [
      {
        url: 'https://www.griffith.edu.au/apply/international/understanding-entry-requirements',
        label: 'Understanding international entry & English requirements — Griffith University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'academy-of-interactive-entertainment': {
    addExams: ['IELTS Academic'],
    extraSources: [
      {
        url: 'https://aie.edu.au/student-information/international-students/',
        label: 'International Students & English Proficiency — Academy of Interactive Entertainment',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },

  // ── 2. Europe (23 previously empty profiles) ─────────────────────────────
  'charite-berlin': {
    addExams: ['TestDaF'],
    extraSources: [
      {
        url: 'https://www.charite.de/en/teaching_learning/application_admission/language_entrance_requirements/',
        label: 'Language entrance requirements — Charité – Universitätsmedizin Berlin',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'psl-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'TEF Études'],
    extraSources: [
      {
        url: 'https://www.psl.eu/en/education/choose-your-program/psl-phd-tracks-en/',
        label: 'PSL Graduate & PhD Tracks English Requirements — Université PSL',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/presentation/',
        label: 'CCI Paris Île-de-France — TEF Études Recognition Under French Ministry of Higher Education DAP',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'lund-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'Tisus'],
    extraSources: [
      {
        url: 'https://www.lunduniversity.lu.se/study/admission-degree-studies/entry-requirements/english-requirements',
        label: 'English language requirements — Lund University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
        label: 'Stockholm University — Tisus (Recognised by All Swedish Universities)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'stockholm-university': {
    addExams: ['Tisus'],
    extraSources: [
      {
        url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
        label: 'Tisus — Test in Swedish for University Studies (Stockholm University)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'chalmers-university-of-technology': {
    addExams: ['Tisus'],
    extraSources: [
      {
        url: 'https://www.chalmers.se/en/education/application-and-admission/apply-for-bachelor-s-programmes-or-foundation-year/',
        label: 'Apply for Bachelor’s programmes (Swedish proficiency / Tisus) — Chalmers University of Technology',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'universidad-autonoma-de-madrid': {
    addExams: ['PCE (UNEDasiss)'],
    extraSources: [UNEDASISS_PCE_SOURCE],
  },
  'ie-university': {
    addExams: ['SAT', 'LNAT'],
    extraSources: [
      {
        url: 'https://www.ie.edu/university/admission/admission-process/',
        label: 'Undergraduate Admission Process (IE Admission Test, SAT & LNAT) — IE University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-bergen': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.uib.no/en/studies/admission-and-application/english-language-requirements-for-masters-programmes-taught-in-english',
        label: 'English language requirements for Master’s programmes — University of Bergen',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'norwegian-school-of-economics': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'GMAT', 'GRE'],
    extraSources: [
      {
        url: 'https://www.nhh.no/en/study-programmes/phd-programme-at-nhh/admission/',
        label: 'Admission & test requirements — NHH Norwegian School of Economics',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'tampere-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'SAT', 'ACT', 'YKI'],
    extraSources: [
      {
        url: 'https://www.tuni.fi/en/tau/bachelors-programmes/language-requirements',
        label: 'Language & SAT/ACT admission requirements — Tampere University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
        label: 'Finnish National Agency for Education (EDUFI) — Statutory YKI Certificates for Study Places',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'wu-vienna': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'ÖSD'],
    extraSources: [
      {
        url: 'https://www.wu.ac.at/en/programs/application-and-admission/language',
        label: 'Proof of Language Proficiency — WU Vienna',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      OSD_RECOGNITION_SOURCE,
    ],
  },
  'medical-university-of-vienna': {
    addExams: ['ÖSD'],
    extraSources: [OSD_RECOGNITION_SOURCE],
  },
  'university-of-graz': {
    addExams: ['ÖSD'],
    extraSources: [OSD_RECOGNITION_SOURCE],
  },
  'university-of-innsbruck': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'TestDaF', 'ÖSD'],
    extraSources: [
      {
        url: 'https://www.uibk.ac.at/en/admission-department/admission/language-certificates-for-admission-to-study-programmes/',
        label: 'Language Certificates for Admission — University of Innsbruck',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      OSD_RECOGNITION_SOURCE,
    ],
  },
  'corvinus-university-of-budapest': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'C1 Advanced (Cambridge English)', 'GMAT', 'GRE', 'SAT', 'TOEIC'],
    extraSources: [
      {
        url: 'https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en',
        label: 'Admissions & Language Requirements — Corvinus University of Budapest',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'medical-university-of-plovdiv': {
    addExams: ['IELTS Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://mu-plovdiv.bg/en/admission/',
        label: 'Admission Requirements — Medical University of Plovdiv',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'wageningen-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.wur.nl/en/education/bachelor/application-admission-bachelors/apply-bachelors-programme/language-requirements',
        label: 'Language requirements — Wageningen University & Research',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'copenhagen-business-school': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission',
        label: 'Application and admission (English proficiency) — Copenhagen Business School',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'hanken-school-of-economics': {
    addExams: ['GMAT', 'GRE', 'YKI'],
    extraSources: [
      {
        url: 'https://www.hanken.fi/en/apply/application',
        label: 'Application & GMAT/GRE admission route — Hanken School of Economics',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
        label: 'Finnish National Agency for Education (EDUFI) — Statutory YKI Certificates for Study Places',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'arcada-university-of-applied-sciences': {
    addExams: ['SAT', 'ACT', 'YKI'],
    extraSources: [
      {
        url: 'https://www.arcada.fi/en/article/application/2026-10-30/application-arcadas-bachelors-programmes-now-open',
        label: 'Bachelor’s programme application & SAT/ACT selection — Arcada UAS',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
        label: 'Finnish National Agency for Education (EDUFI) — Statutory YKI Certificates for Study Places',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  helsinki: {
    addExams: ['YKI'],
    extraSources: [
      {
        url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
        label: 'Finnish National Agency for Education (EDUFI) — Statutory YKI Certificates for Study Places',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'aalto-university': {
    addExams: ['YKI'],
    extraSources: [
      {
        url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
        label: 'Finnish National Agency for Education (EDUFI) — Statutory YKI Certificates for Study Places',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-turku': {
    addExams: ['YKI'],
    extraSources: [
      {
        url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki',
        label: 'Finnish National Agency for Education (EDUFI) — Statutory YKI Certificates for Study Places',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'ichec-brussels-management-school': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'TOEIC'],
    extraSources: [
      {
        url: 'https://www.ichec.be/en/masters-degree-management-sciences-english-track',
        label: 'Master’s in Management Sciences English Track Requirements — ICHEC Brussels Management School',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'pompeu-fabra-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'C1 Advanced (Cambridge English)', 'PCE (UNEDasiss)'],
    extraSources: [
      {
        url: 'https://www.upf.edu/web/masters/1_requisits',
        label: 'Admission & English Language Requirements — Pompeu Fabra University (UPF)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      UNEDASISS_PCE_SOURCE,
    ],
  },
  'esade-barcelona': {
    addExams: ['GMAT'],
    extraSources: [
      {
        url: 'https://www.esade.edu/master-of-science/en',
        label: 'Masters of Science (MSc) Admissions — Esade',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },

  // ── 3. East & Southeast Asia (3 previously empty profiles) ───────────────
  'sophia-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/fla/w_h/',
        label: 'FLA When and How to Apply (English Proficiency) — Sophia University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'rikkyo-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://glap.rikkyo.ac.jp/en/admission/index.html',
        label: 'Global Liberal Arts Program (GLAP) Admissions — Rikkyo University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'kasetsart-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://kuic.ku.ac.th/admission/',
        label: 'International College Admission Requirements — Kasetsart University (KUIC)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },

  // ── 4. Canada (1 previously empty profile) ───────────────────────────────
  'institut-national-de-la-recherche-scientifique': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'CAEL'],
    extraSources: [
      {
        url: 'https://inrs.ca/en/studies/registrars-office/inrs-language-requirements/',
        label: 'Language requirements — Institut national de la recherche scientifique (INRS)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },

  // ── 5. Wave 3C Bidirectional Exam-Token Sync on Categorized Profiles ─────
  // India — INI-CET (AIIMS PG)
  'aiims-jodhpur': { addExams: ['INI-CET'], extraSources: [INICET_SOURCE] },
  'aiims-bhubaneswar': { addExams: ['INI-CET'], extraSources: [INICET_SOURCE] },
  'aiims-rishikesh': { addExams: ['INI-CET'], extraSources: [INICET_SOURCE] },

  // India — IISER IAT (all 7 IISERs normalized to 'IISER IAT' for findExam())
  'iiser-pune': { addExams: ['IISER IAT'], extraSources: [IISER_IAT_SOURCE] },
  'iiser-kolkata': { addExams: ['IISER IAT'], extraSources: [IISER_IAT_SOURCE] },
  'iiser-mohali': {
    addExams: [],
    replaceTokens: { IAT: 'IISER IAT' },
    extraSources: [IISER_IAT_SOURCE],
  },
  'iiser-bhopal': {
    addExams: [],
    replaceTokens: { 'IISER Aptitude Test (IAT)': 'IISER IAT' },
    extraSources: [IISER_IAT_SOURCE],
  },
  'iiser-thiruvananthapuram': {
    addExams: [],
    replaceTokens: { IAT: 'IISER IAT' },
    extraSources: [IISER_IAT_SOURCE],
  },
  'iiser-tirupati': {
    addExams: [],
    replaceTokens: { IAT: 'IISER IAT' },
    extraSources: [IISER_IAT_SOURCE],
  },
  'iiser-berhampur': {
    addExams: [],
    replaceTokens: { IAT: 'IISER IAT' },
    extraSources: [IISER_IAT_SOURCE],
  },

  // India — NIMCET (participating NITs for MCA)
  'nit-trichy': { addExams: ['NIMCET'], extraSources: [NIMCET_SOURCE] },
  'mnnit-allahabad': { addExams: ['NIMCET'], extraSources: [NIMCET_SOURCE] },
  'nit-kurukshetra': { addExams: ['NIMCET'], extraSources: [NIMCET_SOURCE] },
  'nit-patna': { addExams: ['NIMCET'], extraSources: [NIMCET_SOURCE] },
  'nit-delhi': { addExams: ['NIMCET'], extraSources: [NIMCET_SOURCE] },
  'nit-meghalaya': { addExams: ['NIMCET'], extraSources: [NIMCET_SOURCE] },

  // India — NCET / GAT-B / ICAR AIEEA (PG) / CMAT / MAT
  'university-of-delhi': { addExams: ['NCET', 'GAT-B'], extraSources: [NCET_SOURCE, GATB_SOURCE] },
  'jamia-millia-islamia': { addExams: ['NCET'], extraSources: [NCET_SOURCE] },
  'panjab-university': { addExams: ['NCET'], extraSources: [NCET_SOURCE] },
  'rajiv-gandhi-university': { addExams: ['NCET'], extraSources: [NCET_SOURCE] },
  'mizoram-university': { addExams: ['NCET'], extraSources: [NCET_SOURCE] },
  'nagaland-university': { addExams: ['NCET', 'ICAR AIEEA (PG)'], extraSources: [NCET_SOURCE, ICAR_PG_SOURCE] },
  'banaras-hindu-university': { addExams: ['GAT-B', 'ICAR AIEEA (PG)'], extraSources: [GATB_SOURCE, ICAR_PG_SOURCE] },
  'aligarh-muslim-university': { addExams: ['ICAR AIEEA (PG)'], extraSources: [ICAR_PG_SOURCE] },
  'university-of-hyderabad': { addExams: ['GAT-B'], extraSources: [GATB_SOURCE] },
  'pondicherry-university': { addExams: ['GAT-B'], extraSources: [GATB_SOURCE] },
  'tezpur-university': {
    addExams: ['NCET', 'GAT-B', 'MAT'],
    extraSources: [
      NCET_SOURCE,
      GATB_SOURCE,
      {
        url: 'https://www.tezu.ernet.in/academic/admission2025/',
        label: 'Admissions Portal (MBA via CAT / MAT / XAT / CMAT) — Tezpur University',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-kashmir': { addExams: ['NCET', 'GAT-B'], extraSources: [NCET_SOURCE, GATB_SOURCE] },
  'vit-vellore': {
    addExams: ['MAT', 'XAT'],
    extraSources: [
      {
        url: 'https://vit.ac.in/all-courses/pg/master-of-business-administration',
        label: 'MBA Programme Admission (CAT / XAT / MAT / GMAT / NMAT) — Vellore Institute of Technology',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },

  // Europe — PCE (UNEDasiss) & ÖSD on existing Spanish/Austrian/German/Swiss categorized profiles
  'universidad-complutense': { addExams: ['PCE (UNEDasiss)'], extraSources: [UNEDASISS_PCE_SOURCE] },
  'universidad-carlos-iii-de-madrid': { addExams: ['PCE (UNEDasiss)'], extraSources: [UNEDASISS_PCE_SOURCE] },
  'universitat-autonoma-de-barcelona': { addExams: ['PCE (UNEDasiss)'], extraSources: [UNEDASISS_PCE_SOURCE] },
  univie: { addExams: ['ÖSD'], extraSources: [OSD_RECOGNITION_SOURCE] },
  'tu-wien': { addExams: ['ÖSD'], extraSources: [OSD_RECOGNITION_SOURCE] },
  'karlsruhe-institute-of-technology': { addExams: ['ÖSD'], extraSources: [OSD_RECOGNITION_SOURCE] },
  'university-of-bonn': { addExams: ['ÖSD'], extraSources: [OSD_RECOGNITION_SOURCE] },
  'eth-zurich': { addExams: ['ÖSD'], extraSources: [OSD_RECOGNITION_SOURCE] },
  'university-of-zurich': { addExams: ['ÖSD'], extraSources: [OSD_RECOGNITION_SOURCE] },

  // Wave 4C bidirectional exam-token sync (NITE Israel, NZQA UE, Tisus Sweden, EDUFI YKI, TEF Études DAP, NTC Kazakhstan CT)
  technion: {
    addExams: ['AMIRNET', 'YAEL / YAELNET'],
    extraSources: [
      {
        url: 'https://www.nite.org.il/other-tests/amirnet/scores/reporting-to-institutions/?lang=en',
        label: 'NITE — Reporting AMIRNET Scores to Israeli Academic Institutions (incl. Technion)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.nite.org.il/other-tests/yaelnet/scores/reporting-to-institutions/?lang=en',
        label: 'NITE — Reporting YAELNET Scores to Israeli Academic Institutions (incl. Technion)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'tel-aviv-university': {
    addExams: ['AMIRNET', 'YAEL / YAELNET', 'MITAM'],
    extraSources: [
      {
        url: 'https://www.nite.org.il/other-tests/amirnet/scores/reporting-to-institutions/?lang=en',
        label: 'NITE — Reporting AMIRNET Scores to Israeli Academic Institutions (incl. Tel Aviv University)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.nite.org.il/other-tests/yaelnet/scores/reporting-to-institutions/?lang=en',
        label: 'NITE — Reporting YAELNET Scores to Israeli Academic Institutions (incl. Tel Aviv University)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
      {
        url: 'https://www.nite.org.il/other-tests/mitam/scores/reporting-to-institutions/?lang=en',
        label: 'NITE — Reporting MITAM Psychology Graduate Exam Scores to Israeli Universities',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'u-auckland': {
    addExams: ['NCEA University Entrance'],
    extraSources: [
      {
        url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/',
        label: 'NZQA — NCEA University Entrance Statutory Minimum for New Zealand Universities',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-waikato': {
    addExams: ['NCEA University Entrance'],
    extraSources: [
      {
        url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/',
        label: 'NZQA — NCEA University Entrance Statutory Minimum for New Zealand Universities',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'massey-university': {
    addExams: ['NCEA University Entrance'],
    extraSources: [
      {
        url: 'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/',
        label: 'NZQA — NCEA University Entrance Statutory Minimum for New Zealand Universities',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'uppsala-university': {
    addExams: ['Tisus'],
    extraSources: [
      {
        url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
        label: 'Stockholm University — Tisus (Recognised by All Swedish Universities)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  kth: {
    addExams: ['Tisus'],
    extraSources: [
      {
        url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
        label: 'Stockholm University — Tisus (Recognised by All Swedish Universities)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  karolinska: {
    addExams: ['Tisus'],
    extraSources: [
      {
        url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
        label: 'Stockholm University — Tisus (Recognised by All Swedish Universities)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-gothenburg': {
    addExams: ['Tisus'],
    extraSources: [
      {
        url: 'https://www.su.se/english/divisions/tisus---test-in-swedish-for-university-studies',
        label: 'Stockholm University — Tisus (Recognised by All Swedish Universities)',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  sorbonne: {
    addExams: ['TEF Études'],
    extraSources: [
      {
        url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/presentation/',
        label: 'CCI Paris Île-de-France — TEF Études Recognition Under French Ministry of Higher Education DAP',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'universite-paris-cite': {
    addExams: ['TEF Études'],
    extraSources: [
      {
        url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/presentation/',
        label: 'CCI Paris Île-de-France — TEF Études Recognition Under French Ministry of Higher Education DAP',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'universite-paris-saclay': {
    addExams: ['TEF Études'],
    extraSources: [
      {
        url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-etudes/presentation/',
        label: 'CCI Paris Île-de-France — TEF Études Recognition Under French Ministry of Higher Education DAP',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  kaznu: {
    addExams: ['CT (КТ Kazakhstan)'],
    extraSources: [
      {
        url: 'https://testcenter.kz/?page_id=16374&lang=ru',
        label: 'National Testing Center (NTC Kazakhstan) — Comprehensive Testing (CT / КТ) for Master’s Admission',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'kazakh-national-medical-university': {
    addExams: ['CT (КТ Kazakhstan)'],
    extraSources: [
      {
        url: 'https://testcenter.kz/?page_id=16374&lang=ru',
        label: 'National Testing Center (NTC Kazakhstan) — Comprehensive Testing (CT / КТ) for Master’s Admission',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'almaty-management-university': {
    addExams: ['CT (КТ Kazakhstan)'],
    extraSources: [
      {
        url: 'https://testcenter.kz/?page_id=16374&lang=ru',
        label: 'National Testing Center (NTC Kazakhstan) — Comprehensive Testing (CT / КТ) for Master’s Admission',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'astana-medical-university': {
    addExams: ['CT (КТ Kazakhstan)'],
    extraSources: [
      {
        url: 'https://testcenter.kz/?page_id=16374&lang=ru',
        label: 'National Testing Center (NTC Kazakhstan) — Comprehensive Testing (CT / КТ) for Master’s Admission',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'semey-medical-university': {
    addExams: ['CT (КТ Kazakhstan)'],
    extraSources: [
      {
        url: 'https://testcenter.kz/?page_id=16374&lang=ru',
        label: 'National Testing Center (NTC Kazakhstan) — Comprehensive Testing (CT / КТ) for Master’s Admission',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
  'sdu-university': {
    addExams: ['CT (КТ Kazakhstan)'],
    extraSources: [
      {
        url: 'https://testcenter.kz/?page_id=16374&lang=ru',
        label: 'National Testing Center (NTC Kazakhstan) — Comprehensive Testing (CT / КТ) for Master’s Admission',
        readOn: '2026-12-02',
        section: 'admission-tests',
      },
    ],
  },
};

export function applyWave4BExamEnrichments(college: College): College {
  const spec = WAVE4B_EXAM_ENRICHMENTS[college.id];
  if (!spec || !college.category) return college;

  const currentExams = (college.admissionExams ?? []).map((ex) =>
    spec.replaceTokens && Object.hasOwn(spec.replaceTokens, ex) ? spec.replaceTokens[ex] : ex,
  );
  const seenExams = new Set(currentExams);
  for (const ex of spec.addExams) {
    if (!seenExams.has(ex)) {
      currentExams.push(ex);
      seenExams.add(ex);
    }
  }

  const mergedSources: CollegeSource[] = (college.sources ?? []).map((s) => ({ ...s }));
  const idxByUrl = new Map(mergedSources.map((s, idx) => [s.url, idx]));
  for (const src of spec.extraSources) {
    const existingIdx = idxByUrl.get(src.url);
    if (existingIdx === undefined) {
      idxByUrl.set(src.url, mergedSources.length);
      mergedSources.push(src);
    } else {
      const prev = mergedSources[existingIdx];
      mergedSources[existingIdx] = {
        ...prev,
        readOn: src.readOn > prev.readOn ? src.readOn : prev.readOn,
        section: src.section ?? prev.section,
      };
    }
  }

  const needsContentUpdated = Boolean(college.lastVerified && college.lastVerified < '2026-12-02');
  return {
    ...college,
    admissionExams: currentExams,
    sources: mergedSources,
    ...(needsContentUpdated ? { contentUpdated: '2026-12-02' } : {}),
  };
}
