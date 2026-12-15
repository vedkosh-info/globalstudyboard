// Wave 20A expansion — reviewed programme eligibility profiles for all 16 Wave 19B institutions
// plus University of Technology Sydney (Australia & NZ), Middlesex University Dubai (Middle East),
// and Far Eastern Federal University (Russia & CIS) for 9/9 destination parity (19 routes total, crossing 300+ routes).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave20a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const nottCollContact = 'https://www.nottinghamcollege.ac.uk/contact-us';
const nottCollHe = 'https://www.nottinghamcollege.ac.uk/study/university-level';
const ulawNott = 'https://www.law.ac.uk/locations/nottingham/';
const ulawLlb = 'https://www.law.ac.uk/study/undergraduate/law/llb-hons-law/';
const albertinaAmm = 'https://albertina-academy.it/didattica/ammissioni/';
const iaadAdm = 'https://www.iaad.it/en/admissions/';
const zuydAdm = 'https://www.zuyd.nl/en/programme-choice/admission-and-registration';
const zuydFees = 'https://www.zuyd.nl/en/programme-choice/tuition-fees';
const vistaAanm = 'https://vistacollege.nl/studeren/aanmelden';
const stClairAdm = 'https://www.stclaircollege.ca/programs/admission-procedures';
const wccExp = 'https://windsorcareercollege.ca/campus-experience';
const wccContact = 'https://windsorcareercollege.ca/contact-us-windsor-campus';
const sdccdAdm = 'https://www.sdccd.edu/students/admissions/index.aspx';
const miramarIntl = 'https://sdmiramar.edu/services/international-students/requirements';
const nccuIntl = 'https://www.nccu.edu/admissions/international-students';
const durhamTechAdm = 'https://www.durhamtech.edu/admissions-and-enrollment';
const wouAdm = 'https://www.wou.edu.my/admissions-overview/';
const distedPreU = 'https://www.disted.edu.my/programme-category-pre-university/';
const nitteAdm = 'https://nitte.edu.in/admissions.php';
const nitteFees = 'https://nitte.edu.in/fee-structure.php';
const srinivasAdm = 'https://srinivasuniversity.edu.in/pages/admissions.php';
const utsApply = 'https://www.uts.edu.au/for-students/admissions-entry/how-to-apply';
const utsIntlFees = 'https://www.uts.edu.au/for-students/admissions-entry/fees-costs/international-fees';
const mdxApply = 'https://www.mdx.ac.ae/admissions/how-to-apply';
const fefuAdm = 'https://www.dvfu.ru/en/admission/';

