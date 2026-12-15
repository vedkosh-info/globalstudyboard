import type { College } from '@/lib/colleges';

/**
 * Wave 15B — Peer-Destination Regional City-Hub Unlockers Across 7 Peer Destinations
 * (16 secular categorized College profiles -> unlocks 8 new regional city directories:
 * 306 -> 314 published place pages):
 *
 *   - UK & Ireland (2 -> unlocks York, England):
 *       1. York College & University Centre
 *       2. Askham Bryan College & University Centre
 *   - Europe (4 -> unlocks Aarhus, Denmark & Karlsruhe, Germany):
 *       3. VIA University College
 *       4. Danish School of Media and Journalism (DMJX)
 *       5. Karlsruhe University of Applied Sciences (HKA)
 *       6. Karlsruhe University of Education (PH Karlsruhe)
 *   - Canada (2 -> unlocks Sherbrooke, Quebec):
 *       7. Champlain College Lennoxville
 *       8. Cégep de Sherbrooke
 *   - USA (2 -> unlocks Portland, Oregon):
 *       9. Oregon Health & Science University (OHSU)
 *      10. Portland Community College (PCC)
 *   - East & Southeast Asia (2 -> unlocks Kobe, Japan):
 *      11. University of Hyogo
 *      12. Kobe City University of Foreign Studies (KCUFS)
 *   - Russia & CIS (2 -> unlocks Samara, Russia):
 *      13. Samara State Technical University (SamGTU)
 *      14. Samara State University of Economics (SSEU)
 *   - India (2 -> unlocks Dehradun, Uttarakhand):
 *      15. DIT University
 *      16. Graphic Era (Deemed to be University)
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 (captcha=false) server-rendered official
 * institutional subpages on 2026-12-13.
 */
