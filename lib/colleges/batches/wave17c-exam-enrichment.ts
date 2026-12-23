import type { College, CollegeSource } from '../../colleges';

/**
 * Wave 17C (2026-12-13) — CMI `no admissionExams` Warning Enrichment (`7 → 6`, `-1` secular warning resolved):
 *
 *   1. iscte-university-institute-of-lisbon (Lisbon, Portugal): resolves secular `NO_EXAMS` CMI warning with
 *      verified International Student undergraduate (`Licenciatura` / `Mestrado Integrado`) admission criteria
 *      (60% final secondary-education grade + 40% required specific entrance subjects converted to Portugal’s
 *      0–20 scale, minimum 10-point admission score, motivation letter, minimum CEFR B1 language proficiency in
 *      the language of instruction, and Fénix+ / Fénix online application portal closing at 17:00 Portuguese time)
 *      from live HTTP 200 https://www.iscte-iul.pt/cursos/candidaturas.
 *
 * Strictly skips the 2 religious-observance US records (`brigham-young-university`, `wyoming-catholic-college`),
 * the remaining 4 WAF/stub secular records (`nipissing-university`, `national-university-of-uzbekistan`,
 * `technical-university-of-sofia`, `batumi-shota-rustaveli-state-university`), and all 15 uncategorized legacy
 * records. Preserves prior `lastVerified` (`2026-12-01`) unchanged and stamps `contentUpdated: '2026-12-13'`.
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

export function applyWave17CExamEnrichment(college: College): College {
  if (
    !college.category ||
    college.slug === 'brigham-young-university' ||
    college.slug === 'wyoming-catholic-college'
  ) {
    return college;
  }

  // Iscte – University Institute of Lisbon — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'iscte-university-institute-of-lisbon' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'International Student undergraduate (Licenciatura / Mestrado Integrado) admission: final secondary-education grade (60%) plus required specific entrance subjects (40%) converted to Portugal’s 0–20 grading scale (minimum 10 points)',
        'International Student undergraduate admission: motivation letter and minimum CEFR B1 proficiency in the programme’s language of instruction (waivers specified in the Call for Applications; check “Access Conditions” per degree on iscte-iul.pt)',
      ],
      applicationPlatform:
        college.applicationPlatform ??
        'Iscte online application platform Fénix+ / Fénix (iscte-iul.pt/cursos/candidaturas; online submissions close at 17:00 Portuguese time)',
      sources: upsertSources(college.sources, [
        {
          url: 'https://www.iscte-iul.pt/cursos/candidaturas',
          label: 'Applications (International Student Undergraduate 60%/40% Grading, 10-Point Floor, CEFR B1 & Fénix+ Portal) — Iscte Lisbon',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  return college;
}
