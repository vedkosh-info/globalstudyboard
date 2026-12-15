import type { College, CollegeSource } from '../../colleges';

/**
 * Wave 11C (2026-12-07) — CMI `no admissionExams` Warning Reduction Across
 * 16 Secular Categorized University Profiles.
 *
 * Every entrance, qualification, or language examination entry below was verified
 * directly against a live HTTP 200 (captcha=false) official institutional subpage
 * read on 2026-12-07. Because only the admission-tests block and its supporting
 * source were verified today (not every field on the profile), `lastVerified` is
 * preserved unchanged and `contentUpdated: '2026-12-07'` is stamped alongside
 * `readOn: '2026-12-07'` + `section: 'admission-tests'` on the verified source.
 *
 * Strictly skips:
 *   - the 15 legacy uncategorized records (`!college.category`),
 *   - the 2 religious-observance US records (`brigham-young-university`, `wyoming-catholic-college`),
 *   - portals blocked by anti-bot/Cloudflare 403 or network timeouts (`nipissingu.ca`, `u-szeged.hu`, `mgkvp.ac.in`),
 *   - secular profiles whose live subpages state general admission without naming an exam.
 */
interface ExamEnrichmentSpec {
  readonly admissionExams: readonly string[];
  readonly source: CollegeSource;
}

