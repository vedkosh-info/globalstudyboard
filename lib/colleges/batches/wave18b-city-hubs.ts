import type { College } from '@/lib/colleges';

/**
 * Wave 18B — Peer-Destination Regional City-Hub Unlockers Across 6 Peer Destinations
 * (16 secular categorized College profiles -> 1,031 -> 1,047 colleges
 * and unlocks 8 brand-new regional city directories [330 -> 338 published place pages]):
 *
 *   - UK & Ireland (2 -> unlocks Limerick, Ireland):
 *       1. Technological University of the Shannon (TUS)
 *       2. College of FET – Mulgrave Street Campus (Limerick and Clare ETB)
 *   - Europe (4 -> unlocks Groningen, Netherlands & Coimbra, Portugal):
 *       3. Hanze University of Applied Sciences
 *       4. Noorderpoort
 *       5. Polytechnic University of Coimbra (IPC)
 *       6. Instituto Superior Miguel Torga (ISMT)
 *   - Canada (2 -> unlocks Lethbridge, Alberta):
 *       7. Lethbridge Polytechnic
 *       8. Reeves College – Lethbridge
 *   - USA (2 -> unlocks Berkeley, California):
 *       9. Berkeley City College
 *      10. The Wright Institute
 *   - East & Southeast Asia (4 -> unlocks Kuala Lumpur, Malaysia & Kanazawa, Japan):
 *      11. Asia Pacific University of Technology & Innovation (APU)
 *      12. Universiti Kuala Lumpur (UniKL)
 *      13. Kanazawa College of Art
 *      14. Kanazawa Gakuin University
 *   - India (2 -> unlocks Gorakhpur, Uttar Pradesh):
 *      15. Madan Mohan Malaviya University of Technology (MMMUT Gorakhpur)
 *      16. Deen Dayal Upadhyaya Gorakhpur University (DDU Gorakhpur)
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-13.
 */
