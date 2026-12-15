// Wave 13A expansion — reviewed programme eligibility profiles for all 12 active Wave 12C institutions
// plus peer-destination flagships across Middle East, East & Southeast Asia, and Australia & New Zealand
// (16 routes across all 9 peer destinations).
// Every rule and published way cites a live HTTP 200 non-root https:// official university page verified on 2026-12-07.
import type { CheckProgramme, CheckRule } from './application-check';

const reviewedWave13a = '2026-12-07';

function from(sourceUrl: string, rules: Omit<CheckRule, 'sourceUrl'>[]): CheckRule[] {
  return rules.map((rule) => ({ ...rule, sourceUrl }));
}

const ardenPsych = 'https://arden.ac.uk/our-courses/undergraduate/psychology-degrees/bsc-hons-psychology-bps';
const ardenIntl = 'https://arden.ac.uk/international-students';
const cambDom = 'https://cambriancollege.ca/admissions';
const cambIntl = 'https://cambriancollege.ca/admissions/international-admissions/how-to-apply';
const cambEng = 'https://cambriancollege.ca/admissions/international-admissions/english-requirements';
const borealDom = 'https://collegeboreal.ca/en/current-students-and-graduates/admission-and-registration-process/';
const borealIntl = 'https://collegeboreal.ca/en/future-students/international-applicants/';
const buffAdm = 'https://suny.buffalostate.edu/admissions';
const buffIntl = 'https://suny.buffalostate.edu/admissions/international';
const eccApply = 'https://www.ecc.edu/admissions-and-aid/how-to-apply.html';
const eccTransfer = 'https://www.ecc.edu/admissions-and-aid/transfer.html';
const iheidAdm = 'https://www.graduateinstitute.ch/admissions';
const iheidProgs = 'https://www.graduateinstitute.ch/master-phd-programmes';
const hesgeAdm = 'https://www.hesge.ch/formations/admissions-inscriptions-cout-des-etudes';
const hesgeBach = 'https://www.hesge.ch/formations/bachelors';
const twoaDeg = 'https://www.twoa.ac.nz/nga-akoranga/degrees';
const twoaTerms = 'https://www.twoa.ac.nz/terms-conditions-of-enrolment';
const waikatoMit = 'https://www.waikato.ac.nz/study/qualifications/master-of-information-technology/';
const kaiEdu = 'https://kai.ru/sveden/education';
const kaiInter = 'https://kai.ru/sveden/inter';
const ksmuFor = 'https://kazangmu.ru/postupayushchim/postuplenie-v-kgmu/for-foreign-applicants';
const ksmuPriem = 'https://kazangmu.ru/postupayushchim/priemnaya-komissiya';
const iistUg = 'https://www.iist.ac.in/admission/undergraduate-admission-overview';
const kuFyugp = 'https://admissions.keralauniversity.ac.in/fyugpHome.php';
const kuCss = 'https://admissions.keralauniversity.ac.in/cssug2026/';
const kuCga = 'https://www.keralauniversity.ac.in/CGA';
const kaustApply = 'https://www.kaust.edu.sa/en/study/applying-to-kaust';
const aguUg = 'https://www.agu.edu.bh/en/admissions-undergraduate-programs/';
const kaistUg = 'https://admission.kaist.ac.kr/intl-undergraduate';
const kaistSchol = 'https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist';

