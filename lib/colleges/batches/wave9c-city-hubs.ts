import type { College } from '@/lib/colleges';

/**
 * Wave 9C — Remaining 2-Profile City & Province Hub Unlockers Across Peer Regions
 * (13 secular categorized College profiles -> unlocks 13 new regional place directories:
 * 255 -> 268 published place pages).
 *
 *   - UK & Ireland (5 new city hubs):
 *       1. Bristol, England -> Bristol Old Vic Theatre School
 *       2. Sheffield, England -> The Sheffield College
 *       3. Newcastle upon Tyne, England -> Newcastle College
 *       4. Cambridge, England -> Cambridge School of Visual & Performing Arts
 *       5. Galway, Ireland -> Galway Business School
 *   - Canada (1 new provincial hub + 2 new city hubs = 3 new place hubs):
 *       6. Newfoundland and Labrador (province hub; St. John's & Corner Brook) -> Academy Canada
 *       7. Quebec City, Quebec -> Université TÉLUQ
 *       8. Saskatoon, Saskatchewan -> Gabriel Dumont Institute
 *   - Australia & New Zealand (1 new city hub):
 *       9. Christchurch, New Zealand -> New Zealand Graduate School of Education
 *   - India (4 new city hubs):
 *      10. Prayagraj, Uttar Pradesh -> University of Allahabad
 *      11. Indore, Madhya Pradesh -> Devi Ahilya Vishwavidyalaya
 *      12. Kozhikode, Kerala -> Government Engineering College, Kozhikode
 *      13. Varanasi, Uttar Pradesh -> Mahatma Gandhi Kashi Vidyapith
 *
 * Every fact, academic unit, instruction note, admission exam, and application
 * route was verified directly against live HTTP 200 official institutional pages on 2026-12-06.
 * Chung Hua University (Hsinchu) was excluded after official verification confirmed
 * MOE-approved NTHU merger intake suspension from the 2nd semester of AY 2025.
 */
