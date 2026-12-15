// Wave 28A expansion — reviewed programme eligibility profiles for all 16 Wave 27B institutions
// plus Karolinska Institutet (Europe), University of Calgary (Canada), University of Canberra (Australia & NZ),
// Amity University Dubai (Middle East), and Tomsk State University (Russia & CIS) for 9/9 destination parity
// (21 net-new routes total: 445 -> 466 routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-15.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave28a = '2026-12-15';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

// Wave 27B (16 institutions — QA-verified live HTTP 200 official URLs from wave28a-consolidated-provenance.json)
const uwtsdApply = 'https://www.uwtsd.ac.uk/study/how-apply';
const uwtsdPg = 'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce';
const gcsHeApply = 'https://www.gcs.ac.uk/higher-education/apply';
const gcsIntlApply = 'https://www.gcs.ac.uk/international/how-apply';
const metroFirstYear = 'https://www.metrostate.edu/apply/get-started/first-year-students';
const metroIntl = 'https://www.metrostate.edu/apply/get-started/international';
const spcApply = 'https://www.saintpaul.edu/admissions/apply/';
const spcType = 'https://www.saintpaul.edu/admissions/type-of-student/';
const uamsPh = 'https://publichealth.uams.edu/admissions/';
const uamsGrad = 'https://gradschool.uams.edu/prospective-students';
const uamsMed = 'https://medicine.uams.edu/admissions/';
const clintonAdm = 'https://clintonschool.uasys.edu/admissions/';
const clintonFaq = 'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/';
const nutnStu = 'https://www.nutn.edu.tw/en/student2.html';
const nutnTeach = 'https://www.nutn.edu.tw/en/teaching.html';
const stustAdm = 'https://www.stust.edu.tw/en/admission';
const stustFaq = 'https://www.stust.edu.tw/en/faq';
const mjuContact = 'https://www.mju.ac.th/en/contact.html';
const mjuOrg = 'https://www.mju.ac.th/en/organization.html';
const rmutlSchol = 'https://en.rmutl.ac.th/scholarship2025/';
const rmutlStruct = 'https://en.rmutl.ac.th/structure/';
const gmuPhd = 'https://www.gmuniversity.ac.in/phd-admission-2025-26.php';
const gmuProgs = 'https://www.gmuniversity.ac.in/programme-offered.php';
const vssutAdm = 'https://www.vssut.ac.in/admission.php';
const ntruhsNotif = 'https://drntr.uhsap.in/index/notification_admission';
const ntruhsAbout = 'https://drntr.uhsap.in/index/About';
const saheProgs = 'https://siddhartha.edu.in/academic-programs/';
const saheLaw = 'https://siddhartha.edu.in/school-of-law/';
const knruhsNotif = 'https://www.knruhs.telangana.gov.in/admission-notification/';
const knruhsCourses = 'https://www.knruhs.telangana.gov.in/courses/';
const kitswAdm = 'https://www.kitsw.ac.in/admissions.html';
const kitswBcat = 'https://www.kitsw.ac.in/homepage_pages/bcategory-btech.html';

// 5 Peer Destination Institutions (Europe, Canada, Australia & NZ, Middle East, Russia & CIS)
const kiApply = 'https://education.ki.se/bachelors-masters-studies/apply';
const kiSchol =
  'https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students';
const ucalgaryApply = 'https://www.ucalgary.ca/future-students/undergraduate/admissions/how-to-apply';
const ucanberraApply = 'https://www.canberra.edu.au/future-students/apply-to-uc';
const amityReq = 'https://amityuniversity.ae/join-amity/admission-requirements';
const tsuFaculties = 'https://en.tsu.ru/faculties/';
const tsuVisa = 'https://en.tsu.ru/international_cooperation/visa_to_russia.php';

