// Wave 17A expansion — reviewed programme eligibility profiles for all 16 Wave 16B institutions
// plus The Australian National University (Australia & NZ) and Qatar University (Middle East)
// for 9/9 peer-destination parity (18 routes total).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave17a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const nuaUg = 'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/';
const nuaPg = 'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/';
const ccnCampus = 'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/';
const ccnOptions = 'https://www.ccn.ac.uk/support-and-advice/study-options/';
const phfBa = 'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html';
const phfMa = 'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html';
const hfmBa = 'https://www.mh-freiburg.de/en/study/courses/bachelor-of-music';
const hfmMa = 'https://www.mh-freiburg.de/en/study/courses/master-of-music';
const ababoCourses = 'https://www.ababo.it/courses-and-subjects';
const ababoAbout = 'https://www.ababo.it/academy-of-arts';
const consboCatalogue = 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/';
const consboAbout = 'https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/';
const triosHam = 'https://www.trios.com/locations/hamilton/';
const triosBus = 'https://www.trios.com/programs-courses/business/';
const utsaAdm = 'https://future.utsa.edu/admissions/';
const utsaDps = 'https://onestop.utsa.edu/scholarships/distinguished-scholarships/distinguished-presidential-scholarship/';
const uthAcad = 'https://uthscsa.edu/academics';
const tamusaAdm = 'https://www.tamusa.edu/admissions/index.html';
const sacEnroll = 'https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/';
const scuOrg = 'https://www.scu.ac.jp/about/outline/organization/';
const sapmedAbout = 'https://web.sapmed.ac.jp/jp/aboutus/';
const sapmedMed = 'https://web.sapmed.ac.jp/jp/school/medicine/index.html';
const bsuAbout = 'https://buxdu.uz/en/about/';
const buxdpiEn = 'https://buxdpi.uz/en/';
const bitProc = 'https://www.bitsindri.ac.in/admission-procedure/';
const bbmkuAbout = 'https://bbmku.ac.in/about';
const bbmkuSci = 'https://bbmku.ac.in/faculty_details/Science';
const anuDom = 'https://study.anu.edu.au/apply/domestic-undergraduate';
const anuIntl = 'https://study.anu.edu.au/apply/international-applications';
const quUg = 'https://www.qu.edu.qa/en-us/students/admission/undergraduate';
const quReqs = 'https://www.qu.edu.qa/en-us/students/admission/undergraduate/admission-requirements';
const quApply = 'https://www.qu.edu.qa/en-us/students/admission/apply';

