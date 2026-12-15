import type { College } from '@/lib/colleges';

/**
 * Wave 20B — Peer-Destination Regional City-Hub Unlockers Across 6 Peer Destinations
 * (16 secular categorized College profiles -> 1,063 -> 1,079 colleges
 * and unlocks 8 brand-new regional city directories [346 -> 354 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Reading, England):
 *       1. University of the Built Environment
 *       2. The University of Law – Reading Campus
 *   - Europe (4 -> unlocks Delft, Netherlands & Padua, Italy):
 *       3. IHE Delft Institute for Water Education
 *       4. Inholland University of Applied Sciences – Delft
 *       5. Conservatorio di Musica “Cesare Pollini” di Padova
 *       6. Campus CIELS Padova
 *   - Canada (2 -> unlocks Oshawa, Ontario):
 *       7. Durham College
 *       8. Trent University Durham GTA
 *   - USA (4 -> unlocks Birmingham, Alabama & Baton Rouge, Louisiana):
 *       9. Jefferson State Community College
 *      10. Lawson State Community College
 *      11. Southern University and A&M College
 *      12. Southern University Law Center
 *   - East & Southeast Asia (2 -> unlocks Okayama, Japan):
 *      13. Okayama University of Science
 *      14. Shujitsu University
 *   - India (2 -> unlocks Dharwad, Karnataka):
 *      15. Karnatak University, Dharwad
 *      16. University of Agricultural Sciences, Dharwad
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-13.
 */
