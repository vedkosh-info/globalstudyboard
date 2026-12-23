import type { College, CollegeSource } from '../../colleges';

/**
 * Wave 16C (2026-12-13) — CMI `no admissionExams` Warning Enrichment (`11 → 7`, `-4` secular warnings resolved)
 * Across 4 Categorized Existing University Profiles (+ §7.5 raw-backtick cleanup on `national-chengchi-university`):
 *
 *   1. prague-university-of-economics-and-business (Prague, Czechia): resolves secular `NO_EXAMS` CMI warning with
 *      verified programme-specific entrance examinations, EUR 100 E-application via InSIS, and secondary/bachelor
 *      diploma evaluation rules from live HTTP 200 https://admissions.vse.cz/admission-procedure/,
 *      https://admissions.vse.cz/bachelors-programmes/, and https://admissions.vse.cz/master-programmes-2/.
 *   2. krakow-university-of-economics (Krakow, Poland): resolves secular `NO_EXAMS` CMI warning with verified
 *      IRK online recruitment rules (two secondary school-leaving exam subjects scored up to 200 points; basic
 *      mathematics entrance exam for foreign diplomas lacking statutory direct-access entitlement under Art. 326a(1);
 *      GPA-based full-time second-cycle Master's selection with no entrance exam plus legalised/apostilled diploma &
 *      NAWA Director confirmation where applicable) from live HTTP 200
 *      https://study.uek.krakow.pl/recruitment/admissions_of_the_first_cycle_ba_programme/ &
 *      https://study.uek.krakow.pl/recruitment/admissions_of_the_second_cycle_ma_programme/.
 *   3. polytechnic-university-of-lisbon (Lisbon, Portugal): resolves secular `NO_EXAMS` CMI warning with verified
 *      International Student Statute entry requirements (Portuguese national secondary-school entrance exams,
 *      homologous foreign national exams, or local organic-unit exams valid in completion year plus two following
 *      years; Dance/Music preselection; CEFR B2 language proficiency; EUR 100 per-course school-portal application)
 *      from live HTTP 200 https://www.upl.pt/en/international/international-student/entrance-requirements &
 *      https://www.upl.pt/en/international/international-student/application.
 *   4. national-chengchi-university (Taipei, Taiwan): resolves secular `NO_EXAMS` CMI warning with verified
 *      NCCU Office of International Cooperation online admission review under Taiwan MOE Regulations Regarding
 *      International Students (Fall 2027 two-round schedule and postgraduate-only Spring 2027 intake) from live
 *      HTTP 200 https://admission.nccu.edu.tw/intladmission &
 *      https://ici.nccu.edu.tw/PageDoc/Detail?fid=14358&id=37643, and strips pre-existing raw backticks from
 *      `applicationPlatform` and `applyLines[0].text` (§7.5 / §15.4).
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

export function applyWave16CExamEnrichment(college: College): College {
  if (
    !college.category ||
    college.slug === 'brigham-young-university' ||
    college.slug === 'wyoming-catholic-college'
  ) {
    return college;
  }

  // 1. Prague University of Economics and Business (VŠE) — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'prague-university-of-economics-and-business' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'VŠE programme-specific entrance examinations (mandatory for admission across Bachelor’s and Master’s programmes; verify syllabus per degree on admissions.vse.cz)',
        'Recognition / evaluation of secondary-school leaving diploma (Bachelor’s) or Bachelor’s degree (Master’s) alongside InSIS E-application (EUR 100 non-refundable fee)',
      ],
      sources: upsertSources(college.sources, [
        {
          url: 'https://admissions.vse.cz/admission-procedure/',
          label: 'Admission Procedure (Entrance Exams, EUR 100 Application Fee, InSIS & Evaluation of Previous Studies) — VŠE Prague',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://admissions.vse.cz/bachelors-programmes/',
          label: 'International Bachelor Degree Programmes — Prague University of Economics and Business',
          readOn: '2026-12-13',
          section: 'admission-planning',
        },
        {
          url: 'https://admissions.vse.cz/master-programmes-2/',
          label: 'International Master Degree Programmes — Prague University of Economics and Business',
          readOn: '2026-12-13',
          section: 'admission-planning',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 2. Krakow University of Economics (KUE / UEK) — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'krakow-university-of-economics' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'Secondary school-leaving examination grades in two required subjects via IRK (up to 200 qualification points; basic mathematics entrance exam required for foreign diplomas lacking statutory direct-access entitlement under Art. 326a(1))',
        'Prior Bachelor’s / Engineer degree GPA evaluation via IRK (no entrance exam required for full-time second-cycle Master’s programmes; legalised/apostilled diploma and NAWA Director confirmation where required)',
      ],
      applicationPlatform:
        college.applicationPlatform ??
        'Krakow University of Economics Online Candidate Admission platform (IRK) via study.uek.krakow.pl/recruitment/',
      sources: upsertSources(college.sources, [
        {
          url: 'https://study.uek.krakow.pl/recruitment/admissions_of_the_first_cycle_ba_programme/',
          label: 'Admissions of the First Cycle (Bachelor’s) Programme (IRK, 200-Point Subject Ranking & Art. 326a(1) Maths Exam) — KUE',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://study.uek.krakow.pl/recruitment/admissions_of_the_second_cycle_ma_programme/',
          label: 'Admissions of the Second Cycle (Master’s) Programme (GPA Selection, No Full-Time Entrance Exam & NAWA Rules) — KUE',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 3. Polytechnic University of Lisbon (IPL / UPL) — resolve secular NO_EXAMS CMI warning
  if (college.slug === 'polytechnic-university-of-lisbon' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'Portuguese national secondary-school entrance exams, homologous foreign national final exams (e.g., apostilled ENEM for Brazilian candidates), or local IPL organic-unit exams (valid in completion year plus two following years; Dance and Music preselection applies)',
        'CEFR B2 language proficiency in the language of instruction (Portuguese or course language; B1 entrants may enrol conditionally on attending a language course such as CLiC IPL for Portuguese and attaining B2)',
      ],
      applicationPlatform:
        college.applicationPlatform ??
        'Online application via each Polytechnic University of Lisbon (IPL) School portal (EUR 100 non-refundable fee per course under the International Student Statute)',
      sources: upsertSources(college.sources, [
        {
          url: 'https://www.upl.pt/en/international/international-student/entrance-requirements',
          label: 'International Student Entrance Requirements (National/Homologous/Local Exams, 3-Year Grade Window & CEFR B2) — IPL',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://www.upl.pt/en/international/international-student/application',
          label: 'International Student Application Procedure (School Portals, EUR 100 Fee & Required Documents) — IPL',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  // 4. National Chengchi University (NCCU) — resolve secular NO_EXAMS CMI warning + §7.5 raw-backtick cleanup
  if (college.slug === 'national-chengchi-university' && college.admissionExams.length === 0) {
    return {
      ...college,
      admissionExams: [
        'NCCU Office of International Cooperation online admission review under Taiwan MOE Regulations Regarding International Students (Fall 2027 Round 1 & Round 2 schedule and postgraduate-only Spring 2027 intake; verify department brochure criteria on admission.nccu.edu.tw/intladmission)',
      ],
      applicationPlatform: college.applicationPlatform?.replace(/`/g, ''),
      applyLines: college.applyLines?.map((line) => ({
        ...line,
        text: line.text.replace(/`/g, ''),
      })),
      sources: upsertSources(college.sources, [
        {
          url: 'https://admission.nccu.edu.tw/intladmission',
          label: 'Application for International Students Feb/Sep 2027 (MOE Regulations, Round 1 & Round 2 Deadlines) — NCCU',
          readOn: '2026-12-13',
          section: 'admission-tests',
        },
        {
          url: 'https://ici.nccu.edu.tw/PageDoc/Detail?fid=14358&id=37643',
          label: 'International College of Innovation (English-Taught Global Studies Cohort) — NCCU',
          readOn: '2026-12-13',
          section: 'admission-planning',
        },
      ]),
      ...((!college.lastVerified || college.lastVerified < '2026-12-13') && !(college.contentUpdated && college.contentUpdated > '2026-12-13') ? { contentUpdated: '2026-12-13' } : {}),
    };
  }

  return college;
}