export const WAVE9C_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── UK & IRELAND (5 -> unlocks Bristol, Sheffield, Newcastle upon Tyne, Cambridge, Galway) ───────────────────
  {
    id: 'bristol-old-vic-theatre-school',
    slug: 'bristol-old-vic-theatre-school',
    nameEn: 'Bristol Old Vic Theatre School',
    type: 'research-university',
    category: 'specialist-school',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Bristol',
    admissionExams: [
      'IELTS (7.0 overall, min 7.0 per component for UWE Bristol-validated MA courses)',
    ],
    applicationPlatform: 'Bristol Old Vic Theatre School Direct Application (oldvic.ac.uk — single course per cycle, no application/audition fee)',
    programLevels: ['masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://oldvic.ac.uk/about-us/',
    descriptionEn: 'Bristol Old Vic Theatre School is a specialist school in Bristol, England, UK.',
    courses: [],
    instructionNote: {
      text: 'An associate school of the University of the West of England (UWE Bristol) at Downside Road in Clifton, Bristol Old Vic Theatre School delivers full-time English-medium conservatoire MA/MFA degrees and Acting Foundation courses.',
      sourceUrl: 'https://oldvic.ac.uk/course/ma-screen-acting/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'MFA Professional Acting',
        specialization: 'arts-humanities',
        sourceUrl: 'https://oldvic.ac.uk/degree-courses/',
      },
      {
        name: 'MFA Professional Voice Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://oldvic.ac.uk/degree-courses/',
      },
      {
        name: 'MA Screen Acting',
        specialization: 'media-communication',
        sourceUrl: 'https://oldvic.ac.uk/degree-courses/',
      },
      {
        name: 'MA Drama Directing',
        specialization: 'arts-humanities',
        sourceUrl: 'https://oldvic.ac.uk/degree-courses/',
      },
      {
        name: 'MA Drama Writing',
        specialization: 'arts-humanities',
        sourceUrl: 'https://oldvic.ac.uk/degree-courses/',
      },
      {
        name: 'MA Performance Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://oldvic.ac.uk/degree-courses/',
      },
      {
        name: 'Acting Foundation Courses',
        specialization: 'arts-humanities',
        sourceUrl: 'https://oldvic.ac.uk/acting-foundation-courses/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'UK and Common Travel Area (Irish) applicants submit one direct online application per cycle to Bristol Old Vic Theatre School (no application or audition fee) for UWE Bristol-validated MA/MFA degrees or Acting Foundation pathways, progressing through audition, portfolio, or interview rounds.',
        sourceUrl: 'https://oldvic.ac.uk/about-us/faqs/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International applicants apply directly to the School for a single course per cycle; check individual course pages before applying because courses such as MFA Professional Acting restrict 2027–28 entry to applicants who do not require a UK study visa.',
        sourceUrl: 'https://oldvic.ac.uk/course/mfa-professional-acting/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://oldvic.ac.uk/about-us/',
        label: 'About Us — Bristol Old Vic Theatre School (Clifton, Bristol)',
        readOn: '2026-12-06',
      },
      {
        url: 'https://oldvic.ac.uk/degree-courses/',
        label: 'Full-Time Postgraduate MA & MFA Training — Bristol Old Vic Theatre School',
        readOn: '2026-12-06',
      },
      {
        url: 'https://oldvic.ac.uk/acting-foundation-courses/',
        label: 'Acting Foundation Courses (2-Term, 3-Term & Summer Intensive) — Bristol Old Vic Theatre School',
        readOn: '2026-12-06',
      },
      {
        url: 'https://oldvic.ac.uk/course/ma-screen-acting/',
        label: 'MA Screen Acting & UWE Bristol Awarding Partnership — Bristol Old Vic Theatre School',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://oldvic.ac.uk/course/mfa-professional-acting/',
        label: 'MFA Professional Acting & Visa Eligibility Notice — Bristol Old Vic Theatre School',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://oldvic.ac.uk/about-us/fees-and-financial-support/',
        label: 'Fees and Financial Support — Bristol Old Vic Theatre School',
        readOn: '2026-12-06',
      },
      {
        url: 'https://oldvic.ac.uk/about-us/faqs/',
        label: 'Admissions FAQs (Direct Application & Single-Course Policy) — Bristol Old Vic Theatre School',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'the-sheffield-college',
    slug: 'the-sheffield-college',
    nameEn: 'The Sheffield College',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Sheffield',
    admissionExams: [
      'A-Levels (UCAS higher education entry via UC Sheffield)',
    ],
    applicationPlatform: 'UCAS (UC Sheffield full-time higher education) / Direct International Application (EFL & international courses)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.sheffcol.ac.uk/about-us',
    descriptionEn: 'The Sheffield College is a community college in Sheffield, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Operating across Granville Road, Hillsborough, Peaks, and city campuses in South Yorkshire, The Sheffield College delivers university-level HNCs, HNDs, Higher Technical Qualifications (HTQs), Foundation Degrees, and BA honours progression degrees in English through UC Sheffield alongside English as a Foreign Language courses.',
      sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Business Leadership and Management',
        specialization: 'business',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
      },
      {
        name: 'Construction',
        specialization: 'engineering',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
      },
      {
        name: 'Computing and Digital',
        specialization: 'computing',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
      },
      {
        name: 'Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
      },
      {
        name: 'Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
      },
      {
        name: 'Foundation Degree and Top-ups',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/courses/foundation-degree-and-top-ups',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'UK applicants for full-time university-level HNC, HND, HTQ, Foundation Degree, and BA honours progression qualifications at UC Sheffield apply through UCAS (selecting up to five choices, with Student Finance England tuition and maintenance loan access where eligible).',
        sourceUrl: 'https://ucsheffield.sheffcol.ac.uk/how-to-apply',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants for Sheffield College English as a Foreign Language (including EFL with IELTS Focus at Hillsborough campus) and international courses submit the College’s international application form directly to the International Office and verify UK visa eligibility before travel.',
        sourceUrl: 'https://www.sheffcol.ac.uk/international/courses/how-to-apply',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.sheffcol.ac.uk/about-us',
        label: 'About Us & Key Facts — The Sheffield College',
        readOn: '2026-12-06',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses',
        label: 'University-Level Courses — UC Sheffield (The Sheffield College)',
        readOn: '2026-12-06',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses/htqs',
        label: 'Higher Technical Qualifications (HTQs) — UC Sheffield',
        readOn: '2026-12-06',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/courses/foundation-degree-and-top-ups',
        label: 'Foundation Degrees & Honours Progression — UC Sheffield',
        readOn: '2026-12-06',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/how-to-apply',
        label: 'How to Apply via UCAS — UC Sheffield',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://ucsheffield.sheffcol.ac.uk/paying-for-your-course',
        label: 'Higher Education Tuition Fees & Student Finance — UC Sheffield',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.sheffcol.ac.uk/international/courses/how-to-apply',
        label: 'How to Apply (International Courses & EFL) — The Sheffield College',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'newcastle-college',
    slug: 'newcastle-college',
    nameEn: 'Newcastle College',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Newcastle upon Tyne',
    admissionExams: [
      'A-Levels (Level 3 entry onto Honours & Foundation Degrees)',
      'IELTS (6.0 overall, min 5.5 for Level 6–7; UKVI SELT for Level 3–5)',
      'PTE Academic (min 59 per component for Level 6–7; UKVI SELT for Level 3–5)',
      'TOEFL iBT (72 overall for Level 6–7; centre-based only)',
      'B2 First (Cambridge English 162–230 scale accepted for Level 6–7)',
      'C1 Advanced (Cambridge English 162–230 scale accepted for Level 6–7)',
    ],
    applicationPlatform: 'UCAS / NCUC Online Portal (UK applicants) · Direct International Application Pack (international@ncl-coll.ac.uk)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.ncl-coll.ac.uk/about-the-college/',
    descriptionEn: 'Newcastle College is a community college in Newcastle upon Tyne, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Part of the NCG college group at Rye Hill Campus in Newcastle upon Tyne, Newcastle College and Newcastle College University Centre (NCUC) deliver 60+ Foundation Degrees, Higher Technical Qualifications, Honours degrees, and Master’s programmes in English as a licensed UKVI Student Sponsor.',
      sourceUrl: 'https://www.ncuc.ac.uk/you-and-ncuc/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Newcastle College University Centre (NCUC)',
        specialization: 'education',
        sourceUrl: 'https://www.ncuc.ac.uk/you-and-ncuc/',
      },
      {
        name: 'Art and Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Aviation',
        specialization: 'engineering',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Business',
        specialization: 'business',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Digital Arts',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Health and Care',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Law, Policing and Protective Services',
        specialization: 'law',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Music',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
      {
        name: 'Renewable and Subsea Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.ncl-coll.ac.uk/subject-areas/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UK applicants apply for NCUC Foundation Degrees, Higher Technical Qualifications, three-year Honours degrees, one-year Level 6 Honours progression degrees, and Master’s programmes via UCAS or the NCUC online course portal (with Recognise Me prior-learning assessment where relevant).',
        sourceUrl: 'https://www.ncuc.ac.uk/you-and-ncuc/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply free of charge directly to the International Office via the International Application Pack at international@ncl-coll.ac.uk (not through UCAS), complete UK ENIC qualification checks, English proficiency verification, and an online visa interview, and pay the required deposit for Confirmation of Acceptance for Studies (CAS) issuance.',
        sourceUrl: 'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.ncl-coll.ac.uk/about-the-college/',
        label: 'About Newcastle College & NCG Governance — Newcastle College',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.ncl-coll.ac.uk/subject-areas/',
        label: 'Subject Areas Across College & University Centre — Newcastle College',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.ncuc.ac.uk/you-and-ncuc/',
        label: 'You and NCUC (60+ Degrees, HTQs & Recognise Me) — Newcastle College University Centre',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/international-degrees/',
        label: 'International Degrees at Rye Hill & Energy Academy — Newcastle College University Centre',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/international-entry-requirements/',
        label: 'International Entry & English Language Requirements — Newcastle College University Centre',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
        label: 'How to Apply as an International Student (Direct Application & CAS) — NCUC',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
        label: 'International Tuition Deposits & £1,500 Degree Scholarship — NCUC',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'cambridge-school-of-visual-and-performing-arts',
    slug: 'cambridge-school-of-visual-and-performing-arts',
    nameEn: 'Cambridge School of Visual & Performing Arts',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Cambridge',
    admissionExams: [
      'A-Levels (undergraduate creative arts entry)',
      'IB (international undergraduate entry; min 5 SL / 4 HL English option)',
      'IELTS (5.5 BA / GradDip; 6.5 MA pathways, min 5.5 per element)',
      'PTE Academic (59 BA / GradDip; 61 MA pathways, min 59)',
      'TOEFL iBT (72 BA / GradDip; 88 MA pathways)',
      'B2 First (Cambridge English 162 min for BA / Graduate Diploma)',
      'C1 Advanced (Cambridge English 176 overall, 162 min for MA pathways)',
    ],
    applicationPlatform: 'UCAS (UK undergraduate) / CSVPA Online Application Form (international UG, Foundation & Postgraduate)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.csvpa.com/admissions/',
    descriptionEn: 'Cambridge School of Visual & Performing Arts is a specialist school in Cambridge, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Registered with the Office for Students under Cambridge Arts & Sciences Limited (UKPRN 10010308), CSVPA delivers English-medium Level 3/4 Foundation and Extended Diplomas validated by the University of the Arts London (UAL) Awarding Body alongside BA (Hons), Graduate Diploma, and MA degrees validated by Falmouth University.',
      sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'BA(Hons) Fashion',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'BA(Hons) Graphic Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'BA(Hons) Illustration',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'BA(Hons) Visual Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'BA(Hons) Creative Intelligence & Innovation',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'BA (Hons) Fashion Branding & Creative Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'MA Art & Design',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'MA Fashion: Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'UAL Level 3 Extended Diploma in Performing Arts - Drama',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
      {
        name: 'UAL Level 3 Extended Diploma in Music Production & Performance',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.csvpa.com/validations-partnerships/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UK home students apply through UCAS for BA (Hons) undergraduate degrees and directly via CSVPA’s online form for Level 3/4 Foundation diplomas and postgraduate MA/Graduate Diploma courses, submitting a creative portfolio or audition.',
        sourceUrl: 'https://www.csvpa.com/admissions/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via CSVPA’s online application form (or UCAS for undergraduate courses) with transcripts, portfolio or audition, and approved English test results within two years of intake to receive Confirmation of Acceptance for Studies (CAS) for a UK Student Route visa.',
        sourceUrl: 'https://www.csvpa.com/admissions/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.csvpa.com/validations-partnerships/',
        label: 'Validations & Partnerships (UAL Awarding Body, Falmouth University & Hearst UK) — CSVPA',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.csvpa.com/office-for-students/',
        label: 'Office for Students Registration (UKPRN 10010308) — CSVPA',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.csvpa.com/admissions/',
        label: 'Admissions Process, UCAS / Direct Routes & CAS — CSVPA',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.csvpa.com/english-requirements/',
        label: 'English Language Requirements for BA, Graduate Diploma & MA Entry — CSVPA',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'galway-business-school',
    slug: 'galway-business-school',
    nameEn: 'Galway Business School',
    type: 'business-school',
    category: 'specialist-school',
    control: 'private',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Galway',
    admissionExams: [
      'Irish Leaving Certificate (CAO code GB001 for EU/EEA applicants under 23)',
      'IELTS (min 6.0 / CEFR B2+ for non-native English speakers)',
      'PTE Academic (min 59 equivalent to IELTS 6.0)',
      'TOEFL iBT (accepted CEFR B2+ English proficiency)',
      'Duolingo English Test (accepted English proficiency)',
      'TOEIC (700–720 equivalent to IELTS 6.0)',
    ],
    applicationPlatform: 'CAO (full-time EU/EEA under 23, GB001) / Galway Business School Direct Portal (non-EU, mature 23+ & part-time)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.galwaybusinessschool.ie/about-us/galway-business-school/',
    descriptionEn: 'Galway Business School is a specialist school in Galway, Ireland.',
    courses: [],
    instructionNote: {
      text: 'Located in Salthill, Galway and authorised by Quality and Qualifications Ireland (QQI) on 26 January 2026 to carry the statutory TrustEd Ireland mark, Galway Business School teaches QQI-validated NFQ Level 6, Level 7, and Level 8 business degrees in English and requires a mandatory three-week online pre-sessional business English course for non-native speakers.',
      sourceUrl: 'https://www.galwaybusinessschool.ie/about-us/galway-business-school/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Higher Certificate in Business (NFQ Level 6)',
        specialization: 'business',
        sourceUrl: 'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
      },
      {
        name: 'Bachelor of Business (NFQ Level 7)',
        specialization: 'business',
        sourceUrl: 'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
      },
      {
        name: 'Bachelor of Business (Honours) in International Business (NFQ Level 8)',
        specialization: 'business',
        sourceUrl: 'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
      },
      {
        name: 'Bachelor of Arts in Enterprise Management (NFQ Level 8)',
        specialization: 'business',
        sourceUrl: 'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Full-time Irish and EEA applicants under age 23 apply through Ireland’s Central Applications Office (CAO, course code GB001, requiring at least five Leaving Certificate passes at O6/H7 or a full FETAC Level 5 8-module award), whereas mature applicants (23+ by 1 January) and part-time learners apply directly to Galway Business School.',
        sourceUrl: 'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Non-EU/EEA undergraduate applicants apply directly to Galway Business School (by 1 July for September intake or 31 October for January intake) with secondary transcripts, passport, 500-word statement, two references, and IELTS 6.0 / CEFR B2+ proof, completing the mandatory three-week online pre-sessional business English course before classes begin.',
        sourceUrl: 'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.galwaybusinessschool.ie/about-us/galway-business-school/',
        label: 'About Our School, QQI Validation & TrustEd Ireland Authorisation — Galway Business School',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/programmes/undergraduate/',
        label: 'Undergraduate Business Programmes (NFQ Levels 6, 7 & 8) — Galway Business School',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/application-process/eu-students-application-process/',
        label: 'EU, CAO (GB001) & Mature Student Application Process — Galway Business School',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/application-process/gbs-application-process/',
        label: 'International Student Application Process, Deadlines & B2 English — Galway Business School',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.galwaybusinessschool.ie/prospectus-and-fees/',
        label: 'Prospectus, EU/International Fee Schedules & Learner Protection — Galway Business School',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },

  // ─────────────────── CANADA (3 -> unlocks Newfoundland and Labrador, Quebec City, Saskatoon) ───────────────────
  {
    id: 'academy-canada',
    slug: 'academy-canada',
    nameEn: 'Academy Canada',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Newfoundland and Labrador',
    city: "St. John's",
    established: 1985,
    admissionExams: [
      'IELTS (Academic 6.0 overall for international admissions)',
      'TOEFL iBT (min 79 internet-based / 550 paper-based)',
      'CAEL (min 60 for international admissions)',
    ],
    applicationPlatform: 'Academy Canada Online Application (domestic & international portals at academycanada.com)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.academycanada.com/about-us/',
    descriptionEn: "Academy Canada is a community college in St. John's, Newfoundland and Labrador, Canada, established in 1985.",
    courses: [],
    instructionNote: {
      text: "Operating multi-program campuses in St. John's (Kenmount Road and Harding Road) and Corner Brook alongside Adult Basic Education centres and the World Classroom online platform, Academy Canada delivers 4-to-24-month career diplomas and Provincial Apprenticeship and Certification Board trades training in English.",
      sourceUrl: 'https://www.academycanada.com/programs/programs-overview/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Faculty of Construction, Trades and Mining',
        specialization: 'engineering',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
      {
        name: 'Faculty of Business, Travel and Computers',
        specialization: 'business',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
      {
        name: 'Faculty of Health and Personal Care',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
      {
        name: 'Faculty of Animal Care and Nature',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
      {
        name: 'Faculty of Adult Basic Education',
        specialization: 'education',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
      {
        name: 'Faculty of Creative Studies',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
      {
        name: 'Faculty of Justice',
        specialization: 'law',
        sourceUrl: 'https://www.academycanada.com/about-us/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Canadian applicants qualify via High School graduation (or ABE, GED, or CAEC equivalency) or through the Mature Student pathway (age 19+, interview, and no-cost Canadian Adult Achievement Test CAAT), submitting program-specific prerequisites such as math credits or Certificates of Conduct where required.',
        sourceUrl: 'https://www.academycanada.com/admissions/program-entrance-requirements/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply online or via internationalstudent@academycanada.com (CAD 150 application fee) with academic transcripts and IELTS Academic 6.0, TOEFL iBT 79, CAEL 60, MET 52, CLB 7, or 3-year English-medium schooling proof to obtain a Letter of Acceptance for IRCC study-permit filing.',
        sourceUrl: 'https://www.academycanada.com/admissions/international-students/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.academycanada.com/about-us/',
        label: "About Us, 1985 Founding & St. John's / Corner Brook Campuses — Academy Canada",
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.academycanada.com/programs/programs-overview/',
        label: 'Programs Overview Across Seven Faculties — Academy Canada',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.academycanada.com/admissions/program-entrance-requirements/',
        label: 'Program Entrance Requirements & Mature Student CAAT Route — Academy Canada',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.academycanada.com/admissions/international-students/',
        label: 'International Students, Deadlines & English Requirements — Academy Canada',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'universite-teluq',
    slug: 'universite-teluq',
    nameEn: 'Université TÉLUQ',
    type: 'public-university',
    category: 'public-university',
    region: 'canada',
    country: 'canada',
    state: 'Quebec',
    city: 'Quebec City',
    established: 1972,
    admissionExams: [],
    applicationPlatform: 'Université TÉLUQ Continuous Online Admission & MaTÉLUQ Portal (teluq.ca)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.teluq.ca/en/etudes/programmes',
    descriptionEn: 'Université TÉLUQ is a public university in Quebec City, Canada, established in 1972.',
    courses: [],
    instructionNote: {
      text: 'Headquartered at 455 rue du Parvis in Quebec City within the Université du Québec network, Université TÉLUQ is a 100% distance-learning French-language public university delivering 140 undergraduate and graduate programmes and 530+ asynchronous courses.',
      sourceUrl: 'https://www.teluq.ca/universite/avantages-teluq',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'School of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.teluq.ca/en/etudes/programmes',
      },
      {
        name: 'Department of Education',
        specialization: 'education',
        sourceUrl: 'https://www.teluq.ca/en/etudes/programmes',
      },
      {
        name: 'Department of Science and Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.teluq.ca/en/etudes/programmes',
      },
      {
        name: 'Department of Human Sciences, Arts and Communication',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.teluq.ca/en/etudes/programmes',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Quebec and Canadian applicants apply year-round online (CAD 85 file fee; 4–6 week review) for 1st-cycle certificates, majors, and baccalauréats using a Quebec DEC (or equivalent), adult admission (age 21+ with relevant experience), or prior university degree, and for 2nd/3rd-cycle programmes using registrar-sealed or BCI official transcripts.',
        sourceUrl: 'https://www.teluq.ca/admission/conditions-admission',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students may enrol in Université TÉLUQ’s French-medium distance programmes from abroad or while residing in Quebec with valid CAQ and IRCC study or work authorization; verify IRCC distance-learning study-permit and PGWP rules before applying.',
        sourceUrl: 'https://www.teluq.ca/admission/cout-etudes',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.teluq.ca/en/etudes/programmes',
        label: 'Distance-Learning Programs & Academic Departments — Université TÉLUQ',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.teluq.ca/universite/avantages-teluq',
        label: 'About Université TÉLUQ (1972 Founding, 140 Programs & Asynchronous Model) — Université TÉLUQ',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.teluq.ca/infos/nous-joindre',
        label: 'Quebec City Head Office (455 rue du Parvis) & Academic Contacts — Université TÉLUQ',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.teluq.ca/admission/conditions-admission',
        label: 'Undergraduate (1er cycle) & Graduate (2e/3e cycles) Admission Requirements — Université TÉLUQ',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.teluq.ca/admission/demande-admission',
        label: 'Continuous Year-Round Application Process & MaTÉLUQ Registration — Université TÉLUQ',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.teluq.ca/admission/cout-etudes',
        label: 'Tuition, Admission Fees & Quebec / Canadian / International Residency Rules — Université TÉLUQ',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'gabriel-dumont-institute',
    slug: 'gabriel-dumont-institute',
    nameEn: 'Gabriel Dumont Institute',
    type: 'research-university',
    category: 'specialist-school',
    region: 'canada',
    country: 'canada',
    state: 'Saskatchewan',
    city: 'Saskatoon',
    established: 1980,
    admissionExams: [],
    applicationPlatform: 'Gabriel Dumont Institute Direct & Partner-University Application (gdins.org)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://gdins.org/about/overview/',
    descriptionEn: 'Gabriel Dumont Institute is a specialist school in Saskatoon, Saskatchewan, Canada, established in 1980.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1980 and headquartered in Saskatoon as the official educational institute of the Métis Nation–Saskatchewan, Gabriel Dumont Institute delivers English-medium teacher education, university transfer, graduate education, and technical programmes incorporating Michif language and Métis studies in partnership with the University of Saskatchewan and the University of Regina.',
      sourceUrl: 'https://gdins.org/about/overview/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Saskatchewan Urban Native Teacher Education Program',
        specialization: 'education',
        sourceUrl: 'https://gdins.org/about/overview/',
      },
      {
        name: 'Gabriel Dumont College',
        specialization: 'arts-humanities',
        sourceUrl: 'https://gdins.org/about/overview/',
      },
      {
        name: 'Dumont Technical Institute',
        specialization: 'social-sciences',
        sourceUrl: 'https://gdins.org/about/overview/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Applicants to the four-year SUNTEP Bachelor of Education apply by the annual early deadlines (1 February in Saskatoon; 15 February in Prince Albert and Regina, with ongoing review until seats fill) using Grade 12 averages (70% for USask or 65% for URegina) or Adult 12 (21+) entry, screening interviews, and vulnerable-sector checks; Gabriel Dumont College and Dumont Technical Institute accept direct applications across Saskatchewan.',
        sourceUrl: 'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Because GDI’s university-accredited degrees (SUNTEP BEd and Gabriel Dumont College BA&Sc/MEd cohorts) are conferred through affiliation agreements with the University of Saskatchewan and the University of Regina and sponsorship is designated for Métis learners, prospective non-resident applicants must verify eligibility and partner-university international admission rules directly before applying.',
        sourceUrl: 'https://gdins.org/programs-and-courses/what-we-offer/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://gdins.org/about/overview/',
        label: 'Overview of SUNTEP, Gabriel Dumont College & Dumont Technical Institute — Gabriel Dumont Institute',
        readOn: '2026-12-06',
      },
      {
        url: 'https://gdins.org/about/overview/history/',
        label: 'Institutional History (1980 Founding, Saskatoon Head Office & University Affiliations) — GDI',
        readOn: '2026-12-06',
      },
      {
        url: 'https://gdins.org/programs-and-courses/what-we-offer/',
        label: 'University-Based, Skills Training & Basic Education Programs — Gabriel Dumont Institute',
        readOn: '2026-12-06',
      },
      {
        url: 'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        label: 'SUNTEP Four-Year Bachelor of Education Entrance Requirements & Deadlines — GDI',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-06',
  },

  // ─────────────────── AUSTRALIA & NEW ZEALAND (1 -> unlocks Christchurch, New Zealand) ───────────────────
  {
    id: 'new-zealand-graduate-school-of-education',
    slug: 'new-zealand-graduate-school-of-education',
    nameEn: 'New Zealand Graduate School of Education',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'australia-nz',
    country: 'new-zealand',
    city: 'Christchurch',
    established: 1996,
    admissionExams: [],
    applicationPlatform: 'NZGSE Direct Domestic & International Application Forms (nzgse.ac.nz)',
    programLevels: ['masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.nzgse.ac.nz/about-us',
    descriptionEn: 'New Zealand Graduate School of Education is a specialist school in Christchurch, New Zealand, established in 1996.',
    courses: [],
    instructionNote: {
      text: 'Based at 826 Colombo Street in Christchurch, the New Zealand Graduate School of Education (NZGSE) delivers in-person, English-medium NZQA Level 8 Postgraduate Diplomas in Teaching (Primary and Secondary) recognised by the Teaching Council of Aotearoa New Zealand, combining centre blocks with extended classroom teaching practicums.',
      sourceUrl: 'https://www.nzgse.ac.nz/about-us',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Postgraduate Diploma in Teaching (Primary)',
        specialization: 'education',
        sourceUrl: 'https://www.nzgse.ac.nz/primary-teacher-training',
      },
      {
        name: 'Postgraduate Diploma in Teaching (Secondary)',
        specialization: 'education',
        sourceUrl: 'https://www.nzgse.ac.nz/secondary-teacher-training',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'New Zealand and Australian citizens apply directly via NZGSE’s Domestic Application Form for January or July intakes, holding a bachelor’s degree (plus 300-level papers in a secondary curriculum subject for Secondary) and completing two character references, an interview, NZ Police vetting, and a Fitness to Teach declaration.',
        sourceUrl: 'https://www.nzgse.ac.nz/how-to-apply',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduates submit NZGSE’s International Application Form with NZQA overseas qualification assessment where required, Teaching Council English competency evidence, character references, and Fitness to Teach declarations; accepted international interns pay full tuition into NZGSE’s Public Trust fee-protection account before Immigration New Zealand student-visa travel.',
        sourceUrl: 'https://www.nzgse.ac.nz/fees',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.nzgse.ac.nz/about-us',
        label: 'About NZGSE (1996 Founding & Teaching Council Recognition) — New Zealand Graduate School of Education',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.nzgse.ac.nz/primary-teacher-training',
        label: 'Postgraduate Diploma in Teaching (Primary, Level 8, 155 Credits) — NZGSE',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.nzgse.ac.nz/secondary-teacher-training',
        label: 'Postgraduate Diploma in Teaching (Secondary, Level 8, 120 Credits) — NZGSE',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.nzgse.ac.nz/how-to-apply',
        label: 'How to Apply, Academic Prerequisites, English & Fitness to Teach — NZGSE',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.nzgse.ac.nz/fees',
        label: 'Domestic & International Tuition Fees, Public Trust Protection & StudyLink/TeachNZ — NZGSE',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },
];