export const WAVE20B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── UK & IRELAND (2 -> unlocks Reading, England) ───────────────
  {
    id: 'university-of-the-built-environment',
    slug: 'university-of-the-built-environment',
    nameEn: 'University of the Built Environment',
    type: 'law-school',
    category: 'specialist-school',
    control: 'private',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Reading',
    admissionExams: [
      'Programme-specific undergraduate and postgraduate entry requirements (identical for UK and international applicants; international qualification equivalency checked via Ecctis)',
      'English language proficiency proof (required because all programmes are taught and assessed in English; confirm test thresholds on ube.ac.uk)',
    ],
    applicationPlatform:
      'Direct online application form on ube.ac.uk/apply-now/ (upload copies of qualification certificates and transcripts; admissions@ube.ac.uk)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ube.ac.uk/about-us/',
    descriptionEn:
      'University of the Built Environment is a specialist school in Reading, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Founded in London in 1919 and headquartered at Horizons, 60 Queen’s Road, Reading, University of the Built Environment (the trading name of University College of Estate Management) teaches and assesses all built-environment programmes in English through supported online learning, allowing international students in more than 100 countries to study without requiring a UK visa.',
      sourceUrl: 'https://www.ube.ac.uk/international-students/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Architectural Design Technology (BSc (Hons)), Urban Planning (MSc) & CertHE Built Environment Studies',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ube.ac.uk/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Building Control, Building Surveying, Quantity Surveying, Construction Management & Building Services Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.ube.ac.uk/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Real Estate Management (BSc (Hons)), MSc Real Estate & Specialist MBA',
        specialization: 'business',
        sourceUrl: 'https://www.ube.ac.uk/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'LLM Construction Law (Launching September 2027)',
        specialization: 'law',
        sourceUrl: 'https://www.ube.ac.uk/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'MSc Renewable Energy and AI (With Virtual Labs)',
        specialization: 'computing',
        sourceUrl: 'https://www.ube.ac.uk/courses/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply directly through ube.ac.uk/apply-now/ across CertHE, BSc (Hons), MSc, MBA, LLM Construction Law, Renewable Energy and AI, BSc Access Module, and single-module routes; contact admissions@ube.ac.uk (UK free 0800 019 9697 Option 1; international +44 (0)118 921 4696 Option 1).',
        sourceUrl: 'https://www.ube.ac.uk/apply-now/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants follow the same entry requirements and pay the same tuition fees as UK students, uploading qualification certificates and transcripts via the online application form; international qualifications are evaluated through Ecctis, and no UK visa is required for online study.',
        sourceUrl: 'https://www.ube.ac.uk/international-students/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'University of the Built Environment — About Us', url: 'https://www.ube.ac.uk/about-us/', readOn: '2026-12-13' },
      { label: 'University of the Built Environment — Our Courses (CertHE, BSc, MSc, MBA & LLM)', url: 'https://www.ube.ac.uk/courses/', readOn: '2026-12-13' },
      { label: 'University of the Built Environment — International Students (Online Study, Ecctis & Bursaries)', url: 'https://www.ube.ac.uk/international-students/', readOn: '2026-12-13' },
      { label: 'University of the Built Environment — Apply Now', url: 'https://www.ube.ac.uk/apply-now/', readOn: '2026-12-13' },
      { label: 'University of the Built Environment — Contact Us (Reading Address & Charity Registration)', url: 'https://www.ube.ac.uk/contact-us/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'university-of-law-reading',
    slug: 'university-of-law-reading',
    nameEn: 'The University of Law – Reading Campus',
    type: 'law-school',
    category: 'specialist-school',
    control: 'private',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Reading',
    admissionExams: [
      'Postgraduate legal conversion and SQE preparation entry requirements (for law and non-law graduates applying to PGDL, MA Law, LLM Legal Practice, and SQE1/SQE2 courses; confirm on law.ac.uk)',
      'University of Reading MLaw progression route (ULaw delivers the final year of the University of Reading MLaw with integrated SQE1 and SQE2 preparation)',
    ],
    applicationPlatform:
      'The University of Law Reading campus course pages on law.ac.uk/locations/reading/ (UK enquiries: 0800 289 997; international: +44 (0) 1483 216 000)',
    programLevels: ['masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.law.ac.uk/locations/reading/',
    descriptionEn:
      'The University of Law – Reading Campus is a specialist school in Reading, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Based at the University of Reading’s London Road Campus (RG1 5EX), The University of Law’s Reading campus teaches postgraduate law conversion and Solicitors Qualifying Examination (SQE) preparation courses in English, with over 90% of law lecturers being qualified lawyers and students holding Associate Student access to the Reading University Students’ Union and Sports Park.',
      sourceUrl: 'https://www.law.ac.uk/locations/reading/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Postgraduate Law Conversion Programmes at Reading (PGDL & MA Law Conversion)',
        specialization: 'law',
        sourceUrl: 'https://www.law.ac.uk/locations/reading/',
        readOn: '2026-12-13',
      },
      {
        name: 'Solicitors Qualifying Examination (SQE) & Legal Practice Suite at Reading (LLM Legal Practice SQE1&2, MA Law SQE1, PGDip Legal Practice SQE2 & SQE Plus, SQE1/SQE2 Prep & Final-Year MLaw Partnership)',
        specialization: 'law',
        sourceUrl: 'https://www.law.ac.uk/locations/reading/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Select a Reading campus postgraduate conversion or SQE programme directly through law.ac.uk/locations/reading/ (or enrol via the University of Reading’s MLaw route whose final year is delivered by ULaw); UK prospective students may call 0800 289 997.',
        sourceUrl: 'https://www.law.ac.uk/locations/reading/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants seeking Reading postgraduate law or SQE pathways apply through law.ac.uk course pages and can contact international admissions on +44 (0) 1483 216 000; note that ULaw no longer accepts applications for the legacy LPC.',
        sourceUrl: 'https://www.law.ac.uk/study/postgraduate/sqe/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'The University of Law — Our Reading Campus (London Road Campus & Course List)', url: 'https://www.law.ac.uk/locations/reading/', readOn: '2026-12-13' },
      { label: 'The University of Law — Postgraduate Law and Business Degrees', url: 'https://www.law.ac.uk/study/postgraduate/', readOn: '2026-12-13' },
      { label: 'The University of Law — The Solicitors Qualifying Examination (SQE) Explained', url: 'https://www.law.ac.uk/study/postgraduate/sqe/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EUROPE (4 -> unlocks Delft, Netherlands & Padua, Italy) ────
  {
    id: 'ihe-delft-institute-for-water-education',
    slug: 'ihe-delft-institute-for-water-education',
    nameEn: 'IHE Delft Institute for Water Education',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'netherlands',
    city: 'Delft',
    admissionExams: [
      'IELTS Academic (overall >=6.0 & writing >=6.0 for regular/joint MSc [6.5 strongly advised]; overall >=6.5 & writing >=6.5 for Research MSc; overall 7.0 with >=6.5 all sub-skills for PhD; dated within 24 months)',
      'TOEFL iBT (overall >=80 & writing >=17 for regular/joint MSc; >=90 & writing >=20 for Research MSc; 100 with >=21 all sections for PhD; institutional code 8949; ITP not accepted)',
      'TOEIC (Listening & Reading >=865 plus Speaking & Writing >=335 for regular/joint MSc; >=945 plus >=400 for Research MSc; Institutional Test not accepted)',
      'PTE Academic (overall >=51.6 & writing >=62.2 for regular/joint MSc; >=58.5 & writing >=74.1 for Research MSc)',
      'B2 First (Grades A, B, C or >=160 for regular/joint MSc; Grades A, B or >=176 for Research MSc)',
      'C1 Advanced (Grades A, B, C for regular/joint MSc; Grades A, B or >=176 for Research MSc)',
      'C2 Proficiency (Grades A, B, C for regular/joint and Research MSc)',
    ],
    applicationPlatform:
      'IHE Delft online admissions application on un-ihe.org (Westvest 7, 2611 AX Delft; info@un-ihe.org)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.un-ihe.org/education',
    descriptionEn:
      'IHE Delft Institute for Water Education is a specialist school in Delft, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'IHE Delft delivers its graduate Master of Science programmes in Delft, awarding NVAO-accredited, CROHO-registered degrees (the 1-year 68 EC MSc and 2-year 120 EC Research MSc in Water and Sustainable Development) co-signed by the Dutch Ministry of Education alongside joint MSc pathways.',
      sourceUrl: 'https://www.un-ihe.org/education/master-programmes',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'MSc in Water and Sustainable Development (1-Year, 68 EC, NVAO-Accredited) & Joint MSc Programmes',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.un-ihe.org/education/master-programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Research MSc in Water and Sustainable Development (2-Year, 120 EC, NVAO-Accredited)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.un-ihe.org/education/master-programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Doctoral (PhD) Programme in Water and Sustainability Research (Linked with Dutch Partner Universities & SENSE Research School)',
        specialization: 'engineering',
        sourceUrl: 'https://www.un-ihe.org/education/phd-programme',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'PhD candidates with a high-qualification MSc degree and research proposal apply either through the regular self-funded application procedure (aligned to IHE Research themes) or for externally funded PhD employment vacancies advertised by IHE Delft.',
        sourceUrl: 'https://www.un-ihe.org/education/phd-programme',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Applicants whose nationality is outside IHE Delft’s exempt country list (where earlier Bachelor’s or Master’s study was completed in English) must submit an approved English test dated within 24 months prior to application; university medium-of-instruction letters do not replace the test.',
        sourceUrl: 'https://www.un-ihe.org/education/english-language-requirements',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'IHE Delft — Education Overview (MSc, PhD & Short Courses)', url: 'https://www.un-ihe.org/education', readOn: '2026-12-13' },
      { label: 'IHE Delft — Master Programmes (68 EC MSc, 120 EC Research MSc, NVAO & CROHO)', url: 'https://www.un-ihe.org/education/master-programmes', readOn: '2026-12-13' },
      { label: 'IHE Delft — PhD Programme & Modalities (SENSE Research School)', url: 'https://www.un-ihe.org/education/phd-programme', readOn: '2026-12-13' },
      { label: 'IHE Delft — English Language Requirements (MSc & PhD Cutoffs)', url: 'https://www.un-ihe.org/education/english-language-requirements', readOn: '2026-12-13' },
      { label: 'IHE Delft — Contact & Delft Visiting Address', url: 'https://www.un-ihe.org/contact', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'inholland-university-of-applied-sciences-delft',
    slug: 'inholland-university-of-applied-sciences-delft',
    nameEn: 'Inholland University of Applied Sciences – Delft',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Delft',
    admissionExams: [
      'IELTS Academic (minimum overall 6.0 across writing, reading, listening, and speaking; in-person only — retakes and online tests not accepted; valid <2 years on 1 September)',
      'TOEFL iBT (minimum 80 overall, or 4.5 on the post-1 January 2026 scale; Home Edition not accepted)',
      'TOEIC (minimum 865 Listening & Reading plus 335 Speaking & Writing; in-person only)',
      'PTE Academic (minimum 61 overall; in-person only)',
      'B2 First (minimum scale 169–175; in-person only)',
      'C1 Advanced (minimum scale 169–175; in-person only)',
      'C2 Proficiency (minimum scale 169–175; in-person only)',
      'IB diploma with English medium of instruction and minimum score 4 for English (exemption from English testing)',
      'Staatsexamen NT2 (all four components passed by 1 September required for Dutch-taught bachelor’s programmes)',
    ],
    applicationPlatform:
      'Studielink (studielink.nl) followed by Inholland Selfservice document upload and Iris enrolment tracking (admissions@inholland.nl)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.inholland.nl/inhollandcom/about-inholland/',
    descriptionEn:
      'Inholland University of Applied Sciences – Delft is a public university in Delft, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'At its Delft campus (Rotterdamseweg 141, 2628 AL Delft), Inholland University of Applied Sciences delivers the English-taught Bachelor’s degree and exchange courses in Aeronautical Engineering (featuring its Composite Lab) alongside Dutch-taught programmes in nutrition, food security, the living environment, and technical innovation.',
      sourceUrl: 'https://www.inholland.nl/inhollandcom/about-inholland/our-locations/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Aeronautical Engineering (4-Year Full-Time English-Taught Bachelor’s & Space Minor)',
        specialization: 'engineering',
        sourceUrl: 'https://www.inholland.nl/inhollandcom/degree-programmes/aeronautical-engineering-eng-full-time/',
        readOn: '2026-12-13',
      },
      {
        name: 'Dutch-Taught Delft Campus Programmes in Nutrition, Food Security, Living Environment & Technical Innovation',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.inholland.nl/inhollandcom/about-inholland/our-locations/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Degree applicants register via Studielink (with DigiD if residing in the Netherlands; recommended deadline 1 August for Dutch/EU students and before 1 May for non-EU students), activate Selfservice and Iris to upload documents, complete the Intake check, and meet all enrolment requirements by 31 August (September intake) or 31 January (February intake).',
        sourceUrl: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/how-to-apply/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Tuition fees are paid through Studielink (SEPA instalments or single payment; non-SEPA bank transfer in one payment): €2,694 statutory fee (2026–2027) for eligible EU/EEA, Swiss, and Surinamese students, and €10,665 institutional fee (2027–2028) for non-EU/EEA students, with the Inholland Knowledge Grant offering €2,500 in Year 1 and €1,000 in Years 2 and 3 (conditions apply).',
        sourceUrl: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/tuition-fee/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Inholland — About Inholland University of Applied Sciences', url: 'https://www.inholland.nl/inhollandcom/about-inholland/', readOn: '2026-12-13' },
      { label: 'Inholland — Our Locations (Delft Campus Address & Programmes)', url: 'https://www.inholland.nl/inhollandcom/about-inholland/our-locations/', readOn: '2026-12-13' },
      { label: 'Inholland — Aeronautical Engineering (ENG Full-Time, Delft)', url: 'https://www.inholland.nl/inhollandcom/degree-programmes/aeronautical-engineering-eng-full-time/', readOn: '2026-12-13' },
      { label: 'Inholland — How to Apply (Studielink, Deadlines & Intake)', url: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/how-to-apply/', readOn: '2026-12-13' },
      { label: 'Inholland — English & Dutch NT2 Language Requirements', url: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/entry-requirements/english-language-requirements/', readOn: '2026-12-13' },
      { label: 'Inholland — Tuition Fees & Inholland Knowledge Grant', url: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/tuition-fee/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'conservatorio-cesare-pollini-padova',
    slug: 'conservatorio-cesare-pollini-padova',
    nameEn: 'Conservatorio di Musica “Cesare Pollini” di Padova',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'italy',
    city: 'Padua',
    admissionExams: [
      'Conservatorio Pollini Admission Examination (practical instrumental, vocal, composition, or conducting audition plus Theory, Solfeggio, and Harmony competence tests for Triennio; equivalence audition for Biennio)',
      'Upper-secondary school diploma or equivalent foreign qualification (for Triennio) / First-cycle AFAM diploma or equivalent degree (for Biennio; no age limit)',
    ],
    applicationPlatform:
      'ESSE3 online admission registration portal (conservatoriopollini.it/site/it/didattica-iscrizioni/; didattica@conservatoriopollini.it)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.conservatoriopollini.it/site/it/conservatorio-presentazione/',
    descriptionEn:
      'Conservatorio di Musica “Cesare Pollini” di Padova is a specialist school in Padua, Italy.',
    courses: [],
    instructionNote: {
      text: 'Operating as a State Conservatory of Music (Conservatorio Statale di Musica “Cesare Pollini”) at Via Eremitani 18 in Padua (35121), the conservatory delivers Italian-medium higher musical education (Corsi di Alta Formazione) spanning 3-year First-Level Academic Diplomas (Triennio), 2-year Second-Level Academic Diplomas (Biennio), Propedeutici preparatory courses (D.M. 382/2018), and basic courses.',
      sourceUrl: 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'First-Level Academic Diploma (Diploma Accademico di Primo Livello / Triennio) — Instrumental, Vocal, Composition & Conducting Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/',
        readOn: '2026-12-13',
      },
      {
        name: 'Second-Level Academic Diploma (Diploma Accademico di Secondo Livello / Biennio) & Pre-Academic / Propedeutici Courses (D.M. 382/2018)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/',
        readOn: '2026-12-13',
      },
      {
        name: 'Percorso FIT24',
        specialization: 'education',
        sourceUrl: 'https://www.conservatoriopollini.it/site/it/didattica-corsi/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Candidates register for admission examinations online through ESSE3; Triennio entry requires a secondary diploma (or equivalent) plus a practical audition and Theory, Solfeggio, and Harmony verification tests, with no age limit and dual Conservatory/University enrolment allowed under Law 240/2010 and D.M. 28/09/2011.',
        sourceUrl: 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Prospective First-Level (Triennio), Second-Level (Biennio), and pre-academic/Propedeutici applicants contact the Teaching Secretariat at Via Eremitani 18 (trienni@conservatoriopollini.it, bienni@conservatoriopollini.it, preaccademici@conservatoriopollini.it; email first, phone hours Monday–Friday 10:00–11:30).',
        sourceUrl: 'https://www.conservatoriopollini.it/site/it/conservatorio-segreterie/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Conservatorio Pollini — Institutional Presentation', url: 'https://www.conservatoriopollini.it/site/it/conservatorio-presentazione/', readOn: '2026-12-13' },
      { label: 'Conservatorio Pollini — History (Founded 1878)', url: 'https://www.conservatoriopollini.it/site/it/conservatorio-storia/', readOn: '2026-12-13' },
      { label: 'Conservatorio Pollini — Academic Offerings (Corsi Preaccademici, Accademici & FIT24)', url: 'https://www.conservatoriopollini.it/site/it/didattica-corsi/', readOn: '2026-12-13' },
      { label: 'Conservatorio Pollini — Admissions & Enrolment (ESSE3, Triennio, Biennio & Propedeutici)', url: 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/', readOn: '2026-12-13' },
      { label: 'Conservatorio Pollini — Secretariats & Padua Addresses', url: 'https://www.conservatoriopollini.it/site/it/conservatorio-segreterie/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'campus-ciels-padova',
    slug: 'campus-ciels-padova',
    nameEn: 'Campus CIELS Padova',
    type: 'business-school',
    category: 'specialist-school',
    control: 'private',
    region: 'europe',
    country: 'italy',
    city: 'Padua',
    admissionExams: [
      'Italian upper-secondary school diploma or equivalent qualification for Bachelor’s Language Mediation (L-12) / Bachelor’s degree for Master’s Strategic Communication (LM-94); confirm current admission checks with orientamento@ciels.it',
      'Compulsory English study plus additional foreign languages chosen from French, German, Spanish, Arabic, Chinese, and Russian',
    ],
    applicationPlatform:
      'Campus CIELS Padova admissions and orientation office (Via Sebastiano Venier 200, 35127 Padova; orientamento@ciels.it / info@ciels.it)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.ciels.it/en/about-us/',
    descriptionEn:
      'Campus CIELS Padova is a specialist school in Padua, Italy.',
    courses: [],
    instructionNote: {
      text: 'Located in Padua’s Crocifisso residential district at Via Sebastiano Venier 200 (35127 Padova) within an 11,000 m² park, the CIELS Padua campus provides classrooms, simultaneous conference interpreting and dubbing laboratories, computer labs, a university library, and a Regione Veneto / ESU-affiliated ground-floor canteen.',
      sourceUrl: 'https://www.ciels.it/en/about-us/locations/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Bachelor’s Degree in Language Mediation (Class L-12) — Translation, Interpreting & Intercultural Mediation',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ciels.it/en/academics/bachelors-degree-programmes/',
        readOn: '2026-12-13',
      },
      {
        name: 'Master’s Degree in Strategic Communication (Class LM-94) & Audiovisual Translation / Dubbing Specializations',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ciels.it/en/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business Management for Internationalization, Tourism Management & International Trade Specializations',
        specialization: 'business',
        sourceUrl: 'https://www.ciels.it/en/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Security and Social Defense (Criminology) & International and Diplomatic Organizations Curricula',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ciels.it/en/academics/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students contact the Padua campus orientation office (Via Sebastiano Venier 200, 35127 Padova; orientamento@ciels.it; +39 049 774152) for admissions guidance and campus visits; Padua students also access the ground-floor Regione Veneto / ESU-affiliated bar-canteen.',
        sourceUrl: 'https://www.ciels.it/en/about-us/locations/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Established by Ministerial Decree of 31 March 2010, CIELS requires compulsory English alongside optional additional languages (French, German, Spanish, Arabic, Chinese, or Russian) and maintains more than 65 Erasmus+ academic partner agreements and over 400 internship agreements for L-12 and LM-94 students.',
        sourceUrl: 'https://www.ciels.it/en/about-us/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Campus CIELS — About Us (Ministerial Decree 2010, L-12, LM-94 & Erasmus+)', url: 'https://www.ciels.it/en/about-us/', readOn: '2026-12-13' },
      { label: 'Campus CIELS — Locations (Padua Crocifisso Campus, ESU Canteen & Address)', url: 'https://www.ciels.it/en/about-us/locations/', readOn: '2026-12-13' },
      { label: 'Campus CIELS — Academics (L-12, LM-94 & Professional Specializations)', url: 'https://www.ciels.it/en/academics/', readOn: '2026-12-13' },
      { label: 'Campus CIELS — Bachelor’s Degree in Language Mediation (L-12)', url: 'https://www.ciels.it/en/academics/bachelors-degree-programmes/', readOn: '2026-12-13' },
      { label: 'Campus CIELS — Student Services (Inclusion, Alias Career & Psychological Support)', url: 'https://www.ciels.it/en/student-services/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── CANADA (2 -> unlocks Oshawa, Ontario) ──────────────────────
  {
    id: 'durham-college',
    slug: 'durham-college',
    nameEn: 'Durham College',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Oshawa',
    admissionExams: [
      'OSSD (Ontario Secondary School Diploma) or equivalent Canadian Grade 12 diploma (Secondary V in Quebec), CAEC, or ICAS/WES-evaluated international secondary credential',
      'Program-specific prerequisites and English Language Proficiency Policy requirements for applicants educated outside English-speaking countries',
    ],
    applicationPlatform:
      'Ontario Colleges (ontariocolleges.ca) centralized application portal (Equal Consideration transcript receipt deadlines: 1 February for fall/spring, 1 October for winter)',
    programLevels: ['associate', 'bachelors', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://durhamcollege.ca/about',
    descriptionEn:
      'Durham College is a community college in Oshawa, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'One of 24 publicly funded colleges in Ontario regulated under the Ontario Colleges of Applied Arts and Technology Act, 2002, Durham College operates campuses in Oshawa (L1G 0C5) and Whitby (opened in 1993), offering market-driven English-medium programmes across nine academic faculties with co-operative education options.',
      sourceUrl: 'https://durhamcollege.ca/about',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Business, Office Administration & Human Resources Management (Diplomas, Co-op Advanced Diplomas & BBA)',
        specialization: 'business',
        sourceUrl: 'https://durhamcollege.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Computers, Web, Internet, Artificial Intelligence & Cybersecurity (Honours Bachelor of AI, Bachelor of Cybersecurity & Graduate Certificates)',
        specialization: 'computing',
        sourceUrl: 'https://durhamcollege.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering, Technology, Construction & Skilled Trades (Biomedical, Chemical, Civil Engineering Technology & Bachelor of Construction Management)',
        specialization: 'engineering',
        sourceUrl: 'https://durhamcollege.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Health, Wellness, Biotechnology & Behavioural Science (Honours Bachelor of Behavioural Science, Biotechnology & Clinical Bioinformatics)',
        specialization: 'medicine-health',
        sourceUrl: 'https://durhamcollege.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Creative, Design, Gaming, Media & Communications (Digital Production Animation & Advertising/Marketing Communications)',
        specialization: 'media-communication',
        sourceUrl: 'https://durhamcollege.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Choose from over 140 programs, apply through Ontario Colleges (ontariocolleges.ca), and ensure official transcripts are received by 1 February for oversubscribed fall or spring starts and 1 October for winter starts; applicants may confirm only one offer of admission at a time via Ontario Colleges.',
        sourceUrl: 'https://durhamcollege.ca/admissions/how-to-apply',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Applicants educated outside Canada or the United States must submit a Credential Assessment Report from ICAS (course-by-course) or WES (comprehensive report, allowing up to 5 weeks before Equal Consideration deadlines), provide certified English translations of non-English records, and meet Durham College’s English Language Proficiency Policy.',
        sourceUrl: 'https://durhamcollege.ca/admissions/admission-requirements',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Durham College — About (Ontario CAAT Governance & Nine Faculties)', url: 'https://durhamcollege.ca/about', readOn: '2026-12-13' },
      { label: 'Durham College — Programs and Courses (Oshawa & Whitby Credentials)', url: 'https://durhamcollege.ca/programs-and-courses', readOn: '2026-12-13' },
      { label: 'Durham College — How to Apply (Ontario Colleges & Deadlines)', url: 'https://durhamcollege.ca/admissions/how-to-apply', readOn: '2026-12-13' },
      { label: 'Durham College — Admission Requirements (OSSD, Mature & ICAS/WES)', url: 'https://durhamcollege.ca/admissions/admission-requirements', readOn: '2026-12-13' },
      { label: 'Durham College — International Students (PGWP Programs & BorderPass)', url: 'https://durhamcollege.ca/info-for/international', readOn: '2026-12-13' },
      { label: 'Durham College — Locations (2000 Simcoe St N, Oshawa & Whitby)', url: 'https://durhamcollege.ca/contact/locations', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'trent-university-durham-gta',
    slug: 'trent-university-durham-gta',
    nameEn: 'Trent University Durham GTA',
    type: 'public-university',
    category: 'public-university',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Oshawa',
    admissionExams: [
      'Ontario Secondary School / provincial Grade 12 university-preparation admission requirements via OUAC (Ontario Universities’ Application Centre)',
      'International secondary and post-secondary entry requirements via OUAC or the Trent Applicant portal (confirm program-specific and English requirements on trentu.ca)',
    ],
    applicationPlatform:
      'OUAC (Ontario Universities’ Application Centre) for Ontario applicants; OUAC or Trent Applicant portal for international applicants (trentu.ca/futurestudents/apply)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.trentu.ca/durham/about-trent/durham-gta',
    descriptionEn:
      'Trent University Durham GTA is a public university in Oshawa, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'Located at 55 Thornton Road South in Oshawa (L1J 5Y1), Trent University Durham GTA serves 2,556 undergraduate students and 245 graduate students (with 150 residence beds) in English-medium sciences, social sciences, and humanities programmes minutes north of Highway 401 and 40 minutes from downtown Toronto.',
      sourceUrl: 'https://www.trentu.ca/durham/about-trent/durham-gta',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Business Administration (B.B.A.), Supply Chain Management & Master of Management (M.Mgt. & Fast-Track B.B.A./M.Mgt.) at Durham GTA',
        specialization: 'business',
        sourceUrl: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA',
        readOn: '2026-12-13',
      },
      {
        name: 'Artificial Intelligence (B.A./B.Sc.) & Computer Science (Data Analytics, Software Engineering, Co-op) at Durham GTA',
        specialization: 'computing',
        sourceUrl: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA',
        readOn: '2026-12-13',
      },
      {
        name: 'Communications, Journalism & Creative Writing & Media Studies (Durham GTA)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA',
        readOn: '2026-12-13',
      },
      {
        name: 'Child and Youth Studies, Criminology, Policing & Community Well-Being, Psychology, Social Work (B.S.W.) & Sociology (Durham GTA)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA',
        readOn: '2026-12-13',
      },
      {
        name: 'Teacher Education Stream (B.A./B.Sc., Peterborough & Durham GTA)',
        specialization: 'education',
        sourceUrl: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Ontario applicants applying to Trent’s Durham GTA or Peterborough campus submit applications through the Ontario Universities’ Application Centre (OUAC), with one-on-one virtual enrolment advisor meetings available during the application process.',
        sourceUrl: 'https://www.trentu.ca/futurestudents/apply',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants can apply to Trent University Durham GTA either through OUAC or via the Trent Applicant portal (55 Thornton Road South, Oshawa, ON L1J 5Y1; campus phone 905-435-5100).',
        sourceUrl: 'https://www.trentu.ca/futurestudents/apply',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Trent University Durham GTA — About Campus & Enrollment Facts', url: 'https://www.trentu.ca/durham/about-trent/durham-gta', readOn: '2026-12-13' },
      { label: 'Trent University — Academic Programs (Durham GTA Campus Filter)', url: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA', readOn: '2026-12-13' },
      { label: 'Trent University — Apply to Trent (OUAC & International Portal)', url: 'https://www.trentu.ca/futurestudents/apply', readOn: '2026-12-13' },
      { label: 'Trent University Durham GTA — How to Find Us (55 Thornton Rd S, Oshawa)', url: 'https://www.trentu.ca/durham/about-trent/how-find-us', readOn: '2026-12-13' },
      { label: 'Trent University Durham GTA — Contact Directory', url: 'https://www.trentu.ca/durham/contact', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── USA (4 -> unlocks Birmingham, AL & Baton Rouge, LA) ────────
  {
    id: 'jefferson-state-community-college',
    slug: 'jefferson-state-community-college',
    nameEn: 'Jefferson State Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Alabama',
    city: 'Birmingham',
    admissionExams: [
      'GED (official GED transcript requested via ged.com accepted alongside an official high school transcript showing a graduation date)',
      'Official college transcripts (for transfer and returning applicants, submitted by mail or secure electronic service such as Parchment or Clearinghouse)',
    ],
    applicationPlatform:
      'Jefferson State Community College online admissions application (jeffersonstate.edu/admissions/; Enrollment Services, 2601 Carson Road, Birmingham, AL 35215; 1-888-453-3378)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.jeffersonstate.edu/about-jscc/',
    descriptionEn:
      'Jefferson State Community College is a community college in Birmingham, Alabama, USA.',
    courses: [],
    instructionNote: {
      text: 'Serving the greater Birmingham area for 60 years across four campuses in Jefferson, Shelby, St. Clair, and Chilton counties plus online instruction, Jefferson State Community College enrols approximately 15,000 students annually in 116 university transfer programs, 40 career and technical programs, 30 short-certificate programs, and more than 70 dual-enrollment options.',
      sourceUrl: 'https://www.jeffersonstate.edu/about-jscc/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Healthcare & Medical Career Programs (Nursing Education, Diagnostic Medical Sonography, EMS, Radiologic Technology, Respiratory Therapy, Medical Laboratory Services, Physical Therapist Assistant, Histology, Surgical Technology & Veterinary Technology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.jeffersonstate.edu/academics/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Manufacturing & Technology Programs (Mechatronics, Biomedical Equipment Technology, Welding, Construction & Building Science & Magic City FAME)',
        specialization: 'engineering',
        sourceUrl: 'https://www.jeffersonstate.edu/academics/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Computer Information Systems Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.jeffersonstate.edu/academics/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business & Finance Programs (Accounting, Banking & Finance, Business Management & Office Administration)',
        specialization: 'business',
        sourceUrl: 'https://www.jeffersonstate.edu/academics/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Career & Technical Education (Child Development, Criminal Justice & Law Enforcement & Culinary and Hospitality Institute)',
        specialization: 'education',
        sourceUrl: 'https://www.jeffersonstate.edu/academics/programs/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Freshman, transfer, transient, and returning applicants submit official high school transcripts (showing a graduation date, via mail, sealed in-person envelope, Parchment, or Scoir) or official GED transcripts (via ged.com) plus official college transcripts (Parchment/Clearinghouse) or transient letters to Enrollment Services at 2601 Carson Road, Birmingham, AL 35215 (never fax or email attachments).',
        sourceUrl: 'https://www.jeffersonstate.edu/admissions/admission-requirements/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Jefferson State Community College — About JSCC (Enrollment & Campuses)', url: 'https://www.jeffersonstate.edu/about-jscc/', readOn: '2026-12-13' },
      { label: 'Jefferson State Community College — Career Programs', url: 'https://www.jeffersonstate.edu/academics/programs/', readOn: '2026-12-13' },
      { label: 'Jefferson State Community College — Admissions Process', url: 'https://www.jeffersonstate.edu/admissions/', readOn: '2026-12-13' },
      { label: 'Jefferson State Community College — Admission Requirements & Birmingham Address', url: 'https://www.jeffersonstate.edu/admissions/admission-requirements/', readOn: '2026-12-13' },
      { label: 'Jefferson State Community College — Contact Us', url: 'https://www.jeffersonstate.edu/contact-us/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'lawson-state-community-college',
    slug: 'lawson-state-community-college',
    nameEn: 'Lawson State Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Alabama',
    city: 'Birmingham',
    admissionExams: [
      'GED (official GED score report accepted alongside high school transcripts for general admission)',
      'IELTS (minimum 5.5 for international F-1/M-1 applicants)',
      'TOEFL iBT (minimum 61 internet-based, or 173 computer-based / 500 paper-based sent by ETS, for international applicants)',
    ],
    applicationPlatform:
      'Free Lawson State online application portal (lawsonstate.edu/how_to_apply/default.aspx; admissions@lawsonstate.edu; Birmingham Campus 3060 Wilson Road SW, Birmingham, AL 35221)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.lawsonstate.edu/about_us/default.aspx',
    descriptionEn:
      'Lawson State Community College is a community college in Birmingham, Alabama, USA.',
    courses: [],
    instructionNote: {
      text: 'Accredited by SACSCOC and operating two campuses — its Birmingham Campus (3060 Wilson Road SW, Birmingham, AL 35221) and Bessemer Campus — Lawson State Community College serves over 3,000 students in English across career and university-transfer pathways, awarding approximately 600 degrees annually with 30% of students transferring to four-year institutions.',
      sourceUrl: 'https://www.lawsonstate.edu/about_us/default.aspx',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Business & Information Technologies Division (Accounting, Economics, Cybersecurity & Computer Science Pathways)',
        specialization: 'computing',
        sourceUrl: 'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx',
        readOn: '2026-12-13',
      },
      {
        name: 'Health Professions Division (Nursing, Radiologic Technology, EMS, Dental & Sonography)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx',
        readOn: '2026-12-13',
      },
      {
        name: 'Career & Technical Education Programs (100+ Areas of Concentration)',
        specialization: 'engineering',
        sourceUrl: 'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx',
        readOn: '2026-12-13',
      },
      {
        name: 'College Transfer Programs (Up to 64 Transferable Credits Toward 4-Year Degrees)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Complete the free online general admissions application (paper copies available upon request), track checklist requirements in the Lawson State Application Portal, and send official high school/GED and prior college transcripts to admissions@lawsonstate.edu (conditional students must supply missing documents by the end of their first semester).',
        sourceUrl: 'https://www.lawsonstate.edu/how_to_apply/default.aspx',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'F-1/M-1 applicants must attain unconditional acceptance before I-20 issuance, submitting a course-by-course credential evaluation (TEC, ECE, WES, or any NACES member), notarized financial support proof (no institutional aid for international students), immunization and insurance with repatriation, and IELTS 5.5 or TOEFL iBT 61 (out-of-state tuition assessed at twice the in-state rate; full-time 12+ semester hours at the Birmingham Campus only).',
        sourceUrl: 'https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Lawson State Community College — About Us (SACSCOC Accreditation & Campuses)', url: 'https://www.lawsonstate.edu/about_us/default.aspx', readOn: '2026-12-13' },
      { label: 'Lawson State Community College — Programs and Divisions', url: 'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx', readOn: '2026-12-13' },
      { label: 'Lawson State Community College — How to Apply (Free Online Application)', url: 'https://www.lawsonstate.edu/how_to_apply/default.aspx', readOn: '2026-12-13' },
      { label: 'Lawson State Community College — International Students (F-1/M-1, NACES & IELTS/TOEFL)', url: 'https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx', readOn: '2026-12-13' },
      { label: 'Lawson State Community College — Maps, Directions & Locations', url: 'https://www.lawsonstate.edu/about_us/maps_hours_and_locations.aspx', readOn: '2026-12-13' },
      { label: 'Lawson State Community College — Tuition & Fees (2026–2027)', url: 'https://www.lawsonstate.edu/paying_for_college/tuition_and_fees/default.aspx', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'southern-university-and-am-college',
    slug: 'southern-university-and-am-college',
    nameEn: 'Southern University and A&M College',
    type: 'public-university',
    category: 'public-university',
    region: 'usa',
    country: 'usa',
    state: 'Louisiana',
    city: 'Baton Rouge',
    admissionExams: [
      'IELTS (minimum score 5 listed on SUBR Undergraduate Admissions Requirements for international applicants whose first language is not English)',
      'TOEFL paper-based minimum score 500 (173 computer-based) for international applicants (confirm active iBT equivalency directly with SUBR Admissions)',
    ],
    applicationPlatform:
      'Southern University and A&M College Office of Admissions (subr.edu/page/SUBR-undergraduate-admissions; P.O. Box 9231, Baton Rouge, LA 70813) and Office of Graduate and Professional Studies (subr.edu/page/1567; $25 graduate fee)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.subr.edu/page/southern-university-mission-statement',
    descriptionEn:
      'Southern University and A&M College is a public university in Baton Rouge, Louisiana, USA.',
    courses: [],
    instructionNote: {
      text: 'A historically Black 1890 land-grant institution located at 801 Harding Blvd in Baton Rouge (LA 70807) and a member of the Southern University System, Southern University and A&M College delivers English-medium bachelor’s, master’s, and doctoral programmes across on-campus and online instructional modalities.',
      sourceUrl: 'https://www.subr.edu/page/southern-university-mission-statement',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Nelson Mandela College of Government & Social Sciences (Criminal Justice, Political Science, Psychology, Public Administration, Public Policy Ph.D., Social Work & Sociology)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.subr.edu/page/admissions',
        readOn: '2026-12-13',
      },
      {
        name: 'College of Sciences (Undergraduate Natural Sciences & Mathematics Admission Pathway)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.subr.edu/page/admissions',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Beginning freshmen present Louisiana Board of Regents High School Core Curriculum units (4 English, 4 Mathematics, 4 Natural Science, 4 Social Science, 2 Foreign Language/Speech, 1 Arts) and at least a 2.0 overall high school GPA on a 4.0 scale; international freshmen require a 2.5+ high school GPA plus TOEFL 500 or IELTS 5.',
        sourceUrl: 'https://www.subr.edu/page/325',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International freshman and transfer applicants submit official secondary/college records evaluated by WES, ECE, IERF, Josef Silny, or a NACES member, original TOEFL 500 PBT (173 CBT), original notarized Affidavit of Financial Support, immunization form, resident card copy (if applicable), and Letter of Good Conduct; international transfers need a 2.0+ college GPA.',
        sourceUrl: 'https://www.subr.edu/page/329',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Southern University and A&M College — Mission & Vision (1890 Land-Grant Status)', url: 'https://www.subr.edu/page/southern-university-mission-statement', readOn: '2026-12-13' },
      { label: 'Southern University and A&M College — Undergraduate Admissions & Deadlines', url: 'https://www.subr.edu/page/SUBR-undergraduate-admissions', readOn: '2026-12-13' },
      { label: 'Southern University and A&M College — Undergraduate Admissions Requirements', url: 'https://www.subr.edu/page/325', readOn: '2026-12-13' },
      { label: 'Southern University and A&M College — International Student Admissions Requirements', url: 'https://www.subr.edu/page/329', readOn: '2026-12-13' },
      { label: 'Southern University and A&M College — Office of Graduate and Professional Studies', url: 'https://www.subr.edu/page/1567', readOn: '2026-12-13' },
      { label: 'Southern University and A&M College — College of Sciences & Nelson Mandela College Admissions', url: 'https://www.subr.edu/page/admissions', readOn: '2026-12-13' },
      { label: 'Southern University and A&M College — Academic Catalogs (2026–2028)', url: 'https://www.subr.edu/page/subr-academic-catalogs', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'southern-university-law-center',
    slug: 'southern-university-law-center',
    nameEn: 'Southern University Law Center',
    type: 'law-school',
    category: 'specialist-school',
    control: 'public',
    region: 'usa',
    country: 'usa',
    state: 'Louisiana',
    city: 'Baton Rouge',
    admissionExams: [
      'LSAT (required for all Juris Doctor applicants via LSAC, including the LSAT writing sample)',
      'LSAC Credential Assembly Service (CAS) 12-month subscription with official university transcripts showing conferred bachelor’s degree prior to registration',
    ],
    applicationPlatform:
      'LSAC electronic application portal (lsac.org) with CAS subscription ($75 non-refundable application fee; May 1 hard deadline for fall-only entry)',
    programLevels: ['professional'],
    englishTaught: true,
    websiteUrl: 'https://www.sulc.edu/page/about',
    descriptionEn:
      'Southern University Law Center is a specialist school in Baton Rouge, Louisiana, USA.',
    courses: [],
    instructionNote: {
      text: 'Southern University Law Center delivers its English-medium Juris Doctor (J.D., CIP 22.0101) integrating both Louisiana Civil Law (with its French and Spanish origins) and Anglo-American Common Law alongside formal specialty certificate programmes, accredited by SACSCOC and approved by the American Bar Association (ABA) at 2 Roosevelt Steptoe Drive in Baton Rouge (LA 70813).',
      sourceUrl: 'https://www.sulc.edu/page/degree-programs',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Juris Doctor (J.D.) Program — Louisiana Civil Law & Common Law Curriculum (ABA-Approved)',
        specialization: 'law',
        sourceUrl: 'https://www.sulc.edu/page/degree-programs',
        readOn: '2026-12-13',
      },
      {
        name: 'Legal Specialty Certificate Programs',
        specialization: 'law',
        sourceUrl: 'https://www.sulc.edu/page/degree-programs',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Entering law students are admitted for the fall semester only via LSAC (lsac.org) with a mandatory LSAT score and writing sample, CAS subscription, official transcripts, letters of recommendation, and a $75 non-refundable application fee by the May 1 deadline; admitted applicants pay a $200 non-refundable seat deposit and submit Louisiana Revised Statute 17:170 immunization proof.',
        sourceUrl: 'https://www.sulc.edu/page/admission-procedures',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Southern University Law Center — About (History, SACSCOC & ABA Approval)', url: 'https://www.sulc.edu/page/about', readOn: '2026-12-13' },
      { label: 'Southern University Law Center — Degree Programs (J.D. Civil & Common Law & Certificates)', url: 'https://www.sulc.edu/page/degree-programs', readOn: '2026-12-13' },
      { label: 'Southern University Law Center — Admission Procedures (LSAT, CAS, May 1 Deadline & Fees)', url: 'https://www.sulc.edu/page/admission-procedures', readOn: '2026-12-13' },
      { label: 'Southern University Law Center — How to Apply (New & Transfer Applicants)', url: 'https://www.sulc.edu/page/prospective-students-how-to-apply', readOn: '2026-12-13' },
      { label: 'Southern University Law Center — Tuition, Fees, Housing & Refund Schedule', url: 'https://www.sulc.edu/page/tuition-fees-expenses', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EAST & SOUTHEAST ASIA (2 -> unlocks Okayama, Japan) ────────
  {
    id: 'okayama-university-of-science',
    slug: 'okayama-university-of-science',
    nameEn: 'Okayama University of Science',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Okayama',
    admissionExams: [
      'JLPT (N5 or higher accepted for Intensive Japanese Language Program eligibility; JLPT score report accepted as proof of Japanese proficiency)',
      'EJU (Examination for Japanese University Admission for International Students score report accepted for international application documentation)',
      'BJT (300 points or higher accepted for OUS Intensive Japanese Language Program eligibility)',
      'J.TEST (Level F or higher accepted for OUS Intensive Japanese Language Program eligibility)',
      'NAT-TEST (Level 5 or higher accepted for OUS Intensive Japanese Language Program eligibility)',
    ],
    applicationPlatform:
      'Okayama University of Science Admissions (ous.ac.jp/en/admission/how-to-apply/; Flywire entrance-exam fee payment for non-residents of Japan; Mitsubishi UFJ Okayama Branch bank transfer for Japan residents)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.ous.ac.jp/en/aboutus/',
    descriptionEn:
      'Okayama University of Science is a private university in Okayama, Japan.',
    courses: [],
    instructionNote: {
      text: 'Okayama University of Science accommodates approximately 7,000 students on a private university campus encompassing over 200 laboratories and 50 buildings across eight undergraduate faculties (Science, Engineering, Information Science and Engineering, Life Science, Biosphere-Geosphere Science, Education, Management, and Veterinary Medicine), three graduate schools, and an Intensive Japanese Language Program (IJLP).',
      sourceUrl: 'https://www.ous.ac.jp/en/aboutus/data/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculties of Science, Life Science & Biosphere-Geosphere Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Engineering & Graduate School of Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Information Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Veterinary Medicine & Graduate School of Veterinary Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Management & Graduate School of Management',
        specialization: 'business',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Published first-year undergraduate totals are JPY 1,200,000 for Education and Management (JPY 1,140,000 following years), JPY 1,530,000 for Science, Engineering, Information Science and Engineering, Bioscience, Biosphere-Geosphere Science, and Veterinary Associated Science (JPY 1,470,000 following years), JPY 2,500,000 for Veterinary Medicine (JPY 2,436,000 following years), and JPY 720,000 (JPY 645,000 Management) for Master’s and Doctoral entry.',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/tuition_fees/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Non-Japanese applicants must complete a 12-year school curriculum (or MEXT-recognized equivalent), hold or obtain a Japanese “Student” visa, submit Japanese-completed designated OUS forms with Japanese translations, financial sponsor certificates, and Japanese proficiency proof (JLPT/EJU; IJLP preparatory eligibility accepts JLPT N5+, BJT 300+, J.TEST F+, NAT-TEST 5+, STBJ 350+, TOPJ Beginner A+, J-cert, JLCT 5+, PJC Bridge C+, or JPT 315+).',
        sourceUrl: 'https://www.ous.ac.jp/en/admission/admission-requirements/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Okayama University of Science — About OUS', url: 'https://www.ous.ac.jp/en/aboutus/', readOn: '2026-12-13' },
      { label: 'Okayama University of Science — Statistics (Enrollment & Campus Scale)', url: 'https://www.ous.ac.jp/en/aboutus/data/', readOn: '2026-12-13' },
      { label: 'Okayama University of Science — Access (1-1 Ridaicho, Kita-ku, Okayama-shi)', url: 'https://www.ous.ac.jp/en/access/', readOn: '2026-12-13' },
      { label: 'Okayama University of Science — How to Apply (Flywire & Bank Transfer)', url: 'https://www.ous.ac.jp/en/admission/how-to-apply/', readOn: '2026-12-13' },
      { label: 'Okayama University of Science — Admission Requirements (JLPT, EJU, IJLP & Documents)', url: 'https://www.ous.ac.jp/en/admission/admission-requirements/', readOn: '2026-12-13' },
      { label: 'Okayama University of Science — Tuition and Fees (Undergraduate, Master’s & Doctoral)', url: 'https://www.ous.ac.jp/en/admission/tuition_fees/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'shujitsu-university',
    slug: 'shujitsu-university',
    nameEn: 'Shujitsu University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Okayama',
    admissionExams: [
      'JLPT (N2 or equivalent required for international undergraduate and graduate applicants alongside a Japanese “Student” status of residence)',
      'University entrance examination procedures administered by the Shujitsu University Admissions Office (nyushi@shujitsu.ac.jp)',
    ],
    applicationPlatform:
      'Shujitsu University Admissions Office (nyushi@shujitsu.ac.jp, +81-86-271-8118) and Office of International Affairs (i-center@shujitsu.ac.jp)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.shujitsu.ac.jp/english/overview/',
    descriptionEn:
      'Shujitsu University is a private university in Okayama, Japan.',
    courses: [],
    instructionNote: {
      text: 'Shujitsu University operates 5 undergraduate faculties with 7 departments and 3 graduate schools with 3 programs in Okayama, requiring international degree applicants to hold Japanese proficiency of at least JLPT N2 (or equivalent) and providing Japanese language/customs classes, faculty tutoring, buddy support, and tuition reductions for self-financed international students.',
      sourceUrl: 'https://www.shujitsu.ac.jp/english/international_affairs/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Human Studies (Culture and Expression, Practical English & Comprehensive History)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/faculty/humanstudies/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education (Department of Elementary Education)',
        specialization: 'education',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/faculty/education/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Pharmacy (6-Year Pharmacy Program)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/faculty/pharmacy/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Business Administration (Department of Business Administration)',
        specialization: 'business',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/faculty/business/',
        readOn: '2026-12-13',
      },
      {
        name: 'Graduate Schools of Humanities, Education (Pedagogy & Educational Clinical Psychology) & Clinical Pharmacy (4-Year Ph.D.)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/faculty/graduateschool/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective domestic undergraduate and graduate applicants contact the Shujitsu University Admissions Office (086-271-8118, nyushi@shujitsu.ac.jp) for faculty-specific entrance examination schedules across its five undergraduate faculties and three graduate schools.',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/international_affairs/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International degree applicants must hold or obtain a “Student” status of residence and achieve at least JLPT N2 (or equivalent), confirming exam procedures with nyushi@shujitsu.ac.jp; self-financed matriculated international students may access tuition reductions, and partner-university students can join one-semester or one-year exchanges through the Office of International Affairs (i-center@shujitsu.ac.jp).',
        sourceUrl: 'https://www.shujitsu.ac.jp/english/international_affairs/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Shujitsu University — Overview & Founding History (1904)', url: 'https://www.shujitsu.ac.jp/english/overview/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — Faculty of Human Studies', url: 'https://www.shujitsu.ac.jp/english/faculty/humanstudies/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — Faculty of Education', url: 'https://www.shujitsu.ac.jp/english/faculty/education/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — School of Pharmacy (6-Year Program)', url: 'https://www.shujitsu.ac.jp/english/faculty/pharmacy/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — Faculty of Business Administration', url: 'https://www.shujitsu.ac.jp/english/faculty/business/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — Graduate Schools (Humanities, Education & Clinical Pharmacy)', url: 'https://www.shujitsu.ac.jp/english/faculty/graduateschool/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — International Affairs Office (JLPT N2, Exchange & Support)', url: 'https://www.shujitsu.ac.jp/english/international_affairs/', readOn: '2026-12-13' },
      { label: 'Shujitsu University — Access and Campus Map (Okayama City)', url: 'https://www.shujitsu.ac.jp/english/map/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── INDIA (2 -> unlocks Dharwad, Karnataka) ────────────────────
  {
    id: 'karnatak-university-dharwad',
    slug: 'karnatak-university-dharwad',
    nameEn: 'Karnatak University, Dharwad',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Karnataka',
    city: 'Dharwad',
    admissionExams: [
      'Annual Karnatak University postgraduate (PG) and Ph.D. admission notifications published on kud.ac.in/academic.php',
      'NEP-2020 and CBCS undergraduate admission regulations and Karnataka state reservation norms for constituent and affiliated colleges',
    ],
    applicationPlatform:
      'Karnatak University, Dharwad official portal (kud.ac.in/academic.php; Pavate Nagar, Dharwad 580 003; registrar@kud.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.kud.ac.in/about-kud.php',
    descriptionEn:
      'Karnatak University, Dharwad is a public university in Dharwad, Karnataka, India.',
    courses: [],
    instructionNote: {
      text: 'Established by the Karnatak University Act 1949 (statutory university from 1 March 1950) on a 750-acre main campus at Pavate Nagar in Dharwad (580 003), Karnatak University delivers postgraduate, M.Phil., Ph.D., diploma, certificate, and constituent-college UG programmes across 51 PG departments, seven faculties, five constituent colleges, and three district PG campuses (Haveri, Gadag, and Karwar).',
      sourceUrl: 'https://www.kud.ac.in/about-kud.php',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Science & Technology (Biochemistry, Biotechnology & Microbiology, Botany, Chemistry, Computer Science/MCA, Genetics, Geology & Mathematics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kud.ac.in/telephone-directory.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Management (MBA CBCS, Evening MBA & International Business) & Faculty of Commerce',
        specialization: 'business',
        sourceUrl: 'https://www.kud.ac.in/about-kud.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Law (Department of Studies in Law)',
        specialization: 'law',
        sourceUrl: 'https://www.kud.ac.in/deans-of-faculty.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education (Department of Studies in Education)',
        specialization: 'education',
        sourceUrl: 'https://www.kud.ac.in/deans-of-faculty.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Arts & Faculty of Social Science (Anthropology, Criminology, Economics, English, Folklore, Foreign Languages, History & Archaeology, Mass Communication & Journalism & Music)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kud.ac.in/telephone-directory.php',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Candidates monitor kud.ac.in/academic.php for official annual PG Notification and Application Form announcements (such as the 2026–27 PG cycle) and online full-time Ph.D. application circulars (e.g., Full-Time Ph.D. in Science and Technology 2026–2027), alongside University Research Scholarship lists.',
        sourceUrl: 'https://www.kud.ac.in/academic.php',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Karnatak University enrols international students across regular campus programmes and designates an International Student Advisor to support foreign applicants; prospective overseas students contact registrar@kud.ac.in (+91-0836-2447750 / 2215201) for current eligibility and equivalency rules.',
        sourceUrl: 'https://www.kud.ac.in/about-kud.php',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Karnatak University, Dharwad — About KUD (1949 Act, Faculties, 51 PG Departments & Hostels)', url: 'https://www.kud.ac.in/about-kud.php', readOn: '2026-12-13' },
      { label: 'Karnatak University, Dharwad — Academic Notifications (PG & Ph.D. Admission Circulars)', url: 'https://www.kud.ac.in/academic.php', readOn: '2026-12-13' },
      { label: 'Karnatak University, Dharwad — Deans of Faculties (7 Statutory Faculties)', url: 'https://www.kud.ac.in/deans-of-faculty.php', readOn: '2026-12-13' },
      { label: 'Karnatak University, Dharwad — Academic Regulations (NEP-2020, CBCS, ABC & Ph.D.)', url: 'https://www.kud.ac.in/regulations.php', readOn: '2026-12-13' },
      { label: 'Karnatak University, Dharwad — Telephone Directory & Departments', url: 'https://www.kud.ac.in/telephone-directory.php', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'university-of-agricultural-sciences-dharwad',
    slug: 'university-of-agricultural-sciences-dharwad',
    nameEn: 'University of Agricultural Sciences, Dharwad',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Karnataka',
    city: 'Dharwad',
    admissionExams: [
      'University of Agricultural Sciences, Dharwad undergraduate, postgraduate, and diploma admission notifications administered under Karnataka state agricultural university regulations (verify current entrance channels on uasd.edu)',
    ],
    applicationPlatform:
      'University of Agricultural Sciences, Dharwad official portal (uasd.edu; Office of the Registrar, Krishi Nagar, Dharwad 580 005; registrar@uasd.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://uasd.edu/en/history-genesis/',
    descriptionEn:
      'University of Agricultural Sciences, Dharwad is a public university in Dharwad, Karnataka, India.',
    courses: [],
    instructionNote: {
      text: 'Established on 1 October 1986 with headquarters at Krishi Nagar in Dharwad, the University of Agricultural Sciences, Dharwad integrates agricultural education, research, and extension across 5 colleges, 30 research stations, 6 extension education units, and 5 Krishi Vigyan Kendras serving seven northern Karnataka districts (Bagalkot, Belgaum, Bijapur, Dharwad, Gadag, Haveri, and Uttara Kannada).',
      sourceUrl: 'https://uasd.edu/en/history-genesis/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Director of Education — Agricultural & Allied Sciences Teaching, Research and Extension',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://uasd.edu/en/director-of-education/',
        readOn: '2026-12-13',
      },
      {
        name: 'B.Tech. (Food Technology) Programme (4 Years / 8 Semesters, 160 Credits — Food Processing, Food Engineering, Microbiology, Nutrition & Food Trade Management)',
        specialization: 'engineering',
        sourceUrl: 'https://uasd.edu/en/b-tech-degree-program/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Undergraduate, postgraduate, and diploma programmes are governed by UAS Dharwad’s published academic regulations on uasd.edu/en/academic-regulation/; applicants confirm active admission notices and eligibility rules directly with the Office of the Registrar (Krishi Nagar, Dharwad, +91-836-2214420, registrar@uasd.in).',
        sourceUrl: 'https://uasd.edu/en/academic-regulation/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'UAS Dharwad — History & Genesis (Established 1986, 5 Colleges & 7-District Jurisdiction)', url: 'https://uasd.edu/en/history-genesis/', readOn: '2026-12-13' },
      { label: 'UAS Dharwad — University Establishment (Karnataka Universities of Agricultural Sciences Act)', url: 'https://uasd.edu/en/university-establishment/', readOn: '2026-12-13' },
      { label: 'UAS Dharwad — Director of Education (Tripartite Teaching, Research & Extension)', url: 'https://uasd.edu/en/director-of-education/', readOn: '2026-12-13' },
      { label: 'UAS Dharwad — Academic Regulations (UG, PG & Diploma Programmes)', url: 'https://uasd.edu/en/academic-regulation/', readOn: '2026-12-13' },
      { label: 'UAS Dharwad — B.Tech. (Food Technology) Degree Programme (160 Credits & RAWE)', url: 'https://uasd.edu/en/b-tech-degree-program/', readOn: '2026-12-13' },
      { label: 'UAS Dharwad — Contact Us (Registrar, Krishi Nagar, Dharwad 580 005)', url: 'https://uasd.edu/en/contact-us/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
];
