// Wave 12A expansion — reviewed programme eligibility profiles for all 11 Wave 11C universities
// plus peer-destination universities across USA, Russia & CIS, and India (all 9 destinations covered).
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-07.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave12a = '2026-12-07';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const ruskinDegrees = 'https://www.ruskin.ac.uk/study/degree-courses';
const ruskinApply = 'https://www.ruskin.ac.uk/study/how-to-apply';
const ruskinAccess = 'https://www.ruskin.ac.uk/study/access-courses';
const utcnDom = 'https://utcluj.ro/admitere/admitere-licenta';
const utcnNeu = 'https://bri.utcluj.ro/en/admission_neu.php';
const utcnEu = 'https://bri.utcluj.ro/en/admission_eu.php';
const utcnFees = 'https://bri.utcluj.ro/en/fees.php';
const rakmhsuMd = 'https://www.rakmhsu.ac.ae/program-md';
const rakmhsuIntl = 'https://www.rakmhsu.ac.ae/international-guide';
const stirSe = 'https://www.stir.ae/bsc-software-engineering';
const stirReq = 'https://www.stir.ae/entry-requirement';
const toiActing = 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-acting';
const toiIntl = 'https://www.toiwhakaari.ac.nz/international-students';
const nzsdL6 = 'https://www.nzschoolofdance.ac.nz/courses/level-6-diploma-in-dance';
const nzsdApply = 'https://www.nzschoolofdance.ac.nz/how-to-apply';
const nzsdFt = 'https://www.nzschoolofdance.ac.nz/study-full-time';
const rmcAdm = 'https://www.rmc-cmr.ca/en/registrars-office/admissions';
const rmcGrad = 'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies';
const slcDom = 'https://www.stlawrencecollege.ca/apply/admission-requirements';
const slcIntl = 'https://www.stlawrencecollege.ca/services/international/how-to-apply';
const slcEng = 'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency';
const oueSupport = 'https://www.osaka-ue.ac.jp/english/support.html';
const oueRyugaku = 'https://www.osaka-ue.ac.jp/entrance/admissions/other/ryugaku.html';
const oueIppan = 'https://www.osaka-ue.ac.jp/entrance/admissions/ippan/ippanabcd.html';
const seikeiToku = 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/';
const seikeiExam = 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/index.html';
const iusikkimLaw = 'https://www.iusikkim.edu.in/programs/ugprograms/bba-llb-hons';
const iusikkimFees = 'https://www.iusikkim.edu.in/admissions/fee-structure';
const nlsMpp = 'https://www.nls.ac.in/programme/master-of-public-policy/';
const miamiFreshman = 'https://admissions.miami.edu/undergraduate/application-process/admission-requirements/freshman/index.html';
const miamiPlans = 'https://admissions.miami.edu/undergraduate/application-process/options-and-deadlines/index.html';
const miamiEng = 'https://admissions.miami.edu/undergraduate/application-process/admission-requirements/english-proficiency-requirements/index.html';
const rpiIntl = 'https://undergrad.admissions.rpi.edu/apply/international-applicants';
const inhaGuide = 'https://inha.uz/prospective-students/admissions/application-guideline/';
const websterAdm = 'https://www.webster.uz/projects/webster/admissions';

