import type { College } from '@/lib/colleges';

/**
 * Wave 19B — Peer-Destination Regional City-Hub Unlockers Across 6 Peer Destinations
 * (16 secular categorized College profiles -> 1,047 -> 1,063 colleges
 * and unlocks 8 brand-new regional city directories [338 -> 346 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Nottingham, England):
 *       1. Nottingham College
 *       2. The University of Law – Nottingham Campus
 *   - Europe (4 -> unlocks Turin, Italy & Maastricht, Netherlands):
 *       3. Accademia Albertina di Belle Arti di Torino
 *       4. IAAD. – Istituto d’Arte Applicata e Design
 *       5. Zuyd University of Applied Sciences
 *       6. VISTA college
 *   - Canada (2 -> unlocks Windsor, Ontario):
 *       7. St. Clair College
 *       8. Windsor Career College
 *   - USA (4 -> unlocks San Diego, California & Durham, North Carolina):
 *       9. San Diego City College
 *      10. San Diego Miramar College
 *      11. North Carolina Central University
 *      12. Durham Technical Community College
 *   - East & Southeast Asia (2 -> unlocks George Town, Penang, Malaysia):
 *      13. Wawasan Open University
 *      14. DISTED College
 *   - India (2 -> unlocks Mangaluru, Karnataka):
 *      15. Nitte (Deemed to be University)
 *      16. Srinivas University
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-13.
 */