export const WAVE18B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── UK & IRELAND (2 -> unlocks Limerick, Ireland) ──────────────
  {
    id: 'technological-university-of-the-shannon',
    slug: 'technological-university-of-the-shannon',
    nameEn: 'Technological University of the Shannon',
    type: 'public-university',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Limerick',
    admissionExams: [
      'CAO undergraduate application route (including TUS CAO Alert List 2027), plus Mature (aged 23+), Advanced Entry, ACCS, RPL, and Further Education & Training (FET) pathways',
      'Country-specific academic qualifications reviewed case by case plus English language requirements for international applicants (confirm on tus.ie/global/international-admissions/entry-requirements/)',
    ],
    applicationPlatform:
      'CAO for Irish/EU undergraduate applicants and direct TUS Midwest Admissions / TUS Global online portals (tus.ie/admissions/midwest/ and tus.ie/global/international-admissions/)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://tus.ie/our-story/',
    descriptionEn:
      'Technological University of the Shannon is a public university in Limerick, Ireland.',
    courses: [],
    instructionNote: {
      text: 'Operating across seven campuses throughout Ireland’s Midwest and Midlands with principal campuses at Limerick (Moylish Park) and Athlone, TUS teaches in English and enrols more than 15,000 students across hundreds of applied programmes spanning four counties.',
      sourceUrl: 'https://tus.ie/our-story/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering, Built Environment & Construction (Civil, Mechanical, Electrical & Electronic, Polymer & Trades)',
        specialization: 'engineering',
        sourceUrl: 'https://tus.ie/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Information Technology, Software & Computer Engineering',
        specialization: 'computing',
        sourceUrl: 'https://tus.ie/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business, Accounting, Finance, Marketing & Hospitality',
        specialization: 'business',
        sourceUrl: 'https://tus.ie/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Limerick School of Art and Design (LSAD — Art, Design, Digital Arts & Media)',
        specialization: 'architecture-design',
        sourceUrl: 'https://tus.ie/courses/',
        readOn: '2026-12-13',
      },
      {
        name: 'Nursing, Healthcare, Bioveterinary, Pharmaceutical Sciences & Sport Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://tus.ie/courses/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Irish and EU applicants for Limerick city, Thurles, Clonmel, and Ennis campuses contact the Midwest Campuses Admissions Office (admissions.midwest@tus.ie) for Mature (aged 23+), Advanced Entry (years 2–4), ACCS part-time, RPL, deferred entry, Mid-West maths-requirement, and Further Education & Training (FET) pathways.',
        sourceUrl: 'https://tus.ie/admissions/midwest/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants representing over 100 nationalities submit credentials reviewed on a country-by-country, case-by-case basis alongside published English language requirements on TUS Global.',
        sourceUrl: 'https://tus.ie/global/international-admissions/entry-requirements/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Technological University of the Shannon — Our Story (7 Campuses & Moylish Park Limerick)', url: 'https://tus.ie/our-story/', readOn: '2026-12-13' },
      { label: 'Technological University of the Shannon — Courses Archive (Limerick Campuses & Subject Areas)', url: 'https://tus.ie/courses/', readOn: '2026-12-13' },
      { label: 'Technological University of the Shannon — Admissions (CAO Alert List 2027 & Offices)', url: 'https://tus.ie/admissions/', readOn: '2026-12-13' },
      { label: 'Technological University of the Shannon — Admissions Midwest (Limerick Entry Pathways)', url: 'https://tus.ie/admissions/midwest/', readOn: '2026-12-13' },
      { label: 'Technological University of the Shannon — International Entry Requirements', url: 'https://tus.ie/global/international-admissions/entry-requirements/', readOn: '2026-12-13' },
      { label: 'Technological University of the Shannon — Moylish Campus (Limerick City)', url: 'https://tus.ie/campuses/moylish/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'college-of-fet-mulgrave-street-campus',
    slug: 'college-of-fet-mulgrave-street-campus',
    nameEn: 'College of FET – Mulgrave Street Campus',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Limerick',
    admissionExams: [
      'Course-specific entry checks for QQI Level 5 and Level 6 Major Awards, Post-Leaving Certificate (PLC), Tertiary degree-progression, and Apprenticeship programmes (confirm on collegeoffet.ie/Mulgrave/)',
    ],
    applicationPlatform:
      'Limerick and Clare ETB Learner Online Enrolment system via collegeoffet.ie/our-courses/ and collegeoffet.ie/Mulgrave/',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://collegeoffet.ie/Mulgrave/',
    descriptionEn:
      'College of FET – Mulgrave Street Campus is a community college in Limerick, Ireland.',
    courses: [],
    instructionNote: {
      text: 'Operating near Limerick City Centre at Mulgrave Street (with selected courses at the nearby Kilmallock Road Campus), the college delivers English-taught full-time day and part-time evening programmes spanning QQI Level 5 and Level 6 Major Awards, Tertiary programmes, and non-certified courses. Full-time courses are fully funded with no tuition fees to pay.',
      sourceUrl: 'https://collegeoffet.ie/Mulgrave/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Childcare, Healthcare, Pre-Nursing & Applied Social Studies',
        specialization: 'medicine-health',
        sourceUrl: 'https://collegeoffet.ie/Mulgrave/',
        readOn: '2026-12-13',
      },
      {
        name: 'Visual Arts, Design, Fashion, Interior Design & Creative Media (Film, Sound, Photography, Game Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://collegeoffet.ie/Mulgrave/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business Administration, Marketing, Legal Administration & Accounting Technician Apprenticeship',
        specialization: 'business',
        sourceUrl: 'https://collegeoffet.ie/Mulgrave/',
        readOn: '2026-12-13',
      },
      {
        name: 'Computing, Science, Engineering & General/Tertiary Progression',
        specialization: 'computing',
        sourceUrl: 'https://collegeoffet.ie/Mulgrave/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Online learner registration is the primary method for applying to full- and part-time provision across more than 300 Limerick and Clare locations serving 25,000 learners annually (paper forms used only in exceptional circumstances), with Information and Guidance Officer appointments available through collegeoffet.ie/our-courses/.',
        sourceUrl: 'https://collegeoffet.ie/our-courses/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'College of FET (Limerick & Clare ETB) — Mulgrave Street Campus Courses & Funding', url: 'https://collegeoffet.ie/Mulgrave/', readOn: '2026-12-13' },
      { label: 'College of FET — Our Courses & Learner Online Enrolment (25,000 Learners)', url: 'https://collegeoffet.ie/our-courses/', readOn: '2026-12-13' },
      { label: 'College of FET — Learners (Active Inclusion Support & Guidance)', url: 'https://collegeoffet.ie/learners/', readOn: '2026-12-13' },
      { label: 'College of FET — Contact (Limerick Information Hub & Kilmallock Road Admin)', url: 'https://collegeoffet.ie/contact/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EUROPE HUB 1 (2 -> unlocks Groningen, Netherlands) ─────────
  {
    id: 'hanze-university-of-applied-sciences',
    slug: 'hanze-university-of-applied-sciences',
    nameEn: 'Hanze University of Applied Sciences',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Groningen',
    established: 1798,
    admissionExams: [
      'Secondary or prior-degree diploma eligibility verified via Hanze Eligibility Check before 1 September',
      'Minimum language proficiency for English- or German-taught programmes (confirm on hanze.nl/en/studychoice/application-and-entry-requirements)',
    ],
    applicationPlatform:
      'Studielink (Dutch national higher-education registration system) with Student Administration (STAD) verification at Hanze Groningen',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.hanze.nl/en/about-hanze/our-story',
    descriptionEn:
      'Hanze University of Applied Sciences is a public university in Groningen, Netherlands, established in 1798.',
    courses: [],
    instructionNote: {
      text: 'The largest university of applied sciences in the Northern Netherlands and located in Groningen, Hanze offers profession-oriented Bachelor’s and Master’s programmes featuring work placements, graduation internships, an Honours College, and a compulsory free 5-credit Dutch Language module in Year 1 or Year 2.',
      sourceUrl: 'https://www.hanze.nl/en/studychoice/studying-at-hanze/why-hanze',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'International Business (3-Year & 4-Year), International Finance & Control, International Facility Management & Marketing Management',
        specialization: 'business',
        sourceUrl: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering & Energy Programmes (Mechanical Engineering, Mechatronics, Sensors & Smart Systems, Energy & Power Electronics, Renewable Energy & Sustainable Energy System Management)',
        specialization: 'engineering',
        sourceUrl: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
        readOn: '2026-12-13',
      },
      {
        name: 'Creative Media & Game Technology, International Communication & Data Science for Life Sciences',
        specialization: 'computing',
        sourceUrl: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
        readOn: '2026-12-13',
      },
      {
        name: 'Minerva Art Academy, Prins Claus Conservatorium & Academy of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hanze.nl/en/contact-and-locations',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Dutch and EU/EEA applicants register through Studielink, meet all enrolment and tuition-payment steps before 1 September (statutory vs institutional rate calculated by nationality and prior Dutch degrees), and manage one-time or six-instalment SEPA direct debit starting in May.',
        sourceUrl: 'https://www.hanze.nl/en/studychoice/studying-at-hanze/tuition-fees',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Applicants holding non-Dutch diplomas use Hanze’s online Eligibility Check to check direct-application eligibility and required supporting documents across 12 English-taught Bachelor’s and 8 Master’s programmes before contacting the admissions team.',
        sourceUrl: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Hanze UAS — Our Story (Founded 1798 in Groningen)', url: 'https://www.hanze.nl/en/about-hanze/our-story', readOn: '2026-12-13' },
      { label: 'Hanze UAS — Why Study at Hanze (Applied Sciences, Placements & Dutch Module)', url: 'https://www.hanze.nl/en/studychoice/studying-at-hanze/why-hanze', readOn: '2026-12-13' },
      { label: 'Hanze UAS — Application & Entry Requirements (Studielink & 1 September Deadline)', url: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements', readOn: '2026-12-13' },
      { label: 'Hanze UAS — Non-Dutch Diploma Eligibility Check (English Programmes)', url: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check', readOn: '2026-12-13' },
      { label: 'Hanze UAS — Tuition Fees & Studielink Payment Options', url: 'https://www.hanze.nl/en/studychoice/studying-at-hanze/tuition-fees', readOn: '2026-12-13' },
      { label: 'Hanze UAS — Contact & Groningen Locations (Zernikeplein 7)', url: 'https://www.hanze.nl/en/contact-and-locations', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'noorderpoort-groningen',
    slug: 'noorderpoort-groningen',
    nameEn: 'Noorderpoort',
    type: 'community-college',
    category: 'community-college',
    region: 'europe',
    country: 'netherlands',
    city: 'Groningen',
    admissionExams: [
      'Statutory Dutch MBO prior-education thresholds: Level 1 Entree (age 16+ by 31 July, no diploma required), Level 2 (vmbo/MBO-1/havo-vwo 3-to-4), Levels 3 & 4 (vmbo-kb/gl/tl-mavo, havo-vwo 3-to-4, or MBO-2/3)',
      'Additional audition, lottery (numerus fixus by 1 April), or occupational requirements on selected creative or physical programmes',
    ],
    applicationPlatform:
      'CAMBO (Centraal Aanmelden MBO, Dutch national MBO portal requiring DigiD login) via noorderpoort.nl/zo-werkt-aanmelden',
    programLevels: ['associate'],
    englishTaught: false,
    websiteUrl: 'https://noorderpoort.nl/over-noorderpoort',
    descriptionEn:
      'Noorderpoort is a community college in Groningen, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Serving Groningen and the surrounding region, Noorderpoort delivers Dutch-taught MBO vocational programmes across full-time school-and-internship tracks (BOL), work-and-study tracks (BBL, requiring employment at an accredited learning company), and specialist tracks.',
      sourceUrl: 'https://noorderpoort.nl/zo-werkt-aanmelden',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering, Construction, Laboratory & Process Technology, Maritime & Mobility/Logistics',
        specialization: 'engineering',
        sourceUrl: 'https://noorderpoort.nl/over-noorderpoort',
        readOn: '2026-12-13',
      },
      {
        name: 'Information Technology (IT) & Creative Professions',
        specialization: 'computing',
        sourceUrl: 'https://noorderpoort.nl/over-noorderpoort',
        readOn: '2026-12-13',
      },
      {
        name: 'Economics, Entrepreneurship, Hospitality, Bakery & Tourism',
        specialization: 'business',
        sourceUrl: 'https://noorderpoort.nl/over-noorderpoort',
        readOn: '2026-12-13',
      },
      {
        name: 'Healthcare & Welfare (Zorg en Welzijn), Safety & Personal Care',
        specialization: 'medicine-health',
        sourceUrl: 'https://noorderpoort.nl/over-noorderpoort',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Students log into CAMBO with DigiD (allow 3–5 working days to obtain DigiD; under-18 applicants include parent/guardian contact details) for August 1, February 1, or flexible starts — numerus fixus courses close 1 April, late non-capped entries run up to 1 October if space remains, and every applicant attends a mandatory introductory welcome/acquaintance activity (not an admission test).',
        sourceUrl: 'https://noorderpoort.nl/zo-werkt-aanmelden',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Noorderpoort — Over Noorderpoort (MBO Fields, BOL & BBL Tracks)', url: 'https://noorderpoort.nl/over-noorderpoort', readOn: '2026-12-13' },
      { label: 'Noorderpoort — Zo Werkt Aanmelden (CAMBO, DigiD & Intakes)', url: 'https://noorderpoort.nl/zo-werkt-aanmelden', readOn: '2026-12-13' },
      { label: 'Noorderpoort — Wettelijke Toelatingseisen (MBO Levels 1–4 Entry Rules)', url: 'https://noorderpoort.nl/voor-studenten/wettelijke-toelatingseisen', readOn: '2026-12-13' },
      { label: 'Noorderpoort — Studiekosten (2026–27 & 2027–28 BOL/BBL Statutory Fees)', url: 'https://noorderpoort.nl/voor-studenten/studiekosten', readOn: '2026-12-13' },
      { label: 'Noorderpoort — Contact & Service Hours', url: 'https://noorderpoort.nl/over-noorderpoort/contact', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EUROPE HUB 2 (2 -> unlocks Coimbra, Portugal) ──────────────
  {
    id: 'polytechnic-university-of-coimbra',
    slug: 'polytechnic-university-of-coimbra',
    nameEn: 'Polytechnic University of Coimbra',
    type: 'public-university',
    category: 'public-university',
    institutionLabel: 'public polytechnic university',
    region: 'europe',
    country: 'portugal',
    city: 'Coimbra',
    admissionExams: [
      'Portuguese National Contest for Admission to Higher Education (Concurso Nacional de Acesso) or Over-23, CTeSP/CET, vocational, and special access competitions for Bachelor’s degrees',
      'Bologna 1st-cycle Bachelor’s degree (or technical-scientific council recognised equivalent) for Master’s admission; secondary diploma or Over-23 test for 2-year CTeSP Level 5 courses',
    ],
    applicationPlatform:
      'Portuguese National Access Competition (via Access Office at IPC Central Services, gabinete.acesso@mail.ipc.pt) and IPC institutional portals for CTeSP, Master’s, and International Student applications',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.ipc.pt/en/study/',
    descriptionEn:
      'Polytechnic University of Coimbra is a public polytechnic university in Coimbra, Portugal.',
    courses: [],
    instructionNote: {
      text: 'Headquartered at Rua da Misericórdia, Lagar dos Cortiços, S. Martinho do Bispo, 3045-093 Coimbra, IPC awards 2-year NQF Level 5 Higher Technical Professional Courses (CTeSP, 120 credits with a mandatory final-semester internship) alongside Bachelor’s and Master’s degrees, with direct exam-exempt progression for qualifying PUC CTeSP graduates into matching 1st-cycle degrees.',
      sourceUrl: 'https://www.ipc.pt/en/study/cursos/ctesp/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Coimbra Institute of Engineering (ISEC)',
        specialization: 'engineering',
        sourceUrl: 'https://www.ipc.pt/en/study/cursos/mestrados/',
        readOn: '2026-12-13',
      },
      {
        name: 'Coimbra Business School (ISCAC) & Oliveira do Hospital Management and Technology School (ESTGOH)',
        specialization: 'business',
        sourceUrl: 'https://www.ipc.pt/en/study/cursos/mestrados/',
        readOn: '2026-12-13',
      },
      {
        name: 'Coimbra Health School (ESTeSC)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ipc.pt/en/study/cursos/mestrados/',
        readOn: '2026-12-13',
      },
      {
        name: 'Coimbra Agriculture School (ESAC)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ipc.pt/en/study/cursos/mestrados/',
        readOn: '2026-12-13',
      },
      {
        name: 'Coimbra Education School (ESEC)',
        specialization: 'education',
        sourceUrl: 'https://www.ipc.pt/en/study/cursos/mestrados/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic and EU undergraduate applicants apply via the National Access Competition (with in-person password validation and guidance by appointment at IPC’s Access Office in Coimbra, gabinete.acesso@mail.ipc.pt or +351 239 791 250), or through Over-23, higher vocational/CET diploma, vocational graduate, transfer, and special-regulation routes.',
        sourceUrl: 'https://www.ipc.pt/en/study/cursos/licenciaturas/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International Student applicants follow IPC’s International Student admission section (ipc.pt/en/internacional/estudante-internacional/) covering access and admission criteria, step-by-step application procedures, applicable legislation, and results.',
        sourceUrl: 'https://www.ipc.pt/en/internacional/estudante-internacional/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Polytechnic University of Coimbra (IPC) — Study Hub & Central Services', url: 'https://www.ipc.pt/en/study/', readOn: '2026-12-13' },
      { label: 'Polytechnic University of Coimbra — Bachelor’s Degrees & Access Office', url: 'https://www.ipc.pt/en/study/cursos/licenciaturas/', readOn: '2026-12-13' },
      { label: 'Polytechnic University of Coimbra — Master’s Degrees & 6 Organic Schools', url: 'https://www.ipc.pt/en/study/cursos/mestrados/', readOn: '2026-12-13' },
      { label: 'Polytechnic University of Coimbra — CTeSP Level 5 Short-Cycle Diplomas', url: 'https://www.ipc.pt/en/study/cursos/ctesp/', readOn: '2026-12-13' },
      { label: 'Polytechnic University of Coimbra — International Student Portal', url: 'https://www.ipc.pt/en/internacional/estudante-internacional/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'instituto-superior-miguel-torga',
    slug: 'instituto-superior-miguel-torga',
    nameEn: 'Instituto Superior Miguel Torga',
    type: 'private-university',
    category: 'private-university',
    region: 'europe',
    country: 'portugal',
    city: 'Coimbra',
    admissionExams: [
      'ENEM (Brazil, with Hague Apostille) or Portuguese national / equivalent foreign higher-education access exams (Deliberation no. 674/2025) or ISMT entrance exam for international undergraduate applicants',
      'Portuguese B2 CEFR language proficiency (or conditional Year 1 entry at A2/B1 with a mandatory self-funded one-year Portuguese course before Year 2)',
    ],
    applicationPlatform:
      'ISMT Candidaturas Online portal or in-person submission at Largo da Cruz de Celas, n.º 1, 3000-132 Coimbra (non-binding international document pre-review via gri@ismt.pt)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.ismt.pt/en/o-ismt.html',
    descriptionEn:
      'Instituto Superior Miguel Torga is a private university in Coimbra, Portugal.',
    courses: [],
    instructionNote: {
      text: 'All ISMT programmes are currently taught in Portuguese, covering Ano Zero preparatory studies, Bachelor’s degrees (Licenciaturas), Master’s degrees (Mestrados), and Escola de Coimbra postgraduate/MBA/short courses. International applicants require Portuguese B2 CEFR proficiency (exempt if nationals of, educated in, or two-year continuous residents of a Portuguese-speaking country), with conditional Year 1 entry at A2/B1 upon committing to a self-funded one-year Portuguese course.',
      sourceUrl: 'https://www.ismt.pt/en/estudante-internacional.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Social and Behavioural Sciences (Ciências Sociais e do Comportamento)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ismt.pt/en/o-ismt.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Business Sciences (Ciências Empresariais)',
        specialization: 'business',
        sourceUrl: 'https://www.ismt.pt/en/o-ismt.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Escola de Coimbra (Postgraduate, MBA & Short Courses)',
        specialization: 'business',
        sourceUrl: 'https://www.ismt.pt/en/candidaturas.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Audiovisual and Communication (Audiovisuais e Comunicação)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ismt.pt/en/o-ismt.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Informatics (Informática)',
        specialization: 'computing',
        sourceUrl: 'https://www.ismt.pt/en/o-ismt.html',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Portuguese and EU/EEA applicants submit applications online or in person across Ano Zero, Licenciaturas, Mestrados, Escola de Coimbra postgraduate/MBA tracks, and Isolated Curricular Units via ismt.pt/en/candidaturas.html.',
        sourceUrl: 'https://www.ismt.pt/en/candidaturas.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Non-Portuguese/non-EU-EEA applicants who have not legally resided outside a student visa in Portugal for over two uninterrupted years apply under Regulation No. 676/2020 (Decree-Law 62/2018) using ENEM scores, equivalent foreign access exams, or an ISMT exam, and may request a preliminary non-binding document review from gri@ismt.pt.',
        sourceUrl: 'https://www.ismt.pt/en/estudante-internacional.html',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'ISMT — Institutional Overview & Study Fields (Coimbra)', url: 'https://www.ismt.pt/en/o-ismt.html', readOn: '2026-12-13' },
      { label: 'ISMT — Academic Programs & A3ES Accreditation', url: 'https://www.ismt.pt/en/oferta-educativa.html', readOn: '2026-12-13' },
      { label: 'ISMT — Admissions & Access Regimes (Online & In-Person)', url: 'https://www.ismt.pt/en/candidaturas.html', readOn: '2026-12-13' },
      { label: 'ISMT — Special International Student Process (Reg. 676/2020, ENEM & B2 Portuguese)', url: 'https://www.ismt.pt/en/estudante-internacional.html', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── CANADA (2 -> unlocks Lethbridge, Alberta) ──────────────────
  {
    id: 'lethbridge-polytechnic',
    slug: 'lethbridge-polytechnic',
    nameEn: 'Lethbridge Polytechnic',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Alberta',
    city: 'Lethbridge',
    established: 1957,
    admissionExams: [
      'General and programme-specific high-school or post-secondary entrance requirements verified via ApplyAlberta transcript transfer (confirm active thresholds on lethpolytech.ca/departments/admissions)',
    ],
    applicationPlatform:
      'ApplyAlberta (provincial application and transcript-transfer portal for Alberta post-secondary institutions)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://lethpolytech.ca/about-lethbridge-polytechnic',
    descriptionEn:
      'Lethbridge Polytechnic is a community college in Lethbridge, Alberta, Canada, established in 1957.',
    courses: [],
    instructionNote: {
      text: 'Located at 3000 Polytechnic Drive South in Lethbridge, Alberta, Lethbridge Polytechnic enrols more than 6,500 students in 65 English-taught certificate, diploma, applied degree, pre-employment, and apprenticeship programmes incorporating work-integrated learning and applied research.',
      sourceUrl: 'https://lethpolytech.ca/about-lethbridge-polytechnic',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Centre for Business, Arts and Sciences (Business & Administration, General Arts & Science, Culinary, Media & Design)',
        specialization: 'business',
        sourceUrl: 'https://lethpolytech.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Centre for Health and Wellness (Nursing, Massage Therapy & Health Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://lethpolytech.ca/about-lethbridge-polytechnic',
        readOn: '2026-12-13',
      },
      {
        name: 'Centre for Justice and Human Services',
        specialization: 'law',
        sourceUrl: 'https://lethpolytech.ca/about-lethbridge-polytechnic',
        readOn: '2026-12-13',
      },
      {
        name: 'Centre for Trades and Technologies (Technology, Engineering, Trades & Apprenticeships)',
        specialization: 'engineering',
        sourceUrl: 'https://lethpolytech.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Agriculture and Environmental Sciences',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://lethpolytech.ca/programs-and-courses',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants verify programme availability and programme-specific entrance prerequisites before submitting through ApplyAlberta (which authorises automated Alberta high-school and post-secondary transcript transfers), with Incoming, Outgoing, Internal, and Course Transfer options supported.',
        sourceUrl: 'https://lethpolytech.ca/departments/admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants consult International Services (Room PA 1130, international@lethpolytech.ca, 403-320-3202 ext. 5525; in-person immigration drop-ins Tuesdays and Wednesdays 9 a.m.–3 p.m.) for international admission steps and study-permit resources, verifying current Canadian immigration rules on canada.ca.',
        sourceUrl: 'https://lethpolytech.ca/departments/international-services',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Lethbridge Polytechnic — About (Opened 1957, 6,500+ Students, 65 Programmes)', url: 'https://lethpolytech.ca/about-lethbridge-polytechnic', readOn: '2026-12-13' },
      { label: 'Lethbridge Polytechnic — Programs and Courses (10 Study Areas & Dual Credit)', url: 'https://lethpolytech.ca/programs-and-courses', readOn: '2026-12-13' },
      { label: 'Lethbridge Polytechnic — Admissions (ApplyAlberta & Transfer Pathways)', url: 'https://lethpolytech.ca/departments/admissions', readOn: '2026-12-13' },
      { label: 'Lethbridge Polytechnic — International Services & Immigration Drop-Ins', url: 'https://lethpolytech.ca/departments/international-services', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'reeves-college-lethbridge',
    slug: 'reeves-college-lethbridge',
    nameEn: 'Reeves College – Lethbridge',
    type: 'community-college',
    category: 'community-college',
    institutionLabel: 'private career college',
    region: 'canada',
    country: 'canada',
    state: 'Alberta',
    city: 'Lethbridge',
    established: 1961,
    admissionExams: [
      'Programme-specific vocational admission requirements reviewed directly with a Reeves College Admissions Representative (confirm eligibility on reevescollege.ca/admissions/)',
    ],
    applicationPlatform:
      'Direct admission through Reeves College Admissions Representatives (reevescollege.ca/admissions/ and Lethbridge Campus appointments)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.reevescollege.ca/campuses/lethbridge/',
    descriptionEn:
      'Reeves College – Lethbridge is a private career college in Lethbridge, Alberta, Canada, established in 1961.',
    courses: [],
    instructionNote: {
      text: 'Operating across Alberta since 1961, Reeves College delivers English-taught vocational career-training programmes licensed under the Private Career Colleges Branch of Alberta Advanced Education, combining small class sizes with practicums, community placements, and capstone projects.',
      sourceUrl: 'https://www.reevescollege.ca/about/about-reeves-college/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Business Programmes at Lethbridge Campus (Accounting & Payroll Administration, Business & Digital Marketing Management, Social Media & Web Marketing)',
        specialization: 'business',
        sourceUrl: 'https://www.reevescollege.ca/campuses/lethbridge/',
        readOn: '2026-12-13',
      },
      {
        name: 'Health Care Programmes at Lethbridge Campus (Addictions & Community Services Worker, Dental Office Administration, Medical Office Administration)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.reevescollege.ca/campuses/lethbridge/',
        readOn: '2026-12-13',
      },
      {
        name: 'Legal Programmes at Lethbridge Campus (Paralegal)',
        specialization: 'law',
        sourceUrl: 'https://www.reevescollege.ca/campuses/lethbridge/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students contact a Reeves College Admissions Representative via reevescollege.ca/admissions/ to review the application process, admission requirements, and institutional scholarships before enrolling at the Lethbridge campus.',
        sourceUrl: 'https://www.reevescollege.ca/admissions/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Reeves College — Lethbridge Campus (Address, Hours & Campus Programmes)', url: 'https://www.reevescollege.ca/campuses/lethbridge/', readOn: '2026-12-13' },
      { label: 'Reeves College — About (Since 1961 & Alberta Advanced Education Licensing)', url: 'https://www.reevescollege.ca/about/about-reeves-college/', readOn: '2026-12-13' },
      { label: 'Reeves College — Programs by Category (Alberta-Wide Catalogue)', url: 'https://www.reevescollege.ca/programs-by-category/', readOn: '2026-12-13' },
      { label: 'Reeves College — Admissions Process & Representative Guidance', url: 'https://www.reevescollege.ca/admissions/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── USA (2 -> unlocks Berkeley, California) ────────────────────
  {
    id: 'berkeley-city-college',
    slug: 'berkeley-city-college',
    nameEn: 'Berkeley City College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Berkeley',
    admissionExams: [
      'Open-enrollment California community college admission via OpenCCC / CCCApply (no entrance exam required; confirm residency/AB 540 or F-1 OpenCCC International steps on berkeleycitycollege.edu/admissions)',
    ],
    applicationPlatform:
      'OpenCCC / CCCApply (domestic and high-school dual-enrollment applicants) and OpenCCC International (F-1 applicants via international@peralta.edu), with class registration in Peralta Campus Solutions',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.berkeleycitycollege.edu/admissions',
    descriptionEn:
      'Berkeley City College is a community college in Berkeley, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Operating in downtown Berkeley at 2050 Center Street (with BCC West at 2118 Milvia Street) within the Peralta Community College District alongside Laney College, College of Alameda, and Merritt College, Berkeley City College teaches in English and publishes its 2026–27 Catalog and Spring 2027 Class Schedule aligned with California’s statewide common course numbering updates.',
      sourceUrl: 'https://www.berkeleycitycollege.edu/academics/schedule-and-catalog',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'CIS / Business / Economics (Applied CIS, Business & Accounting, Computer Programming, Data Science, Economics, Management & Entrepreneurship)',
        specialization: 'computing',
        sourceUrl: 'https://www.berkeleycitycollege.edu/academic-departments',
        readOn: '2026-12-13',
      },
      {
        name: 'Science, Biology, Biotechnology, Chemistry, Astronomy, Geography & Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.berkeleycitycollege.edu/academic-departments',
        readOn: '2026-12-13',
      },
      {
        name: 'Mathematics & Statistics (Data Science, Mathematics, Statistics)',
        specialization: 'mathematics',
        sourceUrl: 'https://www.berkeleycitycollege.edu/academic-departments',
        readOn: '2026-12-13',
      },
      {
        name: 'Multimedia Arts (Animation & Game Design, Digital Imaging, Mobile & Web Design, Video Arts) & Arts/Cultural Studies',
        specialization: 'media-communication',
        sourceUrl: 'https://www.berkeleycitycollege.edu/academic-departments',
        readOn: '2026-12-13',
      },
      {
        name: 'Social Sciences, English, ESOL, Modern Languages & American Sign Language',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.berkeleycitycollege.edu/academic-departments',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Open-enrollment domestic learners create an OpenCCC account and submit CCCApply (welcome email with Peralta Student ID typically arrives within 24 hours), then register for classes in Campus Solutions; Admissions & Records operates at 2050 Center Street, Room 152 (BCC-AdmissionsRecords@peralta.edu), with official transcripts handled via Parchment.',
        sourceUrl: 'https://www.berkeleycitycollege.edu/admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants already in the United States or seeking an F-1 visa submit BCC’s OpenCCC International application and direct queries to international@peralta.edu, verifying current US student-visa rules on travel.state.gov.',
        sourceUrl: 'https://www.berkeleycitycollege.edu/admissions',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Berkeley City College — Admissions & Records (CCCApply, OpenCCC International & Campus Solutions)', url: 'https://www.berkeleycitycollege.edu/admissions', readOn: '2026-12-13' },
      { label: 'Berkeley City College — Academic Departments Directory', url: 'https://www.berkeleycitycollege.edu/academic-departments', readOn: '2026-12-13' },
      { label: 'Berkeley City College — High School Dual Enrollment & FERPA Rules', url: 'https://www.berkeleycitycollege.edu/dual-enrollment', readOn: '2026-12-13' },
      { label: 'Berkeley City College — Class Schedules, 2026–27 Catalog & Common Course Numbering', url: 'https://www.berkeleycitycollege.edu/academics/schedule-and-catalog', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'the-wright-institute',
    slug: 'the-wright-institute',
    nameEn: 'The Wright Institute',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Berkeley',
    established: 1968,
    admissionExams: [
      'Programme-specific graduate psychology admission requirements reviewed evenly across criteria (Psy.D. in Clinical Psychology due January 5; M.A. in Counseling Psychology Priority February 1 / Standard May 1 on wi.edu/admission)',
    ],
    applicationPlatform:
      'The Wright Institute online graduate admissions portal (wi.edu/admission; admissions@wi.edu, 510-841-9230 ext. 171)',
    programLevels: ['masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.wi.edu/about',
    descriptionEn:
      'The Wright Institute is a specialist school in Berkeley, California, USA, established in 1968.',
    courses: [],
    instructionNote: {
      text: 'Accredited by WASC Senior College and University Commission, The Wright Institute teaches exclusively in English across two Berkeley locations: the APA-accredited Doctor of Psychology (Psy.D.) in Clinical Psychology at 2728 Durant Avenue and the California Board of Behavioral Sciences (BBS)–approved Master of Arts (M.A.) in Counseling Psychology at 1000 Dwight Way.',
      sourceUrl: 'https://www.wi.edu/about',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Doctor of Psychology (Psy.D.) in Clinical Psychology (APA-Accredited, 3-Year Trimester Coursework & Clinical Practica)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.wi.edu/psyd-program',
        readOn: '2026-12-13',
      },
      {
        name: 'Master of Arts (M.A.) in Counseling Psychology (2-Year Day & Weekend Cohorts)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.wi.edu/ma-program',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'Applications open October 1 for both graduate tracks: Clinical Psychology (Psy.D.) is due January 5, while Counseling Psychology (M.A.) sets Priority February 1 and Standard May 1 deadlines (plus Early January 15, General April 15, and Final July 15 consideration windows) with rolling review as space allows.',
        sourceUrl: 'https://www.wi.edu/admission',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'International graduate applicants follow the same October 1 application cycle and contact admissions@wi.edu (510-841-9230 ext. 171) to confirm international credential evaluation, English proficiency, and F-1 documentation requirements before applying.',
        sourceUrl: 'https://www.wi.edu/admission',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'The Wright Institute — About (Founded 1968, WASC/APA/BBS Accreditation & Berkeley Campuses)', url: 'https://www.wi.edu/about', readOn: '2026-12-13' },
      { label: 'The Wright Institute — Doctor of Psychology (Psy.D.) in Clinical Psychology', url: 'https://www.wi.edu/psyd-program', readOn: '2026-12-13' },
      { label: 'The Wright Institute — Master of Arts (M.A.) in Counseling Psychology', url: 'https://www.wi.edu/ma-program', readOn: '2026-12-13' },
      { label: 'The Wright Institute — Graduate Admissions Deadlines & Contact', url: 'https://www.wi.edu/admission', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EAST & SE ASIA HUB 1 (2 -> unlocks Kuala Lumpur, Malaysia) ─
  {
    id: 'asia-pacific-university-malaysia',
    slug: 'asia-pacific-university-malaysia',
    nameEn: 'Asia Pacific University of Technology & Innovation',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Kuala Lumpur',
    admissionExams: [
      'Pre-university, diploma, or honours-degree entry credentials aligned to programme level (SPM, IGCSE/O-Levels, A-Levels, UEC, or equivalent international schooling; verify per programme on apu.edu.my/our-courses)',
      'English language proficiency (or Asia Pacific Language Centre [APLC] English preparation where required)',
    ],
    applicationPlatform:
      'Asia Pacific University (APU) direct online application portal and International Students Application Procedure (apu.edu.my/international-students)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.apu.edu.my/about-apu',
    descriptionEn:
      'Asia Pacific University of Technology & Innovation is a private university in Kuala Lumpur, Malaysia.',
    courses: [],
    instructionNote: {
      text: 'Located along the KL-Seremban highway under 16 km from KLCC in Kuala Lumpur, APU teaches in English to an international community from more than 130 nations across Pre-University Foundation and Diploma pathways, Honours Bachelor’s degrees, Master’s, DBA, PhD, and Open & Distance Learning (ODL) programmes, including the optional APU–DMU Dual Degree Programme.',
      sourceUrl: 'https://www.apu.edu.my/international-students',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Computing, Technology & Games Development (Computer Science, AI, Cyber Security, Quantum Computing, Data Analytics, Software Engineering, Cloud & FinTech)',
        specialization: 'computing',
        sourceUrl: 'https://www.apu.edu.my/our-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering (Electrical & Electronic, Computer, Mechatronic, Mechanical & Petroleum Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://www.apu.edu.my/our-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Business, Management, Accounting, Banking, Finance & Actuarial Studies',
        specialization: 'business',
        sourceUrl: 'https://www.apu.edu.my/our-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Design, Creative Media, Animation, VFX, Industrial Design & Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.apu.edu.my/our-courses',
        readOn: '2026-12-13',
      },
      {
        name: 'Psychology, International Relations & Education',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.apu.edu.my/our-courses',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Malaysian students enter via Foundation, Diploma, or direct Honours Bachelor’s and Postgraduate intakes listed on apu.edu.my, with published merit-scholarship tracks for SPM, UEC, A-Level, and IGCSE qualifiers and PTPTN loan options.',
        sourceUrl: 'https://www.apu.edu.my/about-apu',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants from over 130 nationalities apply directly to APU across Foundation, Diploma, Undergraduate, Postgraduate, and APLC English pathways; APU notes estimated living expenses of RM 1,600–2,000 (USD 400–500) per month — verify current Malaysian student-visa rules on official Malaysian government channels.',
        sourceUrl: 'https://www.apu.edu.my/international-students',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'APU — About APU (Kuala Lumpur Location, MDEC Status, Facilities & DMU Dual Degree)', url: 'https://www.apu.edu.my/about-apu', readOn: '2026-12-13' },
      { label: 'APU — Our Courses (Foundation, Diploma, UG, Master’s, DBA/PhD & ODL)', url: 'https://www.apu.edu.my/our-courses', readOn: '2026-12-13' },
      { label: 'APU — International Students (130+ Nationalities, Campus Life & Living Cost Estimate)', url: 'https://www.apu.edu.my/international-students', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'universiti-kuala-lumpur',
    slug: 'universiti-kuala-lumpur',
    nameEn: 'Universiti Kuala Lumpur',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'east-southeast-asia',
    country: 'malaysia',
    city: 'Kuala Lumpur',
    established: 2002,
    admissionExams: [
      'Academic certificates and transcripts aligned to Malaysian Qualifications Agency (MQA) level guidelines for Foundation, Diploma, Bachelor’s, Master’s, and PhD entry',
      'IELTS',
      'TOEFL',
    ],
    applicationPlatform:
      'Universiti Kuala Lumpur (UniKL) online application portal (undergraduate-admission/, postgraduate-admission/, and international-admission/ with EMGS Visa Approval Letter processing)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.unikl.edu.my/about-us/overview/',
    descriptionEn:
      'Universiti Kuala Lumpur is an institute of technology in Kuala Lumpur, Malaysia, established in 2002.',
    courses: [],
    instructionNote: {
      text: 'Wholly owned by MARA Corporation Sdn Bhd and headquartered at 1016 Jalan Sultan Ismail, 50250 Kuala Lumpur (MOHE Reg. No. DU011(W)), UniKL operates 13 specialised branch institutes under the One Institute, One Specialisation model, enrolling more than 30,000 students in English-taught foundation, diploma, undergraduate, and postgraduate technical programmes.',
      sourceUrl: 'https://www.unikl.edu.my/about-us/overview/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Aviation, Aerospace, Aircraft Maintenance (EASA Part 66) & Avionics Engineering Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.unikl.edu.my/programmesa-to-z/',
        readOn: '2026-12-13',
      },
      {
        name: 'Automotive, Chemical, Bioprocess, Mechanical, Electrical & Maritime Engineering Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.unikl.edu.my/programmesa-to-z/',
        readOn: '2026-12-13',
      },
      {
        name: 'Computing, Information Technology, Computer System Security & Animation / Creative Digital Media',
        specialization: 'computing',
        sourceUrl: 'https://www.unikl.edu.my/programmesa-to-z/',
        readOn: '2026-12-13',
      },
      {
        name: 'Biomedical Engineering, Public Health, Medical Science & Pharmacy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.unikl.edu.my/postgraduate-admission/',
        readOn: '2026-12-13',
      },
      {
        name: 'Accounting, Business Administration, Entrepreneurship & Supply Chain Management',
        specialization: 'business',
        sourceUrl: 'https://www.unikl.edu.my/postgraduate-admission/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Undergraduate applicants across Foundation, Diploma, and Bachelor programmes submit the online application (approximately 10 minutes) via unikl.edu.my/undergraduate-admission/, after which an admissions representative connects to guide status checks and online course registration.',
        sourceUrl: 'https://www.unikl.edu.my/undergraduate-admission/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants upload MQA-aligned academic transcripts, passport biodata page, and IELTS/TOEFL (or equivalent; otherwise placed in E-LIP) for 3–5 working day evaluation, accept offers within two weeks with an RM 2,200 initial enrolment fee, and obtain an EMGS Visa Approval Letter (VAL, 3–9 weeks; verify rules on educationmalaysia.gov.my).',
        sourceUrl: 'https://www.unikl.edu.my/international-admission/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'UniKL — About Overview (Established 2002, 13 Institutes, 30,000+ Students)', url: 'https://www.unikl.edu.my/about-us/overview/', readOn: '2026-12-13' },
      { label: 'UniKL — Programmes A to Z (Engineering Tech, Aviation, Computing & Business)', url: 'https://www.unikl.edu.my/programmesa-to-z/', readOn: '2026-12-13' },
      { label: 'UniKL — Undergraduate Admission Process', url: 'https://www.unikl.edu.my/undergraduate-admission/', readOn: '2026-12-13' },
      { label: 'UniKL — Postgraduate Admission (Master’s Coursework/Research/ODL & PhD)', url: 'https://www.unikl.edu.my/postgraduate-admission/', readOn: '2026-12-13' },
      { label: 'UniKL — International Admission (IELTS/TOEFL, E-LIP, RM 2,200 & EMGS VAL)', url: 'https://www.unikl.edu.my/international-admission/', readOn: '2026-12-13', section: 'admission-tests' },
      { label: 'UniKL — Contact Us (1016 Jalan Sultan Ismail, Kuala Lumpur)', url: 'https://www.unikl.edu.my/contact-us/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── EAST & SE ASIA HUB 2 (2 -> unlocks Kanazawa, Japan) ────────
  {
    id: 'kanazawa-college-of-art',
    slug: 'kanazawa-college-of-art',
    nameEn: 'Kanazawa College of Art',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kanazawa',
    admissionExams: [
      'Common Test for University Admissions',
      'University-administered practical studio examination, essay, interview, or portfolio screening (General Selection across all majors; School Recommendation for SCAPe, Industrial Design, and Craft)',
    ],
    applicationPlatform:
      'Kanazawa College of Art institutional admissions office (kanazawa-bidai.ac.jp/admission/; 2-40-1 Kodatsuno, Kanazawa, Ishikawa 920-8656)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.kanazawa-bidai.ac.jp/about/',
    descriptionEn:
      'Kanazawa College of Art is a specialist school in Kanazawa, Japan.',
    courses: [],
    instructionNote: {
      text: 'Founded by citizens of Kanazawa in the postwar period and located at 2-40-1 Kodatsuno, Kanazawa, Kanazawa College of Art is one of Japan’s Five Public Art Universities (Gogeidai), teaching in Japanese across its Faculty of Art and Design and Graduate School (Master’s and Doctoral programmes), supported by the Art & Craft Research Institute and Sori Yanagi Design Research Institute.',
      sourceUrl: 'https://www.kanazawa-bidai.ac.jp/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Department of Fine Art (Japanese Painting, Oil Painting, Sculpture, and Study of Contemporary Art Practice & Visual Culture [SCAPe])',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kanazawa-bidai.ac.jp/faculty/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Design (Holistic Design & Industrial Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.kanazawa-bidai.ac.jp/faculty/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Craft & Graduate School of Art and Design (Master’s & Doctoral Programmes)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.kanazawa-bidai.ac.jp/faculty/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Undergraduate applicants enter through two Japanese-medium pathways published on kanazawa-bidai.ac.jp/admission/: General Selection across all departments/majors (designated Common Test for University Admissions subjects plus university practical test, essay, and interview) or two-stage School Recommendation Selection (document review then portfolio, interview, and practical test) for SCAPe, Industrial Design, and Craft.',
        sourceUrl: 'https://www.kanazawa-bidai.ac.jp/admission/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Kanazawa College of Art — About & Campus Address (Kodatsuno, Kanazawa)', url: 'https://www.kanazawa-bidai.ac.jp/about/', readOn: '2026-12-13' },
      { label: 'Kanazawa College of Art — Faculty of Art and Design & Graduate School', url: 'https://www.kanazawa-bidai.ac.jp/faculty/', readOn: '2026-12-13' },
      { label: 'Kanazawa College of Art — Admissions (General Selection with Common Test & School Recommendation)', url: 'https://www.kanazawa-bidai.ac.jp/admission/', readOn: '2026-12-13', section: 'admission-tests' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'kanazawa-gakuin-university',
    slug: 'kanazawa-gakuin-university',
    nameEn: 'Kanazawa Gakuin University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kanazawa',
    admissionExams: [
      'Common Test for University Admissions',
      'University-administered General Selection (2-subject or 3-subject), Comprehensive Selection (Rounds I–IV), School Recommendation (Rounds I–II), and Adult Learner Selection',
    ],
    applicationPlatform:
      'Kanazawa Gakuin University Internet Application (Web出願) via kanazawa-gu.ac.jp/admissions/ and kanazawa-gu.ac.jp/admissions/outline/',
    programLevels: ['bachelors', 'masters'],
    englishTaught: false,
    websiteUrl: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
    descriptionEn:
      'Kanazawa Gakuin University is a private university in Kanazawa, Japan.',
    courses: [],
    instructionNote: {
      text: 'Situated at 10 Sue-machi, Kanazawa, Ishikawa (about 35 minutes by Hokuriku Railroad bus from JR Kanazawa Station), Kanazawa Gakuin University teaches in Japanese across seven undergraduate faculties — including the Faculty of Information Engineering opened in April 2024 — and three graduate schools.',
      sourceUrl: 'https://www.kanazawa-gu.ac.jp/accessguide/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Information Engineering (opened April 2024)',
        specialization: 'computing',
        sourceUrl: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Economics (Economics, Business Administration & Economic Information) and Graduate School of Business & Information Studies',
        specialization: 'business',
        sourceUrl: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Literature (Japanese Lit, English & American Lit, History & Archaeology, Psychology) and Graduate School of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education (Elementary, Secondary English & Early Childhood/Kindergarten)',
        specialization: 'education',
        sourceUrl: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Art, Faculty of Nutrition & Faculty of Sports Science (plus Graduate School of Sports & Health Sciences)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants apply online for 2027 entry across Comprehensive Selection (Rounds I–IV, September–March), School Recommendation (Rounds I–II, November–December), General Selection (Rounds I–III, January–March in 2- or 3-subject formats across Kanazawa and regional venues including Tokyo, Nagoya, and Osaka), Common Test for University Admissions Utilization (Rounds I–III with no separate university exam), or Adult Learner Selection.',
        sourceUrl: 'https://www.kanazawa-gu.ac.jp/admissions/outline/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'Kanazawa Gakuin University — Admission Policy & 7 Faculties / 3 Graduate Schools', url: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/', readOn: '2026-12-13' },
      { label: 'Kanazawa Gakuin University — Admissions Hub (2027 Guide, Web Application & Graduate)', url: 'https://www.kanazawa-gu.ac.jp/admissions/', readOn: '2026-12-13' },
      { label: 'Kanazawa Gakuin University — 2027 Admissions Outline (Common Test, General & Schedules)', url: 'https://www.kanazawa-gu.ac.jp/admissions/outline/', readOn: '2026-12-13', section: 'admission-tests' },
      { label: 'Kanazawa Gakuin University — Access Guide (10 Sue-machi, Kanazawa)', url: 'https://www.kanazawa-gu.ac.jp/accessguide/', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },

  // ───────────────── INDIA (2 -> unlocks Gorakhpur, Uttar Pradesh) ──────────────
  {
    id: 'mmmut-gorakhpur',
    slug: 'mmmut-gorakhpur',
    nameEn: 'Madan Mohan Malaviya University of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Gorakhpur',
    established: 2013,
    admissionExams: [
      'JEE Main',
      'CUET UG',
      'CUET PG',
      'GATE',
      'Malaviya Entrance Test (MET) for MBA and vacant M.Tech seats after GATE-qualified candidates',
    ],
    applicationPlatform:
      'MMMUT Gorakhpur online counselling using NTA JEE Main, CUET UG, CUET PG, GATE, or university MET scores (mmmut.ac.in/A_UG and mmmut.ac.in/A_PG)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.mmmut.ac.in/About',
    descriptionEn:
      'Madan Mohan Malaviya University of Technology is an institute of technology in Gorakhpur, Uttar Pradesh, India, established in 2013.',
    courses: [],
    instructionNote: {
      text: 'MMMUT Gorakhpur teaches in English across undergraduate 4-year B.Tech (eight branches), BBA, and B.Pharm degrees, 12 full-time M.Tech specialisations, 2-year MCA (offered since 1987–88), 2-year self-financed MBA (since 2001–02), 2-year M.Sc (Physics, Chemistry, Mathematics), and full-time/part-time doctoral programmes across 12 disciplines.',
      sourceUrl: 'https://www.mmmut.ac.in/Programmes',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering Departments (Civil, Mechanical, Electrical, Electronics & Communication, ECE–IoT & Chemical Engineering)',
        specialization: 'engineering',
        sourceUrl: 'https://www.mmmut.ac.in/Programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Computer Science & Engineering and Information Technology & Computer Application (B.Tech CSE/IT, M.Tech & MCA)',
        specialization: 'computing',
        sourceUrl: 'https://www.mmmut.ac.in/Programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Pharmaceutical Science and Technology (4-Year B.Pharm)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.mmmut.ac.in/Programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Management Studies (4-Year BBA & 2-Year MBA)',
        specialization: 'business',
        sourceUrl: 'https://www.mmmut.ac.in/Programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Sciences & Humanities (Physics & Material Science, Chemistry & Environmental Science, Mathematics & Scientific Computing, Humanities & Social Sciences)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.mmmut.ac.in/Programmes',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'B.Tech First Year (1,189 total seats: 1,035 base + 51 TFW + 103 Other State supernumerary seats) admits through NTA JEE Main 2026 (requiring 10+2 >=55% [50% SC/ST] and >=60% PCM/elective average [55% SC/ST]); B.Pharm (100 seats), BBA, and Diploma B.Tech Lateral Entry admit through NTA CUET UG 2026, while B.Sc Lateral Entry uses CUET PG 2026.',
        sourceUrl: 'https://www.mmmut.ac.in/A_UG',
        readOn: '2026-12-13',
      },
      {
        audience: 'domestic',
        level: 'postgraduate',
        text: 'MCA (75 seats) and M.Sc (Physics 38, Mathematics 37, Chemistry 38) admit through NTA CUET PG; MBA (75 seats) admits through the Malaviya Entrance Test (MET); and all 12 M.Tech specialisations admit GATE-qualified candidates first with vacant seats offered via MET.',
        sourceUrl: 'https://www.mmmut.ac.in/A_PG',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'MMMUT Gorakhpur — About (State Technical University Established 2013 / MMMEC 1962)', url: 'https://www.mmmut.ac.in/About', readOn: '2026-12-13' },
      { label: 'MMMUT Gorakhpur — Academic Programmes & Departments (UG, PG & PhD)', url: 'https://www.mmmut.ac.in/Programmes', readOn: '2026-12-13' },
      { label: 'MMMUT Gorakhpur — UG Admissions (JEE Main 2026, CUET UG/PG & 1,189 B.Tech Seats)', url: 'https://www.mmmut.ac.in/A_UG', readOn: '2026-12-13', section: 'admission-tests' },
      { label: 'MMMUT Gorakhpur — PG Admissions (CUET PG, GATE & MET)', url: 'https://www.mmmut.ac.in/A_PG', readOn: '2026-12-13', section: 'admission-tests' },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'ddu-gorakhpur-university',
    slug: 'ddu-gorakhpur-university',
    nameEn: 'Deen Dayal Upadhyaya Gorakhpur University',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Gorakhpur',
    established: 1950,
    admissionExams: [
      'DDU Gorakhpur University programme-wise UG/PG entrance counselling and original-document verification (published on ddugu.ac.in/admission-notice.php)',
      'Research Eligibility Test (RET) and departmental interview/presentation for Ph.D. admission',
    ],
    applicationPlatform:
      'DDU Gorakhpur University Admission Portal and departmental counselling notices (ddugu.ac.in/admission-notice.php); International Cell / Study in India support for foreign applicants',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://ddugu.ac.in/about-us.php',
    descriptionEn:
      'Deen Dayal Upadhyaya Gorakhpur University is a public university in Gorakhpur, Uttar Pradesh, India, established in 1950.',
    courses: [],
    instructionNote: {
      text: 'Spanning 190.96 acres in Civil Lines, Gorakhpur (273009), NAAC A++–accredited DDU Gorakhpur University comprises eight faculties and 40 departments serving more than 12,000 enrolled students (over 50% women) alongside affiliated colleges across three districts of Eastern Uttar Pradesh.',
      sourceUrl: 'https://ddugu.ac.in/about-us.php',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering & Technology (B.Tech in IT, CSE, ECE & Mechanical Engineering; M.Sc Computer Science & Bioinformatics)',
        specialization: 'engineering',
        sourceUrl: 'https://ddugu.ac.in/programs-new.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Sciences, Agriculture & Pharmacy (B.Pharm, D.Pharm, M.Sc Physics, Chemistry, Mathematics, Statistics, Zoology, Botany, Biotechnology, Microbiology, Environmental Science & Agriculture)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ddugu.ac.in/programs-new.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Commerce, Management & Hospitality (B.Com Banking & Insurance, MBA, M.Com & BHMCT/MHMCT)',
        specialization: 'business',
        sourceUrl: 'https://ddugu.ac.in/programs-new.php',
        readOn: '2026-12-13',
      },
      {
        name: 'Law, Education & Social Sciences (LL.M., B.Ed., M.Ed., Economics, Political Science, Sociology, Psychology, History & Geography)',
        specialization: 'law',
        sourceUrl: 'https://ddugu.ac.in/programs-new.php',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic UG, PG, professional (B.A. LL.B., LL.B., BBA, BCA, MBA, M.Ed.), and doctoral applicants follow programme-wise counselling, spot-counselling, document-verification, and Research Eligibility Test (RET) notices posted on ddugu.ac.in/admission-notice.php.',
        sourceUrl: 'https://ddugu.ac.in/admission-notice.php',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Foreign applicants coordinate through the university’s International Cell (Study in India initiative, ddugu.ac.in/international-cell.php) for academic admission guidance and campus-settlement support, verifying active Indian student-visa requirements through official Indian government channels.',
        sourceUrl: 'https://ddugu.ac.in/international-cell.php',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      { label: 'DDU Gorakhpur University — About Us (Founded 1950, NAAC A++, 8 Faculties & 40 Departments)', url: 'https://ddugu.ac.in/about-us.php', readOn: '2026-12-13' },
      { label: 'DDU Gorakhpur University — Academic Programmes Directory (UG, PG, Special, Diploma & PhD)', url: 'https://ddugu.ac.in/programs-new.php', readOn: '2026-12-13' },
      { label: 'DDU Gorakhpur University — Admission & RET PhD Notices', url: 'https://ddugu.ac.in/admission-notice.php', readOn: '2026-12-13' },
      { label: 'DDU Gorakhpur University — International Cell (Study in India)', url: 'https://ddugu.ac.in/international-cell.php', readOn: '2026-12-13' },
    ],
    lastVerified: '2026-12-13',
  },
];
