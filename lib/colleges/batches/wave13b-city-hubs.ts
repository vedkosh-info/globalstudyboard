import type { College } from '@/lib/colleges';

/**
 * Wave 13B — Peer-Destination Regional City-Hub Unlockers Across 8 Peer Destinations
 * (16 secular categorized College profiles -> unlocks 9 new regional city directories:
 * 289 -> 298 published place pages):
 *
 *   - UK & Ireland (2 -> unlocks Bath, England):
 *       1. Bath Spa University
 *       2. Bath College
 *   - Europe (2 -> unlocks Lausanne, Switzerland):
 *       3. University of Lausanne
 *       4. EHL Hospitality Business School
 *   - Canada (2 -> unlocks Burnaby, British Columbia & Waterloo, Ontario):
 *       5. Fraser International College (Burnaby, BC)
 *       6. Perimeter Institute for Theoretical Physics (Waterloo, ON)
 *   - USA (2 -> unlocks Minneapolis, Minnesota):
 *       7. Minneapolis College
 *       8. Dunwoody College of Technology
 *   - Australia & New Zealand (2 -> unlocks Gold Coast, Queensland):
 *       9. Griffith College
 *      10. Envirotech Education
 *   - East & Southeast Asia (2 -> unlocks Daejeon, South Korea):
 *      11. Chungnam National University
 *      12. Hanbat National University
 *   - Russia & CIS (2 -> unlocks Nizhny Novgorod, Russia):
 *      13. Nizhny Novgorod State Technical University named after R.E. Alekseev
 *      14. Minin University
 *   - India (2 -> unlocks Jaipur, Rajasthan):
 *      15. IIHMR University
 *      16. Manipal University Jaipur
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 (captcha=false) server-rendered official
 * institutional subpages on 2026-12-07.
 */
