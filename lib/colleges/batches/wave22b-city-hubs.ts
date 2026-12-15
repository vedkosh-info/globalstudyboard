import type { College } from '@/lib/colleges';

/**
 * Wave 22B — Peer-Destination Regional City-Hub Unlockers Across 7 Peer Destinations
 * (16 secular categorized College profiles -> 1,095 -> 1,111 colleges
 * and unlocks 8 brand-new regional city directories [363 -> 371 published place pages]):
 *
 *   - Canada (1 -> unlocks Regina, Saskatchewan):
 *       1. Saskatchewan Polytechnic – Regina Campus
 *   - Australia & New Zealand (2 -> unlocks Wollongong, New South Wales):
 *       2. UOW College Australia
 *       3. TAFE NSW – Wollongong
 *   - Europe (4 -> unlocks Plovdiv, Bulgaria & Leuven, Belgium):
 *       4. Plovdiv University “Paisii Hilendarski”
 *       5. Agricultural University – Plovdiv
 *       6. UC Leuven-Limburg (UCLL)
 *       7. Vlerick Business School – Leuven Campus
 *   - USA (4 -> unlocks New Haven, Connecticut & Irvine, California):
 *       8. Southern Connecticut State University
 *       9. CT State Community College Gateway
 *      10. Irvine Valley College
 *      11. Westcliff University
 *   - Middle East (2 -> unlocks Salalah, Oman):
 *      12. University of Technology and Applied Sciences – Salalah
 *      13. Oman College of Health Sciences – Dhofar Branch
 *   - India (2 -> unlocks Jabalpur, Madhya Pradesh):
 *      14. Dharmashastra National Law University (DNLU), Jabalpur
 *      15. Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur
 *   - East & Southeast Asia (1 -> peer Nanjing anchor + canonical merge-first guide pairing):
 *      16. Southeast University
 *
 * Every fact, academic unit, instruction note, admission pathway, and application route
 * was verified directly against live HTTP 200 (https=true, isRoot=false, captcha=false,
 * exactMatch=true) server-rendered official institutional subpages on 2026-12-14.
 */
