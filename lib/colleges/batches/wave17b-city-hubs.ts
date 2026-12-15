import type { College } from '@/lib/colleges';

/**
 * Wave 17B — Peer-Destination Regional City-Hub Unlockers Across 6 Peer Destinations
 * (16 secular categorized College profiles -> 1,015 -> 1,031 colleges
 * and unlocks 8 brand-new regional city directories [322 -> 330 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Southampton, England):
 *       1. Solent University
 *       2. Southampton College (South Hampshire College Group)
 *   - Europe (4 -> unlocks Heidelberg, Germany & Porto, Portugal):
 *       3. Heidelberg University of Education (PH Heidelberg)
 *       4. SRH University (Heidelberg Campus)
 *       5. Universidade Portucalense (UPT)
 *       6. ISAG – European Business School
 *   - Canada (2 -> unlocks Surrey, British Columbia):
 *       7. Stenberg College
 *       8. Western Community College
 *   - USA (4 -> unlocks Claremont, California & Pasadena, California):
 *       9. Harvey Mudd College
 *      10. Claremont McKenna College
 *      11. ArtCenter College of Design
 *      12. Pasadena City College
 *   - East & Southeast Asia (2 -> unlocks Sendai, Japan):
 *      13. Miyagi University of Education
 *      14. Tohoku Institute of Technology
 *   - India (2 -> unlocks Kanpur, Uttar Pradesh):
 *      15. Harcourt Butler Technical University (HBTU Kanpur)
 *      16. Chhatrapati Shahu Ji Maharaj University (CSJMU Kanpur)
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-13.
 */