export const WAVE20A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Nottingham College (Nottingham, England) ────────────
  {
    id: 'nottingham-college-fe-and-university-level',
    collegeSlug: 'nottingham-college',
    university: 'Nottingham College',
    name: 'Further Education & University-Level Programmes',
    region: 'uk-ireland',
    officialUrl: nottCollContact,
    scope: 'Full-time and part-time Further Education (FE), UCAS full-time higher education, direct part-time HE, and ESOL application channels at Nottingham College.',
    intake: 'Published Intake Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(nottCollContact, [
        {
          id: 'nott-college-channel-choice',
          kind: 'confirm',
          title: 'Choose FE online portal, UCAS full-time HE, direct part-time HE, or ESOL route',
          detail: 'Prospective FE learners register an account on Nottingham College’s online application portal year-round (part-time courses open from July for September starts); full-time university-level courses apply via UCAS while part-time HE courses apply direct to the college, and ESOL learners apply via centres or BEGIN (0115 978 0942).',
          action: 'Check the matching FE, UCAS HE, part-time HE, or ESOL route on nottinghamcollege.ac.uk/contact-us',
        },
      ]),
      ...from(nottCollHe, [
        {
          id: 'nott-college-university-level-options',
          kind: 'prepare',
          title: 'Verify University-Level course entry requirements and campus location',
          detail: 'Nottingham College delivers university-level provision including Foundation Degrees, HNCs, HNDs, and honours top-up study across its Nottingham campuses with dedicated academic and additional learning support.',
          action: 'Review University-Level course offerings and enrolment guidance on nottinghamcollege.ac.uk/study/university-level',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — The University of Law – Nottingham Campus ───────────
  {
    id: 'ulaw-nottingham-llb-and-postgraduate-law',
    collegeSlug: 'university-of-law-nottingham',
    university: 'The University of Law – Nottingham Campus',
    name: 'LLB (Hons) Law & Nottingham Campus Programmes',
    region: 'uk-ireland',
    officialUrl: ulawLlb,
    scope: 'Full-time and foundation LLB (Hons) Law entry requirements and Nottingham campus study pathways.',
    intake: 'January or September 2027',
    reviewed: reviewedWave20a,
    rules: [
      ...from(ulawLlb, [
        {
          id: 'ulaw-llb-ucas-and-grades',
          kind: 'confirm',
          title: 'Meet LLB (Hons) Law grade profile and apply via UCAS (L17) or direct portal',
          detail: 'The LLB (Hons) Law page lists BBB at A-Level, DDM in BTEC, or 120 UCAS tariff points plus GCSE English Language grade C/4 (or equivalent), with UCAS institution code L17 (M110 full-time; M11W weekend; September 2027 Equal Consideration Deadline 13 January 2027); international and Foundation Year (Blended) applicants may also apply directly online.',
          action: 'Confirm your exact LLB (Hons) Law mode, start date, and UCAS or direct submission route on law.ac.uk',
        },
      ]),
      ...from(ulawNott, [
        {
          id: 'ulaw-nottingham-campus-route',
          kind: 'prepare',
          title: 'Review Nottingham campus courses, open days, and pro bono support',
          detail: 'The University of Law’s Nottingham campus offers on-campus and virtual open days, undergraduate and postgraduate courses, student law societies, and legal pro bono clinic opportunities.',
          action: 'Confirm Nottingham campus course availability and open day schedules on law.ac.uk/locations/nottingham/',
        },
      ]),
    ],
  },

  // ── 3. Europe — Accademia Albertina di Belle Arti di Torino (Italy) ───────
  {
    id: 'accademia-albertina-torino-triennio-biennio',
    collegeSlug: 'accademia-albertina-di-belle-arti-di-torino',
    university: 'Accademia Albertina di Belle Arti di Torino',
    name: 'Triennio (First-Level) & Biennio (Second-Level) Admission Exams',
    region: 'europe',
    officialUrl: albertinaAmm,
    scope: 'Online Isidata admission-exam registration, scanned qualification/ID documents, and non-EU Universitaly pre-enrolment requirements.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(albertinaAmm, [
        {
          id: 'albertina-isidata-registration',
          kind: 'prepare',
          title: 'Register for admission exams on Isidata with qualification self-certification & valid ID',
          detail: 'Candidates register online via the Isidata portal (selecting Accademie) and attach a scanned self-certification of their academic qualification plus a valid identity document.',
          action: 'Follow the online Isidata admission-exam instructions on albertina-academy.it/didattica/ammissioni/',
        },
        {
          id: 'albertina-non-eu-universitaly',
          kind: 'confirm',
          title: 'Non-EU foreign-credential holders: Universitaly pre-enrolment & Dichiarazione di Valore / CIMEA',
          detail: 'Non-EU international applicants with a foreign qualification must complete pre-enrolment for Accademia di Torino on universitaly.it (pre-enrolling at another Academy invalidates the application), attach the Universitaly copy, and provide a Dichiarazione di Valore in loco or CIMEA certification.',
          action: 'Complete Universitaly pre-enrolment for Accademia di Torino and prepare CIMEA or Dichiarazione di Valore',
        },
      ]),
    ],
  },

  // ── 4. Europe — IAAD. – Istituto d’Arte Applicata e Design (Turin, Italy) ─
  {
    id: 'iaad-turin-undergraduate-and-master-admissions',
    collegeSlug: 'iaad-turin',
    university: 'IAAD. – Istituto d’Arte Applicata e Design',
    name: 'Undergraduate Three-Year Design Programmes (Turin)',
    region: 'europe',
    officialUrl: iaadAdm,
    scope: 'Bachelor’s Guidance Office orientation, motivational letter and online admission interview, CIMEA Certificate of Comparability, and Italian B2 requirements.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(iaadAdm, [
        {
          id: 'iaad-diploma-and-interview',
          kind: 'prepare',
          title: 'Submit upper-secondary diploma, motivational letter & complete admission interview',
          detail: 'Applicants hold an upper-secondary school diploma, may book a Guidance Office meeting before applying, submit a motivational letter (plus optional CV and small portfolio), and complete an admission interview evaluating analytical skills and motivation.',
          action: 'Prepare your motivational letter and schedule the IAAD. admission interview via iaad.it/en/admissions/',
        },
        {
          id: 'iaad-cimea-and-b2-italian',
          kind: 'confirm',
          title: 'Foreign applicants: CIMEA Certificate of Comparability & B2 Italian certification',
          detail: 'Foreign applicants must obtain a CIMEA Certificate of Comparability to verify their secondary qualification (a required condition for admission) and present official B2-level Italian certification for Italian-taught bachelor’s courses unless exempt under annual Italian Ministry rules.',
          action: 'Confirm CIMEA comparability and Italian B2 requirements on iaad.it/en/admissions/',
        },
      ]),
    ],
  },

  // ── 5. Europe — Zuyd University of Applied Sciences (Maastricht, NL) ──────
  {
    id: 'zuyd-maastricht-bachelor-and-master-admissions',
    collegeSlug: 'zuyd-university-of-applied-sciences',
    university: 'Zuyd University of Applied Sciences',
    name: 'Bachelor’s & Master’s Programmes (International & EU/EEA)',
    region: 'europe',
    officialUrl: zuydAdm,
    scope: 'International secondary/bachelor diploma equivalency, authenticated translations, and Dutch statutory versus institutional tuition classification.',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(zuydAdm, [
        {
          id: 'zuyd-diploma-equivalency',
          kind: 'confirm',
          title: 'Verify secondary or bachelor’s diploma equivalency & official translations',
          detail: 'International applicants need a secondary diploma equivalent to Dutch higher secondary education (such as IB, European Baccalaureate, Abitur/Fachhochschulreife, US >=3.0 GPA, or UK GCSE + GCE A-Levels) for Bachelor’s entry or a related Bachelor’s for Master’s entry, with authenticated copies and official English translations if issued outside Dutch, English, German, French, or Spanish.',
          action: 'Check your diploma equivalency and translation rules on zuyd.nl/en/programme-choice/admission-and-registration',
        },
      ]),
      ...from(zuydFees, [
        {
          id: 'zuyd-statutory-vs-institutional',
          kind: 'confirm',
          title: 'Confirm statutory vs institutional tuition status',
          detail: 'EU/EEA students without a prior equivalent Dutch degree pay the statutory tuition fee set annually by the Dutch government, while non-EU/EEA and second-degree students pay Zuyd’s institutional tuition fee (enquiries: tuitionfee@zuyd.nl).',
          action: 'Check the current 2026–2027 and 2027–2028 tuition schedules on zuyd.nl/en/programme-choice/tuition-fees',
        },
      ]),
    ],
  },

  // ── 6. Europe — VISTA college (Maastricht, Netherlands) ───────────────────
  {
    id: 'vista-college-maastricht-mbo-cambo',
    collegeSlug: 'vista-college-maastricht',
    university: 'VISTA college',
    name: 'MBO Vocational Programmes (CAMBO Registration)',
    region: 'europe',
    officialUrl: vistaAanm,
    scope: 'Centraal Aanmelden MBO (CAMBO) registration with DigiD or non-DigiD account across VISTA college study tracks (leerweg, incl. BBL).',
    intake: 'Published Academic Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(vistaAanm, [
        {
          id: 'vista-cambo-digid',
          kind: 'prepare',
          title: 'Register via Centraal Aanmelden MBO (CAMBO) with DigiD or non-DigiD account',
          detail: 'Prospective students choose an MBO programme, study track (leerweg; employer details required for BBL apprenticeships), and campus location on vistacollege.nl and submit registration through Centraal Aanmelden MBO (CAMBO) using DigiD and an email address; applicants who do not hold and cannot request DigiD can create a CAMBO account without DigiD.',
          action: 'Start your MBO registration via vistacollege.nl/studeren/aanmelden',
        },
      ]),
    ],
  },

  // ── 7. Canada — St. Clair College (Windsor, Ontario) ──────────────────────
  {
    id: 'st-clair-college-windsor-admissions',
    collegeSlug: 'st-clair-college-windsor',
    university: 'St. Clair College',
    name: 'Certificate, Diploma, Degree & Oversubscribed Health Programmes',
    region: 'canada',
    officialUrl: stClairAdm,
    scope: 'Ontario Colleges online application, Equal Consideration Dates (February 1 Fall / September 15 Winter), and oversubscribed health programme selection.',
    intake: 'Fall or Winter Term',
    reviewed: reviewedWave20a,
    rules: [
      ...from(stClairAdm, [
        {
          id: 'st-clair-equal-consideration',
          kind: 'confirm',
          title: 'Apply via Ontario Colleges by Equal Consideration Dates (Feb 1 Fall / Sep 15 Winter)',
          detail: 'Domestic applicants apply and confirm offers online through Ontario Colleges; Equal Consideration Dates are February 1 for Fall term and September 15 for Winter term (essential for oversubscribed health programmes such as Nursing BScN, Dental Hygiene, Sonography, Medical Laboratory Science, Paramedic, and Practical Nursing), with later seats filled first-come, first-served.',
          action: 'Review admission procedures, OSSD/mature/GED/CAEC rules, and Equal Consideration Dates on stclaircollege.ca/programs/admission-procedures',
        },
      ]),
    ],
  },

  // ── 8. Canada — Windsor Career College (Windsor, Ontario) ─────────────────
  {
    id: 'windsor-career-college-career-diplomas',
    collegeSlug: 'windsor-career-college',
    university: 'Windsor Career College',
    name: 'Career Diploma Programmes (Windsor Campus)',
    region: 'canada',
    officialUrl: wccContact,
    scope: 'Direct Windsor Campus admissions consultation for regulated Ontario Career Colleges Act diploma tracks.',
    intake: 'Published Start Dates',
    reviewed: reviewedWave20a,
    rules: [
      ...from(wccContact, [
        {
          id: 'wcc-campus-consultation',
          kind: 'prepare',
          title: 'Contact Windsor Campus Admissions to verify intake dates & prerequisites',
          detail: 'Prospective students contact the Windsor Campus (235 Eugenie Street West, Suite 200, Windsor, ON N8X 2X7; telephone 519-971-8066 ext. 1 or 2; toll-free 1-800-290-7099) to verify upcoming start dates, programme prerequisites, financial assistance, and status-in-Canada eligibility.',
          action: 'Confirm active intake dates and admissions requirements at windsorcareercollege.ca/contact-us-windsor-campus',
        },
      ]),
      ...from(wccExp, [
        {
          id: 'wcc-programme-selection',
          kind: 'confirm',
          title: 'Select your target career diploma track',
          detail: 'Review Windsor Career College’s published Windsor campus diploma offerings and campus-experience overview before submitting an application enquiry.',
          action: 'Inspect published Windsor campus diploma offerings on windsorcareercollege.ca/campus-experience',
        },
      ]),
    ],
  },

  // ── 9. USA — San Diego City College (San Diego, California) ───────────────
  {
    id: 'san-diego-city-college-sdccd-admissions',
    collegeSlug: 'san-diego-city-college',
    university: 'San Diego City College',
    name: 'Associate, Certificate, Bachelor’s & Transfer Admissions (SDCCD)',
    region: 'usa',
    officialUrl: sdccdAdm,
    scope: 'San Diego Community College District (SDCCD) online admissions workflow for domestic and international students.',
    intake: 'Published Term Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(sdccdAdm, [
        {
          id: 'sdccd-online-application',
          kind: 'prepare',
          title: 'Submit online SDCCD admissions application and select degree/transfer pathway',
          detail: 'Prospective learners apply online through San Diego Community College District Admissions for Associate in Arts, Associate in Science, Certificate of Achievement, bachelor’s, or four-year university transfer pathways; international students follow the linked SDCCD International Students admissions procedures.',
          action: 'Begin your SDCCD online application and check term deadlines on sdccd.edu/students/admissions/index.aspx',
        },
      ]),
    ],
  },

  // ── 10. USA — San Diego Miramar College (San Diego, California) ───────────
  {
    id: 'san-diego-miramar-college-international-admissions',
    collegeSlug: 'san-diego-miramar-college',
    university: 'San Diego Miramar College',
    name: 'International Student F-1 Admissions (Associate & Transfer)',
    region: 'usa',
    officialUrl: miramarIntl,
    scope: 'International student English proficiency (TOEFL code 4728), mandatory 2-day orientation, and full-time 12-unit enrolment requirements at Miramar College.',
    intake: 'Published Term Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(miramarIntl, [
        {
          id: 'miramar-toefl-and-waiver',
          kind: 'confirm',
          title: 'Meet TOEFL minimum (61 iBT / code 4728) or qualifying English exemption',
          detail: 'International applicants submit official TOEFL scores (minimum 61 iBT / 500 written / 173 computer-based; school code 4728), unless exempted through a qualifying English-medium school system or U.S. college English composition grade C or better.',
          action: 'Check TOEFL code 4728 submission and exemption criteria on sdmiramar.edu/services/international-students/requirements',
        },
        {
          id: 'miramar-orientation-and-12-units',
          kind: 'confirm',
          title: 'Plan for mandatory 2-day orientation & minimum 12-unit full-time enrolment',
          detail: 'Admitted international students must attend mandatory 2-day orientation approximately three weeks before classes begin and maintain full-time enrolment of at least 12 units per semester.',
          action: 'Confirm orientation dates and F-1 enrolment requirements on sdmiramar.edu/services/international-students/requirements',
        },
      ]),
    ],
  },

  // ── 11. USA — North Carolina Central University (Durham, North Carolina) ──
  {
    id: 'nccu-durham-international-admissions',
    collegeSlug: 'north-carolina-central-university',
    university: 'North Carolina Central University',
    name: 'International Undergraduate Admissions (First-Year & Transfer)',
    region: 'usa',
    officialUrl: nccuIntl,
    scope: 'Published Fall (April 1) and Spring (September 1) international deadlines, USD 50 application fee, police clearance, financial certification, and English scores.',
    intake: 'Fall (Apr 1) or Spring (Sep 1)',
    reviewed: reviewedWave20a,
    rules: [
      ...from(nccuIntl, [
        {
          id: 'nccu-intl-deadlines-and-fee',
          kind: 'prepare',
          title: 'Submit online application by April 1 (Fall) or September 1 (Spring) with USD 50 fee',
          detail: 'International applicants submit their NCCU application by April 1 for Fall or September 1 for Spring with a USD 50 non-refundable application fee, certified English in-country police clearance (notarised translation if non-English), and Financial Statement Certificate of Eligibility.',
          action: 'Prepare your application, police clearance, and Financial Statement Certificate on nccu.edu/admissions/international-students',
        },
        {
          id: 'nccu-intl-english-and-credentials',
          kind: 'confirm',
          title: 'Provide qualifying English proof & international credential evaluation',
          detail: 'International applicants submit qualifying TOEFL, IELTS, PTE, Duolingo, Cambridge C1, or SAT English proficiency proof alongside evaluated foreign transcripts (NCCU notes a SpanTran credential evaluation discount).',
          action: 'Verify accepted English scores and SpanTran evaluation instructions on nccu.edu/admissions/international-students',
        },
      ]),
    ],
  },

  // ── 12. USA — Durham Technical Community College (Durham, North Carolina) ─
  {
    id: 'durham-tech-admissions-and-enrollment',
    collegeSlug: 'durham-technical-community-college',
    university: 'Durham Technical Community College',
    name: 'Curriculum, Continuing Education, Visiting & Dual-Enrollment Tracks',
    region: 'usa',
    officialUrl: durhamTechAdm,
    scope: 'Admissions, Registration, and Records onboarding at Durham Tech (Wynn Center, Building 10, Room 201) including placement testing and student services.',
    intake: 'Published Term Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(durhamTechAdm, [
        {
          id: 'durham-tech-enrollment-steps',
          kind: 'prepare',
          title: 'Complete Durham Tech admissions application and placement testing steps',
          detail: 'Prospective curriculum, continuing-education, visiting, dual-enrollment, and Health & Wellness students apply through Admissions, Registration, and Records (Wynn Center, Building 10, Room 201; admissions@durhamtech.edu; 919-536-7200 ext. 1800) with placement testing and career/student services.',
          action: 'Select your student track and follow enrolment steps on durhamtech.edu/admissions-and-enrollment',
        },
      ]),
    ],
  },

  // ── 13. East & Southeast Asia — Wawasan Open University (Penang, Malaysia) ─
  {
    id: 'wawasan-open-university-standard-and-apel',
    collegeSlug: 'wawasan-open-university',
    university: 'Wawasan Open University',
    name: 'Accredited Bachelor’s, Master’s & Doctorate (Standard & APEL)',
    region: 'east-southeast-asia',
    officialUrl: wouAdm,
    scope: 'Direct online application via standard academic credentials or APEL (Accreditation of Prior Experiential Learning) at Wawasan Open University.',
    intake: 'Published Intake Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(wouAdm, [
        {
          id: 'wou-standard-or-apel-entry',
          kind: 'confirm',
          title: 'Choose Standard academic entry or APEL work-experience entry',
          detail: 'Prospective learners apply directly online for accredited Bachelor’s, Master’s, Doctorate/PhD, or individual courses — either via standard academic qualifications or through APEL (Accreditation of Prior Experiential Learning) for work-experience admission and credit exemptions, with course materials and tutor/learning-centre access included in registration fees.',
          action: 'Review standard entry vs APEL requirements and online application steps on wou.edu.my/admissions-overview/',
        },
      ]),
    ],
  },

  // ── 14. East & Southeast Asia — DISTED College (George Town, Penang) ──────
  {
    id: 'disted-college-penang-pre-university-pathways',
    collegeSlug: 'disted-college-penang',
    university: 'DISTED College',
    name: 'Pre-University Pathways (Cambridge A-Level, SACE International & Foundations)',
    region: 'east-southeast-asia',
    officialUrl: distedPreU,
    scope: 'Direct enrolment into Cambridge A-Level, SACE International, Foundation in Arts, and Foundation in Science programmes in George Town, Penang.',
    intake: 'Published Intake Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(distedPreU, [
        {
          id: 'disted-pre-u-track',
          kind: 'prepare',
          title: 'Select Cambridge A-Level, SACE International, or Foundation track',
          detail: 'DISTED College offers Pre-University programmes including Cambridge A-Level, SACE International, Foundation in Arts, and Foundation in Science at its George Town, Penang campus.',
          action: 'Verify subject combinations, entry grades, and intake dates on disted.edu.my/programme-category-pre-university/',
        },
      ]),
    ],
  },

  // ── 15. India — Nitte (Deemed to be University) (Mangaluru, Karnataka) ────
  {
    id: 'nitte-university-mangaluru-ug-pg-admissions',
    collegeSlug: 'nitte-university',
    university: 'Nitte (Deemed to be University)',
    name: 'UG & PG Programmes Across Mangaluru, Nitte & Bengaluru Campuses',
    region: 'india',
    officialUrl: nitteAdm,
    scope: 'Campus and programme selection across Nitte’s constituent institutes alongside published General and NRI fee schedules.',
    intake: 'AY 2027–28',
    reviewed: reviewedWave20a,
    rules: [
      ...from(nitteAdm, [
        {
          id: 'nitte-campus-and-programme',
          kind: 'prepare',
          title: 'Select campus (Mangaluru, Nitte, or Bengaluru) & target UG/PG programme',
          detail: 'Applicants select their campus and programme on nitte.edu.in/admissions.php to review 2027–28 admission links, constituent institute requirements, statutory approvals, and fee-refund policies (Admissions helpline: +91 95131 88844; info@nitte.edu.in).',
          action: 'Choose your campus and programme admission route on nitte.edu.in/admissions.php',
        },
      ]),
      ...from(nitteFees, [
        {
          id: 'nitte-general-vs-nri-fees',
          kind: 'confirm',
          title: 'Check General vs NRI category fee schedules and hostel listings',
          detail: 'Prospective students review published UG and PG General and NRI fee structures alongside Mangaluru and Nitte campus hostel fee listings on nitte.edu.in/fee-structure.php.',
          action: 'Verify your category tuition and hostel schedule on nitte.edu.in/fee-structure.php',
        },
      ]),
    ],
  },

  // ── 16. India — Srinivas University (Mangaluru, Karnataka) ────────────────
  {
    id: 'srinivas-university-mangaluru-admissions',
    collegeSlug: 'srinivas-university-mangaluru',
    university: 'Srinivas University',
    name: 'UG, PG, Medical/Dental (NEET/KEA) & Ph.D. Admissions',
    region: 'india',
    officialUrl: srinivasAdm,
    scope: 'NEET/KEA medical and dental counselling allotment alongside engineering CET and direct UG/PG/Ph.D. document checklist at Srinivas University.',
    intake: 'AY 2026–27',
    reviewed: reviewedWave20a,
    rules: [
      ...from(srinivasAdm, [
        {
          id: 'srinivas-neet-kea-and-docs',
          kind: 'confirm',
          title: 'Follow NEET/KEA allotment (medical/dental) or submit UG/PG/CET documents',
          detail: 'MBBS, BDS, MD, MS, and MDS seats are filled by NEET rank through Karnataka Examinations Authority (KEA) counselling/allotment, while engineering CET and direct UG/PG/Ph.D. applicants submit SSLC, PUC, degree marks cards, CET admission order (where applicable), and transfer/migration certificates.',
          action: 'Verify your exact counselling or direct admission document checklist on srinivasuniversity.edu.in/pages/admissions.php',
        },
      ]),
    ],
  },

  // ── 17. Australia & NZ Peer — University of Technology Sydney (UTS) ───────
  {
    id: 'uts-sydney-domestic-and-international-admissions',
    collegeSlug: 'university-of-technology-sydney',
    university: 'University of Technology Sydney',
    name: 'Undergraduate, Postgraduate & UTS Online Applications',
    region: 'australia-nz',
    officialUrl: utsApply,
    scope: 'Domestic, international, and UTS Online application pathways, deferral rules, and international A$100 application fee / OSHC / SSAF requirements.',
    intake: 'Published Session Cycle',
    reviewed: reviewedWave20a,
    rules: [
      ...from(utsApply, [
        {
          id: 'uts-application-channel',
          kind: 'confirm',
          title: 'Choose Domestic, International, or UTS Online application channel',
          detail: 'UTS routes applicants across domestic undergraduate/postgraduate channels (checking published course application deadlines on the UTS website), International applications, and 100% online UTS Online postgraduate programmes; UTS notes accepted offers can generally be deferred for 12 months rather than 6 months.',
          action: 'Check your exact domestic, international, or UTS Online entry pathway on uts.edu.au/for-students/admissions-entry/how-to-apply',
        },
      ]),
      ...from(utsIntlFees, [
        {
          id: 'uts-intl-fee-oshc-ssaf',
          kind: 'prepare',
          title: 'International applicants: A$100 application fee, OSHC & annual SSAF',
          detail: 'International UTS applicants pay a non-refundable A$100 application fee (waived for current UTS second-degree applicants and current UTS College students), arrange Overseas Student Health Cover (OSHC) for a student visa, and budget for the annual Student Services and Amenities Fee (SSAF).',
          action: 'Confirm the A$100 fee waiver rules, OSHC, and SSAF obligations on uts.edu.au/for-students/admissions-entry/fees-costs/international-fees',
        },
      ]),
    ],
  },

  // ── 18. Middle East Peer — Middlesex University Dubai (Dubai, UAE) ────────
  {
    id: 'middlesex-university-dubai-admissions',
    collegeSlug: 'middlesex-university-dubai',
    university: 'Middlesex University Dubai',
    name: 'Foundation, Undergraduate, Postgraduate & MBA Admissions',
    region: 'middle-east',
    officialUrl: mdxApply,
    scope: 'January 2027 and September 2027 intake workflow covering Offer of Admission, Student Visa, Transfer Credits, Scholarships, and Accommodation in Dubai Knowledge Park.',
    intake: 'January or September 2027',
    reviewed: reviewedWave20a,
    rules: [
      ...from(mdxApply, [
        {
          id: 'mdx-dubai-intake-and-steps',
          kind: 'prepare',
          title: 'Apply for January 2027 or September 2027 intake & review post-offer steps',
          detail: 'Middlesex University Dubai (Dubai Knowledge Park, Blocks 15, 16, 17 & 19) runs January 2027 and September 2027 intakes across Foundation, Undergraduate, Postgraduate, Executive MBA, and Daytime MBA programmes, with post-offer steps covering Offer of Admission, Student Visa, Transfer Credits, Accommodation, Scholarship, and Tuition Fees.',
          action: 'Review the full Middlesex University Dubai application steps on mdx.ac.ae/admissions/how-to-apply',
        },
      ]),
    ],
  },

  // ── 19. Russia & CIS Peer — Far Eastern Federal University (FEFU) ─────────
  {
    id: 'fefu-vladivostok-international-admissions',
    collegeSlug: 'far-eastern-federal-university',
    university: 'Far Eastern Federal University',
    name: 'Bachelor’s, Specialist, Master’s, Postgraduate & Russian Language Tracks',
    region: 'russia',
    officialUrl: fefuAdm,
    scope: 'FEFU Russky Island international admissions hub covering degree tracks, entrance exams, calendar of admission, scholarships, and visa support.',
    intake: 'Published Admission Calendar',
    reviewed: reviewedWave20a,
    rules: [
      ...from(fefuAdm, [
        {
          id: 'fefu-track-and-intl-office',
          kind: 'prepare',
          title: 'Select degree or Russian-language track and coordinate with FEFU International Office',
          detail: 'Far Eastern Federal University (10 Ajax Bay, Russky Island, Vladivostok 690922) publishes dedicated international admission sections for Bachelor’s and Specialist degrees, Master’s degrees, Postgraduate, Residency, Exchange, Joint-Programs, Russian language courses, Entrance Exams, Scholarships, and Visa Support (FEFU International Admission Office: +7 (423) 265 24 24 ext. 2209; FEFU Vice President for International Relations Office: +7 (423) 265-22-32, interoffice@dvfu.ru).',
          action: 'Check the active Calendar of Admission and entrance-exam instructions on dvfu.ru/en/admission/',
        },
      ]),
    ],
  },
];