export const WAVE11C_CMI_EXAM_ENRICHMENTS: Readonly<Record<string, ExamEnrichmentSpec>> = {
  'tbilisi-state-university': {
    admissionExams: [
      'Unified National Examinations (Georgian domestic bachelor’s)',
      'Common Master’s Examination (Georgian domestic master’s)',
    ],
    source: {
      url: 'https://www.tsu.ge/en/international-student/page/Study-at-TSU-1',
      label: 'Study at TSU: Admission Procedures & Unified National / Common Master’s Exam Rules — TSU',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'georgian-technical-university': {
    admissionExams: [
      'Unified National Examinations (Georgian domestic bachelor’s — English, German, French, or Russian foreign-language option)',
    ],
    source: {
      url: 'https://gtu.ge/en/apply/faq.php',
      label: 'Admissions FAQ (Unified National Examinations & Foreign Language Options) — Georgian Technical University',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'ilia-state-university': {
    admissionExams: [
      'Unified National Examinations (Georgian domestic bachelor’s admission & state grant competition)',
    ],
    source: {
      url: 'https://admissions.iliauni.edu.ge/en/',
      label: 'Admissions Portal (Unified National Examinations & State Grant Rules) — Ilia State University',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'university-of-basel': {
    admissionExams: [
      'IB (International Baccalaureate Diploma — subject to University of Basel foreign-qualification admission rules)',
      'Swiss Maturity / European Baccalaureate (Bachelor’s admission)',
    ],
    source: {
      url: 'https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Admission.html',
      label: 'Admission Regulations (Swiss Maturity, IB Diploma & European Baccalaureate) — University of Basel',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'universite-libre-de-bruxelles': {
    admissionExams: [
      'IB (International Baccalaureate — Bachelor’s eligibility)',
      'ULB University Admission Exam (in French, for applicants without a recognised equivalent secondary degree)',
      'French Language Proficiency Examination — EMLF (Master of Education for non-French Community diploma holders)',
    ],
    source: {
      url: 'https://www.ulb.be/en/enrolment/useful-information-for-foreign-students',
      label: 'Foreign Students Enrolment (IB, ULB Admission Exam & EMLF French Exam) — ULB',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'semmelweis-university': {
    admissionExams: [
      'Semmelweis University Entrance Examination (online Moodle written tests in Medical Biology, Medical Chemistry, General English & Biomedical English + oral examination/interview)',
    ],
    source: {
      url: 'https://semmelweis.hu/admission/programs/medicine/',
      label: 'General Medicine Written Moodle & Oral Entrance Examinations — Semmelweis University',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'university-of-porto': {
    admissionExams: [
      'Portuguese National Access Examinations (DGES National Call for 1st-cycle Bachelor’s & Integrated Master’s)',
    ],
    source: {
      url: 'https://www.up.pt/portal/en/study/bachelors-and-integrated-masters-degrees/applications-and-admissions/',
      label: 'Bachelor’s and Integrated Master’s Admissions (National Call) — University of Porto',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'carol-davila-university-of-medicine-and-pharmacy': {
    admissionExams: [
      'UMPCD Entrance Examination & Scientific Interview (English-taught Medicine & Dentistry)',
    ],
    source: {
      url: 'https://umfcd.ro/en/international-students/admission-2026-2027-academic-year/',
      label: 'International Admission 2026–2027 & Entrance Examination Methodology — Carol Davila University (UMPCD)',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'iuliu-hatieganu-university-of-medicine-and-pharmacy': {
    admissionExams: [
      'CEFR B2 English or French Language Proficiency Certificate — or UMF Cluj-Napoca Language Proficiency Examination (international undergraduate admission)',
    ],
    source: {
      url: 'https://umfcluj.ro/en/study-programmes/admission-undergraduate-studies/admission-international-candidates/',
      label: 'Admission for International Candidates & B2 Language Proficiency Rules — UMF Cluj-Napoca',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'medical-university-of-sofia': {
    admissionExams: [
      'MU-Sofia Remote Entrance Exam in Biology and Chemistry',
      'MU-Sofia Remote Entrance Exam in English Language (English-taught programmes)',
    ],
    source: {
      url: 'https://mu-sofia.bg/en/admission/admissions-of-foreign-citizen/',
      label: 'Admission of Foreign Citizens & Remote Biology/Chemistry/English Entrance Exams — Medical University of Sofia',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'leiden-university': {
    admissionExams: [
      'Dutch VWO Pre-University Diploma (or Leiden-assessed equivalent international diploma + <= 2-year English/Dutch language test)',
    ],
    source: {
      url: 'https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/admission-requirements',
      label: 'Bachelor’s Admission & Language Requirements — Leiden University',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'royal-danish-academy': {
    admissionExams: [
      'Studieprøven Danish Proficiency Test (minimum grade 2 per discipline — or Danish A-level / Norskprøven B2 for Danish-taught Bachelor’s)',
      'Tisus (Swedish Tisustesten accepted as equivalent to Studieprøven for Danish-taught Bachelor’s)',
    ],
    source: {
      url: 'https://royaldanishacademy.com/en/admission-bachelor',
      label: 'Admission Bachelor (Studieprøven, Tisustesten & Norskprøven B2) — Royal Danish Academy',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'zurich-university-of-teacher-education': {
    admissionExams: [
      'Goethe-Zertifikat C2 — or ZHAW C2 Language Examination for Pedagogical Professions (applicants without German-speaking secondary II schooling)',
    ],
    source: {
      url: 'https://phzh.ch/en/studies/degree-programmes/general-study-information/',
      label: 'General Study Information & C2 German Certificate Requirement — PH Zurich',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'mendel-university-in-brno': {
    admissionExams: [
      'MENDELU Faculty Entrance Examination (programme-specific)',
      'MENDELU Czech Language Entrance Exam (required for tuition-free Czech-taught programmes)',
    ],
    source: {
      url: 'https://mendelu.cz/en/admissions/degree-programmes/',
      label: 'Degree Programmes, Faculty Entrance Exam & Czech Language Exam — Mendel University in Brno',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'universite-teluq': {
    admissionExams: [
      'Test de français de l’Université TÉLUQ (online 400-word written French test unless exempt via Épreuve uniforme de français or recognised francophone degree)',
    ],
    source: {
      url: 'https://www.teluq.ca/admission/conditions-admission/complement-information-maitrise-francais',
      label: 'Test de français de l’Université TÉLUQ & Exemptions — Université TÉLUQ',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
  'new-zealand-graduate-school-of-education': {
    admissionExams: [
      'TEC Literacy and Numeracy Adult Assessment Tool — LNAAT (mandatory before enrolment in Postgraduate Diploma in Teaching Primary)',
      'NZGSE Interview Literacy and Numeracy Assessments (all shortlisted teaching applicants)',
    ],
    source: {
      url: 'https://www.nzgse.ac.nz/how-to-apply',
      label: 'How to Apply, LNAAT Requirement & Interview Literacy/Numeracy Assessments — NZGSE',
      readOn: '2026-12-07',
      section: 'admission-tests',
    },
  },
};

export function applyWave11CExamEnrichment(college: College): College {
  if (
    !college.category ||
    college.slug === 'brigham-young-university' ||
    college.slug === 'wyoming-catholic-college'
  ) {
    return college;
  }

  const spec = Object.hasOwn(WAVE11C_CMI_EXAM_ENRICHMENTS, college.slug)
    ? WAVE11C_CMI_EXAM_ENRICHMENTS[college.slug]
    : undefined;
  if (!spec || college.admissionExams.length > 0) return college;

  const existingSources = college.sources ?? [];
  const existingIdx = existingSources.findIndex((s) => s.url === spec.source.url);
  const nextSources: CollegeSource[] =
    existingIdx !== -1
      ? existingSources.map((s, idx) =>
          idx === existingIdx
            ? { ...s, readOn: spec.source.readOn, section: spec.source.section }
            : s,
        )
      : [...existingSources, spec.source];

  return {
    ...college,
    admissionExams: [...spec.admissionExams],
    sources: nextSources,
    contentUpdated: '2026-12-07',
  };
}