export const WAVE17B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── UK & IRELAND (2 -> unlocks Southampton, England) ────────────
  {
    id: 'solent-university',
    slug: 'solent-university',
    nameEn: 'Solent University',
    type: 'public-university',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Southampton',
    admissionExams: [
      'Course-specific UK undergraduate or equivalent overseas entry qualifications (confirm on solent.ac.uk/courses)',
      'English language proficiency and Student visa / CAS documentation for international applicants (pre-sessional English offered)',
    ],
    applicationPlatform:
      'Solent University course-specific undergraduate, postgraduate, apprenticeship, and Warsash Maritime School cadetship application routes on solent.ac.uk/how-to-apply',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.solent.ac.uk/about',
    descriptionEn:
      'Solent University is a public university in Southampton, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Based in Southampton, England, Solent University teaches in English across 194 published undergraduate and postgraduate courses (with foundation-year, year-in-industry, built-in work experience, and selected January-start options), spanning accounting and finance, nursing and social work, music and performing arts, art and design, and digital arts/VFX.',
      sourceUrl: 'https://www.solent.ac.uk/courses',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Accounting, Economics & Finance (BSc / MSc incl. Forensic Accounting & Strategic Management)',
        specialization: 'business',
        sourceUrl: 'https://www.solent.ac.uk/courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Art, Design, Animation, Digital Arts, Games, VFX & Performing Arts',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.solent.ac.uk/courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Nursing, Medical Science & Social Work',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.solent.ac.uk/courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Warsash Maritime School (Merchant Navy Cadetships & Maritime Studies)',
        specialization: 'engineering',
        sourceUrl: 'https://www.solent.ac.uk/how-to-apply',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'UK applicants select from over 100 undergraduate, postgraduate, and higher/degree apprenticeship courses on solent.ac.uk/how-to-apply (with separate Merchant Navy cadetship applications through Warsash Maritime School).',
        sourceUrl: 'https://www.solent.ac.uk/how-to-apply',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Overseas applicants from over 100 nationalities check country-specific entry requirements, January/May/September course start dates, pre-sessional English language support, and UK Student visa / CAS guidance on solent.ac.uk/international.',
        sourceUrl: 'https://www.solent.ac.uk/international',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Solent University — About, Mission, Strategy 2035 & Warsash Maritime School', url: 'https://www.solent.ac.uk/about', readOn: '2026-12-13' },
      { label: 'Solent University — How to Apply (UG, PG, Apprenticeships & Cadetships)', url: 'https://www.solent.ac.uk/how-to-apply', readOn: '2026-12-13' },
      { label: 'Solent University — International Students (Intakes, CAS & English Support)', url: 'https://www.solent.ac.uk/international', readOn: '2026-12-13' },
      { label: 'Solent University — Course Catalogue (194 Courses, Foundation & Placement Years)', url: 'https://www.solent.ac.uk/courses', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'southampton-college',
    slug: 'southampton-college',
    nameEn: 'Southampton College',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Southampton',
    admissionExams: [
      'Entry-level through Level 2, Level 3, and higher-education course prerequisites (GCSE English/maths grade 4/C benchmarks for funded adult/FE routes)',
      'Employer sponsorship or course interview where applicable (verify UK residency and fee-funding status on shcg.ac.uk)',
    ],
    applicationPlatform:
      'South Hampshire College Group (SHCG) direct course application and September enrolment portal on shcg.ac.uk/enrolment/',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://shcg.ac.uk/southampton-college/',
    descriptionEn:
      'Southampton College is a community college in Southampton, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Operating as a city-centre college within the South Hampshire College Group (SHCG), Southampton College teaches in English across vocational, technical, and career pathways, with Centres of Excellence in Digital, Early Years and Education, Engineering, Maritime, and Motor Vehicle alongside student-run hospitality training at Aspire Restaurant.',
      sourceUrl: 'https://shcg.ac.uk/southampton-college/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Centre of Excellence in Digital',
        specialization: 'computing',
        sourceUrl: 'https://shcg.ac.uk/southampton-college/',
        readOn: '2026-12-13',
      },
      {
        name: 'Centre of Excellence in Engineering, Maritime & Motor Vehicle',
        specialization: 'engineering',
        sourceUrl: 'https://shcg.ac.uk/southampton-college/',
        readOn: '2026-12-13',
      },
      {
        name: 'Centre of Excellence in Early Years and Education',
        specialization: 'education',
        sourceUrl: 'https://shcg.ac.uk/southampton-college/',
        readOn: '2026-12-13',
      },
      {
        name: 'Hospitality & Catering (Aspire Restaurant Training Facility)',
        specialization: 'business',
        sourceUrl: 'https://shcg.ac.uk/southampton-college/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'UK and qualifying EU learners aged 16–18 pay no tuition fees for full-time government-funded further education study programmes; basic English and maths up to Level 2 (including GCSE below grade 4/C) are free regardless of age, and eligible learners aged 19–23 (first full Level 2 or Level 3) or 19+ adults on active benefits may qualify for free or discounted study.',
        sourceUrl: 'https://shcg.ac.uk/course-fees/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Non-UK applicants must confirm UK residency, right-to-study eligibility, and fee liability directly with South Hampshire College Group Admissions before applying, as government-funded further education remission applies only to eligible UK and qualifying EU students under published age and residency rules.',
        sourceUrl: 'https://shcg.ac.uk/course-fees/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'South Hampshire College Group — Southampton College Campus & Centres of Excellence', url: 'https://shcg.ac.uk/southampton-college/', readOn: '2026-12-13' },
      { label: 'South Hampshire College Group — About Us & Ofsted Rating', url: 'https://shcg.ac.uk/about-us/', readOn: '2026-12-13' },
      { label: 'South Hampshire College Group — Enrolment 2026–2027 Guide', url: 'https://shcg.ac.uk/enrolment/', readOn: '2026-12-13' },
      { label: 'South Hampshire College Group — Course Fees & Government Funding Rules', url: 'https://shcg.ac.uk/course-fees/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EUROPE (4 -> unlocks Heidelberg, Germany & Porto, Portugal) ─
  {
    id: 'heidelberg-university-of-education',
    slug: 'heidelberg-university-of-education',
    nameEn: 'Heidelberg University of Education',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Heidelberg',
    admissionExams: [
      'Abitur or recognised equivalent university-entrance qualification (vocational entry without Abitur also listed on ph-heidelberg.de)',
      'Course-specific admission prerequisites and German language proficiency (confirm in the PH Heidelberg online application portal)',
    ],
    applicationPlatform:
      'Heidelberg University of Education (PH Heidelberg) Online Application Portal (Online-Bewerbungsportal) for admission status and semester enrolment',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.ph-heidelberg.de/hochschule/profil.html',
    descriptionEn:
      'Heidelberg University of Education is a public university in Heidelberg, Germany.',
    courses: [],
    instructionNote: {
      text: 'Educating around 5,000 students with over 70 professors across three faculties uniting educational sciences, subject didactics, and special education in Heidelberg, Pädagogische Hochschule Heidelberg (PHHD) teaches primarily in German across teacher-training and educational programmes, alongside its UNESCO Chair and central inclusion, digitalisation, and sustainability units.',
      sourceUrl: 'https://www.ph-heidelberg.de/hochschule/profil.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Primary School Teacher Education (Lehramt Grundschule)',
        specialization: 'education',
        sourceUrl: 'https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Lower Secondary Teacher Education (Lehramt Sekundarstufe I, Classes 5–10)',
        specialization: 'education',
        sourceUrl: 'https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Special Needs Education & Inclusion (Lehramt Sonderpädagogik)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants verify degree-specific entry rules (including Abitur or study-without-Abitur vocational pathways), submit applications via the PH Heidelberg online application portal (decisions post in the portal, not by mail), and re-register each semester by paying the semester contribution.',
        sourceUrl: 'https://www.ph-heidelberg.de/studium/vor-dem-studium.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International degree-seeking, exchange, and doctoral candidates coordinate mobility, credit recognition, and advisory support with the PH Heidelberg International Office (Akademisches Auslandsamt) while verifying German visa and Baden-Württemberg fee rules with official authorities.',
        sourceUrl: 'https://www.ph-heidelberg.de/studium/kontakt-service-und-beratung/beratungsstellen/akademisches-auslandsamt.html',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'PH Heidelberg — Institutional Profile, Three Faculties & Governance', url: 'https://www.ph-heidelberg.de/hochschule/profil.html', readOn: '2026-12-13' },
      { label: 'PH Heidelberg — Teacher Education Programmes (Grundschule, Sekundarstufe I, Sonderpädagogik)', url: 'https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html', readOn: '2026-12-13' },
      { label: 'PH Heidelberg — Pre-Study Application Portal & Enrolment Steps', url: 'https://www.ph-heidelberg.de/studium/vor-dem-studium.html', readOn: '2026-12-13' },
      { label: 'PH Heidelberg — Student Service Center (SSC, Room 012a) Advisory Hours', url: 'https://www.ph-heidelberg.de/en/studium/kontakt-service-und-beratung/beratungsstellen/student-service-center.html', readOn: '2026-12-13' },
      { label: 'PH Heidelberg — International Office (Akademisches Auslandsamt)', url: 'https://www.ph-heidelberg.de/studium/kontakt-service-und-beratung/beratungsstellen/akademisches-auslandsamt.html', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'srh-university-heidelberg',
    slug: 'srh-university-heidelberg',
    nameEn: 'SRH University',
    type: 'private-university',
    category: 'private-university',
    region: 'europe',
    country: 'germany',
    city: 'Heidelberg',
    admissionExams: [
      'University entrance qualification (submitted with CV and programme-specific motivation letter)',
      'Personal admission interview or selection process conducted by SRH University',
    ],
    applicationPlatform:
      'SRH University online application portal on srh-university.de (document review -> personal admission interview -> signed study contract -> letter of admission)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.srh-university.de/en/our-campuses/heidelberg/',
    descriptionEn:
      'SRH University is a private university in Heidelberg, Germany.',
    courses: [],
    instructionNote: {
      text: 'Operating across 18 campuses in Germany (including its Heidelberg campus) with students from over 120 countries, SRH University teaches flexible full-time and dual study degree programmes designed around close corporate partnerships and career transition.',
      sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/why-srh/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Computer Science, Data Science & Media Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering, Civil Engineering & Industrial Engineering and Management',
        specialization: 'engineering',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business Studies, Management, Marketing, Logistics, Hotel Management & MBA',
        specialization: 'business',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/',
        readOn: '2026-12-13',
      },
      {
        name: 'Architecture, Design, Graphic Design, Media Design & Film',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/',
        readOn: '2026-12-13',
      },
      {
        name: 'Healthcare Management & Therapeutic Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants create a personal account in the SRH online application portal, upload their CV, university entrance qualification, and any required motivation letter, complete a personal admission interview, and return a signed study contract before receiving their letter of admission.',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants follow the same online portal, document review, interview, and study-contract sequence while confirming programme language requirements, current tuition fee schedules, and German entry-visa and residence-permit rules directly on srh-university.de.',
        sourceUrl: 'https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'SRH University — Heidelberg Campus Overview & 2027 Tuition Notice', url: 'https://www.srh-university.de/en/our-campuses/heidelberg/', readOn: '2026-12-13' },
      { label: 'SRH University — Institutional Overview (18 Campuses, Dual Study & 120+ Nationalities)', url: 'https://www.srh-university.de/en/you-want-to-study/why-srh/', readOn: '2026-12-13' },
      { label: 'SRH University — Application Process, Interview & Study Contract', url: 'https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/', readOn: '2026-12-13' },
      { label: 'SRH University — Fields of Study Directory', url: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'universidade-portucalense',
    slug: 'universidade-portucalense',
    nameEn: 'Universidade Portucalense',
    type: 'private-university',
    category: 'private-university',
    region: 'europe',
    country: 'portugal',
    city: 'Porto',
    established: 1986,
    admissionExams: [
      'Portuguese national first-time Bachelor entry, Over-23, Higher Education Course Holder, or Dual Certificate application regimes',
      'International Student entry tracks for programmes taught in Portuguese or English (confirm credential recognition via ingresso@upt.pt)',
    ],
    applicationPlatform:
      'Universidade Portucalense (UPT) Admission Office online application channels (ingresso@upt.pt; +351 225 572 222 / 223)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.upt.pt/en/about-upt/',
    descriptionEn:
      'Universidade Portucalense is a private university in Porto, Portugal, established in 1986.',
    courses: [],
    instructionNote: {
      text: 'Created under Order No. 122/86 (courses began October 1986) on Porto’s Asprela University Campus, cooperative higher education institution Universidade Portucalense Infante D. Henrique (UPT) teaches Bachelor’s, Integrated Master’s, Master’s, and PhD degrees across six departments in Portuguese and selected English-taught international tracks.',
      sourceUrl: 'https://www.upt.pt/en/about-upt/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Department of Architecture and Multimedia Gallaecia',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.upt.pt/en/about-upt/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Science and Technology (Informatics Engineering, Computer Engineering & Data Science)',
        specialization: 'computing',
        sourceUrl: 'https://www.upt.pt/en/admission-office/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Law (Law, European/Comparative, Forensic & Transnational Law, PhD Legal Sciences)',
        specialization: 'law',
        sourceUrl: 'https://www.upt.pt/en/admission-office/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Economics and Management (Economics, Management, Marketing & Business Sciences PhD)',
        specialization: 'business',
        sourceUrl: 'https://www.upt.pt/en/admission-office/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Psychology and Education (Psychology, Social Education, Clinical & Translational PhD)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.upt.pt/en/admission-office/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Tourism, Heritage and Culture (Tourism & Hospitality)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.upt.pt/en/about-upt/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'National candidates apply through UPT’s Admission Office (ingresso@upt.pt; free national line 800 270 201) under first-time Bachelor entry, Over-23, higher-education course holder, re-entry, institution/course change, or Master’s/PhD application tracks.',
        sourceUrl: 'https://www.upt.pt/en/admission-office/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants select Portuguese-taught or English-taught degree tracks across Bachelor’s, Master’s, and Doctoral programmes through UPT’s Admission Office while verifying Portuguese student-visa and credential recognition rules with official Portuguese authorities.',
        sourceUrl: 'https://www.upt.pt/en/admission-office/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Universidade Portucalense — About UPT, Legal Creation (1986), Asprela Campus & Six Departments', url: 'https://www.upt.pt/en/about-upt/', readOn: '2026-12-13' },
      { label: 'Universidade Portucalense — Degree-Conferring & Advanced Study Programmes', url: 'https://www.upt.pt/en/home/study-programmes/', readOn: '2026-12-13' },
      { label: 'Universidade Portucalense — Admission Office, Application Regimes & Degree List', url: 'https://www.upt.pt/en/admission-office/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'isag-european-business-school',
    slug: 'isag-european-business-school',
    nameEn: 'ISAG – European Business School',
    type: 'business-school',
    category: 'specialist-school',
    region: 'europe',
    country: 'portugal',
    city: 'Porto',
    control: 'private',
    admissionExams: [
      'Portuguese higher-education entry credentials or equivalent international secondary/undergraduate qualifications (confirm directly with isag@isag.pt)',
      'Language readiness for Portuguese-taught programmes or the English-taught Bachelor’s Degree in Management',
    ],
    applicationPlatform:
      'ISAG – Instituto Superior de Administração e Gestão direct applications on isag.pt (Campus de Salazares / Ramalde, Porto; isag@isag.pt; +351 220 303 200)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.isag.pt/en/isag/',
    descriptionEn:
      'ISAG – European Business School is a specialist school in Porto, Portugal.',
    courses: [],
    instructionNote: {
      text: 'Operating for over 40 years at Rua de Salazares, 842 in Porto with more than 20,000 graduates, ISAG – Instituto Superior de Administração e Gestão teaches business, management, hospitality, and tourism programmes in Portuguese alongside an English-taught Bachelor’s Degree in Management and a 100% online Master’s in Management.',
      sourceUrl: 'https://www.isag.pt/en/isag/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Bachelor’s Degrees in Business Management, Management (English), Business Relations, Tourism & Hospitality Management',
        specialization: 'business',
        sourceUrl: 'https://www.isag.pt/en/category/programas-de-licenciaturas-en',
        readOn: '2026-12-13',
      },
      {
        name: 'MSc Programmes in Business Management, Commercial Management & Marketing, and Online Management (Data Science/BI & Entrepreneurship)',
        specialization: 'business',
        sourceUrl: 'https://www.isag.pt/en/category/msc-programs-en',
        readOn: '2026-12-13',
      },
      {
        name: 'Higher Professional Technical Courses (Accounting & Taxation, Digital Marketing, Food & Beverage, IT Management, International Trade)',
        specialization: 'business',
        sourceUrl: 'https://www.isag.pt/en/isag/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Portuguese candidates apply through ISAG’s applications portal (contact isag@isag.pt or +351 220 303 200, Campus de Salazares / Ramalde, Porto) for Bachelor’s degrees, Higher Professional Technical Courses, and Master’s programmes.',
        sourceUrl: 'https://www.isag.pt/en/contactos-en',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants may apply for the fully English-taught Bachelor’s Degree in Management, Portuguese-taught degrees, or the 100% online Master’s in Management while verifying Portuguese visa and diploma-recognition requirements with official Portuguese authorities.',
        sourceUrl: 'https://www.isag.pt/en/category/programas-de-licenciaturas-en',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'ISAG – European Business School — Institutional Overview (+40 Years, History & Vision)', url: 'https://www.isag.pt/en/isag/', readOn: '2026-12-13' },
      { label: 'ISAG – European Business School — Bachelor’s Degrees (incl. English-Taught Management)', url: 'https://www.isag.pt/en/category/programas-de-licenciaturas-en', readOn: '2026-12-13' },
      { label: 'ISAG – European Business School — MSc Programmes (incl. 100% Online Master’s in Management)', url: 'https://www.isag.pt/en/category/msc-programs-en', readOn: '2026-12-13' },
      { label: 'ISAG – European Business School — Porto Campus Address & Contacts', url: 'https://www.isag.pt/en/contactos-en', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── CANADA (2 -> unlocks Surrey, British Columbia) ──────────────
  {
    id: 'stenberg-college',
    slug: 'stenberg-college',
    nameEn: 'Stenberg College',
    type: 'community-college',
    category: 'community-college',
    institutionLabel: 'private career college',
    region: 'canada',
    country: 'canada',
    state: 'British Columbia',
    city: 'Surrey',
    established: 1990,
    admissionExams: [
      'Programme-specific career-college admission prerequisites reviewed under Stenberg College’s PTIRU-designated Admissions Policy',
      'Program advisor consultation (in-person in the Lower Mainland or online/phone/email for out-of-area and international applicants)',
    ],
    applicationPlatform:
      'Stenberg College direct advisor-guided admissions process (in-person in Surrey, BC, or online/email/phone for out-of-area and international candidates)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://stenbergcollege.com/about',
    descriptionEn:
      'Stenberg College is a private career college in Surrey, British Columbia, Canada, established in 1990.',
    courses: [],
    instructionNote: {
      text: 'Operating in Surrey, British Columbia since 1990 and designated by British Columbia’s Private Training Institutions Regulatory Unit (PTIRU) with B.C. Education Quality Assurance (EQA) designation, Stenberg College teaches career diplomas in English across Education, Health Care, and Human Services.',
      sourceUrl: 'https://stenbergcollege.com/about',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Health Care Programmes (Practical Nursing, Health Care Assistant, Psychiatric Nursing Diploma)',
        specialization: 'medicine-health',
        sourceUrl: 'https://stenbergcollege.com/about',
        readOn: '2026-12-13',
      },
      {
        name: 'Education & Human Services Career Programmes',
        specialization: 'education',
        sourceUrl: 'https://stenbergcollege.com/about',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Lower Mainland applicants complete an in-person advisor consultation covering programme content, fees, payment options, and admissions policy criteria; out-of-area Canadian applicants apply remotely online, by phone, or by email.',
        sourceUrl: 'https://stenbergcollege.com/admissions-process',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International candidates complete the out-of-area online/advisor admissions process and should independently confirm active Canadian Designated Learning Institution (DLI), study-permit, and Post-Graduation Work Permit (PGWP) rules for private career colleges on canada.ca.',
        sourceUrl: 'https://stenbergcollege.com/admissions-process',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Stenberg College — About, History (Since 1990), PTIRU & EQA Designation', url: 'https://stenbergcollege.com/about', readOn: '2026-12-13' },
      { label: 'Stenberg College — Admissions Process (In-Person & Out-of-Area/International)', url: 'https://stenbergcollege.com/admissions-process', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'western-community-college',
    slug: 'western-community-college',
    nameEn: 'Western Community College',
    type: 'community-college',
    category: 'community-college',
    institutionLabel: 'private career college',
    region: 'canada',
    country: 'canada',
    state: 'British Columbia',
    city: 'Surrey',
    admissionExams: [
      'Academic transcripts and programme-specific admission documents submitted via wcc.ca/apply-now/',
      'Proof of English proficiency and passport copy for international applicants (confirm active DLI/PGWP rules on canada.ca)',
    ],
    applicationPlatform:
      'Western Community College (WCC) four-step online application on wcc.ca/apply-now/ leading to a formal Letter of Acceptance',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://wcc.ca/about/',
    descriptionEn:
      'Western Community College is a private career college in Surrey, British Columbia, Canada.',
    courses: [],
    instructionNote: {
      text: 'Headquartered at its CC4 Surrey Main Campus alongside CC3 Surrey, Scott Road Surrey, Abbotsford, Abbotsford Aviation, and Agassiz locations across British Columbia, Western Community College teaches career-focused certificates and diplomas in English across healthcare, business, accounting, IT, legal studies, aviation, hospitality, early childhood education, and trades.',
      sourceUrl: 'https://wcc.ca/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Accounting, Business Management, International Trade & Office Administration',
        specialization: 'business',
        sourceUrl: 'https://wcc.ca/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Information Technology (Computer Science Fundamentals, Cloud Computing, Network Engineering)',
        specialization: 'computing',
        sourceUrl: 'https://wcc.ca/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Health Care, Registered Massage Therapy & Medical Device Reprocessing',
        specialization: 'medicine-health',
        sourceUrl: 'https://wcc.ca/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Child, Family & Community Support (ECE, ECEA, Education Assistant) & Paralegal Legal Studies',
        specialization: 'education',
        sourceUrl: 'https://wcc.ca/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Aviation (Private/Commercial Pilot, Flight Instructor, Cabin Crew) & Trades',
        specialization: 'engineering',
        sourceUrl: 'https://wcc.ca/about/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic learners select a programme, complete WCC’s online application form, upload academic transcripts and supporting documents for admissions review, and receive a formal Letter of Acceptance before enrolment.',
        sourceUrl: 'https://wcc.ca/apply-now/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants submit transcripts, proof of English proficiency, and a passport copy via wcc.ca/apply-now/ to obtain a Letter of Acceptance, and should verify current Canadian study-permit and PGWP eligibility for private career colleges on canada.ca.',
        sourceUrl: 'https://wcc.ca/apply-now/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Western Community College — About, Surrey Main Campus & 6 BC Locations', url: 'https://wcc.ca/about/', readOn: '2026-12-13' },
      { label: 'Western Community College — Programs Overview (65+ Career-Focused Offerings)', url: 'https://wcc.ca/programs/', readOn: '2026-12-13' },
      { label: 'Western Community College — Apply Now (4-Step Application & Document Checklist)', url: 'https://wcc.ca/apply-now/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── USA (4 -> unlocks Claremont, CA & Pasadena, CA) ─────────────
  {
    id: 'harvey-mudd-college',
    slug: 'harvey-mudd-college',
    nameEn: 'Harvey Mudd College',
    type: 'liberal-arts',
    category: 'liberal-arts-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Claremont',
    control: 'private',
    admissionExams: [
      'SAT (test-optional for Fall 2027; required for Fall 2028; optional essay not considered)',
      'ACT (test-optional for Fall 2027; required for Fall 2028; optional writing section not considered)',
      'TOEFL iBT (accepted for international English proficiency)',
      'IELTS (accepted for international English proficiency)',
      'Duolingo English Test (DET — accepted for international English proficiency)',
    ],
    applicationPlatform:
      'Common Application (Early Decision I Nov 15, Early Decision II Jan 5, Regular Decision Jan 5, Transfer Mar 15) + HMC Applicant Hub',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.hmc.edu/about/',
    descriptionEn:
      'Harvey Mudd College is a liberal arts college in Claremont, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Located in Claremont, California as a member of The Claremont Colleges consortium, Harvey Mudd College educates 891 undergraduates (8:1 student-to-faculty ratio) in English across engineering, science, and mathematics paired with its Common Core and Humanities, Social Sciences, and the Arts curriculum.',
      sourceUrl: 'https://www.hmc.edu/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Department of Engineering & Center for Design Education',
        specialization: 'engineering',
        sourceUrl: 'https://www.hmc.edu/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.hmc.edu/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Biology, Chemistry, Mathematics & Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.hmc.edu/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Humanities, Social Sciences, and the Arts (HSA)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hmc.edu/about/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'First-year and transfer candidates apply via the Common Application (ED I 15 November, ED II 5 January, RD 5 January, Transfer 15 March; FAFSA/CSS Profile dates posted on hmc.edu/admission/apply/); Harvey Mudd is test-optional for Fall 2027 and returns to requiring SAT or ACT for Fall 2028.',
        sourceUrl: 'https://www.hmc.edu/admission/apply/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Non-U.S. citizens/permanent residents follow the same deadlines and submit English translations of non-English credentials plus English proficiency proof (IELTS, TOEFL, or DET); international financial aid is highly limited and need-aware, with no aid available for international transfer applicants.',
        sourceUrl: 'https://www.hmc.edu/admission/apply/international-applicants/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Harvey Mudd College — About, Fast Facts (891 Undergraduates, 8:1 Ratio) & Departments', url: 'https://www.hmc.edu/about/', readOn: '2026-12-13' },
      { label: 'Harvey Mudd College — Apply (ED I/II, RD, Transfer Deadlines & Fall 2027/2028 Testing Policy)', url: 'https://www.hmc.edu/admission/apply/', readOn: '2026-12-13' },
      { label: 'Harvey Mudd College — International Applicants (English Proof & Need-Aware Aid Rules)', url: 'https://www.hmc.edu/admission/apply/international-applicants/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'claremont-mckenna-college',
    slug: 'claremont-mckenna-college',
    nameEn: 'Claremont McKenna College',
    type: 'liberal-arts',
    category: 'liberal-arts-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Claremont',
    control: 'private',
    established: 1946,
    admissionExams: [
      'Holistic first-year or transfer review via Common Application, Coalition Application, or QuestBridge National College Match (eligible U.S. statuses)',
      'CMC-specific supplemental questions and current-cycle testing/English rules verified on cmc.edu/admission/apply',
    ],
    applicationPlatform:
      'Common Application, Coalition Application, or QuestBridge National College Match (one application per admission cycle, with CMC-specific supplemental questions)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.cmc.edu/about',
    descriptionEn:
      'Claremont McKenna College is a liberal arts college in Claremont, California, USA, established in 1946.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1946 as a member of the seven-college Claremont Colleges consortium 30 miles east of Los Angeles, Claremont McKenna College (CMC) teaches undergraduates in English with an 8:1 student-to-faculty ratio across economics, government, humanities, sciences, and 11 research institutes, with cross-registration across more than 2,200 consortium classes.',
      sourceUrl: 'https://www.cmc.edu/about',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Economics, Business Leadership & Public Policy / Government Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.cmc.edu/about',
        readOn: '2026-12-13',
      },
      {
        name: 'Humanities & Interdisciplinary Liberal Arts (42 Areas of Academic Interest)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cmc.edu/academic',
        readOn: '2026-12-13',
      },
      {
        name: 'Sciences & 11 Undergraduate Research Institutes and Centers',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cmc.edu/academic',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic and permanent-resident applicants submit one application per cycle through the Common Application (opening August 1), Coalition Application, or QuestBridge National College Match alongside CMC-specific supplemental questions; CMC meets 100% of demonstrated financial need for admitted domestic and permanent-resident students.',
        sourceUrl: 'https://www.cmc.edu/admission/apply',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants apply via the Common Application or Coalition Application with CMC-specific supplemental questions (CMC states international students are not eligible for the QuestBridge National College Match) and should confirm current-cycle financial aid and F-1 documentation rules on cmc.edu.',
        sourceUrl: 'https://www.cmc.edu/admission/apply',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Claremont McKenna College — About (Founded 1946, Claremont Consortium & 11 Institutes)', url: 'https://www.cmc.edu/about', readOn: '2026-12-13' },
      { label: 'Claremont McKenna College — Applying to CMC (Common App, Coalition & QuestBridge)', url: 'https://www.cmc.edu/admission/apply', readOn: '2026-12-13' },
      { label: 'Claremont McKenna College — Academics (42 Areas of Interest & 8:1 Ratio)', url: 'https://www.cmc.edu/academic', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'artcenter-college-of-design',
    slug: 'artcenter-college-of-design',
    nameEn: 'ArtCenter College of Design',
    type: 'research-university',
    category: 'specialist-school',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Pasadena',
    control: 'private',
    admissionExams: [
      'Major-specific creative portfolio review and admissions application (BFA / BS undergraduate & MFA / MS / MDes graduate)',
      'Academic transcripts and programme-specific English proficiency / interview checks verified via admissions@artcenter.edu',
    ],
    applicationPlatform:
      'ArtCenter College of Design direct undergraduate (admissions@artcenter.edu) and graduate (gradadmissions@artcenter.edu) admissions portals',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.artcenter.edu/about/get-to-know-artcenter/overview.html',
    descriptionEn:
      'ArtCenter College of Design is a specialist school in Pasadena, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Based in Pasadena, California, ArtCenter College of Design teaches studio-based curricula in English across 10 undergraduate degrees and seven graduate degrees in two academic divisions, alongside First Year Immersion for undecided entrants, Designmatters collaborative projects, interdisciplinary minors, and extension programmes.',
      sourceUrl: 'https://www.artcenter.edu/academics/overview.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Division of Media, Technology & Industrial Design (Entertainment, Interaction, Product, Spatial Experience, Transportation, Industrial Design, Media Design Practices)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.artcenter.edu/academics/overview.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Division of Art & Communication (Film, Fine Art, Graphic Design, Illustration, Photography & Imaging, Brand Design & Strategy)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.artcenter.edu/academics/overview.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Interdisciplinary Studies (Designmatters, Business, Creative Writing, Material Studies & Social Innovation Minors)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.artcenter.edu/academics/overview.html',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Undergraduate applicants apply directly to ArtCenter for one of 10 BFA/BS majors (or First Year Immersion) with a major-specific portfolio (admissions@artcenter.edu; 626-396-2373), with over $22 million in scholarships awarded annually.',
        sourceUrl: 'https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Graduate candidates apply directly for MFA, MS, or MDes tracks (Fall 2027 Priority Application Deadline: 15 January; gradadmissions@artcenter.edu), with Industrial Design students eligible to apply into the MS/MBA Innovation Systems Design dual degree with Drucker after enrolling.',
        sourceUrl: 'https://www.artcenter.edu/admissions/graduate-admissions/overview.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International undergraduate and graduate applicants submit portfolios and transcripts through ArtCenter’s direct admissions channels while verifying English language requirements, tuition/aid policies, and U.S. F-1 visa documentation on artcenter.edu.',
        sourceUrl: 'https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'ArtCenter College of Design — Get to Know ArtCenter Overview', url: 'https://www.artcenter.edu/about/get-to-know-artcenter/overview.html', readOn: '2026-12-13' },
      { label: 'ArtCenter College of Design — Academics (Two Divisions, 10 UG & 7 Graduate Degrees)', url: 'https://www.artcenter.edu/academics/overview.html', readOn: '2026-12-13' },
      { label: 'ArtCenter College of Design — Undergraduate Admissions (BFA/BS, Hillside Campus & $22M Scholarships)', url: 'https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html', readOn: '2026-12-13' },
      { label: 'ArtCenter College of Design — Graduate Admissions (MFA/MS/MDes, Drucker Dual Degree & Jan 15 Priority)', url: 'https://www.artcenter.edu/admissions/graduate-admissions/overview.html', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'pasadena-city-college',
    slug: 'pasadena-city-college',
    nameEn: 'Pasadena City College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Pasadena',
    established: 1924,
    admissionExams: [
      'Open-access credit admissions via CCCApply (with CA DMV Wallet, ID.me, or in-person Pathways Center V-100 identity verification for ages 18+)',
      'Separate F-1 International Student admissions checklist for non-U.S. students seeking an F-1 visa',
    ],
    applicationPlatform:
      'CCCApply (California Community Colleges application) + LancerPoint student portal; dedicated International Students F-1 track on pasadena.edu',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://pasadena.edu/about/index.php',
    descriptionEn:
      'Pasadena City College is a community college in Pasadena, California, USA, established in 1924.',
    courses: [],
    instructionNote: {
      text: 'Serving the San Gabriel Valley since 1924 with over 27,250 students each semester (including international students from 63 countries), Pasadena City College teaches in English across 152 Associate degree programmes, 125 Certificate of Achievement programmes, and 50 noncredit certificate tracks designed for workforce training and CSU/UC/private-university transfer.',
      sourceUrl: 'https://pasadena.edu/about/quick-facts.php',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Associate Degree & University Transfer Pathways (152 Associate Degrees; CSU, UC, USC, Caltech & ArtCenter Transfer)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://pasadena.edu/about/quick-facts.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Career Education & Certificates of Achievement (125 Credit Certificates & Health Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://pasadena.edu/about/quick-facts.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Noncredit Division (ESL, Adult Basic Education & High School Diploma / GED Prep)',
        specialization: 'education',
        sourceUrl: 'https://pasadena.edu/get-started/index.php',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Open-access credit applicants file via CCCApply (Winter 2027 & Spring 2027 applications opened 1 October 2026) and complete identity verification through CA DMV Wallet, ID.me, or Pathways Center V-100 (applicants under 18 are exempt), then work with a success coach.',
        sourceUrl: 'https://pasadena.edu/get-started/index.php',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Students requiring an F-1 visa apply through Pasadena City College’s dedicated International Students special-admission path and must verify English proficiency, financial documentation, and term dates on pasadena.edu.',
        sourceUrl: 'https://pasadena.edu/get-started/index.php',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Pasadena City College — About PCC', url: 'https://pasadena.edu/about/index.php', readOn: '2026-12-13' },
      { label: 'Pasadena City College — Quick Facts (Since 1924, 27,250+ Students, 152 Associate Degrees & 63 Countries)', url: 'https://pasadena.edu/about/quick-facts.php', readOn: '2026-12-13' },
      { label: 'Pasadena City College — Apply & Get Started (CCCApply, Winter/Spring 2027 & F-1 International Track)', url: 'https://pasadena.edu/get-started/index.php', readOn: '2026-12-13' },
      { label: 'Pasadena City College — Admissions and Aid Overview', url: 'https://pasadena.edu/admissions-and-aid/index.php', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EAST & SE ASIA (2 -> unlocks Sendai, Japan) ─────────────────
  {
    id: 'miyagi-university-of-education',
    slug: 'miyagi-university-of-education',
    nameEn: 'Miyagi University of Education',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Sendai',
    admissionExams: [
      'Japanese national university entrance examinations for the Faculty of Education (confirm active examination dates & Admission Policy on miyakyo-u.ac.jp/admissions/)',
      'Graduate School for Teacher Training (Professional Degree Course / 教職大学院) selection and Japanese academic proficiency',
    ],
    applicationPlatform:
      'Miyagi University of Education official admissions procedures and examination guidelines on miyakyo-u.ac.jp/admissions/',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.miyakyo-u.ac.jp/about/outline/index.html',
    descriptionEn:
      'Miyagi University of Education is a public university in Sendai, Japan.',
    courses: [],
    instructionNote: {
      text: 'Operating as a National University Corporation at 149 Aramaki Aza-Aoba, Aoba-ku, Sendai, Miyagi University of Education teaches in Japanese across its School Education Teacher Training Curriculum (Faculty of Education) and Graduate School for Teacher Training (Professional Degree Course), alongside attached practice schools and Gakuto Sendai Consortium credit exchange.',
      sourceUrl: 'https://www.miyakyo-u.ac.jp/about/outline/index.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Education — Elementary Education, Secondary Education & Special Needs Education Majors',
        specialization: 'education',
        sourceUrl: 'https://www.miyakyo-u.ac.jp/academic/education-faculty-r4/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education — Arts, Physical Education & Home/Life Education Major',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.miyakyo-u.ac.jp/academic/education-faculty-r4/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Graduate School for Teacher Training (Professional Degree Course / 教職大学院)',
        specialization: 'education',
        sourceUrl: 'https://www.miyakyo-u.ac.jp/academic/grad-student/index.html',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants to the Faculty of Education and the Graduate School for Teacher Training (教職大学院) review the published Admission Policy, examination calendar, and intake quotas on miyakyo-u.ac.jp/admissions/.',
        sourceUrl: 'https://www.miyakyo-u.ac.jp/admissions/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Prospective international degree or research/non-degree students must verify Japanese-language readiness, Faculty of Education or Graduate School entrance guidelines, and Japanese student-visa procedures directly on miyakyo-u.ac.jp.',
        sourceUrl: 'https://www.miyakyo-u.ac.jp/admissions/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Miyagi University of Education — University Outline & Sendai Aoba-ku Campus', url: 'https://www.miyakyo-u.ac.jp/about/outline/index.html', readOn: '2026-12-13' },
      { label: 'Miyagi University of Education — Faculty of Education (Four Teacher-Training Majors)', url: 'https://www.miyakyo-u.ac.jp/academic/education-faculty-r4/index.html', readOn: '2026-12-13' },
      { label: 'Miyagi University of Education — Graduate School for Teacher Training (Professional Degree Course)', url: 'https://www.miyakyo-u.ac.jp/academic/grad-student/index.html', readOn: '2026-12-13' },
      { label: 'Miyagi University of Education — Admissions & Examination Notices', url: 'https://www.miyakyo-u.ac.jp/admissions/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'tohoku-institute-of-technology',
    slug: 'tohoku-institute-of-technology',
    nameEn: 'Tohoku Institute of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Sendai',
    control: 'private',
    established: 1964,
    admissionExams: [
      'University entrance selections published on tohtech.ac.jp/admission/ (including AOVA comprehensive selection, school-recommendation, and general examination tracks)',
      'Japanese-language academic readiness and graduate-school screening for Engineering, Architecture, and Life Design',
    ],
    applicationPlatform:
      'Tohoku Institute of Technology official admissions guidelines (学生募集要項) and selection portals on tohtech.ac.jp/admission/',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.tohtech.ac.jp/outline/',
    descriptionEn:
      'Tohoku Institute of Technology is an institute of technology in Sendai, Japan, established in 1964.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1964 with over 40,000 alumni across its Yagiyama and Nagamachi campuses in Sendai, Tohoku Institute of Technology teaches in Japanese across three undergraduate faculties (Engineering — transitioned to a 4-course system in April 2025, Architecture, and Life Design) and three graduate schools reorganised in April 2026.',
      sourceUrl: 'https://www.tohtech.ac.jp/outline/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty & Graduate School of Engineering (Electrical & Electronic, Information & Communication, Civil/Urban, Environmental Applied Chemistry)',
        specialization: 'engineering',
        sourceUrl: 'https://www.tohtech.ac.jp/dept/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty & Graduate School of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.tohtech.ac.jp/dept/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty & Graduate School of Life Design (Industrial Design, Life Design & Management Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.tohtech.ac.jp/dept/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'AI Education Promotion Office, Green Education Office & General Education Center',
        specialization: 'computing',
        sourceUrl: 'https://www.tohtech.ac.jp/dept/undergraduate/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants in Japan apply under published 2027-entry tracks — including AOVA selection (Phases 1–2 and AOVA Women’s Special Selection), designated/open school recommendation, and general examinations — following the official Application Guidelines (学生募集要項) on tohtech.ac.jp/admission/.',
        sourceUrl: 'https://www.tohtech.ac.jp/admission/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants must verify Japanese-language admission criteria, current tuition/scholarship schedules, and Japanese Student visa procedures directly in the official selection guidelines on tohtech.ac.jp/admission/.',
        sourceUrl: 'https://www.tohtech.ac.jp/admission/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Tohoku Institute of Technology — Outline, Founded 1964, Yagiyama/Nagamachi Campuses & 2025/2026 Structure', url: 'https://www.tohtech.ac.jp/outline/', readOn: '2026-12-13' },
      { label: 'Tohoku Institute of Technology — Undergraduate Faculties, Courses & AI/Green Offices', url: 'https://www.tohtech.ac.jp/dept/undergraduate/', readOn: '2026-12-13' },
      { label: 'Tohoku Institute of Technology — Admissions Information, 2027 AOVA/Recommendation Tracks & Graduate Schools', url: 'https://www.tohtech.ac.jp/admission/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── INDIA (2 -> unlocks Kanpur, Uttar Pradesh) ──────────────────
  {
    id: 'hbtu-kanpur',
    slug: 'hbtu-kanpur',
    nameEn: 'Harcourt Butler Technical University',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Kanpur',
    established: 1921,
    admissionExams: [
      'CUET UG (published for BS-MS Phase II admissions on hbtu.ac.in/admission-2026-27/)',
      'HBTU Kanpur counselling and programme-specific entrance criteria for B.Tech, Lateral Entry, BBA, B.Pharm, M.Tech, MCA, MBA, M.Sc & Ph.D.',
    ],
    applicationPlatform:
      'HBTU Kanpur admission counselling portal (hbtu.ac.in/admission-2026-27/) for domestic seats; dedicated International/NRI registration & Study in India (SII) portal for overseas seats',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://hbtu.ac.in/about-us/',
    descriptionEn:
      'Harcourt Butler Technical University is a public university in Kanpur, Uttar Pradesh, India, established in 1921.',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to 1921 (formerly HBTI Kanpur) and upgraded to a residential state technical university under Uttar Pradesh Act No. 11 of 2016 (effective 1 September 2016), Harcourt Butler Technical University (HBTU Kanpur) teaches in English across four academic schools covering 13 B.Tech branches, BBA, 11 M.Tech specialisations, MCA, MBA, M.Sc (Physics, Chemistry, Mathematics), and Ph.D. programmes.',
      sourceUrl: 'https://hbtu.ac.in/about-us/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Engineering (Civil, CSE, Electrical, Electronics, Mechanical, IT & MCA)',
        specialization: 'engineering',
        sourceUrl: 'https://hbtu.ac.in/dean-of-academic-affairs/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Chemical Technology (Chemical, Biochemical, Food, Leather, Oil, Paint & Plastic Technology — QIP Ph.D. Centre in Chemical Engg.)',
        specialization: 'engineering',
        sourceUrl: 'https://hbtu.ac.in/about-us/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Basic & Applied Sciences (M.Sc. Physics, Chemistry & Mathematics & Doctoral Research)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://hbtu.ac.in/about-us/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Humanities and Social Sciences & Management Studies (BBA & MBA)',
        specialization: 'business',
        sourceUrl: 'https://hbtu.ac.in/about-us/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Indian applicants apply through HBTU Kanpur’s published 2026–27 admission guidelines and on-campus counselling rounds (including CUET UG for BS-MS and dedicated counselling for B.Tech, B.Pharm, BBA, MCA, M.Tech, M.Sc, and Ph.D.) on hbtu.ac.in/admission-2026-27/.',
        sourceUrl: 'https://hbtu.ac.in/admission-2026-27/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International and NRI applicants register through HBTU’s Dean of International Student Affairs 2026–27 NRI/International portals or the Government of India Study in India (SII) portal while verifying Indian student-visa requirements with official authorities.',
        sourceUrl: 'https://hbtu.ac.in/dean-of-international-student-affair/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'HBTU Kanpur — About University (Founded 1921, UP Act No. 11 of 2016, 4 Schools & 13 B.Tech Branches)', url: 'https://hbtu.ac.in/about-us/', readOn: '2026-12-13' },
      { label: 'HBTU Kanpur — Admission 2026–27 Guidelines & Counselling Notices (incl. CUET UG BS-MS)', url: 'https://hbtu.ac.in/admission-2026-27/', readOn: '2026-12-13' },
      { label: 'HBTU Kanpur — Dean of Academic Affairs & B.Tech Seat Intake Table', url: 'https://hbtu.ac.in/dean-of-academic-affairs/', readOn: '2026-12-13' },
      { label: 'HBTU Kanpur — Dean of International Student Affairs (2026–27 International/NRI & SII Portal)', url: 'https://hbtu.ac.in/dean-of-international-student-affair/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'csjmu-kanpur',
    slug: 'csjmu-kanpur',
    nameEn: 'Chhatrapati Shahu Ji Maharaj University',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Kanpur',
    admissionExams: [
      'CSJMU Kanpur campus-school and affiliated-college admission procedures across B.Tech, Lateral Entry, M.Tech, Law, Management, Sciences, Pharmacy & Health Sciences',
      'International Cell review for overseas applicants across campus UG and PG degrees on csjmu.ac.in/irac/international-cell/',
    ],
    applicationPlatform:
      'Chhatrapati Shahu Ji Maharaj University (CSJMU) official website (csjmu.ac.in / kanpuruniversity.org) and International Cell (irac/international-cell/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://csjmu.ac.in/university/about-university/',
    descriptionEn:
      'Chhatrapati Shahu Ji Maharaj University is a public university in Kanpur, Uttar Pradesh, India.',
    courses: [],
    instructionNote: {
      text: 'Located at Kalyanpur, Kanpur-208024 (formerly Kanpur University), public state university Chhatrapati Shahu Ji Maharaj University (CSJMU) delivers campus-school and affiliated programmes in English and Hindi across Engineering & Technology (UIET), Business Management, Legal Studies, Basic Sciences, Health Sciences, Pharmaceutical Sciences, Agriculture, Hotel Management, Arts & Humanities, and Languages.',
      sourceUrl: 'https://csjmu.ac.in/university/about-university/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Engineering and Technology — UIET (Chemical, CSE, Computer Applications, ECE, Humanities & Social Sciences, Materials/Metallurgical, Mechanical, Vocational)',
        specialization: 'engineering',
        sourceUrl: 'https://csjmu.ac.in/school-of-engineering-and-technology/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Business Management & School of Hotel Management',
        specialization: 'business',
        sourceUrl: 'https://csjmu.ac.in/departments/school-of-business-management/',
        readOn: '2026-12-13',
      },
      {
        name: 'Atal Bihari Vajpayee School of Legal Studies (B.A. LL.B. & B.B.A. LL.B. Hons.)',
        specialization: 'law',
        sourceUrl: 'https://csjmu.ac.in/irac/international-cell/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Health Sciences (BPT, B.Optom., B.Sc. MLT, BMRIT) & School of Pharmaceutical Sciences (B.Pharm, M.Pharm)',
        specialization: 'medicine-health',
        sourceUrl: 'https://csjmu.ac.in/irac/international-cell/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Basic Sciences, School of Arts, Humanities & Social Sciences, School of Languages & School of Advanced Agriculture Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://csjmu.ac.in/university/about-university/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic candidates apply for UIET B.Tech (2026–27), Lateral Entry, M.Tech, Diploma, Vocational, and Ph.D. tracks — alongside CSJMU’s broader campus-school degrees — via official notices published on csjmu.ac.in.',
        sourceUrl: 'https://csjmu.ac.in/school-of-engineering-and-technology/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants enquire and apply across CSJMU’s campus degree catalogues (spanning B.A./B.Sc. Honours, B.A./B.B.A. LL.B., B.Pharm, BPT, B.Optom, BHMCT, and engineering/management tracks) via the International Cell on csjmu.ac.in/irac/international-cell/ while verifying Indian student-visa requirements with official authorities.',
        sourceUrl: 'https://csjmu.ac.in/irac/international-cell/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'CSJMU Kanpur — About University, Kalyanpur Campus, Schools of Study & Official Contacts', url: 'https://csjmu.ac.in/university/about-university/', readOn: '2026-12-13' },
      { label: 'CSJMU Kanpur — UIET School of Engineering & Technology (8 Departments, B.Tech/M.Tech/Ph.D. 2026–27)', url: 'https://csjmu.ac.in/school-of-engineering-and-technology/', readOn: '2026-12-13' },
      { label: 'CSJMU Kanpur — School of Business Management', url: 'https://csjmu.ac.in/departments/school-of-business-management/', readOn: '2026-12-13' },
      { label: 'CSJMU Kanpur — International Cell (Programmes & Global Partnerships)', url: 'https://csjmu.ac.in/irac/international-cell/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
];
