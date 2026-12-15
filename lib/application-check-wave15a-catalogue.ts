// Wave 15A expansion — reviewed programme eligibility profiles for all 13 Wave 14B institutions
// plus Flinders University (Australia & NZ) and Ajman University (Middle East) for 9/9 peer-destination parity (15 routes total).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave15a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const gccCao = 'https://www.griffith.ie/admissions/cao-hub';
const gccFees = 'https://www.griffith.ie/admissions/fees/non-eu-tuition-fees';
const oiartAdm = 'https://www.oiart.org/admissions/admission-requirements';
const oiartIntl = 'https://www.oiart.org/admissions/international-students-2024';
const yrgoAbout = 'https://www.yrgo.se/om-yrgo/';
const yrgoProg = 'https://www.yrgo.se/program/';
const fontysApply = 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm';
const fontysEng = 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm';
const daeBa = 'https://www.designacademy.nl/page/5687/bachelor-admissions-how-to-apply';
const daeMa = 'https://www.designacademy.nl/page/5690/master-admissions-how-to-apply';
const csccAdm = 'https://www.cscc.edu/admissions/';
const csccF1 = 'https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml';
const franklinAdm = 'https://www.franklin.edu/admissions';
const franklinIntl = 'https://www.franklin.edu/admissions/international-students';
const flindersApply = 'https://www.flinders.edu.au/study/apply';
const flindersFees = 'https://www.flinders.edu.au/international/apply/fees';
const ajmanFees = 'https://www.ajman.ac.ae/en/admissions/undergraduate/tuition-fees';
const ajmanAid = 'https://www.ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid';
const fukuokaAbout = 'https://www.fukuoka-u.ac.jp/english/overview/';
const fukuokaFac = 'https://www.fukuoka-u.ac.jp/english/undergraduate/';
const nakamuraAdm = 'https://www.nakamura-u.ac.jp/admission/';
const vvsuAdm = 'https://www.vvsu.ru/admission/';
const vvsuStruct = 'https://www.vvsu.ru/sveden/struct/';
const psmuCommon = 'https://tgmu.ru/sveden/common/';
const psmuStruct = 'https://tgmu.ru/sveden/struct/';
const iiitlBtech = 'https://iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/';
const iiitlMba = 'https://iiitl.ac.in/index.php/mbadigital-business/';
const luDean = 'https://www.lkouniv.ac.in/en/page/dean-admissions';
const luUg = 'https://www.lkouniv.ac.in/en/page/undergraduate-program';

