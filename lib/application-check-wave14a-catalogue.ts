// Wave 14A expansion — reviewed programme eligibility profiles for all 16 Wave 13B institutions
// plus Khalifa University (Abu Dhabi) for 9/9 peer-destination parity (17 routes total).
// Every rule and published pathway cites a live HTTP 200 non-root https:// official university page verified on 2026-12-13.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave14a = '2026-12-13';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const bathSpaCourses = 'https://www.bathspa.ac.uk/courses/';
const bathSpaIntl = 'https://www.bathspa.ac.uk/students/international/';
const bathColSearch = 'https://www.bathcollege.ac.uk/course-search';
const bathColFees = 'https://www.bathcollege.ac.uk/student-information/funding-and-fees';
const unilImmat = 'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html';
const ehlBach = 'https://www.ehl.edu/en/study/bachelor-degree-in-hospitality/admissions-and-fees';
const ehlAhes = 'https://www.ehl.edu/en/study/fees-for-bachelor-students-eligible-for-a-hes';
const ficReqs = 'https://www.fraseric.ca/admissions/admission-requirements/';
const ficEng = 'https://www.fraseric.ca/admissions/english-requirements/';
const psiMsc = 'https://perimeterinstitute.ca/training/masters-program';
const mplsAdm = 'https://minneapolis.edu/admissions';
const dunFirst = 'https://dunwoody.edu/admission-aid/admissions/first-year/';
const dunIntl = 'https://dunwoody.edu/admission-aid/admissions/international/';
const griffApply = 'https://www.griffithcollege.edu.au/how-apply/apply-now/';
const griffFaq = 'https://www.griffithcollege.edu.au/about/faqs/international-students/';
const envEnrol = 'https://www.envirotech.edu.au/enrolment-process';
const envIntl = 'https://www.envirotech.edu.au/international-student-services';
const cnuAdm = 'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html';
const hanbatAdm = 'https://www.hanbat.ac.kr/eng/sub03_01.do';
const nntuCommon = 'https://www.nntu.ru/sveden/common';
const nntuInter = 'https://www.nntu.ru/sveden/inter/';
const mininEdu = 'https://mininuniver.ru/sveden/education/';
const mininInter = 'https://mininuniver.ru/sveden/inter/';
const iihmrAdm = 'https://iihmr.edu.in/admission/about-admission';
const iihmrMba = 'https://iihmr.edu.in/program/mba-hospital-and-health-management';
const mujAdm = 'https://jaipur.manipal.edu/admissions.php';
const mujCse = 'https://jaipur.manipal.edu/fosta/b-tech-computer-science-engineering.php';
const kuUg = 'https://www.ku.ac.ae/undergraduate-admissions';

