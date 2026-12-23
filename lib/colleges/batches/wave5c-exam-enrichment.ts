import type { College, CollegeSource } from '../../colleges';

interface Wave5CExamEnrichmentSpec {
  /** Verified admission/language tests named verbatim on the cited official page(s). */
  addExams: string[];
  /** Official non-root HTTPS institutional/government pages verified live HTTP 200 on 2026-12-04. */
  extraSources: CollegeSource[];
}

const TIWA_ADMISSION_SOURCE: CollegeSource = {
  url: 'https://www.tafeinternational.wa.edu.au/tafe-courses/tafe-admission-requirements',
  label: 'TAFE Admission & English Requirements — TAFE International Western Australia (TIWA)',
  readOn: '2026-12-04',
  section: 'admission-tests',
};

/**
 * Wave 5C (2026-12-04) — Live HTTP 200 institutional & statutory sub-page discovery
 * enriching `admissionExams` across 45 previously empty-`admissionExams` categorized
 * international profiles:
 * - United States: 9 profiles
 * - Australia & New Zealand: 9 profiles (100% of remaining australia-nz warnings cleared)
 * - East & Southeast Asia: 6 profiles
 * - Europe: 21 profiles
 *
 * Preserves each profile's existing `lastVerified` date and stamps
 * `contentUpdated: '2026-12-04'` per Constitution §5.
 */