export const WAVE15A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Griffith College Cork (Cork, Ireland) ───────────────
  {
    id: 'griffith-college-cork-undergraduate-cao-and-direct',
    collegeSlug: 'griffith-college-cork',
    university: 'Griffith College Cork',
    name: 'QQI-Validated Undergraduate & Postgraduate Programmes (Cork Campus)',
    region: 'uk-ireland',
    officialUrl: gccCao,
    scope: 'Full-time QQI-accredited Level 6/7/8 undergraduate degrees via CAO or direct international entry and postgraduate degrees at Griffith College’s Cork campus.',
    intake: 'September 2027 (CAO / Direct)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(gccCao, [
        {
          id: 'cao-leaving-cert-or-direct-advanced-entry',
          kind: 'confirm',
          title: 'Irish Leaving Certificate (CAO) or equivalent secondary qualification',
          detail: 'Irish and EU applicants apply for full-time undergraduate courses through the Central Applications Office (CAO), while direct entry applies to postgraduate, part-time and international applicants.',
          action: 'Check the CAO course code, Leaving Certificate entry band or direct application link on griffith.ie/admissions/cao-hub',
        },
      ]),
      ...from(gccFees, [
        {
          id: 'fee-status-and-immigration-stamp-2-check',
          kind: 'confirm',
          title: 'Fee status (Irish/EU vs Non-EU) and Stamp 2 immigration support',
          detail: 'Griffith College assigns Non-EU fee status to non-EU passport holders requiring Irish Immigration Service Delivery Stamp 2/2A support, while EU applicants living abroad apply through the International Office.',
          action: 'Verify your fee-status category and published bursary rules on griffith.ie/admissions/fees/non-eu-tuition-fees',
        },
      ]),
    ],
  },

  // ── 2. Canada — Ontario Institute of Audio Recording Technology (London, ON)
  {
    id: 'oiart-london-audio-recording-diploma',
    collegeSlug: 'oiart-london',
    university: 'Ontario Institute of Audio Recording Technology (OIART)',
    name: 'Audio Recording Technology Diploma (11-Month Full-Time, 68-Seat Cohort)',
    region: 'canada',
    officialUrl: oiartAdm,
    scope: 'Intensive 11-month hands-on Audio Recording Technology diploma delivered in small cohorts (68 seats per year) at 502 Newbold Street in London, Ontario.',
    intake: 'Annual 68-seat intake (15 Jul docs)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(oiartAdm, [
        {
          id: 'high-school-diploma-english-and-july-15-docs',
          kind: 'confirm',
          title: 'High school diploma or equivalent, English proof and 15 July final docs',
          detail: 'OIART admits up to 68 students per year with a high school diploma or equivalent (or post-secondary experience); current high schoolers submit final graduation proof by 15 July, and non-native English speakers submit TOEFL, PTE Academic or Cambridge EFL.',
          action: 'Check seat availability, transcript steps and English rules on oiart.org/admissions/admission-requirements',
        },
      ]),
      ...from(oiartIntl, [
        {
          id: 'international-intake-pause-status-check',
          kind: 'confirm',
          title: 'Temporary international intake pause and IRCC status verification',
          detail: 'OIART currently posts a notice stating it is temporarily unable to accept international student applications under Canadian/Ontario rules for private educational institutions; verify reopening status and canada.ca IRCC rules before acting.',
          action: 'Confirm current international application eligibility on oiart.org/admissions/international-students-2024',
        },
      ]),
    ],
  },

  // ── 3. Europe — Yrgo Higher Vocational Education (Gothenburg, Sweden) ─────
  {
    id: 'yrgo-gothenburg-higher-vocational-programmes',
    collegeSlug: 'yrgo-gothenburg',
    university: 'Yrgo, Higher Vocational Education Gothenburg',
    name: 'Higher Vocational Education (Yrkeshögskola) Programmes (Gothenburg)',
    region: 'europe',
    officialUrl: yrgoProg,
    scope: 'Municipal Swedish Higher Vocational Education (Yrkeshögskola) programmes run by the City of Gothenburg across tech, design, media, construction, health and business.',
    intake: 'Autumn 2027 (Annual cycle)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(yrgoProg, [
        {
          id: 'programme-specific-upper-secondary-prerequisites',
          kind: 'confirm',
          title: 'Upper-secondary eligibility plus programme-specific prerequisites',
          detail: 'Each Yrgo Yrkeshögskola programme publishes its own basic upper-secondary eligibility, course prerequisites, and any work-sample or aptitude test requirements in Swedish.',
          action: 'Open your exact programme page on yrgo.se/program/ to confirm entry subjects and selection tests',
        },
      ]),
      ...from(yrgoAbout, [
        {
          id: 'swedish-language-and-municipal-study-rules',
          kind: 'confirm',
          title: 'Swedish-medium instruction and residence eligibility verification',
          detail: 'Yrgo programmes operate within Sweden’s municipal Yrkeshögskola system under Göteborgs Stad, primarily in Swedish; non-EU applicants must confirm residency eligibility before applying.',
          action: 'Review programme delivery details on yrgo.se/om-yrgo/ and verify current Swedish residency rules officially',
        },
      ]),
    ],
  },

  // ── 4. Europe — Fontys University of Applied Sciences (Eindhoven, NL) ─────
  {
    id: 'fontys-eindhoven-english-taught-bachelors-studielink',
    collegeSlug: 'fontys-university-of-applied-sciences',
    university: 'Fontys University of Applied Sciences',
    name: 'English-Taught HBO Bachelor’s & Master’s Programmes (Eindhoven / Tilburg / Venlo)',
    region: 'europe',
    officialUrl: fontysApply,
    scope: 'English-taught Dutch University of Applied Sciences (HBO) degrees in ICT, Engineering, Business, Logistics, Arts and Health submitted via Studielink and Fontys’s email document upload.',
    intake: 'September 2027 (Studielink)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(fontysApply, [
        {
          id: 'studielink-and-post-application-documents',
          kind: 'confirm',
          title: 'Studielink registration, email document upload and secondary diploma',
          detail: 'Applicants submit their programme choice in Studielink, then upload requested diplomas and documents via the follow-up email instructions from Fontys, checking earlier cutoffs for visa-required non-EEA students.',
          action: 'Confirm Studielink steps and visa-category deadlines on fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm',
        },
      ]),
      ...from(fontysEng, [
        {
          id: 'authorised-test-centre-english-certificate',
          kind: 'confirm',
          title: 'Authorised test-centre English score (unless diploma-exempt)',
          detail: 'Fontys accepts six authorised test-centre English certificates (IELTS, TOEFL iBT, TOEIC, Cambridge, LanguageCert Academic and Pearson PTE Academic) within two years (Cambridge has no two-year cap), unless exempt by diploma.',
          action: 'Match your exact score and exemption status on fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm',
        },
      ]),
    ],
  },

  // ── 5. Europe — Design Academy Eindhoven (Eindhoven, Netherlands) ─────────
  {
    id: 'design-academy-eindhoven-bachelor-master-portfolio',
    collegeSlug: 'design-academy-eindhoven',
    university: 'Design Academy Eindhoven',
    name: 'BA Design & MA Design Programmes (Portfolio & Interview Selection)',
    region: 'europe',
    officialUrl: daeBa,
    scope: 'English-taught Bachelor (4-year) and Master (2-year Contextual, Social, Information, Geo-Design & Critical Inquiry Lab) degrees in Eindhoven.',
    intake: 'September 2027 (Studielink + DAE)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(daeBa, [
        {
          id: 'bachelor-studielink-osiris-portfolio-interview',
          kind: 'confirm',
          title: 'Studielink + Osiris form, portfolio (Home Assignments + 3D works) & interview',
          detail: 'BA applicants need HAVO, VWO, MBO-4 or equivalent (or 21+ HBO test), create Studielink and Osiris accounts, upload a portfolio of Home Assignments plus 3D works, and complete a 15-minute online interview.',
          action: 'Check the exact BA application rounds and portfolio brief on designacademy.nl/page/5687/bachelor-admissions-how-to-apply',
        },
      ]),
      ...from(daeMa, [
        {
          id: 'master-osiris-dossier-interview-and-english',
          kind: 'confirm',
          title: 'Bachelor’s degree, Osiris dossier (portfolio, video, CV, portrait) & English',
          detail: 'MA applicants need a Bachelor’s degree or equivalent, submit an Osiris dossier (motivation letter, single-document portfolio, 1-minute MP4 video, CV and digital portrait) with English proof, and attend an MS Teams interview if shortlisted.',
          action: 'Verify Master’s department rounds and English proof rules on designacademy.nl/page/5690/master-admissions-how-to-apply',
        },
      ]),
    ],
  },

  // ── 6. USA — Columbus State Community College (Columbus, Ohio) ────────────
  {
    id: 'columbus-state-community-college-associate-and-f1',
    collegeSlug: 'columbus-state-community-college',
    university: 'Columbus State Community College',
    name: 'Associate Degrees, Transfer Pathways & F-1 International Entry (Columbus, OH)',
    region: 'usa',
    officialUrl: csccAdm,
    scope: 'Open-admission public two-year Associate of Arts, Associate of Science and Applied Science degrees in Columbus, Ohio for domestic and F-1 international students.',
    intake: 'Autumn / Spring / Summer 2027',
    reviewed: reviewedWave15a,
    rules: [
      ...from(csccAdm, [
        {
          id: 'open-admission-application-and-placement',
          kind: 'confirm',
          title: 'Online application, high school/GED transcripts and course placement',
          detail: 'Domestic applicants submit the free online application and official high school, GED or prior college transcripts, completing English and mathematics placement before registering for classes.',
          action: 'Follow your applicant-type checklist (first-year, transfer or CCP) on cscc.edu/admissions/',
        },
      ]),
      ...from(csccF1, [
        {
          id: 'f1-i20-financial-docs-and-approved-tests',
          kind: 'confirm',
          title: 'F-1 Form I-20 financial documentation and approved English/SAT/ACT scores',
          detail: 'Prospective F-1 students (associate degrees only; Autumn/Spring — no Summer I-20s) must submit secondary transcripts, financial sponsorship proof for Form I-20 issuance and approved placement or English scores (IELTS, TOEFL, SAT or ACT) before term deadlines.',
          action: 'Verify F-1 deadlines and exact score minimums on cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml',
        },
      ]),
    ],
  },

  // ── 7. USA — Franklin University (Columbus, Ohio) ─────────────────────────
  {
    id: 'franklin-university-transfer-undergrad-and-grad',
    collegeSlug: 'franklin-university',
    university: 'Franklin University',
    name: 'Associate, Bachelor’s, No-GMAT/GRE Master’s & Applied Doctoral Degrees',
    region: 'usa',
    officialUrl: franklinAdm,
    scope: 'Private nonprofit transfer-friendly undergraduate, graduate and three-year doctoral degrees offered in downtown Columbus, Ohio and 100% online.',
    intake: 'Fall / Spring / Summer 2027',
    reviewed: reviewedWave15a,
    rules: [
      ...from(franklinAdm, [
        {
          id: 'level-specific-transcript-and-gpa-rules',
          kind: 'confirm',
          title: 'Official transcripts (no GMAT/GRE for Master’s; 3.0 GPA for Doctoral)',
          detail: 'Franklin reviews official high school/GED and prior college transcripts for undergraduate entry, requires no GMAT, GRE or essay for Master’s degrees, and sets a 3.0 GPA benchmark for essay-free Doctoral entry.',
          action: 'Confirm exact level requirements and upcoming term start dates on franklin.edu/admissions',
        },
      ]),
      ...from(franklinIntl, [
        {
          id: 'international-english-levels-and-f1-grad-rule',
          kind: 'confirm',
          title: 'Six approved English tests (UG vs Grad–Doctoral bars) & F-1 graduate rule',
          detail: 'International students submit scores under two years old (IELTS 5.5 UG / 6.0 Grad–Doc; TOEFL iBT 75 UG / 79 Grad–Doc; PTE 53/57; DET 100/105; ACCUPLACER ESL; or Cambridge); F-1 admission is currently offered at graduate level only.',
          action: 'Check level-specific score tables, NACES evaluation and F-1 deadlines on franklin.edu/admissions/international-students',
        },
      ]),
    ],
  },

  // ── 8. Australia & New Zealand — Flinders University (Adelaide, SA) ───────
  {
    id: 'flinders-university-undergraduate-satac-and-international',
    collegeSlug: 'flinders-university',
    university: 'Flinders University',
    name: 'Undergraduate Coursework Degrees (Bedford Park, City & Tonsley, Adelaide)',
    region: 'australia-nz',
    officialUrl: flindersApply,
    scope: 'Full-time undergraduate coursework degrees in Business, Engineering, IT, Science, Health and Humanities across Flinders University’s Adelaide campuses.',
    intake: 'March / July 2027 (SATAC / Direct)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(flindersApply, [
        {
          id: 'satac-sace-atar-or-international-entry',
          kind: 'confirm',
          title: 'Domestic SATAC/SACE ATAR rank or international direct application',
          detail: 'Domestic school leavers apply through SATAC using SACE/NTCET or interstate Year 12 ATAR ranks and subject prerequisites, while international applicants apply directly or via an authorised agent.',
          action: 'Confirm your domestic SATAC or international application pathway on flinders.edu.au/study/apply',
        },
      ]),
      ...from(flindersFees, [
        {
          id: 'commencing-year-fee-schedule-and-combined-degree-rules',
          kind: 'confirm',
          title: 'Approved commencing-year fee schedule and English/visa readiness',
          detail: 'International commencing students must confirm their course’s approved annual tuition schedule (combined and double degrees carry component rates), English prerequisites and Subclass 500 visa rules.',
          action: 'Review commencing international fee rules and course pages on flinders.edu.au/international/apply/fees',
        },
      ]),
    ],
  },

  // ── 9. Middle East — Ajman University (Ajman, UAE) ────────────────────────
  {
    id: 'ajman-university-undergraduate-degrees-uae',
    collegeSlug: 'ajman-university',
    university: 'Ajman University',
    name: 'Undergraduate Bachelor’s Programmes (Engineering, Business, Medicine, Law & IT)',
    region: 'middle-east',
    officialUrl: ajmanFees,
    scope: 'CAA-accredited undergraduate degrees across Ajman University’s colleges in Ajman, UAE for UAE nationals, UAE residents and international students.',
    intake: 'Fall / Spring 2026–2027',
    reviewed: reviewedWave15a,
    rules: [
      ...from(ajmanFees, [
        {
          id: 'high-school-equivalency-and-college-criteria',
          kind: 'confirm',
          title: 'Secondary school certificate, UAE equivalency and college entry minimums',
          detail: 'Undergraduate applicants must meet college-specific high school percentage minimums (higher bars apply to Medicine, Dentistry and Pharmacy) and complete UAE Ministry of Education certificate equivalency where required.',
          action: 'Review undergraduate admission policies and the 2026–2027 catalog on ajman.ac.ae/en/admissions/undergraduate/tuition-fees',
        },
      ]),
      ...from(ajmanAid, [
        {
          id: 'osfa-scholarship-and-ors-request-check',
          kind: 'confirm',
          title: 'OSFA high school discounts, previous-semester GPA & CGPA rules',
          detail: 'First-semester high school discounts (90%+/95%+/99%+) are non-transferable; continuing College Honor tiers depend on previous-semester GPA (3.60–4.00 on 15+ earned credits), while other OSFA categorical discounts enforce CGPA minimums.',
          action: 'Check exact scholarship rules and e-request procedures on ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — Fukuoka University (Fukuoka, Japan) ──────────────
  {
    id: 'fukuoka-university-undergraduate-nine-faculties',
    collegeSlug: 'fukuoka-university',
    university: 'Fukuoka University',
    name: 'Undergraduate Programmes Across 9 Faculties / 31 Departments (Nanakuma Campus)',
    region: 'east-southeast-asia',
    officialUrl: fukuokaFac,
    scope: 'Four-year (and six-year Medicine/Pharmacy) undergraduate programmes across Humanities, Law, Economics, Commerce, Science, Engineering, Medicine, Pharmaceutical Sciences and Sports & Health Science.',
    intake: 'April 2027 (Japanese academic year)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(fukuokaFac, [
        {
          id: 'faculty-selection-and-japanese-instruction-check',
          kind: 'confirm',
          title: 'Faculty-specific entrance screening and Japanese-medium readiness',
          detail: 'Fukuoka University delivers undergraduate curricula across 9 faculties and 31 departments primarily in Japanese, with each faculty setting its own entrance examination subjects and schedule.',
          action: 'Inspect your target faculty and department structure on fukuoka-u.ac.jp/english/undergraduate/',
        },
      ]),
      ...from(fukuokaAbout, [
        {
          id: 'academic-calendar-and-student-visa-timeline',
          kind: 'confirm',
          title: 'April intake timeline and Japanese Certificate of Eligibility (CoE)',
          detail: 'International applicants seeking degree admission must confirm the exact official Japanese admissions guideline for their faculty and allow lead time for CoE and Japanese Student Visa processing.',
          action: 'Review institutional overview and international admissions contacts on fukuoka-u.ac.jp/english/overview/',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Nakamura Gakuen University (Fukuoka, Japan) ──────
  {
    id: 'nakamura-gakuen-university-undergrad-and-junior-college',
    collegeSlug: 'nakamura-gakuen-university',
    university: 'Nakamura Gakuen University',
    name: 'Undergraduate (Nutritional Sciences, Education, Distribution Science) & Junior College',
    region: 'east-southeast-asia',
    officialUrl: nakamuraAdm,
    scope: 'Japanese-taught Bachelor’s degrees (Nutritional Sciences, Education, Distribution Science), Graduate School and two-year Junior College tracks in Jonan-ku, Fukuoka.',
    intake: 'April 2027 (Annual screening)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(nakamuraAdm, [
        {
          id: 'screening-category-and-japanese-guideline-check',
          kind: 'confirm',
          title: 'Published screening track (Comprehensive, Recommendation, General, Adult/Transfer or Graduate)',
          detail: 'Nakamura Gakuen University publishes Japanese-language admissions guidelines (入試要項) for Comprehensive Selection, School Recommendation, General Selection, Adult/Transfer, Junior College and Graduate School Autumn screenings; international applicants verify eligibility in the official booklets.',
          action: 'Check your exact screening schedule and application booklet on nakamura-u.ac.jp/admission/',
        },
      ]),
    ],
  },

  // ── 12. Russia & CIS — Vladivostok State University (Vladivostok, Russia) ─
  {
    id: 'vladivostok-state-university-bakalavriat-and-prep',
    collegeSlug: 'vladivostok-state-university',
    university: 'Vladivostok State University (VVSU)',
    name: 'Bakalavriat, Spetsialitet, Magistratura & Russian Preparatory Faculty',
    region: 'russia',
    officialUrl: vvsuAdm,
    scope: 'Russian-taught federal state higher education and secondary vocational programmes across VVSU’s institutes at 41 Gogolya Street in Vladivostok.',
    intake: 'September 2027 (Summer admission)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(vvsuAdm, [
        {
          id: 'ege-or-internal-entrance-exam-and-prep-track',
          kind: 'confirm',
          title: 'Russian EGE scores (domestic) or university entrance / Preparatory Faculty',
          detail: 'Domestic Bakalavriat/Spetsialitet applicants apply with Unified State Examination (EGE) scores (or SPO routes), while foreign applicants take university entrance assessments or start via the Preparatory Faculty.',
          action: 'Verify current application dates, seat quotas and contract procedures on vvsu.ru/admission/',
        },
      ]),
      ...from(vvsuStruct, [
        {
          id: 'institute-programme-and-russian-language-check',
          kind: 'confirm',
          title: 'Target VVSU institute selection and TORFL / Russian readiness',
          detail: 'Verify which VVSU academic institute hosts your exact degree code and confirm Russian language certification (such as TORFL or preparatory-faculty completion) plus Russian student visa requirements.',
          action: 'Confirm hosting institute and department details on vvsu.ru/sveden/struct/',
        },
      ]),
    ],
  },

  // ── 13. Russia & CIS — Pacific State Medical University (Vladivostok, RU) ─
  {
    id: 'pacific-state-medical-university-specialist-healthcare',
    collegeSlug: 'pacific-state-medical-university',
    university: 'Pacific State Medical University (PSMU)',
    name: 'Specialist Healthcare Degrees & Ordinatura Clinical Residency (Vladivostok)',
    region: 'russia',
    officialUrl: psmuCommon,
    scope: 'Ministry of Health of the Russian Federation federal medical university degrees in General Medicine, Pediatrics, Clinical Psychology and Ordinatura residencies.',
    intake: 'September 2027 (Annual intake)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(psmuStruct, [
        {
          id: 'faculty-selection-and-science-entrance-check',
          kind: 'confirm',
          title: 'EGE science subjects (domestic) or internal chemistry/biology screening',
          detail: 'Domestic Specialist applicants compete via EGE scores in Russian Language, Chemistry and Biology (per federal rules), while international applicants complete university entrance screening and Russian readiness checks.',
          action: 'Check clinical faculties and admission units on tgmu.ru/sveden/struct/ and verify annual intake rules',
        },
      ]),
      ...from(psmuCommon, [
        {
          id: 'home-country-medical-licensing-verification',
          kind: 'confirm',
          title: 'Home-country medical regulator recognition (e.g. NMC FMGL / WDOMS)',
          detail: 'International medical students planning to practise outside Russia must verify medium-of-instruction, clinical-internship and licensing eligibility with their home medical regulator before enrolling.',
          action: 'Confirm official federal disclosures on tgmu.ru/sveden/common/ and check your home country’s medical licensing authority',
        },
      ]),
    ],
  },

  // ── 14. India — IIIT Lucknow (Lucknow, Uttar Pradesh) ─────────────────────
  {
    id: 'iiit-lucknow-btech-josaa-and-mba-cuet-pg',
    collegeSlug: 'iiit-lucknow',
    university: 'IIIT Lucknow',
    name: 'B.Tech (IT/CS/CSB/CSAI via JoSAA–CSAB) & MBA Digital Business (CUET-PG)',
    region: 'india',
    officialUrl: iiitlBtech,
    scope: 'Institute of National Importance (PPP) undergraduate engineering degrees via JEE Main + JoSAA/CSAB and postgraduate M.Tech (GATE/CCMT), M.Sc. and MBA Digital Business.',
    intake: 'August 2027 (JoSAA / CCMT / CUET-PG)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(iiitlBtech, [
        {
          id: 'jee-main-and-josaa-csab-btech-counselling',
          kind: 'confirm',
          title: 'JEE Main rank and central JoSAA / CSAB seat allotment (B.Tech)',
          detail: 'All four B.Tech programmes (IT, CS, CSB and CSAI) at IIIT Lucknow admit through JEE Main scores and centralized JoSAA / CSAB counselling; there is no direct institute-level B.Tech admission.',
          action: 'Verify B.Tech branch seat matrix and JoSAA/CSAB reporting instructions on iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/',
        },
      ]),
      ...from(iiitlMba, [
        {
          id: 'cuet-pg-and-50-percent-mba-eligibility',
          kind: 'confirm',
          title: 'CUET-PG score and 50% academic floor (MBA Digital Business)',
          detail: 'MBA (Digital Business) shortlists through CUET-PG and requires at least 50% aggregate marks in Graduation as well as Class X and Class XII (5% relaxation for SC/ST/PwD candidates).',
          action: 'Confirm CUET-PG paper codes and MBA shortlisting criteria on iiitl.ac.in/index.php/mbadigital-business/',
        },
      ]),
    ],
  },

  // ── 15. India — University of Lucknow (Lucknow, Uttar Pradesh) ────────────
  {
    id: 'university-of-lucknow-lurn-ug-pg-admissions',
    collegeSlug: 'university-of-lucknow',
    university: 'University of Lucknow',
    name: 'Undergraduate, Postgraduate, Law, Management & International Streams (LURN)',
    region: 'india',
    officialUrl: luDean,
    scope: 'State university degree programmes across Arts, Commerce, Science, Law, Education, Engineering & Technology, Fine Arts and Management through LURN registration.',
    intake: 'July–August 2027 (LURN cycle)',
    reviewed: reviewedWave15a,
    rules: [
      ...from(luDean, [
        {
          id: 'mandatory-lurn-registration-before-application',
          kind: 'confirm',
          title: 'Mandatory Lucknow University Registration Number (LURN / LURNS)',
          detail: 'Prospective domestic UG, PG, professional (BBA/BCA/MBA/MTTM/LLB/LLM/B.Tech/B.Pharm/MCA) and Ph.D. applicants must first generate a LURN on lkouniv.ac.in before completing the programme application.',
          action: 'Start LURN registration and check programme brochures on lkouniv.ac.in/en/page/dean-admissions',
        },
      ]),
      ...from(luUg, [
        {
          id: 'international-and-nri-application-stream-check',
          kind: 'confirm',
          title: 'Separate International Student and NRI / NRI-Sponsored application portals',
          detail: 'Foreign nationals and NRI / NRI-sponsored applicants follow dedicated online application forms published by the Dean of Admissions alongside qualifying-examination equivalency checks.',
          action: 'Verify programme eligibility and international/NRI form links on lkouniv.ac.in/en/page/undergraduate-program',
        },
      ]),
    ],
  },
];