export const WAVE12A_PROGRAMMES: CheckProgramme[] = [
  // ── UK & Ireland (1 — Ruskin College, Oxford) ──────────────────────────────
  {
    id: 'ruskin-college-oxford-undergraduate-degrees',
    collegeSlug: 'ruskin-college',
    university: 'Ruskin College',
    name: 'Undergraduate Honours & Foundation Year Degrees (LLB Law, Business, Social Sciences & Computer Science)',
    region: 'uk-ireland',
    officialUrl: ruskinDegrees,
    scope: 'Full-time undergraduate degrees at Ruskin Hall, Old Headington, Oxford (University of West London Group; UCAS institution code W05, campus code K).',
    intake: 'September intake (UCAS W05 / Direct)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(ruskinApply, [
        {
          id: 'direct-or-ucas-w05-campus-k-route',
          kind: 'confirm',
          title: 'Direct online application or UCAS application (institution code W05, campus code K)',
          detail: 'Applicants apply either directly via the Apply Now link on ruskin.ac.uk or through UCAS using University of West London institution code W05, Ruskin College campus code K, and the matching course code (such as M101/M100 for LLB Law, N100/N101 for BA Business Studies, or L520/L521 for BSc Social Sciences).',
          action: 'Choose direct application on ruskin.ac.uk or enter UCAS code W05 with campus code K for your Ruskin degree',
          ways: [
            {
              id: 'ruskin-access-to-he-oxfordshire-route',
              title: '33-week Access to Higher Education Level 3 Diploma (UK residents in Oxfordshire)',
              detail: 'Adults without A-Levels who are normally resident in the UK and live within the Oxfordshire area may first complete one of Ruskin’s 33-week (15 hours/week) Access to HE Level 3 Diplomas before progressing to Level 4 degree study.',
              sourceUrl: ruskinAccess,
              checked: reviewedWave12a,
              action: 'Check UK/Oxfordshire residency eligibility if you need a 33-week Access to HE Level 3 Diploma before degree entry',
            },
          ],
        },
        {
          id: 'reference-assessment-and-dbs-checks',
          kind: 'prepare',
          title: 'One referee, optional writing assessment/interview & course-specific DBS or health checks',
          detail: 'Ruskin’s application checklist asks for education and employment history, one satisfactory referee (contacted upon offer), a personal statement where requested, any invited interview or writing assessment, and an enhanced DBS or health check where required by the course, plus confirmation of UWL Group international sponsorship rules if applying from outside the UK.',
          action: 'Prepare one referee’s contact details and confirm any writing assessment, DBS check or UWL international sponsorship rules',
        },
      ]),
    ],
  },

  // ── Europe (1 — Technical University of Cluj-Napoca, Romania) ──────────────
  {
    id: 'utcn-cluj-napoca-international-and-romanian-admissions',
    collegeSlug: 'technical-university-of-cluj-napoca',
    university: 'Technical University of Cluj-Napoca',
    name: 'Bachelor’s, Master’s & Preparatory Romanian Admission (Cluj-Napoca & Baia Mare Faculties)',
    region: 'europe',
    officialUrl: utcnNeu,
    scope: 'Full-time engineering, computing, architecture, and science degrees plus the 9-month Preparatory Year of Romanian Language across UTCN’s Cluj-Napoca and Baia Mare faculties.',
    intake: 'Autumn intake (IRO & admitereonline)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(utcnNeu, [{
        id: 'citizenship-platform-and-recognition',
        kind: 'confirm',
        title: 'Citizenship channel: non-EU Letter of Acceptance, EU/EEA CNRED recognition, or Romanian portal',
        detail: 'Non-EU citizens without Romanian ethnicity apply through the UTCN International Relations Office platform (bri.utcluj.ro) for a Romanian Ministry of Education Letter of Acceptance (needed for a Type D student visa), EU/EEA/Swiss candidates apply under the EU-SEE CNRED diploma-recognition stream, and Romanian citizens compete via admitereonline.utcluj.ro.',
        action: 'Select the non-EU IRO route, EU/EEA CNRED route, or Romanian admitereonline.utcluj.ro portal matching your citizenship',
        ways: [
          {
            id: 'utcn-eu-see-cnred-stream',
            title: 'EU, EEA & Swiss citizen admission with CNRED academic recognition',
            detail: 'EU/EEA candidates follow UTCN’s EU-SEE admission steps and obtain diploma recognition from Romania’s National Centre for Recognition and Equivalence of Diplomas (CNRED) under the same seat conditions as Romanian applicants.',
            sourceUrl: utcnEu,
            checked: reviewedWave12a,
            action: 'Review UTCN’s EU-SEE calendar and CNRED secondary or bachelor’s recognition requirements',
          },
          {
            id: 'utcn-romanian-admitereonline-portal',
            title: 'Romanian Baccalaureate & faculty entrance competition (admitereonline.utcluj.ro)',
            detail: 'Romanian domestic applicants submit files exclusively on admitereonline.utcluj.ro for state-budget and fee-paying places via faculty exams (such as Mathematics or Technical Drawing) or Baccalaureate dossier formulas.',
            sourceUrl: utcnDom,
            checked: reviewedWave12a,
            action: 'Check your target UTCN faculty’s exam or Baccalaureate dossier formula on admitereonline.utcluj.ro',
          },
        ],
      }]),
      ...from(utcnFees, [{
        id: 'non-eu-file-fee-and-language-track',
        kind: 'prepare',
        title: 'EUR 100 non-refundable non-EU file fee & language certificate or Preparatory Year',
        detail: 'Before an online non-EU admission file is processed, UTCN requires bank registration of the non-refundable EUR 100 file processing fee (with all bank commissions covered by the applicant), plus either a language proficiency certificate for foreign-language programmes or enrolment in the 9-month Preparatory Year of Romanian Language.',
        action: 'Arrange the EUR 100 non-EU file transfer (covering bank charges) and prepare your language certificate or Preparatory Year choice',
      }]),
    ],
  },

  // ── Middle East (2 — RAKMHSU & University of Stirling RAK, UAE) ────────────
  {
    id: 'rakmhsu-doctor-of-medicine-md',
    collegeSlug: 'rak-medical-and-health-sciences-university',
    university: 'RAK Medical and Health Sciences University',
    name: 'Doctor of Medicine (6-Year Grade-12 Entry MD & 4-Year Graduate-Entry MD)',
    region: 'middle-east',
    officialUrl: rakmhsuMd,
    scope: 'Full-time MOHESR-accredited 223-credit 6-year MD (Grade-12 entry) and 4-year Graduate-Entry MD at RAK College of Medical Sciences in Al Qusaidat, Ras Al Khaimah.',
    intake: 'Autumn intake (online application)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(rakmhsuMd, [
        {
          id: 'grade12-sciences-or-bachelor-premed-track',
          kind: 'confirm',
          title: '6-year Grade-12 science pathway versus 4-year Graduate-Entry MD degree criteria',
          detail: 'The 6-year MD admits Grade-12 science graduates meeting curriculum benchmarks (including Physics, Chemistry, and Biology/Mathematics across UAE, British A-Level, IB 6-subject, American/SABIS with SAT, or Indian/Pakistani boards), whereas the 4-year Graduate-Entry MD requires an accredited science/health bachelor’s degree. Both pathways require a mandatory virtual personal interview.',
          action: 'Confirm whether your secondary science board or accredited bachelor’s degree matches RAKMHSU’s 6-year or 4-year MD criteria',
        },
        {
          id: 'md-english-and-interview-screen',
          kind: 'confirm',
          title: 'English proficiency priority (EmSAT, IELTS Academic or TOEFL iBT) & mandatory interview',
          detail: 'RAKMHSU’s MD criteria prioritise EmSAT English 1100, IELTS Academic above 5.0, or TOEFL iBT above 61 for 6-year MD applicants (and EmSAT 1400+, IELTS Academic 6.0+, or TOEFL iBT 79+ options on the 4-year Graduate-Entry MD track), alongside shortlisting for the mandatory virtual faculty interview.',
          action: 'Verify your IELTS Academic, TOEFL iBT or EmSAT English score against your chosen RAKMHSU MD entry track',
        },
      ]),
      ...from(rakmhsuIntl, [{
        id: 'uae-moe-equivalency-and-attestation',
        kind: 'prepare',
        title: 'Home-country & UAE MOFA attestation, UAE MOE Equivalency & home medical-council check',
        detail: 'Admitted students must complete foreign-credential attestation and UAE Ministry of Education Equivalency (and, if planning to practise outside the UAE after graduation, independently verify home-country medical licensing rules such as India’s NMC FMGL Regulations 2021 before enrolling).',
        action: 'Prepare attested transcripts for UAE MOE Equivalency and verify home-country medical licensing rules on official portals',
      }]),
    ],
  },
  {
    id: 'stirling-rak-bsc-software-engineering',
    collegeSlug: 'university-of-stirling-ras-al-khaimah',
    university: 'University of Stirling, Ras Al Khaimah',
    name: 'BSc (Hons) Software Engineering (RAKEZ Academic Zone, 4-Year & Advanced Entry)',
    region: 'middle-east',
    officialUrl: stirSe,
    scope: 'Full-time 480-credit English-medium BSc (Hons) Software Engineering in Al Dhait South, Ras Al Khaimah, conferred by the University of Stirling, Scotland.',
    intake: 'September 2027 (deadline 15 Sep 2027)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(stirReq, [
        {
          id: 'four-year-vs-three-year-honours-boards',
          kind: 'confirm',
          title: 'School-board thresholds for 4-year Honours (or 120-credit advanced 3-year Honours)',
          detail: 'For 4-year Honours entry, Stirling RAK lists A-Levels CCD (one sitting), IB 26, CBSE/ICSE or FBISE above 55% in each Senior High School subject, or UAE Tawjihiyya / American High School above 80% per subject with SAT 1000 (min 500 per section). Three-year advanced entry lists A-Levels CCC, IB 27, CBSE/ICSE or FBISE above 60%, or American Diploma >80% with SAT 1100 (min 600 per section; UAE Tawjihiyya N/A for 3-year entry).',
          action: 'Compare your secondary board scores (and SAT if on UAE Tawjihiyya or American curriculum) with Stirling RAK’s 4-year or 3-year table',
          ways: [
            {
              id: 'stirling-rak-hnd-btec-sqa-progression',
              title: 'HND / BTEC / Ofqual / SQA / ATHE Level 3–5 diploma progression',
              detail: 'The BSc (Hons) Software Engineering page states that applicants holding Level 3, 4 or 5 BTEC, Ofqual, SQA or ATHE qualifications are considered for direct or advanced-year admission upon transcript review.',
              sourceUrl: stirSe,
              checked: reviewedWave12a,
              action: 'Contact Stirling RAK admissions with your BTEC, SQA or Ofqual diploma transcript to confirm direct entry year',
            },
          ],
        },
        {
          id: 'stirling-rak-english-proficiency',
          kind: 'ielts',
          title: 'IELTS Academic or UKVI 6.0 overall (minimum 5.5 in each sub-skill)',
          detail: 'Applicants whose first language is not English must present IELTS Academic or UKVI 6.0 overall with at least 5.5 in every sub-skill, or an accepted alternative listed on stir.ae.',
          action: 'Enter your IELTS bands to check against 6.0 overall / 5.5 each sub-skill or review Stirling RAK’s accepted alternatives',
          ielts: { overall: 6, eachBand: 5.5 },
          ways: [
            {
              id: 'stirling-rak-toefl-pte-cambridge-alternatives',
              title: 'TOEFL iBT 78 (incl. Special Home Edition), PTE Academic 60, C1 Advanced 169, Trinity ISE, Aptis or LanguageCert',
              detail: 'Stirling RAK also lists TOEFL iBT or Special Home Edition 78 (min L17, R18, S20, W17), PTE Academic 60 (min 59 each), Cambridge C1 Advanced 169 (min 162 each), Trinity ISE II–IV Pass in all sub-skills, Aptis 4-skills CEFR B2, and LanguageCert ESOL B2 Communicator High Pass (min 25 each).',
              sourceUrl: stirReq,
              checked: reviewedWave12a,
              action: 'Verify that every sub-skill on your TOEFL iBT, PTE, Cambridge C1, Trinity, Aptis or LanguageCert report reaches the stated minimum',
            },
          ],
        },
      ]),
    ],
  },

  // ── Australia & New Zealand (2 — Toi Whakaari & NZ School of Dance) ────────
  {
    id: 'toi-whakaari-bachelor-performing-arts-acting',
    collegeSlug: 'toi-whakaari-new-zealand-drama-school',
    university: 'Toi Whakaari: New Zealand Drama School',
    name: 'Bachelor of Performing Arts (BPA) Endorsed in Acting',
    region: 'australia-nz',
    officialUrl: toiActing,
    scope: 'Full-time NZQA-approved Bachelor of Performing Arts (Acting) at Te Whaea: National Dance and Drama Centre in Newtown, Wellington (cohort of up to 22 students per year).',
    intake: 'Annual Term 1 intake (Wellington)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(toiActing, [{
        id: 'acting-cohort-audition-and-compulsory-curriculum',
        kind: 'prepare',
        title: 'Direct Acting application, monologue audition & compulsory studio/wānanga curriculum',
        detail: 'Selection into the up-to-22-student BPA (Acting) cohort is audition- and interview-based via Toi Whakaari’s direct course application forms; all enrolled Year 1 courses (including Craft Skills, Applied Craft, Learning Pathways, and Te Īa Mātauranga) are compulsory.',
        action: 'Prepare your BPA (Acting) application form and audition monologues for Toi Whakaari’s selection rounds',
      }]),
      ...from(toiIntl, [{
        id: 'trans-tasman-domestic-vs-overseas-video-audition',
        kind: 'confirm',
        title: 'NZ/Australian domestic status versus overseas video personal statement & monologue links',
        detail: 'Australian citizens and permanent residents are classified as domestic students alongside New Zealand citizens/residents. Overseas applicants tick International Student on the course form and submit Personal Statement responses via video link plus Acting monologues via video link (own-choice monologue may be performed in your native language).',
        action: 'Confirm domestic (NZ/Australia) vs International Student status and record video links if applying from overseas',
      }]),
    ],
  },
  {
    id: 'nzsd-level-6-diploma-in-dance',
    collegeSlug: 'new-zealand-school-of-dance',
    university: 'New Zealand School of Dance',
    name: 'The New Zealand Diploma in Dance (Level 6 — Classical Ballet & Contemporary Dance)',
    region: 'australia-nz',
    officialUrl: nzsdL6,
    scope: 'Two-year full-time NZQCF Level 6 performance training at Te Whaea, Newtown, Wellington (prerequisite for the third-year Level 7 Diploma in Dance Performance).',
    intake: 'Annual full-time intake (Wellington)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(nzsdFt, [{
        id: 'year-11-dance-grade-and-cefr-b1-english',
        kind: 'confirm',
        title: 'NZ Year 11 equivalent, Advanced 1 / BAL Intermediate ballet priority & CEFR B1 English',
        detail: 'Full-time applicants (generally aged 16–18, exceptions confirmed at interview) must have completed NZ Year 11 or equivalent; priority is given to RAD, IDTA, BBO or Cecchetti Advanced 1 or BAL Intermediate levels. Students below CEFR B1 English must complete an English course prior to admission. Students from NZ, Australia, Niue, Cook Islands and Tokelau hold domestic status.',
        action: 'Check your schooling level, classical/contemporary dance training level, and CEFR B1 English readiness',
      }]),
      ...from(nzsdApply, [{
        id: 'four-stage-pdfs-photos-and-audition-fee',
        kind: 'prepare',
        title: 'Three separate PDFs (Medical, Orthopaedic, Declaration), two <2 MB JPEGs & audition booking',
        detail: 'NZSD’s four-stage online form requires three separate PDFs (Medical, Orthopaedic, Declaration — parent/guardian-signed if under 18), two <2 MB JPEGs (56×37 mm headshot and front full-body photo), and non-refundable audition payment (NZD 170 Wellington, NZD 180 Melbourne/Sydney/Brisbane, or NZD 190 Digital Audition — returning to the form after payment to click submit).',
        action: 'Complete the three separate PDFs and 56×37 mm JPEGs, pay the audition fee, and return to the NZSD form to submit',
      }]),
    ],
  },

  // ── Canada (2 — Royal Military College of Canada & St. Lawrence College) ───
  {
    id: 'rmc-kingston-graduate-studies',
    collegeSlug: 'royal-military-college-of-canada',
    university: 'Royal Military College of Canada',
    name: 'Division of Graduate Studies (Master’s, Doctoral, Graduate Diploma & Certificate Tracks)',
    region: 'canada',
    officialUrl: rmcGrad,
    scope: 'Bilingual (English and French) postgraduate study in Kingston, Ontario, open to both Canadian Armed Forces officers and civilian graduates (undergraduate cadet degrees require CAF ROTP/military eligibility).',
    intake: 'Fall, Winter & MBA Block intakes',
    reviewed: reviewedWave12a,
    rules: [
      ...from(rmcAdm, [{
        id: 'civilian-graduate-vs-caf-undergraduate-boundary',
        kind: 'confirm',
        title: 'Civilian eligibility in Graduate Studies versus CAF-restricted undergraduate cadet degrees',
        detail: 'Under RMC’s 7 September 2021 Senate rule, non-military students cannot take undergraduate degrees open to cadets (ROTP requires CAF enrolment; RMC Online serves CAF members, Regular Force spouses and federal employees). By contrast, Note 1 confirms that the Division of Graduate Studies may admit civilian students alongside CAF officers.',
        action: 'Confirm you are applying to a civilian-eligible Division of Graduate Studies programme (or hold CAF/ROTP eligibility for undergraduate entry)',
      }]),
      ...from(rmcGrad, [
        {
          id: 'b-minus-seventy-percent-degree-standard',
          kind: 'confirm',
          title: 'Recognised honours/engineering degree with >= B- (70%) for Master’s/Diplomas, or Master’s by thesis for PhD',
          detail: 'Regular Master’s admission asks for a recognised honours degree (or engineering/applied science degree for Engineering) with at least B- (70%) in the target field (graduate diplomas/certificates also require >= B- / 70%; PhD requires a Master’s degree by thesis or >= 80% 1-year Master’s transfer exam). Meeting general minimums does not decide departmental recommendation.',
          action: 'Compare your bachelor’s or master’s record against RMC’s B- (70%) standard and check department-specific prerequisites',
        },
        {
          id: 'rmc-english-or-french-language-proof',
          kind: 'prepare',
          title: 'Official English or French language test results if educated outside English/French',
          detail: 'Applicants whose first language is neither English nor French and whose prior education was conducted in another language are normally required to submit official language test results in the programme’s language of instruction, plus confirm IRCC study-permit rules if applying as an international civilian.',
          action: 'Arrange official English or French test results and confirm Registrar application fees (CAD 100 Graduate Studies, exempt for ROTP/UTPNCM/DND-sponsored)',
        },
      ]),
    ],
  },
  {
    id: 'st-lawrence-college-kingston-diplomas-and-degrees',
    collegeSlug: 'st-lawrence-college',
    university: 'St. Lawrence College',
    name: 'Full-Time Ontario Diplomas, Honours Degrees & Graduate Certificates (Kingston, Brockville & Cornwall)',
    region: 'canada',
    officialUrl: slcIntl,
    scope: 'Full-time English-medium credentials via ontariocolleges.ca (college code SLAW) for domestic applicants and the SLC OCAS International Application Service (IAS) for international applicants.',
    intake: 'Fall, Winter & Spring intakes',
    reviewed: reviewedWave12a,
    rules: [
      ...from(slcIntl, [{
        id: 'ias-flywire-submit-vs-ocas-slaw',
        kind: 'prepare',
        title: 'IAS portal upload, CAD 100 Flywire fee & mandatory return to click SUBMIT (or OCAS SLAW for domestic)',
        detail: 'International applicants create an SLC IAS account, upload passport, certified/translated transcripts and diplomas, pay the non-refundable CAD 100 fee via Flywire (waived for applicants residing in Ukraine until further notice), and MUST return to the IAS portal to click SUBMIT so SLC receives the file.',
        action: 'Upload certified transcripts on SLC IAS, pay CAD 100 via Flywire, and return to IAS to click SUBMIT (or apply via ontariocolleges.ca SLAW if domestic)',
        ways: [
          {
            id: 'slc-domestic-ocas-slaw-channel',
            title: 'Domestic OSSD / mature application via ontariocolleges.ca (code SLAW)',
            detail: 'Canadian citizens and permanent residents apply on ontariocolleges.ca (SLAW) with OSSD (ENG4C/ENG4U and programme prerequisites) or mature-applicant testing.',
            sourceUrl: slcDom,
            checked: reviewedWave12a,
            action: 'Submit your domestic application on ontariocolleges.ca using college code SLAW',
          },
        ],
      }]),
      ...from(slcEng, [{
        id: 'slc-ielts-and-country-specific-test-exclusions',
        kind: 'ielts',
        title: 'IELTS Academic within 2 years: 6.0 (min 5.5) for diplomas; 6.5 (min 6.0) for degrees & graduate certificates',
        detail: 'Enter your bands below against the 6.0 / 5.5 diploma minimum (note that Fast-Track, Graduate Certificate, and Honours Degree programmes require IELTS Academic 6.5 overall with no band below 6.0). CELPIP is NOT accepted at SLC.',
        action: 'Compare your IELTS Academic report (<= 2 years old) against 6.0/5.5 for diplomas or 6.5/6.0 for degrees and graduate certificates',
        ielts: { overall: 6, eachBand: 5.5 },
        ways: [
          {
            id: 'slc-toefl-cael-pte-and-india-exclusions',
            title: 'TOEFL iBT (78/4 or 83/4.5), CAEL 60, PTE (55 or 60) & country exclusions on Duolingo/Cambridge/MET/EIKEN',
            detail: 'SLC accepts TOEFL iBT or Home Edition (78 before Jan 21, 2026 / 4 after Jan 21, 2026 for diplomas; 83 / 4.5 for degrees & grad certs), CAEL 60, and PTE Academic (55 / 60). Duolingo (110 / 120), Cambridge, MET and EIKEN carry SLC country exclusions (applicants from India are ineligible to use those four tests), while >= 2 years of full-time in-person study in a listed English-medium country may exempt the test.',
            sourceUrl: slcEng,
            checked: reviewedWave12a,
            action: 'Check SLC’s English table for your credential tier and confirm country eligibility before relying on Duolingo, Cambridge, MET or EIKEN',
          },
        ],
      }]),
    ],
  },

  // ── East & Southeast Asia (2 — Osaka Univ. of Economics & Osaka Seikei) ────
  {
    id: 'osaka-ue-international-student-undergraduate',
    collegeSlug: 'osaka-university-of-economics',
    university: 'Osaka University of Economics',
    name: 'Japanese-Medium Undergraduate Faculties (International Student & UCARO General Entrance Routes)',
    region: 'east-southeast-asia',
    officialUrl: oueSupport,
    scope: 'Four-year Japanese-medium bachelor’s programmes across Economics, Business Administration, Information Technology and Social Sciences, Human Sciences, and International Co-Creativity at Osumi Campus, Osaka.',
    intake: 'April 2027 (Nov–Dec entry window)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(oueSupport, [{
        id: 'eju-japanese-and-two-stage-oral-exam',
        kind: 'confirm',
        title: 'JASSO EJU Japanese subject sitting (June or November) + 2-stage document & oral screening',
        detail: 'Because undergraduate instruction at OUE is conducted in Japanese, international entrants sit the JASSO Examination for Japanese University Admission for International Students (EJU — Japanese subject) in June or November and compete through Stage 1 document screening and Stage 2 oral examination.',
        action: 'Sit the June or November JASSO EJU Japanese exam and prepare for OUE’s two-stage document and oral selection',
        ways: [
          {
            id: 'oue-ucaro-general-selection-abcd',
            title: 'Domestic General Selection (A/B/D exams & C Common Test route via UCARO)',
            detail: 'Japanese domestic candidates register via UCARO across OUE’s General Entrance Examination A, B and D schedules and Common Test C schedule.',
            sourceUrl: oueIppan,
            checked: reviewedWave12a,
            action: 'Register on UCARO if applying through OUE’s domestic General Entrance A/B/C/D schedules',
          },
        ],
      }]),
      ...from(oueRyugaku, [{
        id: 'oue-ryugaku-postmark-and-enrolment-deadlines',
        kind: 'prepare',
        title: 'Official printed/requested guideline packet, postmarked application & February enrolment steps',
        detail: 'OUE’s 2027 International Student Entrance Examination page notes that applicants must obtain the official application guideline packet (募集要項) and mail required documents within the late-November to early-December postmark window ahead of January Stage 1 results, early-February Stage 2 oral exams, and February–March fee registration.',
        action: 'Request OUE’s official International Student Entrance Examination guideline packet early and track postmark deadlines',
      }]),
    ],
  },
  {
    id: 'osaka-seikei-special-international-undergraduate',
    collegeSlug: 'osaka-seikei-university',
    university: 'Osaka Seikei University',
    name: 'Special Entrance Examination for International Students (Faculties of Management, Economics, Tourism, Arts & Data Science)',
    region: 'east-southeast-asia',
    officialUrl: seikeiToku,
    scope: 'April 2027 Japanese-medium undergraduate entry at Aikawa/Ekimae campuses in Higashiyodogawa-ku, Osaka (note: Economics Global Course is excluded from this special exam).',
    intake: 'April 2027 (Schedules A & B, Post@net)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(seikeiToku, [
        {
          id: 'twelve-year-schooling-student-status-and-japanese-score',
          kind: 'confirm',
          title: '12-year foreign schooling (or IB), active Student (留学) residence status & post-April 2023 Japanese score',
          detail: 'Applicants must be non-Japanese nationals turning 18 by 1 April 2027 who completed 12 years of foreign schooling (or hold an IB/MEXT-designated qualification), hold active Student (留学) status of residence at application, and present one test taken on or after 1 April 2023: EJU Japanese (Reading + Listening/Listening-Reading) >= 220, JLPT N2 or higher, JPT >= 525, or J.TEST (A–C) >= 600.',
          action: 'Confirm active Student (留学) residence status in Japan and verify an EJU 220+, JLPT N2+, JPT 525+ or J.TEST 600+ result dated >= 1 Apr 2023',
          ways: [
            {
              id: 'osaka-seikei-domestic-postnet-routes',
              title: 'Domestic Post@net Common Test (JPY 10,000) & General/Comprehensive schedules',
              detail: 'Japanese domestic candidates apply on Post@net across Comprehensive (AO), Recommendation, General Entrance, and Common Test (2-to-5-subject, JPY 10,000) examinations.',
              sourceUrl: seikeiExam,
              checked: reviewedWave12a,
              action: 'Review Osaka Seikei Admissions Navi if applying under domestic General or Common Test schedules',
            },
          ],
        },
        {
          id: 'postnet-statement-juminhyo-and-interview',
          kind: 'prepare',
          title: 'Post@net 600-character Japanese statement, JPY 35,000 fee, Juminhyo & 15-min reading/portfolio interview',
          detail: 'Candidates enter full educational history and a <= 600-character Japanese statement online (30-minute session timeout), pay JPY 35,000, mail certified home-country & Japanese language-school transcripts/attendance records, Residence Card copy and original municipal Juminhyo (住民票), and attend the 15-minute Japanese reading/personal interview (plus 15-min concept writing & 1-work portfolio interview for Arts).',
          action: 'Draft your <= 600-character Japanese statement offline before opening Post@net and gather certified transcripts and municipal Juminhyo',
        },
      ]),
    ],
  },

  // ── India (2 — The ICFAI University, Sikkim & NLSIU MPP) ───────────────────
  {
    id: 'icfai-sikkim-bba-llb-hons',
    collegeSlug: 'icfai-university-sikkim',
    university: 'The ICFAI University, Sikkim',
    name: '5-Year Integrated BBA-LL.B (Hons.) — BCI-Approved Faculty of Law',
    region: 'india',
    officialUrl: iusikkimLaw,
    scope: 'Five-year full-time integrated business and law degree at Ranka Road, Lower Sichey, Gangtok, Sikkim (Non-Domicile, Domicile incl. NE states/WB/Bihar/Jharkhand/Bhutan/Nepal, and Sikkim Govt. Quota categories).',
    intake: 'August–September intake (Gangtok)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(iusikkimLaw, [{
        id: 'plus-two-fifty-percent-and-law-test-weightage',
        kind: 'confirm',
        title: '10+2 pass with >= 50% aggregate marks + CLAT / LSAT / ILSAT weightage & BCI age norms',
        detail: 'Applicants need a pass in 10+2 (any discipline) from a recognised board with at least 50% aggregate marks (final-year 10+2 examinees may apply provisionally); scores in CLAT, LSAT or ILSAT carry admissions weightage, and Bar Council of India age norms apply.',
        action: 'Verify >= 50% aggregate in 10+2 and attach any CLAT, LSAT or ILSAT scorecard for admissions weightage',
      }]),
      ...from(iusikkimFees, [{
        id: 'domicile-tier-and-original-scrutiny-gangtok',
        kind: 'prepare',
        title: 'One-time INR 3,000 admission fee, domicile/quota proof & in-person original certificate scrutiny',
        detail: 'Applicants submit the application with the INR 3,000 one-time admission fee, document eligibility if claiming Sikkim Government Quota or Domicile fee category (which covers specified eastern/north-eastern states plus Bhutan and Nepal nationals), and present original certificates at Faculty of Law registration in Gangtok.',
        action: 'Prepare original 10+2 marksheets, domicile/nationality proof (if claiming Domicile or Govt. Quota tier), and INR 3,000 admission fee',
      }]),
    ],
  },
  {
    id: 'nlsiu-bengaluru-master-public-policy',
    collegeSlug: 'nlsiu-bengaluru',
    university: 'National Law School of India University',
    name: '2-Year Master’s Programme in Public Policy (MPP — 91 Credits)',
    region: 'india',
    officialUrl: nlsMpp,
    scope: 'Full-time six-trimester Master’s Programme in Public Policy at NLSIU Bengaluru (commencing 1 July 2027; maximum domestic intake 60 seats via NLSAT-MPP plus international category via NLSAT-International).',
    intake: 'July 2027 (apply by 23 Mar 2027)',
    reviewed: reviewedWave12a,
    validThrough: '2027-03-23',
    rules: from(nlsMpp, [
      {
        id: 'bachelor-forty-five-percent-minimum',
        kind: 'confirm',
        title: 'Bachelor’s degree in any discipline (45% General; 40% SC/ST/OBC-NCL/PWD; 70%+ note on international notice)',
        detail: 'Domestic applicants hold a Bachelor’s degree in any discipline from a recognised national or international university with >= 45% aggregate marks for General category or >= 40% for SC, ST, OBC-NCL or PWD (final-year undergraduates must submit degree completion proof by 31 December 2027). Foreign nationals applying under the international PG category follow the NLSAT-International notification on internationaladmissions.nls.ac.in.',
        action: 'Confirm your bachelor’s percentage meets NLSIU’s category threshold (or check internationaladmissions.nls.ac.in if a foreign national)',
      },
      {
        id: 'nlsat-mpp-two-part-written-exam',
        kind: 'prepare',
        title: 'Online application by 23 March 2027 & 150-minute NLSAT-MPP (Parts A & B) on 25 April 2027',
        detail: 'All domestic MPP candidates sit the 150-minute single-paper NLSAT-MPP on 25 April 2027: Part A (75 marks MCQs on Reading Comprehension, General Awareness & Critical Reasoning, with -0.25 deduction for each wrong AND each unanswered question) and Part B (75 marks on Policy & Quantitative Skills, used as the tie-breaker).',
        action: 'Submit your MPP application by 23 March 2027 and prepare for both Part A (-0.25 wrong/unanswered penalty) and Part B of NLSAT-MPP',
      },
    ]),
  },

  // ── USA (2 — University of Miami & Rensselaer Polytechnic Institute) ───────
  {
    id: 'university-of-miami-first-year-undergraduate',
    collegeSlug: 'university-of-miami',
    university: 'University of Miami',
    name: 'First-Year Undergraduate Bachelor’s Admission (Coral Gables Schools & Colleges)',
    region: 'usa',
    officialUrl: miamiFreshman,
    scope: 'Fall 2027 first-year admission via Common Application across Early Decision I (Nov 1), Early Action (Nov 1), Early Decision II (Jan 5; Frost Music Dec 1), and Regular Decision (Jan 5; Frost Music Dec 1).',
    intake: 'Fall 2027 (ED I/EA Nov 1; RD Jan 5)',
    reviewed: reviewedWave12a,
    rules: [
      ...from(miamiFreshman, [{
        id: 'common-app-testing-and-non-us-carveout',
        kind: 'confirm',
        title: 'Common App ($75, <= 650-word essay, no UM supplemental essay) & SAT/ACT requirement vs non-US/arts carve-out',
        detail: 'UM requires the Common Application ($75 fee, personal statement <= 650 words, no supplemental essay, one counselor/teacher recommendation, and official transcripts) plus standardized SAT (code 5815) or ACT (code 0760) scores for most US secondary-school applicants. Graduating from a secondary school outside the United States — or applying to Frost performance majors, Architecture, or College of Arts & Sciences BFA tracks (which require portfolios/auditions) — makes SAT/ACT optional.',
        action: 'Self-report SAT/ACT scores on the Common App (or confirm test-optional/portfolio rules if graduating outside the US or applying to Frost/BFA/Architecture)',
        ways: [
          {
            id: 'miami-edi-ea-stamps-scholarship-deadline',
            title: 'Early Decision I or Early Action (November 1) required for Stamps & full-tuition merit consideration',
            detail: 'UM’s Admission Plans page specifies that Early Decision I (binding, Nov 1) and Early Action (non-binding, Nov 1) applicants are automatically considered for full-tuition and full-cost merit awards (including the Stamps Scholarship) as well as general merit awards, with CSS Profile due Nov 15.',
            sourceUrl: miamiPlans,
            checked: reviewedWave12a,
            action: 'Apply under Early Decision I or Early Action by November 1 (and file CSS Profile by November 15) if targeting the UM Stamps Scholarship',
          },
        ],
      }]),
      ...from(miamiEng, [{
        id: 'miami-english-proficiency-ielts-toefl-det',
        kind: 'ielts',
        title: 'Official English score <= 2 years old (competitive benchmark: IELTS 6.5)',
        detail: 'Non-native English speakers must send official scores directly from the testing agency (valid for 2 years; TOEFL Essentials is NOT accepted). UM notes competitive applicants generally score above IELTS 6.5 (code 4861), TOEFL iBT 80 / 4.5 (code C730, incl. Home/Paper Edition), or Duolingo 120.',
        action: 'Send official IELTS (4861), TOEFL iBT (C730) or DET scores <= 2 years old, or submit the Applicant Portal English Waiver form if eligible',
        ielts: { overall: 6.5 },
        ways: [
          {
            id: 'miami-english-waiver-and-iep-level5',
            title: 'TOEFL iBT 80 (4.5 post-Jan 21, 2026), DET 120, portal waiver criteria, or UM IEP Level 5 pathway',
            detail: 'Waiver requests (via the Applicant Portal) cover >= 3 years at a US or English-medium high school, AP/IB HL English A or B, IGCSE/O/A-Level First Language English C+, official SAT EBRW >= 650, ACT English >= 27, or 24+ US college credits incl. 6 English Composition credits (B+). Qualified applicants below English benchmarks may be considered for next-year entry via UM Intensive English Program Level 5.',
            sourceUrl: miamiEng,
            checked: reviewedWave12a,
            action: 'Check UM’s waiver list (noting SAT/ACT waivers require official verified scores) or arrange agency delivery of TOEFL iBT / DET',
          },
        ],
      }]),
    ],
  },
  {
    id: 'rpi-troy-undergraduate-international',
    collegeSlug: 'rensselaer-polytechnic-institute',
    university: 'Rensselaer Polytechnic Institute',
    name: 'Undergraduate First-Year & Transfer Admission (All Schools Except Physician-Scientist B.S./M.D.)',
    region: 'usa',
    officialUrl: rpiIntl,
    scope: 'Full-time undergraduate degree admission in Troy, New York, for non-U.S. citizens and non-permanent residents (note: the Physician-Scientist B.S./M.D. program is closed to international applicants).',
    intake: 'Fall 2027 (take English exam by Dec)',
    reviewed: reviewedWave12a,
    rules: from(rpiIntl, [
      {
        id: 'rpi-passport-name-match-and-bsmd-exclusion',
        kind: 'confirm',
        title: 'Exact passport name match, English-translated transcripts & B.S./M.D. exclusion',
        detail: 'RPI admits international students to every undergraduate program EXCEPT the Physician-Scientist (B.S./M.D.) Program. Applicants must use the exact passport spelling across their application, recommendations and test registrations, and submit official secondary transcripts with English translations.',
        action: 'Confirm you are applying outside B.S./M.D. and match your exact passport name across your RPI application and test score reports',
      },
      {
        id: 'rpi-official-english-proficiency',
        kind: 'ielts',
        title: 'Official IELTS 6.5+ sent directly by testing agency (self-reported scores not accepted)',
        detail: 'Non-native English speakers must have official scores sent directly from the testing agency no later than December of senior year (self-reported scores are refused). RPI expects at least IELTS 6.5 overall, or an accepted alternative or portal exemption.',
        action: 'Order official agency delivery of IELTS 6.5+ (or accepted alternative) to RPI, or file the portal exemption form after applying',
        ielts: { overall: 6.5 },
        ways: [
          {
            id: 'rpi-toefl-88-det-115-pte-59-or-exemption',
            title: 'TOEFL iBT 88 / 4.5 (code 2757, incl. Home Edition), Duolingo 115, PTE 59, or portal exemption',
            detail: 'RPI also accepts official TOEFL iBT >= 88 (or >= 4.5 on the 6.0 scale; code 2757), Duolingo >= 115, or PTE >= 59. Exemptions cover listed English-medium high-school countries, >= 3 years of US secondary schooling (via the mandatory portal exemption form — email requests refused), SAT EBRW >= 640, ACT English >= 22, IB English A HL >= 6 (or IB Diploma English A/B), IGCSE/A-Level English >= B, or Cambridge B2 First / C1 Advanced >= 185.',
            sourceUrl: rpiIntl,
            checked: reviewedWave12a,
            action: 'Send official TOEFL (2757), DET or PTE scores, or submit RPI’s portal-only English exemption form if you meet a listed criterion',
          },
        ],
      },
      {
        id: 'rpi-isfs-liquid-funding-statement',
        kind: 'prepare',
        title: 'Post-deposit International Student Financial Statement (ISFS) & 1-year liquid funding proof',
        detail: 'RPI notes merit awards for international undergraduates are capped at up to USD 20,000/year and non-U.S. citizens/PRs must assume full cost of attendance; upon accepting an offer and paying the enrollment deposit, F-1/J-1 entrants upload the ISFS form with proof of at least one year of liquid funding.',
        action: 'Prepare financial documentation for RPI’s post-deposit International Student Financial Statement (ISFS) and F-1/J-1 visa processing',
      },
    ]),
  },

  // ── Russia & CIS (2 — Inha University in Tashkent & Webster Tashkent) ──────
  {
    id: 'inha-tashkent-korean-bachelors-socie-sbl',
    collegeSlug: 'inha-university-in-tashkent',
    university: 'Inha University in Tashkent',
    name: 'Korean Program Undergraduate Degrees — SOCIE (CSE & ICE) and SBL (Business & Logistics)',
    region: 'russia',
    officialUrl: inhaGuide,
    scope: '2026–2027 English-medium Korean Program bachelor’s admission in Tashkent, Uzbekistan (700 contract places: 450 SOCIE, 125 SBL Business Administration, 125 SBL Logistics Management).',
    intake: '2026–2027 academic year (Tashkent)',
    reviewed: reviewedWave12a,
    rules: from(inhaGuide, [
      {
        id: 'iut-single-major-choice-and-citizenship-track',
        kind: 'confirm',
        title: 'Admission channel (IUT Entrance Exam, Pre-University 30% cap, or International Special Admission) & citizenship rules',
        detail: 'High school, lyceum or college graduates apply via IUT Entrance Examination, Pre-University Final Examination (capped at 30% of quota), or International Students Special Admission (foreign passport holders outside Uzbekistan; Korean passport holders including dual Korean citizens are ineligible for these tracks). SBL applicants must pick either Business Administration or Logistics Management (not both); SOCIE students are placed into CSE or ICE after Year 1.',
        action: 'Select your eligible IUT admission channel and single division/major (SOCIE, SBL Business Administration, or SBL Logistics Management)',
      },
      {
        id: 'iut-english-proficiency-socie-vs-sbl',
        kind: 'ielts',
        title: 'Official English certificate: IELTS 5.0+ for SOCIE (note: SBL requires IELTS 5.5+)',
        detail: 'Enter your IELTS overall band below against the 5.0 SOCIE minimum (if applying to School of Business and Logistics, you need at least IELTS 5.5 overall). Graduates of secondary or higher education taught in English in a country where English is a native or legal official language are exempt.',
        action: 'Check your IELTS score against 5.0 (SOCIE) or 5.5 (SBL), or confirm TOEFL iBT (50 SOCIE / 71 SBL) or English-country schooling exemption',
        ielts: { overall: 5 },
        ways: [
          {
            id: 'iut-toefl-or-english-country-exemption',
            title: 'TOEFL iBT >= 50 (SOCIE) or >= 71 (SBL), or official English-country secondary/university exemption',
            detail: 'IUT’s 2026–2027 guideline also accepts official TOEFL iBT >= 50 for SOCIE and >= 71 for SBL, or secondary/university completion taught in English in a native/official-English country.',
            sourceUrl: inhaGuide,
            checked: reviewedWave12a,
            action: 'Verify your official TOEFL iBT score (50+ SOCIE / 71+ SBL) or English-country diploma before the certificate submission deadline',
          },
        ],
      },
    ]),
  },
  {
    id: 'webster-tashkent-english-bachelors',
    collegeSlug: 'webster-university-in-tashkent',
    university: 'Webster University in Tashkent',
    name: 'English-Medium American Bachelor’s Degrees (Direct & ESL-Bridge Undergraduate Entry)',
    region: 'russia',
    officialUrl: websterAdm,
    scope: 'Full-time US-accredited English-medium bachelor’s programmes at Webster University in Tashkent, Uzbekistan, open to Uzbekistan and international applicants.',
    intake: 'Fall intake (Tashkent online portal)',
    reviewed: reviewedWave12a,
    rules: from(websterAdm, [
      {
        id: 'secondary-completion-and-gpa-2-5',
        kind: 'confirm',
        title: 'Secondary school / lyceum / attestat completion with >= 2.5 GPA (4.0 scale)',
        detail: 'Applicants submit a completed secondary diploma, lyceum certificate or attestat (or Grades 10–11 transcripts for provisional review until final graduation) demonstrating at least a 2.5 GPA on a 4.0 scale, accompanied by passport/ID scans and notarised English translations for non-English records.',
        action: 'Prepare your secondary diploma/attestat (with notarised English translation if needed) showing >= 2.5/4.0 GPA and passport/ID scan',
      },
      {
        id: 'webster-tashkent-ielts-or-esl-bridge',
        kind: 'ielts',
        title: 'IELTS 6.0+ for direct bachelor’s entry (or 5.5 for no-extra-cost ESL Bridge conditional entry)',
        detail: 'Direct undergraduate admission asks for IELTS 6.0+. Applicants with IELTS 5.5 may be admitted conditionally into Webster Tashkent’s two-semester ESL Bridge track (taught concurrently at no extra tuition charge and counted as degree electives).',
        action: 'Compare your IELTS score with 6.0 (direct) or 5.5 (ESL Bridge), or review Webster Tashkent’s accepted TOEFL, Duolingo, PTE, SAT or LanguageCert options',
        ielts: { overall: 6 },
        ways: [
          {
            id: 'webster-tashkent-alternative-english-tests',
            title: 'TOEFL iBT 80 (69–79 ESL), Duolingo 120 (100 ESL), PTE 53, SAT EBRW 450, iTEP 3.7 (3.5–3.6 ESL) or LanguageCert C1',
            detail: 'Webster Tashkent also accepts TOEFL iBT >= 80 (69–79 conditional ESL Bridge), Duolingo >= 120 (100 ESL Bridge), PTE Academic >= 53, SAT Evidence-Based Reading & Writing >= 450, iTEP >= 3.7 (3.5–3.6 ESL Bridge), or LanguageCert C1.',
            sourceUrl: websterAdm,
            checked: reviewedWave12a,
            action: 'Verify your official TOEFL iBT, Duolingo, PTE, SAT EBRW, iTEP or LanguageCert score against direct or ESL Bridge thresholds',
          },
        ],
      },
    ]),
  },
];