export const WAVE5C_EXAM_ENRICHMENTS: Record<string, Wave5CExamEnrichmentSpec> = {
  // ── 1. United States (9 profiles) ─────────────────────────────────────────
  'tulane-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'Duolingo English Test', 'GRE'],
    extraSources: [
      {
        url: 'https://tulane.edu/graduate-admission',
        label: 'Graduate Admission (GRE & English Proficiency Requirements) — Tulane University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'creighton-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://www.creighton.edu/admissions/admissions-requirements/international',
        label: 'International Student Admission Requirements — Creighton University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'oklahoma-state-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test'],
    extraSources: [
      {
        url: 'https://go.okstate.edu/admissions/international/freshman',
        label: 'International Freshman Admissions — Oklahoma State University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-arkansas-at-little-rock': {
    addExams: ['SAT', 'ACT', 'IELTS Academic', 'TOEFL iBT', 'Duolingo English Test', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://ualr.edu/admissions/freshmen/',
        label: 'Admission for First-Time Freshmen Students — UA Little Rock',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://ualr.edu/admissions/international/',
        label: 'Admission for Undergraduate International Students — UA Little Rock',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'colorado-state-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://admissions.colostate.edu/apply/international-freshmen/',
        label: 'International Freshman Admissions — Colorado State University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://international.colostate.edu/iec/international-admissions/english-language-proficiency/',
        label: 'English Language Proficiency Requirements — Colorado State University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'washington-state-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'C1 Advanced (Cambridge English)', 'GRE'],
    extraSources: [
      {
        url: 'https://gradschool.wsu.edu/international-requirements/',
        label: 'International Graduate Requirements — Washington State University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-tulsa': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://utulsa.edu/admissions/apply/international-students/evidence-of-english-proficiency/',
        label: 'Evidence of English Proficiency — The University of Tulsa',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://utulsa.edu/admissions/apply/international-students/international-applicants/',
        label: 'International Applicants — The University of Tulsa',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'west-virginia-state-university': {
    addExams: ['SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://wvstateu.edu/admissions/undergraduate-admissions/undergraduate-transfer-student-admissions/',
        label: 'Undergraduate Transfer Student Admissions (ACT/SAT Requirements) — West Virginia State University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'central-wyoming-college': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://www.cwc.edu/apply/',
        label: 'How to Apply (ACT/SAT Placement) — Central Wyoming College',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.cwc.edu/international/',
        label: 'International Students (TOEFL, IELTS & SAT/ACT Criteria) — Central Wyoming College',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },

  // ── 2. Australia & New Zealand (9 profiles) ───────────────────────────────
  'northtec': {
    addExams: ['NCEA University Entrance', 'IELTS Academic', 'OET'],
    extraSources: [
      {
        url: 'https://www.northtec.ac.nz/programmes/bachelor-of-nursing',
        label: 'Bachelor of Nursing Entry & Language Criteria — NorthTec',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'tafe-nsw': {
    addExams: ['IELTS Academic'],
    extraSources: [
      {
        url: 'https://www.tafensw.edu.au/international/apply/entry-requirements',
        label: 'International Student Entry Requirements — TAFE NSW',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'cquniversity-australia': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'OET'],
    extraSources: [
      {
        url: 'https://www.cqu.edu.au/study/international/entry-requirements/english-requirements',
        label: 'International English Requirements — CQUniversity Australia',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'melbourne-polytechnic': {
    addExams: ['IELTS Academic', 'PTE Academic'],
    extraSources: [
      {
        url: 'https://www.melbournepolytechnic.edu.au/students/international-students/how-to-apply-as-an-international-student/international-entry-requirements/',
        label: 'International Entry Requirements — Melbourne Polytechnic',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'tafe-sa': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'OET'],
    extraSources: [
      {
        url: 'https://www.tafesa.edu.au/international/entry-requirements',
        label: 'International Entry Requirements — TAFE SA',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'macquarie-university': {
    addExams: ['SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://www.mq.edu.au/study/admissions-and-entry/apply/international/international-academic-requirements',
        label: 'Academic Entry Requirements for International Students — Macquarie University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'north-metropolitan-tafe': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'OET'],
    extraSources: [TIWA_ADMISSION_SOURCE],
  },
  'south-regional-tafe': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'OET'],
    extraSources: [TIWA_ADMISSION_SOURCE],
  },
  'yoobee-colleges': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'OET'],
    extraSources: [
      {
        url: 'https://www.yoobee.ac.nz/international-students/entry-requirements',
        label: 'International Student Entry Requirements — Yoobee College of Creative Innovation',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },

  // ── 3. East & Southeast Asia (6 profiles) ─────────────────────────────────
  'meiji-university': {
    addExams: ['SAT'],
    extraSources: [
      {
        url: 'https://www.meiji.ac.jp/cip/english/undergraduate/nippon/englishtrack/sgjs_et_faq.html',
        label: 'SGJS English Track Admissions FAQ (Standardized Test Requirements) — Meiji University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'beihang-university': {
    addExams: ['HSK', 'IELTS Academic', 'TOEFL iBT', 'Duolingo English Test', 'GRE'],
    extraSources: [
      {
        url: 'https://is.buaa.edu.cn/en/lxsq/yjs/ssyjs.htm',
        label: 'International Master’s Program Admissions — Beihang University International School',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'beijing-institute-of-technology': {
    addExams: ['HSK'],
    extraSources: [
      {
        url: 'https://isc.bit.edu.cn/admissionsaid/cip/317b7f57de2540d8b166835b54194c1a.htm',
        label: 'International Chinese Language Education Admissions (HSK Requirements) — Beijing Institute of Technology',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'national-taipei-university-of-technology': {
    addExams: ['TOCFL', 'IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'TOEIC'],
    extraSources: [
      {
        url: 'https://oia.ntut.edu.tw/p/412-1032-13828.php?Lang=en',
        label: 'International Student Admissions & Language Proficiency — Taipei Tech (NTUT)',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'hiroshima-university': {
    addExams: ['EJU', 'JLPT', 'IELTS Academic', 'TOEFL iBT', 'TOEIC', 'SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://www.hiroshima-u.ac.jp/en/igs/admissions/IndividualReview',
        label: 'IGS Individual Review of Application Eligibility (SAT, ACT & EJU) — Hiroshima University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.hiroshima-u.ac.jp/en/international/huiao',
        label: 'International Admissions Office (TOEFL, TOEIC, IELTS & JLPT) — Hiroshima University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'kmutt': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test', 'TOEIC', 'SAT'],
    extraSources: [
      {
        url: 'https://iadmission.kmutt.ac.th/apply/international-student/undergraduate-level/entry-requirement',
        label: 'International Undergraduate Entry Requirements — KMUTT',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://iadmission.kmutt.ac.th/apply/international-student/graduate-level/entry-requirement',
        label: 'International Graduate Entry Requirements — KMUTT',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },

  // ── 4. Europe (21 profiles) ───────────────────────────────────────────────
  'sciences-po': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'C1 Advanced (Cambridge English)', 'Duolingo English Test'],
    extraSources: [
      {
        url: 'https://www.sciencespo.fr/admissions/en/graduate/language-requirements/',
        label: 'International Graduate Language Requirements — Sciences Po',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.sciencespo.fr/en/academics/exchange-programme/language-requirements-accepted-language-tests/',
        label: 'Accepted Language Tests & Certificates — Sciences Po',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'vrije-universiteit-amsterdam': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://vu.nl/en/education/more-about/language-proficiency-requirements-master',
        label: 'Language Proficiency Requirements for Master’s Degrees — VU Amsterdam',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'amsterdam-university-of-applied-sciences': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'C1 Advanced (Cambridge English)', 'TOEIC'],
    extraSources: [
      {
        url: 'https://www.amsterdamuas.com/study/international-admissions/21-entrance-examination',
        label: '21+ Entrance Examination & English Exemptions — Amsterdam University of Applied Sciences',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'iulm-university': {
    addExams: ['CILS', 'CELI'],
    extraSources: [
      {
        url: 'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri/prerequisiti/prerequisiti-ammissione-lauree-triennali',
        label: 'Bachelor’s Admission Prerequisites for International Students — IULM University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.iulm.it/en/orientamento-iscrizioni/iscrizioni-per-studenti-stranieri/procedura/prerequisiti-ammissioni-lauree-magistrali',
        label: 'Master’s Admission Prerequisites for International Students — IULM University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-padua': {
    addExams: ['CEnT-S', 'IMAT'],
    extraSources: [
      {
        url: 'https://www.unipd.it/en/studiare-inglese-come-fare-domanda',
        label: 'Study in English: How to Apply (CEnT-S & IMAT Requirements) — University of Padua',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'politecnico-di-torino': {
    addExams: ['TOEFL iBT', 'TOEIC', 'SAT', 'GRE'],
    extraSources: [
      {
        url: 'https://www.polito.it/en/education/applying-studying-graduating/admissions-and-enrolment/bachelor-s-degree-programmes/applicants-with-a-non-italian-qualification',
        label: 'Bachelor’s Applicants with a Non-Italian Qualification — Politecnico di Torino',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.polito.it/en/education/applying-studying-graduating/admissions-and-enrolment/master-s-degree-programmes/applicants-with-a-non-italian-qualification',
        label: 'Master’s Applicants with a Non-Italian Qualification — Politecnico di Torino',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'luiss-university': {
    addExams: ['SAT', 'ACT', 'LSAT'],
    extraSources: [
      {
        url: 'https://www.luiss.it/en/guidance-and-admissions/admissions-procedures/admissions-to-undergraduate-and-single-cycle-law-degrees/non-eu-schengen-students/direct-admissions-with-qualifications-to-undergraduate-and-master%27s-degree-programmes-non-eu-students',
        label: 'Direct Admissions with International Certifications (SAT, ACT, LSAT & IB) — Luiss Guido Carli',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'ghent-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic'],
    extraSources: [
      {
        url: 'https://www.ugent.be/prospect/en/administration/application/requirement/languagerequirements/proficiency',
        label: 'Language Proficiency Proofs — Ghent University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'vrije-universiteit-brussel': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://www.vub.be/en/studying-vub/apply-and-enrol-vub/admission-requirements-and-deadlines/academic-and-language-requirements',
        label: 'Academic and Language Requirements — Vrije Universiteit Brussel',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'medical-university-of-warsaw': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'C1 Advanced (Cambridge English)', 'TOEIC', 'MCAT', 'GAMSAT', 'UCAT'],
    extraSources: [
      {
        url: 'https://ed.wum.edu.pl/admissions-criteria',
        label: 'English Division Admissions Criteria — Medical University of Warsaw',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'sgh-warsaw-school-of-economics': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'TOEIC'],
    extraSources: [
      {
        url: 'https://www.sgh.waw.pl/en/list-documents-confirming-proficiency-english',
        label: 'Documents Confirming Proficiency in English — SGH Warsaw School of Economics',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'agh-university-of-krakow': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)', 'TOEIC'],
    extraSources: [
      {
        url: 'https://www.international.agh.edu.pl/en/studies/recruitment/required-documents-bachelor',
        label: 'Required Documents (Bachelor) — AGH University of Krakow',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.international.agh.edu.pl/en/studies/recruitment/required-documents-master',
        label: 'Required Documents (Master) — AGH University of Krakow',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'czech-technical-university-in-prague': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://www.fs.cvut.cz/en/prospective-students/application-process/basic-information/',
        label: 'Application Process Basic Information — CTU in Prague (Faculty of Mechanical Engineering)',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'masaryk-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'Duolingo English Test', 'C1 Advanced (Cambridge English)', 'SAT', 'GRE', 'GMAT'],
    extraSources: [
      {
        url: 'https://www.econ.muni.cz/en/admissions/bachelor-studies/application-requirements',
        label: 'Bachelor Application Requirements — Masaryk University (Faculty of Economics and Administration)',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
      {
        url: 'https://www.econ.muni.cz/en/admissions/masters-studies/application-requirements',
        label: 'Master’s Application Requirements — Masaryk University (Faculty of Economics and Administration)',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-debrecen': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://edu.unideb.hu/p/english-and-american-studies-ba',
        label: 'English and American Studies BA Admission Requirements — University of Debrecen',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'university-of-coimbra': {
    addExams: ['SAT', 'AP Exams', 'CLEP', 'A-Levels', 'IB'],
    extraSources: [
      {
        url: 'https://www.uc.pt/en/studyatuc/international-students/bachelors-and-integrated-masters/outras-provas/',
        label: 'Recognized International Admission Exams — University of Coimbra',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'politehnica-bucharest': {
    addExams: ['IELTS Academic', 'TOEFL iBT'],
    extraSources: [
      {
        url: 'https://international.upb.ro/admission/study-offers/pitesti/doctoral',
        label: 'International Doctoral Admission & Language Proofs — POLITEHNICA Bucharest',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'babes-bolyai-university': {
    addExams: ['SAT', 'ACT'],
    extraSources: [
      {
        url: 'https://cci.ubbcluj.ro/admission-international-students/candidates-from-eu-countries/bachelor-studies/',
        label: 'International Bachelor Studies Admission Criteria — Babeș-Bolyai University',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'oslo-metropolitan-university': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.oslomet.no/en/study/admission/english-proficiency-requirements-masters/',
        label: 'English Proficiency Requirements for Master’s — Oslo Metropolitan University (OsloMet)',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'western-norway-university-of-applied-sciences': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'PTE Academic', 'C1 Advanced (Cambridge English)'],
    extraSources: [
      {
        url: 'https://www.hvl.no/en/studies-at-hvl/admission/documentation/',
        label: 'Admission Documentation & English Requirements — Western Norway University of Applied Sciences (HVL)',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
  'bi-norwegian-business-school': {
    addExams: ['IELTS Academic', 'TOEFL iBT', 'GMAT', 'GRE'],
    extraSources: [
      {
        url: 'https://www.bi.no/en/programmes-and-individual-courses/phd/how-to-apply/',
        label: 'PhD Admission & Test Requirements — BI Norwegian Business School',
        readOn: '2026-12-04',
        section: 'admission-tests',
      },
    ],
  },
};

export function applyWave5CExamEnrichments(college: College): College {
  const spec = WAVE5C_EXAM_ENRICHMENTS[college.id];
  if (!spec || !college.category) return college;

  const currentExams = [...(college.admissionExams ?? [])];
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

  // Never move a later partial-edit date backwards.
  const needsContentUpdated = Boolean(
    college.lastVerified && college.lastVerified < '2026-12-04' && !(college.contentUpdated && college.contentUpdated > '2026-12-04'),
  );
  return {
    ...college,
    admissionExams: currentExams,
    sources: mergedSources,
    ...(needsContentUpdated ? { contentUpdated: '2026-12-04' } : {}),
  };
}
