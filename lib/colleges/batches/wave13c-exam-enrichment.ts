import type { College, CollegeSource } from '../../colleges';

/**
 * Wave 13C (2026-12-07) — CMI `no admissionExams` Warning Enrichment & Bidirectional
 * Statutory Exam-String Normalization Across 6 Existing University Profiles:
 *
 *   1. university-of-szeged (Hungary, Europe): resolves secular `no admissionExams` CMI warning
 *      via live HTTP 200 https://u-szeged.hu/international-programs (DreamApply entrance examination).
 *   2. kazan-state-medical-university (Russia): normalizes "Unified State Examination — EGE ..."
 *      to "EGE (Unified State Examination — ...)" so it links bidirectionally to `/exams/ege-russia`.
 *   3. university-of-florida (Florida, USA): splits combined "SAT / ACT / CLT (...)" into three
 *      linked entries ("SAT ...", "ACT ...", "CLT ...") verified against live HTTP 200
 *      https://admissions.ufl.edu/apply/freshman/requirements (Florida BOG Regulation 6.005).
 *   4. university-of-brighton (England, UK): adds verified "BTEC Nationals (...)" and "T-Levels (...)"
 *      alongside A-Levels/IB from live HTTP 200 https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/entry-requirements/index.aspx.
 *   5. university-of-saskatchewan (Saskatchewan, Canada): normalizes "Cambridge C1 Advanced" to
 *      "C1 Advanced (Cambridge English)" verified against live HTTP 200 https://admissions.usask.ca/requirements/english-language-proficiency.php.
 *   6. southern-alberta-institute-of-technology (`id: 'sait'`, Alberta, Canada): normalizes
 *      "Cambridge C1 Advanced" to "C1 Advanced (Cambridge English)" verified against live HTTP 200
 *      https://www.sait.ca/admissions/meeting-requirements/english-proficiency.
 *
 * Strictly skips the 2 religious-observance US records (`brigham-young-university`, `wyoming-catholic-college`)
 * and all 15 uncategorized legacy records. Preserves `lastVerified` unchanged when `< '2026-12-07'`
 * and stamps `contentUpdated: '2026-12-07'`.
 */

function upsertExamSource(existing: CollegeSource[] | undefined, source: CollegeSource): CollegeSource[] {
  const list = existing ?? [];
  const idx = list.findIndex((s) => s.url === source.url);
  if (idx !== -1) {
    return list.map((s, i) =>
      i === idx ? { ...s, readOn: source.readOn, section: source.section ?? s.section } : s,
    );
  }
  return [...list, source];
}