export const WAVE13B_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── UK & IRELAND (2 -> unlocks Bath, England) ───────────────────
  {
    id: 'bath-spa-university',
    slug: 'bath-spa-university',
    nameEn: 'Bath Spa University',
    type: 'public-university',
    category: 'public-university',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Bath',
    established: 1852,
    admissionExams: [
      'A-Levels (UCAS undergraduate honours & integrated master’s entry)',
      'BTEC Nationals (Level 3 vocational entry route)',
      'IB (International Baccalaureate Diploma)',
      'IELTS (international undergraduate & postgraduate English proficiency)',
      'TOEFL iBT (international English proficiency)',
      'PTE Academic (international English proficiency)',
    ],
    applicationPlatform:
      'UCAS (full-time undergraduate honours & integrated master’s); DfE Apply (PGCE teacher training); Bath Spa direct online portal (taught postgraduate & MPhil/PhD research)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.bathspa.ac.uk/courses/',
    descriptionEn: 'Bath Spa University is a public university in Bath, England, UK, established in 1852.',
    courses: [],
    instructionNote: {
      text: 'Tracing its origins to the 1852 Bath School of Art, Bath Spa University teaches in English across Newton Park, Locksbrook Campus, and Sion Hill in Bath (plus BSU London sites in Canary Wharf and Hackney), offering BA/BSc honours, four-year Integrated Master’s, one-year PGCE (Qualified Teacher Status), taught MA/MSc/MTeach/MRes, and MPhil/PhD research degrees.',
      sourceUrl: 'https://www.bathspa.ac.uk/courses/types-of-courses/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Bath Business School (Business, Management, Economics, Marketing & Law)',
        specialization: 'business',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
      {
        name: 'Bath School of Music and Performing Arts & School of Creative and Cultural Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Design (Art, Fashion, Graphic & Digital Design at Locksbrook Campus)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Education and Humanities (Primary & Secondary PGCE Teacher Training, History, English & Publishing)',
        specialization: 'education',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Sciences (Computing, Biosciences, Food and Nutrition, Psychology, Geography & Environmental Sciences)',
        specialization: 'computing',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
      {
        name: 'Film, Media and Production Subject Cluster',
        specialization: 'media-communication',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UK full-time undergraduate applicants apply via UCAS (with portfolio review or auditions for Design, Art, Music, and Performing Arts), PGCE QTS candidates apply via Department for Education teacher-training channels with DBS and fitness-to-teach clearance, and taught Master’s or PhD candidates apply directly via bathspa.ac.uk.',
        sourceUrl: 'https://www.bathspa.ac.uk/courses/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through UCAS for undergraduate courses or directly via Bath Spa University’s international portal for postgraduate and pre-sessional English tracks, confirming IELTS/SELT requirements, CAS sponsorship, and UKVI Student visa financial rules before deposit payment.',
        sourceUrl: 'https://www.bathspa.ac.uk/students/international/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.bathspa.ac.uk/about-us/',
        label: 'About Bath Spa University — Creative, Cultural, Science & Business Schools in Bath',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathspa.ac.uk/courses/',
        label: 'Courses, Campuses (Newton Park, Locksbrook & Sion Hill) & Schools of Study — Bath Spa University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathspa.ac.uk/courses/types-of-courses/',
        label: 'Types of Courses (Undergraduate, Integrated Master’s, PGCE QTS, Taught Master’s & PhD) — Bath Spa University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathspa.ac.uk/students/international/',
        label: 'International Students & 1852 Bath School of Art Heritage — Bath Spa University',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'bath-college',
    slug: 'bath-college',
    nameEn: 'Bath College',
    type: 'community-college',
    category: 'community-college',
    region: 'uk-ireland',
    country: 'uk',
    state: 'England',
    city: 'Bath',
    admissionExams: [
      'A-Levels (entry to HNC, HND & Higher Technical Qualifications)',
      'BTEC Nationals (Level 3 progression to Higher Education at Bath College)',
      'T-Levels (Level 3 technical progression to Higher Education at Bath College)',
      'IELTS (English Language School & international proficiency)',
    ],
    applicationPlatform:
      'Direct Online Course Application via bathcollege.ac.uk/course-search (and UCAS where applicable for full-time HNC/HND Higher Education)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.bathcollege.ac.uk/about',
    descriptionEn: 'Bath College is a community college in Bath, England, UK.',
    courses: [],
    instructionNote: {
      text: 'Operating across its City Centre Campus (Avon Street, Bath BA1 1UP, near Bath Spa railway station) and Somer Valley Campus in Radstock, Bath College delivers English-taught Higher Education (HNCs, HNDs, and Higher Technical Qualifications), T-Levels, Apprenticeships, Adult 19+ vocational programmes, Bath Theatre Academy training, and ESOL/CELTA English courses.',
      sourceUrl: 'https://www.bathcollege.ac.uk/about/getting-to-college',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Higher Education (HNCs, HNDs & Higher Technical Qualifications) and Construction & Engineering Suites',
        specialization: 'engineering',
        sourceUrl: 'https://www.bathcollege.ac.uk/about',
        readOn: '2026-12-07',
      },
      {
        name: 'Digital, Mac & PC Computing Suites and Business & Professional Studies',
        specialization: 'computing',
        sourceUrl: 'https://www.bathcollege.ac.uk/about/facilities',
        readOn: '2026-12-07',
      },
      {
        name: 'Health Suite for Health & Social Care and Sport Academy',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.bathcollege.ac.uk/about/facilities',
        readOn: '2026-12-07',
      },
      {
        name: 'Bath Theatre Academy & Studios for Fashion, Dance, Theatre, Photography, Print and Recording',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.bathcollege.ac.uk/about/facilities',
        readOn: '2026-12-07',
      },
      {
        name: 'English Language School (ESOL & CELTA Teacher Training) and Adult 19+ Education',
        specialization: 'education',
        sourceUrl: 'https://www.bathcollege.ac.uk/about',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'UK school-leavers (16–18), adult learners (19+), apprentices, and HNC/HND Higher Education entrants apply online through bathcollege.ac.uk/course-search (or UCAS for designated full-time Higher Education tracks), selecting either City Centre Campus (Avon Street, Bath) or Somer Valley Campus.',
        sourceUrl: 'https://www.bathcollege.ac.uk/course-search',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-UK residents enquiring about Bath College’s English Language School or post-18 courses must confirm visa-sponsorship status directly with Bath College Admissions (info@bathcollege.ac.uk) and check GOV.UK Student or Short-term Study (English language) visa rules before paying any fees.',
        sourceUrl: 'https://www.bathcollege.ac.uk/about/contact-us',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.bathcollege.ac.uk/about',
        label: 'About Bath College — Higher Education (HNCs, HNDs, HTQs), Apprenticeships, T-Levels & Adult Learning',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathcollege.ac.uk/about/getting-to-college',
        label: 'City Centre Campus (Avon Street, Bath BA1 1UP) & Somer Valley Campus Locations — Bath College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathcollege.ac.uk/about/facilities',
        label: 'Campus Studios, Health Suite, Construction Centre & Learning Resource Centres — Bath College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathcollege.ac.uk/course-search',
        label: 'Course Search & Online Enrolment — Bath College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.bathcollege.ac.uk/about/contact-us',
        label: 'General Enquiries & Student Services Contacts — Bath College',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── EUROPE (2 -> unlocks Lausanne, Switzerland) ───────────────────
  {
    id: 'university-of-lausanne',
    slug: 'university-of-lausanne',
    nameEn: 'University of Lausanne',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'switzerland',
    city: 'Lausanne',
    established: 1537,
    admissionExams: [
      'Swiss Matura / Maturité gymnasiale (statutory domestic Bachelor matriculation)',
      'IB (International Baccalaureate Diploma — subject to UNIL Directive 3.1 subject & point rules)',
      'DELF / DALF (French B1/B2+ proficiency for French-taught Bachelor & EFLE tracks)',
      'TEF Études (French language proficiency)',
      'IELTS (English-taught Master’s programmes including HEC Lausanne & Life Sciences)',
      'TOEFL iBT (English-taught Master’s & PhD programmes)',
    ],
    applicationPlatform:
      'UNIL Immatriculations et inscriptions Online Portal (unil.ch/immat — Directive 3.1 & Directive 3.2 deadlines)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.unil.ch/unil/en/home/menuinst/universite.html',
    descriptionEn: 'University of Lausanne is a public research university in Lausanne, Switzerland, established in 1537.',
    courses: [],
    instructionNote: {
      text: 'Founded as an academy in 1537, granted university status in 1890, and located on the lakeside Dorigny campus in Lausanne (adjacent to EPFL), the University of Lausanne (UNIL) teaches Bachelor’s programmes primarily in French (plus the School of French as a Foreign Language, EFLE) alongside French- and English-taught Master’s and PhD programmes.',
      sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/universite/histoire.html',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Faculty of Law, Criminal Justice and Public Administration (FDCA — including Forensic Science)',
        specialization: 'law',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Business and Economics (HEC Lausanne)',
        specialization: 'business',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Biology and Medicine (FBM)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Geosciences and Environment (FGSE)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Social, Political, Sports and Psychological Sciences (SSP)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Arts and Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Holders of a Swiss Maturité gymnasiale or Swiss university Bachelor’s degree apply online through UNIL’s Admissions and Enrolment portal (opening mid-January for the Autumn semester under Directives 3.1 and 3.2); Medicine applicants must also register separately with swissuniversities by February 15.',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants holding foreign upper-secondary or Bachelor’s diplomas submit certified dossiers to UNIL’s Immatriculations office under Directive 3.1 equivalence rules (plus French B1/B2+ or English C1/B2 proof depending on programme) and allow time for Canton of Vaud national Visa D processing.',
        sourceUrl: 'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/universite.html',
        label: 'The University of Lausanne (UNIL) — Institutional Overview & Dorigny Campus',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/universite/histoire.html',
        label: 'History of the University of Lausanne (Founded 1537, University Status 1890, Dorigny Campus 1970) — UNIL',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        label: 'Studying at UNIL — Faculties & Degree Programmes',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        label: 'Admission and Enrolment (Directives 3.1 & 3.2 Application Periods) — University of Lausanne',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'ehl-hospitality-business-school',
    slug: 'ehl-hospitality-business-school',
    nameEn: 'EHL Hospitality Business School',
    type: 'business-school',
    category: 'specialist-school',
    control: 'private',
    region: 'europe',
    country: 'switzerland',
    city: 'Lausanne',
    established: 1893,
    admissionExams: [
      'IB (International Baccalaureate Diploma — BSc HES-SO in International Hospitality Management entry)',
      'IELTS (English-track BSc, Master’s & MBA language requirement)',
      'TOEFL iBT (English-track BSc, Master’s & MBA language requirement)',
      'C1 Advanced (Cambridge English qualification)',
      'DELF / DALF (French-track BSc language proficiency)',
      'GMAT Focus (MBA / Master’s quantitative dossier where applicable)',
    ],
    applicationPlatform:
      'EHL Direct Online Application Portal (ehl.edu — academic file review, online aptitude/motivation assessment & selection interview)',
    programLevels: ['associate', 'bachelors', 'masters', 'research-doctorate'],
    englishTaught: true,
    websiteUrl: 'https://www.ehl.edu/en/about-ehl/',
    descriptionEn: 'EHL Hospitality Business School is a specialist school in Lausanne, Switzerland, established in 1893.',
    courses: [],
    instructionNote: {
      text: 'Founded in Lausanne on 15 October 1893 as Ecole hôtelière de Lausanne and associated by convention with HES-SO (University of Applied Sciences and Arts Western Switzerland) since 1998, EHL delivers English- and French-taught Bachelor of Science HES-SO in International Hospitality Management, Master’s, MBA, Executive MBA, DBA, and Culinary Arts degrees across its Lausanne flagship campus, Passugg (Graubünden), and Singapore.',
      sourceUrl: 'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Bachelor of Science HES-SO in International Hospitality Management, Master’s, MBA, EMBA & DBA Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
        readOn: '2026-12-07',
      },
      {
        name: 'Associate Degree in Culinary Arts & Restaurant Management and Practical Gastronomic Arts Laboratories',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ehl.edu/en/study',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Swiss and EEA applicants apply directly via ehl.edu; eligible Swiss residents holding a recognised Maturité may also check HES-SO regulated-fee (A-HES) eligibility Rules and Preparatory Year internship requirements for the BSc HES-SO in International Hospitality Management.',
        sourceUrl: 'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants complete EHL’s multi-stage online admission process (secondary or university transcripts, English or French proficiency proof, online evaluation, and admissions interview) and apply early for Canton of Vaud Swiss National Visa D and mandatory work-placement authorisation.',
        sourceUrl: 'https://www.ehl.edu/en/study',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.ehl.edu/en/about-ehl/',
        label: 'About EHL Hospitality Business School — Lausanne, Passugg & Singapore Campuses',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ehl.edu/en/about-ehl/our-history',
        label: 'EHL History (Founded 15 October 1893 in Lausanne) — EHL Hospitality Business School',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
        label: 'Accreditations & HES-SO University of Applied Sciences Association (Since 1998) — EHL',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.ehl.edu/en/study',
        label: 'Hospitality Business, Hotel & Culinary Management Degrees and Admissions — EHL',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────── CANADA (2 -> unlocks Burnaby, BC & Waterloo, ON) ───────────────
  {
    id: 'fraser-international-college',
    slug: 'fraser-international-college',
    nameEn: 'Fraser International College',
    type: 'community-college',
    category: 'community-college',
    region: 'canada',
    country: 'canada',
    state: 'British Columbia',
    city: 'Burnaby',
    admissionExams: [
      'IELTS (Direct Entry 6.0 overall [R/W 6.0, S/L 5.5]; Integrated Entry 5.5; Cornerstone 5.0)',
      'TOEFL iBT (Direct Entry 4.0 overall [R/W 4.0], or 78 pre-Jan 21, 2026)',
      'PTE Academic (international English proficiency)',
      'Duolingo English Test (international English proficiency)',
      'IB (International Baccalaureate secondary coursework)',
    ],
    applicationPlatform:
      'Direct Online Application via fraseric.ca (Navitas / FIC Student Portal — DLI O19239078442 on SFU Burnaby Campus)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.fraseric.ca/about/',
    descriptionEn: 'Fraser International College is a community college in Burnaby, British Columbia, Canada.',
    courses: [],
    instructionNote: {
      text: 'Located on Simon Fraser University’s Burnaby Mountain campus at 8999 Nelson Way, Burnaby, BC V5A 4B5 (Designated Learning Institution DLI O19239078442), Fraser International College (FIC) delivers English-taught Foundation (UTP Stage I), International Year One (UTP Stage II — articulated directly into Year 2 of SFU bachelor’s degrees), and a two-year Associate of Arts degree.',
      sourceUrl: 'https://www.fraseric.ca/academics/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'UTP Stage II Pathway in Business Administration & Communication and Business',
        specialization: 'business',
        sourceUrl: 'https://www.fraseric.ca/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'UTP Stage II Pathway in Computing Science',
        specialization: 'computing',
        sourceUrl: 'https://www.fraseric.ca/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'UTP Stage II Pathway in Engineering Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.fraseric.ca/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'UTP Stage II Pathway in Health Sciences (BA & BSc) and Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.fraseric.ca/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'UTP Stage II Pathway in Environment (BA, BSc & BEnv)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.fraseric.ca/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'UTP Stage II Arts and Social Sciences, Communication, Art & Technology, and FIC Associate of Arts Degree',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.fraseric.ca/academics/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Fraser International College primarily serves international pathway and Associate of Arts entrants targeting Simon Fraser University in Burnaby; Canadian citizens and Permanent Residents normally apply directly to Simon Fraser University or BCIT through EducationPlannerBC.',
        sourceUrl: 'https://www.fraseric.ca/admissions/admission-requirements/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students apply online via fraseric.ca across Fall, Spring, and Summer trimesters using country-specific secondary grades and IELTS Academic / TOEFL iBT scores (placed into Direct, Integrated, or Cornerstone entry), then obtain a DLI O19239078442 Letter of Acceptance and BC Provincial Attestation Letter (PAL) for IRCC Study Permit filing.',
        sourceUrl: 'https://www.fraseric.ca/admissions/english-requirements/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.fraseric.ca/about/',
        label: 'About Fraser International College (8999 Nelson Way, Burnaby BC V5A 4B5, DLI O19239078442)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.fraseric.ca/academics/',
        label: 'Academics: Foundation (UTP Stage I), International Year One (UTP Stage II) & Associate of Arts — FIC',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.fraseric.ca/admissions/admission-requirements/',
        label: 'Country-by-Country Academic Admission Requirements — Fraser International College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.fraseric.ca/admissions/english-requirements/',
        label: 'Direct, Integrated & Cornerstone English Language Requirements — Fraser International College',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'perimeter-institute',
    slug: 'perimeter-institute',
    nameEn: 'Perimeter Institute for Theoretical Physics',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'Waterloo',
    admissionExams: [
      'IELTS (graduate English proficiency for non-English-medium applicants under partner university rules)',
      'TOEFL iBT (graduate English proficiency for non-English-medium applicants)',
      'GRE (optional physics/general background where submitted)',
    ],
    applicationPlatform:
      'Perimeter Institute Online Application Portal (perimeterinstitute.ca — PSI Master’s cohort conferred jointly with the University of Waterloo)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://perimeterinstitute.ca/about-perimeter-institute',
    descriptionEn:
      'Perimeter Institute for Theoretical Physics is a specialist school in Waterloo, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'Located at 31 Caroline Street North, Waterloo, Ontario (N2L 2Y5), Perimeter Institute for Theoretical Physics is an independent, non-profit resident research centre delivering the English-taught one-year Perimeter Scholars International (PSI) Master’s program (conferring a University of Waterloo MSc in Physics alongside the PSI certificate on a non-competitive Credit/No-Credit basis) and resident PhD supervision with partner universities.',
      sourceUrl: 'https://perimeterinstitute.ca/training/masters-program',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Perimeter Scholars International (PSI) Master’s Program & Resident PhD Research (Quantum Theory, General Relativity, Cosmology, Particle Physics, String Theory, Quantum Information & Quantum Matter)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://perimeterinstitute.ca/training/masters-program',
        readOn: '2026-12-07',
      },
      {
        name: 'Mathematical Physics & Numerical Methods Graduate Training Core',
        specialization: 'mathematics',
        sourceUrl: 'https://perimeterinstitute.ca/training/masters-program',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Canadian honours physics/mathematics graduates apply through Perimeter Institute’s PSI Master’s portal with official transcripts, CV, statement of interest, and three academic reference letters (or apply to a partner university physics PhD naming a Perimeter resident faculty supervisor).',
        sourceUrl: 'https://perimeterinstitute.ca/training/masters-program',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International physics and mathematics graduates worldwide apply through the same PSI Master’s portal (meeting University of Waterloo graduate degree-equivalence and English proficiency standards upon selection) and complete IRCC Study Permit formalities for graduate study in Ontario.',
        sourceUrl: 'https://perimeterinstitute.ca/training/masters-program',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://perimeterinstitute.ca/about-perimeter-institute',
        label: 'About Perimeter Institute for Theoretical Physics (31 Caroline Street North, Waterloo, Ontario)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://perimeterinstitute.ca/training/masters-program',
        label: 'Perimeter Scholars International (PSI) Physics Master’s Program (with University of Waterloo) — Perimeter Institute',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── USA (2 -> unlocks Minneapolis, Minnesota) ───────────────────
  {
    id: 'minneapolis-college',
    slug: 'minneapolis-college',
    nameEn: 'Minneapolis College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Minnesota',
    city: 'Minneapolis',
    established: 1996,
    admissionExams: [
      'GED (accepted high-school equivalency for open-enrollment Associate & certificate entry)',
      'ACCUPLACER (reading, writing & mathematics course placement assessment)',
      'ACT (optional multiple-measures course placement exemption)',
      'SAT (optional multiple-measures course placement exemption)',
      'TOEFL iBT (international F-1 English proficiency option)',
      'IELTS (international F-1 English proficiency option)',
    ],
    applicationPlatform:
      'Minnesota State Online Application via minneapolis.edu/admissions (StarID portal)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://minneapolis.edu/about-minneapolis-college',
    descriptionEn: 'Minneapolis College is a community college in Minneapolis, Minnesota, USA, established in 1996.',
    courses: [],
    instructionNote: {
      text: 'Formed in 1996 within the public Minnesota State system through the merger of Minneapolis Technical College (tracing to 1914) and Minneapolis Community College (established 1965), Minneapolis Community & Technical College (Minneapolis College) occupies a 21.6-acre campus adjacent to Loring Park at 1501 Hennepin Avenue, Minneapolis, MN 55403, offering 100+ English-taught Associate degrees, diplomas, and certificates across eight academic schools.',
      sourceUrl: 'https://minneapolis.edu/about-minneapolis-college',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'School of Nursing, Health Sciences and Wellness',
        specialization: 'medicine-health',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Trade Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Business and Economics',
        specialization: 'business',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Science and Mathematics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Design and the Arts',
        specialization: 'architecture-design',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Education and Public & Human Service',
        specialization: 'education',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Liberal Arts and Cultures',
        specialization: 'arts-humanities',
        sourceUrl: 'https://minneapolis.edu/academics',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'US domestic first-time, transfer, and Minnesota PSEO high-school students apply online via minneapolis.edu/admissions using a Minnesota State StarID, complete course-placement review (high-school GPA, ACT/SAT, or ACCUPLACER), and note secondary clinical prerequisites for Nursing.',
        sourceUrl: 'https://minneapolis.edu/admissions',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International F-1 applicants submit the Minnesota State international application packet through minneapolis.edu/admissions alongside secondary/post-secondary transcripts, English proficiency evidence, and verified financial statements for Form I-20 issuance.',
        sourceUrl: 'https://minneapolis.edu/admissions',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://minneapolis.edu/about-minneapolis-college',
        label: 'About Minneapolis College (1501 Hennepin Avenue, Loring Park, 1996 Merger History & Minnesota State)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://minneapolis.edu/academics',
        label: 'Academics — Eight Guided-Pathway Schools at Minneapolis College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://minneapolis.edu/admissions',
        label: 'Admissions (First-Time, Transfer, International & PSEO) — Minneapolis College',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'dunwoody-college-of-technology',
    slug: 'dunwoody-college-of-technology',
    nameEn: 'Dunwoody College of Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'private',
    region: 'usa',
    country: 'usa',
    state: 'Minnesota',
    city: 'Minneapolis',
    established: 1914,
    admissionExams: [
      'ACT (optional undergraduate submission & course placement)',
      'SAT (optional undergraduate submission & course placement)',
      'GED (accepted high-school equivalency for Associate & certificate admissions)',
      'TOEFL iBT (international F-1 English proficiency)',
      'IELTS (international F-1 English proficiency)',
    ],
    applicationPlatform:
      'Dunwoody Direct Online Application via dunwoody.edu/admission-aid/admissions/ (On-Campus & Dunwoody Online)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://dunwoody.edu/about/about-us/',
    descriptionEn:
      'Dunwoody College of Technology is an institute of technology in Minneapolis, Minnesota, USA, established in 1914.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1914 under William and Kate Dunwoody’s endowment at 818 Dunwoody Boulevard, Minneapolis, MN 55403 and accredited by the Higher Learning Commission (HLC), Dunwoody College of Technology is a private, non-profit technical college offering 40+ English-taught Certificate, Associate of Applied Science, and Bachelor’s (including B.Arch., B.S. Engineering, and Construction Management) majors.',
      sourceUrl: 'https://dunwoody.edu/about/about-us/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'School of Engineering (Civil, Computer, Electrical & Mechanical Engineering), Robotics & Electronics, Advanced Manufacturing & Welding, Automotive, and Construction Sciences & Building Technology',
        specialization: 'engineering',
        sourceUrl: 'https://dunwoody.edu/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'Computer Technology (Cloud Engineering Technology, Computer Networking Systems, Cybersecurity & Web Programming and Database Development)',
        specialization: 'computing',
        sourceUrl: 'https://dunwoody.edu/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Design (Bachelor of Architecture, Architectural Drafting & Design, Interior Architecture, Product Design & Graphic Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://dunwoody.edu/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'Health Sciences (Radiologic Technology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://dunwoody.edu/academics/',
        readOn: '2026-12-07',
      },
      {
        name: 'Business (Business Management & Leadership)',
        specialization: 'business',
        sourceUrl: 'https://dunwoody.edu/academics/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'US first-year, transfer, PSEO, and Dunwoody Online applicants apply directly via dunwoody.edu/admission-aid/admissions/ with official high-school (or GED) and prior college transcripts, noting math prerequisites for B.S. Engineering tracks and capped clinical cohorts in Radiologic Technology.',
        sourceUrl: 'https://dunwoody.edu/admission-aid/admissions/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply through Dunwoody’s International Students admissions track with evaluated transcripts, TOEFL iBT or IELTS proficiency proof, and financial documentation confirming full-time F-1 SEVP Form I-20 eligibility.',
        sourceUrl: 'https://dunwoody.edu/admission-aid/admissions/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://dunwoody.edu/about/about-us/',
        label: 'About Us — The Dunwoody Legacy (Founded 1914, Private Non-Profit Technical College, 818 Dunwoody Blvd)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://dunwoody.edu/academics/',
        label: 'Academics — 40+ Certificate, Associate & Bachelor’s Majors Across Engineering, Design, Computing & Health — Dunwoody',
        readOn: '2026-12-07',
      },
      {
        url: 'https://dunwoody.edu/admission-aid/admissions/',
        label: 'Admissions, HLC Reaccreditation & Professional Licensure Disclosures — Dunwoody College of Technology',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────── AUSTRALIA & NEW ZEALAND (2 -> unlocks Gold Coast, QLD) ───────────────
  {
    id: 'griffith-college-australia',
    slug: 'griffith-college-australia',
    nameEn: 'Griffith College',
    type: 'community-college',
    category: 'community-college',
    region: 'australia-nz',
    country: 'australia',
    state: 'Queensland',
    city: 'Gold Coast',
    established: 1997,
    admissionExams: [
      'ATAR (Australian Year 12 pathway entry via QTAC)',
      'IB (International Baccalaureate secondary pathway entry)',
      'IELTS (international Diploma, Foundation & Masters Qualifying English proficiency)',
      'TOEFL iBT (international English proficiency)',
      'PTE Academic (international English proficiency)',
    ],
    applicationPlatform:
      'QTAC (current Australian Year 12 domestic applicants); StudyLink Connect Application Portal (non-Year-12 domestic & direct international applicants)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.griffithcollege.edu.au/about/college/',
    descriptionEn:
      'Griffith College is a community college in Gold Coast, Queensland, Australia, established in 1997.',
    courses: [],
    instructionNote: {
      text: 'Established in 1997 and registered with TEQSA as an Institute of Higher Education (PRV12078; CRICOS Provider 01737F), Griffith College operates on Griffith University’s Gold Coast Campus (Level 4, International Building G52, Parklands Drive, Southport QLD 4215) and in Brisbane City (333 Ann Street), delivering English-taught Foundation, AQF Level 5 Higher Education Diplomas (capped at ~30 students per class and mirroring Year 1 of Griffith University bachelor’s degrees), AQF Level 6 Associate Degrees, and the Masters Qualifying Program.',
      sourceUrl: 'https://www.griffithcollege.edu.au/about/contact/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Higher Education Diplomas in Business, International Tourism and Hotel Management, and Associate Degree Authority in Business Management',
        specialization: 'business',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/college/',
        readOn: '2026-12-07',
      },
      {
        name: 'Higher Education Diploma of Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/college/',
        readOn: '2026-12-07',
      },
      {
        name: 'Higher Education Diploma of Engineering & Diploma of Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/college/',
        readOn: '2026-12-07',
      },
      {
        name: 'Higher Education Diplomas in Health Care, Health Sciences, and Social & Psychological Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/college/',
        readOn: '2026-12-07',
      },
      {
        name: 'Higher Education Diploma of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/college/',
        readOn: '2026-12-07',
      },
      {
        name: 'Higher Education Diploma of Educational Studies & Diploma of Criminology and Criminal Justice',
        specialization: 'education',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/college/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Current Australian Year 12 students apply via QTAC (packaging their Griffith College Diploma preference with their target Griffith University Bachelor degree), whereas non-Year-12 domestic applicants apply directly via Griffith College’s StudyLink Connect portal.',
        sourceUrl: 'https://www.griffithcollege.edu.au/how-apply/apply-now/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly via Griffith College’s international portal (or an authorised representative) for packaged Griffith College + Griffith University Confirmation of Enrolment (CoE) offers under CRICOS 01737F / 00233E, meeting IELTS/TOEFL/PTE (or GELI) and Subclass 500 Genuine Student rules.',
        sourceUrl: 'https://www.griffithcollege.edu.au/about/faqs/international-students/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.griffithcollege.edu.au/about/college/',
        label: 'About Griffith College (Opened 1997, TEQSA PRV12078 Self-Accrediting AQF Level 5 Diploma & Level 6 Status)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.griffithcollege.edu.au/about/contact/',
        label: 'Gold Coast Campus (G52 Parklands Drive, Southport QLD 4215) & CRICOS 01737F Details — Griffith College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.griffithcollege.edu.au/how-apply/apply-now/',
        label: 'How to Apply (QTAC Year 12, StudyLink Connect Domestic & International Channels) — Griffith College',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.griffithcollege.edu.au/about/faqs/international-students/',
        label: 'International Student FAQs: Higher Education Diplomas vs VET & Griffith University Progression — Griffith College',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'envirotech-education',
    slug: 'envirotech-education',
    nameEn: 'Envirotech Education',
    type: 'community-college',
    category: 'community-college',
    region: 'australia-nz',
    country: 'australia',
    state: 'Queensland',
    city: 'Gold Coast',
    established: 2008,
    admissionExams: [
      'IELTS (international VET Diploma & Certificate English requirement alongside Envirotech English Placement Test)',
    ],
    applicationPlatform:
      'Envirotech Online Enrolment Portals (envirotech.edu.au/domestic-student-application & envirotech.edu.au/international-student-application)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.envirotech.edu.au/about-us',
    descriptionEn:
      'Envirotech Education is a community college in Gold Coast, Queensland, Australia, established in 2008.',
    courses: [],
    instructionNote: {
      text: 'Established in 2008 and headquartered in the Dive Centre Building at Shed 2/54–56 Paradise Avenue, Miami QLD 4220 on the Gold Coast, Envirotech Education is an ASQA-registered Training Organisation (RTO ID 31871; CRICOS Provider Code 03094J) delivering English-taught Australian VET Certificates III–IV and Diplomas in Marine Habitat Conservation & Restoration, Conservation & Ecosystem Management, Sustainable Operations, Hospitality, Event, Project, and Leadership Management.',
      sourceUrl: 'https://www.envirotech.edu.au/about-us',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Marine Habitat Conservation & Restoration, Conservation & Ecosystem Management, and Diploma of Sustainable Operations',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.envirotech.edu.au/about-us',
        readOn: '2026-12-07',
      },
      {
        name: 'Diplomas of Hospitality Management, Event Management, Project Management, and Leadership & Management',
        specialization: 'business',
        sourceUrl: 'https://www.envirotech.edu.au/about-us',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Australian domestic learners apply online via envirotech.edu.au/enrolment-process with identity documents, Unique Student Identifier (USI), and academic transcripts (checking VET Student Loans or Queensland funding eligibility where applicable).',
        sourceUrl: 'https://www.envirotech.edu.au/enrolment-process',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply via Envirotech’s international portal with passport, academic transcripts, IELTS (or Australian qualification / Envirotech English Placement Test), and Genuine Student (GS) Assessment Form before OSHC confirmation and CRICOS 03094J CoE issuance for Subclass 500 Student Visa filing.',
        sourceUrl: 'https://www.envirotech.edu.au/international-student-services',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.envirotech.edu.au/about-us',
        label: 'About Envirotech Education (Established 2008, Miami QLD 4220 Gold Coast, RTO 31871, CRICOS 03094J)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.envirotech.edu.au/enrolment-process',
        label: 'Domestic & International Student Enrolment Process & Genuine Student (GS) File Review — Envirotech Education',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.envirotech.edu.au/international-student-services',
        label: 'International Student Services, OSHC & ESOS Framework Compliance — Envirotech Education',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────── EAST & SOUTHEAST ASIA (2 -> unlocks Daejeon, South Korea) ───────────────
  {
    id: 'chungnam-national-university',
    slug: 'chungnam-national-university',
    nameEn: 'Chungnam National University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Daejeon',
    established: 1952,
    admissionExams: [
      'CSAT (Suneung) (Korean domestic 정시 Jeongsi regular undergraduate admissions)',
      'TOPIK (Test of Proficiency in Korean — required for Korean-taught undergraduate & graduate tracks)',
      'IELTS (English-track graduate & international admissions proficiency)',
      'TOEFL iBT (English-track graduate & international admissions proficiency)',
    ],
    applicationPlatform:
      'JinhakApply / UwayApply (Korean domestic Susi & Jeongsi admissions); CNU Office of International Affairs & Graduate School online recruitment portals (plus.cnu.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
    descriptionEn:
      'Chungnam National University is a public research university in Daejeon, South Korea, established in 1952.',
    courses: [],
    instructionNote: {
      text: 'Founded on 25 May 1952 and anchored on its Daedeok main campus at 99 Daehak-ro, Yuseong-gu, Daejeon 34134 (with its medical complex in Jung-gu, Daejeon), Chungnam National University (CNU) is Daejeon-Chungcheong’s flagship comprehensive national university, teaching primarily in Korean with designated English-medium courses across International Studies, STEM, and Graduate School research labs.',
      sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0103.html',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'College of Engineering & Graduate Schools of Energy Science and Industry',
        specialization: 'engineering',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Natural Sciences, College of Bioscience and Biotechnology & Graduate School of Analytical Science and Technology',
        specialization: 'natural-sciences',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Colleges of Medicine, Pharmacy, Nursing, Veterinary Medicine & Graduate School of Public Health',
        specialization: 'medicine-health',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Economics and Management & Graduate School of Business',
        specialization: 'business',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Law School (Professional Juris Doctor) & Graduate School of Patent Law',
        specialization: 'law',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Colleges of Agriculture and Life Sciences & Human Ecology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Colleges of Social Sciences, International Studies, National Security & Public Policy',
        specialization: 'social-sciences',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'Colleges of Humanities & Arts and Music',
        specialization: 'arts-humanities',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Education & Graduate School of Education',
        specialization: 'education',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Korean domestic secondary graduates apply via September Early Admission (수시 Susi — school-record & essay/interview tracks) or December–January Regular Admission (정시 Jeongsi — CSAT Suneung score track), while Law School entrants present LEET scores.',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign-nationality applicants (neither applicant nor parents holding Korean citizenship, or 12-year overseas curriculum completers) apply directly in Spring (March) and Fall (September) cycles with apostilled transcripts, TOPIK (or IELTS/TOEFL iBT for English-designated graduate labs), and D-2 visa bank certificates (or via the Global Korea Scholarship, GKS).',
        sourceUrl: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
        label: 'About Chungnam National University (CNU) — Daejeon Regional Hub National University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0103.html',
        label: 'History of Chungnam National University (Established May 25, 1952 & Daedeok Campus)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        label: 'Undergraduate Colleges & Academic Schools — Chungnam National University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        label: 'Graduate Schools, Law School & 99 Daehak-ro Yuseong-gu Daejeon Campus Directory — CNU',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'hanbat-national-university',
    slug: 'hanbat-national-university',
    nameEn: 'Hanbat National University',
    type: 'public-university',
    category: 'public-university',
    region: 'east-southeast-asia',
    country: 'south-korea',
    city: 'Daejeon',
    established: 1927,
    admissionExams: [
      'CSAT (Suneung) (Korean domestic Jeongsi regular undergraduate admissions)',
      'TOPIK (Test of Proficiency in Korean — required for Korean-medium degree admissions)',
      'IELTS (graduate engineering/IT research labs where English proficiency is accepted)',
      'TOEFL iBT (graduate engineering/IT research labs where English proficiency is accepted)',
    ],
    applicationPlatform:
      'Korean Common University Application Portals (domestic Susi/Jeongsi); Hanbat National University International Affairs & Graduate Admissions (hanbat.ac.kr)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.hanbat.ac.kr/eng/index.do',
    descriptionEn:
      'Hanbat National University is a public university in Daejeon, South Korea, established in 1927.',
    courses: [],
    instructionNote: {
      text: 'Founded on 20 May 1927 (relocating to Daejeon in 1935 and to its main Yuseong Deokmyeong Campus at 125 Dongseo-daero, Yuseong-gu, Daejeon 34158 in 1998, alongside its Daedeok Industrial-Academic Convergence Campus at 75 Techno 1-ro and Sejong Common Campus), Hanbat National University is a national industry-academia cooperative university teaching primarily in Korean with English-supported graduate STEM research labs.',
      sourceUrl: 'https://www.hanbat.ac.kr/eng/sub01_04.do',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Information Technology & Sejong AI/ICT Campus Tracks',
        specialization: 'computing',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Construction, Environment & Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Economics & Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        readOn: '2026-12-07',
      },
      {
        name: 'College of Humanities & Social Sciences, Nomad College, and College of Convergence & Undeclared Majors',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Korean students apply in Early Admission (수시 Susi — high-school transcript & career-convergence tracks, including the College of Convergence and Undeclared Majors) or Regular Admission (정시 Jeongsi — CSAT Suneung track), plus adult lifelong-learning and industry-contract departments.',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/sub01_03.do',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply for March or September intakes through Hanbat National University’s international admissions track with apostilled/consular-legalised transcripts, TOPIK certification (or Korean Language Center preparatory study / supervisor-approved English scores for graduate STEM research), and D-2 visa financial proof.',
        sourceUrl: 'https://www.hanbat.ac.kr/eng/index.do',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.hanbat.ac.kr/eng/index.do',
        label: 'Hanbat National University — Colleges, Campuses & International Overview',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.hanbat.ac.kr/eng/sub01_03.do',
        label: 'Vision 2027/2030 & Yuseong Deokmyeong / Daedeok Techno / Sejong Campus Identity — Hanbat National University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.hanbat.ac.kr/eng/sub01_04.do',
        label: 'History of Hanbat National University (Founded May 20, 1927; Yuseong HQ 1998; Sejong Common Campus 2024)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        label: 'Undergraduate & Graduate Colleges Directory — Hanbat National University',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────── RUSSIA & CIS (2 -> unlocks Nizhny Novgorod, Russia) ───────────────
  {
    id: 'nnstu-alekseev',
    slug: 'nnstu-alekseev',
    nameEn: 'Nizhny Novgorod State Technical University named after R.E. Alekseev',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'russia',
    country: 'russia',
    city: 'Nizhny Novgorod',
    established: 1917,
    admissionExams: [
      'EGE (Unified State Exam — Russian Language, Profile Mathematics & Physics/Informatics/Chemistry for domestic seats)',
      'NNSTU Internal Entrance Exams (Mathematics, Physics/Informatics & Russian for foreign citizens & college graduates)',
      'TORFL (Russian-medium engineering & Preparatory Faculty progression)',
    ],
    applicationPlatform:
      'Gosuslugi "Postupay v VUZ Onlayn" & NNSTU Admissions Portal (nntu.ru); Education in Russia (education-in-russia.com) for Russian Government Quota scholars',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.nntu.ru/sveden/common',
    descriptionEn:
      'Nizhny Novgorod State Technical University named after R.E. Alekseev is an institute of technology in Nizhny Novgorod, Russia, established in 1917.',
    courses: [],
    instructionNote: {
      text: 'Founded on 1 October 1917 under the Ministry of Science and Higher Education of the Russian Federation and headquartered at 24 Minin Street, Nizhny Novgorod (603155), NNSTU named after hydrofoil designer R.E. Alekseev delivers Russian-medium 4-year Bakalavriat, 5–5.5-year engineering Spetsialitet, 2-year Magistratura, Aspirantura, and pre-university Russian preparatory training.',
      sourceUrl: 'https://www.nntu.ru/sveden/common',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Institutes of Transport Systems, Industrial Machinery Technologies, Nuclear Energy & Technical Physics (named after M.F. Mitenkov), Electric Power Engineering, and Avtozavod Higher School of Management & Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://www.nntu.ru/sveden/struct/',
        readOn: '2026-12-07',
      },
      {
        name: 'Institute of Radioelectronics and Information Technologies (IRIT)',
        specialization: 'computing',
        sourceUrl: 'https://www.nntu.ru/sveden/struct/',
        readOn: '2026-12-07',
      },
      {
        name: 'Institute of Physico-Chemical Technologies and Materials Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.nntu.ru/sveden/struct/',
        readOn: '2026-12-07',
      },
      {
        name: 'Institute of Economics and Management (INEU)',
        specialization: 'business',
        sourceUrl: 'https://www.nntu.ru/sveden/struct/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Russian citizens apply via Gosuslugi or NNSTU’s Admissions Committee at 24 Minin Street using Unified State Exam (EGE) results in Russian Language, Profile Mathematics, and Physics/Informatics/Chemistry (or internal technical exams for SPO vocational graduates) for federal budget, targeted-employer (Rosatom, GAZ, shipbuilding bureaus), and contract seats.',
        sourceUrl: 'https://www.nntu.ru/sveden/common',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign applicants apply through NNSTU’s Department of International Education and Cooperation (or Rossotrudnichestvo state-scholarship quota), confirming foreign-citizen eligibility for civil FGOS engineering codes, completing pre-university technical Russian (Podfak) where needed, and preparing legalised/apostilled transcripts and MVD student visa documents.',
        sourceUrl: 'https://www.nntu.ru/sveden/inter/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://www.nntu.ru/sveden/common',
        label: 'Official Federal 273-FZ Disclosures (Founded 01.10.1917, 24 Minin St., Nizhny Novgorod 603155) — NNSTU',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.nntu.ru/sveden/struct/',
        label: 'Educational & Scientific Institutes and Organizational Structure — NNSTU named after R.E. Alekseev',
        readOn: '2026-12-07',
      },
      {
        url: 'https://www.nntu.ru/sveden/inter/',
        label: 'International Cooperation & Partner Universities Registry — NNSTU named after R.E. Alekseev',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'minin-university',
    slug: 'minin-university',
    nameEn: 'Minin University',
    type: 'public-university',
    category: 'public-university',
    region: 'russia',
    country: 'russia',
    city: 'Nizhny Novgorod',
    established: 1911,
    admissionExams: [
      'EGE (Unified State Exam — Russian Language, Social Studies & subject profile paper for domestic entry)',
      'Minin University Entrance Exams (subject, creative/physical & Russian tests for foreign citizens & SPO graduates)',
      'TORFL (Russian-language proficiency for foreign applicants)',
    ],
    applicationPlatform:
      'Gosuslugi "Postupay v VUZ Onlayn" & Minin University Admissions Portal (mininuniver.ru); Rossotrudnichestvo Quota for foreign state-funded scholars',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://mininuniver.ru/sveden/common/',
    descriptionEn: 'Minin University is a public university in Nizhny Novgorod, Russia, established in 1911.',
    courses: [],
    instructionNote: {
      text: 'Founded on 1 July 1911 as the Nizhny Novgorod Teachers’ Institute under the Ministry of Enlightenment of the Russian Federation (officially Kozma Minin Nizhny Novgorod State Pedagogical University, headquartered at 1 Ulyanov Street / Minin Square, Nizhny Novgorod 603005), Minin University delivers Russian-medium Bakalavriat (including 5-year dual-profile pedagogical degrees), Magistratura, and Aspirantura programmes alongside a Russian-as-a-Foreign-Language preparatory track.',
      sourceUrl: 'https://mininuniver.ru/sveden/common/',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Pedagogical, Psychological-Pedagogical & Special (Defectological) Education Faculties',
        specialization: 'education',
        sourceUrl: 'https://mininuniver.ru/sveden/common/',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Natural Sciences and Geography (Geography, Biology, Chemistry & Geo-Ecology)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://mininuniver.ru/sveden/struct/',
        readOn: '2026-12-07',
      },
      {
        name: 'Institute of International Cooperation and Linguistic Education & Humanities Departments',
        specialization: 'arts-humanities',
        sourceUrl: 'https://mininuniver.ru/sveden/struct/',
        readOn: '2026-12-07',
      },
      {
        name: 'Applied Psychology, Management & Social Sciences Programmes',
        specialization: 'social-sciences',
        sourceUrl: 'https://mininuniver.ru/sveden/common/',
        readOn: '2026-12-07',
      },
      {
        name: 'Design & Fine Arts Departments',
        specialization: 'architecture-design',
        sourceUrl: 'https://mininuniver.ru/sveden/common/',
        readOn: '2026-12-07',
      },
      {
        name: 'Information Technologies & Engineering-Pedagogical Training Tracks',
        specialization: 'computing',
        sourceUrl: 'https://mininuniver.ru/sveden/common/',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Russian applicants submit applications via Gosuslugi or at 1 Ulyanov Street in Nizhny Novgorod with EGE scores (or internal pedagogical/SPO exams plus creative or physical tests for Design and Physical Culture majors) for Ministry of Enlightenment federal budget, targeted regional school, and contract places.',
        sourceUrl: 'https://mininuniver.ru/sveden/education/',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International students (representing 27+ countries per official sveden disclosures) apply via Russian Government scholarship quota or direct contract through the Institute of International Cooperation and Linguistic Education, providing notarised Russian translations, apostille/legalisation, and TORFL or preparatory Russian completion.',
        sourceUrl: 'https://mininuniver.ru/sveden/inter/',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://mininuniver.ru/sveden/common/',
        label: 'Official Federal 273-FZ Disclosures (Founded 01.07.1911, 1 Ulyanov St., Ministry of Enlightenment) — Minin University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://mininuniver.ru/sveden/struct/',
        label: 'Faculties, Institutes & Academic Departments Structure — Minin University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://mininuniver.ru/sveden/education/',
        label: 'Educational Programmes & Language of Instruction Regulations — Minin University',
        readOn: '2026-12-07',
      },
      {
        url: 'https://mininuniver.ru/sveden/inter/',
        label: 'International Cooperation Agreements Registry — Minin University',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },

  // ─────────────────── INDIA (2 -> unlocks Jaipur, Rajasthan) ───────────────────
  {
    id: 'iihmr-university-jaipur',
    slug: 'iihmr-university-jaipur',
    nameEn: 'IIHMR University',
    type: 'private-university',
    category: 'private-research-university',
    region: 'india',
    country: 'india',
    state: 'Rajasthan',
    city: 'Jaipur',
    established: 2014,
    admissionExams: [
      'CAT (MBA Hospital & Health, Pharmaceutical, Development, and Healthcare Analytics admissions)',
      'XAT (MBA health & pharmaceutical management admissions)',
      'CMAT (MBA health & pharmaceutical management admissions)',
      'MAT (MBA health & pharmaceutical management admissions)',
      'GMAT Focus (MBA & international postgraduate management entry)',
      'IIHMRU-MAT (university entrance test for applicants without a national management score, followed by GD-PI)',
      'UGC NET (PhD entrance exemption / doctoral shortlisting route)',
    ],
    applicationPlatform:
      'IIHMR University Online Admissions Portal (iihmr.edu.in/admission/about-admission — national test score or IIHMRU-MAT + Group Discussion & Personal Interview)',
    programLevels: ['masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://iihmr.edu.in/about-us/profile',
    descriptionEn: 'IIHMR University is a private research university in Jaipur, Rajasthan, India, established in 2014.',
    courses: [],
    instructionNote: {
      text: 'Originating with the Indian Institute of Health Management Research on 5 October 1984 and incorporated as a postgraduate research university under the IIHMR University, Jaipur Act, 2014 (Rajasthan Act No. 3 of 2014) at 1, Prabhu Dayal Marg, near Sanganer Airport, Jaipur 302029, IIHMR University delivers English-taught full-time MBA, Master of Public Health (including a cooperative MPH track with Johns Hopkins Bloomberg School of Public Health), Executive Master’s, and PhD programmes across five specialist schools.',
      sourceUrl: 'https://iihmr.edu.in/about-us/profile',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'Institute of Health Management Research (MBA Hospital and Health Management) & School of Pharmaceutical Management (MBA Pharmaceutical Management)',
        specialization: 'business',
        sourceUrl: 'https://iihmr.edu.in/about-us/profile',
        readOn: '2026-12-07',
      },
      {
        name: 'SD Gupta School of Public Health (Master of Public Health & Cooperative Johns Hopkins MPH Track)',
        specialization: 'medicine-health',
        sourceUrl: 'https://iihmr.edu.in/about-us/profile',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Digital Health (MBA Healthcare Analytics & Health Informatics)',
        specialization: 'computing',
        sourceUrl: 'https://iihmr.edu.in/about-us/profile',
        readOn: '2026-12-07',
      },
      {
        name: 'ML Mehta School of Development Studies (Development, CSR & ESG Management and Rural/Social Research)',
        specialization: 'social-sciences',
        sourceUrl: 'https://iihmr.edu.in/about-us/profile',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian graduates holding at least 50% aggregate marks (45% for reserved categories) apply online at iihmr.edu.in using valid CAT, XAT, NMAT, MAT, CMAT, ATMA, or GMAT scores — or sit IIHMR University’s own IIHMRU-MAT — followed by mandatory Group Discussion and Personal Interview (GD-PI).',
        sourceUrl: 'https://iihmr.edu.in/admission/about-admission',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals and NRI/PIO candidates apply through IIHMR University’s International Admissions track (including for the cooperative Johns Hopkins Bloomberg School of Public Health MPH cohort), verifying AIU degree equivalence, GMAT/English readiness, and Indian Student Visa (S-Visa) registration.',
        sourceUrl: 'https://iihmr.edu.in/program/mba-hospital-and-health-management',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://iihmr.edu.in/about-us/profile',
        label: 'About IIHMR University Jaipur — 1984 Genesis, Rajasthan Act No. 3 of 2014 & Five Constituent Schools',
        readOn: '2026-12-07',
      },
      {
        url: 'https://iihmr.edu.in/admission/about-admission',
        label: 'MBA & MPH Admissions Process, Eligibility, IIHMRU-MAT & GD-PI Selection — IIHMR University Jaipur',
        readOn: '2026-12-07',
      },
      {
        url: 'https://iihmr.edu.in/program/mba-hospital-and-health-management',
        label: 'MBA (Hospital and Health Management) Intake & Curriculum — IIHMR University Jaipur',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
  {
    id: 'manipal-university-jaipur',
    slug: 'manipal-university-jaipur',
    nameEn: 'Manipal University Jaipur',
    type: 'private-university',
    category: 'private-university',
    region: 'india',
    country: 'india',
    state: 'Rajasthan',
    city: 'Jaipur',
    established: 2011,
    admissionExams: [
      'Manipal MET (Manipal Entrance Test — primary B.Tech., B.Pharm., MBA & M.Tech. entry route)',
      'JEE Main (accepted merit channel alongside MET for B.Tech. admissions where published)',
      'NATA (Council of Architecture mandatory aptitude test for 5-year B.Arch.)',
      'CLAT (accepted national law test channel for integrated law admissions)',
      'CAT (TAPMI School of Business & FoMCA MBA selection)',
      'XAT (MBA selection)',
      'CMAT (MBA selection)',
      'MAT (MBA selection)',
      'GMAT Focus (MBA & international management admissions)',
      'GATE (M.Tech. admissions & scholarship consideration)',
      'CUET UG (accepted national undergraduate score channel on designated BA/BSc/BCom/BBA tracks)',
      'UGC NET (PhD entrance exemption / interview shortlisting)',
    ],
    applicationPlatform:
      'Manipal University Jaipur Direct Online Application Portal (jaipur.manipal.edu/admissions.php & MET Counselling)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://jaipur.manipal.edu/about-muj.php',
    descriptionEn:
      'Manipal University Jaipur is a private university in Jaipur, Rajasthan, India, established in 2011.',
    courses: [],
    instructionNote: {
      text: 'Launched in 2011 on the Dehmi Kalan campus along the Jaipur-Ajmer Expressway in Jaipur and accredited NAAC A+, Manipal University Jaipur (MUJ) is a multi-faculty private state university delivering English-taught on-campus and UGC-entitled online undergraduate, postgraduate, and PhD degrees across Engineering, Computing, Architecture & Design, Sciences, TAPMI Business, Law, Arts, Pharmacy, and Allied Health.',
      sourceUrl: 'https://jaipur.manipal.edu/about-muj.php',
      readOn: '2026-12-07',
    },
    organisation: [
      {
        name: 'School of Computer Science and Engineering (CSE, IT, AI & ML, IoT, Data Science & BCA)',
        specialization: 'computing',
        sourceUrl: 'https://jaipur.manipal.edu/about-muj.php',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Engineering (Biotechnology & Chemical, Civil, Mechanical, Mechatronics, Electrical & ECE)',
        specialization: 'engineering',
        sourceUrl: 'https://jaipur.manipal.edu/about-muj.php',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Architecture and Design (B.Arch., Fashion, Interior, UX & Communication Design)',
        specialization: 'architecture-design',
        sourceUrl: 'https://jaipur.manipal.edu/about-muj.php',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Physical and Biological Sciences (Biosciences, Chemistry, Mathematics & Statistics, Physics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://jaipur.manipal.edu/about-muj.php',
        readOn: '2026-12-07',
      },
      {
        name: 'TAPMI School of Business & Departments of Business Administration, Commerce, Economics and Hotel Management',
        specialization: 'business',
        sourceUrl: 'https://jaipur.manipal.edu/fomca/department-business-administration.php',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Law (School of Law)',
        specialization: 'law',
        sourceUrl: 'https://jaipur.manipal.edu/about-muj.php',
        readOn: '2026-12-07',
      },
      {
        name: 'Faculty of Health Sciences (School of Pharmaceutical Sciences & School of Allied Health Sciences / Clinical Psychology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://jaipur.manipal.edu/admissions.php',
        readOn: '2026-12-07',
      },
      {
        name: 'School of Arts (Liberal Arts & Social Sciences, and Media, Communication & Fine Arts)',
        specialization: 'media-communication',
        sourceUrl: 'https://jaipur.manipal.edu/fomca/department-business-administration.php',
        readOn: '2026-12-07',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian applicants apply via jaipur.manipal.edu/admissions.php through the Manipal Entrance Test (MET) for B.Tech./B.Pharm./M.Tech./MBA, NATA for B.Arch., CAT/XAT/CMAT/MAT/GMAT for MBA, CLAT/merit for Law, and Class XII / CUET merit for Arts, Science, Design, and Commerce programmes.',
        sourceUrl: 'https://jaipur.manipal.edu/admissions.php',
        readOn: '2026-12-07',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals, NRI, PIO, and OCI applicants apply under MUJ’s International Category on jaipur.manipal.edu based on qualifying 12-year secondary or undergraduate equivalence (AIU equivalence where required) and English proficiency, completing Indian Student Visa (S-Visa) and e-FRRO registration before arrival in Jaipur.',
        sourceUrl: 'https://jaipur.manipal.edu/admission-contact.php',
        readOn: '2026-12-07',
      },
    ],
    sources: [
      {
        url: 'https://jaipur.manipal.edu/about-muj.php',
        label: 'About Manipal University Jaipur (Launched 2011, NAAC A+, Constituent Faculties & Dual Degrees)',
        readOn: '2026-12-07',
      },
      {
        url: 'https://jaipur.manipal.edu/admissions.php',
        label: 'Undergraduate, Postgraduate & PhD Admissions — Manipal University Jaipur',
        readOn: '2026-12-07',
      },
      {
        url: 'https://jaipur.manipal.edu/fomca/department-business-administration.php',
        label: 'Faculty of Management, Commerce and Arts (FoMCA) & TAPMI School of Business — Manipal University Jaipur',
        readOn: '2026-12-07',
      },
      {
        url: 'https://jaipur.manipal.edu/admission-contact.php',
        label: 'Indian & International Admission Contacts and Faculties Directory — Manipal University Jaipur',
        readOn: '2026-12-07',
      },
    ],
    lastVerified: '2026-12-07',
  },
];
