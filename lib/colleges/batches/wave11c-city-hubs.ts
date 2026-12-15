import type { College } from '@/lib/colleges';

/**
 * Wave 11C — Peer-Destination City-Hub Unlockers Across 7 Peer Regions
 * (11 secular categorized College profiles -> unlocks 7 new regional city directories:
 * 274 -> 281 published place pages):
 *
 *   - UK & Ireland (1 new city hub — Oxford, England):
 *       1. Ruskin College
 *   - Europe (1 new city hub — Cluj-Napoca, Romania):
 *       2. Technical University of Cluj-Napoca
 *   - Middle East (1 new city hub — Ras Al Khaimah, UAE):
 *       3. RAK Medical and Health Sciences University
 *       4. University of Stirling, Ras Al Khaimah
 *   - Australia & New Zealand (1 new city hub — Wellington, New Zealand):
 *       5. Toi Whakaari: New Zealand Drama School
 *       6. New Zealand School of Dance
 *   - Canada (1 new city hub — Kingston, Ontario):
 *       7. Royal Military College of Canada
 *       8. St. Lawrence College
 *   - East & Southeast Asia (1 new city hub — Osaka, Japan):
 *       9. Osaka University of Economics
 *      10. Osaka Seikei University
 *   - India (1 new city hub — Gangtok, Sikkim):
 *      11. The ICFAI University, Sikkim
 *
 * Every fact, verbatim academic unit, instruction note, admission exam, and application
 * route was verified directly against live HTTP 200 official institutional subpages on 2026-12-07.
 * Campus mismatches (alexandercollege.ca operating solely in Vancouver), active portal outages
 * (omu.ac.jp/admissions/), and anti-bot/Cloudflare 403 domains were strictly excluded per Rule A
 * and behavioural guidelines.
 */
