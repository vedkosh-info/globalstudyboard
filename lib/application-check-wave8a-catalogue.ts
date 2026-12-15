// Wave 8A expansion — reviewed programme eligibility profiles for Wave 7C universities and peer-destination universities across all 9 destinations.
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-06.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave8a = '2026-12-06';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const aboIntlMasters = 'https://www.abo.fi/en/study/apply/international-master-programmes/';
const aboLang = 'https://www.abo.fi/en/study/apply/language-requirements/';
const turkuBachelors = 'https://www.turkuamk.fi/en/education/bachelors-degrees/';
const turkuGuide = 'https://www.turkuamk.fi/en/education/guide-for-applicants/';
const tuGrazMasters = 'https://www.tugraz.at/en/studying-and-teaching/degree-and-certificate-programmes/masters-degree-programmes/overview-masters-degree-programmes';
const tuGrazMastersIntl = 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/masters-programme-without-admission-procedure-with-an-international-degree';
const tuGrazEng = 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/proof-of-english-language-competence';
const medUniGrazPhd = 'https://www.medunigraz.at/en/doctoral-programs/phd-programm/phd-application-and-admission';
const medUniGrazIntl = 'https://www.medunigraz.at/en/study-guidance/registration-and-admission/international-educational-background';
const rruIntl = 'https://www.royalroads.ca/future-students/international-students/admission-info-international-students';
const rruEng = 'https://www.royalroads.ca/admission/english-language-requirements';
const kapIntlF1 = 'https://www.kapiolani.hawaii.edu/admissions/international-f-1/';
const vanderbiltSignature = 'https://www.vanderbilt.edu/scholarships/signature/';
const enuForeign = 'https://enu.kz/en/page/applicants/for-foreign-citizens';
const astanaItMaster = 'https://astanait.edu.kz/en/master';
const ritsumeiHowto = 'https://en.ritsumei.ac.jp/e-ug/apply/howto.html';
const kitIgp = 'https://www.kit.ac.jp/en/prospective_student/international-graduate-program/';
const kitMasters = 'https://www.kit.ac.jp/en/prospective_student/masters-programs/';
const ceptBarchAdm = 'https://cept.ac.in/programs/bachelors-in-architecture/admissions';
const ceptIntl = 'https://cept.ac.in/admission-at-cept/international-students-admission-information';
const ceptMupAdm = 'https://cept.ac.in/programs/masters-in-urban-planning/admissions';
const auEngg = 'https://www.andhrauniversity.edu.in/colleges/col-engg.php';
const auAdmin = 'https://www.andhrauniversity.edu.in/administrative-setup.php';
const uasAva = 'https://uas.ac.ae/academies/academy-of-visual-arts/admissions/select-future-major';
const mbruPedDent = 'https://www.mbru.ac.ae/programs/master-of-science-in-pediatric-dentistry/';
const glasgowUgCs = 'https://www.gla.ac.uk/undergraduate/degrees/computingscience/';
const aucklandMinfotech = 'https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/master-of-information-technology-minfotech.html';
const aucklandPgEng = 'https://www.auckland.ac.nz/en/study/applications-and-admissions/entry-requirements/postgraduate-entry-requirements/postgraduate-english-language-requirements.html';
const unswBscCs = 'https://www.unsw.edu.au/study/undergraduate/bachelor-of-computer-science';