export const WAVE28A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — University of Wales Trinity Saint David (UWTSD) ──────
  {
    id: 'uwtsd-swansea-ug-pg-and-pgce-pathways',
    collegeSlug: 'university-of-wales-trinity-saint-david',
    university: 'University of Wales Trinity Saint David (UWTSD)',
    name: 'Undergraduate, Postgraduate, PGCE (UCAS T80) & International Routes',
    region: 'uk-ireland',
    officialUrl: uwtsdApply,
    scope:
      'UWTSD campus-specific admissions contacts, direct MyTSD postgraduate applications, UCAS T80 teacher training, and international/approved-agent routes.',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(uwtsdApply, [
        {
          id: 'uwtsd-route-and-campus-admissions',
          kind: 'prepare',
          title: 'Select your UWTSD study route and contact the matching admissions team',
          detail:
            'UWTSD separates Undergraduate, Postgraduate, International, Apprenticeship, and Online/Distance Learning routes on its How to Apply hub, with distinct Admissions Teams for Wales and online learning (admissions@uwtsd.ac.uk), Birmingham (birminghamadmissions@uwtsd.ac.uk), London (londonadmissions@uwtsd.ac.uk), International applications (iru@uwtsd.ac.uk), and Postgraduate Research (RegistryPGR@uwtsd.ac.uk).',
          action: 'Choose your study route and campus team on uwtsd.ac.uk/study/how-apply',
        },
      ]),
      ...from(uwtsdPg, [
        {
          id: 'uwtsd-pg-mytsd-and-pgce-t80',
          kind: 'confirm',
          title: 'Use MyTSD for direct postgraduate entry or UCAS code T80 for PGCE',
          detail:
            'Postgraduate courses accepting direct applications are submitted online and tracked via MyTSD, whereas Primary and Secondary PGCE teacher-training applications go through UCAS using institution code T80 (with an interview if invited). International applicants check English language, visa, and deadline requirements and apply through UCAS, directly, or via an approved agent.',
          action: 'Verify MyTSD direct postgraduate or UCAS T80 PGCE rules on uwtsd.ac.uk/study/postgraduate-and-pgce',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — Gower College Swansea ────────────────────────────────
  {
    id: 'gower-college-swansea-he-and-international',
    collegeSlug: 'gower-college-swansea',
    university: 'Gower College Swansea',
    name: 'Higher Education (Full-Time/Part-Time), Apprenticeships & International CAS',
    region: 'uk-ireland',
    officialUrl: gcsHeApply,
    scope:
      'Gower College Swansea UCAS and internal direct HE routes, part-time HE portal, and international online interview and CAS issuance rules.',
    intake: '2026–2027 Entry (UCAS 13 Jan 2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(gcsHeApply, [
        {
          id: 'gcs-he-ucas-direct-and-part-time',
          kind: 'prepare',
          title: 'Follow UCAS, the internal GCS direct route, or the part-time HE portal',
          detail:
            'Full-time Higher Education applicants applying to multiple institutions apply via UCAS, with the first application deadline aligned to UCAS on 13 January 2027. Current GCS students applying solely to Gower College Swansea may use the internal GCS direct route (unless already started in UCAS). Part-time HE applicants and apprentices taking the HNC component apply through the College part-time portal.',
          action: 'Confirm your HE application route and deadlines on gcs.ac.uk/higher-education/apply',
        },
      ]),
      ...from(gcsIntlApply, [
        {
          id: 'gcs-international-interview-and-cas',
          kind: 'confirm',
          title: 'Prepare translated school records, IELTS for UKVI, interview, and CAS conditions',
          detail:
            'International applicants submit translated, school-stamped records, IELTS for UKVI (if available at application), and supporting references before an online interview. If approved, a conditional offer is issued; Gower College Swansea issues a Confirmation of Acceptance for Studies (CAS) only after academic entry conditions are met, requested tuition fees are paid, the application falls within 3 months of course start, and UKVI maintenance/health check evidence is provided.',
          action: 'Review international documents and CAS criteria on gcs.ac.uk/international/how-apply',
        },
      ]),
    ],
  },

  // ── 3. USA — Metropolitan State University (Saint Paul, MN) ────────────────
  {
    id: 'metro-state-university-first-year-and-intl',
    collegeSlug: 'metropolitan-state-university',
    university: 'Metropolitan State University',
    name: 'First-Year Undergraduate & International Admissions (Twin Cities)',
    region: 'usa',
    officialUrl: metroFirstYear,
    scope:
      'Metro State first-year transcripts/deadlines, below-2.5 community college transfer path, and international in-country vs out-of-country rules.',
    intake: 'Fall / Spring / Summer Cycles',
    reviewed: reviewedWave28a,
    rules: [
      ...from(metroFirstYear, [
        {
          id: 'metro-first-year-transcripts-and-deadlines',
          kind: 'prepare',
          title: 'Submit all official transcripts early and meet Metro State term deadlines',
          detail:
            'Official transcripts from high school and every previously attended post-secondary institution (even if no credits were earned) plus AP test scores must reach Metro State (allow 7–10 business days for electronic delivery). Early priority deadlines are March 1 for Summer and Fall, and the final Spring deadline is December 1. Applicants with a cumulative high school GPA below 2.5 begin at a Minnesota State community college before re-applying as transfer students.',
          action: 'Track transcripts and deadlines in eServices via metrostate.edu/apply/get-started/first-year-students',
        },
      ]),
      ...from(metroIntl, [
        {
          id: 'metro-international-deadlines-and-us-presence',
          kind: 'confirm',
          title: 'Verify international transfer vs out-of-country deadlines and US physical presence',
          detail:
            'Metro State sets final international application submission dates of March 15 (Summer), May 1 (Fall), and September 1 (Spring) for out-of-country students, and May 1 UG / April 1 Grad (Summer), August 1 (Fall), and December 1 (Spring) for in-country transfers. Due to regulations, Metro State is prohibited from providing educational services to students physically located outside the United States.',
          action: 'Confirm international deadlines and document mailing rules on metrostate.edu/apply/get-started/international',
        },
      ]),
    ],
  },

  // ── 4. USA — Saint Paul College (Saint Paul, MN) ───────────────────────────
  {
    id: 'saint-paul-college-open-entry-and-placement',
    collegeSlug: 'saint-paul-college',
    university: 'Saint Paul College',
    name: 'Associate Degrees, Certificates, PSEO & Transfer Pathways',
    region: 'usa',
    officialUrl: spcApply,
    scope:
      'Saint Paul College single-program online application, high school/GED/PSEO entry, Minnesota immunization requirement, and placement waiver criteria.',
    intake: 'Academic Term Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(spcApply, [
        {
          id: 'spc-single-program-and-immunization',
          kind: 'prepare',
          title: 'Apply to one matching-start program and satisfy Minnesota immunization rules',
          detail:
            'Apply for a single academic program whose start date matches your target semester (select On Campus delivery to view all majors before registering for online courses). Degree applicants must hold or earn a high school diploma or GED (unless applying via PSEO). Under Minnesota State Law (M.S. 135A.14), students born after 1956 must submit the Immunization Form covering measles, mumps, and rubella unless exempt.',
          action: 'Check program start terms and immunization steps on saintpaul.edu/admissions/apply/',
        },
      ]),
      ...from(spcType, [
        {
          id: 'spc-placement-waiver-transcripts-and-id',
          kind: 'confirm',
          title: 'Check Reading/English/Math placement waivers, official transcripts, and ID check',
          detail:
            'New students receive Reading, English, and Math placements and may submit an Assessment Waiver form using ACT/SAT/MCA scores within 5 years, AP scores of 3+, IB scores of 4+, College in the Schools credits, or a high school GPA of 2.8+ within 10 years. Official transcripts must arrive directly from prior institutions (or electronically to student.records@saintpaul.edu), followed by government photo ID verification and Online New Student Orientation.',
          action: 'Review student categories and enrollment checklist on saintpaul.edu/admissions/type-of-student/',
        },
      ]),
    ],
  },

  // ── 5. USA — University of Arkansas for Medical Sciences (UAMS) ────────────
  {
    id: 'uams-little-rock-college-specific-admissions',
    collegeSlug: 'university-of-arkansas-for-medical-sciences',
    university: 'University of Arkansas for Medical Sciences (UAMS)',
    name: 'College of Public Health (SOPHAS/HAMPCAS), Graduate School & Medicine',
    region: 'usa',
    officialUrl: uamsPh,
    scope:
      'College-specific UAMS admissions across Public Health (SOPHAS/HAMPCAS), Graduate School (domestic and F-1 international), and College of Medicine tracks.',
    intake: 'Program-Specific Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(uamsPh, [
        {
          id: 'uams-public-health-sophas-hampcas',
          kind: 'prepare',
          title: 'Submit College of Public Health applications through SOPHAS or HAMPCAS',
          detail:
            'UAMS Fay W. Boozman College of Public Health applicants select their target certificate, master’s, doctoral, or dual-degree program and apply online via SOPHAS (or HAMPCAS for the Master of Health Administration), submitting official transcripts, a CV, and test-score IDs by the program-specific domestic or international deadline.',
          action: 'Verify program deadlines and SOPHAS/HAMPCAS steps on publichealth.uams.edu/admissions/',
        },
      ]),
      ...from(uamsGrad, [
        {
          id: 'uams-graduate-school-domestic-and-f1',
          kind: 'confirm',
          title: 'Use the UAMS Graduate School domestic or International (F-1 Visa) pathway',
          detail:
            'Applicants to Graduate School Ph.D., M.S., and graduate certificate tracks — including GPIBS, Biomedical Informatics, Bioinformatics, Clinical and Translational Sciences, Clinical Nutrition, Communication Sciences and Disorders, Epidemiology, Nursing, and Pharmaceutical Sciences — follow separate Domestic, International (F-1 Visa), or Non-Degree application tracks.',
          action: 'Select your Graduate School program and applicant track on gradschool.uams.edu/prospective-students',
        },
      ]),
      ...from(uamsMed, [
        {
          id: 'uams-college-of-medicine-campuses-and-tracks',
          kind: 'confirm',
          title: 'Review College of Medicine campus options, dual degrees, and three-year primary care track',
          detail:
            'UAMS College of Medicine operates across its Little Rock and Fayetteville campuses and offers dual-degree tracks (combining M.D. study with public health, business, or physician-scientist training) plus an accelerated three-year primary care option in family medicine, internal medicine, pediatrics, or med-peds.',
          action: 'Check current M.D. admissions requirements and timelines on medicine.uams.edu/admissions/',
        },
      ]),
    ],
  },

  // ── 6. USA — University of Arkansas Clinton School of Public Service ───────
  {
    id: 'ua-clinton-school-mps-and-online-admissions',
    collegeSlug: 'ua-clinton-school-of-public-service',
    university: 'University of Arkansas Clinton School of Public Service',
    name: 'Master of Public Service (In-Person MPS & Clinton School Online)',
    region: 'usa',
    officialUrl: clintonAdm,
    scope:
      'Clinton School test-optional, zero-fee MPS and CSO graduate admissions criteria (2.85 GPA baseline) and Fall-only full-time in-person structure.',
    intake: 'Fall Intake (MPS) / Online Cycles',
    reviewed: reviewedWave28a,
    rules: [
      ...from(clintonAdm, [
        {
          id: 'clinton-school-test-optional-no-fee-gpa',
          kind: 'confirm',
          title: 'Meet the 2.85 undergraduate GPA baseline with zero application fee and test-optional review',
          detail:
            'The Clinton School is test-optional and charges no application fee for either the full-time, in-person Master of Public Service (MPS) or part-time Clinton School Online (CSO). Applicants should meet University of Arkansas graduate minimum criteria, including a 2.85 undergraduate GPA, and are evaluated on academic background, public service experience, and future public service goals.',
          action: 'Start your MPS or CSO application on clintonschool.uasys.edu/admissions/',
        },
      ]),
      ...from(clintonFaq, [
        {
          id: 'clinton-school-fall-only-full-time-fieldwork',
          kind: 'confirm',
          title: 'Plan for Fall-only in-person MPS entry, mid-August orientation, and three field projects',
          detail:
            'The in-person MPS is a full-time, two-year degree beginning only in the Fall semester with a mandatory multi-day orientation in mid-August (enrolling around 50 students per cohort) and integrating three field service projects, including an International Public Service Project. It cannot be pursued part-time; part-time candidates use Clinton School Online.',
          action: 'Review MPS curriculum, orientation, and concurrent degree FAQs on clintonschool.uasys.edu/admissions/master-of-public-service-faq/',
        },
      ]),
    ],
  },

  // ── 7. East & SE Asia — National University of Tainan (NUTN) ───────────────
  {
    id: 'nutn-tainan-admissions-portal-and-colleges',
    collegeSlug: 'national-university-of-tainan',
    university: 'National University of Tainan (NUTN)',
    name: 'Undergraduate, Master’s & Ph.D. Admission Across Academic Colleges',
    region: 'east-southeast-asia',
    officialUrl: nutnStu,
    scope:
      'NUTN Prospective Students portal routing (Admissions Portal, Joint Board, Tuition & Scholarships) and active departmental degree listings.',
    intake: 'Taiwan Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(nutnStu, [
        {
          id: 'nutn-prospective-portal-routing',
          kind: 'prepare',
          title: 'Navigate NUTN’s Prospective Students hub for admission notices and recruitment portals',
          detail:
            'Prospective applicants use NUTN’s official Prospective Students hub to access New Student Admission Information, the NUTN Admissions Portal, Scholarships & Financial Aid, Tuition & Fees, the Campus Calendar, and the Joint Board of College Recruitment Commission.',
          action: 'Open the current admission guidelines via nutn.edu.tw/en/student2.html',
        },
      ]),
      ...from(nutnTeach, [
        {
          id: 'nutn-verify-active-department-and-level',
          kind: 'confirm',
          title: 'Confirm your target department and degree level across NUTN’s academic colleges',
          detail:
            'Verify whether your chosen department offers Bachelor’s, Master’s, Executive Master’s, or Ph.D. study across NUTN’s academic colleges (including Education, Humanities, and Science and Engineering), noting published changes such as the 2024 merged Joint Master’s in Taiwanese Culture and Tourism Resources and the discontinuation of the Graduate Institute of Mechatronic Systems Engineering from 2022.',
          action: 'Verify active departmental degree tracks on nutn.edu.tw/en/teaching.html',
        },
      ]),
    ],
  },

  // ── 8. East & SE Asia — Southern Taiwan Univ. of Science & Tech. (STUST) ───
  {
    id: 'stust-tainan-direct-international-admissions',
    collegeSlug: 'southern-taiwan-university-of-science-and-technology',
    university: 'Southern Taiwan University of Science and Technology (STUST)',
    name: 'International Degree Programs (Fall & Spring Semesters)',
    region: 'east-southeast-asia',
    officialUrl: stustAdm,
    scope:
      'STUST direct international recruitment policy (no external agents), May 15 / November 30 deadlines, and listed English-taught degree options.',
    intake: 'Fall (May 15) & Spring (Nov 30)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(stustAdm, [
        {
          id: 'stust-direct-recruitment-no-agents',
          kind: 'confirm',
          title: 'Apply directly to STUST without using commissioned recruitment agencies',
          detail:
            'STUST states officially that it handles international student recruitment directly and does not commission any external institution, legal person, group, or individual to manage admissions beyond publicity, promotion, and arrival assistance. Review the Apply to STUST Degree Programs portal and official brochure directly.',
          action: 'Submit your degree application directly through stust.edu.tw/en/admission',
        },
      ]),
      ...from(stustFaq, [
        {
          id: 'stust-deadlines-and-english-taught-list',
          kind: 'prepare',
          title: 'Meet the May 15 (Fall) or November 30 (Spring) deadline and verify English-taught availability',
          detail:
            'STUST runs on a two-semester calendar (Fall: mid-September to mid-January; Spring: mid-February to mid-June) with published international application deadlines of May 15 for Fall and November 30 for Spring. Its FAQ lists 9 English-taught degree programs (up to 2019) across Mechanical Engineering, Electrical Engineering, Mechatronic Science and Technology, Electronics, International Business (BBA), GMBA, Business and Management (Ph.D.), Applied English, and Visual Communication Design — verify current intake openings before applying.',
          action: 'Confirm current semester openings and English-taught degrees on stust.edu.tw/en/faq',
        },
      ]),
    ],
  },

  // ── 9. East & SE Asia — Maejo University (Chiang Mai, Thailand) ────────────
  {
    id: 'maejo-university-chiang-mai-admissions-offices',
    collegeSlug: 'maejo-university',
    university: 'Maejo University',
    name: 'Bachelor’s, Master’s & Doctoral Admissions (Chiang Mai, Phrae & Chumphon)',
    region: 'east-southeast-asia',
    officialUrl: mjuContact,
    scope:
      'Maejo University degree-level admissions contacts, English correspondence channel, and faculty/campus structure.',
    intake: 'Thai Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(mjuContact, [
        {
          id: 'mju-degree-level-admissions-contacts',
          kind: 'prepare',
          title: 'Contact the designated Maejo office for Bachelor’s, Graduate, or English enquiries',
          detail:
            'Maejo University directs Bachelor’s degree enquiries to the Office of Academic Administration and Development (053-873-460) and Master’s or Doctoral degree enquiries to the Graduate Studies Department (053-875-520), with English-language correspondence routed via saraban_mju@mju.ac.th.',
          action: 'Confirm current application windows through the MJU contacts on mju.ac.th/en/contact.html',
        },
      ]),
      ...from(mjuOrg, [
        {
          id: 'mju-verify-faculty-college-and-campus',
          kind: 'confirm',
          title: 'Identify your target faculty, International College, or regional campus',
          detail:
            'Verify whether your chosen degree is offered at the Chiang Mai main campus (across faculties including Agricultural Production, Engineering and Agro-Industry, Sciences, Business Administration, Architecture and Environmental Design, Fisheries, Animal Sciences, Economics, Information and Communication, Liberal Arts, Nursing, Veterinary Medicine, and the International College) or at the Phrae or Chumphon regional campuses.',
          action: 'Check MJU faculties, colleges, and campuses on mju.ac.th/en/organization.html',
        },
      ]),
    ],
  },

  // ── 10. East & SE Asia — Rajamangala Univ. of Technology Lanna (RMUTL) ─────
  {
    id: 'rmutl-chiang-mai-campuses-and-eef-pathways',
    collegeSlug: 'rajamangala-university-of-technology-lanna',
    university: 'Rajamangala University of Technology Lanna (RMUTL)',
    name: 'Applied Technology Faculties & EEF Vocational Innovation Pathways',
    region: 'east-southeast-asia',
    officialUrl: rmutlStruct,
    scope:
      'RMUTL six northern Thailand campuses, five faculties/colleges, and EEF High Vocational Innovation Scholarship entry tracks.',
    intake: 'Thai Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(rmutlStruct, [
        {
          id: 'rmutl-campus-and-faculty-selection',
          kind: 'confirm',
          title: 'Match your programme to one of RMUTL’s six northern campuses and five academic units',
          detail:
            'RMUTL operates six campuses across northern Thailand — Chiang Mai, Chiang Rai, Tak, Nan, Phitsanulok, and Lampang — organized into four faculties (Business Administration and Liberal Arts, Science and Agricultural Technology, Engineering, and Arts and Architecture) plus the College of Integrated Science and Technology.',
          action: 'Verify your target campus and faculty on en.rmutl.ac.th/structure/',
        },
      ]),
      ...from(rmutlSchol, [
        {
          id: 'rmutl-eef-vocational-pathway',
          kind: 'prepare',
          title: 'Check EEF High Vocational Innovation Scholarship eligibility for vocational entrants',
          detail:
            'For eligible low-income students in Thailand, RMUTL participates in the Equitable Education Fund (EEF) High Vocational Innovation Scholarship Program (Cohort 7, AY 2025 / B.E. 2568), including a Five-Year Scholarship pathway starting from Grade 9 (Mathayom 3) through Vocational Certificate (Por Wor Chor) to Higher Vocational Certificate.',
          action: 'Review EEF vocational pathway criteria and current cohort status on en.rmutl.ac.th/scholarship2025/',
        },
      ]),
    ],
  },

  // ── 11. India — Gangadhar Meher University (GMU), Sambalpur ────────────────
  {
    id: 'gmu-sambalpur-ug-pg-and-phd-admissions',
    collegeSlug: 'gangadhar-meher-university-sambalpur',
    university: 'Gangadhar Meher University (GMU)',
    name: 'UG, PG, Self-Financing & Ph.D. Admission 2026–27',
    region: 'india',
    officialUrl: gmuPhd,
    scope:
      'GMU Sambalpur published UG/PG/self-financing programmes and 2026–27 Ph.D. Admission Bulletin and application form portals.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave28a,
    rules: [
      ...from(gmuPhd, [
        {
          id: 'gmu-phd-and-self-financing-bulletins',
          kind: 'prepare',
          title: 'Download the active 2026–27 Ph.D. Admission Bulletin or UG Self-Financing form',
          detail:
            'GMU publishes its Ph.D. Admission 2026–27 bulletin and application form directly on its Ph.D. Admission portal alongside links to UG Self-Financing Courses prospectuses and forms. Check active notices for examination dates, viva-voce schedules, and Odisha scholarship announcements.',
          action: 'Check the Ph.D. 2026–27 bulletin and active notices on gmuniversity.ac.in/phd-admission-2025-26.php',
        },
      ]),
      ...from(gmuProgs, [
        {
          id: 'gmu-verify-programme-and-samarth-portal',
          kind: 'confirm',
          title: 'Verify your UG or PG discipline on GMU’s Programmes Offered directory',
          detail:
            'Confirm your target subject across GMU’s published UG, PG, and doctoral programme listings and review university regulations and academic forms via GMU’s SAMARTH and Programmes Offered portal before submitting an application.',
          action: 'Confirm eligible UG and PG subjects on gmuniversity.ac.in/programme-offered.php',
        },
      ]),
    ],
  },

  // ── 12. India — Veer Surendra Sai University of Technology (VSSUT), Burla ──
  {
    id: 'vssut-burla-ojee-jee-main-gate-and-phd',
    collegeSlug: 'vssut-burla-sambalpur',
    university: 'Veer Surendra Sai University of Technology (VSSUT)',
    name: 'B.Tech., B.Arch., MCA, M.Tech., M.Sc., Integrated M.Sc. & Ph.D.',
    region: 'india',
    officialUrl: vssutAdm,
    scope:
      'VSSUT Burla official Mode of Admission table mapping every degree level to OJEE, JEE (Main), GATE, Career Assessment, or VSSUT entrance exams.',
    intake: 'Academic Session 2026–2027',
    reviewed: reviewedWave28a,
    rules: [
      ...from(vssutAdm, [
        {
          id: 'vssut-btech-barch-mca-ojee-jeemain',
          kind: 'confirm',
          title: 'Qualify via OJEE or JEE (Main) for B.Tech., Lateral Entry, B.Arch., and MCA',
          detail:
            'VSSUT’s Mode of Admission schedule specifies that admission to 4-year B.Tech., B.Tech. (Lateral Entry), MCA, and 5-year B.Arch. programmes is conducted through OJEE / JEE (Main).',
          action: 'Verify OJEE and JEE (Main) admission rules on vssut.ac.in/admission.php',
        },
        {
          id: 'vssut-mtech-msc-and-phd-selection',
          kind: 'prepare',
          title: 'Check GATE for M.Tech., Career Assessment for M.Sc., and VSSUT tests for Integrated M.Sc./Ph.D.',
          detail:
            'A valid GATE score is required for 2-year M.Tech. admission (with vacant seats filled by non-GATE candidates). Two-year M.Sc. admissions use Career Assessment in July; 5-year Integrated M.Sc. admits via the VSSUT / OJEE entrance exam in July; 1-year M.Phil. uses a VSSUT exam in July; and Ph.D. selection uses a VSSUT entrance exam followed by interview in July and January.',
          action: 'Review PG, Integrated M.Sc., and Ph.D. selection cycles on vssut.ac.in/admission.php',
        },
      ]),
    ],
  },

  // ── 13. India — Dr. NTR University of Health Sciences (NTRUHS), Vijayawada ─
  {
    id: 'ntruhs-vijayawada-ap-health-sciences-counselling',
    collegeSlug: 'dr-ntr-university-of-health-sciences-vijayawada',
    university: 'Dr. NTR University of Health Sciences (NTRUHS)',
    name: 'MBBS, BDS, AYUSH, PG Medical/Dental, Nursing, BPT/MPT & Allied Health',
    region: 'india',
    officialUrl: ntruhsNotif,
    scope:
      'NTRUHS centralized Andhra Pradesh Competent Authority Quota (CQ) and Management Quota (MQ) notifications, merit lists, and web options.',
    intake: 'AY 2026–2027 Counselling',
    reviewed: reviewedWave28a,
    rules: [
      ...from(ntruhsNotif, [
        {
          id: 'ntruhs-cq-mq-merit-and-web-options',
          kind: 'prepare',
          title: 'Track Competent Authority Quota (CQ) and Management Quota (MQ) phase notifications',
          detail:
            'NTRUHS publishes separate AY 2026–27 notifications by degree category (MBBS, BDS, PG Medical/Dental, AYUSH UG/PG, Nursing, BPT/MPT, MLT, Allied Health, and Ph.D.) covering certificate verification, provisional and final merit lists, seat matrices, phase-wise web options, free-exit rules, stray vacancy rounds, and security deposit notices.',
          action: 'Monitor active 2026–27 merit lists and web options on drntr.uhsap.in/index/notification_admission',
        },
      ]),
      ...from(ntruhsAbout, [
        {
          id: 'ntruhs-statutory-scope-and-disciplines',
          kind: 'confirm',
          title: 'Confirm your health sciences discipline falls under NTRUHS Andhra Pradesh jurisdiction',
          detail:
            'Constituted under the Andhra Pradesh University of Health Sciences Act, 1986 with headquarters at Vijayawada, NTRUHS offers UG, PG, Super Speciality, Ph.D., and PDF courses across Modern Medicine, Dental Surgery, Ayurveda, Unani, Homeopathy, Naturopathy, Nursing, Physiotherapy, and Para Medical disciplines.',
          action: 'Verify institutional scope and affiliated discipline coverage on drntr.uhsap.in/index/About',
        },
      ]),
    ],
  },

  // ── 14. India — Siddhartha Academy of Higher Education (SAHE), Vijayawada ──
  {
    id: 'sahe-vijayawada-btech-pg-and-law-admissions',
    collegeSlug: 'siddhartha-academy-of-higher-education-vijayawada',
    university: 'Siddhartha Academy of Higher Education (SAHE)',
    name: 'B.Tech. (SEEE & Counselling), M.Tech., MBA, MCA, School of Law & Ph.D.',
    region: 'india',
    officialUrl: saheProgs,
    scope:
      'SAHE Deemed-to-be-University 2026–27 engineering intakes, SEEE/counselling links, and School of Law UG/PG/research offerings.',
    intake: 'A.Y. 2026–2027',
    reviewed: reviewedWave28a,
    rules: [
      ...from(saheProgs, [
        {
          id: 'sahe-academic-programs-and-seee',
          kind: 'prepare',
          title: 'Review 2026–27 B.Tech. branch intakes, SEEE exam pattern, and counselling schedules',
          detail:
            'SAHE publishes 2026–27 four-year B.Tech. branch intakes (including CSE 420, ECE 240, CSE AI & DS 180, CSE AI & ML 180, and CE 60, with optional Minors and Honours) alongside its B.Tech. SEEE exam pattern and syllabus, B.Tech. / MBA / MCA counselling schedules, B.Tech. Lateral Entry, Ph.D. Admissions 2026, and fee structure.',
          action: 'Confirm 2026–27 intakes, SEEE syllabus, and counselling dates on siddhartha.edu.in/academic-programs/',
        },
      ]),
      ...from(saheLaw, [
        {
          id: 'sahe-school-of-law-levels',
          kind: 'confirm',
          title: 'Confirm School of Law UG, PG (LL.M.), and research admission criteria',
          detail:
            'SAHE’s School of Law offers undergraduate, postgraduate, and research programmes in law with dedicated curriculum, academic regulations, and admissions contact details (admissions@siddhartha.edu.in).',
          action: 'Review School of Law regulations and curriculum on siddhartha.edu.in/school-of-law/',
        },
      ]),
    ],
  },

  // ── 15. India — Kaloji Narayana Rao Univ. of Health Sciences (KNRUHS) ──────
  {
    id: 'knruhs-warangal-telangana-health-counselling',
    collegeSlug: 'knruhs-warangal',
    university: 'Kaloji Narayana Rao University of Health Sciences (KNRUHS)',
    name: 'Telangana MBBS, PG Medical, AYUSH, Allied Health, BPT & MPT Admissions',
    region: 'india',
    officialUrl: knruhsNotif,
    scope:
      'KNRUHS Telangana Competent Authority Quota, Management Quota, All India Quota, and MPT entrance-test notifications plus published course durations.',
    intake: 'AY 2026–2027 Counselling',
    reviewed: reviewedWave28a,
    rules: [
      ...from(knruhsNotif, [
        {
          id: 'knruhs-quota-notifications-and-mpt-test',
          kind: 'prepare',
          title: 'Follow KNRUHS CQ, MQ, All India Quota, and MPT entrance notifications',
          detail:
            'KNRUHS issues AY 2026–27 notifications covering Competent Authority Quota, Management Quota, and All India Quota counselling — including provisional allotments, not-reported lists, vacant-seat lists, free-exit windows, stray vacancy web options, and the university entrance test for M.P.T. admissions.',
          action: 'Track active 2026–27 counselling notifications on knruhs.telangana.gov.in/admission-notification/',
        },
      ]),
      ...from(knruhsCourses, [
        {
          id: 'knruhs-course-levels-and-durations',
          kind: 'confirm',
          title: 'Verify course duration across MBBS, MD/MS, PG Diploma, DM/M.Ch., and PDF tracks',
          detail:
            'KNRUHS lists UG MBBS (4.5 years plus 1-year internship), 3-year MD/MS clinical and non-clinical specialties, 2-year PG Diplomas (DTCD, DPM, DMRD, DO, DPH), 3-year Super Speciality DM/M.Ch. courses, and 1-year Post Doctoral Fellowships across Medicine, Dental, AYUSH, Physiotherapy, Nursing, Allied Health Care, B.Sc. (MLT), and MPH.',
          action: 'Confirm degree levels and durations on knruhs.telangana.gov.in/courses/',
        },
      ]),
    ],
  },

  // ── 16. India — Kakatiya Institute of Technology & Science, Warangal ───────
  {
    id: 'kits-warangal-category-a-and-b-admissions',
    collegeSlug: 'kits-warangal',
    university: 'Kakatiya Institute of Technology & Science, Warangal (KITSW)',
    name: 'B.Tech., Lateral Entry, M.Tech. & MBA (Category A & Category B)',
    region: 'india',
    officialUrl: kitswAdm,
    scope:
      'KITSW Category A state entrance exam channels (TS-EAMCET, TS-ECET, GATE/TS-PGECET, TS-ICET) and 2026–27 B.Tech. Category B admissions.',
    intake: 'Academic Year 2026–2027',
    reviewed: reviewedWave28a,
    rules: [
      ...from(kitswAdm, [
        {
          id: 'kitsw-category-a-entrance-channels',
          kind: 'confirm',
          title: 'Match your degree level to TS-EAMCET, TS-ECET, GATE/TS-PGECET, or TS-ICET',
          detail:
            'KITSW’s Admissions Details schedule maps Category A allotments to TS-EAMCET for first-year B.Tech., TS-ECET for B.Tech. lateral entry, GATE and TS-PGECET for M.Tech., and TS-ICET for MBA, alongside published year-wise cutoff rank archives.',
          action: 'Check entrance-exam allotment records and cutoffs on kitsw.ac.in/admissions.html',
        },
      ]),
      ...from(kitswBcat, [
        {
          id: 'kitsw-category-b-btech-2026-27',
          kind: 'prepare',
          title: 'Monitor the dedicated 2026–27 I Year B.Tech. Category-B admissions notice',
          detail:
            'KITSW publishes a separate notice page for First Year B.Tech. Category-B admissions for the 2026–27 academic year distinct from centralized Category-A seat allotments.',
          action: 'Verify 2026–27 Category-B B.Tech. admission instructions on kitsw.ac.in/homepage_pages/bcategory-btech.html',
        },
      ]),
    ],
  },

  // ── 17. Europe — Karolinska Institutet (Stockholm, Sweden) ─────────────────
  {
    id: 'karolinska-institutet-global-programmes-apply',
    collegeSlug: 'karolinska-institute',
    university: 'Karolinska Institutet (KI)',
    name: 'Global Bachelor’s in Biomedicine & 11 English-Taught Master’s Programmes',
    region: 'europe',
    officialUrl: kiApply,
    scope:
      'Centralized universityadmissions.se application for KI English-taught programmes plus KI Global Master’s Scholarship first-choice and February window rules.',
    intake: 'Autumn 2027 (Feb 2027 Scholarship)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(kiApply, [
        {
          id: 'ki-universityadmissions-se-portal',
          kind: 'prepare',
          title: 'Submit your KI global programme application through universityadmissions.se',
          detail:
            'Applicants to Karolinska Institutet’s 11 global master’s programmes in health and life sciences, its English-taught Bachelor’s Programme in Biomedicine, or freestanding courses submit their application through Sweden’s central portal, universityadmissions.se.',
          action: 'Follow KI’s step-by-step guide and apply via universityadmissions.se from education.ki.se/bachelors-masters-studies/apply',
        },
      ]),
      ...from(kiSchol, [
        {
          id: 'ki-global-masters-scholarship-first-choice',
          kind: 'confirm',
          title: 'Rank KI first on universityadmissions.se if applying for the KI Global Master’s Scholarship',
          detail:
            'Fee-paying applicants seeking the KI Global Master’s Scholarship must rank a KI master’s programme as their first choice on universityadmissions.se and submit a separate scholarship application directly to KI between 8 and 24 February 2027 (results 26 April; acceptance deadline 30 April 2027). The joint master’s programmes in Molecular Techniques in Life Science and Biostatistics and Data Science are excluded.',
          action: 'Verify KI Global Master’s Scholarship rules, CV criteria, and exclusions on education.ki.se',
        },
      ]),
    ],
  },

  // ── 18. Canada — University of Calgary (Calgary, AB) ───────────────────────
  {
    id: 'university-of-calgary-undergraduate-admissions',
    collegeSlug: 'university-of-calgary',
    university: 'University of Calgary',
    name: 'Undergraduate Admissions (ApplyAlberta, Out-of-Province & International)',
    region: 'canada',
    officialUrl: ucalgaryApply,
    scope:
      'UCalgary undergraduate application portals, Oct 1–Mar 1 vs Aug 15–Apr 1 windows, CAD 125 / CAD 145 application fees, and eID Student Centre tracking.',
    intake: 'Fall Entry (Oct 1–Mar 1 / Aug 15–Apr 1)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(ucalgaryApply, [
        {
          id: 'ucalgary-portal-and-deadlines-by-origin',
          kind: 'prepare',
          title: 'Use ApplyAlberta (AB/BC/SK/YT) or direct UCalgary eID and meet your origin deadline',
          detail:
            'Applicants who studied in Alberta, British Columbia, Saskatchewan, or Yukon apply via ApplyAlberta between October 1 and March 1 (BC and Saskatchewan students need only a Basic Alberta.ca Account and should include their provincial student number). Applicants elsewhere in Canada or Canadians abroad apply directly with a UCalgary eID from October 1 to March 1; international students studying outside Canada apply from August 15 to April 1.',
          action: 'Create your ApplyAlberta account or UCalgary eID via ucalgary.ca/future-students/undergraduate/admissions/how-to-apply',
        },
        {
          id: 'ucalgary-fee-english-and-student-centre',
          kind: 'confirm',
          title: 'Meet English proficiency, pay the CAD 125 or CAD 145 fee, and track Student Centre tasks',
          detail:
            'All applicants must satisfy UCalgary’s English language requirement and pay the application fee of CAD 125 (Canadian education only) or CAD 145 (any international education). After submitting, track required documents and deadlines in your Student Centre; fall program choices can be edited until the deadline, and entrance awards can be applied for before receiving an admission offer.',
          action: 'Check your required documents and entrance awards timeline in the UCalgary Student Centre',
        },
      ]),
    ],
  },

  // ── 19. Australia & NZ — University of Canberra (Canberra, ACT) ────────────
  {
    id: 'university-of-canberra-ug-pg-and-research',
    collegeSlug: 'university-of-canberra',
    university: 'University of Canberra',
    name: 'Undergraduate, Postgraduate Coursework, Research & Pathway Entry',
    region: 'australia-nz',
    officialUrl: ucanberraApply,
    scope:
      'University of Canberra domestic, international, and Higher Degree by Research application routing plus alternative entry pathways.',
    intake: 'Australian Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(ucanberraApply, [
        {
          id: 'ucanberra-student-type-and-pathways',
          kind: 'prepare',
          title: 'Select Domestic, International, or Research entry and review UC alternative pathways',
          detail:
            'University of Canberra separates Domestic coursework (diploma, bachelor, and postgraduate), International coursework (all UG and PG), and Research (PhD, professional doctorate, and master by research) applications. Alternative admission pathways include the Accelerated Pathways Program, Vocational Education/TAFE Pathway, Early Offer Scheme, Portfolio Entry, Schools Recommendation Scheme, Special Consideration, and Veteran Tertiary Support Program.',
          action: 'Select your applicant category, key dates, and supporting documents on canberra.edu.au/future-students/apply-to-uc',
        },
      ]),
    ],
  },

  // ── 20. Middle East — Amity University Dubai (UAE) ─────────────────────────
  {
    id: 'amity-university-dubai-caa-ug-and-mba',
    collegeSlug: 'amity-university-dubai',
    university: 'Amity University Dubai',
    name: 'CAA-Accredited Business Undergraduate & MBA Admission Requirements',
    region: 'middle-east',
    officialUrl: amityReq,
    scope:
      'Amity University Dubai CAA minimum high-school average (60%), English/Mathematics benchmarks, conditional admission caps, and MBA CGPA/English rules.',
    intake: 'Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(amityReq, [
        {
          id: 'amity-dubai-ug-gpa-english-math',
          kind: 'confirm',
          title: 'Meet the 60% Grade 12 average plus English and Mathematics thresholds (or conditional caps)',
          detail:
            'Undergraduate entry to Amity Business School (BBA, BCom Accounting, Bachelor of Finance) requires a Grade 12 certificate with at least a 60% average, English proficiency (MoE High School English 80%+, IELTS 5.0+ for non-English curricula, or English-medium exemption), and Mathematics proficiency (EmSAT Achieve 600, 60% centralized Grade 12 Math, or 60% Amity placement test). Conditional admission restricts registration to up to 12 credits with remedial courses and requires a 2.0/4.0 Semester 1 CGPA.',
          action: 'Verify school-specific UG entry and conditional rules on amityuniversity.ae/join-amity/admission-requirements',
        },
        {
          id: 'amity-dubai-mba-cgpa-and-english',
          kind: 'confirm',
          title: 'Hold a recognized bachelor’s degree (3.0/4.0 CGPA) and IELTS 6.0 / TOEFL iBT 79 for MBA',
          detail:
            'Regular admission to Amity University Dubai’s MBA requires a MoHESR-recognized bachelor’s degree in an appropriate discipline with a minimum 3.0/4.0 CGPA plus EmSAT English 1400, IELTS Academic 6.0, or TOEFL 550 (79 iBT) unless exempted via English-medium undergraduate study. Conditional English entry is available from EmSAT 1250, IELTS 5.5, or TOEFL 71 iBT.',
          action: 'Confirm MBA CGPA, EmSAT/IELTS/TOEFL, and exemption rules on amityuniversity.ae/join-amity/admission-requirements',
        },
      ]),
    ],
  },

  // ── 21. Russia & CIS — Tomsk State University (TSU) ────────────────────────
  {
    id: 'tomsk-state-university-faculties-and-visa-steps',
    collegeSlug: 'tomsk-state-university',
    university: 'Tomsk State University (TSU)',
    name: 'Degree Faculties, Institutes & International Student Visa Procedure',
    region: 'russia',
    officialUrl: tsuFaculties,
    scope:
      'Tomsk State University faculty/institute directory and mandatory 30–40 day invitation letter, 90-day entry visa, and 3-day migration registration sequence.',
    intake: 'Russian Academic Cycles (2026–2027)',
    reviewed: reviewedWave28a,
    rules: [
      ...from(tsuFaculties, [
        {
          id: 'tsu-select-faculty-or-institute',
          kind: 'prepare',
          title: 'Confirm your target faculty or institute in Tomsk State University’s academic directory',
          detail:
            'Tomsk State University organizes degree programmes across specialized faculties and institutes — including the Biological Institute, Institute of Arts and Culture, Institute of Economics and Management, Institute of Applied Mathematics and Computer Science, Higher IT School, Institute of Law, and faculties of Physics, Chemistry, Geology and Geography, Mechanics and Mathematics, Radiophysics, Philology, Foreign Languages, Psychology, and Philosophy.',
          action: 'Review TSU’s official faculties, institutes, and dean’s offices on en.tsu.ru/faculties/',
        },
      ]),
      ...from(tsuVisa, [
        {
          id: 'tsu-visa-invitation-entry-and-3-day-registration',
          kind: 'confirm',
          title: 'Allow 30–40 days for TSU’s visa invitation and register within 3 days of arrival',
          detail:
            'After admission confirmation, international applicants submit visa-application location, birthplace, residence, and occupation to TSU’s International Division (invitations take 30–40 days) to obtain a Visa Support Letter and Official Letter of Admission for a 90-day one-entry student visa. Enter Russia with at least 20 days remaining on the entry visa and complete local migration registration in Tomsk within 3 days of arrival. Rules change frequently — verify current entry-visa and migration-registration requirements with TSU and the official Russian embassy or consulate before acting.',
          action: 'Verify current TSU visa steps on en.tsu.ru and confirm entry rules with your local Russian embassy/consulate',
        },
      ]),
    ],
  },
];