export const WAVE14A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Bath Spa University (Bath, England) ─────────────────
  {
    id: 'bath-spa-university-undergraduate-ucas-and-direct',
    collegeSlug: 'bath-spa-university',
    university: 'Bath Spa University',
    name: 'BA / BSc (Hons) Full-Time Undergraduate (Newton Park, Sion Hill & Locksbrook)',
    region: 'uk-ireland',
    officialUrl: bathSpaCourses,
    scope: 'Full-time undergraduate entry across Bath Spa University’s Bath campuses (Creative Industries, Education, Humanities, Business and Sciences) for UK Home and international applicants.',
    intake: 'September 2027 (UCAS / Direct)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(bathSpaCourses, [
        {
          id: 'subject-tariff-and-portfolio-audition-check',
          kind: 'confirm',
          title: 'Course-specific UCAS tariff points plus portfolio or audition tracks',
          detail: 'Entry requirements at Bath Spa vary sharply by discipline: creative arts, music, performing arts and design programmes frequently add portfolio, showreel or audition assessments alongside standard Level 3 qualifications.',
          action: 'Check the exact UCAS tariff and any portfolio or audition brief on your target bathspa.ac.uk course page',
        },
      ]),
      ...from(bathSpaIntl, [
        {
          id: 'international-english-and-student-visa-checks',
          kind: 'confirm',
          title: 'International credential equivalency, English test and UKVI CAS readiness',
          detail: 'International applicants requiring a UK Student visa must meet Bath Spa’s country-specific academic equivalency and Secure English Language Test rules before a Confirmation of Acceptance for Studies (CAS) is issued.',
          action: 'Verify country equivalency, accepted English scores and deposit timelines on bathspa.ac.uk/students/international/',
        },
      ]),
    ],
  },

  // ── 2. UK & Ireland — Bath College (Bath, England) ────────────────────────
  {
    id: 'bath-college-higher-education-hnc-hnd-foundation',
    collegeSlug: 'bath-college',
    university: 'Bath College',
    name: 'Higher Education Programmes (HNC, HND & Foundation Degrees — City Centre & Somer Valley)',
    region: 'uk-ireland',
    officialUrl: bathColSearch,
    scope: 'Vocational Higher Education qualifications (Level 4 HNC, Level 5 HND and validated Foundation Degrees) delivered at Bath College’s City Centre and Somer Valley campuses.',
    intake: 'September 2027 (UCAS / Direct)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(bathColSearch, [
        {
          id: 'level-3-vocational-or-industry-entry',
          kind: 'confirm',
          title: 'Level 3 BTEC, T Level, A-Level or relevant workplace experience',
          detail: 'Bath College Higher Education routes accept Level 3 technical diplomas, T Levels, A-Levels or Access to HE Diplomas, and also assess mature applicants with documented industry experience plus GCSE English and Maths.',
          action: 'Match your Level 3 or workplace background against your target programme on bathcollege.ac.uk/course-search',
        },
      ]),
      ...from(bathColFees, [
        {
          id: 'he-funding-and-residency-eligibility-check',
          kind: 'confirm',
          title: 'UK residency status and Student Finance vs Advanced Learner Loan route',
          detail: 'Bath College’s funding page separates Higher Education student finance rules from Further Education Advanced Learner Loans and residency-based fee remission criteria.',
          action: 'Confirm whether your chosen Bath College course falls under HE Student Finance or FE funding rules before enrolling',
        },
      ]),
    ],
  },

  // ── 3. Europe — University of Lausanne / UNIL (Lausanne, Switzerland) ─────
  {
    id: 'university-of-lausanne-bachelor-and-master-admission',
    collegeSlug: 'university-of-lausanne',
    university: 'University of Lausanne',
    name: 'Bachelor’s & Master’s Degrees (UNIL Dorigny Campus — 7 Faculties)',
    region: 'europe',
    officialUrl: unilImmat,
    scope: 'Matriculation to UNIL’s seven faculties (including HEC Lausanne, Law, Geosciences, Biology & Medicine, Arts and Social Sciences) for Swiss and foreign diploma holders.',
    intake: 'Autumn 2027 (opens mid-Jan 2027)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(unilImmat, [
        {
          id: 'swiss-vs-foreign-diploma-and-directive-3-1',
          kind: 'confirm',
          title: 'Swiss maturity vs foreign upper-secondary or Bachelor’s recognition (Directive 3.1)',
          detail: 'UNIL assesses applicants under Directive 3.1 separately by Swiss maturity/Bachelor’s diploma vs foreign upper-secondary or foreign Bachelor’s qualifications, with country-specific subject and grade rules.',
          action: 'Check the exact country recognition pathway and equivalence rules for your diploma on unil.ch when applications open mid-January 2027',
        },
        {
          id: 'language-of-instruction-french-efle-or-english',
          kind: 'prepare',
          title: 'French language requirement (and EFLE route) vs English-taught Master’s tracks',
          detail: 'Most UNIL Bachelor’s degrees require verified French proficiency (with UNIL’s École de français langue étrangère, EFLE, serving as an official preparatory route), while selected Master’s tracks teach in English.',
          action: 'Verify whether your chosen UNIL faculty requires a French language exam, EFLE preparatory study or English proof',
        },
      ]),
    ],
  },

  // ── 4. Europe — EHL Hospitality Business School (Lausanne, Switzerland) ───
  {
    id: 'ehl-bsc-international-hospitality-management',
    collegeSlug: 'ehl-hospitality-business-school',
    university: 'EHL Hospitality Business School',
    name: 'HES-SO Bachelor of Science in International Hospitality Management',
    region: 'europe',
    officialUrl: ehlBach,
    scope: 'Full four-year BSc (Preparatory Year plus three academic years) or Direct Entry 3rd-semester route at EHL’s Lausanne campus (English or French track).',
    intake: 'September / February intakes',
    reviewed: reviewedWave14a,
    rules: [
      ...from(ehlBach, [
        {
          id: 'holistic-application-and-selection-interview',
          kind: 'prepare',
          title: 'Academic transcripts, language proficiency, essays and EHL admissions interview',
          detail: 'EHL evaluates upper-secondary academic records, English or French proficiency matching the chosen study track, motivation essays, and a formal selection interview before issuing an offer.',
          action: 'Prepare secondary transcripts, track-language proof and interview documentation via ehl.edu before your target intake window',
        },
      ]),
      ...from(ehlAhes, [
        {
          id: 'a-hes-intercantonal-status-questionnaire',
          kind: 'confirm',
          title: 'HES-SO A-HES intercantonal subsidy eligibility check (Years 1–3 only)',
          detail: 'Swiss nationals and qualifying long-term Swiss residents may qualify for the A-HES intercantonal subsidy from Year 1 of the HES-SO BSc (excluding the Preparatory Year); HES-SO alone determines status via a questionnaire sent one month before term.',
          action: 'Check whether your Swiss nationality or parental/work residency meets the A-HES criteria on ehl.edu before budgeting',
        },
      ]),
    ],
  },

  // ── 5. Canada — Fraser International College (Burnaby, British Columbia) ──
  {
    id: 'fraser-international-college-utp-stage-ii-sfu',
    collegeSlug: 'fraser-international-college',
    university: 'Fraser International College',
    name: 'UTP Stage II Pathway to Simon Fraser University & Associate of Arts',
    region: 'canada',
    officialUrl: ficReqs,
    scope: 'International undergraduate pathway programmes on Simon Fraser University’s Burnaby Mountain campus leading into Year 2 of SFU Bachelor’s degrees or an Associate of Arts.',
    intake: 'Fall / Spring / Summer (3 terms)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(ficReqs, [
        {
          id: 'country-academic-curriculum-and-stream-math',
          kind: 'confirm',
          title: 'Country-specific secondary grades and stream prerequisites (e.g. Math for Computing/Engineering)',
          detail: 'FIC sets country-specific secondary-school academic thresholds for UTP Stage I and UTP Stage II, with higher Mathematics or science requirements for Applied Sciences, Computing Science, Engineering Science and Business streams.',
          action: 'Match your secondary board and Mathematics grades to your chosen SFU transfer stream on fraseric.ca/admissions/admission-requirements/',
        },
      ]),
      ...from(ficEng, [
        {
          id: 'direct-english-vs-integrated-academic-literacy',
          kind: 'confirm',
          title: 'Direct Entry (incl. required Academic Literacy Course) vs Integrated or Cornerstone English',
          detail: 'Applicants meeting FIC’s Direct Entry English benchmark enter UTP Stage II alongside the required non-credit Academic Literacy Course, whereas lower verified test scores place students into Integrated Entry (AES) or Cornerstone Entry (AEP).',
          action: 'Verify accepted IELTS, TOEFL, PTE or Duolingo score thresholds on fraseric.ca/admissions/english-requirements/',
        },
      ]),
    ],
  },

  // ── 6. Canada — Perimeter Institute for Theoretical Physics (Waterloo) ────
  {
    id: 'perimeter-institute-psi-masters-theoretical-physics',
    collegeSlug: 'perimeter-institute',
    university: 'Perimeter Institute for Theoretical Physics',
    name: 'Perimeter Scholars International (PSI) Master’s Programme (with University of Waterloo)',
    region: 'canada',
    officialUrl: psiMsc,
    scope: 'One-year intensive graduate Master’s programme in theoretical physics taught at Perimeter Institute in Waterloo, Ontario, with the MSc degree conferred by the University of Waterloo.',
    intake: 'Annual Fall cohort (PSI portal)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(psiMsc, [
        {
          id: 'honours-physics-math-background-and-references',
          kind: 'prepare',
          title: 'Honours undergraduate physics/mathematics transcripts, CV, statement and reference letters',
          detail: 'PSI selects a small international cohort based on strong undergraduate preparation in theoretical physics and mathematics, official academic transcripts, a statement of purpose, CV and academic reference letters.',
          action: 'Prepare complete physics/mathematics transcripts, statement of purpose and referee contacts for the PSI online application',
        },
        {
          id: 'waterloo-graduate-conferral-and-english-proof',
          kind: 'confirm',
          title: 'University of Waterloo MSc conferral requirements and English proficiency',
          detail: 'Because the MSc degree is awarded by the University of Waterloo, international applicants whose prior degree was not taught in English must satisfy Waterloo’s graduate English language requirements and Canadian study-permit documentation.',
          action: 'Confirm Waterloo graduate English-test exemptions or minimum scores on perimeterinstitute.ca/training/masters-program',
        },
      ]),
    ],
  },

  // ── 7. USA — Minneapolis College (Minneapolis, Minnesota) ─────────────────
  {
    id: 'minneapolis-college-associate-and-transfer-degrees',
    collegeSlug: 'minneapolis-college',
    university: 'Minneapolis College',
    name: 'Associate Degrees (AA / AS / AAS), Transfer Pathways & Career Diplomas',
    region: 'usa',
    officialUrl: mplsAdm,
    scope: 'Open-access Minnesota State community and technical college admission in downtown Minneapolis for first-year, transfer, PSEO and F-1 international students.',
    intake: 'Fall / Spring / Summer terms',
    reviewed: reviewedWave14a,
    rules: [
      ...from(mplsAdm, [
        {
          id: 'starid-application-and-course-placement',
          kind: 'prepare',
          title: 'Minnesota State online application, StarID setup and course placement assessment',
          detail: 'Minneapolis College applicants submit the Minnesota State application, activate a StarID account, send official high-school/GED or prior college transcripts, and complete reading/writing/mathematics course placement.',
          action: 'Submit the online application and complete Minneapolis College course placement steps on minneapolis.edu/admissions',
        },
        {
          id: 'selective-health-or-f1-international-packets',
          kind: 'confirm',
          title: 'Selective secondary entry for Nursing/Allied Health vs F-1 international documentation',
          detail: 'While general college admission is open-access, healthcare programmes such as Nursing enforce secondary competitive selection, and F-1 international applicants must file earlier financial and English documentation for Form I-20.',
          action: 'Check any secondary healthcare prerequisites or international I-20 cut-offs on minneapolis.edu/admissions',
        },
      ]),
    ],
  },

  // ── 8. USA — Dunwoody College of Technology (Minneapolis, Minnesota) ──────
  {
    id: 'dunwoody-college-engineering-design-and-tech-degrees',
    collegeSlug: 'dunwoody-college-of-technology',
    university: 'Dunwoody College of Technology',
    name: 'Bachelor’s & Associate Technical Degrees (Engineering, Architecture, Robotics & Trades)',
    region: 'usa',
    officialUrl: dunFirst,
    scope: 'Direct institutional admission to hands-on Bachelor’s (e.g., BArch, Mechanical/Electrical/Computer Engineering) and Associate degrees at Dunwoody’s Minneapolis campus.',
    intake: 'Fall / Spring intakes (Direct)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(dunFirst, [
        {
          id: 'transcript-gpa-and-program-math-placement',
          kind: 'prepare',
          title: 'Official high-school/GED transcripts and programme-specific math readiness',
          detail: 'First-time Dunwoody applicants submit official secondary transcripts (or GED) and verify programme-specific mathematics and technical prerequisites, especially for four-year Engineering and Bachelor of Architecture degrees.',
          action: 'Request official high-school or college transcripts and check math placement rules on dunwoody.edu/admission-aid/admissions/first-year/',
        },
      ]),
      ...from(dunIntl, [
        {
          id: 'f1-credential-evaluation-english-and-i20',
          kind: 'confirm',
          title: 'International credential evaluation, English proficiency and Form I-20 financial packet',
          detail: 'International applicants seeking an F-1 student visa must provide evaluated foreign secondary/post-secondary transcripts, verified English proficiency scores and financial support documentation before Form I-20 issuance.',
          action: 'Review international deadlines, evaluated-transcript rules and I-20 financial forms on dunwoody.edu/admission-aid/admissions/international/',
        },
      ]),
    ],
  },

  // ── 9. Australia & NZ — Griffith College Australia (Gold Coast / Brisbane) ─
  {
    id: 'griffith-college-diploma-and-foundation-pathways',
    collegeSlug: 'griffith-college-australia',
    university: 'Griffith College Australia',
    name: 'Diplomas, Foundation Program & Masters Qualifying Program (Gold Coast & Brisbane City)',
    region: 'australia-nz',
    officialUrl: griffApply,
    scope: 'Higher-education diploma and pathway programmes articulating into Griffith University degrees across three annual trimesters (March, July and October).',
    intake: 'Trimester 1 / 2 / 3 (Mar/Jul/Oct)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(griffApply, [
        {
          id: 'domestic-qtac-direct-vs-international-portal',
          kind: 'confirm',
          title: 'Domestic direct/QTAC entry vs international online or authorised-agent application',
          detail: 'Australian domestic students apply directly or via QTAC depending on Year 12/non-Year 12 status, while international applicants apply via Griffith College’s international application route with academic transcripts and passport ID.',
          action: 'Select the matching Australian or International application stream on griffithcollege.edu.au/how-apply/apply-now/',
        },
      ]),
      ...from(griffFaq, [
        {
          id: 'english-proficiency-and-genuine-student-coe',
          kind: 'confirm',
          title: 'English proficiency benchmarks and Confirmation of Enrolment (CoE) steps',
          detail: 'International diploma and pathway applicants must satisfy course-specific English language requirements (with higher thresholds for Diploma of Health Care) and accept their Letter of Offer before a CoE is issued for a Subclass 500 visa.',
          action: 'Confirm course-specific English thresholds and CoE deposit steps on griffithcollege.edu.au/about/faqs/international-students/',
        },
      ]),
    ],
  },

  // ── 10. Australia & NZ — Envirotech Education (Gold Coast, Queensland) ────
  {
    id: 'envirotech-education-vocational-diplomas-gold-coast',
    collegeSlug: 'envirotech-education',
    university: 'Envirotech Education',
    name: 'VET Certificates III–IV & Diplomas (Marine, Conservation, Sustainability & Management)',
    region: 'australia-nz',
    officialUrl: envEnrol,
    scope: 'Nationally recognised Australian vocational education and training (VET) qualifications delivered at Envirotech Education’s Gold Coast campus for domestic and international students.',
    intake: 'Multiple VET intakes (Direct)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(envEnrol, [
        {
          id: 'domestic-vs-international-enrolment-packet',
          kind: 'prepare',
          title: 'Enrolment application form, passport/ID, prior qualifications and USI / LLN check',
          detail: 'Envirotech Education separates domestic and international enrolment forms and collects passport or ID copies, prior academic certificates, and Language, Literacy and Numeracy (LLN) suitability checks.',
          action: 'Prepare your ID, academic certificates and enrolment form via envirotech.edu.au/enrolment-process',
        },
      ]),
      ...from(envIntl, [
        {
          id: 'oshc-english-and-cricos-student-support',
          kind: 'confirm',
          title: 'International English proof, Overseas Student Health Cover (OSHC) and CoE verification',
          detail: 'International VET applicants must meet qualification-level English benchmarks, arrange mandatory Overseas Student Health Cover (OSHC), and confirm CRICOS course conditions before visa lodgement.',
          action: 'Review international student enrolment requirements and support documentation on envirotech.edu.au/international-student-services',
        },
      ]),
    ],
  },

  // ── 11. East & SE Asia — Chungnam National University (Daejeon, S. Korea) ─
  {
    id: 'chungnam-national-university-undergraduate-and-graduate',
    collegeSlug: 'chungnam-national-university',
    university: 'Chungnam National University',
    name: 'Undergraduate & Graduate Degree Admissions (Daedeok & Bowoon Campuses, Daejeon)',
    region: 'east-southeast-asia',
    officialUrl: cnuAdm,
    scope: 'Domestic Korean national admissions (Susi/Jeongsi with CSAT/Suneung) and international undergraduate/graduate admissions at Chungnam National University in Daejeon.',
    intake: 'Spring (Mar) / Fall (Sep)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(cnuAdm, [
        {
          id: 'domestic-csat-vs-international-screening',
          kind: 'confirm',
          title: 'Domestic Susi/Jeongsi (CSAT) track vs International Office document screening',
          detail: 'Chungnam National University runs separate domestic Korean admission tracks (school records and CSAT/Suneung) and international admission cycles handled under its Office of International Affairs.',
          action: 'Confirm your domestic or international admission track and active semester bulletin on plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        },
        {
          id: 'topik-or-english-proficiency-and-apostille',
          kind: 'prepare',
          title: 'TOPIK Korean proficiency (or English track score) and apostilled/consularised transcripts',
          detail: 'International applicants must submit verified secondary or university graduation certificates (apostille or Korean consular verification) alongside department-required TOPIK or English proficiency scores and D-2 visa financial proof.',
          action: 'Prepare apostilled graduation certificates, language scores and bank proof ahead of the Spring or Fall deadline',
        },
      ]),
    ],
  },

  // ── 12. East & SE Asia — Hanbat National University (Daejeon, S. Korea) ───
  {
    id: 'hanbat-national-university-engineering-and-it-degrees',
    collegeSlug: 'hanbat-national-university',
    university: 'Hanbat National University',
    name: 'Undergraduate & Graduate Degrees (Engineering, IT, Construction & Design — Daejeon)',
    region: 'east-southeast-asia',
    officialUrl: hanbatAdm,
    scope: 'Applied engineering, IT, architecture and management programmes at Hanbat National University (Yuseong Deokmyeong Campus, Daejeon) for domestic and international entrants.',
    intake: 'Spring (Mar) / Fall (Sep)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(hanbatAdm, [
        {
          id: 'korean-csat-vs-international-language-route',
          kind: 'confirm',
          title: 'Domestic Korean CSAT/record admission vs international TOPIK / Korean language institute route',
          detail: 'Hanbat National University admits domestic undergraduates through Korean Susi/Jeongsi tracks (including CSAT/Suneung) and admits international students through nationality-verified document review with TOPIK or approved language-centre completion.',
          action: 'Check the current Hanbat National University undergraduate or graduate intake guidelines on hanbat.ac.kr/eng/sub03_01.do',
        },
        {
          id: 'verified-academic-records-and-d2-visa-prep',
          kind: 'prepare',
          title: 'Verified diplomas, family-nationality records and D-2 student visa sponsorship documents',
          detail: 'International degree applicants must assemble apostilled or notarised academic transcripts, proof of applicant and parental foreign nationality, and bank-balance evidence for Certificate of Admission issuance.',
          action: 'Gather foreign-nationality verification, authenticated transcripts and financial statements before the intake window closes',
        },
      ]),
    ],
  },

  // ── 13. Russia & CIS — NNSTU n.a. R.E. Alekseev (Nizhny Novgorod, Russia) ─
  {
    id: 'nnstu-alekseev-engineering-and-nuclear-power-degrees',
    collegeSlug: 'nnstu-alekseev',
    university: 'Nizhny Novgorod State Technical University n.a. R.E. Alekseev',
    name: 'Bachelor’s, Specialist & Master’s Engineering Degrees (Nizhny Novgorod)',
    region: 'russia',
    officialUrl: nntuCommon,
    scope: 'State-funded (EGE/quota) and contract-fee engineering, nuclear power, shipbuilding and IT degrees at NNSTU n.a. R.E. Alekseev in Nizhny Novgorod.',
    intake: 'Annual Summer–Autumn intake',
    reviewed: reviewedWave14a,
    rules: [
      ...from(nntuCommon, [
        {
          id: 'ege-domestic-vs-university-entrance-tests',
          kind: 'confirm',
          title: 'Russian EGE scores (via Gosuslugi/university) vs internal entrance examinations',
          detail: 'Russian secondary graduates apply using Unified State Examination (EGE) scores in required STEM subjects (typically Mathematics, Russian Language plus Physics or Informatics), whereas eligible international and vocational entrants sit university entrance tests.',
          action: 'Verify required EGE or internal entrance-test subjects for your engineering faculty on nntu.ru/sveden/common',
        },
      ]),
      ...from(nntuInter, [
        {
          id: 'foreign-credential-recognition-and-russian-prep',
          kind: 'prepare',
          title: 'Foreign diploma legalisation/recognition, Russian proficiency or Preparatory Faculty',
          detail: 'International applicants must verify whether their secondary or university diploma requires Russian credential recognition (nostrification) and prepare notarised Russian translations plus either Russian proficiency or a one-year preparatory course.',
          action: 'Confirm foreign-applicant document legalisation, quota vs contract options and visa invitation steps on nntu.ru/sveden/inter/',
        },
      ]),
    ],
  },

  // ── 14. Russia & CIS — Minin University (Nizhny Novgorod, Russia) ─────────
  {
    id: 'minin-university-pedagogical-and-humanities-degrees',
    collegeSlug: 'minin-university',
    university: 'Minin University (Kozma Minin Nizhny Novgorod State Pedagogical University)',
    name: 'Bachelor’s & Master’s Degrees (Education, Humanities, Psychology & Applied IT)',
    region: 'russia',
    officialUrl: mininEdu,
    scope: 'State-funded and contract Bachelor’s and Master’s programmes across teacher education, linguistics, psychology, design and IT at Minin University in Nizhny Novgorod.',
    intake: 'Annual Summer–Autumn intake',
    reviewed: reviewedWave14a,
    rules: [
      ...from(mininEdu, [
        {
          id: 'ege-subject-triples-and-creative-trials',
          kind: 'confirm',
          title: 'Required EGE subject combinations plus creative/professional tests where applicable',
          detail: 'Minin University sets programme-specific EGE subject combinations (and internal entrance exams for eligible foreign or vocational applicants), with creative or professional trials for select design, physical education and arts tracks.',
          action: 'Check the exact entrance subjects and creative-test schedule for your programme on mininuniver.ru/sveden/education/',
        },
      ]),
      ...from(mininInter, [
        {
          id: 'international-translations-medical-and-migration-docs',
          kind: 'prepare',
          title: 'Notarised Russian translations, credential recognition and migration registration',
          detail: 'International entrants submit passport and diploma translations certified in Russian, verify diploma recognition status, and follow university visa-invitation and migration registration rules upon arrival in Nizhny Novgorod.',
          action: 'Review international admission rules and preparatory Russian options on mininuniver.ru/sveden/inter/',
        },
      ]),
    ],
  },

  // ── 15. India — IIHMR University, Jaipur (Rajasthan) ──────────────────────
  {
    id: 'iihmr-university-jaipur-mba-hospital-health-management',
    collegeSlug: 'iihmr-university-jaipur',
    university: 'IIHMR University, Jaipur',
    name: 'MBA (Hospital and Health Management) / MBA (Pharmaceutical Management) / MPH',
    region: 'india',
    officialUrl: iihmrMba,
    scope: 'Two-year full-time specialised healthcare management postgraduate programmes at IIHMR University, Jaipur (including MBA HM with an intake of 180 students).',
    intake: 'Annual Monsoon intake (GD-PI)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(iihmrAdm, [
        {
          id: 'national-management-test-or-iihmru-mat',
          kind: 'confirm',
          title: 'Valid CAT / XAT / MAT / CMAT / NMAT / ATMA / GMAT score or IIHMRU-MAT',
          detail: 'IIHMR University shortlists postgraduate applicants using national management entrance tests (CAT, XAT, MAT, CMAT, NMAT, ATMA or GMAT) or its own IIHMRU-MAT test alongside bachelor’s degree percentage eligibility.',
          action: 'Check accepted national exam scorecards or upcoming IIHMRU-MAT dates on iihmr.edu.in/admission/about-admission',
        },
      ]),
      ...from(iihmrMba, [
        {
          id: 'gd-pi-selection-and-bachelor-percentage',
          kind: 'prepare',
          title: 'Recognised bachelor’s degree marks and Group Discussion / Personal Interview (GD-PI)',
          detail: 'Final admission offers to MBA Hospital and Health Management combine qualifying graduation marks, management test scores and performance in IIHMR University’s Group Discussion and Personal Interview rounds.',
          action: 'Prepare degree mark sheets, test scorecard and healthcare-sector talking points for IIHMR’s GD-PI round',
        },
      ]),
    ],
  },

  // ── 16. India — Manipal University Jaipur (Rajasthan) ─────────────────────
  {
    id: 'manipal-university-jaipur-btech-cse-and-ug-admissions',
    collegeSlug: 'manipal-university-jaipur',
    university: 'Manipal University Jaipur',
    name: 'B.Tech Computer Science & Engineering and Undergraduate Programmes (Indian & Intl)',
    region: 'india',
    officialUrl: mujAdm,
    scope: 'Direct institutional admission to four-year B.Tech Engineering (via MET / JEE Main / board merit routes as published) and UG programmes across FoSTA, FoMCA, Law and Health Sciences.',
    intake: 'Autumn 2027 (Apply by 20 Feb 2027)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(mujCse, [
        {
          id: 'class-12-pcm-and-20-feb-2027-window',
          kind: 'confirm',
          title: 'Class 12 Physics/Mathematics eligibility and published 20 February 2027 application deadline',
          detail: 'Manipal University Jaipur’s B.Tech CSE programme page publishes 20 February 2027 as the application closing date for both Indian and International admissions in the current cycle, requiring qualifying 10+2 Science/Mathematics credentials.',
          action: 'Confirm Class 12 PCM subject thresholds and active application round dates on jaipur.manipal.edu/fosta/b-tech-computer-science-engineering.php',
        },
      ]),
      ...from(mujAdm, [
        {
          id: 'met-entrance-rank-vs-direct-international-stream',
          kind: 'prepare',
          title: 'Manipal Entrance Test (MET) counselling for Indian students vs International Admissions stream',
          detail: 'Indian category B.Tech applicants follow MUJ’s published MET / entrance-rank counselling process, whereas foreign nationals, PIO/OCI and NRI-sponsored applicants follow the separate International Admissions portal and USD tuition schedule.',
          action: 'Verify whether you apply through Indian MET counselling or the International Admissions track on jaipur.manipal.edu/admissions.php',
        },
      ]),
    ],
  },

  // ── 17. Middle East — Khalifa University (Abu Dhabi, UAE) ─────────────────
  {
    id: 'khalifa-university-abu-dhabi-undergraduate-fall-2027',
    collegeSlug: 'khalifa-university',
    university: 'Khalifa University',
    name: 'Bachelor of Science Degrees (Engineering, Computing & Physical Sciences — Abu Dhabi)',
    region: 'middle-east',
    officialUrl: kuUg,
    scope: 'Full-time undergraduate STEM admissions at Khalifa University in Abu Dhabi for UAE national and international Grade 12 graduates applying for Fall 2027.',
    intake: 'Fall 2027 (Closes 1 Feb 2027)',
    reviewed: reviewedWave14a,
    rules: [
      ...from(kuUg, [
        {
          id: 'two-year-graduation-recency-and-curriculum-math-science',
          kind: 'confirm',
          title: 'High-school graduation within 2 years (not before 2025) plus mandatory Math & Science',
          detail: 'Khalifa University requires Grade 12 completion within the last two years plus Mathematics and one approved science (Physics, Chemistry or Biology), with curriculum-specific minimums (e.g., 80% UAE Advanced/CBSE/US; 3 A/AS Levels incl. Math Grade C; full IB Diploma 24+ pts; French Bac 14/20).',
          action: 'Check your exact curriculum score threshold and Fall 2027 deadline (1 February 2027) on ku.ac.ae/undergraduate-admissions',
        },
        {
          id: 'uae-moe-high-school-equivalency-certificate',
          kind: 'prepare',
          title: 'Mandatory UAE Ministry of Education High School Equivalency Certificate',
          detail: 'Khalifa University states that a UAE Ministry of Education High School Equivalency certificate is mandatory for all private schools within the UAE as well as all international secondary schooling systems.',
          action: 'Request your school-leaving attestations early to obtain the mandatory UAE MOE Equivalency certificate',
        },
      ]),
    ],
  },
];
