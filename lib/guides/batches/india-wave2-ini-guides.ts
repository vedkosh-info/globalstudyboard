import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 2 — Dedicated Admission Guides for 23 Live-Verified Indian INIs
// (4 IITs, 6 NITs, 4 IIMs, 4 IISERs, 5 AIIMS)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-01.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_WAVE2_INI_GUIDES: Guide[] = [
  // ─────────────────────────── IITs (4) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iit-indore',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Indore: UG, PG & International',
    descriptionEn:
      'Step-by-step admission guide to IIT Indore (Simrol): JEE Advanced & B.Des. UG tracks, GATE/JAM postgraduate degrees, and ISF/ISW/GSW international categories.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Engineering, space science & Mehta Family schools at Simrol',
        bodyEn:
          'Established in 2009 at Simrol near Indore, Madhya Pradesh, Indian Institute of Technology Indore organises academic programmes across ten departments — including Astronomy, Astrophysics and Space Engineering; Computer Science and Engineering; Electrical, Mechanical, Chemical, Civil, and Metallurgical Engineering & Materials Science; Physics, Chemistry, and Mathematics — plus the School of Humanities and Social Sciences, the Mehta Family School of Biosciences and Biomedical Engineering, and the Mehta Family School of Sustainability.',
        sourceUrls: [
          'https://www.iiti.ac.in/about',
          'https://www.iiti.ac.in/academics/departments',
          'https://www.iiti.ac.in/academics/school',
        ],
      },
      {
        headingEn: 'Undergraduate B.Tech., B.Des., B.S. & Dual-Degree entry',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers enter IIT Indore’s four-year B.Tech., four-year B.S., and Dual-Degree programmes by qualifying JEE (Main), securing a rank in JEE (Advanced), and locking choices during JoSAA seat allocation, while four-year Bachelor of Design (B.Des.) seats admit through UCEED.',
        sourceUrls: ['https://www.iiti.ac.in/admissions/ug_admissions'],
      },
      {
        headingEn: 'M.Tech., M.S. (Research), M.Sc., M.A. & Ph.D. selection',
        audience: 'domestic',
        bodyEn:
          'IIT Indore’s postgraduate portal processes applications for two-year and three-year M.Tech. specialisations (such as VLSI Design & Nanoelectronics, Communication & Signal Processing, Power Systems, Advanced Manufacturing, Mechanical Systems Design, and Materials Science), two-year M.S. (Research), two-year M.Sc., two-year M.A., and Ph.D. degrees.\n\nApplicants qualify in GATE (matched via COAP for M.Tech.) or IIT JAM (for M.Sc.), submit IIT Indore’s online form, and attend departmental written tests or interviews where scheduled.',
        sourceUrls: ['https://www.iiti.ac.in/admissions/pg_admissions'],
      },
      {
        headingEn: 'International ISF, ISW & GSW categories and English proof',
        audience: 'international',
        bodyEn:
          'All coursework at IIT Indore is taught in English. Non-Indian nationals apply for full-time UG, PG, Dual-Degree, Ph.D., and exchange tracks with mandatory English proficiency documentation (TOEFL, IELTS, GRE, or home-university medium certification); PG and doctoral foreign applicants enrol under International Self-Finance (ISF), Industry/NGO Sponsorship (ISW), or Government Sponsorship (GSW: ICCR, Study in India, or ASEAN Fellowship). Rules change frequently — verify current visa and fee norms on official portals before acting.',
        sourceUrls: ['https://www.iiti.ac.in/admissions/international_students'],
      },
    ],
    faqs: [
      {
        questionEn: 'What funding categories apply to international PG and Ph.D. students at IIT Indore?',
        answerEn:
          'IIT Indore classifies non-Indian postgraduate and doctoral entrants under ISF (International Self-Finance), ISW (Industry or NGO Sponsored), and GSW (ICCR, Study in India, ASEAN, or foreign government scholarships).',
        sourceUrls: ['https://www.iiti.ac.in/admissions/international_students'],
      },
      {
        questionEn: 'Which four-year undergraduate degrees are listed on IIT Indore’s UG portal?',
        answerEn:
          'IIT Indore lists four-year B.Tech., B.Des., and B.S. degrees along with Dual-Degree provisions.',
        sourceUrls: ['https://www.iiti.ac.in/admissions/ug_admissions'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'uceed', 'gate', 'iit-jam', 'ielts', 'toefl', 'gre'],
    relatedCollegeSlugs: ['iit-indore', 'iit-bombay', 'iiser-bhopal'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-bombay',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'The Institute — IIT Indore', url: 'https://www.iiti.ac.in/about' },
      { label: 'Academic Departments — IIT Indore', url: 'https://www.iiti.ac.in/academics/departments' },
      { label: 'Interdisciplinary Schools — IIT Indore', url: 'https://www.iiti.ac.in/academics/school' },
      { label: 'Undergraduate Admissions — IIT Indore', url: 'https://www.iiti.ac.in/admissions/ug_admissions' },
      { label: 'Post Graduate Admissions — IIT Indore', url: 'https://www.iiti.ac.in/admissions/pg_admissions' },
      { label: 'International Students Admissions — IIT Indore', url: 'https://www.iiti.ac.in/admissions/international_students' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIT Indore admission', 'IIT Indore Simrol BTech BDes', 'IIT Indore ISF GSW international', 'IIT Indore MTech COAP'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iit-bhubaneswar',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Bhubaneswar: JEE, ITEP & PG',
    descriptionEn:
      'Complete guide to IIT Bhubaneswar (Argul): JEE Advanced B.Tech. & Dual Degree, four-year ITEP B.Sc.-B.Ed., GATE/JAM/MS(R) intakes, and Study in India.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Seven interdisciplinary schools on the Argul campus',
        bodyEn:
          'Founded in 2008 in Odisha, Indian Institute of Technology Bhubaneswar structures teaching and research across seven schools: Basic Sciences (SBS); Earth, Ocean and Climate Sciences (SEOCS); Electrical and Computer Sciences (SECS); Infrastructure (SIF); Mechanical Sciences (SMS); Minerals, Metallurgical and Materials Engineering (SMMME); and Humanities, Social Sciences and Management (SHSSM).',
        sourceUrls: [
          'https://www.iitbbs.ac.in/index.php/home/about/',
          'https://www.iitbbs.ac.in/index.php/home/academics/',
        ],
      },
      {
        headingEn: 'JoSAA B.Tech./Dual Degree and four-year ITEP (B.Sc.-B.Ed.)',
        audience: 'domestic',
        bodyEn:
          'Four-year B.Tech. and five-year Dual-Degree seats are allotted through JoSAA using JEE (Advanced) ranks. Alongside engineering, IIT Bhubaneswar runs the four-year Integrated Teacher Education Programme (B.Sc.-B.Ed. ITEP), admitting NCET-qualified candidates through IIT Bhubaneswar’s dedicated ITEP Admissions Portal (including institute spot rounds when vacancies remain).',
        sourceUrls: ['https://www.iitbbs.ac.in/index.php/home/academics/admission/'],
      },
      {
        headingEn: 'M.Tech., Blended M.Tech., M.Sc., M.S.(R) & multi-window Ph.D.',
        audience: 'domestic',
        bodyEn:
          'Regular M.Tech. admissions combine GATE scores with COAP registration and institute spot rounds, while working professionals can apply to blended-mode M.Tech. tracks (such as Advanced Maintenance Technology and Systems Engineering). Joint M.Sc.-Ph.D. / M.Sc. seats use IIT JAM via JOAPS, M.S. by Research runs autumn and spring tests/interviews, and Ph.D. applications are processed through multiple rolling windows each year (including Visvesvaraya Ph.D. fellowships).',
        sourceUrls: ['https://www.iitbbs.ac.in/index.php/home/academics/admission/'],
      },
      {
        headingEn: 'Study in India, ASEAN Fellowships & foreign-national entry',
        audience: 'international',
        bodyEn:
          'Foreign nationals apply to IIT Bhubaneswar undergraduate, M.Tech., and doctoral programmes via the JEE (Advanced) foreign channel, the Study in India (SII) portal, or the ASEAN Ph.D. Fellowship Program. Rules change frequently — verify current eligibility and Indian Student Visa formalities on official portals before acting.',
        sourceUrls: ['https://www.iitbbs.ac.in/index.php/home/academics/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does IIT Bhubaneswar admit students to its B.Sc.-B.Ed. (ITEP) degree?',
        answerEn:
          'ITEP candidates qualify in the National Common Entrance Test (NCET) and submit separate applications on IIT Bhubaneswar’s ITEP Admissions Portal.',
        sourceUrls: ['https://www.iitbbs.ac.in/index.php/home/academics/admission/'],
      },
      {
        questionEn: 'How often does IIT Bhubaneswar conduct Ph.D. and M.S. by Research admissions?',
        answerEn:
          'IIT Bhubaneswar advertises round-the-year Ph.D. admission windows (Windows 1–3) alongside Autumn and Spring M.S. by Research selection rounds.',
        sourceUrls: ['https://www.iitbbs.ac.in/index.php/home/academics/admission/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['iit-bhubaneswar', 'iit-kharagpur', 'niser-bhubaneswar'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-kharagpur',
      'how-to-get-admission-in-niser-bhubaneswar',
    ],
    sources: [
      { label: 'About IIT Bhubaneswar — Indian Institute of Technology Bhubaneswar', url: 'https://www.iitbbs.ac.in/index.php/home/about/' },
      { label: 'Academics & Schools — IIT Bhubaneswar', url: 'https://www.iitbbs.ac.in/index.php/home/academics/' },
      { label: 'Admissions Notices (UG, ITEP, M.Tech, MS(R), Ph.D. & SII) — IIT Bhubaneswar', url: 'https://www.iitbbs.ac.in/index.php/home/academics/admission/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIT Bhubaneswar admission', 'IIT Bhubaneswar ITEP BSc BEd', 'IIT Bhubaneswar MS by Research', 'IIT Bhubaneswar Argul'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iit-patna',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIT Patna: Bihta UG, Dual & PG',
    descriptionEn:
      'How to enter IIT Patna at Bihta: JoSAA B.Tech., B.S. & integrated B.Tech.-MBA / M.Tech. dual tracks, GATE/JAM postgraduate entry, and foreign admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ten engineering, science & humanities departments at Bihta',
        bodyEn:
          'Established by an Act of Parliament in August 2008 and operating from its residential campus at Bihta near Patna, Bihar, IIT Patna houses ten departments: Computer Science & Engineering, Electrical, Mechanical, Chemical & Biochemical, Civil & Environmental, Materials Science & Engineering, Physics, Chemistry, Mathematics, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iitp.ac.in/about',
          'https://www.iitp.ac.in/about/history',
        ],
      },
      {
        headingEn: 'JoSAA undergraduate tracks: B.Tech., B.S. and Dual Degrees',
        audience: 'domestic',
        bodyEn:
          'Undergraduate seats at IIT Patna — spanning four-year B.Tech., four-year B.S., and five-year integrated Dual Degrees (including B.Tech.-M.Tech., B.Tech.-MBA, and B.S.-MBA combinations) — are filled strictly on JEE (Advanced) All-India Ranks through JoSAA online counselling.',
        sourceUrls: ['https://www.iitp.ac.in/admissions'],
      },
      {
        headingEn: 'M.Tech., M.Sc. & Autumn/Spring doctoral admissions',
        audience: 'domestic',
        bodyEn:
          'Two-year M.Tech. candidates apply with valid GATE scores via COAP and IIT Patna’s application portal (alongside specialised AI tracks linked with the Visleshan I-Hub Foundation where advertised), while two-year M.Sc. seats use IIT JAM.\n\nDoctoral (Ph.D.) and Post-Doctoral Fellowship intakes run in Autumn (July) and Spring (January) semesters, including seats under the MeitY Visvesvaraya Ph.D. Scheme.',
        sourceUrls: ['https://www.iitp.ac.in/admissions'],
      },
      {
        headingEn: 'Overseas undergraduate & research pathways',
        audience: 'international',
        bodyEn:
          'Non-citizen undergraduate candidates register directly through the JEE (Advanced) foreign-national portal, while international postgraduate and doctoral candidates apply via ICCR scholarships, Study in India, or IIT Patna’s admissions notices. Rules change frequently — verify visa and eligibility rules on official government and institute portals before acting.',
        sourceUrls: ['https://www.iitp.ac.in/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Patna offer five-year management dual degrees through JEE Advanced?',
        answerEn:
          'Yes. Alongside B.Tech., B.S., and B.Tech.-M.Tech. tracks, IIT Patna’s JoSAA intake includes five-year integrated B.Tech.-MBA and B.S.-MBA dual-degree options.',
        sourceUrls: ['https://www.iitp.ac.in/admissions'],
      },
      {
        questionEn: 'When does IIT Patna hold Ph.D. admission cycles?',
        answerEn:
          'IIT Patna conducts Ph.D. selection twice annually for the Autumn (July) and Spring (January) semesters.',
        sourceUrls: ['https://www.iitp.ac.in/admissions'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['iit-patna', 'nit-patna', 'iit-ism-dhanbad'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-ism-dhanbad',
      'iccr-scholarships-a2a-portal-guide',
    ],
    sources: [
      { label: 'About IIT Patna & Ten Departments — IIT Patna', url: 'https://www.iitp.ac.in/about' },
      { label: 'History of IIT Patna — Indian Institute of Technology Patna', url: 'https://www.iitp.ac.in/about/history' },
      { label: 'Admissions (UG, M.Sc., M.Tech. & Ph.D.) — IIT Patna', url: 'https://www.iitp.ac.in/admissions' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIT Patna admission', 'IIT Patna Bihta BTech MBA dual degree', 'IIT Patna MTech GATE', 'IIT Patna PhD'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iit-mandi',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIT Mandi Admission Guide: B.Tech., IMBA & PG Research',
    descriptionEn:
      'Step-by-step guide to IIT Mandi in Kamand: JEE Advanced B.Tech. & Bio-Engineering Dual Degree, five-year IMBA, GATE COAP M.Tech., M.Tech.(R), MBA & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Nine interdisciplinary schools in the Kamand valley',
        bodyEn:
          'Situated in the Kamand valley of Mandi district, Himachal Pradesh, IIT Mandi organises faculties into Schools rather than traditional silos — covering Computing & Electrical Engineering, Mechanical & Materials Engineering, Civil & Environmental Engineering, Biosciences & Bioengineering, Chemical Sciences, Physical Sciences, Mathematical & Statistical Sciences, Management, and Humanities & Social Sciences, complemented by its project-based Interactive Socio-Technical Practicum (ISTP).',
        sourceUrls: [
          'https://iitmandi.ac.in/institute/about',
          'https://iitmandi.ac.in/schools/SCS',
        ],
      },
      {
        headingEn: 'B.Tech. specialisations, Bio-Engineering Dual Degree & IMBA',
        audience: 'domestic',
        bodyEn:
          'JEE (Advanced) qualifiers apply via JoSAA for IIT Mandi’s four-year B.Tech. branches — CSE, Data Science & Engineering, Electrical, Microelectronics & VLSI, Mechanical, Civil, Materials Science, Engineering Physics, and General Engineering — as well as the five-year B.Tech.-M.Tech. Dual Degree in Bio-Engineering.\n\nIn addition, IIT Mandi’s School of Management offers a five-year Integrated MBA (IMBA) after Class 12 under its dedicated undergraduate admission notification.',
        sourceUrls: ['https://iitmandi.ac.in/admissions/ugprograms'],
      },
      {
        headingEn: 'M.Tech. (COAP), M.Tech. (Research), M.Sc., M.A., MBA & Ph.D.',
        audience: 'domestic',
        bodyEn:
          'M.Tech. applicants register their COAP ID on IIT Mandi’s PG portal using GATE scores. Research-oriented graduates apply to school-specific calls for M.Tech. (by Research), M.S. (Research) in Management, PG+Ph.D. Dual Degrees, and full-time/part-time Ph.D. seats, while M.Sc. entrants qualify via IIT JAM and two-year MBA candidates apply with CAT scores.',
        sourceUrls: ['https://iitmandi.ac.in/admissions/pg-admissions'],
      },
      {
        headingEn: 'Foreign-national JEE (Advanced) and International Relations calls',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates use the JEE (Advanced) foreign-national channel, and overseas Master’s or doctoral candidates respond to IIT Mandi International Relations / PG portal calls. Rules change frequently — verify current eligibility and Indian Student Visa procedures on official portals before acting.',
        sourceUrls: ['https://iitmandi.ac.in/admissions/pg-admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which newer interdisciplinary B.Tech. branches are offered at IIT Mandi?',
        answerEn:
          'Alongside core engineering branches, IIT Mandi’s UG page lists Data Science & Engineering, Engineering Physics, Microelectronics & VLSI, Materials Science & Engineering, General Engineering, and a Bio-Engineering B.Tech.-M.Tech. Dual Degree.',
        sourceUrls: ['https://iitmandi.ac.in/admissions/ugprograms'],
      },
      {
        questionEn: 'Does IIT Mandi offer an integrated management degree after Class 12?',
        answerEn:
          'Yes. IIT Mandi lists a five-year Integrated MBA (IMBA) under its undergraduate programmes alongside its two-year postgraduate MBA.',
        sourceUrls: ['https://iitmandi.ac.in/admissions/ugprograms'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['iit-mandi', 'iit-roorkee', 'iim-sirmaur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-roorkee',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'About IIT Mandi — Indian Institute of Technology Mandi', url: 'https://iitmandi.ac.in/institute/about' },
      { label: 'Undergraduate Programmes & IMBA — IIT Mandi', url: 'https://iitmandi.ac.in/admissions/ugprograms' },
      { label: 'PG & Research Admissions — IIT Mandi', url: 'https://iitmandi.ac.in/admissions/pg-admissions' },
      { label: 'Academic Schools — IIT Mandi', url: 'https://iitmandi.ac.in/schools/SCS' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIT Mandi admission', 'IIT Mandi Kamand BTech', 'IIT Mandi IMBA', 'IIT Mandi MTech Research'],
    tags: ['jee', 'university-specific-admissions'],
  },

  // ─────────────────────────── NITs (6) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-nit-calicut',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Calicut Admission Guide: JoSAA, ITEP, PG & DASA',
    descriptionEn:
      'Step-by-step guide to NIT Calicut in Kozhikode: JEE Main B.Tech. & B.Arch., ITEP B.Sc.-B.Ed., CCMT/CCMN/CAT postgraduate routes, and DASA/CIWG/SII seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Fifteen departments at Chathamangalam, Kozhikode',
        bodyEn:
          'Founded in 1961 as Calicut Regional Engineering College in the foothills of the Western Ghats near Kozhikode, Kerala, NIT Calicut spans 15 departments — including Architecture & Planning, Bioscience & Engineering, Materials Science, Management Studies, Education, basic sciences, humanities, and core engineering disciplines.',
        sourceUrls: [
          'https://nitc.ac.in/about-us',
          'https://nitc.ac.in/departments',
        ],
      },
      {
        headingEn: 'B.Tech., B.Arch. & ITEP (B.Sc.-B.Ed.) domestic undergraduate seats',
        audience: 'domestic',
        bodyEn:
          'Domestic seats in four-year B.Tech. (JEE Main Paper 1) and five-year B.Arch. (JEE Main Paper 2A) follow Home-State Kerala and Other-State quotas through JoSAA and CSAB Special Rounds. NIT Calicut’s Department of Education also admits undergraduates into its four-year Integrated Teacher Education Programme (B.Sc.-B.Ed.).',
        sourceUrls: ['https://nitc.ac.in/admissions-ug'],
      },
      {
        headingEn: 'CCMT M.Tech./M.Plan., CCMN M.Sc., CAT MBA & doctoral intakes',
        audience: 'domestic',
        bodyEn:
          'Regular M.Tech. and Master of Planning (M.Plan.) seats allocate GATE qualifiers through CCMT; two-year M.Sc. seats in Physics, Chemistry, and Mathematics run via IIT JAM and CCMN; full-time MBA admissions shortlist CAT candidates; and Ph.D. scholars are selected in Monsoon and Winter cycles.',
        sourceUrls: ['https://nitc.ac.in/admissions-pg-programmes'],
      },
      {
        headingEn: 'DASA, CIWG, ICCR, Study in India & Nepali Scholarship routes',
        audience: 'international',
        bodyEn:
          'Supernumerary undergraduate seats for foreign nationals, OCI/PIO cardholders, NRIs, and Children of Indian Workers in Gulf Countries (CIWG) run through Direct Admission of Students Abroad (DASA), while international postgraduate applicants enter via DASA, ICCR, Study in India (SII), or the Nepali Scholarship Scheme. Rules change frequently — verify current DASA/SII brochures and Student Visa rules before acting.',
        sourceUrls: [
          'https://nitc.ac.in/admissions-ug',
          'https://nitc.ac.in/admissions-pg-programmes',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which counselling portals fill M.Tech., M.Plan., and M.Sc. seats at NIT Calicut?',
        answerEn:
          'GATE-based M.Tech. and M.Plan. seats use CCMT, whereas JAM-based M.Sc. seats use CCMN.',
        sourceUrls: ['https://nitc.ac.in/admissions-pg-programmes'],
      },
      {
        questionEn: 'What international scholarship schemes are listed for NIT Calicut PG study?',
        answerEn:
          'NIT Calicut lists DASA, ICCR scholarships, Study in India (SII), and the Nepali Scholarship Scheme on its PG admissions page.',
        sourceUrls: ['https://nitc.ac.in/admissions-pg-programmes'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['nit-calicut', 'nit-trichy', 'nit-surathkal'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nit-trichy',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About NITC — National Institute of Technology Calicut', url: 'https://nitc.ac.in/about-us' },
      { label: 'Academic Departments — NIT Calicut', url: 'https://nitc.ac.in/departments' },
      { label: 'Undergraduate Admissions (JoSAA, CSAB, ITEP & DASA) — NIT Calicut', url: 'https://nitc.ac.in/admissions-ug' },
      { label: 'Postgraduate Admissions (CCMT, CCMN, MBA & International) — NIT Calicut', url: 'https://nitc.ac.in/admissions-pg-programmes' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NIT Calicut admission', 'NITC Kozhikode BArch BTech', 'NIT Calicut DASA CIWG', 'NIT Calicut MPlan CCMT'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-mnnit-allahabad',
    category: 'admissions',
    region: 'india',
    titleEn: 'MNNIT Allahabad Admission Guide: B.Tech., MCA, MBA & PG',
    descriptionEn:
      'Applying to MNNIT Allahabad in Prayagraj: Teliarganj B.Tech. entry, MCA in CSE, M.Sc. Mathematics & Scientific Computing, QIP/Part-Time M.Tech. & MBA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Teliarganj campus faculties, Applied Mechanics & GIS Cell',
        bodyEn:
          'Originating in 1961 at Teliarganj in Prayagraj, Uttar Pradesh, Motilal Nehru National Institute of Technology Allahabad combines Applied Mechanics, Biotechnology, a dedicated Geoinformatics (GIS) Cell, and the School of Management Studies alongside computing, electronics, power, chemical, civil, mechanical, and natural-science units.',
        sourceUrls: [
          'https://www.mnnit.ac.in/institute/about-us',
          'https://www.mnnit.ac.in/academic/ug-program',
        ],
      },
      {
        headingEn: 'Prayagraj undergraduate B.Tech. intake via JEE (Main)',
        audience: 'domestic',
        bodyEn:
          'School-leavers seeking a four-year Bachelor of Technology at MNNIT Allahabad qualify in NTA JEE (Main) Paper 1 and bid for Uttar Pradesh Home-State or All-India seats during joint national seat-allocation rounds.',
        sourceUrls: ['https://www.mnnit.ac.in/academic/ug-program'],
      },
      {
        headingEn: 'MCA, Scientific Computing M.Sc., Part-Time/QIP M.Tech. & MBA',
        audience: 'domestic',
        bodyEn:
          'MNNIT’s graduate slate stands out for its Master of Computer Applications (MCA) under CSE, its M.Sc. in Mathematics and Scientific Computing, and flexible ordinances covering regular GATE-funded M.Tech., Quality Improvement Programme (QIP), sponsored, and M.Tech. Part-Time tracks, plus both full-time and part-time MBA cohorts and doctoral fellowships.',
        sourceUrls: ['https://www.mnnit.ac.in/academic/pg-program'],
      },
      {
        headingEn: 'Non-resident and foreign passport holder applications',
        audience: 'international',
        bodyEn:
          'Overseas passport holders and NRI/OCI applicants pursue supernumerary undergraduate or graduate admission under Government of India schemes (such as DASA and cultural-exchange fellowships) published on MNNIT’s academic notices. Rules change frequently — check current scheme circulars and FRRO/visa stipulations before acting.',
        sourceUrls: ['https://www.mnnit.ac.in/academic/ug-program'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialised M.Sc. and computer application degrees does MNNIT Allahabad offer?',
        answerEn:
          'MNNIT Allahabad’s PG programme list features an MCA in the Department of Computer Science & Engineering and an M.Sc. in Mathematics and Scientific Computing.',
        sourceUrls: ['https://www.mnnit.ac.in/academic/pg-program'],
      },
      {
        questionEn: 'Does MNNIT Allahabad offer part-time M.Tech. and MBA options?',
        answerEn:
          'Yes. Alongside regular full-time intakes, MNNIT Allahabad publishes M.Tech. Part-Time and MBA Part-Time ordinances on its academic portal.',
        sourceUrls: ['https://www.mnnit.ac.in/academic/pg-program'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['mnnit-allahabad', 'iiit-allahabad', 'iit-bhu-varanasi'],
    relatedGuideSlugs: [
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'ccmn-msc-counselling-through-iit-jam-explained',
    ],
    sources: [
      { label: 'About Us (est. 1961) — MNNIT Allahabad', url: 'https://www.mnnit.ac.in/institute/about-us' },
      { label: 'UG Programme & Departments — MNNIT Allahabad', url: 'https://www.mnnit.ac.in/academic/ug-program' },
      { label: 'PG Programme (M.Tech, MCA, M.Sc. & MBA) — MNNIT Allahabad', url: 'https://www.mnnit.ac.in/academic/pg-program' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['MNNIT Allahabad admission', 'MNNIT Prayagraj BTech MCA', 'MNNIT MSc Mathematics Scientific Computing', 'MNNIT QIP MTech'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-mnit-jaipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'MNIT Jaipur Admission Guide: B.Tech., B.Arch. & AI/PG',
    descriptionEn:
      'Step-by-step guide to MNIT Jaipur on JLN Marg: B.Tech. (including AI & Data Engineering) and B.Arch., Senate M.Tech.-to-Ph.D. pathway, M.Plan., M.Sc. & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'JLN Marg campus, AI & Data Engineering, and disaster/energy centres',
        bodyEn:
          'Situated on Jawaharlal Nehru Marg in Jaipur since 1963, Malaviya National Institute of Technology Jaipur houses Artificial Intelligence & Data Engineering, Architecture & Planning, Metallurgical & Materials Engineering, Management Studies, core engineering and science faculties, the Centre for Energy & Environment, the Materials Research Centre, and the National Centre for Disaster Mitigation & Management (NCDMM).',
        sourceUrls: [
          'https://mnit.ac.in/about_us/about_mnit.php',
          'https://mnit.ac.in/academics/UG.php',
        ],
      },
      {
        headingEn: 'Rajasthan & All-India seats in B.Tech. and B.Arch.',
        audience: 'domestic',
        bodyEn:
          'Prospective undergraduates use JEE (Main) Paper 1 for four-year B.Tech. disciplines and Paper 2A for five-year B.Arch., participating in JoSAA rounds and CSAB vacancy rounds with dedicated MNIT Jaipur helpline support.',
        sourceUrls: ['https://mnit.ac.in/students/admissions.php'],
      },
      {
        headingEn: 'M.Tech./M.Plan. Senate Ph.D. fast-track, CCMN M.Sc. & MBA',
        audience: 'domestic',
        bodyEn:
          'Graduate engineers and planners enter M.Tech. and M.Plan. programmes via CCMT; under a scheme approved by the 50th MNIT Senate, qualifying M.Tech./M.Plan. students may apply for direct transition into the Ph.D. programme after Semester 2. Physics, Chemistry, and Mathematics M.Sc. seats run on JAM scores via CCMN, while the Department of Management Studies conducts MBA selection.',
        sourceUrls: [
          'https://mnit.ac.in/students/admissions.php',
          'https://mnit.ac.in/academics/PG.php',
        ],
      },
      {
        headingEn: 'DASA admission for foreign and diaspora applicants',
        audience: 'international',
        bodyEn:
          'MNIT Jaipur’s Student Admissions page directs foreign nationals and eligible diaspora candidates for both UG and PG study to Direct Admission of Students Abroad (**dasanit.org**). Rules change frequently — verify current DASA eligibility and Indian Student Visa formalities before acting.',
        sourceUrls: ['https://mnit.ac.in/students/admissions.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can M.Tech. or M.Plan. students at MNIT Jaipur move directly into a Ph.D.?',
        answerEn:
          'MNIT Jaipur’s admissions page notes a 50th-Senate scheme enabling eligible admitted M.Tech./M.Plan. students to apply for direct entry into the Ph.D. programme after their second semester.',
        sourceUrls: ['https://mnit.ac.in/students/admissions.php'],
      },
      {
        questionEn: 'How are M.Sc. seats in Physics, Chemistry, and Mathematics allotted at MNIT Jaipur?',
        answerEn:
          'All three two-year M.Sc. programmes admit candidates on IIT JAM scores through the centralised CCMN counselling portal.',
        sourceUrls: ['https://mnit.ac.in/students/admissions.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat', 'sat'],
    relatedCollegeSlugs: ['mnit-jaipur', 'iihmr-university-jaipur', 'manipal-university-jaipur', 'iit-jodhpur'],
    relatedGuideSlugs: [
      'iihmr-university-jaipur-admission-guide',
      'manipal-university-jaipur-admission-guide',
      'csab-special-rounds-explained',
      'ccmn-msc-counselling-through-iit-jam-explained',
    ],
    sources: [
      { label: 'About MNIT (est. 1963) — Malaviya National Institute of Technology Jaipur', url: 'https://mnit.ac.in/about_us/about_mnit.php' },
      { label: 'UG Regulations & Academics — MNIT Jaipur', url: 'https://mnit.ac.in/academics/UG.php' },
      { label: 'PG Regulations & Academics — MNIT Jaipur', url: 'https://mnit.ac.in/academics/PG.php' },
      { label: 'Admission Procedure (JoSAA, CSAB, CCMT, CCMN & DASA) — MNIT Jaipur', url: 'https://mnit.ac.in/students/admissions.php' },
    ],
    lastVerified: '2026-12-01',
    contentUpdated: '2026-12-07',
    keywords: ['MNIT Jaipur admission', 'MNIT Jaipur BArch BTech', 'MNIT Jaipur AI Data Engineering', 'MNIT Jaipur DASA'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nit-jalandhar',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Jalandhar Admission Guide: B.Tech., ITEP & PG',
    descriptionEn:
      'Complete admission guide to Dr B R Ambedkar NIT Jalandhar: JoSAA/CSAB B.Tech., Integrated B.Sc.-B.Ed., CCMT vs Self-Sponsored M.Tech., M.Sc., MBA & SII.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Punjab NIT campus and four-step ERP reporting workflow',
        bodyEn:
          'Established in 1987 in Jalandhar, Punjab and governed under the NIT Act 2007, Dr B R Ambedkar National Institute of Technology Jalandhar (NITJ) runs a standardised four-stage onboarding flow across its degrees: national counselling or institute selection, online/physical document verification and fee payment, NITJ ERP & roll-number issuance, and orientation.',
        sourceUrls: [
          'https://www.nitj.ac.in/admin/index.html',
          'https://www.nitj.ac.in/admissions/index.html',
        ],
      },
      {
        headingEn: 'JoSAA/CSAB B.Tech. and Integrated B.Sc.-B.Ed. admissions',
        audience: 'domestic',
        bodyEn:
          'Domestic four-year B.Tech. entrants qualify in JEE (Main) and participate in JoSAA rounds followed by CSAB Special Rounds under Punjab Home-State and Other-State quotas. NIT Jalandhar also admits undergraduates into its four-year Integrated B.Sc.-B.Ed. teacher-education programme.',
        sourceUrls: ['https://www.nitj.ac.in/admissions/index.html'],
      },
      {
        headingEn: 'CCMT vs Self-Sponsored M.Tech., CCMN M.Sc., MBA & Ph.D.',
        audience: 'domestic',
        bodyEn:
          'NIT Jalandhar operates two distinct M.Tech. channels: regular GATE-stipendiary seats allotted centrally via CCMT, and M.Tech. (Self-Sponsored) seats filled through an online institute application and departmental entrance test/interview. Two-year M.Sc. seats use IIT JAM via CCMN, while MBA and Ph.D. candidates apply directly to NITJ notices.',
        sourceUrls: ['https://www.nitj.ac.in/admissions/index.html'],
      },
      {
        headingEn: 'DASA, ICCR and Study in India (SII) international routes',
        audience: 'international',
        bodyEn:
          'NIT Jalandhar’s International Students workflow accepts undergraduate applications through DASA, ICCR, and Study in India (SII), and postgraduate applications through ICCR and SII. Rules change frequently — verify current SII/DASA timelines and Indian Student Visa requirements on official portals before acting.',
        sourceUrls: ['https://www.nitj.ac.in/admissions/index.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-CCMT candidates apply for M.Tech. at NIT Jalandhar?',
        answerEn:
          'Yes. Alongside GATE/CCMT seats, NIT Jalandhar conducts a separate M.Tech. (Self-Sponsored) admission track using an online form and institute entrance test/interview.',
        sourceUrls: ['https://www.nitj.ac.in/admissions/index.html'],
      },
      {
        questionEn: 'Which international portals connect to NIT Jalandhar?',
        answerEn:
          'Undergraduate international applicants can use DASA, ICCR, or Study in India, while postgraduate international applicants use ICCR or Study in India.',
        sourceUrls: ['https://www.nitj.ac.in/admissions/index.html'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['nit-jalandhar', 'pec-chandigarh', 'iim-amritsar'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-pec-chandigarh',
      'iccr-scholarships-a2a-portal-guide',
    ],
    sources: [
      { label: 'About NIT Jalandhar (est. 1987) — Dr B R Ambedkar NIT Jalandhar', url: 'https://www.nitj.ac.in/admin/index.html' },
      { label: 'Admissions Portal (UG, B.Sc.-B.Ed., M.Tech., M.Sc., MBA & International) — NIT Jalandhar', url: 'https://www.nitj.ac.in/admissions/index.html' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NIT Jalandhar admission', 'NITJ Self Sponsored MTech', 'NIT Jalandhar BSc BEd', 'NIT Jalandhar Study in India'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-patna',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Patna Admission Guide: B.Tech., B.Arch., MURP & PG',
    descriptionEn:
      'Step-by-step guide to NIT Patna: Mechatronics, Math & Computing, B.Arch. and B.Tech. entry, plus MURP Urban Planning, M.Arch., M.Tech. and overseas seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ganga riverfront heritage, Mechatronics & Architecture faculties',
        bodyEn:
          'Designated as National Institute of Technology Patna in January 2004 from the century-old Bihar College of Engineering, NIT Patna organises 11 departments featuring Mechatronics and Automation Engineering, Mathematics and Computing Technology, Applied Physics and Materials Engineering, Chemical Science and Technology, and Architecture and Planning alongside traditional engineering branches.',
        sourceUrls: [
          'https://www.nitp.ac.in/Institute?tab=about',
          'https://www.nitp.ac.in/Department',
          'https://www.nitp.ac.in/Department/Archi',
        ],
      },
      {
        headingEn: 'Bihar Home-State & All-India seats for B.Tech. and B.Arch.',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers enter NIT Patna’s four-year B.Tech. specializations via JEE (Main) Paper 1 and its five-year Bachelor of Architecture (B.Arch.) studio curriculum via JEE (Main) Paper 2A during JoSAA and CSAB seat-allotment rounds.',
        sourceUrls: ['https://www.nitp.ac.in/Academic/Admission'],
      },
      {
        headingEn: 'Urban & Regional Planning (MURP), M.Arch., M.Tech. & doctoral study',
        audience: 'domestic',
        bodyEn:
          'At the master’s level, NIT Patna awards Master of Urban and Regional Planning (MURP), Master of Architecture (M.Arch.), and departmental M.Tech. degrees through GATE/CCMT, science master’s tracks where notified, and doctoral fellowships managed by its Academic Section.',
        sourceUrls: ['https://www.nitp.ac.in/Academic/Admission'],
      },
      {
        headingEn: 'International & NRI enrolment options at NIT Patna',
        audience: 'international',
        bodyEn:
          'Non-resident and foreign candidates apply via the DASA scheme or the Study in India portal linked in NIT Patna’s header navigation. Rules change frequently — check current seat tables and visa documentation on official sources before acting.',
        sourceUrls: ['https://www.nitp.ac.in/Institute?tab=about'],
      },
    ],
    faqs: [
      {
        questionEn: 'What architecture and planning degrees are offered at NIT Patna?',
        answerEn:
          'NIT Patna’s Department of Architecture and Planning offers the five-year B.Arch. (via JEE Main Paper 2A) alongside postgraduate M.Arch. and MURP programmes (via GATE/CCMT).',
        sourceUrls: [
          'https://www.nitp.ac.in/Department/Archi',
          'https://www.nitp.ac.in/Academic/Admission',
        ],
      },
      {
        questionEn: 'Does NIT Patna have dedicated Mechatronics and Mathematics & Computing departments?',
        answerEn:
          'Yes. Both Mechatronics & Automation Engineering and Mathematics & Computing Technology operate as full academic departments at NIT Patna.',
        sourceUrls: ['https://www.nitp.ac.in/Department'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['nit-patna', 'iit-patna', 'nit-rourkela'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nit-rourkela',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About Institute — National Institute of Technology Patna', url: 'https://www.nitp.ac.in/Institute?tab=about' },
      { label: 'Academic Departments — NIT Patna', url: 'https://www.nitp.ac.in/Department' },
      { label: 'Department of Architecture & Planning — NIT Patna', url: 'https://www.nitp.ac.in/Department/Archi' },
      { label: 'Admissions — National Institute of Technology Patna', url: 'https://www.nitp.ac.in/Academic/Admission' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NIT Patna admission', 'NIT Patna BArch MURP', 'NIT Patna Mechatronics', 'NIT Patna JoSAA CSAB'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-andhra-pradesh',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Andhra Pradesh Admission Guide: Tadepalligudem UG & PG',
    descriptionEn:
      'Applying to NIT Andhra Pradesh in Tadepalligudem: eight B.Tech. disciplines, M.S. (by Research), Full-Time/Part-Time/Project Ph.D. sessions, M.Tech. & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'West Godavari greenfield campus in Tadepalligudem (2015)',
        bodyEn:
          'Launched in 2015 in Tadepalligudem, West Godavari district, NIT Andhra Pradesh runs eight B.Tech.-granting departments (Biotechnology, Chemical, Civil, CSE, Electrical & Electronics, Electronics & Communication, Mechanical, and Metallurgical & Materials) backed by its School of Sciences and School of Humanities and Management.',
        sourceUrls: [
          'https://nitandhra.ac.in/dept/cse/',
          'https://nitandhra.ac.in/main/',
        ],
      },
      {
        headingEn: 'Undergraduate B.Tech. counselling & Andhra Pradesh state pool',
        audience: 'domestic',
        bodyEn:
          'Half of NIT Andhra Pradesh’s B.Tech. intake is earmarked for candidates who completed Class 12 within Andhra Pradesh and half for the rest of India, allotted on JEE (Main) ranks across JoSAA and CSAB counselling.',
        sourceUrls: ['https://nitandhra.ac.in/main/'],
      },
      {
        headingEn: 'M.S. (by Research), December/Summer Ph.D. modes & M.Tech.',
        audience: 'domestic',
        bodyEn:
          'Research-track applicants apply directly to NIT Andhra Pradesh’s summer and December sessions for M.S. (by Research) or Ph.D. enrolment across three modes — Full-Time (institute scholarship), Part-Time, and Under-Project — assessed through written tests and viva/interviews, while two-year M.Tech. seats use GATE via CCMT.',
        sourceUrls: ['https://nitandhra.ac.in/main/phdprogramme.php'],
      },
      {
        headingEn: 'Overseas B.Tech. & research entry via DASA and SII',
        audience: 'international',
        bodyEn:
          'International and diaspora students join Tadepalligudem B.Tech. cohorts via DASA or Study in India. Rules change frequently — confirm current brochures and visa norms on official sources before acting.',
        sourceUrls: ['https://nitandhra.ac.in/main/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What doctoral enrolment modes are offered at NIT Andhra Pradesh?',
        answerEn:
          'NIT Andhra Pradesh’s Ph.D. portal lists Full-Time, Part-Time, and Under-Project Ph.D. categories alongside its M.S. (by Research) programme.',
        sourceUrls: ['https://nitandhra.ac.in/main/phdprogramme.php'],
      },
      {
        questionEn: 'Which Home-State quota applies to NIT Andhra Pradesh in JoSAA?',
        answerEn:
          'Candidates who completed Class 12 in Andhra Pradesh compete under the Andhra Pradesh Home-State quota during JoSAA and CSAB seat allotment.',
        sourceUrls: ['https://nitandhra.ac.in/main/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['nit-andhra-pradesh', 'iiit-sri-city', 'spa-vijayawada'],
    relatedGuideSlugs: [
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'Department of CSE (incepted 2015) — NIT Andhra Pradesh', url: 'https://nitandhra.ac.in/dept/cse/' },
      { label: 'Ph.D. & M.S. (by Research) Admissions — NIT Andhra Pradesh', url: 'https://nitandhra.ac.in/main/phdprogramme.php' },
      { label: 'Main Admissions Portal (JoSAA, CSAB, CCMT, DASA & SII) — NIT Andhra Pradesh', url: 'https://nitandhra.ac.in/main/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NIT Andhra Pradesh admission', 'NIT Tadepalligudem BTech', 'NIT AP MS by Research PhD', 'NIT Andhra Pradesh DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },

  // ─────────────────────────── IIMs (4) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iim-amritsar',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIM Amritsar: MBA, IPM & Ph.D.',
    descriptionEn:
      'Step-by-step guide to IIM Amritsar: CAT-based MBA, MBA-BA & MBA-HR selection, 5-year IPM (with 3-year BSQFE exit via IPMAT Indore), EMBA, Ph.D., and overseas entry.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Management areas and degree portfolio in Amritsar',
        bodyEn:
          'Registered in July 2015 in Amritsar, Punjab, Indian Institute of Management Amritsar spans Economics; Finance, Accounting & Control; IT & Computational Systems; Marketing & Communications; Organizational Behavior & HRM; Quantitative Methods & Operations; and Strategic Management.',
        sourceUrls: [
          'https://iimamritsar.ac.in/the-institute/overview',
          'https://iimamritsar.ac.in/academics/ph-d/about-the-phd-program',
        ],
      },
      {
        headingEn: 'Five-year IPM (with 3-year BSQFE exit) via IPMAT Indore',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers apply separately to IIM Amritsar and register for IPMAT conducted by IIM Indore to enter the five-year Integrated Programme in Management (IPM). The curriculum focuses on quantitative finance and economics in Years 1–3 — offering a three-year exit with a Bachelor of Science in Quantitative Finance and Economics (BSQFE) — before progressing to the MBA in Years 4–5.',
        sourceUrls: ['https://iimamritsar.ac.in/academics/ipm/about-program'],
      },
      {
        headingEn: 'Two-stage CAT selection for MBA, MBA-BA, MBA-HR & Ph.D.',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates for the two-year MBA, MBA in Business Analytics (MBA-BA), and MBA in Human Resources (MBA-HR) undergo two-stage selection: Stage 1 shortlists for Personal Interview (PI) using sectional and overall CAT percentiles, Class 10/12 and bachelor’s marks, work experience, and academic/gender diversity; Stage 2 computes final offers incorporating PI scores. Ph.D. tracks accept CAT, GMAT, GRE, GATE, or UGC-JRF.',
        sourceUrls: [
          'https://iimamritsar.ac.in/academics/mba/admission',
          'https://iimamritsar.ac.in/academics/mba-ba/admission-process',
        ],
      },
      {
        headingEn: 'Separate Admission Policy for International Applicants',
        audience: 'international',
        bodyEn:
          'IIM Amritsar publishes dedicated International Applicant Admission Policies for both IPM and MBA (accepting GMAT/GRE where specified). Rules change frequently — verify current international fee schedules and Indian Student Visa rules on official portals before acting.',
        sourceUrls: [
          'https://iimamritsar.ac.in/academics/mba/admission',
          'https://iimamritsar.ac.in/academics/ipm/about-program',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What undergraduate exit degree is built into IIM Amritsar’s IPM?',
        answerEn:
          'Students completing the first three years of IIM Amritsar’s five-year IPM have the option to exit with a Bachelor of Science in Quantitative Finance and Economics (BSQFE) or continue into Years 4–5 for the dual-degree MBA.',
        sourceUrls: ['https://iimamritsar.ac.in/academics/ipm/about-program'],
      },
      {
        questionEn: 'Which entrance test is used for IIM Amritsar’s five-year IPM?',
        answerEn:
          'Applicants submit IIM Amritsar’s IPM form and appear in the Integrated Program in Management Aptitude Test (IPMAT) conducted by IIM Indore.',
        sourceUrls: ['https://iimamritsar.ac.in/academics/ipm/about-program'],
      },
    ],
    relatedExamSlugs: ['cat', 'ipmat', 'gmat', 'gre', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['iim-amritsar', 'iim-indore', 'nit-jalandhar'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-indore',
      'ipmat-and-integrated-bba-mba-guide',
    ],
    sources: [
      { label: 'Institute Overview (2015) — IIM Amritsar', url: 'https://iimamritsar.ac.in/the-institute/overview' },
      { label: 'MBA Admission Policy — IIM Amritsar', url: 'https://iimamritsar.ac.in/academics/mba/admission' },
      { label: 'MBA-Business Analytics Admission Process — IIM Amritsar', url: 'https://iimamritsar.ac.in/academics/mba-ba/admission-process' },
      { label: 'Integrated Programme in Management (IPM / BSQFE) — IIM Amritsar', url: 'https://iimamritsar.ac.in/academics/ipm/about-program' },
      { label: 'Ph.D. Programme Overview — IIM Amritsar', url: 'https://iimamritsar.ac.in/academics/ph-d/about-the-phd-program' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIM Amritsar admission', 'IIM Amritsar IPM BSQFE', 'IIM Amritsar MBA BA HR', 'IIM Amritsar CAT'],
    tags: ['mba', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-bodh-gaya',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IIM Bodh Gaya: MBA, JIPMAT & SII',
    descriptionEn:
      'Complete guide to IIM Bodh Gaya: CAT MBA, Digital Business & AI, Hospital & Healthcare MBA, JIPMAT 5-year IPM, Ph.D., and GMAT / Study in India admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'General, Digital AI & Healthcare management in Bodh Gaya',
        bodyEn:
          'Established in 2015 in Bodh Gaya, Bihar, IIM Bodh Gaya delivers eight management programmes: the two-year MBA, MBA in Digital Business and AI (MBA-DB&AI), MBA in Hospital & Healthcare Management (MBA-HHM), five-year Integrated Programme in Management (IPM), Executive MBA, Ph.D., Executive Ph.D., and PG Certificate in Public Policy & Good Governance.',
        sourceUrls: [
          'https://iimbg.ac.in/about/',
          'https://iimbg.ac.in/programs/',
        ],
      },
      {
        headingEn: 'Class 12 entry into the 5-year IPM through JIPMAT',
        audience: 'domestic',
        bodyEn:
          'School-leavers enter IIM Bodh Gaya’s five-year residential IPM on Joint Integrated Programme in Management Admission Test (JIPMAT, administered by NTA) scores under IIM Bodh Gaya’s annual IPM Admission Policy.',
        sourceUrls: ['https://iimbg.ac.in/admissions/'],
      },
      {
        headingEn: 'CAT shortlisting for MBA, MBA-DB&AI, MBA-HHM & doctoral study',
        audience: 'domestic',
        bodyEn:
          'Domestic graduates apply via CAT followed by Personal Interviews for the core MBA, MBA-DB&AI, and MBA-HHM cohorts. Full-time and Executive Ph.D. applicants qualify via national tests (CAT, GATE, GMAT, GRE, JRF) or the IIM Bangalore Research Aptitude Test (IIMB RAT) plus interviews.',
        sourceUrls: ['https://iimbg.ac.in/admissions/'],
      },
      {
        headingEn: 'Two-route Foreign National MBA admission: GMAT or Study in India',
        audience: 'international',
        bodyEn:
          'Foreign nationals apply to MBA, MBA-DB&AI, and MBA-HHM under IIM Bodh Gaya’s International Admission policy through either GMAT or the Government of India’s Study in India (SII) portal across two selection phases. Rules change frequently — verify current SII/GMAT deadlines and Indian Student Visa requirements before acting.',
        sourceUrls: ['https://iimbg.ac.in/international-admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialised two-year MBA tracks are offered at IIM Bodh Gaya?',
        answerEn:
          'Alongside its general MBA, IIM Bodh Gaya admits students to MBA – Digital Business and AI and MBA – Hospital & Healthcare Management.',
        sourceUrls: ['https://iimbg.ac.in/programs/'],
      },
      {
        questionEn: 'How can foreign nationals apply to IIM Bodh Gaya’s MBA programmes?',
        answerEn:
          'Foreign passport holders apply either with GMAT scores directly under IIM Bodh Gaya’s International Admission policy or through the Study in India (SII) portal.',
        sourceUrls: ['https://iimbg.ac.in/international-admission/'],
      },
    ],
    relatedExamSlugs: ['cat', 'jipmat', 'gmat'],
    relatedCollegeSlugs: ['iim-bodh-gaya', 'iit-patna', 'iim-udaipur'],
    relatedGuideSlugs: [
      'ipmat-and-integrated-bba-mba-guide',
      'how-to-get-admission-in-iim-udaipur',
    ],
    sources: [
      { label: 'About IIM Bodh Gaya (est. 2015)', url: 'https://iimbg.ac.in/about/' },
      { label: 'Academic Programmes — IIM Bodh Gaya', url: 'https://iimbg.ac.in/programs/' },
      { label: 'Admissions (MBA, IPM & Ph.D.) — IIM Bodh Gaya', url: 'https://iimbg.ac.in/admissions/' },
      { label: 'International Admission (GMAT & Study in India) — IIM Bodh Gaya', url: 'https://iimbg.ac.in/international-admission/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIM Bodh Gaya admission', 'IIM Bodh Gaya JIPMAT IPM', 'IIM Bodh Gaya Digital Business AI', 'IIM Bodh Gaya Hospital Healthcare MBA'],
    tags: ['mba', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iim-raipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Raipur Admission Guide: MBA, Public Policy & PhD',
    descriptionEn:
      'Applying to IIM Raipur in Chhattisgarh: CAT-based two-year MBA, MBA in Public Policy & Governance, Executive MBA & EMBA-HRM, doctoral tracks, and GMAT entry.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Management, public policy & executive programmes in Nava Raipur',
        bodyEn:
          'Operating from its campus in Raipur, Chhattisgarh, Indian Institute of Management Raipur offers the two-year residential MBA, MBA in Public Policy and Governance, Executive MBA, Executive MBA in Human Resource Management (EMBA-HRM), and doctoral (Ph.D.) research across core management disciplines.',
        sourceUrls: [
          'https://iimraipur.ac.in/programmes-academic-calendar/',
          'https://iimraipur.ac.in/faculty-research/?type=32',
        ],
      },
      {
        headingEn: 'CAT shortlisting, Personal Interviews & executive tracks',
        audience: 'domestic',
        bodyEn:
          'Domestic two-year MBA applicants qualify on sectional and overall CAT percentiles and attend Personal Interviews, with final composite weights combining CAT, interview performance, academic record, work experience, and diversity.\n\nWorking professionals apply directly during IIM Raipur’s intake cycles for Executive MBA, EMBA-HRM, and MBA in Public Policy and Governance, while Ph.D. candidates qualify via CAT, GRE, GMAT, GATE, or UGC-NET/JRF.',
        sourceUrls: ['https://iimraipur.ac.in/programmes-academic-calendar/'],
      },
      {
        headingEn: 'Overseas GMAT/GRE eligibility and visa verification',
        audience: 'international',
        bodyEn:
          'International and overseas applicants consult IIM Raipur’s annual MBA and Ph.D. admission policies for GMAT/GRE score thresholds and online interviews. Rules change frequently — verify current admission notifications and Indian Student Visa rules on official portals before acting.',
        sourceUrls: ['https://iimraipur.ac.in/programmes-academic-calendar/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What executive and public-policy master’s programmes are offered at IIM Raipur?',
        answerEn:
          'Beyond its two-year residential MBA, IIM Raipur offers an MBA in Public Policy and Governance, an Executive MBA, and an Executive MBA in HRM.',
        sourceUrls: ['https://iimraipur.ac.in/programmes-academic-calendar/'],
      },
      {
        questionEn: 'Which national tests qualify applicants for IIM Raipur’s Ph.D. programme?',
        answerEn:
          'Doctoral applicants typically submit valid scores from CAT, GMAT, GRE, GATE, or UGC-NET depending on their chosen research area.',
        sourceUrls: ['https://iimraipur.ac.in/faculty-research/?type=32'],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'gre', 'gate', 'ugc-net'],
    relatedCollegeSlugs: ['iim-raipur', 'hnlu-raipur', 'iim-trichy'],
    relatedGuideSlugs: ['how-to-get-admission-in-iim-trichy'],
    sources: [
      { label: 'Programmes & Academic Calendar — IIM Raipur', url: 'https://iimraipur.ac.in/programmes-academic-calendar/' },
      { label: 'Faculty & Academic Research Areas — IIM Raipur', url: 'https://iimraipur.ac.in/faculty-research/?type=32' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIM Raipur admission', 'IIM Raipur MBA CAT', 'IIM Raipur Public Policy MBA', 'IIM Raipur EMBA HRM'],
    tags: ['mba', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-sirmaur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Sirmaur Admission Guide: BMS, MBA, Tourism & PhD',
    descriptionEn:
      'Step-by-step guide to IIM Sirmaur (Dhaula Kuan): 4-year undergraduate BMS, CAT MBA, Tourism & Hospitality MBAs, EMBA with AI, Ph.D., and international policies.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Undergraduate BMS, general MBA & tourism management in Himachal',
        bodyEn:
          'Set up by the Government of India in 2015 at Dhaula Kuan in Sirmaur district, Himachal Pradesh, IIM Sirmaur offers a four-year undergraduate Bachelor of Management Studies (BMS), the two-year MBA, specialised MBAs in Tourism Management and in Travel, Tourism & Hospitality Management (MBA-TTHM), EMBA with AI for working professionals, PGPEX-LSM, and Ph.D. programmes.',
        sourceUrls: [
          'https://www.iimsirmaur.ac.in/about-iim-sirmaur',
          'https://www.iimsirmaur.ac.in/academics',
          'https://www.iimsirmaur.ac.in/academic-areas',
        ],
      },
      {
        headingEn: 'Four-year Bachelor of Management Studies (BMS) after Class 12',
        audience: 'domestic',
        bodyEn:
          'Unlike five-year IPMs, IIM Sirmaur offers a standalone four-year residential BMS degree. Class 12 applicants apply on `admissions.iimsirmaur.ac.in` using accepted national aptitude scores (such as IPMAT) followed by Personal Interviews under the published BMS Admissions Policy.',
        sourceUrls: ['https://admissions.iimsirmaur.ac.in/bms-admissions-policy-2026'],
      },
      {
        headingEn: 'CAT selection for MBA, MBA Tourism, MBA-TTHM & doctoral tracks',
        audience: 'domestic',
        bodyEn:
          'Domestic graduates apply through CAT for the core MBA and the two tourism/hospitality MBA tracks, progressing to Personal Interviews and composite merit evaluation; working executives and doctoral scholars apply directly under EMBA-AI, PGPEX-LSM, and Ph.D. policies.',
        sourceUrls: ['https://admissions.iimsirmaur.ac.in/mba-admissions-policy-2026'],
      },
      {
        headingEn: 'BMS & MBA International Student Policies and Study in India',
        audience: 'international',
        bodyEn:
          'IIM Sirmaur publishes dedicated International Student Admissions Policies for both BMS and MBA (accepting GMAT/GRE/SAT/international qualifications as specified) and participates in Study in India. Rules change frequently — verify current policy PDFs and Indian Student Visa rules before acting.',
        sourceUrls: ['https://admissions.iimsirmaur.ac.in/mba-international-student-admissions-policy-2026'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIM Sirmaur offer a four-year undergraduate degree?',
        answerEn:
          'Yes. IIM Sirmaur offers a four-year residential Bachelor of Management Studies (BMS) governed by its annual BMS Admissions Policy.',
        sourceUrls: ['https://admissions.iimsirmaur.ac.in/bms-admissions-policy-2026'],
      },
      {
        questionEn: 'What tourism-focused MBA degrees are available at IIM Sirmaur?',
        answerEn:
          'IIM Sirmaur offers both an MBA (Tourism Management) and an MBA in Travel, Tourism & Hospitality Management (TTHM) alongside its general MBA.',
        sourceUrls: ['https://www.iimsirmaur.ac.in/academics'],
      },
    ],
    relatedExamSlugs: ['cat', 'ipmat', 'gmat', 'gre'],
    relatedCollegeSlugs: ['iim-sirmaur', 'iit-mandi', 'iim-amritsar'],
    relatedGuideSlugs: [
      'ipmat-and-integrated-bba-mba-guide',
      'how-to-get-admission-in-iim-amritsar',
    ],
    sources: [
      { label: 'About IIM Sirmaur (2015) — IIM Sirmaur', url: 'https://www.iimsirmaur.ac.in/about-iim-sirmaur' },
      { label: 'Academics & Degree Programmes — IIM Sirmaur', url: 'https://www.iimsirmaur.ac.in/academics' },
      { label: 'Academic Areas — IIM Sirmaur', url: 'https://www.iimsirmaur.ac.in/academic-areas' },
      { label: 'BMS Admissions Policy — IIM Sirmaur', url: 'https://admissions.iimsirmaur.ac.in/bms-admissions-policy-2026' },
      { label: 'MBA Admissions Policy — IIM Sirmaur', url: 'https://admissions.iimsirmaur.ac.in/mba-admissions-policy-2026' },
      { label: 'MBA International Student Admissions Policy — IIM Sirmaur', url: 'https://admissions.iimsirmaur.ac.in/mba-international-student-admissions-policy-2026' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIM Sirmaur admission', 'IIM Sirmaur BMS', 'IIM Sirmaur MBA Tourism Hospitality', 'IIM Sirmaur Dhaula Kuan'],
    tags: ['mba', 'university-specific-admissions'],
  },

  // ─────────────────────────── IISERs (4) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iiser-kolkata',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IISER Kolkata: BS-MS, CDS & Ph.D.',
    descriptionEn:
      'Step-by-step guide to IISER Kolkata in Mohanpur: 5-year BS-MS in Natural Sciences and Computational & Data Sciences via IAT, plus MS, Integrated Ph.D. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Seven science & computational departments at Mohanpur',
        bodyEn:
          'Founded in 2006 by the Ministry of Education at Mohanpur in Nadia district, West Bengal, IISER Kolkata houses Biological Sciences, Chemical Sciences, Computational and Data Sciences (CDS), Earth Sciences, Mathematics and Statistics, Physical Sciences, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iiserkol.ac.in/web/academic/departments',
          'https://www.iiserkol.ac.in/web/academic/programmes',
        ],
      },
      {
        headingEn: 'Five-year BS-MS and BS-MS in Computational & Data Sciences',
        audience: 'domestic',
        bodyEn:
          'Class 12 science qualifiers enter through the common annual IISER Aptitude Test (IAT) counselling into either the five-year BS-MS Dual Degree (choosing three pre-majors in Year 2 before majoring in Biological, Chemical, Geological, Mathematical, or Physical Sciences, capped by a full-year Year 5 dissertation) or the dedicated five-year BS-MS Dual Degree in Computational and Data Sciences.',
        sourceUrls: ['https://www.iiserkol.ac.in/web/academic/programmes'],
      },
      {
        headingEn: 'MS, Integrated Ph.D. & Ph.D. admissions and overseas rules',
        bodyEn:
          'Graduates apply on IISER Kolkata’s admission portal for two-year Master of Science, Integrated Ph.D. (after B.Sc./B.Tech. using JAM/JEST/JGEEBILS), and Ph.D. programmes (using CSIR/UGC-NET, GATE, JEST, or INSPIRE plus interviews). Eligible foreign nationals and OCI/PIO candidates check the joint IAT brochure for undergraduate rules and IISER Kolkata calls for doctoral research; rules change frequently, so verify visa and eligibility rules on official portals before acting.',
        sourceUrls: ['https://www.iiserkol.ac.in/web/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IISER Kolkata offer a separate BS-MS in Computational and Data Sciences?',
        answerEn:
          'Yes. Alongside its five natural-science BS-MS majors, IISER Kolkata offers a dedicated five-year BS-MS Dual Degree in Computational and Data Sciences.',
        sourceUrls: ['https://www.iiserkol.ac.in/web/academic/programmes'],
      },
      {
        questionEn: 'How is the five-year BS-MS curriculum structured at IISER Kolkata?',
        answerEn:
          'Year 1 covers all five basic sciences plus programming and humanities, Year 2 narrows to three pre-majors, Years 3–4 focus on one major with interdisciplinary electives, and Year 5 is devoted to a full-time dissertation.',
        sourceUrls: ['https://www.iiserkol.ac.in/web/academic/programmes'],
      },
    ],
    relatedExamSlugs: ['iit-jam', 'jest', 'gate', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['iiser-kolkata', 'iiser-pune', 'isi-kolkata'],
    relatedGuideSlugs: [
      'iiser-aptitude-test-iat-exam-guide',
      'how-to-get-admission-in-iiser-pune',
    ],
    sources: [
      { label: 'Academic Departments — IISER Kolkata', url: 'https://www.iiserkol.ac.in/web/academic/departments' },
      { label: 'BS-MS & Computational Data Sciences Programmes — IISER Kolkata', url: 'https://www.iiserkol.ac.in/web/academic/programmes' },
      { label: 'Admissions Portal (BS-MS, MS, Integrated Ph.D. & Ph.D.) — IISER Kolkata', url: 'https://www.iiserkol.ac.in/web/admission' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IISER Kolkata admission', 'IISER Kolkata Computational Data Sciences BS MS', 'IISER Mohanpur IAT', 'IISER Kolkata Integrated PhD'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiser-bhopal',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IISER Bhopal: BS-MS, B.Tech. & BS',
    descriptionEn:
      'Complete guide to IISER Bhopal: IAT admission to 5-year BS-MS, 4-year B.Tech. (CSE/DSE/ChemE) & 4-year BS Economic Sciences, plus M.Sc., Int. Ph.D. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Natural Sciences, Engineering Sciences & Economic Sciences in Bhopal',
        bodyEn:
          'Established in 2008 at Bhauri in Bhopal, Madhya Pradesh, IISER Bhopal uniquely combines three academic streams: Natural Sciences (Biology, Chemistry, Earth & Environmental Sciences, Mathematics, Physics), Engineering Sciences (Chemical Engineering, Data Science & Engineering, Electrical Engineering & Computer Science), and Economic / Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iiserb.ac.in/institute/background',
          'https://www.iiserb.ac.in/departments',
        ],
      },
      {
        headingEn: 'Exclusive IAT route for BS-MS, 4-year B.Tech. & 4-year BS',
        audience: 'domestic',
        bodyEn:
          'Managed by the Joint Admissions Committee (JAC) exclusively through the IISER Aptitude Test (IAT), IISER Bhopal admits Class 12 qualifiers into three distinct undergraduate formats: five-year BS-MS (Dual Degree), four-year B.Tech. in Engineering Sciences, and four-year BS in Economic Sciences.',
        sourceUrls: [
          'https://www.iiserb.ac.in/doaa/admission',
          'https://www.iiserb.ac.in/doaa/programmes',
        ],
      },
      {
        headingEn: 'M.Sc., Integrated Ph.D., Ph.D. & International Ph.D. via DOAA',
        bodyEn:
          'Domestic M.Sc., Integrated Ph.D., and Ph.D. candidates apply through the Office of Academic Affairs (DOAA) with national test qualifications (JAM, GATE, JEST, JGEEBILS, CSIR/UGC-NET JRF, or INSPIRE) and interviews.\n\nForeign nationals and OCI/PIO candidates can sit IAT for undergraduate seats or apply directly to DOAA’s Ph.D. Programme for International Students. Rules change frequently — verify current IAT and Indian Student Visa rules before acting.',
        sourceUrls: ['https://www.iiserb.ac.in/doaa/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students pursue a four-year B.Tech. at IISER Bhopal through IAT?',
        answerEn:
          'Yes. IISER Bhopal offers four-year B.Tech. degrees (across Chemical Engineering, Data Science & Engineering, and EECS) alongside BS-MS and four-year BS Economic Sciences exclusively via the IISER Aptitude Test (IAT).',
        sourceUrls: ['https://www.iiserb.ac.in/doaa/admission'],
      },
      {
        questionEn: 'Does IISER Bhopal run a dedicated doctoral track for foreign nationals?',
        answerEn:
          'Yes. The Office of Academic Affairs (DOAA) administers a dedicated Ph.D. Programme for International Students.',
        sourceUrls: ['https://www.iiserb.ac.in/doaa/admission'],
      },
    ],
    relatedExamSlugs: ['iit-jam', 'jest', 'gate', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['iiser-bhopal', 'iit-indore', 'iiser-pune'],
    relatedGuideSlugs: [
      'iiser-aptitude-test-iat-exam-guide',
      'how-to-get-admission-in-iiser-pune',
    ],
    sources: [
      { label: 'Institute Background (2008) — IISER Bhopal', url: 'https://www.iiserb.ac.in/institute/background' },
      { label: 'Academic Departments — IISER Bhopal', url: 'https://www.iiserb.ac.in/departments' },
      { label: 'Admissions — Office of Academic Affairs (DOAA), IISER Bhopal', url: 'https://www.iiserb.ac.in/doaa/admission' },
      { label: 'Academic Programmes — IISER Bhopal', url: 'https://www.iiserb.ac.in/doaa/programmes' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IISER Bhopal admission', 'IISER Bhopal BTech IAT', 'IISER Bhopal BS Economic Sciences', 'IISER Bhopal DOAA PhD'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiser-tirupati',
    category: 'admissions',
    region: 'india',
    titleEn: 'IISER Tirupati Admission Guide: BS-MS, BS-ESS & PhD',
    descriptionEn:
      'Applying to IISER Tirupati: IAT admission to 5-year BS-MS and 4-year BS in Economic & Statistical Sciences (BS-ESS), Professional Master’s, Int. Ph.D. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six research departments on the Yerpedu campus near Tirupati',
        bodyEn:
          'Commencing operations in August 2015 in Andhra Pradesh, IISER Tirupati conducts teaching and laboratory research across Biology, Chemistry, Earth and Climate Sciences, Mathematics, Physics, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iisertirupati.ac.in/about-us/',
          'https://www.iisertirupati.ac.in/departments/',
        ],
      },
      {
        headingEn: 'IAT admission to 5-year BS-MS and 4-year BS-ESS',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants sit the national IISER Aptitude Test (IAT) to compete for seats in both the five-year BS-MS Dual Degree and IISER Tirupati’s four-year Bachelor of Science in Economic and Statistical Sciences (BS-ESS).',
        sourceUrls: ['https://www.iisertirupati.ac.in/admission-bsms/'],
      },
      {
        headingEn: 'Professional Master’s, M.S.(R), Integrated Ph.D. & Ph.D. cycles',
        bodyEn:
          'Postgraduate and research intakes include one-year Professional Master’s degrees, two-year M.S. (Research), Integrated Ph.D., and summer (May–June) / winter (November–December) Ph.D. cohorts requiring a qualifying Master’s or 4-year Bachelor’s (55%+) plus CSIR-UGC NET, GATE, JEST, JAM, or JGEEBILS scores and interviews.\n\nEligible foreign/OCI candidates consult the joint IAT portal for UG rules and `iisertirupati.ac.in/admissions/` for doctoral/joint-Ph.D. calls. Rules change frequently — verify visa and eligibility rules on official portals before acting.',
        sourceUrls: [
          'https://www.iisertirupati.ac.in/academics-phd/',
          'https://www.iisertirupati.ac.in/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the BS-ESS programme at IISER Tirupati?',
        answerEn:
          'BS-ESS is IISER Tirupati’s four-year undergraduate Bachelor of Science in Economic and Statistical Sciences, admitted centrally via the IISER Aptitude Test (IAT).',
        sourceUrls: ['https://www.iisertirupati.ac.in/admission-bsms/'],
      },
      {
        questionEn: 'Can four-year Bachelor’s graduates apply directly to IISER Tirupati’s Ph.D.?',
        answerEn:
          'Yes. Candidates holding a Master’s degree or a four-year Bachelor’s degree (at least 55% aggregate) along with a valid national test qualification (such as CSIR-UGC NET, GATE, JEST, or JGEEBILS) are eligible for Ph.D. shortlisting.',
        sourceUrls: ['https://www.iisertirupati.ac.in/academics-phd/'],
      },
    ],
    relatedExamSlugs: ['iit-jam', 'jest', 'gate', 'csir-net'],
    relatedCollegeSlugs: ['iiser-tirupati', 'iiser-pune', 'iiit-sri-city'],
    relatedGuideSlugs: [
      'iiser-aptitude-test-iat-exam-guide',
      'how-to-get-admission-in-iiser-pune',
    ],
    sources: [
      { label: 'About Us (2015) — IISER Tirupati', url: 'https://www.iisertirupati.ac.in/about-us/' },
      { label: 'Research Departments — IISER Tirupati', url: 'https://www.iisertirupati.ac.in/departments/' },
      { label: 'BS-MS & BS-ESS Admission — IISER Tirupati', url: 'https://www.iisertirupati.ac.in/admission-bsms/' },
      { label: 'Ph.D. Programme — IISER Tirupati', url: 'https://www.iisertirupati.ac.in/academics-phd/' },
      { label: 'Admissions Hub — IISER Tirupati', url: 'https://www.iisertirupati.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IISER Tirupati admission', 'IISER Tirupati BS ESS', 'IISER Tirupati IAT', 'IISER Tirupati PhD'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiser-mohali',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in IISER Mohali: BS-MS, Int PhD & PhD',
    descriptionEn:
      'Step-by-step guide to IISER Mohali in Knowledge City (SAS Nagar): IAT 5-year BS-MS with minors & NEP exit options, Integrated Ph.D., and March/September Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Residential campus in Knowledge City, Sector 81, Mohali',
        bodyEn:
          'Located in SAS Nagar (Mohali), Punjab within the Chandigarh tri-city science cluster, IISER Mohali teaches across Biological, Chemical, Mathematical, Physical, and Earth & Environmental Sciences plus Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iisermohali.ac.in/academics',
          'https://www.iisermohali.ac.in/admission-news',
        ],
      },
      {
        headingEn: 'Five-year BS-MS via IAT: two pre-majors, minors & MS thesis',
        audience: 'domestic',
        bodyEn:
          'Students enter the residential BS-MS Dual Degree through the national IISER Aptitude Test (IAT). After a common Year 1 across all five basic sciences, Year 2 students pick two pre-majors before declaring their major for Years 3–5, with optional Minors (such as Astronomy, Data Science, Earth & Environmental Sciences, or Science & Societal Studies), NEP-aligned 3rd/4th-year BS exit provisions, and a full-year fifth-year MS thesis.',
        sourceUrls: ['https://www.iisermohali.ac.in/academics/bs-ms-dual-degree-program'],
      },
      {
        headingEn: 'Integrated Ph.D. and March / September doctoral calls',
        bodyEn:
          'Bachelor’s graduates apply to the Integrated Ph.D. (two years of coursework and projects continuing into doctoral research), while Ph.D. advertisements open twice a year in March and September requiring a national test/fellowship (CSIR-UGC NET, GATE, JEST, JAM, DST/DBT/ICMR) and screening interviews.\n\nForeign/OCI candidates check the joint IAT brochure for BS-MS rules and `iisermohali.ac.in/admission-news` for research calls. Rules change frequently — verify visa and eligibility rules on official portals before acting.',
        sourceUrls: [
          'https://www.iisermohali.ac.in/academics/phd-program',
          'https://www.iisermohali.ac.in/admission-news',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What specialized Minors can BS-MS students earn at IISER Mohali?',
        answerEn:
          'IISER Mohali’s BS-MS page highlights minors in Astronomy, Data Science, Earth & Environmental Sciences, and Science & Societal Studies.',
        sourceUrls: ['https://www.iisermohali.ac.in/academics/bs-ms-dual-degree-program'],
      },
      {
        questionEn: 'In which months does IISER Mohali invite Ph.D. applications?',
        answerEn:
          'IISER Mohali invites doctoral applications twice annually, typically in March and September.',
        sourceUrls: ['https://www.iisermohali.ac.in/academics/phd-program'],
      },
    ],
    relatedExamSlugs: ['iit-jam', 'jest', 'gate', 'csir-net'],
    relatedCollegeSlugs: ['iiser-mohali', 'panjab-university', 'iiser-kolkata'],
    relatedGuideSlugs: [
      'iiser-aptitude-test-iat-exam-guide',
      'how-to-get-admission-in-panjab-university',
    ],
    sources: [
      { label: 'Academic Programmes — IISER Mohali', url: 'https://www.iisermohali.ac.in/academics' },
      { label: 'BS-MS Dual Degree Programme — IISER Mohali', url: 'https://www.iisermohali.ac.in/academics/bs-ms-dual-degree-program' },
      { label: 'Ph.D. Programme (March & September Intakes) — IISER Mohali', url: 'https://www.iisermohali.ac.in/academics/phd-program' },
      { label: 'Admission News — IISER Mohali', url: 'https://www.iisermohali.ac.in/admission-news' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IISER Mohali admission', 'IISER Mohali BS MS minors', 'IISER Mohali PhD March September', 'IISER SAS Nagar IAT'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },

  // ─────────────────────────── AIIMS (5) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-aiims-jodhpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'How to Get Admission in AIIMS Jodhpur: MBBS, Allied & MPH',
    descriptionEn:
      'Step-by-step guide to AIIMS Jodhpur: NEET-UG MBBS, Nursing, six B.Sc. (Hons.) Allied Health courses, School of Public Health MPH, INI-CET/INI-SS & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Clinical departments, Nursing College & School of Public Health',
        bodyEn:
          'Established in 2012 in Jodhpur, Rajasthan under PMSSY, All India Institute of Medical Sciences Jodhpur integrates specialty hospital departments, a Nursing College, and a dedicated School of Public Health (SPH).',
        sourceUrls: [
          'https://aiimsjodhpur.edu.in/departments.php',
          'https://aiimsjodhpur.edu.in/sph.php',
        ],
      },
      {
        headingEn: 'MBBS (NEET-UG), Nursing & six B.Sc. (Hons.) Allied Health tracks',
        audience: 'domestic',
        bodyEn:
          'MBBS seats are allotted centrally on NTA NEET-UG ranks through Medical Counselling Committee (MCC) All-India counselling, while B.Sc. (Hons.) Nursing runs via the AIIMS Entrance Examination.\n\nAIIMS Jodhpur also delivers six B.Sc. (Hons.) Allied Health Sciences degrees: Medical Laboratory Technology, Operation Theatre Technology, Perfusion Technology, Radiology/Medical Imaging Technology, Radiotherapy Technology, and Optometry.',
        sourceUrls: ['https://aiimsjodhpur.edu.in/ahscourse.php'],
      },
      {
        headingEn: 'INI-CET MD/MS, School of Public Health MPH & Ph.D. notices',
        bodyEn:
          'MD, MS, MDS, DM, and M.Ch. residencies admit through biannual INI-CET and INI-SS exams. In addition, AIIMS Jodhpur’s School of Public Health conducts online intakes for its Master of Public Health (MPH) and Executive Program in Public Health Policy, Leadership & Management, alongside Dean (Academics) Ph.D. notifications.\n\nForeign nationals check AIIMS Exam Section and MCC/MEA notices for nominated seats; rules change frequently, so verify current medical-council and visa rules on official portals before acting.',
        sourceUrls: [
          'https://aiimsjodhpur.edu.in/sph.php',
          'https://aiimsjodhpur.edu.in/phd-course.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which B.Sc. (Hons.) Allied Health Sciences courses are taught at AIIMS Jodhpur?',
        answerEn:
          'AIIMS Jodhpur lists Medical Laboratory Technology, Operation Theatre Technology, Perfusion Technology, Radiology & Medical Imaging Technology, Radiotherapy Technology, and Optometry.',
        sourceUrls: ['https://aiimsjodhpur.edu.in/ahscourse.php'],
      },
      {
        questionEn: 'Does AIIMS Jodhpur offer public health postgraduate degrees?',
        answerEn:
          'Yes. Its School of Public Health advertises both a Master of Public Health (MPH) and an Executive Program in Public Health Policy, Leadership & Management.',
        sourceUrls: ['https://aiimsjodhpur.edu.in/sph.php'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-jodhpur', 'aiims-delhi', 'iit-jodhpur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'Clinical & Pre-Clinical Departments — AIIMS Jodhpur', url: 'https://aiimsjodhpur.edu.in/departments.php' },
      { label: 'B.Sc. (Hons.) Allied Health Sciences Courses — AIIMS Jodhpur', url: 'https://aiimsjodhpur.edu.in/ahscourse.php' },
      { label: 'School of Public Health (MPH & Executive Notices) — AIIMS Jodhpur', url: 'https://aiimsjodhpur.edu.in/sph.php' },
      { label: 'Ph.D. Course Notices — AIIMS Jodhpur', url: 'https://aiimsjodhpur.edu.in/phd-course.php' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['AIIMS Jodhpur admission', 'AIIMS Jodhpur Allied Health Sciences', 'AIIMS Jodhpur MPH', 'AIIMS Jodhpur MBBS NEET'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-bhubaneswar',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Bhubaneswar Admission Guide: MBBS, Nursing & DM/MCh',
    descriptionEn:
      'Complete guide to AIIMS Bhubaneswar (Sijua): NEET-UG MCC MBBS counselling, B.Sc. Nursing & Paramedical exams, INI-CET MD/MS/MDS, 6-yr/3-yr DM/M.Ch., PDF & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Autonomous medical institute at Sijua, Patrapada, Bhubaneswar',
        bodyEn:
          'Established under the AIIMS (Amendment) Ordinance of July 2012 at Sijua in Bhubaneswar, Odisha, AIIMS Bhubaneswar spans pre-clinical, para-clinical, medical, surgical, dental, and super-specialty departments alongside its College of Nursing.',
        sourceUrls: [
          'https://aiimsbhubaneswar.nic.in/introduction/',
          'https://aiimsbhubaneswar.nic.in/all-departments/',
        ],
      },
      {
        headingEn: 'Undergraduate MBBS, B.Sc. Nursing (Hons.) & B.Sc. Paramedical',
        audience: 'domestic',
        bodyEn:
          'Undergraduate intake covers three streams: MBBS allotted via MCC Open-Seat counselling on NTA NEET-UG ranks (with no state-domicile reservation), plus B.Sc. Nursing (Hons.) and B.Sc. Paramedical degrees filled through national AIIMS entrance tests.',
        sourceUrls: ['https://aiimsbhubaneswar.nic.in/courses/'],
      },
      {
        headingEn: 'MD/MS/MDS, 6-year & 3-year DM/M.Ch., M.Sc. Nursing, PDF & Ph.D.',
        bodyEn:
          'Postgraduate and super-specialty seats include MD, MS, MDS, and direct six-year DM/M.Ch. via INI-CET, three-year DM/M.Ch. via INI-SS, M.Sc. Nursing via AIIMS nursing tests, Post-Doctoral Fellowships (PDF), and Ph.D. research.\n\nOverseas/sponsored candidates verify seat availability on AIIMS Exam Section and MCC notices. Rules change frequently — verify current counselling and visa rules on official portals before acting.',
        sourceUrls: ['https://aiimsbhubaneswar.nic.in/courses/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does AIIMS Bhubaneswar offer six-year direct DM/M.Ch. courses?',
        answerEn:
          'Yes. AIIMS Bhubaneswar’s Courses page lists six-year DM/M.Ch. tracks under postgraduate courses alongside three-year super-specialty DM/M.Ch. residencies.',
        sourceUrls: ['https://aiimsbhubaneswar.nic.in/courses/'],
      },
      {
        questionEn: 'Is there an Odisha state quota for MBBS at AIIMS Bhubaneswar?',
        answerEn:
          'No. Like all AIIMS institutions, MBBS seats at AIIMS Bhubaneswar are Open-Seat All-India allocations filled on NEET-UG merit via MCC.',
        sourceUrls: ['https://aiimsbhubaneswar.nic.in/courses/'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-bhubaneswar', 'aiims-delhi', 'iit-bhubaneswar'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'Introduction (2012 Ordinance) — AIIMS Bhubaneswar', url: 'https://aiimsbhubaneswar.nic.in/introduction/' },
      { label: 'All Departments — AIIMS Bhubaneswar', url: 'https://aiimsbhubaneswar.nic.in/all-departments/' },
      { label: 'Courses at a Glance (UG, PG, Superspecialty & Doctoral) — AIIMS Bhubaneswar', url: 'https://aiimsbhubaneswar.nic.in/courses/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['AIIMS Bhubaneswar admission', 'AIIMS Bhubaneswar MBBS Paramedical', 'AIIMS Bhubaneswar 6 year DM MCh', 'AIIMS Sijua'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-rishikesh',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Rishikesh Admission Guide: MBBS, Nursing & PG',
    descriptionEn:
      'Applying to AIIMS Rishikesh in Uttarakhand: NEET-UG MBBS, College of Nursing B.Sc./M.Sc., INI-CET/INI-SS residencies, Post-Doctoral Fellowships & Ph.D. exams.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Specialty departments, Telemedicine & Nursing in Rishikesh',
        bodyEn:
          'Established in 2012 on the banks of the Ganga in Rishikesh, Uttarakhand, AIIMS Rishikesh operates broad medical, surgical, emergency, trauma, and para-clinical departments — including Telemedicine & Biomedical Informatics and Dentistry — alongside its College of Nursing.',
        sourceUrls: [
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=205',
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=529',
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=264',
        ],
      },
      {
        headingEn: 'MBBS (MCC NEET-UG), B.Sc. (Hons.) Nursing & allied UG entry',
        audience: 'domestic',
        bodyEn:
          'Undergraduate entrants join MBBS on NTA NEET-UG scores through MCC central counselling, while B.Sc. (Hons.) Nursing at the College of Nursing and allied undergraduate courses admit via AIIMS entrance examinations.',
        sourceUrls: [
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=205',
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=264',
        ],
      },
      {
        headingEn: 'Biannual Examination Section intakes: MD/MS/MDS, DM/M.Ch. & PDF',
        bodyEn:
          'Postgraduate MD, MS, MDS, M.Sc. Nursing, three-year and six-year DM/M.Ch., Post-Doctoral Fellowships (PDF), and Ph.D. seats are filled across January and July sessions via INI-CET / INI-SS and AIIMS Rishikesh Examination Section notices.\n\nForeign/sponsored applicants verify nominated-seat rules on AIIMS and MCC portals; rules change frequently, so check official government sources before acting.',
        sourceUrls: [
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=309',
          'https://aiimsrishikesh.edu.in/a1_1/?page_id=333',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which nursing degrees are hosted by AIIMS Rishikesh’s College of Nursing?',
        answerEn:
          'The College of Nursing runs undergraduate B.Sc. (Hons.) Nursing and postgraduate M.Sc. Nursing programmes.',
        sourceUrls: ['https://aiimsrishikesh.edu.in/a1_1/?page_id=264'],
      },
      {
        questionEn: 'Where are fellowship and Ph.D. test schedules posted at AIIMS Rishikesh?',
        answerEn:
          'Biannual fellowship (PDF), departmental, and Ph.D. test notices are published on AIIMS Rishikesh’s Examination Section page alongside central INI-CET/INI-SS cycles.',
        sourceUrls: ['https://aiimsrishikesh.edu.in/a1_1/?page_id=333'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-rishikesh', 'aiims-delhi', 'iit-roorkee'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About Us — AIIMS Rishikesh', url: 'https://aiimsrishikesh.edu.in/a1_1/?page_id=205' },
      { label: 'Departments — AIIMS Rishikesh', url: 'https://aiimsrishikesh.edu.in/a1_1/?page_id=529' },
      { label: 'College of Nursing — AIIMS Rishikesh', url: 'https://aiimsrishikesh.edu.in/a1_1/?page_id=264' },
      { label: 'Courses — AIIMS Rishikesh', url: 'https://aiimsrishikesh.edu.in/a1_1/?page_id=309' },
      { label: 'Examination Section — AIIMS Rishikesh', url: 'https://aiimsrishikesh.edu.in/a1_1/?page_id=333' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['AIIMS Rishikesh admission', 'AIIMS Rishikesh MBBS Nursing', 'AIIMS Rishikesh PDF fellowship', 'AIIMS Uttarakhand'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-mangalagiri',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Mangalagiri Admission Guide: MBBS, Nursing & PDCC',
    descriptionEn:
      'Step-by-step guide to AIIMS Mangalagiri in Andhra Pradesh: MCC NEET-UG MBBS, B.Sc. Nursing & Allied Healthcare, INI-CET MD/MS/DM/M.Ch., PDCC & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Medical campus and College of Nursing in Mangalagiri, Guntur',
        bodyEn:
          'Operational since 2018 at Mangalagiri in Guntur district, Andhra Pradesh, AIIMS Mangalagiri runs clinical/pre-clinical departments and a College of Nursing.',
        sourceUrls: [
          'https://www.aiimsmangalagiri.edu.in/aboutus/about-us/',
          'https://www.aiimsmangalagiri.edu.in/academic/department/',
        ],
      },
      {
        headingEn: 'MCC NEET-UG MBBS, B.Sc. Nursing & B.Sc. Allied Healthcare',
        audience: 'domestic',
        bodyEn:
          'MBBS candidates qualify in NTA NEET-UG and select AIIMS Mangalagiri during MCC Open-Seat counselling. Separate AIIMS entrance examinations fill B.Sc. (Hons.) Nursing and B.Sc. Allied & Healthcare seats.',
        sourceUrls: [
          'https://www.aiimsmangalagiri.edu.in/admissioncategory/mbbs-admission/',
          'https://www.aiimsmangalagiri.edu.in/academic/course/',
        ],
      },
      {
        headingEn: 'INI-CET / INI-SS residencies, M.Sc. Nursing, PDCC & Ph.D.',
        bodyEn:
          'Postgraduate MD/MS and super-specialty DM/M.Ch. seats allocate through central INI-CET and INI-SS cycles, while M.Sc. Nursing, Post-Doctoral Certificate Courses (PDCC), and Ph.D. intakes are notified on AIIMS Mangalagiri’s portal.\n\nForeign-national candidates check AIIMS Exam Section and MCC/MEA notices for nominated seats. Rules change frequently — verify current medical-licensing and visa rules before acting.',
        sourceUrls: ['https://www.aiimsmangalagiri.edu.in/academic/course/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What post-doctoral certificate programmes are listed at AIIMS Mangalagiri?',
        answerEn:
          'Alongside MD/MS, DM/M.Ch., and Ph.D. tracks, AIIMS Mangalagiri publishes dedicated Post-Doctoral Certificate Course (PDCC) admission notices.',
        sourceUrls: ['https://www.aiimsmangalagiri.edu.in/academic/course/'],
      },
      {
        questionEn: 'How are MBBS seats allotted at AIIMS Mangalagiri?',
        answerEn:
          'All MBBS seats are allotted centrally by the Medical Counselling Committee (MCC) based on NTA NEET-UG All-India ranks.',
        sourceUrls: ['https://www.aiimsmangalagiri.edu.in/admissioncategory/mbbs-admission/'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-mangalagiri', 'aiims-bhubaneswar', 'jipmer-puducherry'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About AIIMS Mangalagiri (2018)', url: 'https://www.aiimsmangalagiri.edu.in/aboutus/about-us/' },
      { label: 'Academic Departments — AIIMS Mangalagiri', url: 'https://www.aiimsmangalagiri.edu.in/academic/department/' },
      { label: 'Academic Courses (MBBS, Nursing, Allied, PG, PDCC & Ph.D.) — AIIMS Mangalagiri', url: 'https://www.aiimsmangalagiri.edu.in/academic/course/' },
      { label: 'MBBS Admission — AIIMS Mangalagiri', url: 'https://www.aiimsmangalagiri.edu.in/admissioncategory/mbbs-admission/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['AIIMS Mangalagiri admission', 'AIIMS Mangalagiri MBBS NEET', 'AIIMS Mangalagiri PDCC', 'AIIMS Guntur Andhra Pradesh'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-aiims-nagpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'AIIMS Nagpur Admission Guide: MIHAN MBBS, Nursing & PG',
    descriptionEn:
      'Step-by-step guide to AIIMS Nagpur in MIHAN, Maharashtra: undergraduate medical & nursing enrolment, clinical residency rounds, M.Sc., PDCC & doctoral research.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Central India teaching hospital & Nursing College in MIHAN, Nagpur',
        bodyEn:
          'Operational since 2018 inside the Multi-modal International Cargo Hub and Airport at Nagpur (MIHAN), Maharashtra, AIIMS Nagpur unites outpatient/inpatient clinical blocks, Community Medicine, Cardiology, Biochemistry, and specialty wards with its residential College of Nursing.',
        sourceUrls: [
          'https://aiimsnagpur.edu.in/about-us',
          'https://aiimsnagpur.edu.in/courses-offered',
        ],
      },
      {
        headingEn: 'Entering MBBS and B.Sc. (Hons.) Nursing at MIHAN',
        audience: 'domestic',
        bodyEn:
          'School-leavers targeting AIIMS Nagpur’s MBBS cohort qualify in NTA NEET-UG and lock AIIMS Nagpur choices on the Medical Counselling Committee portal, while B.Sc. (Hons.) Nursing applicants sit the separate national AIIMS nursing test.',
        sourceUrls: ['https://aiimsnagpur.edu.in/mbbs-admission'],
      },
      {
        headingEn: 'Residency specialisations, M.Sc., PDCC & doctoral calls',
        bodyEn:
          'Doctors pursuing MD, MS, or MDS specialisations qualify through INI-CET, and surgical/medical super-specialty entrants qualify via INI-SS; AIIMS Nagpur also posts institutional calls for M.Sc., Post-Doctoral Certificate Courses (PDCC), and Ph.D. scholars.\n\nInternational or ministry-nominated applicants review AIIMS Exam Section and MCC/MEA advisories ahead of each session. Rules change frequently — confirm current counselling and visa stipulations on official sources before acting.',
        sourceUrls: ['https://aiimsnagpur.edu.in/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is AIIMS Nagpur located and how are MBBS seats filled?',
        answerEn:
          'AIIMS Nagpur sits in the MIHAN zone of Nagpur, and its MBBS seats are filled on All-India NEET-UG ranks through MCC counselling.',
        sourceUrls: [
          'https://aiimsnagpur.edu.in/about-us',
          'https://aiimsnagpur.edu.in/mbbs-admission',
        ],
      },
      {
        questionEn: 'Which entrance test governs MD, MS, and MDS seats at AIIMS Nagpur?',
        answerEn:
          'All MD, MS, and MDS residencies at AIIMS Nagpur admit through the Institute of National Importance Combined Entrance Test (INI-CET).',
        sourceUrls: ['https://aiimsnagpur.edu.in/admission'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['aiims-nagpur', 'vnit-nagpur', 'aiims-jodhpur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'how-to-get-admission-in-vnit-nagpur',
    ],
    sources: [
      { label: 'About Us (MIHAN Campus, 2018) — AIIMS Nagpur', url: 'https://aiimsnagpur.edu.in/about-us' },
      { label: 'Courses Offered — AIIMS Nagpur', url: 'https://aiimsnagpur.edu.in/courses-offered' },
      { label: 'MBBS Admission — AIIMS Nagpur', url: 'https://aiimsnagpur.edu.in/mbbs-admission' },
      { label: 'PG & Super-Specialty Admission (INI-CET) — AIIMS Nagpur', url: 'https://aiimsnagpur.edu.in/admission' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['AIIMS Nagpur admission', 'AIIMS MIHAN Nagpur MBBS', 'AIIMS Nagpur INI CET', 'AIIMS Nagpur Nursing'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
];