export const WAVE13A_PROGRAMMES: CheckProgramme[] = [
  // ── 1. UK & Ireland — Arden University (Coventry HQ & UK/Online Study Modes) ──
  {
    id: 'arden-university-bsc-psychology-bps',
    collegeSlug: 'arden-university',
    university: 'Arden University',
    name: 'BSc (Hons) Psychology (BPS-Accredited — UK Blended Study Centres & 100% Online)',
    region: 'uk-ireland',
    officialUrl: ardenPsych,
    scope: 'Direct application via arden.ac.uk for full-time blended delivery at UK study centres (Birmingham, Leeds, London Holborn/Stratford, Manchester, Nottingham) or part-time 100% online study.',
    intake: 'Rolling modular intakes (Direct)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(ardenPsych, [
        {
          id: 'level-3-or-non-standard-work-entry',
          kind: 'confirm',
          title: 'Standard Level 3 qualifications vs Arden non-standard work-experience review',
          detail: 'Arden assesses standard undergraduate applicants on Level 3 qualifications (such as GCE A-Levels or BTEC Nationals alongside GCSE English and Mathematics equivalents), and also evaluates non-standard applicants on documented relevant work experience and prior qualifications.',
          action: 'Gather Level 3 transcripts or documented work-experience evidence for Arden’s BSc (Hons) Psychology entry review',
        },
      ]),
      ...from(ardenIntl, [
        {
          id: 'online-offshore-vs-uk-campus-study-mode',
          kind: 'confirm',
          title: 'Choosing 100% online distance study vs full-time in-person UK campus sponsorship',
          detail: 'Arden distinguishes 100% online offshore study (completed from your home country without a UK Student visa) from full-time on-campus UK study (which requires course-specific English proficiency, financial checks, and UKVI CAS sponsorship eligibility).',
          action: 'Confirm whether you are applying for 100% online study or a CAS-eligible UK study-centre intake on arden.ac.uk',
        },
      ]),
    ],
  },

  // ── 2. Canada — Cambrian College (Greater Sudbury, Ontario) ──
  {
    id: 'cambrian-college-sudbury-diploma-and-grad-certificates',
    collegeSlug: 'cambrian-college',
    university: 'Cambrian College',
    name: 'Ontario College Diplomas, Honours Degrees & Graduate Certificates (Barrydowne Campus)',
    region: 'canada',
    officialUrl: cambDom,
    scope: 'Full-time post-secondary admission at 1400 Barry Downe Road, Greater Sudbury, Ontario (ontariocolleges.ca code CAMB for domestic applicants; international.ocas.ca for international applicants).',
    intake: 'Fall, Winter & May intakes (OCAS CAMB)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(cambDom, [
        {
          id: 'domestic-ocas-vs-international-ocas-portal',
          kind: 'confirm',
          title: 'Domestic ontariocolleges.ca (CAMB) vs OCAS International Applicant Portal',
          detail: 'Canadian citizens and Permanent Residents apply through ontariocolleges.ca (college code CAMB) with OSSD or post-secondary prerequisites, whereas international applicants apply online via international.ocas.ca with certified academic transcripts and passport identification.',
          action: 'Open ontariocolleges.ca (domestic) or international.ocas.ca (international) for Cambrian College code CAMB',
          ways: [
            {
              id: 'cambrian-international-ocas-route',
              title: 'International application via OCAS International Portal',
              detail: 'Cambrian’s international admissions page directs non-Canadian applicants to submit academic transcripts, credential translations, and English scores through international.ocas.ca before requesting a DLI Letter of Acceptance and Ontario PAL.',
              sourceUrl: cambIntl,
              checked: reviewedWave13a,
              action: 'Submit international transcripts and passport details through Cambrian’s OCAS International portal link',
            },
          ],
        },
      ]),
      ...from(cambEng, [
        {
          id: 'cambrian-ielts-diploma-floor',
          kind: 'ielts',
          title: 'IELTS Academic 6.0 overall (no band below 5.5) for Diploma/Certificate tracks (6.5 / 6.0 for Degrees & Grad Certificates)',
          detail: 'Cambrian publishes IELTS Academic 6.0 overall with no band under 5.5 for Ontario College Certificates and Diplomas, and 6.5 overall with no band under 6.0 for Honours Bachelor’s Degrees and Graduate Certificates (alongside accepted TOEFL iBT, PTE Academic, Duolingo, or Cambrian EAP options).',
          action: 'Verify whether your Cambrian credential requires the 6.0/5.5 diploma floor or the 6.5/6.0 degree and grad-certificate tier',
          ielts: { overall: 6.0, eachBand: 5.5 },
        },
      ]),
    ],
  },

  // ── 3. Canada — Collège Boréal (Greater Sudbury, Ontario) ──
  {
    id: 'college-boreal-sudbury-francophone-postsecondary',
    collegeSlug: 'college-boreal',
    university: 'Collège Boréal',
    name: 'French-Language Post-Secondary Certificates, Diplomas, Degrees & Graduate Certificates',
    region: 'canada',
    officialUrl: borealDom,
    scope: 'French-medium post-secondary programmes headquartered in Greater Sudbury, Ontario across Health, Skilled Trades, Environment, Business, Community Services, and IT.',
    intake: 'September & January intakes',
    reviewed: reviewedWave13a,
    rules: [
      ...from(borealDom, [
        {
          id: 'french-medium-prerequisites-and-portal',
          kind: 'prepare',
          title: 'Secondary or post-secondary transcripts and French-medium subject prerequisites',
          detail: 'Collège Boréal teaches and assesses in French. Domestic applicants submit OSSD or equivalent transcripts via ontariocolleges.ca, while learners missing a subject prerequisite may check Boréal’s Adult Upgrading Centre or pre-health certificates.',
          action: 'Prepare official transcripts showing the French, mathematics, or science prerequisites listed for your Boréal programme',
          ways: [
            {
              id: 'boreal-international-applicant-dossier',
              title: 'Dedicated International Applicants portal on collegeboreal.ca',
              detail: 'International candidates apply directly through Collège Boréal’s International Applicants process rather than the domestic portal, providing certified academic records, passport identification, and recognised French proficiency proof (such as TEF Canada or DELF/DALF where required).',
              sourceUrl: borealIntl,
              checked: reviewedWave13a,
              action: 'Follow Collège Boréal’s International Applicants checklist and prepare French proficiency proof and PAL documents',
            },
          ],
        },
      ]),
    ],
  },

  // ── 4. USA — SUNY Buffalo State University (Buffalo, New York) ──
  {
    id: 'buffalo-state-university-undergraduate-admissions',
    collegeSlug: 'buffalo-state-university',
    university: 'SUNY Buffalo State University',
    name: 'Undergraduate Bachelor’s Degree Admissions (1300 Elmwood Avenue, Buffalo)',
    region: 'usa',
    officialUrl: buffAdm,
    scope: 'First-year, transfer, and international F-1 undergraduate admissions across the School of Arts and Sciences and School of Education and Applied Professions.',
    intake: 'Fall (August) & Spring (January)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(buffAdm, [
        {
          id: 'suny-or-common-app-and-test-optional-file',
          kind: 'prepare',
          title: 'SUNY Application or Common Application with official secondary/college transcripts',
          detail: 'First-year applicants file either the SUNY Application or Common Application with official high-school transcripts under Buffalo State’s test-optional SAT/ACT policy (with EOP financial/academic eligibility review or portfolio/audition supplements where applicable).',
          action: 'Submit the SUNY Application or Common Application and arrange official secondary or transfer transcripts',
          ways: [
            {
              id: 'buffalo-state-international-f1-checklist',
              title: 'International F-1 undergraduate packet (evaluated transcripts, English proof & financial statement)',
              detail: 'International applicants submit evaluated secondary transcripts, TOEFL iBT, IELTS, or Duolingo English Test scores, passport copy, and verified financial documentation required for SUNY Buffalo State Form I-20 issuance.',
              sourceUrl: buffIntl,
              checked: reviewedWave13a,
              action: 'Prepare English test results and financial-support statements for SUNY Buffalo State international review',
            },
          ],
        },
      ]),
    ],
  },

  // ── 5. USA — SUNY Erie Community College (Buffalo, Williamsville & Orchard Park, NY) ──
  {
    id: 'suny-erie-associate-and-2plus2-transfer',
    collegeSlug: 'suny-erie-community-college',
    university: 'SUNY Erie Community College',
    name: 'Associate Degrees, Certificates & SUNY 2+2 Seamless Transfer Pathways',
    region: 'usa',
    officialUrl: eccApply,
    scope: 'Open-access Associate (A.A., A.S., A.A.S.) and certificate admissions across City Campus (Buffalo), North Campus (Williamsville), South Campus (Orchard Park), and online.',
    intake: 'Fall, Spring & Summer terms',
    reviewed: reviewedWave13a,
    rules: [
      ...from(eccApply, [
        {
          id: 'free-suny-erie-application-and-diploma-or-ged',
          kind: 'prepare',
          title: 'Free SUNY Erie online application, high-school transcript or GED & health-programme prerequisites',
          detail: 'Applicants submit SUNY Erie’s free online application alongside an official high-school transcript or recognized GED equivalency (plus course placement review and additional biology/chemistry prerequisites for capped Nursing, Dental Hygiene, or Clinical Lab Technician cohorts).',
          action: 'Complete SUNY Erie’s free online application and request official high-school, GED, or prior college transcripts',
          ways: [
            {
              id: 'suny-erie-2plus2-transfer-planning',
              title: 'SUNY 2+2 Seamless Transfer planning to UB, Buffalo State, or partner four-year universities',
              detail: 'Students intending to transfer into a four-year SUNY bachelor’s degree align their A.A. or A.S. general-education and major prerequisites with SUNY Erie’s published transfer articulation guides.',
              sourceUrl: eccTransfer,
              checked: reviewedWave13a,
              action: 'Review SUNY Erie’s transfer articulation guide for your intended four-year SUNY bachelor’s major',
            },
          ],
        },
      ]),
    ],
  },

  // ── 6. Europe — Geneva Graduate Institute / IHEID (Geneva, Switzerland) ──
  {
    id: 'geneva-graduate-institute-mint-and-disciplinary-masters',
    collegeSlug: 'geneva-graduate-institute',
    university: 'Geneva Graduate Institute',
    name: 'Interdisciplinary Master (MINT) & Disciplinary Master’s Programmes (Maison de la Paix)',
    region: 'europe',
    officialUrl: iheidAdm,
    scope: 'Two-year full-time Master’s admissions in International and Development Studies (MINT), International Law, International Economics, International Relations/Political Science, International History & Politics, and Anthropology & Sociology.',
    intake: 'September intake (Nov & Jan rounds)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(iheidAdm, [
        {
          id: 'cognate-bachelor-and-graduate-dossier',
          kind: 'prepare',
          title: '180-ECTS (or equivalent) Bachelor’s degree, transcripts, motivation letter, CV & two academic references',
          detail: 'Applicants apply via graduateinstitute.ch/admissions by the November early deadline or January general deadline, uploading official university transcripts, a motivation statement, CV, two academic references, and any concurrent Institute financial-aid request.',
          action: 'Assemble transcripts, motivation letter, CV, two academic referees, and optional financial-aid documents before the IHEID deadline',
        },
        {
          id: 'iheid-english-proficiency-requirement',
          kind: 'confirm',
          title: 'Proof of English proficiency (IELTS Academic, TOEFL iBT, C1 Advanced, C2 Proficiency, or qualifying English-taught degree)',
          detail: 'Because IHEID’s Master’s coursework is taught in English within a bilingual Geneva research setting, non-native speakers without a qualifying English-medium university degree submit IELTS Academic, TOEFL iBT, or Cambridge C1 Advanced / C2 Proficiency results.',
          action: 'Confirm whether you need an IELTS, TOEFL iBT, or Cambridge C1/C2 certificate under IHEID’s language rules',
          ways: [
            {
              id: 'iheid-programme-choice-mint-vs-disciplinary',
              title: 'Selecting Interdisciplinary MINT specialisations vs one of the five disciplinary Master’s tracks',
              detail: 'IHEID’s programme catalogue contrasts the applied policy-and-capstone MINT degree against research-intensive disciplinary Master’s tracks that also serve as preparation for doctoral research.',
              sourceUrl: iheidProgs,
              checked: reviewedWave13a,
              action: 'Compare MINT specialisations against the five disciplinary Master’s curricula on graduateinstitute.ch',
            },
          ],
        },
      ]),
    ],
  },

  // ── 7. Europe — HES-SO Genève (Geneva, Switzerland) ──
  {
    id: 'hes-so-geneve-bachelor-uas-programmes',
    collegeSlug: 'hes-so-geneve',
    university: 'HES-SO Genève',
    name: '180-ECTS Applied Sciences & Arts Bachelor’s Degrees (HEPIA, HEG, HEAD, HEdS, HETS & HEM)',
    region: 'europe',
    officialUrl: hesgeAdm,
    scope: 'Intercantonal Swiss UAS Bachelor admissions across HES-SO Genève’s six constituent public schools in Geneva.',
    intake: 'Autumn semester (School-specific)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(hesgeAdm, [
        {
          id: 'swiss-maturite-or-12-month-practical-internship',
          kind: 'confirm',
          title: 'Maturité professionnelle + CFC / Maturité spécialisée, OR academic upper-secondary diploma + 12-month domain internship',
          detail: 'Harmonised HES-SO admissions require either a domain-aligned Maturité professionnelle with CFC (or Maturité spécialisée) OR a general academic Maturité gymnasiale / recognised equivalent foreign diploma or IB paired with at least 12 months of verified practical workplace experience (stage en entreprise or classe passerelle).',
          action: 'Check whether your secondary diploma requires the mandatory 12-month practical domain internship for HES-SO Genève entry',
        },
      ]),
      ...from(hesgeBach, [
        {
          id: 'french-b2-and-artistic-or-health-concours',
          kind: 'prepare',
          title: 'French B2+ proficiency (or English for HEG International Business Management) & HEAD/HEM/HEdS aptitude exams',
          detail: 'Most Bachelor tracks teach in French (with English-track options in HEG’s International Business Management), and HEAD (Art & Design), HEM (Music), HEdS (Health), and HETS (Social Work) hold mandatory competitive portfolio, audition, or regulated-aptitude assessments.',
          action: 'Prepare CEFR B2+ French (or English) proof and check early spring concours or aptitude dates at your target Geneva school',
        },
      ]),
    ],
  },

  // ── 8. Australia & New Zealand — Te Wānanga o Aotearoa (Hamilton, New Zealand) ──
  {
    id: 'te-wananga-o-aotearoa-hamilton-nzqf-degrees',
    collegeSlug: 'te-wananga-o-aotearoa',
    university: 'Te Wānanga o Aotearoa',
    name: 'NZQF Levels 7–9 Bachelor’s, Postgraduate Diploma & Master’s Degrees (Hamilton Campuses)',
    region: 'australia-nz',
    officialUrl: twoaDeg,
    scope: 'BEd Primary Teaching, Bachelor of Bicultural Social Work, Bachelor of Māori Art, PGDip Supervision, and Level 9 Master’s degrees across Mangakōtukutuku (Glenview) and Raroera (Te Rapa) campuses in Hamilton.',
    intake: 'Semester A & Semester B intakes',
    reviewed: reviewedWave13a,
    rules: [
      ...from(twoaTerms, [
        {
          id: 'tec-domestic-residency-and-nsi-verification',
          kind: 'confirm',
          title: 'Statutory TEC domestic-student eligibility (NZ citizens/residents, onshore Australians, or Notice 2025 categories)',
          detail: 'Te Wānanga o Aotearoa’s January 2026 Terms and Conditions of Enrolment restrict government-subsidised programmes to New Zealand/Cook Islands/Tokelau/Niue citizens, NZ residence-class visa holders, Australian citizens/PRs currently residing in NZ, or narrow categories under the Education (Domestic Student) Notice 2025, matched via National Student Index (NSI).',
          action: 'Verify domestic NZ residency status and NSI identity documents before starting a Te Wānanga o Aotearoa application',
        },
      ]),
      ...from(twoaDeg, [
        {
          id: 'ncea-ue-or-adult-20plus-and-police-vetting',
          kind: 'prepare',
          title: 'NCEA University Entrance (under 20) or 20+ adult entry, plus Children’s Act Police vetting & interviews for Teaching/Social Work',
          detail: 'Undergraduate degree applicants under 20 present NCEA University Entrance (while adults 20+ may apply via special admission); Primary Teaching and Bicultural Social Work additionally require referee reports, NZ Police safety vetting, literacy/numeracy checks, and selection interviews.',
          action: 'Prepare NCEA UE or adult background records plus referee and Police-vetting forms if applying for Primary Teaching or Social Work',
        },
      ]),
    ],
  },

  // ── 9. Australia & New Zealand — University of Waikato (Hamilton, New Zealand Peer) ──
  {
    id: 'university-of-waikato-master-of-information-technology',
    collegeSlug: 'university-of-waikato',
    university: 'University of Waikato',
    name: 'Master of Information Technology (MInfoTech — 120, 180 or 240 Points, Hamilton)',
    region: 'australia-nz',
    officialUrl: waikatoMit,
    scope: 'Taught postgraduate MInfoTech pathways (120-point 1-year, 180-point 1.5-year, and 240-point 2-year tracks with industry internship) in Hamilton.',
    intake: 'A, B & C Trimester intakes',
    reviewed: reviewedWave13a,
    rules: [
      ...from(waikatoMit, [
        {
          id: 'waikato-mit-points-track-and-bachelor-background',
          kind: 'confirm',
          title: 'Matching your prior Bachelor’s / Honours background to the 120-, 180-, or 240-point MInfoTech entry tier',
          detail: 'Waikato’s MInfoTech offers A and B intakes for the 120-point and 180-point tracks and A and C intakes for the 240-point track, assigning credit length from the level and computing content of your prior degree alongside international English proficiency requirements.',
          action: 'Confirm which MInfoTech point tier (120, 180, or 240 points) and trimester intake matches your prior degree transcripts',
        },
      ]),
    ],
  },

  // ── 10. Russia & CIS — KNRTU-KAI (Kazan, Russia) ──
  {
    id: 'knrtu-kai-kazan-engineering-and-aerospace-degrees',
    collegeSlug: 'knrtu-kai',
    university: 'Kazan National Research Technical University named after A.N. Tupolev – KAI',
    name: '4-Year Bakalavriat & 5.5-Year Engineering Spetsialitet Programmes (10 Karl Marx St., Kazan)',
    region: 'russia',
    officialUrl: kaiEdu,
    scope: 'Undergraduate and specialist aerospace, automation, computer security, radio-electronics, photonics, and engineering-economics admissions in Kazan.',
    intake: 'September intake (Podfak & Year 1)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(kaiEdu, [
        {
          id: 'ege-vs-foreign-stem-exams-and-fgos-check',
          kind: 'confirm',
          title: 'EGE (Russian citizens) vs KNRTU-KAI Mathematics/Physics/Informatics entrance exams & foreign-eligibility check',
          detail: 'Russian citizens apply via Gosuslugi with EGE scores in Russian Language, Profile Mathematics, and Physics/Informatics, while foreign citizens apply via Russian Government quota or direct contract after confirming foreign-citizen seat eligibility for their chosen FGOS engineering code.',
          action: 'Confirm foreign-citizen availability for your target FGOS major and check Mathematics/Physics exam or quota timelines on kai.ru',
          ways: [
            {
              id: 'knrtu-kai-one-year-podfak-route',
              title: '1-Year International Preparatory Department (Podfak) for non-Russian speakers',
              detail: 'Foreign applicants entering Russian-taught engineering chairs without TORFL proficiency may first complete KNRTU-KAI’s one-year International Preparatory Department covering technical Russian, Mathematics, and Physics.',
              sourceUrl: kaiInter,
              checked: reviewedWave13a,
              action: 'Check International Preparatory Department (Podfak) enrolment dates and MVD visa-invitation document rules on kai.ru',
            },
          ],
        },
      ]),
    ],
  },

  // ── 11. Russia & CIS — Kazan State Medical University (Kazan, Russia) ──
  {
    id: 'kazan-state-medical-university-general-medicine',
    collegeSlug: 'kazan-state-medical-university',
    university: 'Kazan State Medical University',
    name: '6-Year General Medicine Spetsialitet (31.05.01 Lechebnoe delo — English & Russian Medium)',
    region: 'russia',
    officialUrl: ksmuFor,
    scope: 'Six-year clinical General Medicine admissions at 49 Butlerov Street, Kazan under the Ministry of Healthcare of the Russian Federation.',
    intake: 'September / Autumn intake',
    reviewed: reviewedWave13a,
    rules: [
      ...from(ksmuFor, [
        {
          id: 'ksmu-chemistry-biology-and-language-exams',
          kind: 'prepare',
          title: 'Apostilled/legalised 12-year science transcripts & KSMU Chemistry, Biology, and English/Russian entrance tests',
          detail: 'Foreign applicants submit legalised or apostilled secondary transcripts with notarised Russian translations and sit KSMU’s entrance examinations in Chemistry, Biology, and English (for English-medium) or Russian (for Russian-medium), plus home-country medical-council prerequisites such as NEET-UG for Indian citizens.',
          action: 'Prepare apostilled secondary science transcripts and register for KSMU’s Chemistry, Biology, and language entrance exams',
          ways: [
            {
              id: 'ksmu-domestic-ege-gosuslugi-route',
              title: 'Domestic Russian Federation route via Gosuslugi & EGE (Chemistry, Biology, Russian Language)',
              detail: 'Russian citizens apply through Gosuslugi or KSMU Office 222 (49 Butlerov St.) using EGE Chemistry, Biology, and Russian Language scores (or internal medical-college graduate exams).',
              sourceUrl: ksmuPriem,
              checked: reviewedWave13a,
              action: 'Check KSMU’s EGE Chemistry, Biology, and Russian minimum thresholds and summer consent dates on kazangmu.ru',
            },
          ],
        },
      ]),
    ],
  },

  // ── 12. India — Indian Institute of Space Science and Technology / IIST (Thiruvananthapuram) ──
  {
    id: 'iist-thiruvananthapuram-btech-and-dual-degree',
    collegeSlug: 'iist-thiruvananthapuram',
    university: 'Indian Institute of Space Science and Technology',
    name: '4-Year B.Tech. (Aerospace, Avionics, CSE Data Science) & 5-Year Engineering Physics Dual Degree',
    region: 'india',
    officialUrl: iistUg,
    scope: 'Undergraduate admission at Valiamala, Thiruvananthapuram under the Department of Space, Government of India via IIST’s dedicated JEE (Advanced) online counselling portal.',
    intake: 'July / Autumn session (IIST Portal)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(iistUg, [
        {
          id: 'separate-iist-portal-and-jee-advanced-qualification',
          kind: 'confirm',
          title: 'Separate online registration on iist.ac.in (outside JoSAA) with valid current-year JEE (Advanced) category marks',
          detail: 'IIST conducts its own online registration, IIST rank-list generation, and choice-filling on iist.ac.in separately from JoSAA; applicants must meet Indian citizenship rules, Class XII PCM aggregate criteria, and current-year JEE (Advanced) subject and aggregate qualifying cut-offs.',
          action: 'Register separately on IIST’s undergraduate admission portal on iist.ac.in after qualifying JEE (Main) and JEE (Advanced)',
        },
      ]),
    ],
  },

  // ── 13. India — University of Kerala (Thiruvananthapuram, Kerala) ──
  {
    id: 'university-of-kerala-fyugp-and-fyugp-css',
    collegeSlug: 'university-of-kerala',
    university: 'University of Kerala',
    name: 'Four-Year Undergraduate Programmes (Affiliated-College FYUGP & Kariavattom Campus FYUGP-CSS)',
    region: 'india',
    officialUrl: kuFyugp,
    scope: '3-year UG, 4-year Honours, and 4-year Honours with Research admissions across affiliated colleges (fyugpHome.php) and University teaching departments at Kariavattom/Palayam (cssug2026/).',
    intake: 'Annual June–July session',
    reviewed: reviewedWave13a,
    rules: [
      ...from(kuFyugp, [
        {
          id: 'choose-affiliated-fyugp-vs-campus-fyugp-css',
          kind: 'confirm',
          title: 'Centralised affiliated-college FYUGP allotment vs Kariavattom campus FYUGP-CSS entrance test',
          detail: 'Applicants targeting 150+ affiliated Arts, Science, and Commerce colleges apply on admissions.keralauniversity.ac.in/fyugpHome.php (Class XII index-mark allotment), whereas applicants seeking 4-year Honours seats inside the University’s own Kariavattom/Palayam departments sit the separate FYUGP-CSS entrance exam.',
          action: 'Check whether your chosen major is offered via affiliated-college FYUGP allotment or the Kariavattom FYUGP-CSS entrance portal',
          ways: [
            {
              id: 'kerala-university-campus-fyugp-css-portal',
              title: 'Direct University Teaching Department 4-Year Honours via FYUGP-CSS Entrance Examination',
              detail: 'University departments at Kariavattom and Palayam admit 4-year Honours cohorts through the dedicated CSS entrance portal at admissions.keralauniversity.ac.in/cssug2026/.',
              sourceUrl: kuCss,
              checked: reviewedWave13a,
              action: 'Register for the FYUGP-CSS campus entrance test on admissions.keralauniversity.ac.in/cssug2026/',
            },
            {
              id: 'kerala-university-international-cga-route',
              title: 'International applicants via Centre for Global Academics (CGA)',
              detail: 'Foreign nationals and ICCR applicants apply through the University of Kerala’s Centre for Global Academics (keralauniversity.ac.in/CGA) with academic equivalence and Indian Student Visa clearance rather than domestic state entrance papers.',
              sourceUrl: kuCga,
              checked: reviewedWave13a,
              action: 'Review international equivalence and S-Visa steps on keralauniversity.ac.in/CGA',
            },
          ],
        },
      ]),
    ],
  },

  // ── 14. Middle East — KAUST (Thuwal, Saudi Arabia Peer Flagship) ──
  {
    id: 'kaust-thuwal-ms-and-phd-graduate-admissions',
    collegeSlug: 'kaust',
    university: 'King Abdullah University of Science and Technology',
    name: 'MS, MS/PhD & PhD Graduate Research Admissions (Thuwal Campus)',
    region: 'middle-east',
    officialUrl: kaustApply,
    scope: 'Full-time English-medium STEM graduate research degrees in Thuwal (Fall 2027 deadline published as 3 January 2027; all admitted students receive the KAUST Fellowship).',
    intake: 'Fall 2027 (3 Jan 2027 deadline)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(kaustApply, [
        {
          id: 'kaust-official-transcripts-and-research-dossier',
          kind: 'prepare',
          title: 'Complete official transcripts with grading scale, statement of purpose, CV & three recommendation letters',
          detail: 'KAUST requires complete official academic records from every higher-education institution attended (showing courses, credits, grades, final award, and grading scale, with certified English translation where needed) submitted ahead of the published Fall 2027 application deadline.',
          action: 'Prepare official transcripts with grading scales, CV, statement of purpose, and referees before KAUST’s 3 January 2027 deadline',
        },
        {
          id: 'kaust-ielts-7-band-6-5-floor',
          kind: 'ielts',
          title: 'IELTS Academic 7.0 overall with at least 6.5 in every individual section (or TOEFL/PTE/C1/qualifying degree exemption)',
          detail: 'KAUST publishes Academic IELTS 7.0 overall (minimum 6.5 in every section), TOEFL iBT 5.0 overall / 4.5 each section on ETS’s new 1–6 scale (code 4107), PTE Academic 71 (67 each section), or Cambridge C1/C2 185 (176 each section), with exemption for in-person degrees earned in the US, Canada, UK, Ireland, Australia, New Zealand, or at KAUST.',
          action: 'Check your IELTS 7.0 (6.5 sub-bands) or accepted TOEFL/PTE/C1 score — or confirm in-person English-country degree exemption',
          ielts: { overall: 7.0, eachBand: 6.5 },
        },
      ]),
    ],
  },

  // ── 15. Middle East — Arabian Gulf University (Manama, Bahrain Peer) ──
  {
    id: 'arabian-gulf-university-doctor-of-medicine-md',
    collegeSlug: 'arabian-gulf-university',
    university: 'Arabian Gulf University',
    name: 'Doctor of Medicine (MD — Problem-Based Learning Curriculum, College of Medicine)',
    region: 'middle-east',
    officialUrl: aguUg,
    scope: 'Undergraduate Doctor of Medicine (MD) entry at Arabian Gulf University in Manama across GCC ministry-nominated and self-sponsored seats.',
    intake: 'Annual Autumn medical intake',
    reviewed: reviewedWave13a,
    rules: [
      ...from(aguUg, [
        {
          id: 'agu-md-science-certificate-thresholds',
          kind: 'confirm',
          title: 'Science High School ≥95% GPA (≥90% in Biology, Chemistry, Physics & Maths) or A-Level / IB / AP / American Diploma equivalents',
          detail: 'AGU’s MD admissions conditions specify either a Science High School Certificate with ≥95% cumulative GPA and ≥90% each in Biology, Chemistry, Physics, and Mathematics; A-Levels with at least grade A in Biology plus two of Chemistry/Physics/Maths; IB with HL Biology ≥5 (or SL ≥6) plus two sciences/maths; AP Biology ≥4/5; or American Diploma ≥90% GPA (Grades 10–12) with SAT ≥550 in English and Mathematics, followed by a personal interview.',
          action: 'Verify your secondary certificate against AGU’s Biology/Chemistry/Physics/Mathematics thresholds and interview schedule',
        },
        {
          id: 'agu-md-ielts-6-or-university-english-test',
          kind: 'ielts',
          title: 'IELTS 6.0 overall (or equivalent TOEFL score or AGU’s English language test)',
          detail: 'Applicants to AGU’s Doctor of Medicine programme satisfy the English requirement with IELTS 6.0 overall, an equivalent TOEFL score, or passing Arabian Gulf University’s internal English language test.',
          action: 'Prepare an IELTS 6.0+ or TOEFL report or confirm sitting AGU’s internal English language assessment',
          ielts: { overall: 6.0 },
        },
      ]),
    ],
  },

  // ── 16. East & Southeast Asia — KAIST (Daejeon, South Korea Peer Flagship) ──
  {
    id: 'kaist-daejeon-international-undergraduate-admissions',
    collegeSlug: 'kaist',
    university: 'KAIST',
    name: 'International Undergraduate Bachelor’s Degree Admission (Undeclared Major Entry, Daejeon)',
    region: 'east-southeast-asia',
    officialUrl: kaistUg,
    scope: 'English-taught undergraduate STEM admissions for foreign-nationality applicants at KAIST’s Daejeon main campus (undeclared first-year admission before major declaration).',
    intake: 'Spring & Fall (Early, Regular & Late)',
    reviewed: reviewedWave13a,
    rules: [
      ...from(kaistUg, [
        {
          id: 'kaist-foreign-nationality-and-holistic-stem-dossier',
          kind: 'confirm',
          title: 'Foreign-nationality eligibility verification, high-school STEM transcripts, English & standardized test profile, and teacher recommendation',
          detail: 'KAIST’s International Student Undergraduate Admission evaluates foreign-nationality eligibility under Korean Higher Education Act rules alongside official secondary transcripts, mathematics/science preparation, English proficiency, essays, and academic recommendation.',
          action: 'Check KAIST’s International Undergraduate nationality rules, intake track dates, and required high-school STEM documents',
          ways: [
            {
              id: 'kaist-scholarship-checkbox-on-financial-statement',
              title: 'Ticking “KAIST scholarship” on the online Statement of Financial Resources during admission',
              detail: 'KAIST states there is no separate scholarship portal: international undergraduate applicants simply tick “KAIST scholarship” in the Statement of Financial Resources section of the admission form for automatic consideration (8-semester tuition exemption + KRW 350,000/month stipend + health insurance, subject to GPA > 2.7/4.3 after freshman year).',
              sourceUrl: kaistSchol,
              checked: reviewedWave13a,
              action: 'Tick “KAIST scholarship” on the Statement of Financial Resources section before submitting your KAIST application',
            },
          ],
        },
      ]),
    ],
  },
];
