import type { College } from '@/lib/colleges';

/**
 * Wave 14B — Peer-Destination Regional City-Hub Unlockers Across 7 Peer Destinations
 * (13 secular categorized College profiles -> unlocks 8 new regional city directories:
 * 298 -> 306 published place pages):
 *
 *   - UK & Ireland (1 -> unlocks Cork, Ireland):
 *       1. Griffith College Cork
 *   - Canada (1 -> unlocks London, Ontario):
 *       2. Ontario Institute of Audio Recording Technology (OIART)
 *   - Europe (3 -> unlocks Gothenburg, Sweden & Eindhoven, Netherlands):
 *       3. Yrgo, Higher Vocational Education Gothenburg
 *       4. Fontys University of Applied Sciences (Eindhoven)
 *       5. Design Academy Eindhoven
 *   - USA (2 -> unlocks Columbus, Ohio):
 *       6. Columbus State Community College
 *       7. Franklin University
 *   - East & Southeast Asia (2 -> unlocks Fukuoka, Japan):
 *       8. Fukuoka University
 *       9. Nakamura Gakuen University
 *   - Russia & CIS (2 -> unlocks Vladivostok, Russia):
 *      10. Vladivostok State University (VVSU)
 *      11. Pacific State Medical University (PSMU)
 *   - India (2 -> unlocks Lucknow, Uttar Pradesh):
 *      12. Indian Institute of Information Technology, Lucknow (IIIT Lucknow)
 *      13. University of Lucknow
 *
 * Every fact, academic unit, instruction note, admission exam, and application route
 * was verified directly against live HTTP 200 (captcha=false) server-rendered official
 * institutional subpages on 2026-12-13.
 */