export const WAVE22B_CITY_HUBS_BATCH: College[] = [
  // ───────────────── CANADA (1 -> unlocks Regina, Saskatchewan) ─────────────────
  {
    id: 'saskatchewan-polytechnic-regina',
    slug: 'saskatchewan-polytechnic-regina',
    nameEn: 'Saskatchewan Polytechnic – Regina Campus',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'canada',
    country: 'canada',
    state: 'Saskatchewan',
    city: 'Regina',
    admissionExams: [
      'Program-specific high school (Saskatchewan 20/30-level) or post-secondary academic prerequisites and English language proficiency verified on saskpolytech.ca',
      'CAEC or GED 12 accepted in lieu of grade-level standing for competitive programs that do not require an overall grade-level average (not convertible to 20/30-level courses)',
    ],
    applicationPlatform:
      'Saskatchewan Polytechnic online application portal (program- and campus-specific applications; selected part-time health and adult education certificates use dedicated forms)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://saskpolytech.ca/programs-and-courses/resources/visit-a-campus.aspx',
    descriptionEn:
      'Saskatchewan Polytechnic – Regina Campus is an institute of technology in Regina, Saskatchewan, Canada.',
    courses: [],
    instructionNote: {
      text: 'English is the language of instruction and examination at Saskatchewan Polytechnic, whose Regina campus operates alongside Moose Jaw, Prince Albert, and Saskatoon campuses and distance education across 150+ certificate, diploma, degree, and apprenticeship programs.',
      sourceUrl: 'https://saskpolytech.ca/admissions/admission-requirements/application-guide.aspx',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Merlis Belsher School of Business and Entrepreneurship',
        specialization: 'business',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Computing and Digital Innovation',
        specialization: 'computing',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Creative Media, Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'Leslie and Irene Dubé School of Nursing & School of Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Education and Community Services',
        specialization: 'education',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'Nutrien School of Mining, Manufacturing and Engineering Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Agriculture, Natural Resources and Sustainability',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://saskpolytech.ca/about/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Apply to a specific program and campus under First Qualified/First Admitted (FQFA) or Competitive admission; competitive programs (including the collaborative BScN with the University of Regina and designated health diplomas) open October 1, close February 15, require documents by March 1 (4:30 p.m. CST), and require final Grade 12 transcripts by August 1.',
        sourceUrl: 'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants apply to a specific program and campus under First Qualified/First Admitted (FQFA) or Competitive admission; for competitive programs, international applications open October 1, close December 31, and require supporting documentation and transcripts by January 31 (4:30 p.m. CST).',
        sourceUrl: 'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://saskpolytech.ca/about/',
        label: 'Saskatchewan Polytechnic — About Us, Campuses, Faculties & Schools',
        readOn: '2026-12-14',
      },
      {
        url: 'https://saskpolytech.ca/programs-and-courses/resources/visit-a-campus.aspx',
        label: 'Saskatchewan Polytechnic — Visit a Campus & Regina Welcome Centre',
        readOn: '2026-12-14',
      },
      {
        url: 'https://saskpolytech.ca/admissions/admission-requirements/application-guide.aspx',
        label: 'Saskatchewan Polytechnic — Application Guide',
        readOn: '2026-12-14',
      },
      {
        url: 'https://saskpolytech.ca/admissions/apply-and-register/admission-processes.aspx',
        label: 'Saskatchewan Polytechnic — Admission Processes (FQFA & Competitive Deadlines)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://saskpolytech.ca/admissions/apply-and-register/apply-now.aspx',
        label: 'Saskatchewan Polytechnic — Apply to Programs',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ────────────── AUSTRALIA & NZ (2 -> unlocks Wollongong, NSW) ──────────────
  {
    id: 'uow-college-australia',
    slug: 'uow-college-australia',
    nameEn: 'UOW College Australia',
    type: 'community-college',
    category: 'community-college',
    region: 'australia-nz',
    country: 'australia',
    state: 'New South Wales',
    city: 'Wollongong',
    admissionExams: [
      'ATAR (Australian Tertiary Admission Rank) or equivalent secondary qualification',
      'HSC (individual New South Wales Higher School Certificate subject results assessed where an ATAR is unavailable or insufficient)',
      'IB (International Baccalaureate Diploma for domestic or international entry)',
      'Online literacy and numeracy entrance test, vocational education and training (VET) qualifications, or course-specific English language proficiency verified on uowcollege.edu.au',
    ],
    applicationPlatform:
      'Direct application to UOW College Australia, Universities Admissions Centre (UAC) for selected courses, or an authorised UOW College representative agent for international applicants',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
    descriptionEn:
      'UOW College Australia is a community college in Wollongong, New South Wales, Australia.',
    courses: [],
    instructionNote: {
      text: 'UOW College Australia delivers English-taught university preparation, bridging, vocational education and training (VET), and higher-education pathway courses in Wollongong, assessing applicants across recent secondary education, VET, prior higher education, and work and life experience.',
      sourceUrl: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Higher Education Pathway, Bridging & Preparation Programmes',
        specialization: 'education',
        sourceUrl: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        readOn: '2026-12-14',
      },
      {
        name: 'Nursing & Vocational Health Pathways (Nursing Inherent Requirements)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Australian citizens, permanent residents, and New Zealand citizens studying the HSC or IB may apply directly to UOW College or via UAC for selected courses; alternative pathways include an entrance test, individual HSC subject assessments, VET credentials, or work and life experience.',
        sourceUrl: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants apply through a UOW College representative agent or, in eligible cases, directly to UOW College, meeting country qualification equivalencies, English language proficiency, and Simplified Student Visa Framework (SSVF) / Genuine Student (GS) screening.',
        sourceUrl: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.uowcollege.edu.au/courses-pathways/admissions-information/',
        label: 'UOW College Australia — Admissions Information & Entry Pathways',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.uowcollege.edu.au/student-life/life-in-wollongong/',
        label: 'UOW College Australia — Life in Wollongong',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'tafe-nsw-wollongong',
    slug: 'tafe-nsw-wollongong',
    nameEn: 'TAFE NSW – Wollongong',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'australia-nz',
    country: 'australia',
    state: 'New South Wales',
    city: 'Wollongong',
    admissionExams: [
      'Course-specific vocational (VET) or Higher Education academic entry requirements and international English language proficiency verified on tafensw.edu.au',
    ],
    applicationPlatform:
      'TAFE NSW domestic course enrolment portal and TAFE NSW International application & registered education agent portal (CRICOS 00591E, RTO 90003, HEP PRV12049)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.tafensw.edu.au/locations/wollongong',
    descriptionEn:
      'TAFE NSW – Wollongong is an institute of technology in Wollongong, New South Wales, Australia.',
    courses: [],
    instructionNote: {
      text: 'Operating at Foleys Lane, North Wollongong NSW 2500 (900 metres from North Wollongong Station), TAFE NSW – Wollongong is part of Registered Training Organisation 90003, Higher Education Provider PRV12049, and CRICOS Provider 00591E, teaching vocational trades, manufacturing, hospitality, health, and early childhood training in English.',
      sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'TAFE NSW Heavy Industry Manufacturing Centre of Excellence & Engineering Workshop',
        specialization: 'engineering',
        sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
        readOn: '2026-12-14',
      },
      {
        name: 'Building, Construction & Trades Workshops (Carpentry, Air Conditioning & Refrigeration, Shopfitting, Stonemasonry & Signs/Graphics)',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
        readOn: '2026-12-14',
      },
      {
        name: 'Simulated Hospital Setting (Health & Care Training)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
        readOn: '2026-12-14',
      },
      {
        name: 'Simulated Early Childhood Practice Centre',
        specialization: 'education',
        sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
        readOn: '2026-12-14',
      },
      {
        name: 'Commercial Kitchen, Bakery, Training Bar, Café & Training Restaurant',
        specialization: 'business',
        sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic learners select Wollongong-delivered building, construction, manufacturing, engineering, hospitality, early childhood, or health courses directly through tafensw.edu.au or campus information sessions.',
        sourceUrl: 'https://www.tafensw.edu.au/locations/wollongong',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants select Wollongong-eligible Certificate to Advanced Diploma, Degree, University pathway, or English courses via TAFE NSW International (CRICOS 00591E) directly or through a registered education agent, verifying entry requirements, OSHC health cover, and Australian student visa conditions.',
        sourceUrl: 'https://www.tafensw.edu.au/international',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.tafensw.edu.au/locations/wollongong',
        label: 'TAFE NSW — Wollongong Campus Facilities, Centre of Excellence & Registration Codes',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.tafensw.edu.au/international',
        label: 'TAFE NSW International — Courses, Wollongong Location & Application Overview',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ─────────────── EUROPE #1 (2 -> unlocks Plovdiv, Bulgaria) ────────────────
  {
    id: 'plovdiv-university-paisii-hilendarski',
    slug: 'plovdiv-university-paisii-hilendarski',
    nameEn: 'Plovdiv University “Paisii Hilendarski”',
    type: 'public-university',
    category: 'public-research-university',
    region: 'europe',
    country: 'bulgaria',
    city: 'Plovdiv',
    established: 1961,
    admissionExams: [
      'Completed secondary education or bachelor’s degree meeting Bulgarian Law of Higher Education admission rules verified on uni-plovdiv.bg',
      'Bulgarian language proficiency or preparatory training via the Department of Language and Specialized Training of Foreign Students where required by programme',
    ],
    applicationPlatform:
      'Plovdiv University “Paisii Hilendarski” Admission & International Students office (Rectorate at 24 Tsar Assen Street, Plovdiv)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
    descriptionEn:
      'Plovdiv University “Paisii Hilendarski” is a public research university in Plovdiv, Bulgaria, established in 1961.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1961 as a Higher Institute of Pedagogy for Natural Sciences and Mathematics and awarded university status in 1972, Plovdiv University “Paisii Hilendarski” teaches Bachelor, Master, and PhD programmes across nine faculties and more than 260 disciplines in Plovdiv, operating a dedicated Department of Language and Specialized Training of Foreign Students.',
      sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Faculty of Biology & Molecular Biology Education Centre',
        specialization: 'natural-sciences',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/10/',
        readOn: '2026-12-14',
      },
      {
        name: 'Natural Sciences and Mathematics Disciplines',
        specialization: 'mathematics',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
        readOn: '2026-12-14',
      },
      {
        name: 'Humanities Disciplines',
        specialization: 'arts-humanities',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Economical and Social Studies (Social Sciences & Economics)',
        specialization: 'social-sciences',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/237/',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Economical and Social Studies (Law Training & Court Room)',
        specialization: 'law',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/237/',
        readOn: '2026-12-14',
      },
      {
        name: 'Department for Qualification and Professional Development of Pedagogical Specialists',
        specialization: 'education',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
        readOn: '2026-12-14',
      },
      {
        name: 'Centre of Technologies (21 Kostaki Peev Street)',
        specialization: 'engineering',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/10/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Students apply under the Republic of Bulgaria Law of Higher Education for full-time or part-time Bachelor, Master, and PhD degrees across the nine faculties in Plovdiv (Rectorate at 24 Tsar Assen Street and New Building at 236 Bulgaria Boulevard) and affiliate colleges in Smolyan and Kardzhali.',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants apply through the university’s International Students admission channel and may complete language preparation through the Department of Language and Specialized Training of Foreign Students.',
        sourceUrl: 'https://uni-plovdiv.bg/en/pages/index/2/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://uni-plovdiv.bg/en/pages/index/2/',
        label: 'Plovdiv University “Paisii Hilendarski” — University Overview, History & Nine Faculties',
        readOn: '2026-12-14',
      },
      {
        url: 'https://uni-plovdiv.bg/en/pages/index/8/',
        label: 'Plovdiv University “Paisii Hilendarski” — The University at a Glance',
        readOn: '2026-12-14',
      },
      {
        url: 'https://uni-plovdiv.bg/en/pages/index/10/',
        label: 'Plovdiv University “Paisii Hilendarski” — Campus Locations & Facilities',
        readOn: '2026-12-14',
      },
      {
        url: 'https://uni-plovdiv.bg/en/pages/index/237/',
        label: 'Plovdiv University “Paisii Hilendarski” — Education & Administrative Complex',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'agricultural-university-plovdiv',
    slug: 'agricultural-university-plovdiv',
    nameEn: 'Agricultural University – Plovdiv',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'bulgaria',
    city: 'Plovdiv',
    admissionExams: [
      'Completed secondary education diploma (minimum 62% average in rank-forming subjects for international applicants, equivalent to Bulgarian “Good 4”) or higher-education diploma for Master’s entry',
      'Bulgarian language certificate at CEFR level B2 issued by a Bulgarian higher-education institution, or completion of AU Plovdiv’s 9-month preparatory language and specialized training course',
    ],
    applicationPlatform:
      'Agricultural University – Plovdiv Admission Office (12 Mendeleev Blvd., Plovdiv 4000; non-EU applicant files forwarded to the Bulgarian Ministry of Education and Science for Type D visa certification)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.au-plovdiv.bg/en/admission-agricultural-university',
    descriptionEn:
      'Agricultural University – Plovdiv is a public university in Plovdiv, Bulgaria.',
    courses: [],
    instructionNote: {
      text: 'International degree entry at Agricultural University – Plovdiv requires a CEFR level B2 Bulgarian language certificate issued by a Bulgarian higher-education institution; applicants without Bulgarian complete a preparatory language and specialized training course (minimum 9 months, groups of up to 10 students) preparing them for Bulgarian or English instruction.',
      sourceUrl:
        'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Agricultural Sciences, Food Safety, Forages & Biofuels Programmes (20 Bachelor’s, 28 Master’s & 26 Doctoral)',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.au-plovdiv.bg/en/admission-agricultural-university',
        readOn: '2026-12-14',
      },
      {
        name: 'Tourism & Regional Development Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.au-plovdiv.bg/en/admission-agricultural-university',
        readOn: '2026-12-14',
      },
      {
        name: 'Department of Languages and Sports (9-Month International Preparatory Course)',
        specialization: 'arts-humanities',
        sourceUrl:
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Bulgarian citizens, EU/EEA nationals, permanent residents of Bulgaria, refugees, and eligible applicants under Ministerial Decree No. 103/1993 apply under the terms of Bulgarian citizens (by competition).',
        sourceUrl:
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Non-EU/EEA applicants apply under Article 95(7)/(9) of the Higher Education Act or interstate agreements with apostilled diplomas, eligibility certificates, medical certificate (within 1 month), and legalized Bulgarian translations (minimum 62% average in rank-forming subjects); approved files go to the Ministry of Education and Science for Type D long-stay visa certification.',
        sourceUrl:
          'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.au-plovdiv.bg/en/admission-agricultural-university',
        label: 'Agricultural University – Plovdiv — Admission Overview & Degree Counts',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.au-plovdiv.bg/en/admission-agricultural-university/%D1%87%D1%83%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D0%B8-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D0%B8',
        label: 'Agricultural University – Plovdiv — International Students Admission, Apostille, B2 & Visa D Rules',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.au-plovdiv.bg/en/',
        label: 'Agricultural University – Plovdiv — Official English Portal',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ──────────────── EUROPE #2 (2 -> unlocks Leuven, Belgium) ────────────────
  {
    id: 'uc-leuven-limburg',
    slug: 'uc-leuven-limburg',
    nameEn: 'UC Leuven-Limburg (UCLL)',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'belgium',
    city: 'Leuven',
    admissionExams: [
      'Secondary school diploma for 3-year English-taught professional Bachelor’s programmes (degrees from Flanders or the Netherlands follow direct registration rules; international diplomas require application review on ucll.be)',
      'Completed bachelor’s degree for 1-year or 1-semester English-taught Continuing Education, Advanced Bachelor, or Postgraduate Certificate programmes',
    ],
    applicationPlatform:
      'UCLL online application portal for English-taught degree, advanced bachelor, postgraduate certificate, and exchange programmes',
    programLevels: ['bachelors', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.ucll.be/en/application-admissions',
    descriptionEn:
      'UC Leuven-Limburg (UCLL) is a public university in Leuven, Belgium.',
    courses: [],
    instructionNote: {
      text: 'UCLL delivers English-taught 3-year profession-oriented Bachelor’s degrees (Applied Computer Science and International Business Management) and continuing education programmes across Campus Proximus, Campus Hertogstraat, and Campus Sociale School in Leuven, alongside Dutch-taught degree programmes on its other campuses.',
      sourceUrl: 'https://www.ucll.be/en/programmes/degree-programmes',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Applied Computer Science (3-Year English Bachelor’s) & ERP (SAP)',
        specialization: 'computing',
        sourceUrl: 'https://www.ucll.be/en/programmes/degree-programmes',
        readOn: '2026-12-14',
      },
      {
        name: 'International Business Management (Track in Belgium & Track Across Europe) & Advanced Business Management',
        specialization: 'business',
        sourceUrl: 'https://www.ucll.be/en/programmes/degree-programmes',
        readOn: '2026-12-14',
      },
      {
        name: 'Design Thinking & Innovation Continuing Education Programme',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ucll.be/en/programmes/degree-programmes',
        readOn: '2026-12-14',
      },
      {
        name: 'Postgraduate Certificate International Educating Class & Content and Language Integrated Learning (CLIL)',
        specialization: 'education',
        sourceUrl: 'https://www.ucll.be/en/tuitionfees',
        readOn: '2026-12-14',
      },
      {
        name: 'Advanced Bachelor in Global Citizenship and Development',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ucll.be/en/tuitionfees',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'For 2027–2028 English Bachelor’s programmes (60 credits/year), EEA annual tuition is EUR 1,229.70 (EUR 317.70 fixed + EUR 15.20/credit), nearly-scholarship Flemish students pay EUR 647.70, and students with a Flemish study scholarship pay EUR 145.00 (subject to annual indexation).',
        sourceUrl: 'https://www.ucll.be/en/tuitionfees',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Non-EEA applicants apply online via ucll.be; 2027–2028 annual non-EEA English Bachelor tuition (60 credits) is EUR 8,940.00 (EUR 2,100.00 fixed + EUR 114.00/credit), and non-EEA visa-requiring admits to International Business Management (Marketing), Applied Computer Science, or Advanced Business Management pay full advance tuition prior to receiving an Admission Letter.',
        sourceUrl: 'https://www.ucll.be/en/tuitionfees',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.ucll.be/en/application-admissions',
        label: 'UCLL — Application & Admissions Overview',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ucll.be/en/programmes/degree-programmes',
        label: 'UCLL — English-Taught Bachelor & Continuing Education Programmes',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ucll.be/en/tuitionfees',
        label: 'UCLL — 2027–2028 Tuition Fees & Advance Tuition Payment Rules',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ucll.be/en/studying-ucll',
        label: 'UCLL — Studying at UCLL & 8 Campuses in Leuven and Limburg',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'vlerick-business-school-leuven',
    slug: 'vlerick-business-school-leuven',
    nameEn: 'Vlerick Business School – Leuven Campus',
    type: 'business-school',
    category: 'specialist-school',
    region: 'europe',
    country: 'belgium',
    city: 'Leuven',
    admissionExams: [
      'GMAT',
      'GRE (minimum 157 Verbal and 158 Quantitative as an alternative to the free online Vlerick analytical test)',
      'Free online Vlerick analytical test and 30-minute online interview with the programme director (English assessed during the interview)',
    ],
    applicationPlatform:
      'Vlerick Business School online admissions portal (EUR 100 application fee, no waivers; single September intake for Masters programmes)',
    programLevels: ['masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.vlerick.com/en/about-vlerick/our-campuses/',
    descriptionEn:
      'Vlerick Business School – Leuven Campus is a specialist school in Leuven, Belgium.',
    courses: [],
    instructionNote: {
      text: 'Accredited by EQUIS, AMBA, and AACSB, Vlerick Business School operates campuses in Leuven, Brussels, and Ghent plus online delivery across Masters, MBA, Executive Education, and Doctoral programmes taught in English.',
      sourceUrl: 'https://www.vlerick.com/en/about-vlerick/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Masters Programmes (International Management & Strategy, Financial Management, Marketing Strategy, and Management Specialisations)',
        specialization: 'business',
        sourceUrl: 'https://www.vlerick.com/en/programmes/masters-programmes/',
        readOn: '2026-12-14',
      },
      {
        name: 'Masters in Business Analytics & AI and Digital Transformation Programmes',
        specialization: 'computing',
        sourceUrl: 'https://www.vlerick.com/en/programmes/masters-programmes/',
        readOn: '2026-12-14',
      },
      {
        name: 'MBA, Executive Education & Doctoral Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.vlerick.com/en/programmes/mba-programmes/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Belgian Masters candidates hold a Master’s degree from a recognised institution and apply online (EUR 100 fee), completing either the free online Vlerick analytical test or GMAT (minimum 555, superscore accepted) / GRE (minimum 157 Verbal, 158 Quantitative) followed by a 30-minute online interview.',
        sourceUrl: 'https://www.vlerick.com/en/programmes/masters-programmes/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International Masters candidates hold a Master’s degree or a 3–4-year Bachelor’s degree (additional requirements may apply); non-EU candidates requiring a Belgian visa apply by 30 April for the September intake, with English assessed during the online interview and optional scholarship consideration ticked directly on the application form.',
        sourceUrl: 'https://www.vlerick.com/en/programmes/masters-programmes/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.vlerick.com/en/about-vlerick/',
        label: 'Vlerick Business School — About Vlerick & Triple Accreditation (EQUIS, AMBA, AACSB)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.vlerick.com/en/about-vlerick/our-campuses/',
        label: 'Vlerick Business School — Campuses in Leuven, Brussels & Ghent',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.vlerick.com/en/programmes/masters-programmes/',
        label: 'Vlerick Business School — Masters Programmes, Admissions, Analytical Test & Deadlines',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.vlerick.com/en/programmes/mba-programmes/',
        label: 'Vlerick Business School — MBA Programmes Overview',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ──────────── USA #1 (2 -> unlocks New Haven, Connecticut) ────────────────
  {
    id: 'southern-connecticut-state-university',
    slug: 'southern-connecticut-state-university',
    nameEn: 'Southern Connecticut State University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'usa',
    country: 'usa',
    state: 'Connecticut',
    city: 'New Haven',
    admissionExams: [
      'High school academic records (including Connecticut Automatic Admission Program [CAAP] for eligible Connecticut high school seniors) or college/graduate transcripts verified on southernct.edu',
    ],
    applicationPlatform:
      'Southern Connecticut State University Admissions portals (First-Year, Transfer, Connecticut Automatic Admission Program [CAAP], Graduate, International, and Early College)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.southernct.edu/about',
    descriptionEn:
      'Southern Connecticut State University is a public research university in New Haven, Connecticut, USA.',
    courses: [],
    instructionNote: {
      text: 'Located on a 172-acre campus at 501 Crescent Street in New Haven, Connecticut, Southern Connecticut State University is a public university enrolling 10,027 undergraduate and graduate students (Fall 2025) across 180 undergraduate majors and minors and 105 graduate degree programs taught in English.',
      sourceUrl: 'https://www.southernct.edu/about/facts',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'Departments of Biology, Chemistry & Biochemistry, Earth Science, Environment, Geography & Marine Sciences, and Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'Department of Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'Department of Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'Departments of Anthropology, Economics, History, Political Science, Psychology & Sociology',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'Departments of Communication, Media & Screen Studies and Journalism',
        specialization: 'media-communication',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'School of Business',
        specialization: 'business',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Health and Human Services',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.southernct.edu/academics',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'U.S. applicants apply through Southern’s First-Year, Transfer, Connecticut Automatic Admission Program (CAAP) for eligible high-achieving Connecticut high school seniors, Graduate, Early College, Readmission, or Visiting Student tracks.',
        sourceUrl: 'https://www.southernct.edu/admissions',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants apply online via the dedicated International Admissions pathway on southernct.edu.',
        sourceUrl: 'https://www.southernct.edu/admissions',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.southernct.edu/about',
        label: 'Southern Connecticut State University — About & R2 Designation',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.southernct.edu/about/facts',
        label: 'Southern Connecticut State University — Fast Facts (Fall 2025 Enrollment & AY 2025–2026 In-State Cost)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.southernct.edu/admissions',
        label: 'Southern Connecticut State University — Admissions Pathways & CAAP',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.southernct.edu/academics',
        label: 'Southern Connecticut State University — Academic Schools & Departments',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'ct-state-gateway',
    slug: 'ct-state-gateway',
    nameEn: 'CT State Community College Gateway',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Connecticut',
    city: 'New Haven',
    admissionExams: [
      'Open-access community college admission with course placement; dedicated nursing and health career tracks require separate program-specific admission criteria completed by deadline',
    ],
    applicationPlatform:
      'CT State Community College single multi-campus online application (selecting Gateway Campus in New Haven as home campus)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://ctstate.edu/locations/gateway',
    descriptionEn:
      'CT State Community College Gateway is a community college in New Haven, Connecticut, USA.',
    courses: [],
    instructionNote: {
      text: 'Located at 20 Church Street in downtown New Haven, CT State Gateway serves more than 14,000 individuals annually across over 90 academic programs, awarding university-transfer associate degrees and career certificates in English.',
      sourceUrl: 'https://ctstate.edu/locations/gateway',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Engineering, Automotive Technologies & Technical Studies',
        specialization: 'engineering',
        sourceUrl: 'https://ctstate.edu/locations/gateway',
        readOn: '2026-12-14',
      },
      {
        name: 'Health Care Career-Track Programmes',
        specialization: 'medicine-health',
        sourceUrl: 'https://ctstate.edu/locations/gateway',
        readOn: '2026-12-14',
      },
      {
        name: 'Business Career-Track Programmes',
        specialization: 'business',
        sourceUrl: 'https://ctstate.edu/locations/gateway',
        readOn: '2026-12-14',
      },
      {
        name: 'University-Transfer Associate Degree Programmes',
        specialization: 'arts-humanities',
        sourceUrl: 'https://ctstate.edu/locations/gateway',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Published annual full-time (12+ credits/semester) tuition and college services fees total USD 5,218 for Connecticut in-state residents (USD 4,608 tuition + USD 610 fees) and USD 7,806 under the NEBHE New England regional rate, alongside Free Tuition gap funding and need-based financial aid for eligible students.',
        sourceUrl: 'https://ctstate.edu/admissions-registration/tuition-fees',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Non-citizens and non-permanent residents requiring an F-1 student visa to study in the U.S., applying as an F-1 transfer from another U.S. institution, or changing from another valid nonimmigrant visa to F-1 status follow CT State’s International Students application track.',
        sourceUrl: 'https://ctstate.edu/admissions-registration/how-to-apply',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://ctstate.edu/locations/gateway',
        label: 'CT State — Gateway Campus (New Haven) Overview & Program Areas',
        readOn: '2026-12-14',
      },
      {
        url: 'https://ctstate.edu/admissions-registration/admissions',
        label: 'CT State — 9-Step Admissions & Registration Process',
        readOn: '2026-12-14',
      },
      {
        url: 'https://ctstate.edu/admissions-registration/how-to-apply',
        label: 'CT State — How to Apply by Student Category (Domestic, Health & International F-1)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://ctstate.edu/admissions-registration/tuition-fees',
        label: 'CT State — In-State, NEBHE & Out-of-State Tuition and Fees Schedule',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ────────────── USA #2 (2 -> unlocks Irvine, California) ──────────────────
  {
    id: 'irvine-valley-college',
    slug: 'irvine-valley-college',
    nameEn: 'Irvine Valley College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Irvine',
    established: 1979,
    admissionExams: [
      'Open-access California community college admission for domestic learners; F-1 / F-2 / change-of-status applicants complete the IVC International Student Application verified on ivc.edu',
    ],
    applicationPlatform:
      'Irvine Valley College New, Returning, Dual Enrollment, California Virtual Campus (CVC), and International Student online applications (South Orange County Community College District)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.ivc.edu/about',
    descriptionEn:
      'Irvine Valley College is a community college in Irvine, California, USA, established in 1979.',
    courses: [],
    instructionNote: {
      text: 'Created as a satellite campus in 1979 and established as an independent institution in 1985 within the South Orange County Community College District, Irvine Valley College occupies 60+ acres at 5500 Irvine Center Drive, offering 160+ degree and certificate types in English, accredited by ACCJC/WASC.',
      sourceUrl: 'https://www.ivc.edu/about',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Integrated Design, Engineering & Automation (Engineering, Electronic & Electrical Technology, Drafting & Rapid Prototyping)',
        specialization: 'engineering',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Mathematics & Computer Science — Computer Science & Computer Information Management',
        specialization: 'computing',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Mathematics & Computer Science — Mathematics',
        specialization: 'mathematics',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Life Sciences & Technologies and Physical Sciences (Biological Sciences, Chemistry, Geology & Physics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Business Sciences (Accounting, Business Administration & Management, Entrepreneurship & Real Estate)',
        specialization: 'business',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Kinesiology, Health & Athletics (Health Sciences, Public Health Science & Kinesiology)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Social & Behavioral Sciences (Anthropology, Economics, Geography, History, Political Science, Psychology & Sociology)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Humanities & The Arts (Art, Dance, English, Music, Philosophy & Theater Arts)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Communication Studies & Film and Digital Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'Paralegal Studies & Administration of Justice',
        specialization: 'law',
        sourceUrl: 'https://www.ivc.edu/academics/programs',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic applicants complete the New IVC Student, Returning IVC Student (after more than one year since taking a class at IVC), Dual Enrollment (middle/high school special admissions), or California Virtual Campus (CVC) track on ivc.edu.',
        sourceUrl: 'https://www.ivc.edu/admissions/get-started',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International students apply through IVC’s International Student Program (over 430 international students; academic counselling and immigration advising available in CEC 7 and virtually via Cranium Cafe).',
        sourceUrl: 'https://www.ivc.edu/international',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.ivc.edu/about',
        label: 'Irvine Valley College — About IVC, History & ACCJC/WASC Accreditation',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ivc.edu/admissions',
        label: 'Irvine Valley College — Admissions and Records & SOCCCD Single-College Rule',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ivc.edu/admissions/get-started',
        label: 'Irvine Valley College — Steps to Start by Student Type',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ivc.edu/international',
        label: 'Irvine Valley College — International Student Program Overview',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ivc.edu/academics/programs',
        label: 'Irvine Valley College — Programs of Study & Interest Areas',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'westcliff-university',
    slug: 'westcliff-university',
    nameEn: 'Westcliff University',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'California',
    city: 'Irvine',
    admissionExams: [
      'Program-specific undergraduate, graduate, doctoral, law, or nursing academic credentials and international requirements verified on westcliff.edu',
    ],
    applicationPlatform:
      'Westcliff University online application portal (separate U.S. Citizen/Permanent Resident, Transfer, International, and Military & Veteran tracks)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.westcliff.edu/about-westcliff/',
    descriptionEn:
      'Westcliff University is a private university in Irvine, California, USA.',
    courses: [],
    instructionNote: {
      text: 'Initially approved by California’s Bureau for Private Postsecondary Education in 1993 and institutionally accredited by the WASC Senior College and University Commission (WSCUC) — with ACBSP programmatic accreditation for business administration degrees — Westcliff University operates its main campus at 17877 Von Karman Ave in Irvine alongside onsite and 100% online English-taught delivery.',
      sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'College of Business (ACBSP-Accredited Business Administration Degrees)',
        specialization: 'business',
        sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Education (BAEd, MATESOL, M.S. in Education & EdD)',
        specialization: 'education',
        sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Technology & Engineering — Computer Science, Cybersecurity, AI & Machine Learning, Data Science & IT',
        specialization: 'computing',
        sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Technology & Engineering — B.S. in Software Engineering & Technological Entrepreneurship and Management',
        specialization: 'engineering',
        sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
        readOn: '2026-12-14',
      },
      {
        name: 'Western State College of Law (J.D., Master of Legal Studies & LL.M.)',
        specialization: 'law',
        sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
        readOn: '2026-12-14',
      },
      {
        name: 'College of Nursing (BSN & Entry-Level Master of Science in Nursing)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.westcliff.edu/about-westcliff/',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'U.S. citizens, permanent residents, transfer students, and military/veteran applicants submit an online application via westcliff.edu/admissions/apply/ and schedule an appointment.',
        sourceUrl: 'https://www.westcliff.edu/admissions/apply/',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International applicants select the International Students track on westcliff.edu/admissions/apply/ and are advised to start the admission process as early as possible, reviewing Duration of Status and program-specific documentation in the Westcliff catalog.',
        sourceUrl: 'https://www.westcliff.edu/admissions/apply/',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.westcliff.edu/about-westcliff/',
        label: 'Westcliff University — About Westcliff, Colleges & Irvine Main Campus',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.westcliff.edu/about-westcliff/accreditation/',
        label: 'Westcliff University — WSCUC Institutional Accreditation',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.westcliff.edu/admissions/apply/',
        label: 'Westcliff University — Submit Your Application (Domestic & International)',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ─────────────── MIDDLE EAST (2 -> unlocks Salalah, Oman) ─────────────────
  {
    id: 'utas-salalah',
    slug: 'utas-salalah',
    nameEn: 'University of Technology and Applied Sciences – Salalah',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    region: 'middle-east',
    country: 'oman',
    city: 'Salalah',
    admissionExams: [
      'Oman higher-education secondary placement and programme admission requirements administered via the Admission and Registration Section at UTAS-Salalah (with Preparatory Studies / English Language Center placement where required)',
    ],
    applicationPlatform:
      'University of Technology and Applied Sciences – Salalah Admission and Registration Section (Thumrait Rd., Salalah, Dhofar, Oman)',
    programLevels: ['associate', 'bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
    descriptionEn:
      'University of Technology and Applied Sciences – Salalah is an institute of technology in Salalah, Oman.',
    courses: [],
    instructionNote: {
      text: 'Formed by merging the Salalah College of Technology and the College of Applied Sciences-Salalah, UTAS-Salalah hosts over 4,900 students (AY 2023–2024) and more than 570 staff in Salalah, offering Diploma, Advanced Diploma, and Bachelor’s degrees supported by a Preparatory Studies Center.',
      sourceUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Department of Engineering & Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        readOn: '2026-12-14',
      },
      {
        name: 'Department of Economics and Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        readOn: '2026-12-14',
      },
      {
        name: 'Department of Computing & Information Systems',
        specialization: 'computing',
        sourceUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        readOn: '2026-12-14',
      },
      {
        name: 'Department of Mass Communication (Creative Industries)',
        specialization: 'media-communication',
        sourceUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Prospective students enter Diploma, Advanced Diploma, and Bachelor’s tracks in Engineering & Technology, Economics & Business Administration, Computing & Information Systems, and Mass Communication through the UTAS-Salalah Admission and Registration Section and Preparatory Studies Center.',
        sourceUrl: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Non-Omani and overseas applicants should verify active seat availability, equivalency rules, and student residency sponsorship directly with the Admission and Registration Section at UTAS-Salalah (Thumrait Rd., P.O. Box 608, Salalah 211).',
        sourceUrl:
          'https://www.utas.edu.om/salalah/About/-Electronic-Systems-and-Student-Services/Admission-and-Registration-Section',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.utas.edu.om/salalah/About/About-UTAS-Salalah',
        label: 'UTAS-Salalah — About the Merger, 4,900+ Students & Four Academic Departments',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.utas.edu.om/salalah/About/Academic-Affairs',
        label: 'UTAS-Salalah — Academic Affairs, Preparatory Studies Center & On-Job Training',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.utas.edu.om/salalah/About/-Electronic-Systems-and-Student-Services/Admission-and-Registration-Section',
        label: 'UTAS-Salalah — Admission and Registration Section Contact & Salalah Address',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'oman-college-of-health-sciences-dhofar',
    slug: 'oman-college-of-health-sciences-dhofar',
    nameEn: 'Oman College of Health Sciences – Dhofar Branch',
    type: 'medical-school',
    category: 'specialist-school',
    region: 'middle-east',
    country: 'oman',
    city: 'Salalah',
    established: 1991,
    admissionExams: [
      'Omani national higher-education health sciences admission requirements and General Foundation Program placement verified on ochs.edu.om',
    ],
    applicationPlatform:
      'Oman College of Health Sciences (OCHS) central and Dhofar Branch admissions channels (Salalah, Dhofar Governorate, Oman)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://www.ochs.edu.om/dhofar',
    descriptionEn:
      'Oman College of Health Sciences – Dhofar Branch is a specialist school in Salalah, Oman, established in 1991.',
    courses: [],
    instructionNote: {
      text: 'Operating in Dhofar since 1991 with 347 students, 43 staff, and 1,020 graduates reported on its branch page, Oman College of Health Sciences – Dhofar Branch specialises in nursing education with hands-on clinical training as part of the national OCHS network.',
      sourceUrl: 'https://www.ochs.edu.om/dhofar',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Dhofar Branch — Nursing Education Programme (Hands-On Clinical Training)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ochs.edu.om/dhofar',
        readOn: '2026-12-14',
      },
      {
        name: 'OCHS-Wide Allied Health & Pharmacy Programmes (Health Information Management, Medical Laboratory Sciences, Physiotherapy, Medical Imaging & Pharmacy)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ochs.edu.om/programs',
        readOn: '2026-12-14',
      },
      {
        name: 'General Foundation Program (English, Mathematics & Information Technology)',
        specialization: 'education',
        sourceUrl: 'https://www.ochs.edu.om/foundation',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Students applying to Oman College of Health Sciences across its seven governorate branches (including Dhofar) pursue health-fields education and research under OCHS academic channels published via ochs.edu.om.',
        sourceUrl: 'https://www.ochs.edu.om/about',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Because OCHS is a public national health-sciences college operating across seven Omani governorate branches, non-Omani candidates should verify admission eligibility, seat quotas, and visa rules directly with OCHS before applying.',
        sourceUrl: 'https://www.ochs.edu.om/about',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.ochs.edu.om/dhofar',
        label: 'Oman College of Health Sciences — Dhofar Branch (Since 1991, Nursing Education & Stats)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ochs.edu.om/nursing',
        label: 'Oman College of Health Sciences — Nursing Program (BSN Upgrade under Royal Decree 18/2018 & Salalah)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ochs.edu.om/foundation',
        label: 'Oman College of Health Sciences — General Foundation Program (English, Mathematics & IT)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ochs.edu.om/about',
        label: 'Oman College of Health Sciences — About OCHS, Mission & Seven Branches',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.ochs.edu.om/programs',
        label: 'Oman College of Health Sciences — Academic Programs Portfolio',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ─────────────── INDIA (2 -> unlocks Jabalpur, Madhya Pradesh) ────────────
  {
    id: 'dharmashastra-national-law-university-jabalpur',
    slug: 'dharmashastra-national-law-university-jabalpur',
    nameEn: 'Dharmashastra National Law University (DNLU), Jabalpur',
    type: 'nlu',
    category: 'specialist-school',
    system: 'nlu',
    region: 'india',
    country: 'india',
    state: 'Madhya Pradesh',
    city: 'Jabalpur',
    admissionExams: [
      'CLAT (Common Law Admission Test conducted under the aegis of the CLAT Consortium for 5-year B.A.LL.B. (Hons.) and One-Year LL.M.)',
      'DNLU Ph.D. application with 1,500–2,000-word research proposal (and UGC JRF certificate if applicable)',
    ],
    applicationPlatform:
      'CLAT Consortium centralised counselling portal for B.A.LL.B. (Hons.) and One-Year LL.M. (plus DNLU Vacant Seat Rounds and direct online Ph.D. application form on mpdnlu.ac.in)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.mpdnlu.ac.in/academic-programs.php',
    descriptionEn:
      'Dharmashastra National Law University (DNLU), Jabalpur is a specialist school in Jabalpur, Madhya Pradesh, India.',
    courses: [],
    instructionNote: {
      text: 'Operating from the BRBRAITT Campus on Ridge Road in South Civil Lines, Jabalpur, Dharmashastra National Law University delivers an English-taught 5-year integrated B.A.LL.B. (Hons.) degree with Political Science as a major and Law Honors specialisations (Business Law, Constitutional Law, Criminal Law, or General Honors), alongside LL.M. and Ph.D. programmes.',
      sourceUrl: 'https://www.mpdnlu.ac.in/academic-programs.php',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Five-Year Integrated B.A.LL.B. (Hons.) Programme (Business Law, Constitutional Law, Criminal Law & General Honors)',
        specialization: 'law',
        sourceUrl: 'https://www.mpdnlu.ac.in/academic-programs.php',
        readOn: '2026-12-14',
      },
      {
        name: 'LL.M. & Doctoral (Ph.D.) Legal Research Programmes',
        specialization: 'law',
        sourceUrl: 'https://www.mpdnlu.ac.in/academic-programs.php',
        readOn: '2026-12-14',
      },
      {
        name: 'Political Science Major Studies (Integrated B.A.LL.B. Honours Curriculum)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.mpdnlu.ac.in/academic-programs.php',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'B.A.LL.B. (Hons.) and One-Year LL.M. candidates apply via CLAT Consortium counselling; published 2026–27 total University fee is INR 3,15,000 (Unreserved balance payable INR 2,65,000 after INR 30,000 counselling + INR 20,000 confirmation fees; SC/ST/OBC/PWD balance INR 2,75,000 after INR 20,000 + INR 20,000; Vacant Seat Rounds pay INR 3,15,000 directly).',
        sourceUrl: 'https://www.mpdnlu.ac.in/feestructure.php',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Overseas or NRI-category applicants should check the annual DNLU Admissions Prospectus and Seat Matrix on mpdnlu.ac.in for current eligibility, seat availability, and foreign-national fee provisions.',
        sourceUrl: 'https://www.mpdnlu.ac.in/feestructure.php',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.mpdnlu.ac.in/about-dnlu.php',
        label: 'DNLU Jabalpur — About DNLU, Governance & Vision',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.mpdnlu.ac.in/academic-programs.php',
        label: 'DNLU Jabalpur — Academic Programs & CLAT Admission',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.mpdnlu.ac.in/feestructure.php',
        label: 'DNLU Jabalpur — 2026–27 CLAT Counselling Fee Structure & Balance Payment Rules',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.mpdnlu.ac.in/admission-process.php',
        label: 'DNLU Jabalpur — Ph.D. Application Checklist & Research Proposal Rules',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
  {
    id: 'rani-durgavati-vishwavidyalaya-jabalpur',
    slug: 'rani-durgavati-vishwavidyalaya-jabalpur',
    nameEn: 'Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur',
    type: 'public-university',
    category: 'public-research-university',
    region: 'india',
    country: 'india',
    state: 'Madhya Pradesh',
    city: 'Jabalpur',
    established: 1956,
    admissionExams: [
      'University Teaching Department (UTD) programme-specific admission criteria (e.g., 10+2 with 50% in any stream for MBA Finance Integrated in UIM) and Doctoral Entrance Test (DET) for Ph.D. admissions verified on rdunijbpin.org',
    ],
    applicationPlatform:
      'Rani Durgavati Vishwavidyalaya (RDVV) UTD Admission notifications & application forms via rdunijbpin.org and Madhya Pradesh Higher Education portals',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.rdunijbpin.org/1068/Home',
    descriptionEn:
      'Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur is a public research university in Jabalpur, Madhya Pradesh, India, established in 1956.',
    courses: [],
    instructionNote: {
      text: 'Established under the Jabalpur University Act on 12 June 1956 and accredited with NAAC “A” Grade (CGPA 3.22 in 2024), Rani Durgavati Vishwavidyalaya operates 24 University Teaching Departments (UTDs) alongside affiliated colleges across Science, Arts, Social Science, Commerce, Law, Management, Education, Vocational Studies, and Agriculture Sciences under CBCS and NEP frameworks.',
      sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Faculty of Arts (English, Hindi & Linguistics, Philosophy, Music & Library and Information Science)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Arts — Department of Journalism and Mass Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Education (School of Education, Physical Education & Lifelong Learning)',
        specialization: 'education',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Management — University Institute of Management (UIM)',
        specialization: 'business',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Mathematical Science — Mathematics & Computer Science and University Institute of Computer Science and Applications (UICSA)',
        specialization: 'computing',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Mathematical Science — Mathematics & System Science',
        specialization: 'mathematics',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Life Science & Faculty of Science (Biological Science, Chemistry & Pharmacy, Physics & Electronics)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Social Science (Economics, Geography, History, Political Science, Sociology & Social Work)',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        name: 'Faculty of Vocational Studies — Department of Agriculture Sciences & Skill Development Centre',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Applicants apply to University Teaching Department (UTD) undergraduate, postgraduate, and integrated courses through official RDVV UTD Admission notices and forms (with Doctoral Entrance Test [DET] notifications governing Ph.D. entry).',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'Prospective foreign nationals should verify degree equivalence, medium of instruction by UTD department, and current admission instructions directly through the RDVV Registrar and UTD Admission notices on rdunijbpin.org.',
        sourceUrl: 'https://www.rdunijbpin.org/1068/Home',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.rdunijbpin.org/1068/Home',
        label: 'Rani Durgavati Vishwavidyalaya — Official Portal, 1956 Establishment, NAAC A (3.22) & 24 UTDs',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.rdunijbpin.org/1431/Faculty-and-Dean',
        label: 'Rani Durgavati Vishwavidyalaya — Academic Faculties Overview',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },

  // ──────────── EAST & SE ASIA (1 -> Nanjing peer anchor) ───────────────────
  {
    id: 'southeast-university',
    slug: 'southeast-university',
    nameEn: 'Southeast University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Nanjing',
    established: 1902,
    admissionExams: [
      'Chinese national university admissions for domestic candidates; international undergraduate and graduate admissions managed through Southeast University’s College of International Students (cis.seu.edu.cn)',
    ],
    applicationPlatform:
      'Southeast University College of International Students (CIS) online application portal (cis.seu.edu.cn/hwenglish/) and domestic Chinese MOE admission channels',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
    descriptionEn:
      'Southeast University is a public research university in Nanjing, China, established in 1902.',
    courses: [],
    instructionNote: {
      text: 'Administered directly by China’s Ministry of Education and designated under Project 985, Project 211, and China’s Class A Double First-Class initiative (12 selected disciplines), Southeast University operates 38 schools across its Sipailou, Jiulonghu, and Dingjiaqiao campuses in Nanjing (plus Wuxi Branch and Suzhou Campus), enrolling 41,756 full-time students (17,049 undergraduates and 24,707 graduate students, including 2,165 international graduate students).',
      sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
      readOn: '2026-12-14',
    },
    organisation: [
      {
        name: 'Engineering Disciplines & School of Future Technology (38 Schools Offering 85 Bachelor’s, 53 Master’s & 44 Doctoral Programmes)',
        specialization: 'engineering',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Computer Science Disciplines',
        specialization: 'computing',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Materials Science, Chemistry & Basic Science Disciplines',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Medical and Life Sciences Division & Affiliated Zhongda Hospital',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.seu.edu.cn/english/',
        readOn: '2026-12-14',
      },
      {
        name: 'Economics & Management Disciplines',
        specialization: 'business',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Law Disciplines',
        specialization: 'law',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Philosophy, Literature, History & Art Disciplines',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        name: 'Education Disciplines',
        specialization: 'education',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        text: 'Domestic Chinese students enter Southeast University’s 85 bachelor’s, 53 master’s, and 44 doctoral programmes across 38 schools through Ministry of Education national undergraduate and graduate admissions.',
        sourceUrl: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        readOn: '2026-12-14',
      },
      {
        audience: 'international',
        text: 'International degree and non-degree applicants apply online through the College of International Students (cis.seu.edu.cn) at Jiulonghu Campus in Nanjing, with scholarship tracks covering Chinese Government Scholarship (CSC), Nanjing Municipal Government Scholarship, Southeast University Scholarship, and International Chinese Language Teachers Scholarship.',
        sourceUrl: 'https://cis.seu.edu.cn/xyjj/list.htm',
        readOn: '2026-12-14',
      },
    ],
    sources: [
      {
        url: 'https://www.seu.edu.cn/english/GeneralInformation/list.htm',
        label: 'Southeast University — General Information (38 Schools, Campuses & Enrollment)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.seu.edu.cn/english/History/list.htm',
        label: 'Southeast University — Institutional History (1902 Sanjiang Normal College to 1988 SEU)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://cis.seu.edu.cn/hwenglish/',
        label: 'Southeast University — College of International Students (English Admissions Portal)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://cis.seu.edu.cn/xyjj/list.htm',
        label: 'Southeast University — College of International Students Overview (2,381 International Students)',
        readOn: '2026-12-14',
      },
      {
        url: 'https://www.seu.edu.cn/english/',
        label: 'Southeast University — Official English Portal',
        readOn: '2026-12-14',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