export const WAVE15B_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── UK & IRELAND (2 -> unlocks York, England) ───────────────────
  {
    id: 'york-college-university-centre',
    slug: 'york-college-university-centre',
    nameEn: 'York College & University Centre',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'York',
    admissionExams: [
      'A-Levels or equivalent Level 3 qualifications (University Centre undergraduate entry)',
      'Course-specific entry requirements & GCSE/secondary credentials (verify on yorkcollege.ac.uk)',
    ],
    applicationPlatform:
      'York College online application portal (Level 3, A-Level, T-Level, vocational, apprenticeship & part-time courses); University Centre undergraduate filing routes published per course on yorkcollege.ac.uk',
    programLevels: ['bachelors', 'associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.yorkcollege.ac.uk/university-centre',
    descriptionEn:
      'York College & University Centre is a community college in York, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Operating in York, North Yorkshire, York College & University Centre teaches in English across full-time and part-time Level 3 programmes (A-Levels, T-Levels, vocational courses, and apprenticeships) and University Centre undergraduate qualifications including Foundation Degrees, Bachelor’s degrees, final-year BA progression routes, HNC/HNDs, and higher apprenticeships.',
      sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'York School of Art',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        name: 'Business & Professional Studies',
        specialization: 'business',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        name: 'Construction',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        name: 'Early Years & Education',
        specialization: 'education',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        name: 'Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'natural-sciences',
      'business',
      'arts-humanities',
      'architecture-design',
      'education',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'UK learners apply online through York College’s application portal for Level 3 A-Level, T-Level, vocational, and apprenticeship courses (one active application at a time, amendable via Admissions), and check individual University Centre degree and HNC/HND course pages for full-time or part-time entry procedures.',
        sourceUrl: 'https://www.yorkcollege.ac.uk/apply',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International students aged 16 to 18 (turning 16 by 1 June preceding September entry) may apply to Level 3 courses for a single September intake (no January intake; no international scholarships). York College explicitly states it cannot sponsor international students for higher education (degrees, Access courses, HNCs, or HNDs); confirm active visa rules on gov.uk.',
        sourceUrl: 'https://www.yorkcollege.ac.uk/international',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'York College & University Centre — Undergraduate & Higher Education Provision',
        url: 'https://www.yorkcollege.ac.uk/university-centre',
        readOn: '2026-12-13',
      },
      {
        label: 'York College — How to Apply (Online Application & Admissions Information)',
        url: 'https://www.yorkcollege.ac.uk/apply',
        readOn: '2026-12-13',
      },
      {
        label: 'York College — International Students (Level 3 Courses, Intake & FAQs)',
        url: 'https://www.yorkcollege.ac.uk/international',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'askham-bryan-college',
    slug: 'askham-bryan-college',
    nameEn: 'Askham Bryan College & University Centre',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'York',
    admissionExams: [
      'Course-specific UCAS undergraduate entry qualifications for University Centre Askham Bryan degrees (verify on askham-bryan.ac.uk)',
    ],
    applicationPlatform:
      'UCAS (University Centre Askham Bryan undergraduate degree programmes); Askham Bryan College online and paper application forms (Further Education, apprenticeships & 19+ adult courses)',
    programLevels: ['bachelors', 'associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.askham-bryan.ac.uk/higher-education-landing/',
    descriptionEn:
      'Askham Bryan College & University Centre is a community college in York, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Located six miles west of York in the village of Askham Bryan (YO23 3FR) with a specialist veterinary nursing centre in Gateshead, University Centre Askham Bryan teaches in English across land-based higher education, Further Education, and apprenticeships, and participates in the Yorkshire & Humber Institute of Technology consortium.',
      sourceUrl: 'https://www.askham-bryan.ac.uk/higher-education-landing/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Animal Science, Agriculture, Equine & Adventure Sport Programmes (York Campus)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.askham-bryan.ac.uk/higher-education-landing/',
        readOn: '2026-12-13',
      },
      {
        name: 'Veterinary Nursing Programmes (York Campus & Gateshead Centre)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.askham-bryan.ac.uk/higher-education-landing/',
        readOn: '2026-12-13',
      },
      {
        name: 'Science Centre & Yorkshire & Humber Institute of Technology Provision',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.askham-bryan.ac.uk/higher-education-landing/',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['natural-sciences', 'medicine-health', 'agriculture-environment'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants for undergraduate degree study at University Centre Askham Bryan (UCAB) apply through UCAS, while Post-16 Further Education, apprenticeship, and 19+ adult learners apply directly via course pages on askham-bryan.ac.uk or the downloadable 2026–2027 / 2027–2028 paper forms.',
        sourceUrl: 'https://www.askham-bryan.ac.uk/apply/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Applicants outside the UK should verify qualification equivalence, fee status, and UK Student Route sponsorship availability directly with Askham Bryan Admissions (applications@askham-bryan.ac.uk) and gov.uk before submitting a UCAS application.',
        sourceUrl: 'https://www.askham-bryan.ac.uk/apply/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'University Centre Askham Bryan — Higher Education in York & Gateshead',
        url: 'https://www.askham-bryan.ac.uk/higher-education-landing/',
        readOn: '2026-12-13',
      },
      {
        label: 'Askham Bryan College — About Us & Principal’s Welcome',
        url: 'https://www.askham-bryan.ac.uk/about-us/welcome/',
        readOn: '2026-12-13',
      },
      {
        label: 'Askham Bryan College — Apply for Degree (UCAS), College & Apprenticeship Courses',
        url: 'https://www.askham-bryan.ac.uk/apply/',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── EUROPE #1 (2 -> unlocks Aarhus, Denmark) ───────────────────
  {
    id: 'via-university-college',
    slug: 'via-university-college',
    nameEn: 'VIA University College',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'denmark',
    city: 'Aarhus',
    established: 2008,
    admissionExams: [
      'Danish upper-secondary qualification or equivalent international secondary diploma',
      'Programme-specific subject & English proficiency requirements (verify on en.via.dk)',
    ],
    applicationPlatform:
      'Danish coordinated higher-education portal (Optagelse.dk) & VIA University College admissions guidance (verify exact programme steps on en.via.dk)',
    programLevels: ['bachelors', 'associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://en.via.dk/about-via',
    descriptionEn:
      'VIA University College is a public university in Aarhus, Denmark, established in 2008.',
    courses: [],
    instructionNote: {
      text: 'Established in 2008 and regulated by the Danish Ministry of Higher Education and Science, VIA University College is one of Denmark’s six state-financed university colleges, operating eight campuses across Central Denmark including Campus Aarhus C and Campus Aarhus N (seven health-profession programmes near Aarhus University Hospital) with 40+ higher education programmes, 9 English-taught professional bachelor’s degrees (typically 3 years and 5 months with mandatory internships), and 10 research centres.',
      sourceUrl: 'https://en.via.dk/study-environment/campuses',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Technology and Construction Programmes (XR, AI, Industry 4.0 & Modelling)',
        specialization: 'computing',
        sourceUrl: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Creative Programmes (Fashion, Lifestyle, Animation & Graphic Arts)',
        specialization: 'architecture-design',
        sourceUrl: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Business Programmes',
        specialization: 'business',
        sourceUrl: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
      {
        name: 'Teacher & Social / Early Childhood Education Programmes',
        specialization: 'education',
        sourceUrl: 'https://en.via.dk/about-via',
        readOn: '2026-12-13',
      },
      {
        name: 'Nursing & Physiotherapy Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://en.via.dk/about-via',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'medicine-health',
      'business',
      'architecture-design',
      'education',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Danish and EU/EEA applicants review professional bachelor’s entry prerequisites across VIA’s eight Central Denmark campuses on en.via.dk and submit applications under Denmark’s coordinated higher-education admission cycle.',
        sourceUrl: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants targeting VIA’s nine English-taught professional bachelor’s degrees, Erasmus+ exchanges, or summer schools confirm qualification equivalence, documentation, tuition status, and Danish residence-permit requirements directly with VIA admissions counsellors and official Danish authorities.',
        sourceUrl: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'VIA University College — About VIA (8 Campuses, 40+ Programmes, State Accreditation)',
        url: 'https://en.via.dk/about-via',
        readOn: '2026-12-13',
      },
      {
        label: 'VIA University College — Degree Programmes & Professional Bachelor’s Structure',
        url: 'https://en.via.dk/programmes',
        readOn: '2026-12-13',
      },
      {
        label: 'VIA University College — Eight Campuses (Campus Aarhus C, Campus Aarhus N & Central Denmark)',
        url: 'https://en.via.dk/study-environment/campuses',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'danish-school-of-media-and-journalism',
    slug: 'danish-school-of-media-and-journalism',
    nameEn: 'Danish School of Media and Journalism (DMJX)',
    type: 'research-university',
    category: 'specialist-school',
    region: 'europe',
    country: 'denmark',
    city: 'Aarhus',
    admissionExams: [
      'DMJX programme-specific entry tests & Danish higher-education criteria (9 BA programmes)',
      'Partner-institution nomination & English readiness (international exchange & Erasmus Mundus MA)',
    ],
    applicationPlatform:
      'DMJX online application portal (international exchange semesters, 1 April / 1 October deadlines) & Erasmus Mundus Journalism / Danish coordinated degree portals (verify on dmjx.dk)',
    programLevels: ['bachelors', 'masters', 'associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.dmjx.dk/international/about/learn-discover-innovate',
    descriptionEn:
      'Danish School of Media and Journalism (DMJX) is a specialist school in Aarhus, Denmark.',
    courses: [],
    instructionNote: {
      text: 'Domiciled in Aarhus and Copenhagen with around 2,000 full-time students, nearly 2,000 part-time students annually, and 160 full-time teaching and research staff, DMJX offers nine BA programmes, diploma/continuing education, the two-year English-taught Erasmus Mundus MA in Journalism, Media and Globalisation, and English-taught international exchange semesters welcoming 60 incoming students each term.',
      sourceUrl: 'https://www.dmjx.dk/international/about/learn-discover-innovate',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Journalism, Photojournalism & Communication (Campus Aarhus)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs',
        readOn: '2026-12-13',
      },
      {
        name: 'Visual Communication, Interactive Design & Media Production (Campus Copenhagen)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['architecture-design', 'media-communication'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants to DMJX’s nine Danish-taught BA programmes, short courses, and diploma programmes verify programme-specific admission steps and entrance tests directly on dmjx.dk.',
        sourceUrl: 'https://www.dmjx.dk/international/about/learn-discover-innovate',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International exchange candidates submit online applications and supporting documents by 1 April (Fall semester) or 1 October (Spring semester) under Erasmus code DK ARHUS10, while graduate applicants review the two-year Erasmus Mundus MA in Journalism, Media and Globalisation and confirm Danish residence-permit and CPR rules on dmjx.dk and nyidanmark.dk.',
        sourceUrl: 'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'DMJX — About International Studies (9 BA Programmes, Aarhus & Copenhagen Campuses)',
        url: 'https://www.dmjx.dk/international/about/learn-discover-innovate',
        readOn: '2026-12-13',
      },
      {
        label: 'DMJX — English-Taught Exchange Semesters & Erasmus Mundus Journalism MA',
        url: 'https://www.dmjx.dk/international/studies-english/exchange-study-abroad-programs',
        readOn: '2026-12-13',
      },
      {
        label: 'DMJX — Coming to Denmark (Residence Permit, CPR & Aarhus International Office)',
        url: 'https://www.dmjx.dk/international/coming-denmark',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── EUROPE #2 (2 -> unlocks Karlsruhe, Germany) ───────────────────
  {
    id: 'karlsruhe-university-of-applied-sciences',
    slug: 'karlsruhe-university-of-applied-sciences',
    nameEn: 'Karlsruhe University of Applied Sciences (HKA)',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Karlsruhe',
    admissionExams: [
      'Higher education entrance qualification (German or recognised international equivalent)',
      'Programme-specific German or English language proficiency proof (verify on h-ka.de)',
    ],
    applicationPlatform:
      'HKA online application portal (direct without Hochschulstart for open-admission Bachelor’s and Master’s tracks; alongside Hochschulstart registration for admission-restricted Bachelor’s programmes)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.h-ka.de/en/study',
    descriptionEn:
      'Karlsruhe University of Applied Sciences (HKA) is a public university in Karlsruhe, Germany.',
    courses: [],
    instructionNote: {
      text: 'Located at Moltkestraße 30 in Karlsruhe, Baden-Württemberg, Karlsruhe University of Applied Sciences (Die HKA) teaches primarily in German across six applied faculties while delivering four entirely English-taught degrees: Bachelor of Electrical Engineering and Information Technology plus Master’s degrees in Geomatics, Sensor Systems Technology, and the Tricontinental Master in Global Studies.',
      sourceUrl: 'https://www.h-ka.de/en/study/study-in-english/degree-programs',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Architecture and Civil Engineering',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Information Management and Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Electrical Engineering and Information Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Mechanical Engineering and Mechatronics',
        specialization: 'engineering',
        sourceUrl: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Computer Science and Business Information Systems',
        specialization: 'computing',
        sourceUrl: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Management Science and Engineering',
        specialization: 'business',
        sourceUrl: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'business',
      'architecture-design',
      'media-communication',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'First-semester applicants apply online through the HKA portal — directly without Hochschulstart for open-admission Bachelor’s and Master’s tracks, and alongside Hochschulstart registration for admission-restricted Bachelor’s programmes (Winter 2026/27 cutoff 15 July 2026; Summer 2027 opens November 2026) — paying mandatory Karlsruhe semester fees (EUR 108.70 student union + EUR 70 admin + EUR 16 AStA).',
        sourceUrl: 'https://www.h-ka.de/en/discover/application/applying-for-bachelor/application',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants check recognition of foreign secondary or Bachelor’s credentials, programme language requirements (including HKA’s four English-taught degrees), Baden-Württemberg fee regulations, and DAAD STIBET funding directly on h-ka.de before applying.',
        sourceUrl: 'https://www.h-ka.de/en/study/guidance-counseling/financing',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'HKA — Study & Six Faculties (Karlsruhe)',
        url: 'https://www.h-ka.de/en/study',
        readOn: '2026-12-13',
      },
      {
        label: 'HKA — Applying for a Bachelor’s Program (Admission-Restricted & Non-Selective Tracks)',
        url: 'https://www.h-ka.de/en/discover/application/applying-for-bachelor/application',
        readOn: '2026-12-13',
      },
      {
        label: 'HKA — Applying for a Master’s Program (Online Portal & Schedule)',
        url: 'https://www.h-ka.de/en/discover/application/applying-for-master/application',
        readOn: '2026-12-13',
      },
      {
        label: 'HKA — Study in English (Four Entirely English-Taught Degrees)',
        url: 'https://www.h-ka.de/en/study/study-in-english/degree-programs',
        readOn: '2026-12-13',
      },
      {
        label: 'HKA — Financing, Semester Fees & DAAD STIBET Scholarships',
        url: 'https://www.h-ka.de/en/study/guidance-counseling/financing',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'karlsruhe-university-of-education',
    slug: 'karlsruhe-university-of-education',
    nameEn: 'Karlsruhe University of Education (PH Karlsruhe)',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'germany',
    city: 'Karlsruhe',
    admissionExams: [
      'Higher education entrance qualification & programme-specific selection criteria (verify on ph-karlsruhe.de)',
      'German language proficiency for German-taught teacher training & educational sciences programmes',
    ],
    applicationPlatform:
      'PH Karlsruhe standardised online application procedure (verify programme-specific steps and deadlines on ph-karlsruhe.de/en/study)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.ph-karlsruhe.de/en/university',
    descriptionEn:
      'Karlsruhe University of Education (PH Karlsruhe) is a public university in Karlsruhe, Germany.',
    courses: [],
    instructionNote: {
      text: 'Building on a 200+ year Karlsruhe teacher-training tradition, Karlsruhe University of Education (PH Karlsruhe) serves approximately 3,400 to 3,500 students with 50 lecturers/professors and 170 academic/research staff, holding full doctoral and habilitation awarding rights in educational sciences and collaborating locally through the Karlsruhe School of Education.',
      sourceUrl: 'https://www.ph-karlsruhe.de/en/university',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Arts and Humanities (Faculty A)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ph-karlsruhe.de/en/university',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Natural and Social Sciences (Faculty B)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ph-karlsruhe.de/en/university',
        readOn: '2026-12-13',
      },
      {
        name: 'Educational Sciences, Teacher Training & Doctoral Programmes',
        specialization: 'education',
        sourceUrl: 'https://www.ph-karlsruhe.de/en/study',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['natural-sciences', 'arts-humanities', 'education'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students follow PH Karlsruhe’s standardised application procedure across teacher-training, educational-sciences Bachelor’s/Master’s, continuing-education, and doctoral tracks, confirming subject combinations and selection rules on each degree page.',
        sourceUrl: 'https://www.ph-karlsruhe.de/en/study',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants and incoming exchange students coordinate credential recognition, language proficiency, and Baden-Württemberg enrolment requirements with PH Karlsruhe’s International Office via ph-karlsruhe.de/en/study.',
        sourceUrl: 'https://www.ph-karlsruhe.de/en/study',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'Karlsruhe University of Education — University Overview, Faculties A & B & Governance',
        url: 'https://www.ph-karlsruhe.de/en/university',
        readOn: '2026-12-13',
      },
      {
        label: 'Karlsruhe University of Education — For Prospective Students (Degree Courses & Application)',
        url: 'https://www.ph-karlsruhe.de/en/study',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── CANADA (2 -> unlocks Sherbrooke, Quebec) ───────────────────
  {
    id: 'champlain-college-lennoxville',
    slug: 'champlain-college-lennoxville',
    nameEn: 'Champlain College Lennoxville',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Quebec',
    city: 'Sherbrooke',
    admissionExams: [
      'Compulsory Quebec secondary school qualifications (DES) or equivalent secondary credentials',
      'Programme-specific course prerequisites & academic standing (verify on crc-lennox.qc.ca)',
    ],
    applicationPlatform:
      'Quebec SRAM / Champlain College Lennoxville Registrar’s Office admission portal (verify active filing steps on crc-lennox.qc.ca/admission/)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.crc-lennox.qc.ca/about-us/',
    descriptionEn:
      'Champlain College Lennoxville is a community college in Sherbrooke, Quebec, Canada.',
    courses: [],
    instructionNote: {
      text: 'Located in Lennoxville, a borough of the City of Sherbrooke in Quebec’s Eastern Townships, Champlain College Lennoxville is a public English-language CEGEP serving approximately 1,200 students on a university campus shared with Bishop’s University (sharing classrooms, library, laboratories, residences, sports complex, health clinic, and dining facilities); over 50% of students come from Francophone secondary schools.',
      sourceUrl: 'https://www.crc-lennox.qc.ca/about-us/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Pre-University Programs (Arts, Literature & Communication; Liberal Arts; Visual Arts)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Pre-University Science & Social Science Programs (incl. Science, Computer Science & Math)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Program: Business',
        specialization: 'business',
        sourceUrl: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Program: Computer Science Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Program: Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Program: Special Education Techniques',
        specialization: 'education',
        sourceUrl: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'computing',
      'natural-sciences',
      'medicine-health',
      'business',
      'arts-humanities',
      'education',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants apply to a specific full-time Pre-University, Technical, or Springboard to DCS/DEC-Tremplin programme; applications are assessed on secondary qualifications, academic performance, and course prerequisites alongside Quebec Law 14 rules affecting English-language CEGEPs.',
        sourceUrl: 'https://www.crc-lennox.qc.ca/admission/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants confirm programme prerequisites, international fee schedules, Quebec Temporary Selection for Studies (CAQ) rules on quebec.ca, and IRCC Study Permit eligibility on canada.ca with the Registrar’s Office before applying.',
        sourceUrl: 'https://www.crc-lennox.qc.ca/admission/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'Champlain College Lennoxville — About Us (Shared Campus in Sherbrooke, 1,200 Students)',
        url: 'https://www.crc-lennox.qc.ca/about-us/',
        readOn: '2026-12-13',
      },
      {
        label: 'Champlain College Lennoxville — Admission Information, Law 14 & Registrar’s Office',
        url: 'https://www.crc-lennox.qc.ca/admission/',
        readOn: '2026-12-13',
      },
      {
        label: 'Champlain College Lennoxville — Pre-University & Technical Programs Catalogue',
        url: 'https://www.crc-lennox.qc.ca/programs/',
        readOn: '2026-12-13',
      },
      {
        label: 'Champlain College Lennoxville — How to Apply (SRAM Application Guide)',
        url: 'https://www.crc-lennox.qc.ca/how-to-apply/',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'cegep-de-sherbrooke',
    slug: 'cegep-de-sherbrooke',
    nameEn: 'Cégep de Sherbrooke',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'Quebec',
    city: 'Sherbrooke',
    admissionExams: [
      'Quebec secondary school diploma (DES) or equivalent credentials assessed via SRAM',
      'Programme-specific prerequisites & French proficiency (verify via SRAM & cegepsherbrooke.qc.ca)',
    ],
    applicationPlatform:
      'Service régional d’admission du Montréal métropolitain (SRAM) for Regular Sector Rounds 1–3; direct email late-admission process via admission@cegepsherbrooke.qc.ca where open',
    programLevels: ['associate', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://cegepsherbrooke.qc.ca/formations/',
    descriptionEn:
      'Cégep de Sherbrooke is a community college in Sherbrooke, Quebec, Canada.',
    courses: [],
    instructionNote: {
      text: 'Operating in Sherbrooke, Quebec, Cégep de Sherbrooke teaches in French across Pre-University DEC programmes, Double DEC pathways, Technical DEC programmes, Tremplin DEC (081.06), continuing-education Attestations of College Studies (AEC), and Recognition of Acquired Competencies (RAC).',
      sourceUrl: 'https://cegepsherbrooke.qc.ca/formations/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Pre-University Programs (Sciences de la nature, Sciences humaines, Arts visuels, Arts, lettres et communication, Danse, Musique & Double DEC)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/formations/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Programs: Administration et gestion',
        specialization: 'business',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/formations/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Programs: Techniques de l’informatique (Programmation & Gestion de réseaux) & AEC Cybersécurité / Web IA',
        specialization: 'computing',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Programs: Analyses biomédicales & Biotechnologies',
        specialization: 'medicine-health',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/formations/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Program: Bioécologie',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/formations/',
        readOn: '2026-12-13',
      },
      {
        name: 'Technical Program: Technologie de maintenance industrielle',
        specialization: 'engineering',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'medicine-health',
      'business',
      'arts-humanities',
      'agriculture-environment',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Quebec and Canadian-resident Regular Sector applicants apply through SRAM across three published rounds (for Autumn 2027: portal opens 12 January 2027; Round 1 deadline 1 March 2027, Round 2 21 April 2027, Round 3 26 May 2027; late admission for open Winter 2027 programmes runs until 8 January 2027 at noon).',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants follow the dedicated international pathway on cegepsherbrooke.qc.ca alongside SRAM filing, Quebec CAQ processing on quebec.ca, and federal IRCC Study Permit requirements on canada.ca.',
        sourceUrl: 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'Cégep de Sherbrooke — Formations (Préuniversitaires, Techniques, AEC & RAC)',
        url: 'https://cegepsherbrooke.qc.ca/formations/',
        readOn: '2026-12-13',
      },
      {
        label: 'Cégep de Sherbrooke — Admission Secteur Régulier (SRAM 2027 Dates & Programmes)',
        url: 'https://cegepsherbrooke.qc.ca/admission-secteur-regulier/',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── USA (2 -> unlocks Portland, Oregon) ───────────────────
  {
    id: 'oregon-health-and-science-university',
    slug: 'oregon-health-and-science-university',
    nameEn: 'Oregon Health & Science University (OHSU)',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'usa',
    country: 'usa',
    state: 'Oregon',
    city: 'Portland',
    admissionExams: [
      'School-specific health-professions entrance requirements per OHSU programme (verify on ohsu.edu/education/academics-and-admissions)',
    ],
    applicationPlatform:
      'Individual OHSU school & national health-professions centralized application systems (each of OHSU’s five schools manages its own cycle; verify on ohsu.edu/education/academics-and-admissions)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ohsu.edu/education',
    descriptionEn:
      'Oregon Health & Science University (OHSU) is a specialist school in Portland, Oregon, USA.',
    courses: [],
    instructionNote: {
      text: 'Operating in Portland as Oregon’s only public academic health center, OHSU teaches in English across five schools and more than 55 degree, certificate, and residency programs — spanning medicine, nursing (five Oregon campuses plus online), dentistry, the joint OHSU-PSU School of Public Health, and the joint OSU-OHSU Doctor of Pharmacy program.',
      sourceUrl: 'https://www.ohsu.edu/education',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Medicine (M.D., M.D./Ph.D., Graduate Studies & Health Professions)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ohsu.edu/education/ohsu-programs-and-schools',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Nursing (Bachelor’s, Master’s, D.N.P. & Ph.D.)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ohsu.edu/education',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Dentistry (D.M.D. & Six Advanced Dental Education Programs)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ohsu.edu/school-of-dentistry/programs-and-admissions',
        readOn: '2026-12-13',
      },
      {
        name: 'OHSU-PSU School of Public Health (Undergraduate, M.P.H., Dual Degrees & Ph.D.)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ohsu.edu/education',
        readOn: '2026-12-13',
      },
      {
        name: 'OSU-OHSU Doctor of Pharmacy (Pharm.D.) Program',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ohsu.edu/education',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['medicine-health'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Each OHSU school manages its own admissions workflow and prerequisites, with many annual deadlines falling between October and February (others rolling); the M.D. program publishes strong preference for Oregon residents, nonresidents with Oregon heritage, and applicants with strong healthcare, leadership, or academic achievements (U.S. citizens, DACA, or permanent residents; M.D./Ph.D. excludes DACA), and eligible entrants receive the OHSU Tuition Promise.',
        sourceUrl: 'https://www.ohsu.edu/school-of-medicine/md-program/admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants must verify per-program eligibility (including clinical-licensure and residency preferences in M.D./D.M.D. versus graduate biomedical sciences), English proficiency rules, and U.S. F-1/J-1 sponsorship directly with the target OHSU school before applying.',
        sourceUrl: 'https://www.ohsu.edu/education/academics-and-admissions',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'OHSU — About Oregon Health & Science University',
        url: 'https://www.ohsu.edu/about',
        readOn: '2026-12-13',
      },
      {
        label: 'OHSU — Education Overview (Five Schools & 55+ Programs)',
        url: 'https://www.ohsu.edu/education',
        readOn: '2026-12-13',
      },
      {
        label: 'OHSU — Programs and Schools Directory',
        url: 'https://www.ohsu.edu/education/ohsu-programs-and-schools',
        readOn: '2026-12-13',
      },
      {
        label: 'OHSU — How to Apply (School-Level Admissions & Deadlines)',
        url: 'https://www.ohsu.edu/education/academics-and-admissions',
        readOn: '2026-12-13',
      },
      {
        label: 'OHSU — 2026–2027 Tuition & Fee Book and OHSU Tuition Promise',
        url: 'https://www.ohsu.edu/education/tuition-and-fees',
        readOn: '2026-12-13',
      },
      {
        label: 'OHSU School of Medicine — M.D. Program Admissions',
        url: 'https://www.ohsu.edu/school-of-medicine/md-program/admissions',
        readOn: '2026-12-13',
      },
      {
        label: 'OHSU School of Dentistry — D.M.D. & Advanced Dental Programs',
        url: 'https://www.ohsu.edu/school-of-dentistry/programs-and-admissions',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'portland-community-college',
    slug: 'portland-community-college',
    nameEn: 'Portland Community College (PCC)',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Oregon',
    city: 'Portland',
    admissionExams: [
      'Panther Portal reading, writing & math placement (grades, transcripts or test results)',
      'GED preparation & ESOL tracks available; F-1 international admission rules via OISS',
    ],
    applicationPlatform:
      'PCC free online admission application, MyPCC & Panther Portal (domestic students); Office of International Student Services (OISS) for F-1 international applicants',
    programLevels: ['associate', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.pcc.edu/about/',
    descriptionEn:
      'Portland Community College (PCC) is a community college in Portland, Oregon, USA.',
    courses: [],
    instructionNote: {
      text: 'Serving more than 50,000 full-time and part-time students as Oregon’s largest post-secondary institution, Portland Community College teaches in English across four comprehensive campuses (Cascade, Rock Creek, Southeast, and Sylvania), ten centers, and online learning, offering certificates, associate’s degrees, university transfer degrees, dual credit, ESOL, and GED preparation.',
      sourceUrl: 'https://www.pcc.edu/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Credit Certificates, Associate’s & University Transfer Degree Programs',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.pcc.edu/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Workforce, Health Professionals & Business Training Programs',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.pcc.edu/about/',
        readOn: '2026-12-13',
      },
      {
        name: 'Dual Credit, Early College, ESOL & High School Equivalency (GED) Programs',
        specialization: 'education',
        sourceUrl: 'https://www.pcc.edu/enroll/',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['medicine-health', 'arts-humanities', 'education'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'New and returning domestic students submit PCC’s free online application before term cutoffs (e.g. Winter term deadline 14 December), complete online orientation, activate MyPCC, submit grades/transcripts or test scores for reading, writing, and math placement in Panther Portal, and register for classes.',
        sourceUrl: 'https://www.pcc.edu/enroll/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'Prospective F-1 international students follow separate deadlines and admission checklists through PCC’s Office of International Student Services (OISS, international@pcc.edu), covering degree programs, housing, orientation, tuition, and F-1 visa maintenance.',
        sourceUrl: 'https://www.pcc.edu/international-students/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'Portland Community College — About PCC (50,000+ Students, 4 Campuses & 10 Centers)',
        url: 'https://www.pcc.edu/about/',
        readOn: '2026-12-13',
      },
      {
        label: 'Portland Community College — Enroll at PCC (Free Application, Placement & Dual Credit)',
        url: 'https://www.pcc.edu/enroll/',
        readOn: '2026-12-13',
      },
      {
        label: 'Portland Community College — Office of International Student Services (F-1 Students)',
        url: 'https://www.pcc.edu/international-students/',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── EAST & SE ASIA (2 -> unlocks Kobe, Japan) ───────────────────
  {
    id: 'university-of-hyogo',
    slug: 'university-of-hyogo',
    nameEn: 'University of Hyogo',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kobe',
    established: 2004,
    admissionExams: [
      'University of Hyogo Undergraduate & Graduate School Entrance Selections (verify per school on u-hyogo.ac.jp)',
    ],
    applicationPlatform:
      'University of Hyogo Undergraduate and Graduate School Entrance Selection procedures (headquartered at Kobe Campus for Commerce, Nishi-ku, Kobe)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.u-hyogo.ac.jp/english/about/index.html',
    descriptionEn:
      'University of Hyogo is a public university in Kobe, Japan, established in 2004.',
    courses: [],
    instructionNote: {
      text: 'Established in 2004 through the merger of Kobe University of Commerce, Himeji Institute of Technology, and the College of Nursing Art and Science, University of Hyogo is operated by Hyogo Public University Corporation across nine campuses anchored in Kobe (8-2-1 Gakuennishi-machi, Nishi-ku), serving 6,635 students (as of 2024) across six undergraduate schools and nine graduate schools primarily in Japanese.',
      sourceUrl: 'https://www.u-hyogo.ac.jp/english/about/history/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'School of Economics and Management',
        specialization: 'business',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Social Information Science & Graduate School of Information Science',
        specialization: 'computing',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'School & Graduate School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'School & Graduate School of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Human Science and Environment & Graduate Schools of Landscape Design / Regional Resource Management',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'College & Graduate School of Nursing Art and Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Graduate Schools of Social Science & Disaster Resilience and Governance',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'natural-sciences',
      'medicine-health',
      'business',
      'social-sciences',
      'agriculture-environment',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants review Undergraduate School and Graduate School Entrance Selection schedules published per faculty on u-hyogo.ac.jp/english/admissions/index.html and the university’s Japanese admissions guidelines.',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/admissions/index.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants (enrolled from 24 countries as of 2024, alongside 47 overseas university exchange agreements and published international tuition-exemption funds) verify school-level entrance tests, language requirements, and Japanese Certificate of Eligibility (CoE) timelines directly on u-hyogo.ac.jp.',
        sourceUrl: 'https://www.u-hyogo.ac.jp/english/about/keyfacts/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'University of Hyogo — About Us & Kobe Administrative Headquarters',
        url: 'https://www.u-hyogo.ac.jp/english/about/index.html',
        readOn: '2026-12-13',
      },
      {
        label: 'University of Hyogo — History (2004 Three-University Merger & Campuses)',
        url: 'https://www.u-hyogo.ac.jp/english/about/history/',
        readOn: '2026-12-13',
      },
      {
        label: 'University of Hyogo — Key Facts (6,635 Students, 9 Campuses & International Data)',
        url: 'https://www.u-hyogo.ac.jp/english/about/keyfacts/',
        readOn: '2026-12-13',
      },
      {
        label: 'University of Hyogo — Academics (6 Undergraduate & 9 Graduate Schools)',
        url: 'https://www.u-hyogo.ac.jp/english/academics/',
        readOn: '2026-12-13',
      },
      {
        label: 'University of Hyogo — Admissions Portal',
        url: 'https://www.u-hyogo.ac.jp/english/admissions/index.html',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'kobe-city-university-of-foreign-studies',
    slug: 'kobe-city-university-of-foreign-studies',
    nameEn: 'Kobe City University of Foreign Studies (KCUFS)',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Kobe',
    established: 1946,
    admissionExams: [
      'Japanese public university undergraduate & graduate entrance screening (verify active requirements on kobe-cufs.ac.jp)',
    ],
    applicationPlatform:
      'Kobe City University of Foreign Studies Admissions & Japanese Government (MEXT) Scholarship / Research Student pathways (Nishi-ku, Kobe)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.kobe-cufs.ac.jp/english/about_kcufs/overview.html',
    descriptionEn:
      'Kobe City University of Foreign Studies (KCUFS) is a public university in Kobe, Japan, established in 1946.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1946 at 9 Chome-1 Gakuen Higashimachi, Nishi-ku, Kobe, Kobe City University of Foreign Studies (KCUFS) enrols approximately 2,000 students in Day and Evening undergraduate programmes and Master’s/Doctoral graduate studies centred on English, Russian, Chinese, Spanish, Japanese Studies, and International Relations, partnering with about 45 overseas universities.',
      sourceUrl: 'https://www.kobe-cufs.ac.jp/english/about_kcufs/overview.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Department of English Studies (Day & Evening Courses)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Russian Studies, Chinese Studies & Spanish Studies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of International Relations',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html',
        readOn: '2026-12-13',
      },
      {
        name: 'Graduate School of Foreign Studies (Master’s & Doctoral Courses; incl. Japanese Studies)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/index.html',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['social-sciences', 'arts-humanities'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Undergraduate entrants choose between the Day Course (published annual tuition JPY 535,800; Kobe resident/family entrance fee JPY 282,000 vs non-resident JPY 423,000) and the Evening Course (annual tuition JPY 267,900; entrance fee JPY 141,000 / JPY 211,500), verifying current exam booklets on kobe-cufs.ac.jp.',
        sourceUrl: 'https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International students review Undergraduate, Graduate School, Research Student, and Japanese Government (MEXT) Scholarship tracks alongside student-association/insurance fees and Japanese CoE/visa rules on kobe-cufs.ac.jp.',
        sourceUrl: 'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/index.html',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'KCUFS — University Overview (Founded 1946, ~2,000 Students, ~45 Overseas Partners)',
        url: 'https://www.kobe-cufs.ac.jp/english/about_kcufs/overview.html',
        readOn: '2026-12-13',
      },
      {
        label: 'KCUFS — Undergraduate Departments (Day & Evening Courses)',
        url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/undergraduate/index.html',
        readOn: '2026-12-13',
      },
      {
        label: 'KCUFS — Graduate School of Foreign Studies (Master’s & Doctoral Courses)',
        url: 'https://www.kobe-cufs.ac.jp/english/academic_programs/graduate_school/index.html',
        readOn: '2026-12-13',
      },
      {
        label: 'KCUFS — Published Undergraduate Tuition & Entrance Fees (Day & Evening Courses)',
        url: 'https://www.kobe-cufs.ac.jp/english/campuslife/tuition_and_other_fees.html',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── RUSSIA & CIS (2 -> unlocks Samara, Russia) ───────────────────
  {
    id: 'samara-state-technical-university',
    slug: 'samara-state-technical-university',
    nameEn: 'Samara State Technical University (SamGTU)',
    type: 'public-university',
    category: 'public-university',
    region: 'russia',
    country: 'russia',
    city: 'Samara',
    established: 1914,
    admissionExams: [
      'Russian federal higher-education entrance rules (EGE or SamGTU entrance examinations; verify active rules on samgtu.ru)',
    ],
    applicationPlatform:
      'Samara State Technical University Admissions Commission & Russian federal higher-education portals (statutory disclosures at samgtu.ru/sveden/common)',
    programLevels: ['bachelors', 'masters', 'phd', 'associate'],
    englishTaught: false,
    websiteUrl: 'https://samgtu.ru/sveden/common',
    descriptionEn:
      'Samara State Technical University (SamGTU) is a public university in Samara, Russia, established in 1914.',
    courses: [],
    instructionNote: {
      text: 'Founded on 3 July 1914 and headquartered at 244 Molodogvardeyskaya Street in Samara (also known as Samara Polytech), Samara State Technical University (FGBOU VO SamGTU) is a federal state budgetary higher education institution teaching primarily in Russian across engineering, oil and gas, architecture and construction, computing, management, and secondary vocational programmes, alongside regional branches.',
      sourceUrl: 'https://samgtu.ru/sveden/common',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Academy of Civil Engineering and Architecture (ASA — Industrial & Civil Engineering; Architecture & Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://samgtu.ru/sveden/struct',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Automation and Information Technologies',
        specialization: 'computing',
        sourceUrl: 'https://samgtu.ru/sveden/struct',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Oil and Gas Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://samgtu.ru/sveden/struct',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Engineering, Economics and Humanities Education & Higher School of Management and Technologies',
        specialization: 'business',
        sourceUrl: 'https://samgtu.ru/sveden/struct',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['engineering', 'computing', 'business', 'architecture-design'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Russian domestic applicants review accredited Bakalavriat, Spetsialitet, Magistratura, Aspirantura, and secondary vocational programmes in SamGTU’s statutory disclosures (samgtu.ru/sveden/education) and submit documents per annual federal admissions timelines.',
        sourceUrl: 'https://samgtu.ru/sveden/education',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants confirm Russian-language readiness, credential recognition, Russian Government Scholarship quota versus contract tuition options, and student-visa documentation directly via samgtu.ru before applying.',
        sourceUrl: 'https://samgtu.ru/sveden/common',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'SamGTU — Statutory Basic Information (Founded 03.07.1914, Samara)',
        url: 'https://samgtu.ru/sveden/common',
        readOn: '2026-12-13',
      },
      {
        label: 'SamGTU — Organisational Structure (Academies, Institutes & Faculties)',
        url: 'https://samgtu.ru/sveden/struct',
        readOn: '2026-12-13',
      },
      {
        label: 'SamGTU — Statutory Educational Programmes Disclosure',
        url: 'https://samgtu.ru/sveden/education',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'samara-state-university-of-economics',
    slug: 'samara-state-university-of-economics',
    nameEn: 'Samara State University of Economics (SSEU)',
    type: 'public-university',
    category: 'public-university',
    region: 'russia',
    country: 'russia',
    city: 'Samara',
    established: 1931,
    admissionExams: [
      'Russian federal higher-education entrance rules (EGE or SSEU entrance examinations; verify active rules on sseu.ru)',
    ],
    applicationPlatform:
      'Samara State University of Economics Admissions Commission & Russian federal higher-education portals (statutory disclosures at sseu.ru/sveden/common/)',
    programLevels: ['bachelors', 'masters', 'phd', 'associate'],
    englishTaught: false,
    websiteUrl: 'https://www.sseu.ru/sveden/common/',
    descriptionEn:
      'Samara State University of Economics (SSEU) is a public university in Samara, Russia, established in 1931.',
    courses: [],
    instructionNote: {
      text: 'Founded on 12 September 1931 and located at 141 Sovetskoy Armii Street in Samara, the Federal State Autonomous Educational Institution of Higher Education “Samara State University of Economics” (FGAOU VO SSEU) teaches primarily in Russian across national and world economics, enterprise economics, management, marketing, logistics and service, law, applied informatics, and secondary vocational programmes.',
      sourceUrl: 'https://www.sseu.ru/sveden/common/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Institute of National and World Economy',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.sseu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Law',
        specialization: 'law',
        sourceUrl: 'https://www.sseu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institutes of Enterprise Economics, Management & Marketing, Logistics and Service',
        specialization: 'business',
        sourceUrl: 'https://www.sseu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Secondary Vocational and Pre-Professional Education',
        specialization: 'education',
        sourceUrl: 'https://www.sseu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
    ],
    specializations: ['business', 'law', 'social-sciences', 'education'],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Russian domestic applicants review accredited Bakalavriat, Spetsialitet, Magistratura, Aspirantura, and SPO programmes in SSEU’s statutory disclosures (sseu.ru/sveden/education/) and apply under annual Russian federal admission schedules.',
        sourceUrl: 'https://www.sseu.ru/sveden/education/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants confirm Russian-medium admission rules, foreign-credential recognition, paid-education schedules, and Russian student-visa invitation requirements directly with SSEU via sseu.ru/sveden/common/.',
        sourceUrl: 'https://www.sseu.ru/sveden/common/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'SSEU — Statutory Basic Information (Founded 12 September 1931, Samara)',
        url: 'https://www.sseu.ru/sveden/common/',
        readOn: '2026-12-13',
      },
      {
        label: 'SSEU — Organisational Structure (Institutes of Economics, Law, Management & Marketing)',
        url: 'https://www.sseu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        label: 'SSEU — Statutory Educational Programmes Disclosure',
        url: 'https://www.sseu.ru/sveden/education/',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── INDIA (2 -> unlocks Dehradun, Uttarakhand) ───────────────────
  {
    id: 'dit-university',
    slug: 'dit-university',
    nameEn: 'DIT University',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Dehradun',
    admissionExams: [
      'JEE Main (B.Tech & B.Arch merit counselling; optional alongside Class XII PCM merit)',
      'NATA (B.Arch)',
      'GATE (M.Tech & Ph.D.)',
      'CAT / MAT / XAT / CMAT (MBA)',
      'CUET (accepted across courses for scholarships)',
      'DUET / UKSEE / DITU Nursing Entrance Test (course-specific tracks)',
    ],
    applicationPlatform:
      'DIT University direct online admission portal (dituniversity.edu.in) followed by merit counselling, document verification, and INR 10,000 admission confirmation fee',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.dituniversity.edu.in/about-us/',
    descriptionEn:
      'DIT University is a private university in Dehradun, Uttarakhand, India.',
    courses: [],
    instructionNote: {
      text: 'Operating on a 21-acre campus in Doon Valley, Dehradun, DIT University teaches in English across 9 Schools and Colleges and 22 academic departments with 300+ faculty and 8,000+ students, spanning engineering, computing, architecture and design, pharmacy, healthcare sciences, natural sciences, management, and liberal arts.',
      sourceUrl: 'https://www.dituniversity.edu.in/about-us/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering Programmes (CSE, Civil, Electrical, ECE, IT, Mechanical, Petroleum & Energy)',
        specialization: 'engineering',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        name: 'Computing & Computer Applications Programmes (BCA, MCA & B.Sc Data Science / AI)',
        specialization: 'computing',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        name: 'Architecture, Planning & Design Programmes (B.Arch, M.Plan, B.Des & M.Des UX)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        name: 'Pharmacy, Nursing & Allied Healthcare Professions (B.Pharm, M.Pharm, B.Sc Nursing, BPT & Optometry)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        name: 'Management Programmes (MBA & MBA FinTech)',
        specialization: 'business',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        name: 'Sciences Programmes (B.Sc & M.Sc Physics, Chemistry, Mathematics, Statistics & Clinical Research)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        name: 'Humanities & Social Sciences Programmes (BA/MA Economics, English & Psychology)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'natural-sciences',
      'medicine-health',
      'business',
      'arts-humanities',
      'architecture-design',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Indian applicants apply online at dituniversity.edu.in and enter merit-based counselling via JEE Main or Class XII marks (B.Tech; 10% seats reserved for XII Board toppers), NATA/JEE (B.Arch), CAT/MAT/XAT/CMAT/UKSEE/DUET + GD/PI (MBA, min 50% UG aggregate), GATE/UGC-NET/DUET + interview (M.Tech), or June/December Ph.D. admissions, confirming seats with INR 10,000 admission fee.',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'NRI and international candidates apply under DIT University’s dedicated NRI/Sponsored category (10% B.Tech allocation) and International Admissions channel, verifying qualification equivalence and Indian student-visa requirements directly on dituniversity.edu.in.',
        sourceUrl: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'DIT University — About Us (21-Acre Dehradun Campus, 9 Schools, 22 Departments)',
        url: 'https://www.dituniversity.edu.in/about-us/',
        readOn: '2026-12-13',
      },
      {
        label: 'DIT University — Admission Procedure (UG, PG, Doctoral & Entrance Exams)',
        url: 'https://www.dituniversity.edu.in/admissions/admission-procedure',
        readOn: '2026-12-13',
      },
      {
        label: 'DIT University — DITU at a Glance',
        url: 'https://www.dituniversity.edu.in/about-us/dit-at-a-glance',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  {
    id: 'graphic-era-university',
    slug: 'graphic-era-university',
    nameEn: 'Graphic Era (Deemed to be University)',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Uttarakhand',
    city: 'Dehradun',
    admissionExams: [
      'GECET (Graphic Era Common Entrance Test — 2-hour, 100-MCQ online proctored test)',
      'Qualifying examination merit (Class XII / undergraduate marks per programme)',
    ],
    applicationPlatform:
      'Graphic Era (Deemed to be University) direct online admission portal (INR 1,500 application fee across all courses; no outsourced admission agents)',
    programLevels: ['bachelors', 'masters', 'phd', 'associate'],
    englishTaught: true,
    websiteUrl: 'https://geu.ac.in/admissions/admissions-overview',
    descriptionEn:
      'Graphic Era (Deemed to be University) is a private university in Dehradun, Uttarakhand, India.',
    courses: [],
    instructionNote: {
      text: 'Operating in Dehradun, Uttarakhand, Graphic Era (Deemed to be University) teaches in English across more than 85 undergraduate, postgraduate, certificate, and Ph.D. programmes spanning engineering, computing, management and commerce, law, biosciences and agriculture, nursing and paramedical sciences, humanities, and design.',
      sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Engineering Departments (Aerospace, Civil, CSE, Electrical, ECE, Mechanical & Petroleum)',
        specialization: 'engineering',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Computer Applications',
        specialization: 'computing',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Commerce, Management & Hospitality Management',
        specialization: 'business',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Law',
        specialization: 'law',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Nursing & Paramedical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Biosciences, Biotechnology, Chemistry, Mathematics, Microbiology & Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Departments of Agriculture, Environmental Science & Food Science and Technology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'School of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Humanities and Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
    ],
    specializations: [
      'engineering',
      'computing',
      'natural-sciences',
      'medicine-health',
      'business',
      'law',
      'social-sciences',
      'architecture-design',
      'agriculture-environment',
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants complete GEU’s six-step online admission process directly on geu.ac.in (INR 1,500 application fee; no third-party outsourcing), qualifying via academic merit or GECET (with tuition-fee scholarship slabs up to 100%, a 7 SGPA / zero-backlog continuation rule, an additional 10% female-candidate scholarship, and a 5% concession for wards of Defence Personnel).',
        sourceUrl: 'https://geu.ac.in/admissions/scholarship',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        text: 'International applicants confirm programme eligibility, credential equivalence, fee schedules, and Indian student-visa requirements directly with Graphic Era’s Admissions Office (enquiry@geu.ac.in) before submitting fees.',
        sourceUrl: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        label: 'Graphic Era (Deemed to be University) — Admissions Overview (85+ Programmes & Online Process)',
        url: 'https://geu.ac.in/admissions/admissions-overview',
        readOn: '2026-12-13',
      },
      {
        label: 'Graphic Era (Deemed to be University) — GECET Pattern, Eligibility & Scholarship Slabs',
        url: 'https://geu.ac.in/admissions/gecet',
        readOn: '2026-12-13',
      },
      {
        label: 'Graphic Era (Deemed to be University) — Academic Scholarships & Concessions (7 SGPA, 10% Female, 5% Defence)',
        url: 'https://geu.ac.in/admissions/scholarship',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