export const WAVE14B_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── UK & IRELAND (1 -> unlocks Cork, Ireland) ───────────────────
  {
    id: 'griffith-college-cork',
    slug: 'griffith-college-cork',
    nameEn: 'Griffith College Cork',
    type: 'private-university',
    category: 'private-university',
    region: 'uk-ireland',
    country: 'ireland',
    city: 'Cork',
    established: 1974,
    admissionExams: [
      'Irish Leaving Certificate (CAO Level 6, 7 & 8 undergraduate entry)',
      'English proficiency & course-specific entry requirements (verify active tests on griffith.ie)',
    ],
    applicationPlatform:
      'CAO Hub (Irish & EU full-time undergraduate Level 6, 7 & 8 programmes); Griffith College direct online admissions portal (postgraduate, part-time, blended & international applicants)',
    programLevels: ['bachelors', 'masters', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.griffith.ie/locations/cork',
    descriptionEn:
      'Griffith College Cork is a private university in Cork, Ireland, established in 1974.',
    courses: [],
    instructionNote: {
      text: 'Operating a campus a fifteen-minute walk from St. Patrick’s Street in Cork alongside Griffith College’s Dublin and Limerick campuses, Griffith College teaches in English across full-time, part-time, online, and blended formats with undergraduate and postgraduate programmes designated under Quality and Qualifications Ireland (QQI).',
      sourceUrl: 'https://www.griffith.ie/locations/cork',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Business and Accountancy Programmes',
        specialization: 'business',
        sourceUrl: 'https://www.griffith.ie/about/background',
        readOn: '2026-12-13',
      },
      {
        name: 'Computing and Engineering Programmes',
        specialization: 'computing',
        sourceUrl: 'https://www.griffith.ie/about/background',
        readOn: '2026-12-13',
      },
      {
        name: 'Law Programmes',
        specialization: 'law',
        sourceUrl: 'https://www.griffith.ie/about/background',
        readOn: '2026-12-13',
      },
      {
        name: 'Design, Journalism, Media Communications, Music and Drama Programmes',
        specialization: 'media-communication',
        sourceUrl: 'https://www.griffith.ie/admissions/cao-hub',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Irish and EU full-time undergraduate applicants apply via the CAO Hub for QQI-accredited Level 6, 7, and 8 degrees, while postgraduate, part-time, professional, and blended-learning applicants apply directly through Griffith College’s online admissions portal.',
        sourceUrl: 'https://www.griffith.ie/admissions/cao-hub',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Non-EU international undergraduate and postgraduate candidates apply directly through Griffith College Admissions, verifying country-specific academic equivalency, active English language test requirements, tuition fees, and Irish Student (D) visa rules before enrolment.',
        sourceUrl: 'https://www.griffith.ie/admissions/postgraduate',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.griffith.ie/locations/cork',
        label: 'Griffith College — Cork Campus Overview & Courses',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.griffith.ie/about/background',
        label: 'Griffith College — Background, QQI Designation & Subject Areas',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.griffith.ie/admissions/cao-hub',
        label: 'Griffith College — CAO Hub (QQI Level 6, 7 & 8 Degrees)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.griffith.ie/admissions/undergraduate',
        label: 'Griffith College — Undergraduate Admissions (Dublin, Limerick & Cork)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.griffith.ie/admissions/postgraduate',
        label: 'Griffith College — Postgraduate Admissions (Dublin, Limerick & Cork)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── CANADA (1 -> unlocks London, Ontario) ───────────────────
  {
    id: 'oiart-london',
    slug: 'oiart-london',
    nameEn: 'Ontario Institute of Audio Recording Technology (OIART)',
    type: 'research-university',
    category: 'specialist-school',
    control: 'private',
    region: 'canada',
    country: 'canada',
    state: 'Ontario',
    city: 'London',
    admissionExams: [
      'TOEFL iBT (non-native English-speaking applicants)',
      'PTE Academic (non-native English-speaking applicants)',
      'C1 Advanced (Cambridge EFL English proficiency option)',
    ],
    applicationPlatform:
      'Direct free online application at oiart.org (68-seat annual intake; official transcripts due by 15 July for current high-school seniors)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.oiart.org/program',
    descriptionEn:
      'Ontario Institute of Audio Recording Technology (OIART) is a specialist school in London, Ontario, Canada.',
    courses: [],
    instructionNote: {
      text: 'Located at 502 Newbold Street in London, Ontario, OIART delivers one focused 11-month full-time English-taught Audio Recording Technology programme capped at 68 students per year, combining over 1,300 hours (650+ hands-on practical hours and 650+ in-studio class hours) across eight studios.',
      sourceUrl: 'https://www.oiart.org/program',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Audio Recording Technology — Music Production, Live Sound & Audio for Visual Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.oiart.org/program',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Canadian applicants submit OIART’s free online application form with proof of high-school graduation or equivalency (current high-school students submit updated transcripts and graduation proof by 15 July) and confirm accepted seats via an enrolment form and deposit.',
        sourceUrl: 'https://www.oiart.org/admissions/admission-requirements',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply directly via oiart.org with secondary or post-secondary transcripts plus TOEFL iBT, PTE Academic, or Cambridge EFL results where English is not their first language, and verify Canadian study-permit and post-graduation work-permit eligibility on canada.ca before paying any deposit.',
        sourceUrl: 'https://www.oiart.org/admissions/admission-requirements',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.oiart.org/program',
        label: 'OIART — Audio Recording Technology Program Overview (11 Months, 68 Seats)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.oiart.org/admissions/admission-requirements',
        label: 'OIART — Admission Requirements & Application Process',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
      {
        url: 'https://www.oiart.org/admissions/tuition-fees',
        label: 'OIART — Program Tuition Fees & Studio Inclusion Details',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── EUROPE (3 -> unlocks Gothenburg & Eindhoven) ───────────────────
  {
    id: 'yrgo-gothenburg',
    slug: 'yrgo-gothenburg',
    nameEn: 'Yrgo, Higher Vocational Education Gothenburg',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'europe',
    country: 'sweden',
    city: 'Gothenburg',
    admissionExams: [
      'Swedish Yrkeshögskola upper-secondary eligibility & programme-specific assessment (confirm active entry rules on yrgo.se)',
    ],
    applicationPlatform:
      'City of Gothenburg municipal Higher Vocational Education (Yrkeshögskola) admissions per programme intake via yrgo.se',
    programLevels: ['associate'],
    englishTaught: false,
    websiteUrl: 'https://www.yrgo.se/om-yrgo/',
    descriptionEn:
      'Yrgo, Higher Vocational Education Gothenburg is an institute of technology in Gothenburg, Sweden.',
    courses: [],
    instructionNote: {
      text: 'Part of the Education Administration of the City of Gothenburg (Göteborgs Stad), Yrgo trains approximately 2,000 students annually across ISO 9001-certified one- to two-year Swedish Higher Vocational Education (Yrkeshögskola) programmes developed with employers across IT, engineering, construction, finance, design, logistics, hospitality, and healthcare; instruction is primarily in Swedish.',
      sourceUrl: 'https://www.yrgo.se/om-yrgo/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'IT, Cybersecurity, Cloud, Game Development and Embedded Electronics (IT och teknik)',
        specialization: 'computing',
        sourceUrl: 'https://www.yrgo.se/program/',
        readOn: '2026-12-13',
      },
      {
        name: 'Automation, CAD Mechanical Design and Construction / BIM Engineering (Samhällsbyggnad & Teknik)',
        specialization: 'engineering',
        sourceUrl: 'https://www.yrgo.se/program/',
        readOn: '2026-12-13',
      },
      {
        name: 'Economics, Administration, Finance, Logistics and Event Management',
        specialization: 'business',
        sourceUrl: 'https://www.yrgo.se/program/',
        readOn: '2026-12-13',
      },
      {
        name: 'Digital Design, Graphic Production, Art Direction and Architectural Visualisation',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.yrgo.se/program/',
        readOn: '2026-12-13',
      },
      {
        name: 'Healthcare, Care Administration and Pharmacy Technician Programmes (Vård och omsorg)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.yrgo.se/program/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Swedish and Nordic residents apply per specific 1- to 2-year Yrkeshögskola programme intake published on yrgo.se/program/ (typically starting in January, August, or September across Gothenburg, Mölndal, or distance modes), verifying programme-specific prerequisites before applying.',
        sourceUrl: 'https://www.yrgo.se/program/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants should verify foreign upper-secondary equivalence, Swedish-language proficiency requirements for Swedish-taught Yrkeshögskola study, and current Swedish Migration Agency residence-permit eligibility before applying.',
        sourceUrl: 'https://www.yrgo.se/om-yrgo/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.yrgo.se/om-yrgo/',
        label: 'Yrgo — About Yrgo, Higher Vocational Education Gothenburg (Göteborgs Stad)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.yrgo.se/program/',
        label: 'Yrgo — Higher Vocational Education Programme Catalogue (Gothenburg)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'fontys-university-of-applied-sciences',
    slug: 'fontys-university-of-applied-sciences',
    nameEn: 'Fontys University of Applied Sciences',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Eindhoven',
    admissionExams: [
      'IELTS (authorised test-centre English certificate for English-taught programmes)',
      'TOEFL iBT (authorised test-centre English certificate for English-taught programmes)',
      'TOEIC (accepted English language certificate)',
      'PTE Academic (Pearson PTE Academic certificate)',
      'C1 Advanced (Cambridge English certificates accepted without 2-year expiry)',
    ],
    applicationPlatform:
      'Studielink (Dutch national higher-education registration portal, followed by Fontys document upload, diploma check & tuition payment)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.fontys.nl/en/About-Fontys.htm',
    descriptionEn:
      'Fontys University of Applied Sciences is a public university in Eindhoven, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Operating major campuses in Eindhoven alongside regional sites in the Netherlands, Fontys University of Applied Sciences offers Dutch- and English-taught Associate degrees, Bachelor’s degrees, Master’s degrees, and exchange programmes connected to applied research and industry internships.',
      sourceUrl: 'https://www.fontys.nl/en/Study-at-Fontys.htm',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'ICT and Software Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.fontys.nl/en/Programmes.htm',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering and Natural Sciences',
        specialization: 'engineering',
        sourceUrl: 'https://www.fontys.nl/en/Programmes.htm',
        readOn: '2026-12-13',
      },
      {
        name: 'Business, Economics and Logistics',
        specialization: 'business',
        sourceUrl: 'https://www.fontys.nl/en/Programmes.htm',
        readOn: '2026-12-13',
      },
      {
        name: 'Arts (Fontys Academy of the Arts) & Language and Communication',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.fontys.nl/en/Programmes.htm',
        readOn: '2026-12-13',
      },
      {
        name: 'Health and Sports & People and Society',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.fontys.nl/en/Programmes.htm',
        readOn: '2026-12-13',
      },
      {
        name: 'Education & Law',
        specialization: 'education',
        sourceUrl: 'https://www.fontys.nl/en/Programmes.htm',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Dutch and EU/EEA applicants register through Studielink for September or February intakes (noting separate deadlines for Fontys Academy of the Arts and select Dutch-taught care/sport tracks); holders of Dutch MBO-4, HAVO, or VWO diplomas are normally exempt from English testing.',
        sourceUrl: 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants register via Studielink, submit passport, diploma, and transcripts, and prove English proficiency via an authorised test-centre certificate (IELTS, TOEFL iBT, TOEIC, Cambridge, LanguageCert Academic, or PTE Academic — valid 2 years, Cambridge exempt from 2-year expiry) unless exempt by NUFFIC/IB/EB or eligible English-medium schooling.',
        sourceUrl: 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.fontys.nl/en/About-Fontys.htm',
        label: 'Fontys University of Applied Sciences — About Fontys',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.fontys.nl/en/Study-at-Fontys.htm',
        label: 'Fontys — Study at Fontys (Associate, Bachelor’s & Master’s Degrees)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.fontys.nl/en/Programmes.htm',
        label: 'Fontys — Bachelor, Master and Associate Degree Programmes & Fields of Interest',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm',
        label: 'Fontys — Application and Enrolment (Studielink 4-Step Workflow)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm',
        label: 'Fontys — English Language Requirements & Accepted Tests',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'design-academy-eindhoven',
    slug: 'design-academy-eindhoven',
    nameEn: 'Design Academy Eindhoven',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'netherlands',
    city: 'Eindhoven',
    admissionExams: [
      'Dutch HAVO / VWO / MBO-4 or international secondary equivalent (21+ HBO test option for Bachelor’s)',
      'Approved English language test certificate (per DAE guidelines) plus interview language assessment',
    ],
    applicationPlatform:
      'Studielink registration paired with Osiris document/portfolio upload and online admission interview',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.designacademy.nl/page/5391/about-dae',
    descriptionEn:
      'Design Academy Eindhoven is a specialist school in Eindhoven, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Part of the Dutch Universities of Applied Sciences system with over 70 years of history in Eindhoven, Design Academy Eindhoven enrols over 700 students from more than 40 countries (approximately 70% international at BA level and 90% at MA level) across a four-year Bachelor of Design, five two-year English-taught Master’s departments, Foundation Year, and a Saturday Pre-Master’s course.',
      sourceUrl: 'https://www.designacademy.nl/page/317/how-to-apply',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Four-Year Bachelor of Design Programme & Foundation Year',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.designacademy.nl/page/368/study-at-dae',
        readOn: '2026-12-13',
      },
      {
        name: 'Five Two-Year Master’s Departments (Critical Inquiry Lab, Geo—Design, Contextual Design, Social Design, Information Design) & Saturday Pre-Master',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.designacademy.nl/page/398/master-programme',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Bachelor’s applicants with a Dutch HAVO, VWO, or MBO-4 diploma (or 21+ HBO test) register via Studielink and Osiris, upload a portfolio of Home Assignments and 3D spatial works by 28 February 2027 (23:59), and complete a 15-minute online interview; Master’s applicants upload portfolio, CV, motivation letter, portrait, and 1-minute MP4 video by 29 January or 29 March 2027.',
        sourceUrl: 'https://www.designacademy.nl/page/5687/bachelor-admissions-how-to-apply',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International BA and MA candidates complete Studielink and Osiris registration alongside portfolio review, an online interview (MS Teams for shortlisted MA applicants), and DAE’s English language test guidelines, confirming Dutch statutory vs institutional tuition and IND residence-permit rules on designacademy.nl.',
        sourceUrl: 'https://www.designacademy.nl/page/5690/master-admissions-how-to-apply',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.designacademy.nl/page/5391/about-dae',
        label: 'Design Academy Eindhoven — About DAE (University of the Arts)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.designacademy.nl/page/368/study-at-dae',
        label: 'Design Academy Eindhoven — Study at DAE (BA, Five MA Departments & Prep Tracks)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.designacademy.nl/page/398/master-programme',
        label: 'Design Academy Eindhoven — Five Two-Year Master’s Departments',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.designacademy.nl/page/317/how-to-apply',
        label: 'Design Academy Eindhoven — How to Apply & 2027 BA/MA Deadlines',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.designacademy.nl/page/5687/bachelor-admissions-how-to-apply',
        label: 'Design Academy Eindhoven — Bachelor Admissions (Studielink, Osiris, 3D Works & 15-Min Interview)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.designacademy.nl/page/5690/master-admissions-how-to-apply',
        label: 'Design Academy Eindhoven — Master Admissions (Studielink, Osiris, 1-Min MP4 & English Rules)',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── USA (2 -> unlocks Columbus, Ohio) ───────────────────
  {
    id: 'columbus-state-community-college',
    slug: 'columbus-state-community-college',
    nameEn: 'Columbus State Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Columbus',
    admissionExams: [
      'TOEFL iBT (F-1 college readiness: 79+ before 21 Jan 2026 or 4.0+ after 21 Jan 2026)',
      'IELTS (F-1 college readiness: 6.5 or higher)',
      'SAT (F-1 college readiness: 480+ Evidence-Based Reading & Writing)',
      'ACT (F-1 college readiness: 18+ English)',
    ],
    applicationPlatform:
      'Direct online application via Workday at cscc.edu/admissions/ (domestic, transfer, College Credit Plus & F-1 international tracks)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.cscc.edu/about/',
    descriptionEn:
      'Columbus State Community College is a community college in Columbus, Ohio, USA.',
    courses: [],
    instructionNote: {
      text: 'Serving about 41,000 students annually across Central Ohio (including over 2,200 global and international students from 130+ countries) with an average class size of 16 students per instructor, Columbus State teaches in English across Associate of Arts and Associate of Science transfer degrees, Associate of Applied Science career degrees, employer-linked apprenticeships, and short-term certificates.',
      sourceUrl: 'https://www.cscc.edu/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Computer Science, Information Technology, and Design (incl. IT Flexible Apprenticeships)',
        specialization: 'computing',
        sourceUrl: 'https://www.cscc.edu/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Engineering, Manufacturing, Engineering Technology, Construction and Skilled Trades',
        specialization: 'engineering',
        sourceUrl: 'https://www.cscc.edu/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.cscc.edu/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Business and Hospitality Services',
        specialization: 'business',
        sourceUrl: 'https://www.cscc.edu/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Biological, Physical, and Mathematical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.cscc.edu/academics/',
        readOn: '2026-12-13',
      },
      {
        name: 'Arts, Humanities, Social Sciences, Education, Human Services and Public Safety',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.cscc.edu/academics/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'U.S. first-time, transfer, military, and Ohio College Credit Plus dual-credit students apply online directly via cscc.edu/admissions/, complete Workday onboarding and placement checks, and file FAFSA where seeking federal or Ohio aid.',
        sourceUrl: 'https://www.cscc.edu/admissions/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'F-1 international students apply via Workday for associate degree programmes only (ESL, non-credit, fully online, and certificate programmes are ineligible for Form I-20), uploading passport, secondary completion proof, one-year financial affidavit/bank statements, and mandatory college-readiness proof (TOEFL iBT 79 / 4.0+, IELTS 6.5+, SAT 480+ EBRW, ACT 18+ English, U.S. transfer English credit, or ENGL 1100 placement; no waivers).',
        sourceUrl: 'https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.cscc.edu/about/',
        label: 'Columbus State Community College — About Us & Fast Facts',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.cscc.edu/academics/',
        label: 'Columbus State Community College — Academic Areas, Transfer Degrees & Apprenticeships',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.cscc.edu/admissions/',
        label: 'Columbus State Community College — Admissions Pathways',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.cscc.edu/admissions/international/',
        label: 'Columbus State Community College — Global and International Students',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml',
        label: 'Columbus State Community College — F-1 Admissions, Form I-20 & Approved Test Scores',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'franklin-university',
    slug: 'franklin-university',
    nameEn: 'Franklin University',
    type: 'private-university',
    category: 'private-university',
    region: 'usa',
    country: 'usa',
    state: 'Ohio',
    city: 'Columbus',
    established: 1902,
    admissionExams: [
      'IELTS (Undergraduate: 5.5 overall / 5.5 subscores; Graduate & Doctoral: 6.0 overall / 6.0 subscores)',
      'TOEFL iBT (Undergraduate: 75 overall; Graduate & Doctoral: 79 overall)',
      'PTE Academic (Undergraduate: 53 overall; Graduate & Doctoral: 57 overall)',
      'Duolingo (Undergraduate: 100 overall; Graduate & Doctoral: 105 overall)',
      'ACCUPLACER (ACCUPLACER ESL — Undergraduate: 285 U.S. / 100 outside U.S.; Graduate & Doctoral: 295 U.S. / 105 outside U.S.)',
      'Cambridge English Qualifications (approved international English exam; verify required level with OISP)',
    ],
    applicationPlatform:
      'Direct online application at franklin.edu/admissions (transfer-friendly undergraduate, no-GMAT/GRE graduate, doctoral, and international entry)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.franklin.edu/about-us',
    descriptionEn:
      'Franklin University is a private university in Columbus, Ohio, USA, established in 1902.',
    courses: [],
    instructionNote: {
      text: 'Founded in 1902 and accredited by the Higher Learning Commission with its Main Campus in downtown Columbus alongside 100% online programmes and partnerships with over 135 U.S. community colleges, Franklin University teaches in English across Associate, Bachelor’s, Master’s (requiring no GMAT/GRE or essay), and three-year applied Doctoral degrees.',
      sourceUrl: 'https://www.franklin.edu/admissions',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Ross College of Business (Accounting, Business, Finance, HR, Marketing & Operations)',
        specialization: 'business',
        sourceUrl: 'https://www.franklin.edu/degrees',
        readOn: '2026-12-13',
      },
      {
        name: 'College of Arts, Science & Technology (Computer Science, Cybersecurity, Data & Analytics, IT)',
        specialization: 'computing',
        sourceUrl: 'https://www.franklin.edu/degrees',
        readOn: '2026-12-13',
      },
      {
        name: 'College of Health & Public Administration & School of Nursing',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.franklin.edu/admissions/international-students',
        readOn: '2026-12-13',
      },
      {
        name: 'The H.K. & Eva James College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.franklin.edu/degrees',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'U.S. undergraduate, transfer (over 90% of undergraduates transfer prior credits), Master’s (no GMAT/GRE or essay required), and Doctoral applicants (minimum 3.0 GPA for essay-free and interview-free review) apply directly online at franklin.edu/admissions with official transcripts.',
        sourceUrl: 'https://www.franklin.edu/admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants submit official transcripts/credential evaluations and unexpired English proficiency scores under two years old from Franklin’s six approved exams (IELTS Academic 5.5 UG / 6.0 Grad–Doctoral, TOEFL iBT 75 UG / 79 Grad–Doctoral, PTE Academic 53 UG / 57 Grad–Doctoral, Duolingo 100 UG / 105 Grad–Doctoral, ACCUPLACER ESL 285/295 U.S. or 100/105 outside U.S., or Cambridge English Qualifications); F-1 visa students are currently admitted to graduate (not undergraduate) programmes.',
        sourceUrl: 'https://www.franklin.edu/admissions/international-students',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.franklin.edu/about-us',
        label: 'Franklin University — About Us (Founded 1902, Downtown Columbus & HLC Accreditation)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.franklin.edu/degrees',
        label: 'Franklin University — Associate, Bachelor’s, Master’s & Doctoral Degree Programmes',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.franklin.edu/admissions',
        label: 'Franklin University — Undergraduate, Graduate & Doctoral Admissions',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.franklin.edu/admissions/international-students',
        label: 'Franklin University — International Admissions, Colleges & English Test Minimums',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (2 -> unlocks Fukuoka, Japan) ───────────────────
  {
    id: 'fukuoka-university',
    slug: 'fukuoka-university',
    nameEn: 'Fukuoka University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Fukuoka',
    established: 1934,
    admissionExams: [
      'Fukuoka University entrance examinations (domestic undergraduate & 10-school graduate tracks; verify active international/Japanese test requirements per faculty bulletin on fukuoka-u.ac.jp)',
    ],
    applicationPlatform:
      'Fukuoka University direct admissions portal (domestic undergraduate & graduate entrance examinations; international student application guidelines per cycle)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.fukuoka-u.ac.jp/english/overview/',
    descriptionEn:
      'Fukuoka University is a private university in Fukuoka, Japan, established in 1934.',
    courses: [],
    instructionNote: {
      text: 'Founded in April 1934 as Fukuoka Higher Commercial School and renamed Fukuoka University in April 1956, the university operates 9 undergraduate faculties (31 departments) and 10 graduate schools (34 programs, Graduate School founded 1965) on its consolidated Nanakuma campus in Fukuoka City; instruction is primarily in Japanese.',
      sourceUrl: 'https://www.fukuoka-u.ac.jp/english/graduate/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Humanities & Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/english/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Economics, Faculty of Commerce & Faculty of Commerce Evening School',
        specialization: 'business',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/english/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/english/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/english/undergraduate/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Medicine, Faculty of Pharmaceutical Sciences & Faculty of Sports and Health Science',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/english/undergraduate/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic undergraduate applicants sit Fukuoka University’s published entrance examination tracks across 9 faculties and 31 departments via its prospective-students portal, while graduate candidates apply to one of 10 graduate schools (34 master’s, doctoral, and professional programs).',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/navigation/prospective_students/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants should consult Fukuoka University’s active cycle admission guidelines on fukuoka-u.ac.jp to verify required Japanese-language proficiency tests, 12-year schooling or degree credentials, examination schedules, and Japanese Student visa Certificate of Eligibility steps.',
        sourceUrl: 'https://www.fukuoka-u.ac.jp/english/overview/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.fukuoka-u.ac.jp/english/overview/',
        label: 'Fukuoka University — Official English Overview',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.fukuoka-u.ac.jp/english/history/',
        label: 'Fukuoka University — Historical Highlights (1934–Present)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.fukuoka-u.ac.jp/english/undergraduate/',
        label: 'Fukuoka University — Nine Undergraduate Faculties',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.fukuoka-u.ac.jp/english/graduate/',
        label: 'Fukuoka University — Ten Graduate Schools (34 Programs)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.fukuoka-u.ac.jp/navigation/prospective_students/',
        label: 'Fukuoka University — Prospective Students & Admissions Portal',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'nakamura-gakuen-university',
    slug: 'nakamura-gakuen-university',
    nameEn: 'Nakamura Gakuen University',
    type: 'private-university',
    category: 'private-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Fukuoka',
    established: 1965,
    admissionExams: [
      'Nakamura Gakuen University entrance examinations (Comprehensive Selection I/II, School Recommendation, General Selection, Transfer/Adult & Graduate Autumn sessions on nakamura-u.ac.jp)',
    ],
    applicationPlatform:
      'Nakamura Gakuen University admissions portal (Comprehensive Selection, School Recommendation, General Selection, Transfer/Adult & Graduate examinations)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd'],
    englishTaught: false,
    websiteUrl: 'https://www.nakamura-u.ac.jp/outline/',
    descriptionEn:
      'Nakamura Gakuen University is a private university in Fukuoka, Japan, established in 1965.',
    courses: [],
    instructionNote: {
      text: 'Located at 5-7-1 Befu in Jonan-ku, Fukuoka City (one minute from Befu Station Exit 1 on the Fukuoka City Subway Nanakuma Line), Nakamura Gakuen University traces its school corporation to December 1953, opened its Junior College in 1957 and four-year university in April 1965, and teaches in Japanese across Nutritional Sciences, Education, and Distribution Science.',
      sourceUrl: 'https://www.nakamura-u.ac.jp/outline/access.html',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Nutritional Sciences (Department of Nutritional Sciences & Department of Food Management)',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.nakamura-u.ac.jp/admission/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Education (Department of Early Childhood and Elementary Education)',
        specialization: 'education',
        sourceUrl: 'https://www.nakamura-u.ac.jp/admission/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Distribution Science (Department of Distribution Science & Junior College Career Tracks)',
        specialization: 'business',
        sourceUrl: 'https://www.nakamura-u.ac.jp/admission/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants enter Nakamura Gakuen University or its Junior College through Comprehensive Selection (Periods I/II), School Recommendation, General Selection, adult/transfer examinations, or Graduate School entrance sessions published on nakamura-u.ac.jp/admission/.',
        sourceUrl: 'https://www.nakamura-u.ac.jp/admission/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants check each cycle’s official entrance guidelines at nakamura-u.ac.jp/admission/ to confirm active Japanese-proficiency requirements, credential authentication, examination dates, and Japanese Student visa Certificate of Eligibility procedures.',
        sourceUrl: 'https://www.nakamura-u.ac.jp/admission/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.nakamura-u.ac.jp/outline/',
        label: 'Nakamura Gakuen University — University Guide & Disclosure Portal',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.nakamura-u.ac.jp/outline/basicinfo/history.html',
        label: 'Nakamura Gakuen University — Institutional History (1953–Present)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.nakamura-u.ac.jp/outline/access.html',
        label: 'Nakamura Gakuen University — Jonan-ku, Fukuoka Campus Access',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.nakamura-u.ac.jp/admission/',
        label: 'Nakamura Gakuen University — Prospective Students & Admissions Portal',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── RUSSIA & CIS (2 -> unlocks Vladivostok, Russia) ───────────────────
  {
    id: 'vladivostok-state-university',
    slug: 'vladivostok-state-university',
    nameEn: 'Vladivostok State University (VVSU)',
    type: 'public-university',
    category: 'public-university',
    region: 'russia',
    country: 'russia',
    city: 'Vladivostok',
    established: 1967,
    admissionExams: [
      'EGE (Russian Unified State Examination for domestic Bachelor’s & Specialist applicants)',
      'TORFL (Russian language testing / Preparatory Faculty route for international applicants)',
    ],
    applicationPlatform:
      'Gosuslugi (domestic Russian state-funded & contract seats) and VVSU Admissions / International Department portal (foreign quota & contract applicants)',
    programLevels: ['associate', 'bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://www.vvsu.ru/sveden/common/',
    descriptionEn:
      'Vladivostok State University (VVSU) is a public university in Vladivostok, Russia, established in 1967.',
    courses: [],
    instructionNote: {
      text: 'Founded on 13 September 1967 as the Far Eastern Technological Institute and located at 41 Gogolya Street in Vladivostok, VVSU enrols approximately 15,000 students from 60 Russian regions and 22 countries across 67 Bachelor’s, 5 Specialist, 20 Master’s, 11 doctoral (aspirantura), and vocational programmes, alongside its Institute of Training of Foreign Citizens.',
      sourceUrl: 'https://www.vvsu.ru/about/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Institute of Information Technologies and Data Analysis',
        specialization: 'computing',
        sourceUrl: 'https://www.vvsu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of International Business, Economics and Management',
        specialization: 'business',
        sourceUrl: 'https://www.vvsu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Law',
        specialization: 'law',
        sourceUrl: 'https://www.vvsu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Pedagogy and Linguistics',
        specialization: 'education',
        sourceUrl: 'https://www.vvsu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Tourism and Creative Industries & Higher School of Film and Television',
        specialization: 'media-communication',
        sourceUrl: 'https://www.vvsu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Russian secondary-school graduates apply online via Gosuslugi or VVSU Admissions with EGE scores (or internal entrance tests where eligible) across 67 Bachelor’s, 5 Specialist, and 20 Master’s programmes plus Secondary Vocational (SPO) colleges.',
        sourceUrl: 'https://www.vvsu.ru/admission/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals apply via the Russian Government federal-budget quota or direct contract admission through VVSU’s International Department, arranging foreign diploma recognition, Preparatory Faculty training via the Institute of Training of Foreign Citizens where needed, and Russian student visa invitations.',
        sourceUrl: 'https://www.vvsu.ru/international_cooperation/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.vvsu.ru/sveden/common/',
        label: 'VVSU — Statutory Institutional Disclosure (Founded 13.09.1967, Vladivostok)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.vvsu.ru/sveden/struct/',
        label: 'VVSU — Statutory Structure of Academic Institutes and Schools',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.vvsu.ru/about/',
        label: 'VVSU — About Vladivostok State University (15,000 Students, 22 Countries)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.vvsu.ru/admission/',
        label: 'VVSU — Admissions Overview (Bachelor’s, Specialist, Master’s & PhD Counts)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.vvsu.ru/international_cooperation/',
        label: 'VVSU — International Cooperation, Foreign Admissions & Preparatory Faculty',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'pacific-state-medical-university',
    slug: 'pacific-state-medical-university',
    nameEn: 'Pacific State Medical University (PSMU)',
    type: 'medical-school',
    category: 'specialist-school',
    control: 'public',
    region: 'russia',
    country: 'russia',
    city: 'Vladivostok',
    established: 1958,
    admissionExams: [
      'EGE (Russian Unified State Examination for domestic Specialist medical seats)',
      'TORFL (Russian proficiency / university entrance examinations for eligible international applicants)',
    ],
    applicationPlatform:
      'Gosuslugi (domestic Russian Ministry of Health budget & contract seats) and PSMU Admissions Commission portal (tgmu.ru)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    websiteUrl: 'https://tgmu.ru/sveden/common/',
    descriptionEn:
      'Pacific State Medical University (PSMU) is a specialist school in Vladivostok, Russia, established in 1958.',
    courses: [],
    instructionNote: {
      text: 'Established on 1 September 1958 at 2 Ostryakova Avenue in Vladivostok under the Ministry of Health of the Russian Federation, Pacific State Medical University delivers accredited Specialist healthcare programmes, clinical residency (ordinatura), Master’s, doctoral (aspirantura), and vocational training integrated with Primorsky Krai clinical hospitals.',
      sourceUrl: 'https://tgmu.ru/sveden/common/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of General Medicine, Institute of Surgery, Institute of Therapy & Clinical Neurology',
        specialization: 'medicine-health',
        sourceUrl: 'https://tgmu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty and Institute of Dentistry, Institute of Pediatrics, Faculty of Public Health & Institute of Preventive Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://tgmu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
      {
        name: 'Institute of Fundamental Foundations and IT in Medicine & Faculty of Residency (Ordinatura) and Master’s Studies',
        specialization: 'computing',
        sourceUrl: 'https://tgmu.ru/sveden/struct/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Russian secondary-school applicants apply via Gosuslugi or PSMU’s admissions commission with EGE scores for federal-budget, targeted-quota, or contract Specialist seats, while medical graduates apply to the Faculty of Residency (Ordinatura) and Master’s Studies.',
        sourceUrl: 'https://tgmu.ru/sveden/education/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International medical applicants verify current Russian Ministry of Health entrance-exam subjects, foreign credential recognition, Russian language requirements, and home-country medical licensing eligibility (such as NMC FMGL rules for Indian applicants) before enrolling at tgmu.ru.',
        sourceUrl: 'https://tgmu.ru/sveden/common/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://tgmu.ru/sveden/common/',
        label: 'Pacific State Medical University — Statutory Institutional Disclosure (Founded 01.09.1958)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://tgmu.ru/sveden/education/',
        label: 'Pacific State Medical University — Accredited Higher & Residency Education Disclosure',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://tgmu.ru/sveden/struct/',
        label: 'Pacific State Medical University — Faculties, Medical Institutes & Clinical Departments',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },

  // ─────────────────── INDIA (2 -> unlocks Lucknow, Uttar Pradesh) ───────────────────
  {
    id: 'iiit-lucknow',
    slug: 'iiit-lucknow',
    nameEn: 'Indian Institute of Information Technology, Lucknow (IIIT Lucknow)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
    established: 2015,
    admissionExams: [
      'JEE Main (B.Tech IT, CS, CSB & CSAI via JoSAA / CSAB central counselling)',
      'GATE (M.Tech Computer Science via CCMT central counselling)',
      'CUET PG (MBA Digital Business registration through CUET-PG)',
    ],
    applicationPlatform:
      'JoSAA / CSAB (B.Tech via JEE Main); CCMT (M.Tech via GATE); CUET-PG & IIIT Lucknow portal (MBA Digital Business, M.Sc. & PhD)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://iiitl.ac.in/index.php/at-a-glance/',
    descriptionEn:
      'Indian Institute of Information Technology, Lucknow (IIIT Lucknow) is an institute of technology in Lucknow, Uttar Pradesh, India, established in 2015.',
    courses: [],
    instructionNote: {
      text: 'Designated an Institute of National Importance by Act of Parliament and set up in Public-Private Partnership (PPP) mode with the Government of India, Government of Uttar Pradesh, and U.P. Electronics Corporation Ltd., IIIT Lucknow admitted its first B.Tech IT batch in 2015–16 at Chak Ganjaria (C.G. City), Lucknow and teaches in English across B.Tech, M.Tech, M.Sc., MBA (Digital Business), and PhD programmes.',
      sourceUrl: 'https://iiitl.ac.in/index.php/at-a-glance/',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Undergraduate B.Tech Programmes (IT, Computer Science, CS & Business, CS & AI)',
        specialization: 'computing',
        sourceUrl: 'https://iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/',
        readOn: '2026-12-13',
      },
      {
        name: 'Postgraduate M.Tech (CS) & M.Sc. (Data Science, AI & ML) Programmes',
        specialization: 'engineering',
        sourceUrl: 'https://iiitl.ac.in/index.php/msc-data-science/',
        readOn: '2026-12-13',
      },
      {
        name: 'Department of Management & Humanities (MBA Digital Business & M.Sc. Economics and Management)',
        specialization: 'business',
        sourceUrl: 'https://iiitl.ac.in/index.php/mbadigital-business/',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Indian B.Tech candidates qualify through JEE Main and lock seats via JoSAA/CSAB, M.Tech (CS) applicants qualify via GATE through CCMT, MBA (Digital Business) candidates register via CUET-PG (50% graduation, Class X & Class XII bar; 5% relaxation for SC/ST/PwD), and M.Sc./PhD applicants follow published brochures and written/personal interview rounds on iiitl.ac.in.',
        sourceUrl: 'https://iiitl.ac.in/index.php/mbadigital-business/',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'Foreign nationals and OCI/PIO applicants should consult IIIT Lucknow’s active admissions notifications on iiitl.ac.in to verify eligible national-level or direct international intake channels and student-visa documentation before registering.',
        sourceUrl: 'https://iiitl.ac.in/index.php/admission/',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://iiitl.ac.in/index.php/at-a-glance/',
        label: 'IIIT Lucknow — At a Glance (Institute of National Importance, PPP Mode, First Batch 2015–16)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://iiitl.ac.in/index.php/admission/',
        label: 'IIIT Lucknow — Admissions Hub (B.Tech, M.Tech, M.Sc., MBA Digital Business & PhD)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/',
        label: 'IIIT Lucknow — B.Tech Admissions via JoSAA / CSAB',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
      {
        url: 'https://iiitl.ac.in/index.php/admission-in-m-tech-through-ccmt/',
        label: 'IIIT Lucknow — M.Tech Admissions via CCMT',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
      {
        url: 'https://iiitl.ac.in/index.php/mbadigital-business/',
        label: 'IIIT Lucknow — MBA (Digital Business) CUET-PG Registration & Eligibility',
        readOn: '2026-12-13',
        section: 'admission-tests',
      },
      {
        url: 'https://iiitl.ac.in/index.php/msc-data-science/',
        label: 'IIIT Lucknow — M.Sc. (Data Science) Programme Overview',
        readOn: '2026-12-13',
      },
      {
        url: 'https://iiitl.ac.in/index.php/phd-advertisement-3/',
        label: 'IIIT Lucknow — PhD Admissions Calendar (January 2027 Cycle)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-13',
  },
  {
    id: 'university-of-lucknow',
    slug: 'university-of-lucknow',
    nameEn: 'University of Lucknow',
    type: 'public-university',
    category: 'public-university',
    region: 'india',
    country: 'india',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
    established: 1920,
    admissionExams: [
      'University of Lucknow Admission Cell entrance tests & merit screening via LURN/LURNS (verify active cycle brochures and any state/national test linkages on lkouniv.ac.in)',
    ],
    applicationPlatform:
      'University of Lucknow Admission Cell via Lucknow University Registration Number (LURN / LURNS), plus separate International and NRI/NRI-Sponsored online application forms',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.lkouniv.ac.in/en/page/university-at-a-glance',
    descriptionEn:
      'University of Lucknow is a public university in Lucknow, Uttar Pradesh, India, established in 1920.',
    courses: [],
    instructionNote: {
      text: 'Established in 1920 under the U.P. State Universities Act and spanning 219.01 acres across its Old and New campuses in Lucknow, the University of Lucknow operates 13 faculties, 51 teaching departments, 16 institutes/centres, 15 undergraduate programmes, and 67 postgraduate programmes enrolling 16,365 campus students with 478 teaching faculty and 556 associated colleges.',
      sourceUrl: 'https://www.lkouniv.ac.in/en/page/university-at-a-glance',
      readOn: '2026-12-13',
    },
    organisation: [
      {
        name: 'Faculty of Arts, Faculty of Fine Arts & Faculty of Education',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/undergraduate-program',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/undergraduate-program',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Commerce & Faculty of Management Studies',
        specialization: 'business',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/postgraduate-program',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/undergraduate-program',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Engineering & Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/postgraduate-program',
        readOn: '2026-12-13',
      },
      {
        name: 'Faculty of Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/dean-admissions',
        readOn: '2026-12-13',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Domestic applicants register through the University of Lucknow Admission Cell using the Lucknow University Registration Number (LURN / LURNS) across Undergraduate, UG Professional (BBA, BCA, BBA Tourism & Hospitality), Postgraduate (including LLM and LLB), PG Management (MBA and MTTM), M.Ed., Engineering & Pharmacy (B.Tech., B.Pharm., MCA, M.Tech. Part-Time), and Ph.D. programmes.',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/dean-admissions',
        readOn: '2026-12-13',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International and NRI/NRI-Sponsored candidates apply via the dedicated International Student Application Form or NRI/NRI-Sponsored Online Application Form listed under the University of Lucknow Admission Cell, verifying credential equivalency and Indian Student Visa rules before arrival.',
        sourceUrl: 'https://www.lkouniv.ac.in/en/page/dean-admissions',
        readOn: '2026-12-13',
      },
    ],
    sources: [
      {
        url: 'https://www.lkouniv.ac.in/en/page/university-at-a-glance',
        label: 'University of Lucknow — University at a Glance (Established 1920, 13 Faculties, 51 Departments)',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.lkouniv.ac.in/en/page/history',
        label: 'University of Lucknow — Tagore Library & 1920 Founding History',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.lkouniv.ac.in/en/page/dean-admissions',
        label: 'University of Lucknow — Admission Cell (LURN, UG/PG/Engineering/PhD, International & NRI Forms)',
        readOn: '2026-12-13',
        section: 'admission-planning',
      },
      {
        url: 'https://www.lkouniv.ac.in/en/page/undergraduate-program',
        label: 'University of Lucknow — Undergraduate Programmes',
        readOn: '2026-12-13',
      },
      {
        url: 'https://www.lkouniv.ac.in/en/page/postgraduate-program',
        label: 'University of Lucknow — Postgraduate Programmes',
        readOn: '2026-12-13',
      },
    ],
    lastVerified: '2026-12-13',
  },
];