export const WAVE17A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Norwich University of the Arts (Norwich, England) ───
  {
    id: 'norwich-university-of-the-arts-ug-pg',
    collegeSlug: 'norwich-university-of-the-arts',
    university: 'Norwich University of the Arts',
    name: 'Undergraduate BA/BSc (UCAS N39) & Direct Postgraduate MA/MSc/MArch',
    region: 'uk-ireland',
    officialUrl: nuaUg,
    scope: 'Full-time undergraduate degrees (BA/BSc Hons and Integrated Foundation Year 0) via UCAS code N39, plus direct postgraduate MA, MSc and MArch applications.',
    intake: 'September 2027 (UCAS N39)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(nuaUg, [
        {
          id: 'ucas-n39-equal-consideration',
          kind: 'confirm',
          title: 'UCAS institution code N39, 13 January 2027 deadline & portfolio',
          detail: 'Norwich University of the Arts publishes UCAS institution code N39 with a 2027 equal-consideration cutoff of 13 January 2027 (UCAS Extra opens 25 February 2027); studio courses may require a portfolio submission or interview, and international applicants may apply via UCAS or directly.',
          action: 'Check your course portfolio brief and file via UCAS code N39 by 13 January 2027 on norwichuni.ac.uk',
        },
      ]),
      ...from(nuaPg, [
        {
          id: 'direct-pg-application-25-august',
          kind: 'prepare',
          title: 'Direct MA/MSc/MArch form, 2:1 degree & 25 August target',
          detail: 'Postgraduate taught applicants typically hold a 2:1 UK Honours degree (or equivalent) and email the direct Postgraduate Application Form to admissions@norwichuni.ac.uk with an independent referee form; Norwich recommends filing by 25 August (earlier if requiring a UK Student visa).',
          action: 'Prepare your direct postgraduate form and referee submission for admissions@norwichuni.ac.uk before 25 August',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — City College Norwich (Norwich, England) ─────────────
  {
    id: 'city-college-norwich-norfolk-house-he',
    collegeSlug: 'city-college-norwich',
    university: 'City College Norwich',
    name: 'Norfolk House Higher Education, T Levels & Sep 2027 V Levels',
    region: 'uk-ireland',
    officialUrl: ccnCampus,
    scope: 'Degree and Higher Education provision at Norfolk House alongside main-campus Sixth Form A-Levels, BTECs, T Levels, apprenticeships, and September 2027 V Levels.',
    intake: 'September 2027',
    reviewed: reviewedWave17a,
    rules: [
      ...from(ccnCampus, [
        {
          id: 'norfolk-house-campus-provision',
          kind: 'confirm',
          title: 'Norfolk House Higher Education & Ipswich Road Level 3 routes',
          detail: 'City College Norwich delivers Degree and Higher Education provision at its city-centre Norfolk House hub alongside main-campus Sixth Form and technical training on Ipswich Road.',
          action: 'Confirm your exact Norfolk House HE or Ipswich Road Level 3 course entry criteria on ccn.ac.uk',
        },
      ]),
      ...from(ccnOptions, [
        {
          id: 'study-options-and-advice-guidance',
          kind: 'confirm',
          title: 'Qualification level, T/V Level placements & right-to-study check',
          detail: 'Study options span A-Levels, BTECs, T Levels (~45-day industry placement), September 2027 V Levels (Digital, Education and Early Years, Finance and Accounting), apprenticeships, and EMSOL; impartial advice is offered via information@ccn.ac.uk (01603 773773).',
          action: 'Contact information@ccn.ac.uk and verify course entry prerequisites and UK right-to-study rules',
        },
      ]),
    ],
  },

  // ── 3. Europe — University of Education Freiburg (Freiburg, Germany) ──────
  {
    id: 'university-of-education-freiburg-degrees',
    collegeSlug: 'university-of-education-freiburg',
    university: 'University of Education Freiburg',
    name: 'Bachelor’s, Consecutive Master’s & English-Taught MA E-LINGO',
    region: 'europe',
    officialUrl: phfBa,
    scope: 'German-taught teacher-training and educational-science Bachelor’s/consecutive Master’s programmes plus continuing-education English-taught MA E-LINGO.',
    intake: 'Winter / Summer semester',
    reviewed: reviewedWave17a,
    rules: [
      ...from(phfBa, [
        {
          id: 'german-abitur-and-instruction-language',
          kind: 'confirm',
          title: 'Recognised university-entrance credential & German proficiency',
          detail: 'All Bachelor’s degrees at the University of Education Freiburg (PH Freiburg) are taught in German and require a German Abitur or recognised equivalent university-entrance qualification.',
          action: 'Verify credential recognition and German-language test thresholds on ph-freiburg.de before applying',
        },
      ]),
      ...from(phfMa, [
        {
          id: 'consecutive-vs-continuing-masters',
          kind: 'confirm',
          title: 'Consecutive Master’s vs continuing-education MA E-LINGO',
          detail: 'Consecutive Master’s programmes are taught in German (including joint Gymnasium and Offenburg UAS engineering-education tracks), while continuing-education programmes (including English-taught MA E-LINGO) require a relevant degree plus one year of professional experience.',
          action: 'Check whether your target Master’s track is German-taught consecutive or English-taught MA E-LINGO',
        },
      ]),
    ],
  },

  // ── 4. Europe — University of Music Freiburg (Freiburg, Germany) ──────────
  {
    id: 'university-of-music-freiburg-bmus-mmus',
    collegeSlug: 'university-of-music-freiburg',
    university: 'University of Music Freiburg',
    name: 'Bachelor of Music (8 Semesters) & Master of Music',
    region: 'europe',
    officialUrl: hfmBa,
    scope: 'Artistic degree programmes across 27 Bachelor and 34 Master major fields at Hochschule für Musik Freiburg (EUR 50 entrance-exam registration fee).',
    intake: 'Winter (1 Apr) / Summer (Nov–Dec)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(hfmBa, [
        {
          id: 'bmus-audition-and-theory-exam',
          kind: 'prepare',
          title: 'Approx. 15-minute major audition, mandatory piano, ear training & theory',
          detail: 'Bachelor of Music (8 semesters, 27 major fields) requires an entrance examination featuring an approx. 15-minute major-field audition plus mandatory piano, ear training, and music theory (EUR 50 fee; winter deadline 1 April; summer deadlines published as 1 November / 1 December — confirm current Matriculation Regulations).',
          action: 'Prepare your repertoire and theory/ear-training audition and verify exact dates on mh-freiburg.de',
        },
      ]),
      ...from(hfmMa, [
        {
          id: 'mmus-degree-and-tuition-scope',
          kind: 'confirm',
          title: 'Recognised BMus for Master of Music & non-consecutive tuition check',
          detail: 'Master of Music (34 major fields) requires a recognised Bachelor of Music and passing the artistic audition (approx. 15–20 minutes, EUR 50 fee); non-consecutive Master’s programmes carry a published EUR 500/semester fee in addition to any applicable Baden-Württemberg non-EU tuition rules.',
          action: 'Confirm consecutive vs non-consecutive Master’s status and German-language rules on mh-freiburg.de',
        },
      ]),
    ],
  },

  // ── 5. Europe — Accademia di Belle Arti di Bologna (Bologna, Italy) ───────
  {
    id: 'accademia-di-belle-arti-di-bologna-afam',
    collegeSlug: 'accademia-di-belle-arti-di-bologna',
    university: 'Accademia di Belle Arti di Bologna',
    name: 'AFAM Triennio (3-Yr), Biennio (2-Yr) & Doctoral (DM 1366)',
    region: 'europe',
    officialUrl: ababoCourses,
    scope: 'Italian state AFAM fine arts, design, communication, restoration, and experimental doctoral programmes authorised under DM 1366.',
    intake: 'Academic Year (Autumn)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(ababoCourses, [
        {
          id: 'afam-admission-test-and-prior-diploma',
          kind: 'confirm',
          title: 'Admission test (test di ammissione) & prior secondary/Bachelor diploma',
          detail: 'Entry into ABABO’s Triennio (First-Cycle), Biennio (Second-Cycle), and DM 1366 experimental doctoral programmes requires passing the published admission test alongside an upper-secondary diploma (for Trienni) or Bachelor’s/Triennio degree (for Bienni).',
          action: 'Verify your department’s test di ammissione call and diploma requirements on ababo.it',
        },
        {
          id: 'b1-italian-language-requirement',
          kind: 'confirm',
          title: 'Italian B1 proficiency assessment & non-EU language test',
          detail: 'ABABO publishes Italian language requirements (level B1 make-up exam and Italian-language test for non-EU international applicants; orientation enquiries: orientamento@ababo.it); verify official Italian non-EU pre-enrolment and visa procedures with Italian authorities.',
          action: 'Check ABABO’s B1 Italian language notices on ababo.it and official Italian non-EU pre-enrolment rules',
        },
      ]),
      ...from(ababoAbout, [
        {
          id: 'afam-academy-programmes-and-campus',
          kind: 'prepare',
          title: 'Confirm Bologna AFAM department & academic-diploma track',
          detail: 'Inaugurated in 1804 at its Bologna headquarters, ABABO operates as a state AFAM academy spanning First- and Second-Cycle academic diplomas alongside conservation/restoration and doctoral tracks; review your chosen department’s curriculum before registering.',
          action: 'Review ABABO’s academy overview and active department pathways on ababo.it',
        },
      ]),
    ],
  },

  // ── 6. Europe — Conservatorio di Musica G. B. Martini (Bologna, Italy) ────
  {
    id: 'conservatorio-di-musica-di-bologna-afam',
    collegeSlug: 'conservatorio-di-musica-di-bologna',
    university: 'Conservatorio di Musica Giovan Battista Martini di Bologna',
    name: 'AFAM First-Cycle (3-Yr Bachelor), Second-Cycle (2-Yr Master) & First-Level Master',
    region: 'europe',
    officialUrl: consboCatalogue,
    scope: 'State AFAM music conservatory programmes spanning 11 discipline groups at Piazza Rossini 2, Bologna.',
    intake: 'Academic Year (Nov–Oct)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(consboCatalogue, [
        {
          id: 'conservatory-degree-tier-and-disciplines',
          kind: 'prepare',
          title: 'AFAM degree tier across 11 music discipline groups',
          detail: 'Conservatorio di Musica G. B. Martini publishes ECTS course catalogues for First-Cycle 3-year Academic Degrees (Bachelor), Second-Cycle 2-year Academic Degrees (Master), and First-Level Master courses across 11 discipline groups (voice/musical theatre, music pedagogy, early music, applied music, ensemble, electronic music, jazz, winds, keyboards/percussion, strings, and theory/composition/conducting).',
          action: 'Review your instrument or discipline ECTS catalogue and entry tier on consbo.it',
        },
      ]),
      ...from(consboAbout, [
        {
          id: 'academic-calendar-and-bologna-campus',
          kind: 'confirm',
          title: 'November–October academic calendar & Piazza Rossini campus',
          detail: 'Located at Piazza Rossini 2 in Bologna (tel. +39 051 221483), the conservatory’s published academic calendar runs from early November through 31 October (2025/2026: 3 November 2025 – 31 October 2026); international applicants should confirm current-year audition dates, Italian readiness, and official Italian visa/pre-enrolment steps.',
          action: 'Confirm the active academic-year calendar and admissions schedule on consbo.it',
        },
      ]),
    ],
  },

  // ── 7. Canada — triOS College (Hamilton, Ontario) ─────────────────────────
  {
    id: 'trios-college-hamilton-career-diplomas',
    collegeSlug: 'trios-college-hamilton',
    university: 'triOS College',
    name: 'Career Diploma Programmes Across Six Faculties (Hamilton Campus)',
    region: 'canada',
    officialUrl: triosHam,
    scope: 'Private career-college diploma programmes across six study areas (Business, Education, Technology, Healthcare, Law, Supply Chain) offered on campus in downtown Hamilton and online/hybrid.',
    intake: 'Rolling intakes',
    reviewed: reviewedWave17a,
    rules: [
      ...from(triosHam, [
        {
          id: 'hamilton-campus-programs-and-funding',
          kind: 'confirm',
          title: 'Hamilton campus diploma areas, learning modes & financial-services check',
          detail: 'triOS College’s Hamilton campus (20 Hughson Street South, Suite 800, Hamilton, ON; tel. 905-528-8972) delivers career diplomas across Business, Education, Technology, Healthcare, Law, and Supply Chain with on-campus, hybrid, and online options; confirm diploma entry prerequisites, internship schedules, and current Financial Services/funding rules directly on trios.com.',
          action: 'Confirm your diploma prerequisites, internship availability and current funding options on trios.com',
        },
      ]),
      ...from(triosBus, [
        {
          id: 'international-intake-dli-pgwp-check',
          kind: 'confirm',
          title: 'Separate international intake & federal DLI/PGWP eligibility check',
          detail: 'triOS College separates domestic and international inquiry/admission forms; prospective international students must independently verify active Designated Learning Institution (DLI), study-permit, and Post-Graduation Work Permit (PGWP) eligibility for private career colleges on canada.ca.',
          action: 'Use the international intake form on trios.com and verify private-college DLI/PGWP rules on canada.ca',
        },
      ]),
    ],
  },

  // ── 8. USA — The University of Texas at San Antonio (San Antonio, Texas) ──
  {
    id: 'ut-san-antonio-undergraduate-and-health',
    collegeSlug: 'university-of-texas-at-san-antonio',
    university: 'The University of Texas at San Antonio',
    name: 'Academic-College Admissions & Health Science Center Schools',
    region: 'usa',
    officialUrl: utsaAdm,
    scope: 'Streamlined academic-college admissions across UT San Antonio’s applicant tracks plus separate school portals across its six Health Science Center schools.',
    intake: 'Fall / Spring / Summer (DPS 15 Jan)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(utsaAdm, [
        {
          id: 'utsa-streamlined-undergraduate-tracks',
          kind: 'confirm',
          title: 'Academic-college applicant tracks (Freshman, Transfer, Graduate, International)',
          detail: 'UT San Antonio’s academic colleges use a streamlined admission process with dedicated applicant pathways for Freshman, Transfer, Graduate, International, Returning, UT San Antonio Online, and Non-Degree candidates.',
          action: 'Select your applicant category and review required transcripts and deadlines on future.utsa.edu/admissions/',
        },
      ]),
      ...from(utsaDps, [
        {
          id: 'utsa-dps-15-january-cutoff',
          kind: 'confirm',
          title: '15 January admission cutoff for automatic Distinguished Presidential Scholarship',
          detail: 'Fall incoming freshmen seeking automatic Distinguished Presidential Scholarship consideration (and the non-resident tuition waiver at >= $1,000/yr for non-resident and international freshmen) must be admitted to UT San Antonio’s academic colleges by 15 January.',
          action: 'Confirm the 15 January Fall freshman admission cutoff and renewal rules on onestop.utsa.edu',
        },
      ]),
      ...from(uthAcad, [
        {
          id: 'health-science-center-six-schools',
          kind: 'confirm',
          title: 'Separate portals for UT Health San Antonio’s six health schools',
          detail: 'Professional and graduate health programmes — Long School of Medicine, School of Nursing, School of Dentistry, Graduate School of Biomedical Sciences, School of Health Professions, and Kate Marmion School of Public Health — maintain individual school prerequisites and deadlines on uthscsa.edu.',
          action: 'Check your target health school’s centralised or direct application portal on uthscsa.edu/academics',
        },
      ]),
    ],
  },

  // ── 9. USA — Texas A&M University–San Antonio (San Antonio, Texas) ────────
  {
    id: 'texas-am-san-antonio-undergraduate',
    collegeSlug: 'texas-a-and-m-university-san-antonio',
    university: 'Texas A&M University–San Antonio',
    name: 'Undergraduate First-Year & Transfer Admissions (ApplyTexas)',
    region: 'usa',
    officialUrl: tamusaAdm,
    scope: 'Undergraduate first-year and transfer degrees across the Colleges of Arts and Sciences, Business, and Education and Human Development (plus Graduate Studies) via ApplyTexas ($30 fee; documented waivers accepted).',
    intake: 'Fall / Spring / Summer',
    reviewed: reviewedWave17a,
    rules: [
      ...from(tamusaAdm, [
        {
          id: 'tamusa-applytexas-and-auto-admission',
          kind: 'confirm',
          title: 'ApplyTexas ($30 fee) & automatic top-35% / 3.0 GPA first-year entry',
          detail: 'First-year and transfer undergraduates file through ApplyTexas ($30 fee; documented waivers accepted). Accredited U.S. high school graduates in the upper 35% of their class or with >= 3.0/4.0 GPA qualify automatically without SAT/ACT; transfers with 30+ credits qualify automatically with >= 2.0/4.0 GPA.',
          action: 'Submit your ApplyTexas application and official transcripts via tamusa.edu/admissions/index.html',
        },
        {
          id: 'tamusa-international-and-psa-check',
          kind: 'confirm',
          title: 'International credential/English checks & PSA pathway rules',
          detail: 'International applicants must verify English proficiency, transcript evaluation, and F-1 documentation requirements directly on tamusa.edu; students offered Texas A&M System PSA must follow specific course and GPA rules.',
          action: 'Confirm international admission checklists or PSA guidelines on tamusa.edu/admissions/index.html',
        },
      ]),
    ],
  },

  // ── 10. USA — San Antonio College (San Antonio, Texas) ────────────────────
  {
    id: 'san-antonio-college-alamo-enrollment',
    collegeSlug: 'san-antonio-college',
    university: 'San Antonio College',
    name: 'Associate Degrees, Transfer Core & Workforce Certificates (Alamo)',
    region: 'usa',
    officialUrl: sacEnroll,
    scope: 'Open-access two-year public community college within the Alamo Colleges District offering 3- to 16-week in-person, Zoom, and AlamoONLINE sessions.',
    intake: '3- to 16-week terms (2026–27)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(sacEnroll, [
        {
          id: 'sac-free-goapplytexas-and-aces',
          kind: 'prepare',
          title: 'Free GoApplyTexas.org filing, coaching & ACES registration',
          detail: 'Domestic enrollment starts with a free application on GoApplyTexas.org, followed by Certified Enrollment Coaches, Certified Academic Advisors, and ACES course registration (ensure degree-credit term codes rather than CE/COM non-credit codes) ahead of 2026–2027 Payment Calendar deadlines.',
          action: 'Complete the free GoApplyTexas.org form and follow the ACES enrollment checklist on alamo.edu/sac',
        },
        {
          id: 'sac-international-f1-track',
          kind: 'confirm',
          title: 'Dedicated international student application & F-1 documentation',
          detail: 'International applicants must follow the separate international student application path linked on SAC’s enrollment checklist and confirm F-1 visa documentation and term payment deadlines before arrival.',
          action: 'Use the dedicated international enrollment link on alamo.edu/sac/admissions-aid/enrollment-checklists/',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Sapporo City University (Sapporo, Japan) ─────────
  {
    id: 'sapporo-city-university-design-nursing',
    collegeSlug: 'sapporo-city-university',
    university: 'Sapporo City University',
    name: 'School of Design, School of Nursing & Graduate Schools (Japanese)',
    region: 'east-southeast-asia',
    officialUrl: scuOrg,
    scope: 'Municipal public university corporation in Sapporo offering Japanese-taught Design (90/yr intake), Nursing (85/yr intake), Master’s/PhD, and Post-Graduate Nursing Specialised programmes.',
    intake: 'April academic year (Japan)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(scuOrg, [
        {
          id: 'scu-japanese-instruction-and-handbook',
          kind: 'confirm',
          title: 'Japanese-taught Design, Nursing, Graduate & Specialised curricula',
          detail: 'Sapporo City University delivers its School of Design (Geijutsu-no-Mori campus), School of Nursing (Soen campus), Graduate Schools of Design and Nursing (Master’s and Doctoral), and Post-Graduate Nursing Specialised Course (Public Health Nursing & Midwifery) in Japanese; confirm active faculty entrance-examination notices directly on scu.ac.jp.',
          action: 'Check the active academic-year entrance-examination notices and Japanese prerequisites on scu.ac.jp',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Sapporo Medical University (Sapporo, Japan) ──────
  {
    id: 'sapporo-medical-university-medicine-health',
    collegeSlug: 'sapporo-medical-university',
    university: 'Sapporo Medical University',
    name: '6-Year School of Medicine, School of Health Sciences & Graduate Schools',
    region: 'east-southeast-asia',
    officialUrl: sapmedAbout,
    scope: 'Hokkaido public medical university offering a 6-year School of Medicine, School of Health Sciences (Nursing, PT, OT), and Graduate Schools of Medicine and Health Sciences.',
    intake: 'April academic year (Japan)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(sapmedMed, [
        {
          id: 'sapmed-medicine-japanese-clinical',
          kind: 'confirm',
          title: '6-year Japanese-taught Medicine curriculum, clinical practicum & graduate schools',
          detail: 'Sapporo Medical University’s School of Medicine runs a 6-year Japanese-taught curriculum (Years 1–6 with clinical practicum and post-graduation clinical training) alongside the Graduate Schools of Medicine and Health Sciences; confirm official entrance-examination notices on web.sapmed.ac.jp.',
          action: 'Confirm the active Japanese entrance-examination handbook on web.sapmed.ac.jp before applying',
        },
      ]),
      ...from(sapmedAbout, [
        {
          id: 'sapmed-health-sciences-and-hospital',
          kind: 'confirm',
          title: 'School of Health Sciences, Ministry-designated University Hospital & licensure check',
          detail: 'Operating as a Hokkaido public university corporation with its Ministry-designated University Hospital in central Sapporo, Sapporo Medical University trains Medicine and Health Sciences (Nursing, Physical Therapy, Occupational Therapy) students; verify current selection notices and overseas licensing rules if planning practice outside Japan.',
          action: 'Verify exact department entrance dates and national licensure requirements on web.sapmed.ac.jp',
        },
      ]),
    ],
  },

  // ── 13. Russia & CIS — Bukhara State University (Bukhara, Uzbekistan) ─────
  {
    id: 'bukhara-state-university-ug-pg-phd',
    collegeSlug: 'bukhara-state-university',
    university: 'Bukhara State University',
    name: 'Bachelor’s, Master’s & 2027 Doctoral (daraja.ilmiy.uz) Admissions',
    region: 'russia',
    officialUrl: bsuAbout,
    scope: 'Multidisciplinary public university in Bukhara spanning two research institutes and seven faculties, taught primarily in Uzbek and Russian alongside foreign-language and joint international programmes.',
    intake: 'Annual state cycle / 2027 PhD',
    reviewed: reviewedWave17a,
    rules: [
      ...from(bsuAbout, [
        {
          id: 'bsu-national-and-doctoral-portals',
          kind: 'confirm',
          title: 'Uzbekistan state admission cycle & daraja.ilmiy.uz doctoral filing',
          detail: 'Domestic Bachelor’s and Master’s seats follow Uzbekistan’s national entrance testing and grant redistribution system, while 2027 doctoral candidates register and submit documents through daraja.ilmiy.uz.',
          action: 'Check active state admission dates on buxdu.uz and register doctoral applications on daraja.ilmiy.uz',
        },
        {
          id: 'bsu-international-cooperation-check',
          kind: 'confirm',
          title: 'International credential recognition & joint-degree language check',
          detail: 'International applicants pursuing regular or joint foreign-university degrees coordinate diploma verification, instruction language (Uzbek/Russian/foreign-language tracks), and student-visa steps with BSU’s Department of International Cooperation.',
          action: 'Verify degree language, recognition rules and visa procedures with BSU International Cooperation on buxdu.uz',
        },
      ]),
    ],
  },

  // ── 14. Russia & CIS — Bukhara State Pedagogical Institute (Uzbekistan) ───
  {
    id: 'bukhara-state-pedagogical-institute-degrees',
    collegeSlug: 'bukhara-state-pedagogical-institute',
    university: 'Bukhara State Pedagogical Institute',
    name: 'Pedagogical Bachelor’s, Master’s & 2027 PhD/DSc (OAK) Programmes',
    region: 'russia',
    officialUrl: buxdpiEn,
    scope: 'Public teacher-training institute in Bukhara covering six faculties across preschool/primary education, exact/natural sciences, languages, and physical culture.',
    intake: '2026/27 Grants / 2027 PhD-DSc',
    reviewed: reviewedWave17a,
    rules: [
      ...from(buxdpiEn, [
        {
          id: 'buxdpi-state-grants-and-oak-phd',
          kind: 'confirm',
          title: 'State entrance cycle, 2026/27 grants & 2027 OAK doctoral syllabi',
          detail: 'Bukhara State Pedagogical Institute allocates Bachelor’s and Master’s places under Uzbekistan’s state admission and 2026/2027 educational grant framework, and publishes 2027 Basic Doctoral (PhD) and Doctoral (DSc) entrance-exam syllabi aligned with OAK standards.',
          action: 'Verify current state admission dates, HEMIS procedures and 2027 PhD/DSc syllabi on buxdpi.uz/en/',
        },
        {
          id: 'buxdpi-international-registrar-check',
          kind: 'confirm',
          title: 'International diploma verification & instruction-language check',
          detail: 'International candidates coordinate Uzbek, Russian, or English-methodology course availability, foreign credential verification, and student registration through BuxDPI’s International Cooperation Department and Registrar’s Office.',
          action: 'Confirm language availability and international-student admission steps directly on buxdpi.uz/en/',
        },
      ]),
    ],
  },

  // ── 15. India — BIT Sindri (Dhanbad, Jharkhand) ───────────────────────────
  {
    id: 'bit-sindri-btech-mtech-phd',
    collegeSlug: 'bit-sindri',
    university: 'BIT Sindri',
    name: 'B.Tech (JCECEB), 3rd-Sem Lateral Entry, M.Tech & Ph.D. Engineering',
    region: 'india',
    officialUrl: bitProc,
    scope: 'Government of Jharkhand public engineering institute in Dhanbad spanning 10 engineering and 5 science/humanities departments.',
    intake: 'Academic Session 2026–27',
    reviewed: reviewedWave17a,
    rules: [
      ...from(bitProc, [
        {
          id: 'bit-sindri-jceceb-btech-and-le',
          kind: 'confirm',
          title: 'JCECE Board (Jharkhand) counselling for B.Tech & 10% diploma Lateral Entry',
          detail: 'All first-semester B.Tech seats and 10% third-semester diploma Lateral Entry seats at BIT Sindri are filled through Jharkhand Combined Entrance Competitive Examination Board (JCECEB) counselling; confirm domicile and category eligibility in the active JCECEB brochure.',
          action: 'Verify JCECEB counselling dates, domicile rules and seat allotment notices on bitsindri.ac.in',
        },
        {
          id: 'bit-sindri-mtech-phd-gate-stipend',
          kind: 'confirm',
          title: 'M.Tech / Ph.D.: 60% (55% SC/ST), GATE stipend priority & institute test',
          detail: 'M.Tech and Ph.D. (Engineering) candidates apply directly to BIT Sindri with 60% marks/CGPA (55% for SC/ST) and appear for the institute written test/interview; valid GATE holders receive priority for AICTE/Government stipends, with non-GATE seats filled per institute rules.',
          action: 'Confirm M.Tech/Ph.D. brochure deadlines, GATE scorecard requirements and fee notices on bitsindri.ac.in',
        },
      ]),
    ],
  },

  // ── 16. India — Binod Bihari Mahto Koyalanchal University (Dhanbad) ───────
  {
    id: 'bbmku-dhanbad-ug-pg-phd',
    collegeSlug: 'binod-bihari-mahto-koyalanchal-university',
    university: 'Binod Bihari Mahto Koyalanchal University',
    name: 'Postgraduate (28 Departments), Affiliated UG & Ph.D. Programmes',
    region: 'india',
    officialUrl: bbmkuAbout,
    scope: 'Public state university in Dhanbad (Gazette No. 216, 2017) spanning 28 PG departments and constituent/affiliated colleges across Dhanbad and Bokaro.',
    intake: 'Annual UG/PG/Ph.D. cycle',
    reviewed: reviewedWave17a,
    rules: [
      ...from(bbmkuSci, [
        {
          id: 'bbmku-pg-honours-prerequisites',
          kind: 'confirm',
          title: 'Subject-specific Honours prerequisites across PG Science departments',
          detail: 'BBMKU postgraduate Science departments (M.Sc. in Chemistry, Physics, Mathematics, Geology, Environmental Science & Disaster Management, Life Science, Botany, and Zoology) publish specific Honours-degree eligibility rules and seat capacities on bbmku.ac.in.',
          action: 'Verify your target postgraduate department’s Honours prerequisite and admission notice on bbmku.ac.in',
        },
        {
          id: 'bbmku-phd-net-or-entrance-test',
          kind: 'confirm',
          title: 'NET Qualified or Entrance Test Qualified requirement for Ph.D. tracks',
          detail: 'Published doctoral eligibility listings on BBMKU’s Faculty of Science page require candidates to be NET Qualified or Entrance Test Qualified under current university admission notifications.',
          action: 'Check the latest BBMKU Ph.D. Entrance Test and NET eligibility notifications on bbmku.ac.in',
        },
      ]),
      ...from(bbmkuAbout, [
        {
          id: 'bbmku-pg-departments-and-affiliated-colleges',
          kind: 'confirm',
          title: '28 PG departments plus constituent & affiliated colleges (Dhanbad/Bokaro)',
          detail: 'Established by Jharkhand Government Gazette Notification No. 216 (2017) with headquarters at Dhanbad, BBMKU spans 28 Postgraduate Departments alongside constituent, affiliated, B.Ed., Nursing, Law, Medical, and Pharmacy colleges across Dhanbad and Bokaro; confirm active UG/PG admission and Chancellor Portal notices on bbmku.ac.in.',
          action: 'Check active UG/PG and Chancellor Portal admission notices on bbmku.ac.in',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ — The Australian National University (Canberra) ────
  {
    id: 'anu-undergraduate-and-postgraduate',
    collegeSlug: 'australian-national-university',
    university: 'Australian National University',
    name: 'Undergraduate (UAC / Direct) & International UG/PG Applications',
    region: 'australia-nz',
    officialUrl: anuIntl,
    scope: 'Single and Flexible Double Degrees (undergraduate) and postgraduate coursework programmes at ANU in Canberra across Semester 1 and Semester 2.',
    intake: 'Semester 1 & Semester 2',
    reviewed: reviewedWave17a,
    rules: [
      ...from(anuDom, [
        {
          id: 'anu-domestic-uac-and-direct-routes',
          kind: 'confirm',
          title: 'Domestic undergraduate entry via UAC or ANU Direct Application',
          detail: 'Domestic undergraduate applicants apply through the Universities Admissions Centre (UAC, rolling offer rounds throughout the year) or ANU’s direct application window when open, across 50 single degrees and 600+ Flexible Double Degree combinations.',
          action: 'Check active UAC offer rounds and ANU domestic direct-application windows on study.anu.edu.au',
        },
      ]),
      ...from(anuIntl, [
        {
          id: 'anu-international-portal-aud-150',
          kind: 'prepare',
          title: 'International online portal (up to 3 preferences, AUD 150 fee)',
          detail: 'International undergraduate and postgraduate applicants apply through ANU’s online portal for up to three ranked program preferences and pay a published AUD 150 application fee upon submission; confirm English and entry-rank thresholds in the ANU Programs and Courses catalogue.',
          action: 'List up to three preferences and verify entry ranks, English rules and AUD 150 fee on study.anu.edu.au',
        },
      ]),
    ],
  },

  // ── 18. Middle East — Qatar University (Doha, Qatar) ──────────────────────
  {
    id: 'qatar-university-undergraduate-admissions',
    collegeSlug: 'qatar-university',
    university: 'Qatar University',
    name: 'Undergraduate Admissions & Foundation Program (Doha, Qatar)',
    region: 'middle-east',
    officialUrl: quApply,
    scope: 'First-year Fall and Spring undergraduate admissions across Qatar University’s academic colleges (QR 200 non-refundable online application fee).',
    intake: 'Fall & Spring (to Spring 2027)',
    reviewed: reviewedWave17a,
    rules: [
      ...from(quReqs, [
        {
          id: 'qu-12-year-schooling-and-tracks',
          kind: 'confirm',
          title: '12 years of certified schooling & curriculum-specific minimums',
          detail: 'All first-year applicants must complete at least 12 years of certified formal education: GPA systems require >= 2.00/4.00 (C); British systems require >= 5 IGCSE/O-Level passes (E/3) plus 2 A-Level/AS-Level subjects (E+); IB applicants require the full IB Diploma with >= 2 HL subjects. Meeting minimums does not guarantee admission.',
          action: 'Check your exact curriculum track and college percentage threshold on qu.edu.qa before applying',
        },
      ]),
      ...from(quUg, [
        {
          id: 'qu-college-thresholds-and-tests',
          kind: 'confirm',
          title: 'College percentage floors (70%–85%) & English/Maths test scores',
          detail: 'Published requirements through Spring 2027 set minimum high-school floors at 70% for Arts & Sciences, Business & Economics, Education, Engineering, Law, Sport Sciences, Health Sciences, and Nursing, 80% for Pharmacy, and 85% for Medicine; Health Sciences, Nursing, and Pharmacy require IELTS >= 5.5 / TOEFL iBT >= 61 plus SAT 530 / ACT >= 21 / QUPLACER Math 200.',
          action: 'Confirm college-specific high-school percentages, English/Maths test scores and Foundation rules on qu.edu.qa',
        },
      ]),
      ...from(quApply, [
        {
          id: 'qu-online-qr200-and-intl-documents',
          kind: 'prepare',
          title: 'Online application (QR 200 fee), attested transcripts & visa/scholarship link',
          detail: 'Applicants submit the QU online application with passport/Qatar ID copy and non-refundable QR 200 electronic fee; international applicants must submit attested transcripts before deadline and file either a QU student-visa application or QU scholarship application for their file to be considered.',
          action: 'Pay the QR 200 fee online and file attested transcripts plus student-visa or scholarship forms on qu.edu.qa',
        },
      ]),
    ],
  },
];