export const WAVE8A_PROGRAMMES: CheckProgramme[] = [
  // ── Europe (4) ────────────────────────────────────────────────────────────
  {
    id: 'abo-akademi-english-masters',
    collegeSlug: 'abo-akademi-university',
    university: 'Åbo Akademi University',
    name: 'International Master’s Degree Programmes (9 English-Taught Tracks)',
    region: 'europe',
    officialUrl: aboIntlMasters,
    scope: 'Late-August 2027 start across Åbo Akademi’s nine two-year English-taught master’s programmes in Turku and Vaasa. Studyinfo.fi applications open 7 Jan 2027 (08:00) to 21 Jan 2027 (15:00 Helsinki time).',
    intake: 'Autumn 2027 (7–21 Jan 2027)',
    reviewed: reviewedWave8a,
    validThrough: '2027-01-21',
    rules: [
      ...from(aboIntlMasters, [{
        id: 'bachelor-180-ects-and-studyinfo',
        kind: 'confirm',
        title: 'Accredited bachelor’s degree (180 ECTS / 3 years) and Studyinfo.fi January filing',
        detail: 'Applicants require a nationally recognised bachelor’s degree equivalent to at least 180 ECTS or three years of full-time higher education in a field relevant to the chosen programme. Non-EU/EEA applicants are subject to Finland’s national Studyinfo application fee.',
        action: 'Verify your 180-ECTS bachelor’s alignment and submit on Studyinfo.fi between 7 and 21 January 2027',
      }]),
      ...from(aboLang, [{
        id: 'english-language-eligibility',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 (min 6.0), TOEFL iBT 92 / 4.5 (min 4), PTE 68 (writing 61), C1/C2 or YKI 5',
        detail: 'Åbo Akademi accepts IELTS Academic or Online 6.5 (no band below 6.0; One Skill Retake accepted; General Training excluded), TOEFL iBT 92 (before 21.1.2026) or 4.5 with no band below 4 (after 21.1.2026; institution code 9880; Home Edition accepted), PTE Academic/Online 68 (min 61 writing), C1 Advanced pass C, C2 Proficiency C1, or Finnish YKI level 5 in all four subparts, valid throughout the application period.',
        action: 'Upload a valid IELTS 6.5 (min 6.0), TOEFL 92/4.5, PTE 68 or C1/C2/YKI report before 21 January 2027',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [
          {
            id: 'english-degree-in-accepted-country',
            title: 'Bachelor’s or higher degree taught entirely in English in an accepted country',
            detail: 'A higher education degree taught and assessed entirely in English (with no non-English courses or unaccepted-country transfer credits) from an EU/EEA state, Switzerland, UK, USA, Canada, Australia, New Zealand, India, Singapore, Hong Kong, Nigeria, South Africa or other listed countries satisfies English eligibility.',
            sourceUrl: aboLang,
            checked: reviewedWave8a,
            action: 'Confirm your degree’s language of instruction and country appear on Åbo Akademi’s accepted-country list',
          },
          {
            id: 'former-abo-exchange-20-ects',
            title: 'Former Åbo Akademi exchange student with at least 20 ECTS in English',
            detail: 'Former exchange students at Åbo Akademi University who earned at least 20 ECTS of English-taught studies in one semester are exempt from submitting a separate English test.',
            sourceUrl: aboLang,
            checked: reviewedWave8a,
            action: 'Indicate your Åbo Akademi exchange year in the application if claiming the 20-ECTS exemption',
          },
        ],
      }]),
    ],
  },
  {
    id: 'turku-uas-english-bachelors',
    collegeSlug: 'turku-university-of-applied-sciences',
    university: 'Turku University of Applied Sciences',
    name: 'English-Taught Bachelor’s Degree Programmes (Joint & Separate Applications)',
    region: 'europe',
    officialUrl: turkuBachelors,
    scope: 'Autumn 2027 entry into Turku UAS English-taught BEng, BBA and Bachelor of Social Services degrees (210–240 ECTS). Spring joint application runs 7–21 January 2027 on Studyinfo.fi.',
    intake: 'Autumn 2027 (7–21 Jan 2027)',
    reviewed: reviewedWave8a,
    validThrough: '2027-01-21',
    rules: [
      ...from(turkuGuide, [{
        id: 'studyinfo-and-one-study-right',
        kind: 'confirm',
        title: 'Studyinfo.fi joint or separate application and Finland’s One Study Right Rule',
        detail: 'Applicants apply via Studyinfo.fi in the 7–21 January 2027 joint application or separate applications (non-EU/EEA/Swiss applicants pay the statutory national application fee). Under legislative amendments effective 1 August 2026 for studies starting on or after 1 January 2027, accepting a new degree right terminates existing Finnish study rights at the same or lower level.',
        action: 'Check whether you apply via the 7–21 January joint round or a separate round and review Finland’s One Study Right Rule',
        ways: [{
          id: 'open-uas-path-studies',
          title: 'Open UAS Path Studies route (first-year studies before degree application)',
          detail: 'Prospective students may complete first-year Bachelor’s or Master’s coursework as an Open UAS path student alongside degree cohorts and later apply via the separate Open UAS application.',
          sourceUrl: turkuGuide,
          checked: reviewedWave8a,
          action: 'Review Turku UAS Path Studies dates if building credits through Open UAS first',
        }],
      }]),
      ...from(turkuGuide, [{
        id: 'separate-application-english',
        kind: 'ielts',
        title: 'Separate/rolling/transfer English certificate: IELTS Academic 6.0, TOEFL iBT 60 / 3.5 or PTE 55',
        detail: 'For separate, rolling or transfer applications to English-taught degrees, Turku UAS requires organizer-verifiable IELTS Academic/UKVI/Online 6.0 overall, TOEFL iBT/Home 60 (pre-21 Jan 2026) or 3.5 (from 21 Jan 2026), PTE Academic/Online/UKVI 55, Cambridge B2/C1/C2 scale 169+, TELC B2-C1 (post-1 Oct 2021), Oxford ELLT 6.0 (post-1 Jul 2023), or Finnish YKI 4+ in all subtests.',
        action: 'Prepare an organizer-verifiable IELTS 6.0, TOEFL 60/3.5, PTE 55 or Cambridge 169+ score for separate/transfer rounds',
        ielts: { overall: 6 },
        ways: [{
          id: 'sat-gmat-gre-or-prior-english-degree',
          title: 'SAT, GMAT or GRE route or qualifying English-medium degree/secondary diploma',
          detail: 'Turku UAS states that an English certificate is not required when applying with SAT, GMAT or GRE on eligible separate applications, or with a qualifying entirely English-taught upper secondary or higher education degree from listed countries.',
          sourceUrl: turkuGuide,
          checked: reviewedWave8a,
          action: 'Verify whether your target separate application accepts SAT/GMAT/GRE or your prior English-medium diploma',
        }],
      }]),
    ],
  },
  {
    id: 'tu-graz-english-masters',
    collegeSlug: 'graz-university-of-technology',
    university: 'Graz University of Technology',
    name: 'English-Taught Master’s Degree Programmes (MSc)',
    region: 'europe',
    officialUrl: tuGrazMasters,
    scope: 'Admission with an international bachelor’s degree into TU Graz English-taught MSc programmes (including Computer Science, Data Science, Software Engineering and Management, and Biomedical Engineering).',
    intake: 'Winter & Summer Semesters',
    reviewed: reviewedWave8a,
    rules: [
      ...from(tuGrazMastersIntl, [{
        id: 'tugrazonline-and-legalised-documents',
        kind: 'prepare',
        title: 'TUGRAZonline basic account upload and diplomatically legalised postal credentials',
        detail: 'International degree holders register in TUGRAZonline within third-country deadlines, upload bachelor’s degree certificates and transcripts, and dispatch notarised/legalised physical copies with certified German or English translations to the Registrar’s Office in Graz.',
        action: 'Check Austrian legalisation/apostille rules for your degree country and open a TUGRAZonline applicant account',
      }]),
      ...from(tuGrazEng, [{
        id: 'cefr-c1-english',
        kind: 'ielts',
        title: 'Certified CEFR C1 English: IELTS Academic 7.0, TOEFL iBT 95, PTE Academic 76 or C1 Advanced 180',
        detail: 'All English-taught Master’s programmes at TU Graz require CEFR C1 English proven by a certificate no more than two years old at application: IELTS Academic 7.0 overall, TOEFL iBT 95, PTE Academic 76, Cambridge C1 Advanced (min 180 points/Grade C), Cambridge C2 Proficiency, or Telc English C1.',
        action: 'Include an IELTS Academic 7.0, TOEFL iBT 95, PTE 76 or C1 Advanced 180+ certificate (<= 2 years old) with your application',
        ielts: { overall: 7 },
        ways: [{
          id: 'two-year-english-degree-or-eu-school-exam',
          title: 'Two-year English-taught degree in listed countries or EU/EEA school-leaving English exam',
          detail: 'TU Graz accepts an EU/EEA school-leaving examination in English, or completion of a degree programme in English lasting at least two years in an EU/EEA state, Australia, Canada, New Zealand, Singapore, South Africa, Switzerland, the UK or the USA.',
          sourceUrl: tuGrazEng,
          checked: reviewedWave8a,
          action: 'Check whether your prior >=2-year English degree or EU/EEA school exam meets TU Graz’s C1 exemption',
        }],
      }]),
    ],
  },
  {
    id: 'meduni-graz-phd-programmes',
    collegeSlug: 'medical-university-of-graz',
    university: 'Medical University of Graz',
    name: 'Doctoral Programme in Medical Science (PhD — English-Taught)',
    region: 'europe',
    officialUrl: medUniGrazPhd,
    scope: 'Three-year English-taught PhD tracks (such as Molecular Medicine) at the Medical University of Graz, recruited via advertised employed doctoral calls.',
    intake: 'Advertised PhD Calls',
    reviewed: reviewedWave8a,
    rules: [
      ...from(medUniGrazPhd, [{
        id: 'employed-phd-call-and-english',
        kind: 'prepare',
        title: 'Master’s/diploma qualification, advertised PhD call selection and English proficiency proof',
        detail: 'Unlike German-taught Medicine (UO 202) and Dentistry (UO 203) diploma tracks, Med Uni Graz’s PhD programmes are taught in English as three-year employed doctoral positions (30 hours/week contract). Candidates apply directly during advertised calls and document English proficiency before enrolment.',
        action: 'Monitor Med Uni Graz PhD calls and prepare your Master’s transcripts, research CV and English proficiency proof',
      }]),
      ...from(medUniGrazIntl, [{
        id: 'austrian-universities-act-equivalence',
        kind: 'confirm',
        title: 'Credential equivalence check under § 64 Austrian Universities Act (postal originals)',
        detail: 'Applicants holding non-Austrian degrees submit original or certified academic credentials by post for formal equivalence review by the Rectorate under the Austrian Universities Act.',
        action: 'Prepare apostilled or diplomatically legalised Master’s degree documents for Med Uni Graz verification',
      }]),
    ],
  },

  // ── Canada (2) ────────────────────────────────────────────────────────────
  {
    id: 'royal-roads-first-year-undergraduate',
    collegeSlug: 'royal-roads-university',
    university: 'Royal Roads University',
    name: 'Undergraduate First-Year Entry Programmes',
    region: 'canada',
    officialUrl: rruIntl,
    scope: 'First-year undergraduate admission at Royal Roads University (Greater Victoria, BC), including standard academic entry, international credential review and English proficiency.',
    intake: 'Fall & Cohort Intakes',
    reviewed: reviewedWave8a,
    rules: [
      ...from(rruIntl, [{
        id: 'academic-and-credential-review',
        kind: 'confirm',
        title: 'Secondary credentials (or international evaluation) and MyAdmin online application',
        detail: 'Applicants submit official transcripts (and international credential evaluations where required) via Royal Roads’ online application before requesting study-permit support letters.',
        action: 'Check Royal Roads’ country-specific transcript and credential-evaluation requirements before applying',
      }]),
      ...from(rruEng, [{
        id: 'first-year-english-tier',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 (min 6.0), TOEFL iBT 88 (min 20) / 4.5, PTE-A 60 (min 58) or DET 120 (min 110)',
        detail: 'Undergraduate first-year entry requires official scores within two years: IELTS Academic (centre, online or One Skill Retake) 6.5 overall (no band < 6.0), TOEFL iBT/Home/MyBest 88 (min 20 each) or 4.5 (min 4.5 listening, 4 others), PTE-A 60 (min 58 each), or DET 120 (no subscore < 110).',
        action: 'Send official IELTS 6.5, TOEFL 88/4.5, PTE-A 60 or DET 120 scores directly from the testing agency',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'english-country-credential-or-language-partner',
          title: 'Recognised English-speaking country diploma/degree or RRU language-school pathway',
          detail: 'Applicants may also meet RRU’s English rule by graduating from a recognised college/university diploma or degree in an English-speaking country, or by completing an approved partner language-school pathway.',
          sourceUrl: rruEng,
          checked: reviewedWave8a,
          action: 'Check RRU’s English-speaking country list or approved language-school partners if applying without a test score',
        }],
      }]),
    ],
  },
  {
    id: 'royal-roads-transfer-and-graduate',
    collegeSlug: 'royal-roads-university',
    university: 'Royal Roads University',
    name: 'Third-Year Degree-Completion Transfer & Standard Graduate Programmes',
    region: 'canada',
    officialUrl: rruEng,
    scope: 'Third-year undergraduate block-transfer completion (such as BBA, BCom, BA and BSc) and standard master’s programmes at Royal Roads University.',
    intake: 'Fall, Winter & Blended Cohorts',
    reviewed: reviewedWave8a,
    rules: [
      ...from(rruIntl, [{
        id: 'transfer-or-bachelor-background',
        kind: 'confirm',
        title: 'Two-year post-secondary diploma/60 credits (3rd-year entry) or recognised bachelor’s degree (graduate)',
        detail: 'Third-year entry degrees build on two years of post-secondary study, while graduate programmes require a recognised undergraduate degree (or RRU’s Flexible Admission assessment combining work experience and non-traditional learning).',
        action: 'Confirm your 60-credit transfer eligibility, bachelor’s GPA or RRU Flexible Admission portfolio requirements',
      }]),
      ...from(rruEng, [{
        id: 'upper-level-english-tier',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 (6.5 W/S, 6.0 L/R), TOEFL iBT 88 (24 W) / 4.5 (5 W), PTE-A 60 or DET 120 (115 Prod)',
        detail: 'Third-year entry and standard graduate programmes require IELTS Academic 6.5 overall (min 6.5 writing & speaking, 6.0 listening & reading), TOEFL iBT 88 (min 24 writing, 20 others) or 4.5 (min 5 writing, 4.5 listening, 4 reading/speaking), PTE-A 60 (60 W/S, 58 L/R), or DET 120 (115 production, 110 others). Note: MA Professional Communication, DSocSci and DBA require IELTS 7.0 (min 6.5 each) / TOEFL 100 / DET 130.',
        action: 'Verify your writing and speaking subscores meet RRU’s third-year/graduate tier (or IELTS 7.0 for MAPC/DSocSci/DBA)',
        ielts: { overall: 6.5, eachBand: 6 },
      }]),
    ],
  },

  // ── United States (2) ─────────────────────────────────────────────────────
  {
    id: 'kapiolani-cc-international-f1-associate',
    collegeSlug: 'kapiolani-community-college',
    university: 'Kapiʻolani Community College',
    name: 'Associate Degrees & Credit Programmes (International F-1)',
    region: 'usa',
    officialUrl: kapIntlF1,
    scope: 'Full-time F-1 Associate in Arts / Associate in Science admission at Kapiʻolani Community College (University of Hawaiʻi System, Diamond Head, Honolulu).',
    intake: 'Fall & Spring Semesters',
    reviewed: reviewedWave8a,
    rules: from(kapIntlF1, [
      {
        id: 'uh-filedrop-and-financial-affidavit',
        kind: 'prepare',
        title: 'UH System + Supplementary Forms via UH FileDrop and USD 26,420 financial capability proof',
        detail: 'International F-1 applicants submit the UH System Application Form, Supplementary Information Form, and bank statement/Affidavit of Financial Support showing USD 26,420 for one academic year (USD 8,420 estimated 12-credit tuition/fees + USD 18,000 living expenses) via UH FileDrop. The USD 25 fee is billed only upon acceptance and enrolment.',
        action: 'Upload the UH System Application, Supplementary Form and USD 26,420 financial documentation via UH FileDrop',
      },
      {
        id: 'english-credit-placement',
        kind: 'ielts',
        title: 'Credit placement: IELTS 6.0, DET 95, TOEFL 4 (code 4377), B2 First or TOEIC 650 (<= 2 years old)',
        detail: 'Scores within two years place F-1 students into ESOL 94 plus credit classes at IELTS 6.0, Duolingo 95 (75+ production; changing to 105 in Fall 2027), TOEFL 4, Cambridge FCE (B2), EIKEN 2A (2150) or TOEIC 650; direct ESL 100 placement starts at IELTS 7.5 (7.0 from Fall 2027), DET 125 (135 from Fall 2027), TOEFL 5 or CAE.',
        action: 'Submit an English score <= 2 years old (institution code 4377 for TOEFL) for ESOL 94 or ESL 100 credit placement',
        ielts: { overall: 6 },
        ways: [{
          id: 'intensive-english-program-iep',
          title: 'Intensive English Program (IEP) entry at IELTS 4.5, DET 70, TOEFL 2 or TOEIC 430',
          detail: 'Applicants below ESOL 94 credit thresholds may enter Kapiʻolani CC’s non-credit Intensive English Program (IEP) with IELTS 4.5, DET 70 (production 50), TOEFL 2, EIKEN Pre-2, Cambridge PET or TOEIC 430 before advancing to credit classes.',
          sourceUrl: kapIntlF1,
          checked: reviewedWave8a,
          action: 'Check Kapiʻolani CC’s IEP tier if starting in intensive English before credit-bearing Associate courses',
        }],
      },
    ]),
  },
  {
    id: 'vanderbilt-cornelius-vanderbilt-freshman',
    collegeSlug: 'vanderbilt-university',
    university: 'Vanderbilt University',
    name: 'First-Year Undergraduate Admission with Cornelius Vanderbilt Scholarship Consideration',
    region: 'usa',
    officialUrl: vanderbiltSignature,
    scope: 'First-year undergraduate admission at Vanderbilt University paired with the MyAppVU Signature Merit Scholarship application (full tuition plus immersive summer stipend).',
    intake: 'Fall Entry (Merit App 1 Dec)',
    reviewed: reviewedWave8a,
    rules: from(vanderbiltSignature, [
      {
        id: 'freshman-admission-before-myappvu',
        kind: 'prepare',
        title: 'Complete freshman admission application first to unlock the MyAppVU scholarship portal',
        detail: 'Vanderbilt selection committees review the entire freshman admission file alongside the separate Cornelius Vanderbilt Scholarship application submitted inside the MyAppVU applicant portal (Blair School of Music applicants are also evaluated on audition scores).',
        action: 'Submit your Vanderbilt freshman admission file early enough to complete the separate MyAppVU merit application by December 1',
      },
      {
        id: 'gpa-renewal-and-need-aid-topup',
        kind: 'confirm',
        title: 'Academic/leadership selection, 3.0 renewal GPA and supplemental need-based aid policy',
        detail: 'Cornelius Vanderbilt Scholars receive full tuition plus a one-time summer immersive stipend after sophomore or junior year (renewable with at least a 3.0 GPA), and Vanderbilt provides additional need-based aid if demonstrated need exceeds full tuition.',
        action: 'Review Vanderbilt’s December 1 signature scholarship deadline and submit need-based aid forms if your need exceeds tuition',
      },
    ]),
  },

  // ── Russia & CIS (2) ──────────────────────────────────────────────────────
  {
    id: 'enu-astana-foreign-citizens',
    collegeSlug: 'eurasian-national-university',
    university: 'L.N. Gumilyov Eurasian National University',
    name: 'Bachelor’s & Master’s Admission for Foreign Citizens (AIS Platonus)',
    region: 'russia',
    officialUrl: enuForeign,
    scope: 'Foreign-citizen admission at L.N. Gumilyov Eurasian National University (Astana, Kazakhstan) via March and June–July AIS Platonus interview windows and offline August contract enrolment.',
    intake: 'September (Apply Mar / Jun–Jul)',
    reviewed: reviewedWave8a,
    rules: from(enuForeign, [
      {
        id: 'ais-platonus-interview-windows',
        kind: 'prepare',
        title: 'AIS Platonus «Applicant» registration (1–31 Mar or 15 Jun–25 Jul) and online faculty interview',
        detail: 'Foreign citizens upload PDFs in AIS Platonus (or apply in person at Kazhymukan Street 13A, Astana) during 1–31 March (interviews 6–10 April) or 15 June–25 July (interviews 14–26 July) and sit the faculty’s online admission interview.',
        action: 'Register in AIS Platonus during the March or June–July window and review your faculty’s interview syllabus',
      },
      {
        id: 'translations-form-075u-and-offline-contract',
        kind: 'confirm',
        title: 'Notarised Kazakh/Russian translations, Form 075/u medical exams, solvency proof & offline enrolment by 28 Aug',
        detail: 'Contractual enrolment (completed offline before 28 August) requires notarised Kazakh or Russian translations of your passport and diploma, Form 075/u medical certificate with chest fluorography plus HIV/TB/syphilis screening under Kazakhstan healthcare rules, and a solvency certificate (ticking study-visa support in AIS Platonus if needed).',
        action: 'Prepare notarised Kazakh/Russian translations, medical certificates and solvency proof before 28 August offline enrolment',
        ways: [{
          id: 'kultegin-and-gumilyov-post-enrolment-awards',
          title: 'Post-enrolment Kultegin (Bachelor’s) and Gumilyov (Master’s) scholarship competition',
          detail: 'After contractual enrolment at ENU, foreign students with top academic indicators and university research/social engagement may enter the annual two-stage competition for Kultegin (2 Bachelor’s places) or Gumilyov (2 Master’s places) covering tuition, accommodation and monthly stipend.',
          sourceUrl: enuForeign,
          checked: reviewedWave8a,
          action: 'Check ENU’s post-enrolment Kultegin and Gumilyov competition announcement after signing your study contract',
        }],
      },
    ]),
  },
  {
    id: 'astana-it-english-masters',
    collegeSlug: 'astana-it-university',
    university: 'Astana IT University',
    name: 'Two-Year English-Taught Master’s Programmes (M094 IT & M072 Management)',
    region: 'russia',
    officialUrl: astanaItMaster,
    scope: 'Two-year English-medium scientific-pedagogical Master’s degrees at Astana IT University across Applied AI, Computer Science & Engineering, Data Analytics, Cybersecurity and Project Management.',
    intake: 'Aug 15–28 & Dec 26–Jan 10',
    reviewed: reviewedWave8a,
    rules: from(astanaItMaster, [
      {
        id: 'comprehensive-testing-75-of-150',
        kind: 'confirm',
        title: 'Kazakhstan Comprehensive Testing (CT): minimum 75/150 points with section floors',
        detail: 'Applicants sit National Testing Center Comprehensive Testing (summer registration 1 Jun–8 Jul, testing 20 Jul–10 Aug; winter registration 28 Oct–10 Nov, testing 18 Nov–11 Dec) and need at least 75/150 points: >= 25 in foreign language, >= 7 in learning readiness, and >= 7 in each of the two profile subjects.',
        action: 'Register for Kazakhstan’s Comprehensive Testing (CT) and target >= 75/150 with >= 25 in foreign language',
        ways: [{
          id: 'ct-exemption-and-foreign-nostrification',
          title: 'Published CT exemption procedure and foreign-diploma nostrification',
          detail: 'Astana IT University publishes a Comprehensive Testing exemption procedure alongside notarised translation, foreign higher-education nostrification, and optional IELTS/TOEFL iBT/TOEFL ITP/APTIS certificate submission.',
          sourceUrl: astanaItMaster,
          checked: reviewedWave8a,
          action: 'Review AITU’s CT exemption rules and arrange notarised translation plus Kazakhstan nostrification for foreign degrees',
        }],
      },
      {
        id: 'my-du-mobile-and-in-person-originals',
        kind: 'prepare',
        title: 'My DU Mobile document upload followed by mandatory in-person original submission at Mangilik El C1',
        detail: 'Uploading files in the My DU Mobile app provides preliminary approval only; full enrolment requires bringing original diplomas, Form 075 medical records (with chest X-ray and eGov certificates) and the 40% first-tranche fee receipt (for self-funded students) in person or via notarised proxy.',
        action: 'Submit preliminary files in My DU Mobile and schedule in-person original delivery at EXPO Block C1 by August 28',
      },
    ]),
  },

  // ── East & Southeast Asia (2) ─────────────────────────────────────────────
  {
    id: 'ritsumeikan-gla-english-undergraduate',
    collegeSlug: 'ritsumeikan-university',
    university: 'Ritsumeikan University',
    name: 'College of Global Liberal Arts (GLA — RU-ANU Dual Degree Track)',
    region: 'east-southeast-asia',
    officialUrl: ritsumeiHowto,
    scope: 'April and September AO Admissions (English Basis) via The Admissions Office (TAO) into Ritsumeikan’s English-medium GLA dual-degree track with The Australian National University.',
    intake: 'April & September Enrollment',
    reviewed: reviewedWave8a,
    rules: from(ritsumeiHowto, [
      {
        id: 'twelve-year-schooling-and-tao',
        kind: 'confirm',
        title: '12-year secondary curriculum (or IB / A-Level / Abitur / GED / MEXT-designated 11-year) via TAO',
        detail: 'Applicants must complete a standard 12-year school curriculum, an accredited international school (WASC, NEASC, Cognia, COBIS, CIS or ACSI), IB Diploma, GCE/International A-Level, Abitur, European Baccalaureate, GED (age 18+), or a MEXT-designated 11-year curriculum (such as Kazakhstan, Russia or Uzbekistan) before April 1 or September 26 enrollment.',
        action: 'Confirm your secondary credential meets Ritsumeikan’s eligibility list (or request individual review 3 weeks before opening)',
      },
      {
        id: 'gla-single-sitting-english',
        kind: 'ielts',
        title: 'Single-sitting IELTS Academic 6.5 (min 6.0), TOEFL iBT 81 / 4, PTE 64 (min 60) or C1 Advanced 169',
        detail: 'GLA requires a test taken within two years before the application deadline (TOEFL Home Edition, MyBest, TOEFL Essentials, IELTS Online and IELTS One Skill Retake are NOT accepted): IELTS Academic 6.5 (min 6.0 each), TOEFL iBT 81 (16 R/L, 19 W/S pre-21 Jan 2026) or 4 (3.5 R/L/S, 4 W from 21 Jan 2026), PTE Academic 64 (min 60 each), or C1 Advanced 169 (163 R/L, 170 W, 179 S). Separate ANU evaluation applies after Ritsumeikan entry.',
        action: 'Book an in-centre single-sitting IELTS Academic 6.5 (min 6.0), TOEFL iBT 81/4 or PTE 64 within 2 years of your TAO deadline',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'group-a-citizenship-and-senior-secondary',
          title: 'Score waiver for Group A country citizens with >=1 year of English Year 11/12 study',
          detail: 'GLA waives English test submission for citizens of a listed Group A country (such as USA, UK, Australia, Canada excluding Quebec, Ireland, New Zealand, Singapore, South Africa, India is not Group A — check list) with at least one full-time year of Year 11/12 in English in a Group A system, or qualifying full English-medium schooling.',
          sourceUrl: ritsumeiHowto,
          checked: reviewedWave8a,
          action: 'Check Ritsumeikan’s Application Handbook Section 7.(3) waiver criteria before omitting an English test score',
        }],
      },
    ]),
  },
  {
    id: 'kyoto-tech-igp-graduate',
    collegeSlug: 'kyoto-institute-of-technology',
    university: 'Kyoto Institute of Technology',
    name: 'International Graduate Program (IGP — English-Taught Master’s & Doctoral)',
    region: 'east-southeast-asia',
    officialUrl: kitIgp,
    scope: 'English-taught Master’s and Doctoral research admission under the International Graduate Program at Kyoto Institute of Technology (Matsugasaki campus, Sakyo-ku, Kyoto).',
    intake: 'April & Autumn Intakes',
    reviewed: reviewedWave8a,
    rules: [
      ...from(kitIgp, [{
        id: 'prior-supervisor-consent-and-cefr-b2',
        kind: 'prepare',
        title: 'Advance KIT faculty supervisor consent and CEFR B2 English proficiency documentation',
        detail: 'IGP applicants must identify a prospective academic supervisor in KIT’s researcher directory, secure informal supervision agreement before applying, and submit proof of CEFR B2 or higher English proficiency.',
        action: 'Contact a prospective KIT laboratory supervisor and prepare a CEFR B2+ English proficiency score report',
      }]),
      ...from(kitMasters, [{
        id: 'japanese-track-toeic-distinction',
        kind: 'confirm',
        title: 'Distinguish English-taught IGP from Japanese-medium Special Admissions (official TOEIC required)',
        detail: 'Regular KIT Master’s majors outside IGP and the Chiang Mai joint Architecture track conduct classes and entrance exams in Japanese and require an official TOEIC score report for privately financed international graduate screening.',
        action: 'Confirm you are applying under the English-medium IGP call rather than the Japanese-medium Special Admissions track',
      }]),
    ],
  },

  // ── India (3) ─────────────────────────────────────────────────────────────
  {
    id: 'cept-barch-undergraduate',
    collegeSlug: 'cept-university',
    university: 'CEPT University',
    name: 'Bachelor of Architecture (B.Arch — 5 Years, 200 Credits)',
    region: 'india',
    officialUrl: ceptBarchAdm,
    scope: 'Five-year Council of Architecture-aligned B.Arch admission at CEPT University (Ahmedabad): 90 All-India seats filled by CEPT and 30 Gujarat ACPC seats, plus international equivalence entry.',
    intake: 'July/August (Apply by mid-Jun)',
    reviewed: reviewedWave8a,
    rules: [
      ...from(ceptBarchAdm, [{
        id: 'ten-plus-two-pcm-and-valid-nata',
        kind: 'confirm',
        title: '10+2 with Physics & Maths (>=45% single-board aggregate) or 10+3 Maths Diploma, plus valid NATA',
        detail: 'All-India CEPT seats (75% = 90 of 120 seats) require passing 10+2 from a single board with Physics and Mathematics compulsory plus a listed third subject with >=45% aggregate (or a 10+3 Diploma with Mathematics >=45%) and a valid NATA score. Merit rank weights 50% 10+2 aggregate + 50% NATA score; fees are due within 2–3 working days of an email offer.',
        action: 'Register for NATA and submit your All-India application at admissions.cept.ac.in (or via gujacpc.admissions.nic.in for GoG seats)',
        ways: [{
          id: 'international-aiu-and-studio-portfolio',
          title: 'Overseas secondary school route via AIU equivalence, digital portfolio and video interview',
          detail: 'Candidates educated outside India apply with Council of Architecture minimum subjects, Association of Indian Universities (AIU) equivalence, English transcripts, a digital studio portfolio and an online video-conference interview.',
          sourceUrl: ceptIntl,
          checked: reviewedWave8a,
          action: 'Arrange AIU equivalence and prepare a digital design portfolio if applying from a school outside India',
        }],
      }]),
    ],
  },
  {
    id: 'cept-mup-urban-planning',
    collegeSlug: 'cept-university',
    university: 'CEPT University',
    name: 'Master’s in Urban Planning (MUP — 2 Years, 80 Credits)',
    region: 'india',
    officialUrl: ceptMupAdm,
    scope: 'Two-year full-time Master of Planning (Urban Planning) at CEPT Faculty of Planning (99 University seats + 33 Gujarat Government seats; common Semester 1 Foundation Program).',
    intake: 'July/August (Apply by Jul)',
    reviewed: reviewedWave8a,
    rules: from(ceptMupAdm, [
      {
        id: 'qualifying-degree-50-percent',
        kind: 'confirm',
        title: 'Eligible >=4-year Bachelor’s (B.Arch/B.Plan/Civil/Law/Social Science) or Master’s with >=50% (45% reserved)',
        detail: 'National and international applicants need at least 50% aggregate marks (45% for reserved categories) in an eligible >=4-year Bachelor’s or Master’s degree, with an official university CGPA-to-percentage conversion formula where graded on GPA.',
        action: 'Check CEPT’s eligible degree list for MUP and obtain your university’s official CGPA-to-percentage conversion document',
      },
      {
        id: 'gate-ugcnet-or-cept-pg-test-and-portfolio',
        kind: 'prepare',
        title: 'Mandatory GATE / UGC NET / GRE or home-based CEPT PG Test, <=25 MB PDF portfolio & Stage 2 interview',
        detail: 'National applicants submit a valid GATE or UGC NET scorecard above cutoff or sit the online home-based CEPT PG Test (Verbal English, Logical Reasoning & Mathematical Ability; note GATE carries no GATE stipend at CEPT). International applicants submit a valid GRE (<=2 years) or sit the CEPT PG Test. All candidates upload a signed/stamped <=25 MB PDF portfolio, SOP, two referee letters and complete Stage 2 online interviews.',
        action: 'Upload your <=25 MB signed PDF portfolio, two referee contacts, and GATE/UGC NET/GRE score (or sit the online CEPT PG Test)',
      },
    ]),
  },
  {
    id: 'andhra-university-pg-engineering',
    collegeSlug: 'andhra-university',
    university: 'Andhra University',
    name: 'College of Engineering Postgraduate Programmes (M.Tech — North Campus)',
    region: 'india',
    officialUrl: auEngg,
    scope: 'Postgraduate engineering admission across 28 PG programmes at Andhra University College of Engineering (North Campus, Waltair, Visakhapatnam).',
    intake: 'Annual State / University Cycle',
    reviewed: reviewedWave8a,
    rules: [
      ...from(auEngg, [{
        id: 'btech-and-gate-or-state-pg-cet',
        kind: 'confirm',
        title: 'Relevant B.E./B.Tech qualification and GATE or Andhra Pradesh postgraduate engineering admission channel',
        detail: 'Domestic candidates enter Andhra University’s 28 postgraduate engineering programmes through Andhra Pradesh state admission counselling and the Directorate of Admissions, with GATE-qualified pathways at postgraduate level.',
        action: 'Verify your GATE or Andhra Pradesh state PG engineering counselling eligibility with AU’s Directorate of Admissions',
      }]),
      ...from(auAdmin, [{
        id: 'international-student-affairs-visakhapatnam',
        kind: 'prepare',
        title: 'International credential review & hostel onboarding via Dean of International Student Affairs',
        detail: 'Foreign nationals apply through Andhra University’s Office of the Dean of International Student Affairs in Visakhapatnam for degree equivalence verification, seat allotment and International Students Hostel onboarding.',
        action: 'Submit foreign academic transcripts to AU’s Office of the Dean of International Student Affairs before applying for an Indian student visa',
      }]),
    ],
  },

  // ── Middle East (2) ───────────────────────────────────────────────────────
  {
    id: 'uas-sharjah-visual-arts',
    collegeSlug: 'university-of-the-arts-sharjah',
    university: 'University of the Arts Sharjah',
    name: 'Academy of Visual Arts Bachelor’s & Master’s Programmes',
    region: 'middle-east',
    officialUrl: uasAva,
    scope: 'Spring 2027 and Fall 2027 studio-based BFA, MA and MIA admission at the Academy of Visual Arts, University of the Arts Sharjah (CAA-accredited, University City, Sharjah).',
    intake: 'Spring 2027 & Fall 2027',
    reviewed: reviewedWave8a,
    rules: from(uasAva, [
      {
        id: 'my-uas-academic-and-portfolio',
        kind: 'prepare',
        title: 'Academic transcripts, English proficiency evidence and studio portfolio via MY UAS portal',
        detail: 'Applicants submit required secondary or undergraduate qualifications, proof of English language proficiency, and creative supporting materials through the MY UAS online application portal for Fine Arts, Fashion Design & Textiles, Interior Design, Visual Communication or Art History & Museum Studies.',
        action: 'Prepare your academic transcripts, English proficiency documentation and creative portfolio for the MY UAS portal',
      },
    ]),
  },
  {
    id: 'mbru-dubai-msc-pediatric-dentistry',
    collegeSlug: 'mohammed-bin-rashid-university-of-medicine-and-health-sciences',
    university: 'Mohammed Bin Rashid University of Medicine and Health Sciences',
    name: 'Master of Science in Pediatric Dentistry (3 Years)',
    region: 'middle-east',
    officialUrl: mbruPedDent,
    scope: 'Full-time three-year clinical, academic and research MSc in Pediatric Dentistry at MBRU’s Hamdan Bin Mohammed College of Dental Medicine in Dubai. Closes 25 January 2027.',
    intake: '2027–28 (Deadline 25 Jan 2027)',
    reviewed: reviewedWave8a,
    validThrough: '2027-01-25',
    rules: from(mbruPedDent, [
      {
        id: 'dental-degree-edree-and-practical-mmi',
        kind: 'confirm',
        title: 'B.D.S./D.D.S./D.M.D. (3.00/4.00 cGPA), >=1-year internship, EDREE/SDLE & Feb 2027 MMI/practical exam',
        detail: 'Applicants require a dental degree (3.00/4.00 cGPA; ECE General with Grade Average if awarded outside the UAE), at least one year of internship (typically not out of clinical practice >24 months), two employer/institution references, and passing the Emirates Dental Residency Entry Examination (EDREE) or Saudi Dental Licensing Examination (SDLE), followed by 24–28 Feb 2027 interviews/MMI and unified practical hands-on assessment.',
        action: 'Verify your 3.00 dental cGPA, >=1-year internship, ECE evaluation (if non-UAE) and EDREE/SDLE results before 25 January 2027',
        ways: [{
          id: 'conditional-cgpa-250-to-299',
          title: 'Conditional admission consideration for 2.50–2.99 dental cGPA',
          detail: 'MBRU states that applicants with a cGPA between 2.50 and 2.99 (or equivalent) may be considered for conditional admission, requiring a minimum 3.0/4.0 cGPA by the end of Semester 1 (excluding Specialty Clinical Training).',
          sourceUrl: mbruPedDent,
          checked: reviewedWave8a,
          action: 'Review MBRU’s Semester 1 3.0 cGPA retention rule if applying with a 2.50–2.99 dental cGPA',
        }],
      },
      {
        id: 'english',
        kind: 'ielts',
        title: 'Mandatory IELTS Academic 6.0 (min 5.5) or TOEFL iBT 80 (min 20 Writing) by 25 January 2027',
        detail: 'All applicants—regardless of medium of study or nationality—must submit IELTS Academic 6.0 overall (no skill < 5.5; One Skill Retake accepted; IELTS Indicator excluded) or TOEFL iBT 80 (minimum 20 in Writing; MyBest and PBT excluded) taken within the last two years.',
        action: 'Upload a valid IELTS Academic 6.0 (min 5.5) or TOEFL iBT 80 (min 20 Writing) report by 25 January 2027',
        ielts: { overall: 6, eachBand: 5.5 },
      },
    ]),
  },

  // ── United Kingdom & Ireland (1) ──────────────────────────────────────────
  {
    id: 'glasgow-bsc-computing-science',
    collegeSlug: 'university-of-glasgow',
    university: 'University of Glasgow',
    name: 'Computing Science BSc (Hons) / MSci (UCAS G400 / G402)',
    region: 'uk-ireland',
    officialUrl: glasgowUgCs,
    scope: 'September 2027 entry into the four-year BSc (Hons) (G400) or five-year MSci (G402) in Computing Science at the University of Glasgow’s Gilmorehill campus.',
    intake: 'September 2027 (UCAS)',
    reviewed: reviewedWave8a,
    rules: from(glasgowUgCs, [
      {
        id: 'ucas-and-faster-route-option',
        kind: 'confirm',
        title: 'UCAS G400/G402 application and optional Faster Route direct Honours-track exemption',
        detail: 'Applicants apply via UCAS for standard four-year Scottish BSc (Hons) or five-year MSci study; candidates with exceptional computing/academic grades may qualify for the Computing Science Faster Route (completing BSc Hons in 3 years or MSci in 4 years), while international students below direct entry may apply to Glasgow International College foundation certificates.',
        action: 'Check University of Glasgow 2027 Computing Science grade tariffs (and Faster Route criteria) before submitting UCAS',
      },
      {
        id: 'english-within-2y5m',
        kind: 'ielts',
        title: 'Single-test IELTS Academic 6.5 (min 6.0), TOEFL iBT 92 (min 4.5), PTE 59 (min 59) or DET 120 (120 W)',
        detail: 'Tests must be taken within 2 years 5 months of start date in a single test (IELTS One Skill Retake and TOEFL MyBest/Home accepted): IELTS Academic/Online 6.5 (no subtest < 6.0), TOEFL iBT 90 (R20, L19, S19, W21 up to 20 Jan 2026) or 92 (no subtest < 4.5 from 21 Jan 2026), PTE Academic 59 (all subtests >= 59), CAE/CPE 176 (min 169), or DET 120 (writing 120, min 110).',
        action: 'Meet IELTS 6.5 (min 6.0), TOEFL 92 (min 4.5), PTE 59 or DET 120 within 2 years 5 months of September 2027',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'school-english-or-ukvi-majority-degree',
          title: 'Qualifying school English (IGCSE C / CBSE & ISC 80% / IB / HKDSE 4) or majority-English degree',
          detail: 'Glasgow accepts listed school English grades—including IGCSE First Language C, CBSE/ISC English 80%, IB English A SL5/HL5 or B SL6/HL5, HKDSE 4 and WAEC C6—or >=2 years of an undergraduate degree (or >=9 months Master’s) completed in a UKVI majority-English country within 6 years.',
          sourceUrl: glasgowUgCs,
          checked: reviewedWave8a,
          action: 'Check whether your CBSE/ISC 80%, IGCSE/IB English grade or majority-English degree waives a separate test',
        }],
      },
    ]),
  },

  // ── Australia & New Zealand (2) ───────────────────────────────────────────
  {
    id: 'auckland-master-of-information-technology',
    collegeSlug: 'university-of-auckland',
    university: 'University of Auckland',
    name: 'Master of Information Technology (MInfoTech — 120, 180 or 240 Points)',
    region: 'australia-nz',
    officialUrl: aucklandMinfotech,
    scope: '2027 City Campus entry into the ICT Graduate School MInfoTech (including a compulsory 60-point, 10-week full-time industry internship). Semester One starts 1 March 2027; Semester Two starts 19 July 2027.',
    intake: 'Mar 2027, Jul 2027 & Nov (240pt)',
    reviewed: reviewedWave8a,
    rules: [
      ...from(aucklandMinfotech, [{
        id: 'points-tier-and-internship',
        kind: 'confirm',
        title: 'Select 120-, 180- or 240-point MInfoTech structure matching your prior ICT background',
        detail: 'Auckland offers 120-point, 180-point and 240-point MInfoTech tracks (all incorporating a 60-point, 10-week industry internship; the 240-point track adds foundational COMPSCI 718 & 719 and is the only track open for the November Late Year Term intake).',
        action: 'Match your undergraduate background to the 120-, 180- or 240-point MInfoTech structure in Auckland’s Curriculum Catalogue',
      }]),
      ...from(aucklandPgEng, [{
        id: 'postgraduate-english-requirement',
        kind: 'ielts',
        title: 'IELTS Academic 6.5 (min 6.0), TOEFL iBT 90 (21 W) / 4.5 (4.5 W), PTE 58 (min 50) or C1/C2 176 (min 169)',
        detail: 'Postgraduate applicants whose first language is not English need a single-sitting test within two years of start date (IELTS One Skill Retake within 60 days accepted): IELTS Academic 6.5 (no band < 6.0), TOEFL iBT 90 (writing 21) or 6-point scale 4.5 (writing 4.5; code 9481), PTE Academic 58 (no communicative score < 50), or C1/C2 176 (min 169).',
        action: 'Submit IELTS Academic 6.5 (min 6.0), TOEFL 90/4.5 or PTE 58 (or authorise Auckland code 9481) within 2 years of start',
        ielts: { overall: 6.5, eachBand: 6 },
        ways: [{
          id: 'ela-epps-or-fcerteap-grade-b-minus',
          title: 'English Language Academy FCertEAP or EPPS pathway (minimum grade B-)',
          detail: 'Conditional-offer holders may satisfy Auckland’s IELTS 6.5 postgraduate requirement by completing the Foundation Certificate in English for Academic Purposes (FCertEAP) or English Pathway for Postgraduate Studies (EPPS) with at least a B- grade.',
          sourceUrl: aucklandPgEng,
          checked: reviewedWave8a,
          action: 'Consider Auckland’s English Language Academy FCertEAP or EPPS (B- target) if holding a conditional academic offer',
        }],
      }]),
    ],
  },
  {
    id: 'unsw-bsc-computer-science-3778',
    collegeSlug: 'unsw-sydney',
    university: 'UNSW Sydney',
    name: 'Bachelor of Science (Computer Science) (Program 3778 / UAC 425800)',
    region: 'australia-nz',
    officialUrl: unswBscCs,
    scope: 'Three-year Australian Computer Society-accredited Bachelor of Science (Computer Science) at UNSW Kensington campus across Terms 1, 2 and 3 (note UNSW transitions to a Flex-Semester calendar from 2028).',
    intake: 'Terms 1, 2 & 3',
    reviewed: reviewedWave8a,
    rules: from(unswBscCs, [
      {
        id: 'uac-or-direct-international-application',
        kind: 'confirm',
        title: 'Domestic UAC 425800 selection rank (93.0 lowest in 2026) or UNSW international online application',
        detail: 'Australian/NZ citizens and Australian PRs apply via UAC (code 425800; 2026 lowest selection rank 93.0 ATAR + adjustment factors), whereas international applicants apply via apply.unsw.edu.au against UNSW’s overseas secondary/foundation entry tables and English proficiency policy.',
        action: 'Check UNSW Program 3778 entry tables for your secondary qualification and apply via UAC (domestic) or apply.unsw.edu.au (international)',
      },
    ]),
  },
];