export const WAVE19B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── UK & IRELAND (2 -> unlocks Nottingham, England) ────────────
  {
    id: 'nottingham-college',
    slug: 'nottingham-college',
    nameEn: 'Nottingham College',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Nottingham',
    admissionExams: [
      'A-Levels (level 3 progression to HNC/HND, Foundation Degrees & BA (Hons) progression)',
      'BTEC (level 3 progression to HNC/HND, Foundation Degrees & BA (Hons) progression)',
      'Online course application portal (year-round FE applications; full-time university-level courses via UCAS, part-time HE direct to the college)',
    ],
    applicationPlatform:
      'Nottingham College online application portal for FE/19+ and part-time HE courses; UCAS for full-time university-level programmes (nottinghamcollege.ac.uk/contact-us)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.nottinghamcollege.ac.uk/about-us',
    descriptionEn:
      'Nottingham College is a community college in Nottingham, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Nottingham College (URN 130776, UKPRN 10004577) delivers English-medium further education and university-level provision across Nottingham sites including City Hub, High Pavement Sixth Form, Highfields, and Ruddington, spanning Foundation Degrees, BA (Hons) progression awards, and HNC/HND programmes across more than 16 subject areas.',
      sourceUrl: 'https://www.nottinghamcollege.ac.uk/study/university-level',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Computing, IT and Esports, Electrical Engineering & Construction (16–18 & 19+ Course Areas)',
        specialization: 'computing',
        sourceUrl: 'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Electrical Engineering, Construction & Engineering Workshops',
        specialization: 'engineering',
        sourceUrl: 'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Business, Management and Accounts, Catering and Hospitality',
        specialization: 'business',
        sourceUrl: 'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Art and Design, Fashion and Textiles',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Early Years and Education & Access to Higher Education',
        specialization: 'education',
        sourceUrl: 'https://www.nottinghamcollege.ac.uk/study/19-students/full-time-courses',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective FE learners register an account on Nottingham College’s online application portal year-round (part-time courses open from July for September starts); full-time university-level courses apply via UCAS while part-time HE courses apply direct to the college, and ESOL learners apply via centres or BEGIN (0115 978 0942).',
        sourceUrl: 'https://www.nottinghamcollege.ac.uk/contact-us',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Nottingham College — About Us (Corporate Governance & Safeguarding)', url: 'https://www.nottinghamcollege.ac.uk/about-us', readOn: '2026-12-13' },
      { label: 'Nottingham College — School Leavers Courses (16–18, 25 Course Areas)', url: 'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses', readOn: '2026-12-13' },
      { label: 'Nottingham College — Full-Time Courses for 19+ Students (24 Course Areas)', url: 'https://www.nottinghamcollege.ac.uk/study/19-students/full-time-courses', readOn: '2026-12-13' },
      { label: 'Nottingham College — University Level Study (Foundation Degrees, HNC/HND & Campuses)', url: 'https://www.nottinghamcollege.ac.uk/study/university-level', readOn: '2026-12-13' },
      { label: 'Nottingham College — How to Apply for a Part-Time Course', url: 'https://www.nottinghamcollege.ac.uk/study/19-students/how-to-apply-for-a-part-time-course', readOn: '2026-12-13' },
      { label: 'Nottingham College — Contact Us (UCAS Full-Time HE, Direct Part-Time HE & Financial Support)', url: 'https://www.nottinghamcollege.ac.uk/contact-us', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'university-of-law-nottingham',
    slug: 'university-of-law-nottingham',
    nameEn: 'The University of Law – Nottingham Campus',
    type: 'law-school',
    category: 'specialist-school',
    control: 'private',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Nottingham',
    admissionExams: [
      'Undergraduate law and business entry qualifications (including optional foundation-year and accelerated degree pathways)',
      'Postgraduate legal and business programme entry requirements (plus SQE preparation courses for aspiring solicitors; confirm on law.ac.uk)',
    ],
    applicationPlatform:
      'The University of Law course application pages on law.ac.uk (confirm undergraduate, postgraduate, and SQE booking routes directly on law.ac.uk/locations/nottingham/ and law.ac.uk/study/postgraduate/sqe/)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.law.ac.uk/locations/nottingham/',
    descriptionEn:
      'The University of Law – Nottingham Campus is a specialist school in Nottingham, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Situated in Nottingham’s city business district adjacent to Nottingham Castle, The University of Law’s Nottingham campus teaches in English across undergraduate and postgraduate law and business programmes, with over 90% of law lecturers being qualified lawyers alongside an on-site employability and pro bono team.',
      sourceUrl: 'https://www.law.ac.uk/locations/nottingham/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Undergraduate Law & Business Programmes (Including Foundation Year & Accelerated Tracks)',
        specialization: 'law',
        sourceUrl: 'https://www.law.ac.uk/study/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Postgraduate Law & Solicitors Qualifying Examination (SQE) Courses',
        specialization: 'law',
        sourceUrl: 'https://www.law.ac.uk/study/postgraduate/sqe/',
        readOn: '2026-12-13',
      },
      {
        name: 'Postgraduate Business Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.law.ac.uk/study/postgraduate/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective UK and international students study on campus in Nottingham’s city business district; The University of Law lists a GBP 1,000 Nottingham Postgraduate Award for qualifying courses commencing between 1 June 2026 and 31 May 2027 (UK enquiries: 0800 289 997; international: +44 (0) 1483 216 000).',
        sourceUrl: 'https://www.law.ac.uk/locations/nottingham/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Aspiring solicitors in England and Wales prepare for the centralised Solicitors Qualifying Examination (SQE1 and SQE2), with four weeks of Qualifying Work Experience (QWE) inside ULaw’s Legal Advice Centre offered subject to terms and conditions.',
        sourceUrl: 'https://www.law.ac.uk/study/postgraduate/sqe/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'The University of Law — Nottingham Campus (Location, Facilities & GBP 1,000 PG Award)', url: 'https://www.law.ac.uk/locations/nottingham/', readOn: '2026-12-13' },
      { label: 'The University of Law — Undergraduate Law and Business Degrees', url: 'https://www.law.ac.uk/study/undergraduate/', readOn: '2026-12-13' },
      { label: 'The University of Law — Postgraduate Law and Business Degrees', url: 'https://www.law.ac.uk/study/postgraduate/', readOn: '2026-12-13' },
      { label: 'The University of Law — Solicitors Qualifying Examination (SQE) Courses', url: 'https://www.law.ac.uk/study/postgraduate/sqe/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EUROPE (4 -> unlocks Turin, Italy & Maastricht, NL) ────────
  {
    id: 'accademia-albertina-di-belle-arti-di-torino',
    slug: 'accademia-albertina-di-belle-arti-di-torino',
    nameEn: 'Accademia Albertina di Belle Arti di Torino',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'italy',
    city: 'Turin',
    admissionExams: [
      'Mandatory institutional entrance examination for first-cycle (Triennio) and second-cycle (Biennio) fine-arts courses registered online via Isidata',
      'Universitaly portal pre-enrolment required for non-EU international candidates holding foreign secondary or university qualifications',
    ],
    applicationPlatform:
      'Isidata online portal (servizi1.isidata.net — Accademie) plus Universitaly pre-enrolment for non-EU foreign-qualification applicants (albertina-academy.it/didattica/ammissioni/)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://albertina-academy.it/accademia/storia-e-sedi/',
    descriptionEn:
      'Accademia Albertina di Belle Arti di Torino is a specialist school in Turin, Italy.',
    courses: [],
    instructionNote: {
      text: 'Operating under Italy’s Ministry of University and Research (MUR) in Turin (Via Accademia Albertina 6) with historical roots tracing to the 1678 Accademia dei Pittori, Scultori e Architetti and its 1833 refoundation under Carlo Alberto of Savoy, Accademia Albertina teaches fine-arts programmes in Italian.',
      sourceUrl: 'https://albertina-academy.it/accademia/storia-e-sedi/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Scuola di Pittura, Scultura, Decorazione & Grafica d’Arte (Triennio & Biennio)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://albertina-academy.it/didattica/ammissioni/',
        readOn: '2026-12-13',
      },
      {
        name: 'Scenografia, Progettazione Artistica per l’Impresa, Comunicazione, Nuove Tecnologie dell’Arte & Cinema, Fotografia, Audiovisivo',
        specialization: 'architecture-design',
        sourceUrl: 'https://albertina-academy.it/didattica/ammissioni/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Candidates register exclusively online through Isidata for a single Triennio or Biennio entrance exam (for the 2026/2027 academic year, registration ran 13 July–31 August 2026 with entrance exams starting 14 September 2026), uploading self-certified qualification records and valid ID.',
        sourceUrl: 'https://albertina-academy.it/didattica/ammissioni/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Non-EU international applicants holding foreign qualifications must complete pre-enrolment for Accademia di Torino on the Universitaly portal (universitaly.it) and attach proof of Universitaly registration to their Isidata exam submission.',
        sourceUrl: 'https://albertina-academy.it/didattica/ammissioni/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Accademia Albertina di Belle Arti di Torino — Storia e Sedi (1678 Origins & 1833 Refoundation)', url: 'https://albertina-academy.it/accademia/storia-e-sedi/', readOn: '2026-12-13' },
      { label: 'Accademia Albertina di Belle Arti di Torino — Didattica (Triennio & Biennio Study Plans)', url: 'https://albertina-academy.it/didattica/', readOn: '2026-12-13' },
      { label: 'Accademia Albertina di Belle Arti di Torino — Ammissioni (Isidata Dates & Universitaly)', url: 'https://albertina-academy.it/didattica/ammissioni/', readOn: '2026-12-13' },
      { label: 'Accademia Albertina di Belle Arti di Torino — Contatti (Institutional Offices)', url: 'https://albertina-academy.it/contatti/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'iaad-turin',
    slug: 'iaad-turin',
    nameEn: 'IAAD. – Istituto d’Arte Applicata e Design',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    established: 1978,
    region: 'europe',
    country: 'italy',
    city: 'Turin',
    admissionExams: [
      'Upper secondary school diploma (or equivalent foreign qualification verified via a CIMEA Certificate of Comparability) plus a passing grade in IAAD.’s admission interview',
      'Minimum B2 Italian language certification for international students enrolling in Italian-taught undergraduate design courses',
    ],
    applicationPlatform:
      'Direct IAAD. application (motivational letter, optional CV and small portfolio) coordinated with the Turin Guidance Office (iaad.it/en/admissions/)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.iaad.it/en/design-school/turin/',
    descriptionEn:
      'IAAD. – Istituto d’Arte Applicata e Design is a specialist school in Turin, Italy, established in 1978.',
    courses: [],
    instructionNote: {
      text: 'Operating in Turin’s Aurora district (Via Pisa 5/d and Corso Regio Parco 15, 10152 Torino) inside a repurposed 3,000-square-metre historic industrial building adjacent to Nuvola Lavazza, IAAD. runs Turin design classes, exhibitions, conferences, and workshops.',
      sourceUrl: 'https://www.iaad.it/en/design-school/turin/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Three-Year Bachelor’s & Applied Arts / Design Programmes (Turin Campus)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.iaad.it/en/admissions/',
        readOn: '2026-12-13',
      },
      {
        name: 'Humanistic Culture, Design Research & Communication Practice',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.iaad.it/en/design-school/about-iaad/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants hold an upper secondary school diploma, may book a Guidance Office meeting before applying, submit a motivational letter (plus optional CV and small portfolio), and complete the admission interview assessing analytical skills and motivation.',
        sourceUrl: 'https://www.iaad.it/en/admissions/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Foreign applicants must obtain a CIMEA Certificate of Comparability to verify their secondary qualification (a required condition for admission) and present official B2-level Italian certification for Italian-taught bachelor’s courses unless exempt under annual Italian Ministry rules.',
        sourceUrl: 'https://www.iaad.it/en/admissions/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'IAAD. — Turin Campus (Via Pisa 5/d & Aurora District Facilities)', url: 'https://www.iaad.it/en/design-school/turin/', readOn: '2026-12-13' },
      { label: 'IAAD. — About IAAD. (Founded 1978, Mission & Design Community)', url: 'https://www.iaad.it/en/design-school/about-iaad/', readOn: '2026-12-13' },
      { label: 'IAAD. — Admissions (Interview, B2 Italian & CIMEA Comparability)', url: 'https://www.iaad.it/en/admissions/', readOn: '2026-12-13' },
      { label: 'IAAD. — Turin Campus Contacts (Institutional Offices)', url: 'https://www.iaad.it/en/design-school/contacts/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'zuyd-university-of-applied-sciences',
    slug: 'zuyd-university-of-applied-sciences',
    nameEn: 'Zuyd University of Applied Sciences',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Maastricht',
    admissionExams: [
      'IB (International Baccalaureate Diploma or IB Career-related Certificate)',
      'Abitur (German Allgemeine Hochschulreife or Fachhochschulreife)',
      'A-Levels (UK GCSEs in 4 subjects + 2 GCE AS-Levels or 2 GCE A-Levels across 6 subjects)',
      'Dutch higher secondary diploma or equivalent (European Baccalaureate or US High School >=3.0 GPA); Bachelor’s degree for Master’s entry',
    ],
    applicationPlatform:
      'Studielink registration and Zuyd programme-level admission workflow with authenticated diploma/transcript verification (zuyd.nl/en/programme-choice/admission-and-registration)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.zuyd.nl/en/about-zuyd',
    descriptionEn:
      'Zuyd University of Applied Sciences is a public university in Maastricht, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Enrolling approximately 13,000 students across more than 50 programmes, 37 research groups, 2,000 employees, and 11 locations, Zuyd University of Applied Sciences adheres to the Dutch Code of Conduct for International Students.',
      sourceUrl: 'https://www.zuyd.nl/en/about-zuyd',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Hotel Management & Master Facility and Real Estate Management (Bethlehemweg, Maastricht)',
        specialization: 'business',
        sourceUrl: 'https://www.zuyd.nl/en/locations-and-contact',
        readOn: '2026-12-13',
      },
      {
        name: 'Conservatorium Maastricht — Music & Master of Music (Bonnefantenstraat, Maastricht)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.zuyd.nl/en/locations-and-contact',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering, Built Environment, Applied Science & Circular Cities (Nieuw Eyckholt)',
        specialization: 'engineering',
        sourceUrl: 'https://www.zuyd.nl/en/locations-and-contact',
        readOn: '2026-12-13',
      },
      {
        name: 'ICT & Business Process Analytics (Nieuw Eyckholt)',
        specialization: 'computing',
        sourceUrl: 'https://www.zuyd.nl/en/locations-and-contact',
        readOn: '2026-12-13',
      },
      {
        name: 'Nursing, Physiotherapy, Occupational Therapy, Speech Therapy & Healthcare Innovation',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.zuyd.nl/en/locations-and-contact',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'EU/EEA students without a prior equivalent Dutch degree pay the statutory Dutch tuition fee set annually by the Dutch government, while non-EU/EEA students and second-degree students pay Zuyd’s institutional tuition fee.',
        sourceUrl: 'https://www.zuyd.nl/en/programme-choice/tuition-fees',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants hold a secondary diploma equivalent to Dutch higher secondary education (such as IB, European Baccalaureate, Abitur/Fachhochschulreife, US >=3.0 GPA, or UK GCSE + GCE A-Levels) for Bachelor’s entry or a related Bachelor’s for Master’s entry, providing authenticated copies and official English translations where issued outside Dutch, English, German, French, or Spanish.',
        sourceUrl: 'https://www.zuyd.nl/en/programme-choice/admission-and-registration',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Zuyd University of Applied Sciences — About Zuyd (Figures & International Code of Conduct)', url: 'https://www.zuyd.nl/en/about-zuyd', readOn: '2026-12-13' },
      { label: 'Zuyd University of Applied Sciences — Programme Choice & Maastricht Student Life', url: 'https://www.zuyd.nl/en/programme-choice', readOn: '2026-12-13' },
      { label: 'Zuyd University of Applied Sciences — Admission and Registration (International Diplomas)', url: 'https://www.zuyd.nl/en/programme-choice/admission-and-registration', readOn: '2026-12-13' },
      { label: 'Zuyd University of Applied Sciences — Tuition Fees (Statutory vs Institutional)', url: 'https://www.zuyd.nl/en/programme-choice/tuition-fees', readOn: '2026-12-13' },
      { label: 'Zuyd University of Applied Sciences — Locations and Contact (Maastricht & Heerlen Campuses)', url: 'https://www.zuyd.nl/en/locations-and-contact', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'vista-college-maastricht',
    slug: 'vista-college-maastricht',
    nameEn: 'VISTA college',
    type: 'community-college',
    category: 'community-college',
    region: 'europe',
    country: 'netherlands',
    city: 'Maastricht',
    admissionExams: [
      'Dutch statutory MBO Levels 1–4 (Entree through Niveau 4) eligibility under Centraal Aanmelden MBO (CAMBO) for BOL full-time or BBL apprenticeship pathways',
      'Employer details required at registration for work-based BBL programmes; DigiD or non-DigiD CAMBO account registration',
    ],
    applicationPlatform:
      'Centraal Aanmelden MBO (CAMBO) accessed directly via vistacollege.nl/studeren/aanmelden (with or without DigiD)',
    programLevels: ['associate'],
    englishTaught: false,
    websiteUrl: 'https://vistacollege.nl/organisatorische-informatie',
    descriptionEn:
      'VISTA college is a community college in Maastricht, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Operating across South Limburg with a principal Maastricht campus at Sibemaweg 20 (6224 DC Maastricht; postal Postbus 1825, 6201 BV Maastricht) alongside Heerlen and regional sites, VISTA college provides Dutch-taught regional vocational education.',
      sourceUrl: 'https://vistacollege.nl/contact',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Mechatronics, Aviation Technology, Electrical & Built Environment (MBO Levels 1–4)',
        specialization: 'engineering',
        sourceUrl: 'https://vistacollege.nl/studeren/mbo-opleidingen',
        readOn: '2026-12-13',
      },
      {
        name: 'ICT & Geo, Data and Design (MBO)',
        specialization: 'computing',
        sourceUrl: 'https://vistacollege.nl/studeren/mbo-opleidingen',
        readOn: '2026-12-13',
      },
      {
        name: 'Commerce, Entrepreneurship, Finance, Logistics, Hospitality & Tourism (MBO)',
        specialization: 'business',
        sourceUrl: 'https://vistacollege.nl/studeren/mbo-opleidingen',
        readOn: '2026-12-13',
      },
      {
        name: 'Care, Welfare, Medical Assisting & Social Care (Zorg & Welzijn)',
        specialization: 'medicine-health',
        sourceUrl: 'https://vistacollege.nl/studeren/mbo-opleidingen',
        readOn: '2026-12-13',
      },
      {
        name: 'Culture, Creative Media Design & Pedagogical Work (MBO)',
        specialization: 'media-communication',
        sourceUrl: 'https://vistacollege.nl/studeren/mbo-opleidingen',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students select a programme, learning track (BOL or BBL), and campus location on vistacollege.nl and submit registration through Centraal Aanmelden MBO (CAMBO) using DigiD and an email address (plus employer details for BBL apprenticeships).',
        sourceUrl: 'https://vistacollege.nl/studeren/aanmelden',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Applicants who do not hold and cannot request a DigiD can create a Centraal Aanmelden MBO account without DigiD on vistacollege.nl/studeren/aanmelden.',
        sourceUrl: 'https://vistacollege.nl/studeren/aanmelden',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'VISTA college — Organisatorische Informatie (Strategic Direction & Governance)', url: 'https://vistacollege.nl/organisatorische-informatie', readOn: '2026-12-13' },
      { label: 'VISTA college — Aanmelden voor een MBO-Opleiding (CAMBO with/without DigiD)', url: 'https://vistacollege.nl/studeren/aanmelden', readOn: '2026-12-13' },
      { label: 'VISTA college — MBO-Opleidingen (Levels 1–4, BOL/BBL & Maastricht Locations)', url: 'https://vistacollege.nl/studeren/mbo-opleidingen', readOn: '2026-12-13' },
      { label: 'VISTA college — Contact & Locaties (Sibemaweg 20 Maastricht & Servicedesk)', url: 'https://vistacollege.nl/contact', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── CANADA (2 -> unlocks Windsor, Ontario) ─────────────────────
  {
    id: 'st-clair-college-windsor',
    slug: 'st-clair-college-windsor',
    nameEn: 'St. Clair College',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Windsor',
    admissionExams: [
      'OSSD (Ontario Secondary School Diploma, or GED / CAEC equivalence / Mature Student status aged 19+)',
      'Programme-specific prerequisites plus February 1 (Fall) / September 15 (Winter) Ontario Colleges Equal Consideration dates for oversubscribed programmes',
    ],
    applicationPlatform:
      'Ontario Colleges (ontariocolleges.ca) for domestic applicants and St. Clair College International online portal (stclaircollege.ca/international)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.stclaircollege.ca/programs',
    descriptionEn:
      'St. Clair College is a community college in Windsor, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'Located in Windsor, Ontario — Canada’s southernmost city on the Detroit River border with the United States — St. Clair College teaches in English and supports international learners with English as a Second Language (ESL), housing, and Post Graduation Work Permit (PGWP) eligible programme lists.',
      sourceUrl: 'https://www.stclaircollege.ca/international',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering Technologies, Robotics, Automotive Product Design, Civil & Power Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.stclaircollege.ca/programs',
        readOn: '2026-12-13',
      },
      {
        name: 'Computer Programming, Networking, Cybersecurity & Data Analytics',
        specialization: 'computing',
        sourceUrl: 'https://www.stclaircollege.ca/programs',
        readOn: '2026-12-13',
      },
      {
        name: 'Nursing (BScN), Dental Hygiene, Paramedic, Pharmacy Technician & Medical Laboratory Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.stclaircollege.ca/programs',
        readOn: '2026-12-13',
      },
      {
        name: 'Honours BBA (ICT), Accounting, Finance, Marketing, HR & Logistics Systems',
        specialization: 'business',
        sourceUrl: 'https://www.stclaircollege.ca/programs',
        readOn: '2026-12-13',
      },
      {
        name: 'Social Justice & Legal Studies (Honours BAA), Paralegal & Police Foundations',
        specialization: 'law',
        sourceUrl: 'https://www.stclaircollege.ca/programs',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants apply and confirm offers online through Ontario Colleges; Equal Consideration Dates are February 1 for Fall term and September 15 for Winter term (essential for oversubscribed health programmes such as Nursing BScN, Dental Hygiene, Sonography, Medical Laboratory Science, Paramedic, and Practical Nursing), with later seats filled first-come, first-served.',
        sourceUrl: 'https://www.stclaircollege.ca/programs/admission-procedures',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International and U.S. students apply through St. Clair College’s International Students portal, reviewing published tuition fees, English as a Second Language (ESL) options, PGWP-eligible programme lists, and visa information.',
        sourceUrl: 'https://www.stclaircollege.ca/international',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'St. Clair College — Admission Procedures (OSSD, Equal Consideration Dates & Mature/GED/CAEC)', url: 'https://www.stclaircollege.ca/programs/admission-procedures', readOn: '2026-12-13' },
      { label: 'St. Clair College — Our Programs Directory (Diplomas, Degrees & Health Tracks)', url: 'https://www.stclaircollege.ca/programs', readOn: '2026-12-13' },
      { label: 'St. Clair College — International & U.S. Students (Windsor Campus & International Services)', url: 'https://www.stclaircollege.ca/international', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'windsor-career-college',
    slug: 'windsor-career-college',
    nameEn: 'Windsor Career College',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'private',
    institutionLabel: 'private career college',
    established: 2002,
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Windsor',
    admissionExams: [
      'Ontario Career Colleges Act, 2005 career-diploma admission consultation and programme-specific entrance checks with Windsor Campus admissions staff',
      'Status-in-Canada verification (Canadian citizens, permanent residents, international students, and eligible permit holders) during campus enrolment',
    ],
    applicationPlatform:
      'Direct Windsor Career College campus admissions enquiry and enrolment (windsorcareercollege.ca/contact-us-windsor-campus)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://windsorcareercollege.ca/about-windsor-career-college',
    descriptionEn:
      'Windsor Career College is a private career college in Windsor, Ontario, Canada, established in 2002.',
    courses: [],
    instructionNote: {
      text: 'Registered as a Career College under the Ontario Career Colleges Act, 2005 and a member of Career College Ontario (CCO) and the National Association of Career Colleges (NACC), Windsor Career College operates its Windsor campus at 235 Eugenie Street West, Suite 200, teaching English-medium career diplomas.',
      sourceUrl: 'https://windsorcareercollege.ca/about-windsor-career-college',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Healthcare Diplomas (NACC Personal Support Worker, Physical Therapist Assistant, Pharmacy Assistant & Medical Office Administration)',
        specialization: 'medicine-health',
        sourceUrl: 'https://windsorcareercollege.ca/about-windsor-career-college',
        readOn: '2026-12-13',
      },
      {
        name: 'Computer Networking & Security and Artificial Intelligence & Machine Learning Diploma',
        specialization: 'computing',
        sourceUrl: 'https://windsorcareercollege.ca/about-windsor-career-college',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering Design & Drafting Technologist & Graphic Design',
        specialization: 'engineering',
        sourceUrl: 'https://windsorcareercollege.ca/about-windsor-career-college',
        readOn: '2026-12-13',
      },
      {
        name: 'Legal Office Administration & Office Administration',
        specialization: 'business',
        sourceUrl: 'https://windsorcareercollege.ca/about-windsor-career-college',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students contact the Windsor Campus (235 Eugenie Street West, Suite 200, Windsor, ON N8X 2X7; telephone 519-971-8066 ext. 1 or 2; toll-free 1-800-290-7099) to verify intake start dates, programme prerequisites, financial assistance, and status-in-Canada admissions eligibility.',
        sourceUrl: 'https://windsorcareercollege.ca/contact-us-windsor-campus',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Windsor Career College — About Us (Ontario Career Colleges Act 2005 & Windsor Address)', url: 'https://windsorcareercollege.ca/about-windsor-career-college', readOn: '2026-12-13' },
      { label: 'Windsor Career College — Contact Windsor Campus (Hours, Address & Enquiries)', url: 'https://windsorcareercollege.ca/contact-us-windsor-campus', readOn: '2026-12-13' },
      { label: 'Windsor Career College — Campus Experience & Programme List', url: 'https://windsorcareercollege.ca/campus-experience', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── USA (4 -> unlocks San Diego, CA & Durham, NC) ──────────────
  {
    id: 'san-diego-city-college',
    slug: 'san-diego-city-college',
    nameEn: 'San Diego City College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'San Diego',
    admissionExams: [
      'Open-enrollment California Community College admission via San Diego Community College District (SDCCD) for Associate in Arts, Associate in Science, Certificate, UC/CSU transfer, and Bachelor’s in Cyber Security and Analysis',
      'International F-1 application and English proficiency checks coordinated through SDCCD International Students admissions',
    ],
    applicationPlatform:
      'SDCCD online admissions portal (sdccd.edu/students/admissions/index.aspx) and San Diego City College Future Students hub',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.sdcity.edu/about/index.aspx',
    descriptionEn:
      'San Diego City College is a community college in San Diego, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Part of the San Diego Community College District serving approximately 100,000 students annually across three credit colleges (City, Mesa, and Miramar) and over 400 areas of study, San Diego City College teaches in English across associate degrees, certificates of achievement, bachelor’s options, and UC/CSU transfer tracks.',
      sourceUrl: 'https://www.sdccd.edu/students/admissions/index.aspx',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Cyber Security and Analysis Bachelor’s Degree & Computing Pathways',
        specialization: 'computing',
        sourceUrl: 'https://www.sdcity.edu/academics/index.aspx',
        readOn: '2026-12-13',
      },
      {
        name: 'Honors Program & Transfer Pathways to University of California, CSU & Private Universities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.sdcity.edu/academics/index.aspx',
        readOn: '2026-12-13',
      },
      {
        name: 'Academic and Career Technical Education (Certificates & Associate Degrees)',
        specialization: 'business',
        sourceUrl: 'https://www.sdcity.edu/about/index.aspx',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective learners apply online through San Diego Community College District Admissions for Associate in Arts, Associate in Science, Certificate of Achievement, bachelor’s, or four-year university transfer pathways.',
        sourceUrl: 'https://www.sdccd.edu/students/admissions/index.aspx',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants follow SDCCD’s International Students admissions procedures linked from sdccd.edu/students/admissions/index.aspx and confirm current F-1 student-visa rules on travel.state.gov.',
        sourceUrl: 'https://www.sdccd.edu/students/admissions/index.aspx',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'San Diego City College — About the College (Downtown San Diego & Mission)', url: 'https://www.sdcity.edu/about/index.aspx', readOn: '2026-12-13' },
      { label: 'San Diego City College — Academics (Cyber Security Bachelor’s, Honors & Career Pathways)', url: 'https://www.sdcity.edu/academics/index.aspx', readOn: '2026-12-13' },
      { label: 'San Diego City College — Future Students (1313 Park Boulevard Address & Resources)', url: 'https://www.sdcity.edu/future-students/index.aspx', readOn: '2026-12-13' },
      { label: 'San Diego City College — Contact the College (Hours & Outreach)', url: 'https://www.sdcity.edu/about/contact.aspx', readOn: '2026-12-13' },
      { label: 'San Diego Community College District — Admissions Overview', url: 'https://www.sdccd.edu/students/admissions/index.aspx', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'san-diego-miramar-college',
    slug: 'san-diego-miramar-college',
    nameEn: 'San Diego Miramar College',
    type: 'community-college',
    category: 'community-college',
    established: 1969,
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'San Diego',
    admissionExams: [
      'TOEFL iBT (minimum 61 iBT / 500 PBT / 173 CBT; school code 4728; international F-1 applicants)',
      'Open admission via CCCStart (start.sdccd.edu) for high-school diploma/equivalency holders or adults aged 18+ (provisional admission)',
    ],
    applicationPlatform:
      'CCCStart / SDCCD online admissions (start.sdccd.edu) and Miramar College Admissions & Records / International Student Services',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://sdmiramar.edu/about',
    descriptionEn:
      'San Diego Miramar College is a community college in San Diego, California, USA, established in 1969.',
    courses: [],
    instructionNote: {
      text: 'Located in Mira Mesa, San Diego and accredited by ACCJC/WASC, San Diego Miramar College serves 14,000 students annually in English across 70 associate degrees and 90 career technical certificates (164 awards across 40 programmes), hosting the Southern California Biotechnology Center, Advanced Transportation and Energy Center, and San Diego Regional Public Safety Institute.',
      sourceUrl: 'https://sdmiramar.edu/about',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Southern California Biotechnology Center & Natural Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://sdmiramar.edu/about',
        readOn: '2026-12-13',
      },
      {
        name: 'Advanced Transportation & Energy Center, FAA-Certified Aviation & Automotive/Diesel',
        specialization: 'engineering',
        sourceUrl: 'https://sdmiramar.edu/about',
        readOn: '2026-12-13',
      },
      {
        name: 'ABA-Approved Paralegal & San Diego Regional Public Safety Institute',
        specialization: 'law',
        sourceUrl: 'https://sdmiramar.edu/about',
        readOn: '2026-12-13',
      },
      {
        name: 'Fire Technology, EMT & Allied Career Technical Certificates',
        specialization: 'medicine-health',
        sourceUrl: 'https://sdmiramar.edu/about',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Admission is open to high-school diploma/equivalency holders or adults aged 18+ (provisional admission) via the free online CCCStart journey at start.sdccd.edu (Admissions & Records: K1-207, 619-388-7844; bachelor’s CCPG fee-waiver applicants file FAFSA or California Dream Act per Education Code §78042(c)).',
        sourceUrl: 'https://sdmiramar.edu/services/admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants submit official TOEFL scores (minimum 61 iBT / 500 written / 173 computer-based; school code 4728; waivable with English-medium country system or US college English composition grade C or better), attend mandatory 2-day orientation ~3 weeks before classes, and maintain full-time enrolment of at least 12 units per semester.',
        sourceUrl: 'https://sdmiramar.edu/services/international-students/requirements',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'San Diego Miramar College — About Miramar (Founded 1969, ACCJC Accreditation & Centres)', url: 'https://sdmiramar.edu/about', readOn: '2026-12-13' },
      { label: 'San Diego Miramar College — Admissions & Records (CCCStart & Eligibility)', url: 'https://sdmiramar.edu/services/admissions', readOn: '2026-12-13' },
      { label: 'San Diego Miramar College — International Student Admission Requirements (TOEFL 61 & 12-Unit Rule)', url: 'https://sdmiramar.edu/services/international-students/requirements', readOn: '2026-12-13' },
      { label: 'San Diego Miramar College — Contact Miramar', url: 'https://sdmiramar.edu/contact', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'north-carolina-central-university',
    slug: 'north-carolina-central-university',
    nameEn: 'North Carolina Central University',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Durham',
    admissionExams: [
      'TOEFL iBT (minimum 4 / 61 old scale iBT or 500 PBT; TOEFL Essentials not accepted; international applicants)',
      'IELTS (minimum 6; international applicants)',
      'PTE Academic (minimum 44; international applicants)',
      'Duolingo (minimum 105; international applicants)',
      'SAT (critical reading 450 old SAT / 25 redesigned SAT; international English proof option)',
      'Rolling undergraduate admission review plus separate Graduate and School of Law applications',
    ],
    applicationPlatform:
      'NCCU online admissions portals for Undergraduate On-Campus, NCCU Online, Graduate (including CSDCAS for Communication Disorders & Flight Path Online MBA), and School of Law (nccu.edu/admissions)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.nccu.edu/academics',
    descriptionEn:
      'North Carolina Central University is a public university in Durham, North Carolina, USA.',
    courses: [],
    instructionNote: {
      text: 'A public university in Durham, North Carolina, North Carolina Central University teaches in English across nearly 100 undergraduate bachelor’s fields, over 30 graduate programmes (including Ph.D. in Integrated Biosciences and Ed.D. in Counseling), and for-credit and continuing-education certificates.',
      sourceUrl: 'https://www.nccu.edu/academics',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Pharmaceutical Sciences, Nursing & Ph.D. in Integrated Biosciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nccu.edu/academics',
        readOn: '2026-12-13',
      },
      {
        name: 'MBA Online (Flight Path) & School of Graduate Studies',
        specialization: 'business',
        sourceUrl: 'https://www.nccu.edu/admissions/graduate-admissions',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.nccu.edu/admissions/graduate-admissions',
        readOn: '2026-12-13',
      },
      {
        name: 'Jazz Studies, Mass Communication & Arts/Humanities',
        specialization: 'media-communication',
        sourceUrl: 'https://www.nccu.edu/academics',
        readOn: '2026-12-13',
      },
      {
        name: 'Psychology, Criminal Justice & Ed.D. in Counseling, Counselor Education and Supervision',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nccu.edu/academics',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic graduate applicants select their matching applicant track on nccu.edu/admissions/graduate-admissions (Current/Readmit/Alumni, Online MBA Flight Path, CSDCAS Communication Disorders, or All Other Graduate Applicants; School of Law applicants apply separately through the School of Law).',
        sourceUrl: 'https://www.nccu.edu/admissions/graduate-admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants meet published Fall (April 1) and Spring (September 1) deadlines with a USD 50 non-refundable application fee, certified English in-country police clearance (notarised translation if non-English), Financial Statement Certificate of Eligibility, and qualifying TOEFL/IELTS/PTE/Duolingo/Cambridge C1/SAT English proof (SpanTran credential evaluation discount available).',
        sourceUrl: 'https://www.nccu.edu/admissions/international-students',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'North Carolina Central University — Division of Academic Affairs (100 UG & 30+ Graduate Programmes)', url: 'https://www.nccu.edu/academics', readOn: '2026-12-13' },
      { label: 'North Carolina Central University — Apply Now Hub (UG, Online, Visiting & Graduate)', url: 'https://www.nccu.edu/admissions', readOn: '2026-12-13' },
      { label: 'North Carolina Central University — Undergraduate Admissions (Rolling Review & Early College)', url: 'https://www.nccu.edu/admissions/undergraduate-admissions', readOn: '2026-12-13' },
      { label: 'North Carolina Central University — Graduate Admissions (CSDCAS, MBA & School of Law)', url: 'https://www.nccu.edu/admissions/graduate-admissions', readOn: '2026-12-13' },
      { label: 'North Carolina Central University — International Students (Deadlines, USD 50 Fee & English Scores)', url: 'https://www.nccu.edu/admissions/international-students', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'durham-technical-community-college',
    slug: 'durham-technical-community-college',
    nameEn: 'Durham Technical Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'North Carolina',
    city: 'Durham',
    admissionExams: [
      'Open-enrollment North Carolina community college admissions, placement testing where applicable, Dual Enrollment, and Health and Wellness programme entry',
      'Non-U.S. Student admissions and English Language Programs coordinated through the Center for the Global Learner (cgl@durhamtech.edu)',
    ],
    applicationPlatform:
      'Durham Tech Admissions, Registration, and Records online enrolment & Self-Service portal (durhamtech.edu/admissions-and-enrollment)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.durhamtech.edu/programs-pathways',
    descriptionEn:
      'Durham Technical Community College is a community college in Durham, North Carolina, USA.',
    courses: [],
    instructionNote: {
      text: 'Operating its Main Campus at 1637 East Lawson Street, Durham, NC 27703, Durham Technical Community College teaches in English across seven Guided Career Pathways, university transfer tracks, continuing education, dual enrollment, and English Language Programs.',
      sourceUrl: 'https://www.durhamtech.edu/programs-pathways',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Information Technology Pathway (Cybersecurity, Software Development & Network Administration)',
        specialization: 'computing',
        sourceUrl: 'https://www.durhamtech.edu/programs-pathways',
        readOn: '2026-12-13',
      },
      {
        name: 'Building, Engineering, & Skilled Trades Pathway',
        specialization: 'engineering',
        sourceUrl: 'https://www.durhamtech.edu/programs-pathways',
        readOn: '2026-12-13',
      },
      {
        name: 'Health & Wellness Pathway',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.durhamtech.edu/programs-pathways',
        readOn: '2026-12-13',
      },
      {
        name: 'Business & Entrepreneurship Pathway',
        specialization: 'business',
        sourceUrl: 'https://www.durhamtech.edu/programs-pathways',
        readOn: '2026-12-13',
      },
      {
        name: 'Science & Math, Creative & Liberal Arts, and Human Services & Public Safety Pathways',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.durhamtech.edu/programs-pathways',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective curriculum, continuing-education, visiting, dual-enrollment, and Health & Wellness students apply through Admissions, Registration, and Records (Wynn Center, Building 10, Room 201; admissions@durhamtech.edu; 919-536-7200 ext. 1800) with placement testing and career/student services.',
        sourceUrl: 'https://www.durhamtech.edu/admissions-and-enrollment',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International students coordinate directly with Durham Tech’s Center for the Global Learner (Main Campus, White Building, Building 1, Room 148; cgl@durhamtech.edu; 919-536-7264).',
        sourceUrl: 'https://www.durhamtech.edu/contact-us',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Durham Technical Community College — Programs & Guided Career Pathways', url: 'https://www.durhamtech.edu/programs-pathways', readOn: '2026-12-13' },
      { label: 'Durham Technical Community College — Admissions and Enrollment (Tracks, Hours & Address)', url: 'https://www.durhamtech.edu/admissions-and-enrollment', readOn: '2026-12-13' },
      { label: 'Durham Technical Community College — Contact Us (Admissions, Advising & Center for the Global Learner)', url: 'https://www.durhamtech.edu/contact-us', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EAST & SOUTHEAST ASIA (2 -> unlocks George Town, Penang) ───
  {
    id: 'wawasan-open-university',
    slug: 'wawasan-open-university',
    nameEn: 'Wawasan Open University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'George Town',
    admissionExams: [
      'Malaysian Qualifications Agency (MQA)-accredited standard academic entry for Diploma, Bachelor’s, Master’s, and Doctorate/PhD tracks',
      'Accreditation of Prior Experiential Learning (APEL A for admission via work experience, APEL C for credit exemptions, and APEL M for stackable microcredentials)',
    ],
    applicationPlatform:
      'Direct WOU online application portal with Open Distance Learning (ODL), hybrid, and on-campus (OCL) enrolment (wou.edu.my/admissions-overview/)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.wou.edu.my/admissions-overview/',
    descriptionEn:
      'Wawasan Open University is a private university in George Town, Malaysia.',
    courses: [],
    instructionNote: {
      text: 'Registered as Wawasan Open University [DU013(P)] with its Main Campus at 54 Jalan Sultan Ahmad Shah (10050 Penang) and City Campus at 7, 9, 13 Gat Lebuh China (10300 George Town, Penang), WOU teaches in English across Open Distance Learning (ODL) and On-Campus Learning (OCL) programmes spanning Diploma, Bachelor, Master, and Doctorate levels.',
      sourceUrl: 'https://www.wou.edu.my/contact-us/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Business & Administration',
        specialization: 'business',
        sourceUrl: 'https://www.wou.edu.my/our-study-programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Technology & Engineering Science (Including Smart Manufacturing & PhD Engineering Science)',
        specialization: 'engineering',
        sourceUrl: 'https://www.wou.edu.my/our-study-programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Digital Technology (Including Master in Data Science)',
        specialization: 'computing',
        sourceUrl: 'https://www.wou.edu.my/our-study-programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Education, Humanities & Social Sciences',
        specialization: 'education',
        sourceUrl: 'https://www.wou.edu.my/our-study-programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Graduate Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.wou.edu.my/our-study-programmes/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective learners apply directly online across accredited Bachelor’s, Master’s, Doctorate/PhD, or individual courses — either via standard academic credentials or through APEL (Accreditation of Prior Experiential Learning) for work-experience entry and credit exemptions, with course materials and tutor/learning-centre access included in registration fees.',
        sourceUrl: 'https://www.wou.edu.my/admissions-overview/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Wawasan Open University — Admissions Overview (APEL, Fees & Entry Tracks)', url: 'https://www.wou.edu.my/admissions-overview/', readOn: '2026-12-13' },
      { label: 'Wawasan Open University — Our Study Programmes (Five Schools & MQA-Listed Degrees)', url: 'https://www.wou.edu.my/our-study-programmes/', readOn: '2026-12-13' },
      { label: 'Wawasan Open University — Bachelor Programmes', url: 'https://www.wou.edu.my/programmes/bachelor/', readOn: '2026-12-13' },
      { label: 'Wawasan Open University — Master Programmes', url: 'https://www.wou.edu.my/programmes/master/', readOn: '2026-12-13' },
      { label: 'Wawasan Open University — Contact Us (Main Campus Penang & George Town City Campus)', url: 'https://www.wou.edu.my/contact-us/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'disted-college-penang',
    slug: 'disted-college-penang',
    nameEn: 'DISTED College',
    type: 'business-school',
    category: 'specialist-school',
    control: 'private',
    established: 1987,
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'George Town',
    admissionExams: [
      'Secondary qualifications for Pre-University (Cambridge A-Level, South Australian Certificate of Education [SACE International], Foundation in Science, Foundation in Arts) and Diploma entry',
      'Pre-university or diploma credentials for Bachelor degree pathways (including collaborative degrees with HELP University) and Certificate in Intensive English where required',
    ],
    applicationPlatform:
      'Direct DISTED College admissions for Malaysian and international applicants at Main Campus George Town (disted.edu.my/programmes/)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.disted.edu.my/about-us/',
    descriptionEn:
      'DISTED College is a specialist school in George Town, Malaysia, established in 1987.',
    courses: [],
    instructionNote: {
      text: 'Operating its Main Campus at 340 Macalister Road, 10450 George Town, Penang, DISTED College teaches in English across Pre-University (Cambridge A-Level, SACE International, Foundation in Science/Arts), Certificate, Diploma, and Bachelor Degree programmes spanning five academic schools.',
      sourceUrl: 'https://www.disted.edu.my/programmes/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Business & Hospitality',
        specialization: 'business',
        sourceUrl: 'https://www.disted.edu.my/programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Computing & Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.disted.edu.my/programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Communication, Arts & Multimedia',
        specialization: 'media-communication',
        sourceUrl: 'https://www.disted.edu.my/programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Psychology',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.disted.edu.my/programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'Pre-University Programmes (Cambridge A-Level, SACE International, Foundation in Science & Arts)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.disted.edu.my/programme-category-pre-university/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Malaysian and international students apply directly to DISTED College (340 Macalister Road, 10450 George Town, Penang; +60 4-202 3327; enquiries@disted.edu.my) across Certificate, Pre-University, Foundation, Diploma, and Bachelor degree pathways including collaborative degrees with HELP University.',
        sourceUrl: 'https://www.disted.edu.my/programmes/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'DISTED College — About Us (Established 1987, Levels & Academic Fields)', url: 'https://www.disted.edu.my/about-us/', readOn: '2026-12-13' },
      { label: 'DISTED College — Programmes (Five Schools, HELP Collaboration & George Town Address)', url: 'https://www.disted.edu.my/programmes/', readOn: '2026-12-13' },
      { label: 'DISTED College — Pre-University Programmes (Cambridge A-Level, SACE International & Foundations)', url: 'https://www.disted.edu.my/programme-category-pre-university/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── INDIA (2 -> unlocks Mangaluru, Karnataka) ──────────────────
  {
    id: 'nitte-university',
    slug: 'nitte-university',
    nameEn: 'Nitte (Deemed to be University)',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Karnataka',
    city: 'Mangaluru',
    admissionExams: [
      'Online programme-wise admissions across UG, PG, Fellowship, and PhD tracks published on nitte.edu.in/admissions.php (confirm national statutory counselling rules where applicable to medical/dental seats)',
      'General and NRI/international admission categories listed on Nitte (Deemed to be University)’s annual fee and admissions schedule',
    ],
    applicationPlatform:
      'Nitte (Deemed to be University) Apply Online portal (nitte.edu.in/admissions.php; Admissions Office: info@nitte.edu.in)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://nitte.edu.in/aboutNitte.php',
    descriptionEn:
      'Nitte (Deemed to be University) is a private university in Mangaluru, Karnataka, India.',
    courses: [],
    instructionNote: {
      text: 'Spread across 52 acres in the Deralakatte-Paneer area of Mangaluru (University Enclave, Medical Sciences Complex, Deralakatte, Mangaluru 575018) with NAAC A+ accreditation (2021), Nitte (Deemed to be University) teaches in English across more than 160 programmes spanning health sciences, biological sciences, communication, engineering, architecture, and management.',
      sourceUrl: 'https://nitte.edu.in/aboutNitte.php',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'K.S. Hegde Medical Academy, A.B. Shetty Memorial Institute of Dental Sciences, NGSM Institute of Pharmaceutical Sciences, Nitte Usha Institute of Nursing Sciences & Allied Health / Physiotherapy Institutes (Mangaluru)',
        specialization: 'medicine-health',
        sourceUrl: 'https://nitte.edu.in/admissions.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Nitte University Centre for Science Education & Research (NUCSER, Mangaluru)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://nitte.edu.in/admissions.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Nitte Institute of Communication (Mangaluru)',
        specialization: 'media-communication',
        sourceUrl: 'https://nitte.edu.in/admissions.php',
        readOn: '2026-12-13',
      },
      {
        name: 'NMAM Institute of Technology (Nitte Campus — B.Tech. & M.Tech. Engineering/Computing)',
        specialization: 'engineering',
        sourceUrl: 'https://nitte.edu.in/admissions.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Justice K S Hegde Institute of Management (Nitte Campus — MBA)',
        specialization: 'business',
        sourceUrl: 'https://nitte.edu.in/admissions.php',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants select their campus (Mangaluru, Nitte, or Bengaluru) and programme on nitte.edu.in/admissions.php to review programme lists, 2027–28 admission links, statutory approvals, and fee-refund policies (Admissions helpline: +91 95131 88844; info@nitte.edu.in).',
        sourceUrl: 'https://nitte.edu.in/admissions.php',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Prospective students review published UG and PG 2026–27 fee schedules covering General and NRI categories alongside Mangaluru and Nitte campus hostel fee listings on nitte.edu.in/fee-structure.php (+91 95131 88844; info@nitte.edu.in).',
        sourceUrl: 'https://nitte.edu.in/fee-structure.php',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Nitte (Deemed to be University) — About Nitte (Deralakatte Campus, 160+ Programmes & NAAC A+)', url: 'https://nitte.edu.in/aboutNitte.php', readOn: '2026-12-13' },
      { label: 'Nitte (Deemed to be University) — Admissions (Constituent Institutes & Programme Directory)', url: 'https://nitte.edu.in/admissions.php', readOn: '2026-12-13' },
      { label: 'Nitte (Deemed to be University) — Program Fee Structure (UG/PG General & NRI)', url: 'https://nitte.edu.in/fee-structure.php', readOn: '2026-12-13' },
      { label: 'Nitte (Deemed to be University) — Contact Us (Deralakatte Mangaluru & Admission Office)', url: 'https://nitte.edu.in/contact-nitte.php', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'srinivas-university-mangaluru',
    slug: 'srinivas-university-mangaluru',
    nameEn: 'Srinivas University',
    type: 'private-university',
    category: 'private-university',
    established: 2013,
    region: 'india',
    country: 'india',
    state: 'Karnataka',
    city: 'Mangaluru',
    admissionExams: [
      'NEET UG (MBBS and BDS courses on the basis of NEET rank and KEA counselling/seat allotment)',
      'NEET PG (MD, MS, and MDS courses on the basis of NEET rank and KEA counselling/seat allotment)',
      'KCET (CET admission order from CET authority where applicable alongside SSLC/PUC and degree marks cards)',
    ],
    applicationPlatform:
      'Srinivas University Admissions portal (srinivasuniversity.edu.in/pages/admissions.php) plus KEA NEET / KCET counselling where applicable',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://srinivasuniversity.edu.in/pages/about-srinivas-university.php',
    descriptionEn:
      'Srinivas University is a private university in Mangaluru, Karnataka, India, established in 2013.',
    courses: [],
    instructionNote: {
      text: 'Established in 2013 under the Karnataka State Act with NAAC A accreditation as part of the Srinivas Group of Institutions in Mangaluru, Srinivas University teaches in English across 12 constituent institutions and more than 100 programmes.',
      sourceUrl: 'https://srinivasuniversity.edu.in/pages/about-srinivas-university.php',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Institute of Engineering & Technology (SUIET Mukka — B.Tech. & M.Tech. Tracks)',
        specialization: 'engineering',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/ug-programs.php',
        readOn: '2026-12-13',
      },
      {
        name: 'ICIS — Computer Science (BCA & MCA Specialisations)',
        specialization: 'computing',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/ug-programs.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Management, Commerce & Institute of Port, Shipping and Supply Chain Management (BBA, B.Com & MBA)',
        specialization: 'business',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/ug-programs.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Medical, Allied Health Sciences, Optometry, Physiotherapy (MPT) & Nursing Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/pg-programs.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Education & Doctoral Studies (Ph.D., D.Litt. / D.Sc. & Post-Doctoral Programmes)',
        specialization: 'education',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/pg-programs.php',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'MBBS, BDS, MD, MS, and MDS seats are filled by NEET rank through Karnataka Examinations Authority (KEA) counselling/allotment, while engineering CET and direct UG/PG/Ph.D. applicants submit SSLC, PUC, degree marks cards, CET admission order (where applicable), and transfer/migration certificates via srinivasuniversity.edu.in/pages/admissions.php.',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/admissions.php',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'General and international admission enquiries are handled through Srinivas University’s Mangaluru offices (Main Campus Mukka Surathkal +91 824 2444891; City Campus Pandeshwar +91 824 2421566; Administrative Office G.H.S. Road +91 824 2412382).',
        sourceUrl: 'https://srinivasuniversity.edu.in/pages/contact.php',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Srinivas University — About Srinivas University (2013 Karnataka State Act & NAAC A)', url: 'https://srinivasuniversity.edu.in/pages/about-srinivas-university.php', readOn: '2026-12-13' },
      { label: 'Srinivas University — Undergraduate Programs (SUIET, ICIS & Management)', url: 'https://srinivasuniversity.edu.in/pages/ug-programs.php', readOn: '2026-12-13' },
      { label: 'Srinivas University — Postgraduate & Doctoral Programs (MD/MS, MBA, MCA, MPT & Ph.D.)', url: 'https://srinivasuniversity.edu.in/pages/pg-programs.php', readOn: '2026-12-13' },
      { label: 'Srinivas University — Admissions (AY 2026–27, NEET/KEA Rule & Document Checklist)', url: 'https://srinivasuniversity.edu.in/pages/admissions.php', readOn: '2026-12-13' },
      { label: 'Srinivas University — Contact Us (Mukka Surathkal Main Campus & Pandeshwar City Campus)', url: 'https://srinivasuniversity.edu.in/pages/contact.php', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
];
