import type { College, CollegeSource } from '../../colleges';

/**
 * Wave 14C (2026-12-13) — CMI `no admissionExams` Warning Enrichment (`20 → 15`, `-5` secular warnings resolved)
 * & Bidirectional Statutory Exam Wiring Across 6 Categorized Existing University Profiles:
 *
 *   1. nevada-state-university (Nevada, USA): resolves secular `NO_EXAMS` CMI warning with verified
 *      `GED` (165–200, Jan 2014–present) & `HiSET` (15 or higher) from live HTTP 200
 *      https://nevadastate.edu/admissions/first-time-student/.
 *   2. hm-munich (Bavaria, Germany): resolves secular `NO_EXAMS` CMI warning with verified
 *      `Abitur`, `TestDaF`, `DSH`, `ÖSD`, `IELTS`, `TOEFL iBT`, `TOEIC`, `PTE Academic`, and `B2 First`
 *      from live HTTP 200 https://hm.edu/studium_1/studienberatung_1/foreign/sprache.en.html &
 *      https://hm.edu/studium_1/studienberatung_1/foreign/uebersichts____startseite_variante_27.en.html.
 *   3. brno-university-of-technology (Brno, Czechia): resolves secular `NO_EXAMS` CMI warning with verified
 *      faculty entrance examination and Czech language proficiency requirements from live HTTP 200
 *      https://www.vut.cz/en/study-options/degree-studies-en/study-info &
 *      https://www.vut.cz/en/study-options/degree-studies-cz.
 *   4. first-nations-university-of-canada (Saskatchewan, Canada): resolves secular `NO_EXAMS` CMI warning
 *      via federated partner University of Regina requirements (`IB`, `AP Exams`, and UR International English
 *      Language Proficiency requirement) verified on live HTTP 200 https://www.fnuniv.ca/admissions/undergraduate-programs/,
 *      https://www.fnuniv.ca/admissions/international-students/,
 *      https://www.uregina.ca/admissions/undergraduate/high-school-admission.html, &
 *      https://www.uregina.ca/ur-international/admission-policies.html.
 *   5. mahatma-gandhi-kashi-vidyapith (Uttar Pradesh, India): resolves secular `NO_EXAMS` CMI warning with
 *      verified `MGKVP Entrance Examination` & pool counselling from live HTTP 200
 *      https://www.mgkvp.ac.in/StudentHome/Admissions.
 *   6. university-of-toronto (Ontario, Canada): adds verified `OSSD` (six 4U/M subjects including ENG4U/EAE4U)
 *      from live HTTP 200 https://future.utoronto.ca/requirements-canadian-high-schools for bidirectional
 *      `/exams/ossd` linking.
 *
 * Strictly skips the 2 religious-observance US records (`brigham-young-university`, `wyoming-catholic-college`)
 * and all 15 uncategorized legacy records. Preserves `lastVerified` unchanged when `< '2026-12-13'`
 * and stamps `contentUpdated: '2026-12-13'`.
 */

function upsertSources(existing: CollegeSource[] | undefined, incoming: CollegeSource[]): CollegeSource[] {
  const list = [...(existing ?? [])];
  for (const src of incoming) {
    const idx = list.findIndex((s) => s.url === src.url);
    if (idx !== -1) {
      list[idx] = { ...list[idx], readOn: src.readOn, section: src.section ?? list[idx].section };
    } else {
      list.push(src);
    }
  }
  return list;
}