export function applyWave13CExamEnrichment(college: College): College {
  if (
    !college.category ||
    college.slug === 'brigham-young-university' ||
    college.slug === 'wyoming-catholic-college'
  ) {
    return college;
  }

  // 1. University of Szeged — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'university-of-szeged' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'University of Szeged Entrance Examination (faculty-specific written/oral entrance examination via DreamApply)',
      ],
      sources: upsertExamSource(college.sources, {
        url: 'https://u-szeged.hu/international-programs',
        label: 'International Study Programmes, DreamApply Portal & Entrance Examination Rules — University of Szeged',
        readOn: '2026-12-07',
        section: 'admission-tests',
      }),
      ...((!college.lastVerified || college.lastVerified < '2026-12-07') && !(college.contentUpdated && college.contentUpdated > '2026-12-07') ? { contentUpdated: '2026-12-07' } : {}),
    };
  }

  // 2. Kazan State Medical University — normalize EGE prefix for `/exams/ege-russia` linking
  if (college.slug === 'kazan-state-medical-university') {
    const nextExams = college.admissionExams.map((e) =>
      e.startsWith('Unified State Examination — EGE')
        ? 'EGE (Unified State Examination — Chemistry, Biology & Russian Language for domestic Spetsialitet/Bakalavriat entry)'
        : e,
    );
    return {
      ...college,
      admissionExams: nextExams,
      ...((!college.lastVerified || college.lastVerified < '2026-12-07') && !(college.contentUpdated && college.contentUpdated > '2026-12-07') ? { contentUpdated: '2026-12-07' } : {}),
    };
  }

  // 3. University of Florida — split combined SAT / ACT / CLT line so all 3 link cleanly
  if (college.slug === 'university-of-florida') {
    const rest = college.admissionExams.filter((e) => !e.startsWith('SAT / ACT / CLT'));
    return {
      ...college,
      admissionExams: [
        'SAT (first-year freshman testing option under Florida BOG Regulation 6.005)',
        'ACT (first-year freshman testing option under Florida BOG Regulation 6.005)',
        'CLT (first-year freshman testing option under Florida BOG Regulation 6.005)',
        ...rest,
      ],
      sources: upsertExamSource(college.sources, {
        url: 'https://admissions.ufl.edu/apply/freshman/requirements',
        label: 'Freshman Admission Requirements (SAT, ACT and/or CLT under Florida BOG Regulation 6.005) — University of Florida',
        readOn: '2026-12-07',
        section: 'admission-tests',
      }),
      ...((!college.lastVerified || college.lastVerified < '2026-12-07') && !(college.contentUpdated && college.contentUpdated > '2026-12-07') ? { contentUpdated: '2026-12-07' } : {}),
    };
  }

  // 4. University of Brighton — add verified BTEC Nationals & T-Levels entry options
  if (college.slug === 'university-of-brighton') {
    const nextExams = [...college.admissionExams];
    if (!nextExams.some((e) => e.startsWith('BTEC Nationals'))) {
      nextExams.splice(2, 0, 'BTEC Nationals (UCAS Tariff Level 3 Diploma entry)');
    }
    if (!nextExams.some((e) => e.startsWith('T-Levels'))) {
      nextExams.splice(3, 0, 'T-Levels (UCAS Tariff Level 3 entry for designated undergraduate courses)');
    }
    return {
      ...college,
      admissionExams: nextExams,
      sources: upsertExamSource(college.sources, {
        url: 'https://www.brighton.ac.uk/studying-here/applying-to-brighton/undergraduate/entry-requirements/index.aspx',
        label: 'Undergraduate Entry Requirements (UCAS Tariff, A-Levels, BTEC Diploma, IB & T-Levels) — University of Brighton',
        readOn: '2026-12-07',
        section: 'admission-tests',
      }),
      ...((!college.lastVerified || college.lastVerified < '2026-12-07') && !(college.contentUpdated && college.contentUpdated > '2026-12-07') ? { contentUpdated: '2026-12-07' } : {}),
    };
  }

  // 5. University of Saskatchewan — normalize Cambridge C1 Advanced prefix
  if (college.slug === 'university-of-saskatchewan') {
    return {
      ...college,
      admissionExams: college.admissionExams.map((e) =>
        e === 'Cambridge C1 Advanced' ? 'C1 Advanced (Cambridge English)' : e,
      ),
      sources: upsertExamSource(college.sources, {
        url: 'https://admissions.usask.ca/requirements/english-language-proficiency.php',
        label: 'Undergraduate English language proficiency requirements',
        readOn: '2026-12-07',
        section: 'admission-tests',
      }),
      ...((!college.lastVerified || college.lastVerified < '2026-12-07') && !(college.contentUpdated && college.contentUpdated > '2026-12-07') ? { contentUpdated: '2026-12-07' } : {}),
    };
  }

  // 6. Southern Alberta Institute of Technology (SAIT) — normalize Cambridge C1 Advanced prefix
  if (college.slug === 'southern-alberta-institute-of-technology') {
    return {
      ...college,
      admissionExams: college.admissionExams.map((e) =>
        e === 'Cambridge C1 Advanced' ? 'C1 Advanced (Cambridge English)' : e,
      ),
      sources: upsertExamSource(college.sources, {
        url: 'https://www.sait.ca/admissions/meeting-requirements/english-proficiency',
        label: 'English proficiency requirements and accepted tests',
        readOn: '2026-12-07',
        section: 'admission-tests',
      }),
      ...((!college.lastVerified || college.lastVerified < '2026-12-07') && !(college.contentUpdated && college.contentUpdated > '2026-12-07') ? { contentUpdated: '2026-12-07' } : {}),
    };
  }

  return college;
}