export const WAVE11C_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── UK & IRELAND (1 -> unlocks Oxford, England) ───────────────────
  {
    id: 'ruskin-college',
    slug: 'ruskin-college',
    nameEn: 'Ruskin College',
    type: 'law-school',
    category: 'specialist-school',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Oxford',
    established: 1899,
    admissionExams: [
      'A-Levels (UCAS Institution Code W05, Ruskin Campus Code K)',
      'BTEC (UCAS Institution Code W05, Ruskin Campus Code K)',
      'Access to Higher Education Level 3 Diploma (33-week adult entry route)',
    ],
    applicationPlatform:
      'Direct Online Application via ruskin.ac.uk or UCAS (University of West London institution code W05, Ruskin College campus code K)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.ruskin.ac.uk/about-us',
    descriptionEn: 'Ruskin College is a specialist school in Oxford, England, UK, established in 1899.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1899 and located at Ruskin Hall on Dunstan Road in Old Headington, Oxford (OX3 9BZ) as part of the University of West London Group, Ruskin College teaches English-medium honours degrees (including integrated Foundation Year options), 33-week Access to Higher Education Level 3 Diplomas, ESOL, and adult short courses.',
      sourceUrl: 'https://www.ruskin.ac.uk/study/degree-courses',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'LLB (Hons) Law and LLB (Hons) Law with Foundation Year',
        specialization: 'law',
        sourceUrl: 'https://www.ruskin.ac.uk/study/degree-courses',
      },
      {
        name: 'BA (Hons) Business Studies and Express Delivery Manager Degree Apprenticeship',
        specialization: 'business',
        sourceUrl: 'https://www.ruskin.ac.uk/study/degree-courses',
      },
      {
        name: 'BSc (Hons) Social Sciences and BSc (Hons) Social Sciences with Foundation Year',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ruskin.ac.uk/study/degree-courses',
      },
      {
        name: 'BSc (Hons) Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.ruskin.ac.uk/study/degree-courses',
      },
      {
        name: 'Access to HE Level 3 Diplomas (Health and Social Care, Nursing, Social Science, Humanities and Social Sciences, Health and Human Sciences, Business Studies)',
        specialization: 'education',
        sourceUrl: 'https://www.ruskin.ac.uk/study/access-courses',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK adult and school-leaving applicants apply directly via ruskin.ac.uk or through UCAS using University of West London institution code W05 and Ruskin College campus code K (with Access to HE Level 3 Diplomas open to UK residents in the Oxfordshire area), completing one reference, any required writing assessment or interview, and course-specific health or enhanced DBS checks.',
        sourceUrl: 'https://www.ruskin.ac.uk/study/how-to-apply',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Prospective non-UK applicants should confirm current international eligibility, University of West London Group fee schedules, and UK Student route sponsorship availability directly with the Ruskin College and UWL admissions team before submitting a UCAS (W05 / campus code K) or direct online application.',
        sourceUrl: 'https://www.ruskin.ac.uk/study/fees-and-funding',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.ruskin.ac.uk/about-us',
        label: 'About Ruskin College (Founded 1899; University of West London Group) — Ruskin College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ruskin.ac.uk/about-us/history',
        label: 'History of Ruskin Hall in Oxford — Ruskin College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ruskin.ac.uk/about-us/contact-us',
        label: 'Ruskin Hall Campus Address (Dunstan Road, Old Headington, Oxford OX3 9BZ) — Ruskin College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/degree-courses',
        label: 'Undergraduate Honours & Foundation Year Degree Courses — Ruskin College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/access-courses',
        label: 'Access to Higher Education Level 3 Diplomas — Ruskin College',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/how-to-apply',
        label: 'How to Apply (Direct Portal & UCAS Code W05 / Campus Code K) — Ruskin College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.ruskin.ac.uk/study/fees-and-funding',
        label: 'Higher & Further Education Fees, Progression Bursaries & Student Loans — Ruskin College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── EUROPE (1 -> unlocks Cluj-Napoca, Romania) ───────────────────
  {
    id: 'technical-university-of-cluj-napoca',
    slug: 'technical-university-of-cluj-napoca',
    nameEn: 'Technical University of Cluj-Napoca',
    type: 'public-university',
    category: 'public-research-university',
    institutionLabel: 'public polytechnic university',
    region: 'europe',
    country: 'romania',
    city: 'Cluj-Napoca',
    admissionExams: [
      'Romanian Baccalaureate & UTCN Faculty Admission Tests / Dossier Competition (admitereonline.utcluj.ro)',
      'Preparatory Year of Romanian Language or Language Certificate (international degree tracks)',
    ],
    applicationPlatform:
      'UTCN Online Admission Platform (admitereonline.utcluj.ro for Romanian admission; sis.utcluj.app / bri.utcluj.ro for EU-SEE and Non-EU international candidates)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://bri.utcluj.ro/en/index.php',
    descriptionEn:
      'Technical University of Cluj-Napoca is a public polytechnic university in Cluj-Napoca, Romania.',
    courses: [],
    instructionNote: {
      text: 'Tracing its roots to the 1920 Higher Industrial School of Cluj (reorganised as the Mechanics Institute in 1948, the Polytechnic Institute of Cluj in 1953, and the Technical University of Cluj-Napoca in 1992, and merged with the North University Centre of Baia Mare in 2012), UTCN teaches Romanian- and foreign-language engineering, architecture, computing, science, and humanities degrees across nine Cluj-Napoca faculties and three Baia Mare faculties within the European University of Technology (EUT+) alliance.',
      sourceUrl: 'https://utcluj.ro/despre/istoric',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Arhitectură și Urbanism',
        specialization: 'architecture-design',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Automatică și Calculatoare',
        specialization: 'computing',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Autovehicule Rutiere, Mecatronică și Mecanică',
        specialization: 'engineering',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Construcții',
        specialization: 'engineering',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Electronică, Telecomunicații și Tehnologia Informației',
        specialization: 'computing',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Ingineria Materialelor și a Mediului',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Ingineria Instalațiilor',
        specialization: 'engineering',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Inginerie Electrică',
        specialization: 'engineering',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Inginerie Industrială, Robotică și Managementul Producției',
        specialization: 'engineering',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
      {
        name: 'Centrul Universitar Nord Baia Mare — Inginerie, Litere, Științe',
        specialization: 'natural-sciences',
        sourceUrl: 'https://utcluj.ro/student-la-utcn/facultati',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Romanian candidates apply online exclusively through admitereonline.utcluj.ro for state-budget and tuition-paying bachelor’s, master’s, and doctoral places, completing either faculty entrance examinations or baccalaureate/dossier competitions.',
        sourceUrl: 'https://utcluj.ro/admitere/admitere-licenta',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'EU/EEA and non-EU international candidates apply through the UTCN International Relations Office admission platform (bri.utcluj.ro / sis.utcluj.app) for bachelor’s, master’s, PhD, or the nine-month Preparatory Year of Romanian Language, securing CNRED recognition or a Romanian Ministry of Education Letter of Acceptance for Type D student visa processing.',
        sourceUrl: 'https://bri.utcluj.ro/en/admission_neu.php',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://bri.utcluj.ro/en/index.php',
        label: 'International Relations Office (Str. Memorandumului nr. 28, Cluj-Napoca) — Technical University of Cluj-Napoca',
        readOn: '2026-12-07',
      },
      {
        url: 'https://utcluj.ro/despre/istoric',
        label: 'Institutional History (1920 Industrial School, 1953 Polytechnic, 1992 UTCN & 2012 Baia Mare Merger) — UTCN',
        readOn: '2026-12-07',
      },
      {
        url: 'https://utcluj.ro/student-la-utcn/facultati',
        label: 'Cluj-Napoca & North University Centre of Baia Mare Faculties — UTCN',
        readOn: '2026-12-07',
      },
      {
        url: 'https://utcluj.ro/admitere/admitere-licenta',
        label: 'Undergraduate Online Admission (admitereonline.utcluj.ro) — UTCN',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://bri.utcluj.ro/en/admission_eu.php',
        label: 'EU & EEA Citizen Admissions — Technical University of Cluj-Napoca',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://bri.utcluj.ro/en/admission_neu.php',
        label: 'Non-EU Citizen Admissions & Preparatory Year — Technical University of Cluj-Napoca',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://bri.utcluj.ro/en/fees.php',
        label: 'Non-EU File Processing & Annual Tuition Fees — Technical University of Cluj-Napoca',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── MIDDLE EAST (2 -> unlocks Ras Al Khaimah, UAE) ───────────────────
  {
    id: 'rak-medical-and-health-sciences-university',
    slug: 'rak-medical-and-health-sciences-university',
    nameEn: 'RAK Medical and Health Sciences University',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'middle-east',
    country: 'uae',
    city: 'Ras Al Khaimah',
    established: 2006,
    admissionExams: [
      'EmSAT (English 1100 priority for 6-year MD; 1400+ option for 4-year Graduate-Entry MD)',
      'IELTS (Academic >5.0 priority for 6-year MD; 6.0+ option for 4-year Graduate-Entry MD)',
      'TOEFL iBT (>61 priority for 6-year MD; 79+ option for 4-year Graduate-Entry MD)',
      'SAT (Math & English required for UAE MOE Equivalency under American & SABIS curricula)',
      'IB (International Baccalaureate — 6 courses incl. Grade 12 sciences & mathematics)',
      'British GCE AS / A-Levels & Mandatory RAKMHSU Virtual Personal Interview',
    ],
    applicationPlatform: 'RAKMHSU Online Admissions Portal (rakmhsu.ac.ae/apply)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.rakmhsu.ac.ae/about',
    descriptionEn:
      'RAK Medical and Health Sciences University is a specialist school in Ras Al Khaimah, UAE, established in 2006.',
    courses: [],
    instructionNote: {
      text: 'Founded in 2006 in Al Qusaidat, Ras Al Khaimah and accredited by the UAE Ministry of Higher Education and Scientific Research (MOHESR), RAKMHSU delivers English-medium clinical degrees across Medicine (6-year MD and 4-year Graduate-Entry MD), Dental Surgery, Pharmacy, Nursing, Midwifery, and Public Health.',
      sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'RAK College of Medical Sciences (RAKCOMS)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
      },
      {
        name: 'RAK College of Dental Sciences (RAKCODS)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
      },
      {
        name: 'RAK College of Pharmacy (RAKCOP)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
      },
      {
        name: 'RAK College of Nursing (RAKCON)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
      },
      {
        name: 'Centre for Health Workforce Development (CHWD)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UAE national and resident applicants apply online via rakmhsu.ac.ae/admissions with Grade 12 science transcripts (or an accredited bachelor’s degree for graduate-entry MD, master’s, and doctoral tracks), UAE Ministry of Education equivalency where applicable, English proficiency scores, and a mandatory faculty personal interview.',
        sourceUrl: 'https://www.rakmhsu.ac.ae/admissions',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online, complete virtual admissions interviews and home-country plus UAE attestation/MOE equivalency steps, and once admitted coordinate university-sponsored UAE student entry permit, medical fitness screening, and Emirates ID issuance through the RAKMHSU student-visa office.',
        sourceUrl: 'https://www.rakmhsu.ac.ae/international-guide',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.rakmhsu.ac.ae/about',
        label: 'Overview, Four Colleges & MOHESR Accreditation (Founded 2006) — RAKMHSU',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/admissions',
        label: 'Admissions, Colleges & Centres — RAK Medical and Health Sciences University',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/program-md',
        label: 'Doctor of Medicine (6-Year MD & 4-Year Graduate-Entry MD) Admission Criteria — RAKMHSU',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/international-guide',
        label: 'International Applicant Guide, Document Attestation & Sponsored UAE Student Visa — RAKMHSU',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.rakmhsu.ac.ae/fees',
        label: 'Tuition Fees & Scholarships 2026–2027 — RAK Medical and Health Sciences University',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'university-of-stirling-ras-al-khaimah',
    slug: 'university-of-stirling-ras-al-khaimah',
    nameEn: 'University of Stirling, Ras Al Khaimah',
    type: 'private-university',
    category: 'private-university',
    region: 'middle-east',
    country: 'uae',
    city: 'Ras Al Khaimah',
    established: 2018,
    admissionExams: [
      'SAT (1000 overall for 4-year Honours under UAE Tawjihiyya & American curricula; 1100 for 3-year American Honours)',
      'IB (International Baccalaureate — 26 points for 4-year Honours; 27 points for 3-year Honours)',
      'British GCE A-Levels (CCD for 4-year Honours; CCC for 3-year Honours)',
      'IELTS (Academic or UKVI 6.0 overall, min 5.5 per sub-skill)',
      'TOEFL iBT (including Special Home Edition — 78 overall: L17, R18, S20, W17)',
      'PTE Academic (60 overall, min 59 per sub-skill)',
      'C1 Advanced (Cambridge CAE — 169 overall, min 162 per sub-skill)',
    ],
    applicationPlatform: 'Direct Application to University of Stirling Ras Al Khaimah Campus (stir.ae)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.stir.ae/about-rak-campus',
    descriptionEn:
      'University of Stirling, Ras Al Khaimah is a private university in Ras Al Khaimah, UAE, established in 2018.',
    courses: [],
    instructionNote: {
      text: 'Opened in 2018 in the RAKEZ Academic Zone in Al Dhait South, Ras Al Khaimah, the University of Stirling RAK Campus delivers English-medium three- and four-year undergraduate Honours degrees and one-year Master’s programmes awarded by the University of Stirling, Scotland.',
      sourceUrl: 'https://www.stir.ae/about-rak-campus',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Undergraduate Business & Finance — BA (Hons) Accounting and Finance, BA (Hons) Business Studies, BSc (Hons) Management',
        specialization: 'business',
        sourceUrl: 'https://www.stir.ae/entry-requirement',
      },
      {
        name: 'Undergraduate Computing — BSc (Hons) Software Engineering, BSc (Hons) Computing Science, BSc (Hons) Data Science and Artificial Intelligence',
        specialization: 'computing',
        sourceUrl: 'https://www.stir.ae/entry-requirement',
      },
      {
        name: 'Postgraduate Finance — MSc Finance',
        specialization: 'business',
        sourceUrl: 'https://www.stir.ae/entry-requirement',
      },
      {
        name: 'Postgraduate Computing — MSc Big Data',
        specialization: 'computing',
        sourceUrl: 'https://www.stir.ae/entry-requirement',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UAE national and resident applicants apply directly to the Ras Al Khaimah campus in RAKEZ Academic Zone with UAE Ministry Tawjihiyya (with SAT), British A-Level, IB, American, CBSE/ICSE, or FBISE school qualifications for Honours degrees, or a recognised Honours degree for MSc entry.',
        sourceUrl: 'https://www.stir.ae/entry-requirement',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly to the University of Stirling RAK Campus with secondary or bachelor’s transcripts, personal and referee statements, and approved English proficiency proof (IELTS Academic/UKVI, TOEFL iBT, PTE Academic, C1 Advanced, Trinity ISE, Aptis, or LanguageCert), then arrange UAE student residence sponsorship upon admission.',
        sourceUrl: 'https://www.stir.ae/admission-policy',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.stir.ae/about-rak-campus',
        label: 'Our Campus in Ras Al Khaimah (RAKEZ Academic Zone, Opened 2018) — University of Stirling RAK',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.stir.ae/entry-requirement',
        label: 'Undergraduate & Postgraduate Entry and English Language Requirements — University of Stirling RAK',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.stir.ae/admission-policy',
        label: 'Admissions Policy & Assessment Process — University of Stirling RAK',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.stir.ae/fees-scholarship',
        label: 'Undergraduate & Postgraduate Tuition Fees and Scholarships — University of Stirling RAK',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── AUSTRALIA & NEW ZEALAND (2 -> unlocks Wellington, New Zealand) ───────────────────
  {
    id: 'toi-whakaari-new-zealand-drama-school',
    slug: 'toi-whakaari-new-zealand-drama-school',
    nameEn: 'Toi Whakaari: New Zealand Drama School',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Wellington',
    established: 1970,
    admissionExams: [
      'Toi Whakaari Audition, Portfolio & Interview Selection (video personal statement & monologue submission for overseas applicants)',
    ],
    applicationPlatform: 'Toi Whakaari Direct Course Application Forms (toiwhakaari.ac.nz)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.toiwhakaari.ac.nz/nzqa-tec',
    descriptionEn:
      'Toi Whakaari: New Zealand Drama School is a specialist school in Wellington, New Zealand, established in 1970.',
    courses: [],
    instructionNote: {
      text: 'Established in 1970 and housed since 1997 at Te Whaea: National Dance and Drama Centre (11 Hutchison Road, Newtown, Wellington 6021), Toi Whakaari is an NZQA-registered, TEC-funded Private Training Establishment delivering full-time English-medium diplomas, Bachelor of Performing Arts degrees, and the Master of Creative Performance Practice.',
      sourceUrl: 'https://www.toiwhakaari.ac.nz/history',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Bachelor of Performing Arts (Acting)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-acting',
      },
      {
        name: 'Bachelor of Performing Arts (Design) and Bachelor of Performing Arts (Production)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-design',
      },
      {
        name: 'NZ Diploma in Costume Construction and NZ Diploma in Scenic Construction & Properties',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.toiwhakaari.ac.nz/fees-and-scholarships',
      },
      {
        name: 'Master of Creative Performance Practice (Postgraduate Studies)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.toiwhakaari.ac.nz/course/postgraduate-studies',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'New Zealand and Australian citizens and permanent residents (classified as domestic students in New Zealand) apply directly via Toi Whakaari’s programme-specific application forms and complete audition, design/production portfolio, or interview selection.',
        sourceUrl: 'https://www.toiwhakaari.ac.nz/international-students',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants select the International Student option on Toi Whakaari’s course application forms, submit video-linked personal statement responses (plus video monologues for Acting), and once offered a place meet Immigration New Zealand Fee Paying Student Visa and Pastoral Care Code requirements.',
        sourceUrl: 'https://www.toiwhakaari.ac.nz/international-students',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.toiwhakaari.ac.nz/history',
        label: 'History of Toi Whakaari (Established 1970; Te Whaea Campus) — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/nzqa-tec',
        label: 'NZQA Private Training Establishment Registration & TEC Funding — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-acting',
        label: 'Bachelor of Performing Arts (Acting) — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/course/bachelor-of-performing-arts-design',
        label: 'Bachelor of Performing Arts (Design) — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/course/postgraduate-studies',
        label: 'Postgraduate Studies (Master of Creative Performance Practice) — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/international-students',
        label: 'International Students & Video Audition Submission Rules — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.toiwhakaari.ac.nz/fees-and-scholarships',
        label: 'Programme Tuition Fees, Student Services Fee & Equipment Bond — Toi Whakaari: NZ Drama School',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'new-zealand-school-of-dance',
    slug: 'new-zealand-school-of-dance',
    nameEn: 'New Zealand School of Dance',
    type: 'research-university',
    category: 'specialist-school',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Wellington',
    established: 1967,
    admissionExams: [
      'NZSD Audition Class & Interview (in-person in Wellington / Melbourne / Sydney / Brisbane or Digital Audition; priority for RAD / IDTA / BBO / Cecchetti Advanced 1 or BAL Intermediate)',
    ],
    applicationPlatform: 'New Zealand School of Dance Four-Stage Online Audition Application (nzschoolofdance.ac.nz/how-to-apply)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.nzschoolofdance.ac.nz/school',
    descriptionEn:
      'New Zealand School of Dance is a specialist school in Wellington, New Zealand, established in 1967.',
    courses: [],
    instructionNote: {
      text: 'Established in 1967 at Te Whaea: National Dance and Drama Centre in Newtown, Wellington and serving as the official school to the Royal New Zealand Ballet and The New Zealand Dance Company, NZSD delivers full-time English-medium NZQF Level 6 and Level 7 qualifications in classical ballet and contemporary dance.',
      sourceUrl: 'https://www.nzschoolofdance.ac.nz/study-full-time',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'The New Zealand Diploma in Dance (Level 6 — Two-Year Classical Ballet & Contemporary Dance)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nzschoolofdance.ac.nz/courses/level-6-diploma-in-dance',
      },
      {
        name: 'The New Zealand School of Dance Diploma in Dance Performance (Level 7 — Third-Year Company Secondments & Choreography)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nzschoolofdance.ac.nz/study-full-time',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Students from New Zealand, Australia, Niue, the Cook Islands, and Tokelau (domestic classification) complete NZSD’s four-stage online application with Medical, Orthopaedic, and Declaration PDFs, specification photographs, and an in-person audition in Wellington or Australia (or digital audition where eligible).',
        sourceUrl: 'https://www.nzschoolofdance.ac.nz/how-to-apply',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants complete at least New Zealand Year 11 equivalent schooling, upload a Digital Audition alongside required medical/orthopaedic/declaration forms and photographs via nzschoolofdance.ac.nz/how-to-apply, and obtain an Immigration New Zealand Student Visa and insurance upon acceptance.',
        sourceUrl: 'https://www.nzschoolofdance.ac.nz/study-full-time',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.nzschoolofdance.ac.nz/school',
        label: 'About the School (Established 1967; RNZB & NZDC Official School) — New Zealand School of Dance',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/about',
        label: 'Governance, Faculty & Entry Age/Qualification Overview — New Zealand School of Dance',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/study-full-time',
        label: 'Full-Time Level 6 & Level 7 Dance Diplomas and International Student Rules — New Zealand School of Dance',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/courses/level-6-diploma-in-dance',
        label: 'New Zealand Diploma in Dance (Level 6) — New Zealand School of Dance',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.nzschoolofdance.ac.nz/how-to-apply',
        label: 'Four-Stage Application, Audition Venues, Digital Auditions & Audition Fees — New Zealand School of Dance',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── CANADA (2 -> unlocks Kingston, Ontario) ───────────────────
  {
    id: 'royal-military-college-of-canada',
    slug: 'royal-military-college-of-canada',
    nameEn: 'Royal Military College of Canada',
    type: 'public-university',
    category: 'public-research-university',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Kingston',
    admissionExams: [
      'Canadian Armed Forces (CAF) ROTP Recruiting & Academic Selection (undergraduate cadet degrees)',
      'Official English or French Language Proficiency Test Results (Graduate Studies applicants educated outside English/French)',
    ],
    applicationPlatform:
      'Canadian Armed Forces Recruiting (ROTP undergraduate cadet entry) & RMC Registrar / Division of Graduate Studies Portal (rmc-cmr.ca)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
    descriptionEn:
      'Royal Military College of Canada is a public research university in Kingston, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'Canada’s federal degree-granting military university in Kingston, Ontario, RMC delivers bilingual (English and French) undergraduate degrees in Social Sciences and Humanities, Engineering, and Science for Canadian Armed Forces officer cadets and eligible CAF/federal personnel, plus Master’s and Doctoral degrees through the Division of Graduate Studies (established 1959) open to both CAF officers and civilian students.',
      sourceUrl: 'https://www.rmc-cmr.ca/en/registrars-office/admissions',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Faculty of Social Sciences and Humanities',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
      },
      {
        name: 'Department of Mathematics and Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
      },
      {
        name: 'Department of Management (MBA & MPA Programmes)',
        specialization: 'business',
        sourceUrl: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
      },
      {
        name: 'Division of Graduate Studies and Research',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Canadian high school and post-secondary candidates apply to undergraduate cadet Honours and Major degrees through the Canadian Armed Forces Regular Officer Training Plan (ROTP), while serving CAF members, spouses of Regular Force members, and eligible federal employees apply to non-cadet pathways through RMC Online.',
        sourceUrl: 'https://www.rmc-cmr.ca/en/registrars-office/admissions',
        readOn: '2026-12-07',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Canadian Armed Forces officers and civilian graduates holding a recognised university degree apply directly to RMC’s Division of Graduate Studies for Master’s, PhD, graduate diploma, and graduate certificate programmes.',
        sourceUrl: 'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Undergraduate cadet entry via ROTP requires Canadian Armed Forces enrolment eligibility; prospective non-CAF or international applicants targeting civilian-eligible graduate programmes in the Division of Graduate Studies must confirm programme eligibility, official English or French language test requirements, and IRCC study-permit rules directly with the RMC Registrar before applying.',
        sourceUrl: 'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.rmc-cmr.ca/en/academic-wing/faculties-departments-and-programmes',
        label: 'Faculties, Departments, and Programmes — Royal Military College of Canada',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.rmc-cmr.ca/en/academic-wing/academic-programmes',
        label: 'Undergraduate & Graduate Studies Calendars 2026–2027 — Royal Military College of Canada',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.rmc-cmr.ca/en/registrars-office/admissions',
        label: 'Undergraduate ROTP, RMC Online & CAF/Civilian Eligibility Rules — Royal Military College of Canada',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies',
        label: 'Admission to Graduate Studies & Language Proficiency Rules — Royal Military College of Canada',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'st-lawrence-college',
    slug: 'st-lawrence-college',
    nameEn: 'St. Lawrence College',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Kingston',
    admissionExams: [
      'IELTS (Academic 6.0 min 5.5 for diplomas; 6.5 min 6.0 for degrees & graduate certificates)',
      'TOEFL iBT (or Home Edition: 78 / 4 for diplomas; 83 / 4.5 for degrees & graduate certificates)',
      'PTE Academic (55 for diplomas; 60 for degrees & graduate certificates)',
      'CAEL (overall 60, in-person or online)',
      'Duolingo English Test (110 for diplomas, 120 for degrees/grad certs — international applicants from India ineligible per SLC policy)',
      'SLC Domestic ACCUPLACER English Assessment (domestic applicants without ENG4C/ENG4U)',
    ],
    applicationPlatform:
      'Ontario College Application Service (ontariocolleges.ca, college code SLAW) for domestic applicants; SLC OCAS International Application Service (IAS) portal for international applicants',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.stlawrencecollege.ca/about/history-of-st-lawrence-college',
    descriptionEn: 'St. Lawrence College is a community college in Kingston, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'An Ontario public College of Applied Arts and Technology headquartered at 100 Portsmouth Avenue in Kingston with regional campuses in Brockville and Cornwall, St. Lawrence College teaches English-medium certificates, Ontario diplomas and advanced diplomas, Honours Bachelor’s degrees (including BScN), skilled trades apprenticeships, and Ontario graduate certificates.',
      sourceUrl: 'https://www.stlawrencecollege.ca/about/contact-us',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Business',
        specialization: 'business',
        sourceUrl: 'https://www.stlawrencecollege.ca/programs',
      },
      {
        name: 'Community and Social Services and Public Safety',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.stlawrencecollege.ca/programs',
      },
      {
        name: 'Health Sciences and Veterinary',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.stlawrencecollege.ca/programs',
      },
      {
        name: 'Science & Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.stlawrencecollege.ca/programs',
      },
      {
        name: 'Skilled Trades and Apprenticeships',
        specialization: 'engineering',
        sourceUrl: 'https://www.stlawrencecollege.ca/programs',
      },
      {
        name: 'Graduate Certificates',
        specialization: 'education',
        sourceUrl: 'https://www.stlawrencecollege.ca/programs',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Canadian citizens and permanent residents apply through the Ontario College Application Service (ontariocolleges.ca, college code SLAW) with Ontario Secondary School Diploma (ENG4C/ENG4U and subject prerequisites) or mature/post-secondary transcripts.',
        sourceUrl: 'https://www.stlawrencecollege.ca/apply/admission-requirements',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants create an account on the SLC OCAS International Application Service (IAS) portal, upload passport, certified transcripts/diplomas, and <= 2-year English proficiency scores (noting SLC’s country-specific exclusions on Duolingo, EIKEN, MET, and Cambridge for applicants from India; CELPIP not accepted), pay the CAD 100 Flywire fee, and secure an LOA for IRCC study-permit filing.',
        sourceUrl: 'https://www.stlawrencecollege.ca/services/international/how-to-apply',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.stlawrencecollege.ca/about/history-of-st-lawrence-college',
        label: 'History & Areas of Study — St. Lawrence College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.stlawrencecollege.ca/about/contact-us',
        label: 'Kingston (100 Portsmouth Avenue), Brockville & Cornwall Campuses — St. Lawrence College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.stlawrencecollege.ca/programs',
        label: 'Academic Programs & Credential Types — St. Lawrence College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.stlawrencecollege.ca/apply/admission-requirements',
        label: 'Domestic Admission Requirements (OCAS ontariocolleges.ca SLAW) — St. Lawrence College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.stlawrencecollege.ca/services/international/how-to-apply',
        label: 'International Application Steps (IAS Portal, CAD 100 Flywire Fee & LOA) — St. Lawrence College',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.stlawrencecollege.ca/services/international/proof-of-english-proficiency',
        label: 'Approved English Proficiency Tests, Scores & Country-Specific Rules — St. Lawrence College',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (2 -> unlocks Osaka, Japan) ───────────────────
  {
    id: 'osaka-university-of-economics',
    slug: 'osaka-university-of-economics',
    nameEn: 'Osaka University of Economics',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Osaka',
    established: 1932,
    admissionExams: [
      'Common Test for University Admissions & OUE General Entrance Examination (A/B/C/D schedules via UCARO)',
      'EJU (Japanese subject test + OUE document & oral screening for International Student Entrance Examination)',
    ],
    applicationPlatform:
      'UCARO Online Application Portal (OUE General Entrance Examinations) & OUE Admissions Office / Graduate Web Application (osaka-ue.ac.jp/entrance/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
    descriptionEn:
      'Osaka University of Economics is a private university in Osaka, Japan, established in 1932.',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to Naniwa Higher Commercial School in 1932 and chartered under its current name in 1949 at Osumi Campus (2-2-8 Osumi, Higashiyodogawa-ku, Osaka) with a working-professional satellite campus in Kitahama, Osaka University of Economics delivers Japanese-medium undergraduate degrees across five faculties and postgraduate programmes across four graduate schools.',
      sourceUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Faculty of Economics and Graduate School of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
      },
      {
        name: 'Faculty of Business Administration and Graduate School of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
      },
      {
        name: 'Faculty of Information Technology and Social Sciences and Graduate School of Business Information System',
        specialization: 'computing',
        sourceUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
      },
      {
        name: 'Faculty of Human Sciences and Graduate School of Human Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
      },
      {
        name: 'Faculty of International Co-Creativity and Innovation',
        specialization: 'business',
        sourceUrl: 'https://www.osaka-ue.ac.jp/english/history_data.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Japanese applicants apply for undergraduate admission through UCARO across General Selection (A/B/D schedules and Common Test C schedule), school recommendation, and AO pathways, and apply online or by post for autumn and spring graduate school intakes.',
        sourceUrl: 'https://www.osaka-ue.ac.jp/entrance/admissions/ippan/ippanabcd.html',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International undergraduate applicants sit the JASSO EJU Japanese subject test (June or November session) and complete OUE’s two-stage International Student Entrance Examination (document screening and oral examination), while international master’s applicants apply under the Foreign Student Graduate Entrance Examination.',
        sourceUrl: 'https://www.osaka-ue.ac.jp/english/support.html',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.osaka-ue.ac.jp/english/history_data.html',
        label: 'History and Data (1932 Predecessor, 1949 Charter & Five Faculties) — Osaka University of Economics',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/english/graduateschools.html',
        label: 'Four Graduate Schools — Osaka University of Economics',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/english/support.html',
        label: 'International Student Support & EJU International Entrance Examination — Osaka University of Economics',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/english/access_en.html',
        label: 'Osumi, Kitahama & Settsu Campuses — Osaka University of Economics',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/entrance/admissions/ippan/ippanabcd.html',
        label: 'Undergraduate General Selection (A/B/C Common Test/D Schedules & UCARO) — Osaka University of Economics',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/entrance/admissions/other/ryugaku.html',
        label: 'International Student Entrance Examination Schedule — Osaka University of Economics',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.osaka-ue.ac.jp/education/graduate/entranceexamination.html',
        label: 'Graduate School Entrance Examination Overview — Osaka University of Economics',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'osaka-seikei-university',
    slug: 'osaka-seikei-university',
    nameEn: 'Osaka Seikei University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Osaka',
    admissionExams: [
      'Common Test for University Admissions & Osaka Seikei General Entrance Exam (2-to-5-subject schedules)',
      'EJU (Japanese Reading + Listening/Listening-Reading 220+ for Special International Student Exam)',
      'JLPT (N2 or higher — or JPT 525+ / J.TEST A–C 600+ — for Special International Student Exam)',
      'IB (International Baccalaureate — MEXT-designated qualification route)',
    ],
    applicationPlatform: 'Post@net Online Registration via Osaka Seikei Admissions Navi (osaka-seikei-nyushi.jp/nyushi-university/)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://univ.osaka-seikei.jp/en/about/',
    descriptionEn: 'Osaka Seikei University is a private university in Osaka, Japan.',
    courses: [],
    instructionNote: {
      text: 'Operated by Osaka Seikei Gakuen (founded in 1933) across its Aikawa and Ekimae campuses in Higashiyodogawa-ku, Osaka (533-0007), Osaka Seikei University teaches Japanese-medium bachelor’s degrees across seven faculties alongside its Graduate School.',
      sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Faculty of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      },
      {
        name: 'Faculty of Management and Faculty of Global Tourism & Management',
        specialization: 'business',
        sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      },
      {
        name: 'Faculty of Education and Osaka Seikei University Graduate School',
        specialization: 'education',
        sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      },
      {
        name: 'Faculty of Arts',
        specialization: 'architecture-design',
        sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      },
      {
        name: 'Faculty of Data Science',
        specialization: 'computing',
        sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      },
      {
        name: 'Faculty of Nursing Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://univ.osaka-seikei.jp/en/faculties/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Japanese applicants register online via Post@net on the Osaka Seikei Admissions Navi portal for Comprehensive (AO), Recommendation, General Entrance, Common Test (2-to-5-subject), 3rd-year transfer, and Graduate School examinations.',
        sourceUrl: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/kyotsu/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Non-Japanese applicants holding Student residence status and 12-year foreign schooling (or IB) apply via Post@net under the Special Entrance Examination for International Students (JPY 35,000 fee), documenting EJU Japanese 220+, JLPT N2+, JPT 525+, or J.TEST 600+ and completing Japanese reading/interview (plus portfolio interview for Arts).',
        sourceUrl: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://univ.osaka-seikei.jp/en/about/',
        label: 'About Us & Educational Philosophy (Osaka Seikei Gakuen Founded 1933) — Osaka Seikei University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://univ.osaka-seikei.jp/en/faculties/',
        label: 'Seven Undergraduate Faculties & Graduate School (Higashiyodogawa-ku, Osaka) — Osaka Seikei University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://univ.osaka-seikei.jp/examinee/',
        label: 'Prospective Students & Aikawa / Ekimae Campus Information — Osaka Seikei University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/index.html',
        label: '2027 Admissions Categories & Guidelines — Osaka Seikei University Admissions Navi',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/kyotsu/',
        label: 'Common Test Entrance Examination (2-to-5-Subject Schedules) — Osaka Seikei University',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://osaka-seikei-nyushi.jp/nyushi-university/exam/bosyu/admission/toku_shihi/',
        label: 'Special Entrance Examination for International Students (EJU / JLPT N2 / JPT / J.TEST) — Osaka Seikei University',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── INDIA (1 -> unlocks Gangtok, Sikkim) ───────────────────
  {
    id: 'icfai-university-sikkim',
    slug: 'icfai-university-sikkim',
    nameEn: 'The ICFAI University, Sikkim',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Sikkim',
    city: 'Gangtok',
    established: 2004,
    admissionExams: [
      'CLAT (weightage for 5-year BBA-LL.B Hons., BA-LL.B Hons. & 3-year LL.B)',
      'ILSAT / Law Admission Score (weightage for Faculty of Law programmes)',
      'MAT (added advantage alongside ATMA for MBA admission)',
    ],
    applicationPlatform: 'ICFAI University Sikkim Direct Application & Fee Portal (iusikkim.edu.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.iusikkim.edu.in/aboutus/about-university',
    descriptionEn:
      'The ICFAI University, Sikkim is a private university in Gangtok, Sikkim, India, established in 2004.',
    courses: [],
    instructionNote: {
      text: 'Established under The ICFAI University, Sikkim Act 2004 (Act 9 of 2004), recognised under UGC Act Sections 2(f) and 22, and approved by the Bar Council of India for Law programmes at its Ranka Road campus in Lower Sichey, Gangtok (737101), the university delivers English-medium 3- and 4-year NEP undergraduate degrees, integrated law degrees, master’s programmes, and PhD research.',
      sourceUrl: 'https://www.iusikkim.edu.in/aboutus/recognitions-accreditations',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Faculty of Management & Commerce',
        specialization: 'business',
        sourceUrl: 'https://www.iusikkim.edu.in/aboutus/about-university',
      },
      {
        name: 'Faculty of Science & Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.iusikkim.edu.in/aboutus/about-university',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.iusikkim.edu.in/aboutus/about-university',
      },
      {
        name: 'Faculty of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iusikkim.edu.in/aboutus/about-university',
      },
      {
        name: 'Faculty of Hotel & Tourism Management',
        specialization: 'business',
        sourceUrl: 'https://www.iusikkim.edu.in/aboutus/about-university',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian applicants (under Sikkim Government Quota, Domicile categories covering North East states/West Bengal/Bihar/Jharkhand, and Non-Domicile seats) apply via iusikkim.edu.in with 10+2 or bachelor’s marksheets, optional CLAT/ILSAT weightage for Law or MAT/ATMA scores for MBA, and original-document scrutiny at Gangtok.',
        sourceUrl: 'https://www.iusikkim.edu.in/admissions/fee-structure',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants from Bhutan and Nepal (eligible under ICFAI Sikkim’s published Domicile fee schedule) and other international students apply through the ICFAI University Sikkim admissions office with recognised secondary or degree equivalence and applicable Indian student visa / FRRO formalities.',
        sourceUrl: 'https://www.iusikkim.edu.in/admissions/fee-structure',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.iusikkim.edu.in/aboutus/about-university',
        label: 'About The ICFAI University, Sikkim (Act 2004, Five Faculties & BCI Approval) — IU Sikkim',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.iusikkim.edu.in/aboutus/recognitions-accreditations',
        label: 'UGC Section 2(f) & 22, BCI, AICTE, AIU & ACU Recognitions — The ICFAI University, Sikkim',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.iusikkim.edu.in/contact-us',
        label: 'Campus Address (Ranka Road, Lower Sichey, Gangtok, Sikkim 737101) — The ICFAI University, Sikkim',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.iusikkim.edu.in/programs/ugprograms/bba',
        label: 'NEP 3-Year & 4-Year Honours / Research Undergraduate Framework (BBA) — The ICFAI University, Sikkim',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.iusikkim.edu.in/programs/ugprograms/bba-llb-hons',
        label: '5-Year BBA-LL.B (Hons.) Eligibility & CLAT / ILSAT Weightage — The ICFAI University, Sikkim',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
      {
        url: 'https://www.iusikkim.edu.in/admissions/admission-calendar',
        label: 'Admissions Calendar & Faculty Document Scrutiny Schedule — The ICFAI University, Sikkim',
        readOn: '2026-12-07',
        section: 'admission-planning',
      },
      {
        url: 'https://www.iusikkim.edu.in/admissions/fee-structure',
        label: 'Programme Eligibility, MAT/ATMA Advantage & Non-Domicile / Domicile / Govt. Quota Fee Structure — IU Sikkim',
        readOn: '2026-12-07',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-07',
  },
];