export function applyWave14CExamEnrichment(college: College): College {
  if (
    !college.category ||
    college.slug === 'brigham-young-university' ||
    college.slug === 'wyoming-catholic-college'
  ) {
    return college;
  }

  // 1. Nevada State University — resolve secular NO_EXAMS CMI warning (GED + HiSET)
  if (college.slug === 'nevada-state-university' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'GED (score range 165–200 for test dates from January 2014 onward)',
        'HiSET (score range 15 or higher for first-year high school equivalency applicants)',
      ],
      sources: upsertSources(college.sources, [
        {
          url: 'https://nevadastate.edu/admissions/first-time-student/',
          label: 'First-Year Student Admission Requirements (2.5 GPA, GED 165–200 & HiSET 15+) — Nevada State University',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 2. HM Hochschule München — resolve secular NO_EXAMS CMI warning (Abitur + German/English B2 exams)
  if (college.slug === 'hm-munich' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'Abitur (German higher education entrance qualification / HZB, or uni-assist VPD / APS assessment for foreign credentials)',
        'TestDaF (Level 3 or higher in all four sections for German-taught Bachelor’s programmes)',
        'DSH (DSH 1, 2 or 3 for German-taught Bachelor’s programmes)',
        'ÖSD (B2 or C1 for German-taught Bachelor’s programmes)',
        'IELTS (minimum 5.5 in each section for English-taught Bachelor’s programmes; IELTS Indicator not accepted)',
        'TOEFL iBT (72–94 test-date score for English-taught Bachelor’s programmes; Home Edition and MyBest not accepted)',
        'TOEIC (Listening 400–485 and Reading 385–450 for English-taught Bachelor’s programmes)',
        'PTE Academic (59–75 marks for English-taught Bachelor’s programmes)',
        'B2 First (Cambridge English B2/C1 for English-taught Bachelor’s programmes)',
      ],
      sources: upsertSources(college.sources, [
        {
          url: 'https://hm.edu/studium_1/studienberatung_1/foreign/sprache.en.html',
          label: 'Proof of Language Proficiency (DSH, TestDaF, ÖSD, IELTS, TOEFL iBT, TOEIC, PTE Academic, Cambridge & Abitur) — HM Hochschule München',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://hm.edu/studium_1/studienberatung_1/foreign/uebersichts____startseite_variante_27.en.html',
          label: 'Bachelor’s Degree Applications for International Students (uni-assist VPD, APS & Deadlines) — HM Hochschule München',
          readOn: '2026-12-13',
          section: 'admission-planning',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 3. Brno University of Technology (BUT) — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'brno-university-of-technology' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'BUT Faculty Entrance Examination (faculty- and programme-specific entrance assessment via VUT electronic application)',
        'Czech Language Proficiency Verification (required for tuition-free Czech-taught degree programmes)',
      ],
      sources: upsertSources(college.sources, [
        {
          url: 'https://www.vut.cz/en/study-options/degree-studies-en/study-info',
          label: 'Degree Studies in English — Study Information, Electronic Application & Faculty Entrance Examination — Brno University of Technology',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://www.vut.cz/en/study-options/degree-studies-cz',
          label: 'Degree Studies in Czech — Tuition-Free Admission & Czech Language Proficiency Requirement — Brno University of Technology',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 4. First Nations University of Canada — resolve secular NO_EXAMS CMI warning (federated U of R rules)
  if (college.slug === 'first-nations-university-of-canada' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'IB (International Baccalaureate coursework considered for transfer credit through federated partner University of Regina)',
        'AP Exams (Advanced Placement coursework considered for transfer credit through federated partner University of Regina)',
        'English Language Proficiency Requirement (approved English language test — or qualifying prior education / U of R EAP — required for international applicants through federated partner UR International)',
      ],
      sources: upsertSources(college.sources, [
        {
          url: 'https://www.fnuniv.ca/admissions/undergraduate-programs/',
          label: 'Undergraduate Programs & Federated University of Regina Admission Requirements — First Nations University of Canada',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://www.fnuniv.ca/admissions/international-students/',
          label: 'International Students Admission via University of Regina International Office — First Nations University of Canada',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://www.uregina.ca/admissions/undergraduate/high-school-admission.html',
          label: 'High School Admissions (IB, AP & Cambridge International Credit Consideration) — University of Regina',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://www.uregina.ca/ur-international/admission-policies.html',
          label: 'International Undergraduate Admission Policies & English Language Proficiency Requirement — University of Regina',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 5. Mahatma Gandhi Kashi Vidyapith — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'mahatma-gandhi-kashi-vidyapith' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'MGKVP Entrance Examination (university entrance test and pool counselling across Main, Gangapur, NTPC & Bhairav Talab campuses)',
      ],
      sources: upsertSources(college.sources, [
        {
          url: 'https://www.mgkvp.ac.in/StudentHome/Admissions',
          label: 'Admissions 2026–27 (Entrance Examination Syllabus, Admit Card, Result & Pool Counselling) — Mahatma Gandhi Kashi Vidyapith',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 6. University of Toronto — add verified OSSD entry for bidirectional `/exams/ossd` linking
  if (college.slug === 'university-of-toronto') {
    const nextExams = [...college.admissionExams];
    if (!nextExams.some((e) => e.startsWith('OSSD'))) {
      nextExams.unshift(
        'OSSD (Ontario Secondary School Diploma with six 4U/M subjects including Grade 12 English ENG4U / EAE4U)',
      );
    }
    return {
      ...college,
      admissionExams: nextExams,
      sources: upsertSources(college.sources, [
        {
          url: 'https://future.utoronto.ca/requirements-canadian-high-schools',
          label: 'Canadian High School Admission Requirements (Ontario OSSD Six 4U/M Subjects & ENG4U/EAE4U) — University of Toronto',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  return college;
}
