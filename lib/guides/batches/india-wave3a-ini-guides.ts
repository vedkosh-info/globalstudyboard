import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3A — Dedicated Admission Guides for 22 Newly Added Indian INI Profiles
// (4 IITs, 9 NITs, 5 IIMs, 2 IISERs, 2 Central IIITs)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_WAVE3A_INI_GUIDES: Guide[] = [
  // ─────────────────────────── IITs (4) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iit-jodhpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIT Jodhpur Admission Guide: JEE, ITEP, AI, Design & PG',
    descriptionEn:
      'Step-by-step guide to IIT Jodhpur (Karwar): JEE Advanced B.Tech. & BS, ITEP, Schools of AI & Data Science, Design and Management, M.Tech./M.Sc./MBA & SII.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Engineering departments & four interdisciplinary schools at Karwar',
        bodyEn:
          'Established in 2008 on NH-62 at Karwar near Jodhpur, Rajasthan, Indian Institute of Technology Jodhpur combines engineering and science departments (Aerospace, Bioscience & Bioengineering, Chemical, Civil & Infrastructure, CSE, Electrical, Materials, Mechanical, Chemistry, Mathematics, Physics, Economics) with four interdisciplinary units: the School of Artificial Intelligence & Data Science, School of Management & Entrepreneurship, School of Design, and School of Liberal Arts.',
        sourceUrls: [
          'https://www.iitj.ac.in/main/en/introduction',
          'https://www.iitj.ac.in/m/Index/main-departments?lg=en',
          'https://www.iitj.ac.in/m/Index/main-schools?lg=en',
        ],
      },
      {
        headingEn: 'JoSAA B.Tech. & BS degrees plus Integrated Teacher Education (ITEP)',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers enter IIT Jodhpur’s four-year B.Tech. and BS programmes through JEE (Advanced) ranks and JoSAA counselling, while NCET qualifiers apply separately on IIT Jodhpur’s portal for its four-year Integrated Teacher Education Programme (ITEP).',
        sourceUrls: [
          'https://www.iitj.ac.in/m/Index/main-programs?lg=en',
          'https://www.iitj.ac.in/main/en/admission-links',
        ],
      },
      {
        headingEn: 'M.Tech., M.S.(R), M.Sc., M.Des., MBA, Ph.D. & overseas fellowships',
        bodyEn:
          'Postgraduate portals cover GATE-based M.Tech. (via COAP) and M.S. (by Research), JAM-based M.Sc., CEED-based Master of Design (M.Des.), CAT-shortlisted MBA / MBA-Technology at SME, and rolling/semester Ph.D. intakes.\n\nInternational applicants apply via IIT Jodhpur’s International Students portal, Study in India (SII), ICCR scholarships, or ASEAN doctoral fellowships. Rules change frequently — verify current schedules and Student Visa rules on `iitj.ac.in` before acting.',
        sourceUrls: [
          'https://www.iitj.ac.in/m/Index/main-programs?lg=en',
          'https://www.iitj.ac.in/main/en/admission-links',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialized Schools operate alongside engineering departments at IIT Jodhpur?',
        answerEn:
          'IIT Jodhpur runs dedicated Schools of Artificial Intelligence & Data Science, Management & Entrepreneurship, Design, and Liberal Arts.',
        sourceUrls: ['https://www.iitj.ac.in/m/Index/main-schools?lg=en'],
      },
      {
        questionEn: 'What international scholarship pathways are accepted at IIT Jodhpur?',
        answerEn:
          'IIT Jodhpur’s admission links list its International Students portal alongside Study in India (SII), ICCR fellowships, and ASEAN doctoral fellowships.',
        sourceUrls: ['https://www.iitj.ac.in/main/en/admission-links'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam', 'ceed', 'cat'],
    relatedCollegeSlugs: ['iit-jodhpur', 'aiims-jodhpur', 'nlu-jodhpur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-bombay',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'Introduction to IIT Jodhpur (2008)', url: 'https://www.iitj.ac.in/main/en/introduction' },
      { label: 'Academic Departments — IIT Jodhpur', url: 'https://www.iitj.ac.in/m/Index/main-departments?lg=en' },
      { label: 'Interdisciplinary Schools — IIT Jodhpur', url: 'https://www.iitj.ac.in/m/Index/main-schools?lg=en' },
      { label: 'Academic Programs — IIT Jodhpur', url: 'https://www.iitj.ac.in/m/Index/main-programs?lg=en' },
      { label: 'Admission Links (UG, ITEP, PG & International) — IIT Jodhpur', url: 'https://www.iitj.ac.in/main/en/admission-links' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIT Jodhpur admission', 'IIT Jodhpur AI Data Science MDes MBA', 'IIT Jodhpur ITEP', 'IIT Jodhpur Karwar JEE Advanced'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iit-palakkad',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIT Palakkad Admission Guide: JEE Advanced, MS & PhD',
    descriptionEn:
      'Applying to IIT Palakkad in Kerala: JEE Advanced JoSAA B.Tech., GATE COAP M.Tech., JAM M.Sc., M.S. by Research & Ph.D., and International Relations routes.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Sahyadri & Nila campuses at the Palakkad Gap in Kerala (2015)',
        bodyEn:
          'Functioning since 2015 in Palakkad, Kerala, Indian Institute of Technology Palakkad spans Civil, CSE, Data Science, Electrical, Mechanical, Materials & Metallurgical Engineering, Biological Sciences & Engineering, Environmental Sciences & Sustainable Engineering (ESSENCE), Physics, Chemistry, Mathematics, and Humanities & Social Sciences.',
        sourceUrls: ['https://iitpkd.ac.in/about-iit-palakkad'],
      },
      {
        headingEn: 'Undergraduate B.Tech. allocation through JEE (Advanced) & JoSAA',
        audience: 'domestic',
        bodyEn:
          'Four-year B.Tech. seats in Civil, Computer Science & Engineering, Data Science & Engineering, Electrical, and Mechanical Engineering are filled strictly on JEE (Advanced) ranks through centralized JoSAA rounds.',
        sourceUrls: ['https://iitpkd.ac.in/notifications/ug-admissions-2026'],
      },
      {
        headingEn: 'M.Tech., M.Sc., M.S. by Research, Ph.D. & International Office',
        bodyEn:
          'Course-based M.Tech. seats admit GATE qualifiers via COAP and IIT Palakkad’s PG portal, two-year M.Sc. seats in Physics, Chemistry, and Mathematics admit via IIT JAM, and M.S. (by Research) plus Ph.D. intakes run twice yearly via `iitpkd.ac.in/research-programs-0`.\n\nOverseas applicants apply through IIT Palakkad International Relations (`ir.iitpkd.ac.in`) via direct PG/Ph.D. calls, Study in India, or bilateral exchange. Rules change frequently — verify deadlines and visa norms on official portals before acting.',
        sourceUrls: [
          'https://iitpkd.ac.in/research-programs-0',
          'https://ir.iitpkd.ac.in/node/2',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Palakkad have a standalone Data Science unit?',
        answerEn:
          'Yes. Data Science operates as a dedicated academic discipline alongside CSE, Electrical, Mechanical, and Civil Engineering at IIT Palakkad.',
        sourceUrls: ['https://iitpkd.ac.in/about-iit-palakkad'],
      },
      {
        questionEn: 'How do international postgraduate or doctoral candidates apply to IIT Palakkad?',
        answerEn:
          'International applicants apply via IIT Palakkad’s International Relations office (`ir.iitpkd.ac.in`), Study in India, or bilateral exchange programmes.',
        sourceUrls: ['https://ir.iitpkd.ac.in/node/2'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['iit-palakkad', 'iit-madras', 'nit-calicut'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-madras',
      'how-to-get-admission-in-nit-calicut',
    ],
    sources: [
      { label: 'About IIT Palakkad & Academic Units', url: 'https://iitpkd.ac.in/about-iit-palakkad' },
      { label: 'UG Admissions — IIT Palakkad', url: 'https://iitpkd.ac.in/notifications/ug-admissions-2026' },
      { label: 'Research Programs (MS by Research & Ph.D.) — IIT Palakkad', url: 'https://iitpkd.ac.in/research-programs-0' },
      { label: 'International Relations (2015) — IIT Palakkad', url: 'https://ir.iitpkd.ac.in/node/2' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIT Palakkad admission', 'IITPKD Data Science BTech', 'IIT Palakkad MS by Research PhD', 'IIT Palakkad Kerala'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iit-goa',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIT Goa Admission Guide: Ponda Schools, B.Tech. & PG',
    descriptionEn:
      'Complete guide to IIT Goa at Farmagudi, Ponda: seven interdisciplinary Schools, JEE Advanced JoSAA B.Tech. branches, GATE M.Tech., M.Sc. & Ph.D. research.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Seven interdisciplinary Schools at Farmagudi, Ponda',
        bodyEn:
          'Operating from Farmagudi in Ponda, Goa, Indian Institute of Technology Goa organises academics into seven Schools: Mathematics and Computer Science, Electrical Sciences, Mechanical Sciences, Chemical and Materials Science, Physical Sciences, Interdisciplinary Life Sciences, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://iitgoa.ac.in/about-us/',
          'https://iitgoa.ac.in/school-of-mathematics-and-computer-science-page/',
        ],
      },
      {
        headingEn: 'Undergraduate B.Tech. admission via JEE (Advanced) & JoSAA',
        audience: 'domestic',
        bodyEn:
          'Undergraduate B.Tech. seats — spanning Computer Science & Engineering, Mathematics and Computing, Electrical Engineering, and Mechanical Engineering — are allotted strictly on JEE (Advanced) ranks through centralized JoSAA counselling.',
        sourceUrls: ['https://iitgoa.ac.in/undergraduate-programmes/'],
      },
      {
        headingEn: 'Postgraduate M.Tech., M.Sc., Ph.D. & international applications',
        bodyEn:
          'IIT Goa’s postgraduate portal admits GATE-qualified engineers (with COAP registration) into M.Tech. programmes alongside school-level M.Sc. / research tracks and twice-yearly Ph.D. selections.\n\nForeign nationals consult JEE (Advanced) foreign-candidate rules for B.Tech. and IIT Goa’s PG/Ph.D. portals and Office of International Relations for graduate entry. Rules change frequently — verify current brochures and Student Visa requirements before acting.',
        sourceUrls: [
          'https://iitgoa.ac.in/postgraduate-programmes/',
          'https://iitgoa.ac.in/phd-programmes/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Goa offer Mathematics and Computing at the B.Tech. level?',
        answerEn:
          'Yes. IIT Goa’s School of Mathematics and Computer Science hosts both B.Tech. in Computer Science & Engineering and B.Tech. in Mathematics and Computing via JEE (Advanced).',
        sourceUrls: [
          'https://iitgoa.ac.in/school-of-mathematics-and-computer-science-page/',
          'https://iitgoa.ac.in/undergraduate-programmes/',
        ],
      },
      {
        questionEn: 'Is there a Goa state-domicile reservation at IIT Goa?',
        answerEn:
          'No. Like every IIT, IIT Goa allocates undergraduate seats on an All-India JEE (Advanced) basis without state-domicile quotas.',
        sourceUrls: ['https://iitgoa.ac.in/undergraduate-programmes/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['iit-goa', 'nit-goa', 'iit-bombay'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-bombay',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'About Us & Academic Schools — IIT Goa', url: 'https://iitgoa.ac.in/about-us/' },
      { label: 'School of Mathematics & Computer Science — IIT Goa', url: 'https://iitgoa.ac.in/school-of-mathematics-and-computer-science-page/' },
      { label: 'Undergraduate Programmes — IIT Goa', url: 'https://iitgoa.ac.in/undergraduate-programmes/' },
      { label: 'Postgraduate Programmes — IIT Goa', url: 'https://iitgoa.ac.in/postgraduate-programmes/' },
      { label: 'Ph.D. Programmes — IIT Goa', url: 'https://iitgoa.ac.in/phd-programmes/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIT Goa admission', 'IIT Goa Mathematics and Computing', 'IIT Goa Farmagudi Ponda', 'IIT Goa MTech PhD'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iit-dharwad',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIT Dharwad Admission Guide: B.Tech., BS-MS, Exec MTech',
    descriptionEn:
      'Step-by-step guide to IIT Dharwad in Karnataka: JEE Advanced B.Tech. & Interdisciplinary BS-MS, JAM M.Sc., GATE/Executive M.Tech., M.Tech. by Research & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Permanent campus departments & HEART unit in Dharwad',
        bodyEn:
          'Located on its permanent green campus in Dharwad, Karnataka, IIT Dharwad spans CSE; Electrical, Electronics & Communication Engineering (EECE); Mechanical, Materials & Aerospace Engineering; Civil & Infrastructure; Chemical Engineering; Biosciences & Bioengineering; Mathematics; Physics; Chemistry; and Humanities, Economics, Arts & Rural Technologies (HEART).',
        sourceUrls: [
          'https://www.iitdh.ac.in/about-us',
          'https://www.iitdh.ac.in/departments',
        ],
      },
      {
        headingEn: 'JoSAA B.Tech. branches & five-year Interdisciplinary BS-MS',
        audience: 'domestic',
        bodyEn:
          'Candidates qualifying JEE (Advanced) bid through JoSAA for IIT Dharwad’s four-year B.Tech. degrees (including CSE, Mathematics & Computing, EECE, Mechanical, Engineering Physics, Chemical & Biochemical, and Civil & Infrastructure) as well as its five-year Interdisciplinary BS-MS programme.',
        sourceUrls: [
          'https://www.iitdh.ac.in/programs',
          'https://www.iitdh.ac.in/admission-cutoff-history',
        ],
      },
      {
        headingEn: 'M.Sc., M.Tech., Executive M.Tech., M.Tech.(R) & Ph.D. tracks',
        bodyEn:
          'Graduate admissions encompass two-year M.Sc. (via IIT JAM), regular M.Tech. (GATE + COAP), Executive M.Tech. for working professionals, research-based M.Tech. by Research (MS), and semester Ph.D. fellowships.\n\nForeign passport holders verify JEE (Advanced) foreign-national rules for UG and IIT Dharwad’s PG/Ph.D. portals for graduate research. Rules change frequently — check official cut-off/brochure updates on `iitdh.ac.in` before acting.',
        sourceUrls: ['https://www.iitdh.ac.in/programs'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIT Dharwad offer a five-year BS-MS degree via JEE Advanced?',
        answerEn:
          'Yes. IIT Dharwad’s Academic Programs page lists a five-year Interdisciplinary BS-MS alongside its four-year B.Tech. programmes.',
        sourceUrls: ['https://www.iitdh.ac.in/programs'],
      },
      {
        questionEn: 'What working-professional master’s option is offered at IIT Dharwad?',
        answerEn:
          'IIT Dharwad offers an Executive M.Tech. track alongside regular GATE M.Tech. and M.Tech. by Research programmes.',
        sourceUrls: ['https://www.iitdh.ac.in/programs'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'jee-advanced', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['iit-dharwad', 'nit-surathkal', 'iisc-bangalore'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nit-surathkal',
      'how-to-get-admission-in-iisc-bangalore',
    ],
    sources: [
      { label: 'About IIT Dharwad', url: 'https://www.iitdh.ac.in/about-us' },
      { label: 'Academic Departments — IIT Dharwad', url: 'https://www.iitdh.ac.in/departments' },
      { label: 'Academic Programs (B.Tech., BS-MS, M.Sc., Exec M.Tech. & Ph.D.) — IIT Dharwad', url: 'https://www.iitdh.ac.in/programs' },
      { label: 'Admissions Cutoff History — IIT Dharwad', url: 'https://www.iitdh.ac.in/admission-cutoff-history' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIT Dharwad admission', 'IITDH BS MS JEE Advanced', 'IIT Dharwad Executive MTech', 'IIT Dharwad EECE CSE'],
    tags: ['jee', 'university-specific-admissions'],
  },

  // ─────────────────────────── NITs (9) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-svnit-surat',
    category: 'admissions',
    region: 'india',
    titleEn: 'SVNIT Surat Guide: Ichchhanath B.Tech., AI & 5-Yr M.Sc.',
    descriptionEn:
      'Applying to Sardar Vallabhbhai NIT Surat in Gujarat: Ichchhanath 12-department profile, JEE Main B.Tech. (including standalone AI) & 5-year M.Sc., MBA & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Twelve Ichchhanath faculties & standalone Artificial Intelligence',
        bodyEn:
          'Chartered in 1961 along Surat-Dumas Road at Ichchhanath in southern Gujarat, Sardar Vallabhbhai National Institute of Technology (SVNIT) organises teaching across twelve full departments — featuring an independent Department of Artificial Intelligence beside Computer Science, Electronics, Electrical, Mechanical, Chemical, Civil, Physics, Chemistry, Mathematics, Management Studies, and Humanities.',
        sourceUrls: [
          'https://www.svnit.ac.in/web/about-us.php',
          'https://www.svnit.ac.in/web/hod.php',
        ],
      },
      {
        headingEn: 'Gujarat & nationwide JEE Main entry to B.Tech. and 5-year M.Sc.',
        audience: 'domestic',
        bodyEn:
          'School-leavers holding JEE (Main) Paper 1 scores bid in JoSAA and CSAB rounds (split evenly between Gujarat schooling domicile and nationwide pools) for SVNIT’s four-year engineering majors — including B.Tech. Artificial Intelligence — as well as five-year Integrated M.Sc. tracks in Physics, Chemistry, and Mathematics.',
        sourceUrls: ['https://www.svnit.ac.in/web/admission.php'],
      },
      {
        headingEn: 'Postgraduate GATE/JAM counselling, DMS MBA, doctorates & diaspora entry',
        bodyEn:
          'Master of Technology specializations recruit GATE qualifiers on CCMT, two-year M.Sc. cohorts recruit JAM qualifiers on CCMN, and SVNIT’s Department of Management Studies and Academic Section run separate selections for MBA and doctoral research.\n\nDiaspora (NRI/OCI/PIO) and overseas passport holders apply via DASA, Study in India, or ICCR fellowships. Always cross-check active circulars on `svnit.ac.in` prior to registration.',
        sourceUrls: [
          'https://www.svnit.ac.in/web/admission.php',
          'https://www.svnit.ac.in/web/academic_section.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Class 12 students join SVNIT Surat’s 5-year Integrated M.Sc. courses?',
        answerEn:
          'Five-year Integrated M.Sc. degrees in Chemistry, Mathematics, and Physics admit directly from JEE (Main) Paper 1 merit lists during JoSAA and CSAB counselling.',
        sourceUrls: ['https://www.svnit.ac.in/web/admission.php'],
      },
      {
        questionEn: 'Is Artificial Intelligence taught inside CSE or its own department at SVNIT?',
        answerEn:
          'SVNIT Surat runs Artificial Intelligence as a standalone academic department distinct from Computer Science and Engineering.',
        sourceUrls: ['https://www.svnit.ac.in/web/hod.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['svnit-surat', 'daiict-gandhinagar', 'vnit-nagpur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-daiict-gandhinagar',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About Us (1961) — SVNIT Surat', url: 'https://www.svnit.ac.in/web/about-us.php' },
      { label: 'Departments & Heads — SVNIT Surat', url: 'https://www.svnit.ac.in/web/hod.php' },
      { label: 'Admissions (JoSAA, CSAB, CCMT, DASA & SII) — SVNIT Surat', url: 'https://www.svnit.ac.in/web/admission.php' },
      { label: 'Academic Section — SVNIT Surat', url: 'https://www.svnit.ac.in/web/academic_section.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['SVNIT Surat admission', 'SVNIT Integrated MSc JEE Main', 'SVNIT Artificial Intelligence BTech', 'SVNIT DASA'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-manit-bhopal',
    category: 'admissions',
    region: 'india',
    titleEn: 'MANIT Bhopal Admission Guide: B.Tech., B.Arch., B.Plan. & PG',
    descriptionEn:
      'Step-by-step guide to Maulana Azad NIT Bhopal: JEE Main Paper 1 & 2 for B.Tech., B.Arch. & B.Plan., NIMCET MCA, CCMT M.Tech./M.Plan., MBA & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Fifteen engineering, planning, science & management units in Bhopal',
        bodyEn:
          'Started in 1960 in Bhopal, Madhya Pradesh, Maulana Azad National Institute of Technology (MANIT) spans Architecture & Planning, Biological Science & Engineering, Energy Science & Engineering, Materials & Metallurgical, CSE, ECE, Electrical, Mechanical, Chemical, Civil, Mathematics/Bioinformatics & Computer Applications, Physics, Chemistry, HSS, and Management Studies (DMS).',
        sourceUrls: [
          'https://www.manit.ac.in/history',
          'https://www.manit.ac.in/civil-engineering-department',
          'https://www.manit.ac.in/about-us',
        ],
      },
      {
        headingEn: 'Three JoSAA UG degree formats: B.Tech., B.Arch. & B.Plan.',
        audience: 'domestic',
        bodyEn:
          'MANIT Bhopal is one of the select NITs offering all three JEE (Main) undergraduate degree tracks through JoSAA and CSAB under Madhya Pradesh Home-State and Other-State pools: four-year B.Tech. (Paper 1), five-year B.Arch. (Paper 2A), and four-year Bachelor of Planning — B.Plan. (Paper 2B), plus Dual-Degree Mathematics & Data Science.',
        sourceUrls: ['https://www.manit.ac.in/content/ug-program'],
      },
      {
        headingEn: 'CCMT M.Tech./M.Plan., NIMCET MCA, CCMN M.Sc., MBA & DASA',
        bodyEn:
          'Graduate channels cover M.Tech. and M.Plan. via CCMT (GATE), three-year/two-year MCA via NIMCET, M.Sc. via CCMN (JAM), two-year MBA via MANIT DMS (CAT/MAT/CMAT + GD/PI), and Ph.D. research.\n\nOverseas, NRI, and OCI/PIO applicants coordinate entry via DASA, ICCR, or Study in India with MANIT’s Admission Section. Rules change frequently — verify official schedules on `manit.ac.in` before acting.',
        sourceUrls: [
          'https://www.manit.ac.in/content/pg-programm',
          'https://www.manit.ac.in/admission-section',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does MANIT Bhopal offer both B.Arch. and B.Plan. alongside B.Tech.?',
        answerEn:
          'Yes. MANIT’s Department of Architecture & Planning admits students to five-year B.Arch. (JEE Main Paper 2A) and four-year B.Plan. (JEE Main Paper 2B) via JoSAA and CSAB.',
        sourceUrls: ['https://www.manit.ac.in/content/ug-program'],
      },
      {
        questionEn: 'Which national exam is required for MCA at MANIT Bhopal?',
        answerEn:
          'MCA seats at MANIT Bhopal are allotted through the NIT MCA Common Entrance Test (NIMCET).',
        sourceUrls: ['https://www.manit.ac.in/content/pg-programm'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['manit-bhopal', 'iiser-bhopal', 'iiitdm-jabalpur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-bhopal',
      'b-arch-architecture-course-guide',
    ],
    sources: [
      { label: 'History — MANIT Bhopal', url: 'https://www.manit.ac.in/history' },
      { label: 'Civil Engineering (started 1960) — MANIT Bhopal', url: 'https://www.manit.ac.in/civil-engineering-department' },
      { label: 'About Us & Departments — MANIT Bhopal', url: 'https://www.manit.ac.in/about-us' },
      { label: 'UG Program (B.Tech., B.Arch. & B.Plan.) — MANIT Bhopal', url: 'https://www.manit.ac.in/content/ug-program' },
      { label: 'PG Program (M.Tech., M.Plan., MCA & MBA) — MANIT Bhopal', url: 'https://www.manit.ac.in/content/pg-programm' },
      { label: 'Admission Section — MANIT Bhopal', url: 'https://www.manit.ac.in/admission-section' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['MANIT Bhopal admission', 'MANIT BPlan BArch JEE Paper 2', 'MANIT Bhopal NIMCET MCA', 'MANIT DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-raipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Raipur Admission Guide: Mining, BioMed, B.Arch. & PG',
    descriptionEn:
      'Applying to NIT Raipur in Chhattisgarh (founded 1956): 12 B.Tech. branches (Mining, Bio-Medical, CSE, IT) & B.Arch., Applied Geology M.Sc., NIMCET MCA & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: '1956 Mining & Metallurgy heritage across 18 departments in Raipur',
        bodyEn:
          'Founded in 1956 as the Government College of Mining and Metallurgy in Raipur, Chhattisgarh, NIT Raipur spans 18 departments — including Mining Engineering, Metallurgical & Materials, Applied Geology, Bio Medical Engineering, Bio Technology, Architecture & Planning, CSE, IT, ECE, Electrical, Mechanical, Chemical, Civil, Computer Applications, Sciences, and HSS.',
        sourceUrls: [
          'https://nitrr.ac.in/genesis.php',
          'https://nitrr.ac.in/aboutus.php',
          'https://nitrr.ac.in/aboutcse.php',
        ],
      },
      {
        headingEn: 'Chhattisgarh & All-India JoSAA/CSAB B.Tech. and B.Arch. seats',
        audience: 'domestic',
        bodyEn:
          'Four-year B.Tech. seats across 12 engineering disciplines (JEE Main Paper 1) and five-year B.Arch. seats (JEE Main Paper 2A) divide between Chhattisgarh Home-State and Other-State quotas through JoSAA rounds and CSAB Special Rounds.',
        sourceUrls: ['https://nitrr.ac.in/admission.php'],
      },
      {
        headingEn: 'CCMT M.Tech., Applied Geology / JAM M.Sc., NIMCET MCA & DASA',
        bodyEn:
          'Postgraduate admissions route M.Tech. (including Applied Geology M.Tech.) via GATE/CCMT, M.Sc. via IIT JAM/CCMN, and MCA via NIMCET, alongside twice-yearly Ph.D. intakes.\n\nForeign nationals, PIO/OCI cardholders, and NRIs enter undergraduate engineering/architecture cohorts via DASA. Rules change frequently — check `nitrr.ac.in/admission.php` and DASA circulars before acting.',
        sourceUrls: ['https://nitrr.ac.in/admission.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialized resource and health-engineering B.Tech. branches are taught at NIT Raipur?',
        answerEn:
          'Beyond core IT/CSE/ECE/Mechanical branches, NIT Raipur offers B.Tech. degrees in Mining Engineering, Metallurgical & Materials Engineering, Bio Medical Engineering, and Bio Technology.',
        sourceUrls: ['https://nitrr.ac.in/aboutus.php'],
      },
      {
        questionEn: 'How are MCA and M.Sc. admissions conducted at NIT Raipur?',
        answerEn:
          'MCA seats fill through NIMCET counselling, while M.Sc. seats fill through CCMN based on IIT JAM scores.',
        sourceUrls: ['https://nitrr.ac.in/admission.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['nit-raipur', 'iim-raipur', 'hnlu-raipur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-raipur',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'Genesis (1956) — NIT Raipur', url: 'https://nitrr.ac.in/genesis.php' },
      { label: 'About Institute & 18 Departments — NIT Raipur', url: 'https://nitrr.ac.in/aboutus.php' },
      { label: 'Admissions (JoSAA, CCMT, CCMN, NIMCET & DASA) — NIT Raipur', url: 'https://nitrr.ac.in/admission.php' },
      { label: 'Department of CSE — NIT Raipur', url: 'https://nitrr.ac.in/aboutcse.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Raipur admission', 'NITRR Mining BioMedical BTech', 'NIT Raipur BArch NIMCET MCA', 'NIT Raipur DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-delhi',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Delhi Guide: Narela NH-44 Campus, Delhi Quota & PG',
    descriptionEn:
      'Step-by-step roadmap to National Institute of Technology Delhi on NH-44 Narela: why it uses JoSAA/CSAB (not JAC Delhi), 50% NCT quota, Aerospace/AI & M.Tech.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Permanent NH-44 Narela academic complex & Aerospace/AI divisions',
        bodyEn:
          'Founded in 2010 along National Highway 44 in North Delhi’s Narela sub-city, National Institute of Technology Delhi organises study and labs across Computer Science & Engineering, Electronics & Communication / AI & Data Science, Electrical Engineering, Civil Engineering, a combined Mechanical & Aerospace Engineering division, and Applied Sciences, Humanities & Management.',
        sourceUrls: [
          'https://nitdelhi.ac.in/institute/about/nit',
          'https://nitdelhi.ac.in/academics/departments',
        ],
      },
      {
        headingEn: 'Why Class 12 applicants use JoSAA (never JAC Delhi) for NCT quota',
        audience: 'domestic',
        bodyEn:
          'A frequent point of confusion for capital-region students: whereas Delhi Government technical universities (DTU, NSUT, IGDTUW, IIIT-Delhi) counsel via JAC Delhi, NIT Delhi is a central NIT whose undergraduate intake splits 50% for students who completed Class 12 inside NCT of Delhi and 50% for other states exclusively inside **JoSAA and CSAB** on JEE (Main) Paper 1 scores.',
        sourceUrls: ['https://nitdelhi.ac.in/academics/services/admissions'],
      },
      {
        headingEn: 'Postgraduate GATE specializations, part-time/full-time doctorates & DASA',
        bodyEn:
          'Graduate M.Tech. tracks recruit GATE qualifiers via CCMT supplemented by institute self-sponsored rounds when seats remain, while winter and monsoon doctoral calls welcome full-time fellows and working NCR researchers.\n\nNRI, CIWG, OCI/PIO, and foreign passport holders apply via DASA, Study in India, or ICCR. Review live registration notices on `nitdelhi.ac.in` ahead of each counselling round.',
        sourceUrls: [
          'https://nitdelhi.ac.in/academics/programs?type=pg',
          'https://nitdelhi.ac.in/academics/services/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does JAC Delhi counsel NIT Delhi undergraduate seats?',
        answerEn:
          'No. NIT Delhi allocates its 50% NCT of Delhi quota and 50% outside-Delhi quota solely through JoSAA and CSAB Special Rounds, separate from JAC Delhi.',
        sourceUrls: ['https://nitdelhi.ac.in/academics/services/admissions'],
      },
      {
        questionEn: 'Which aerospace-related department exists at NIT Delhi?',
        answerEn:
          'NIT Delhi operates a joint Department of Mechanical and Aerospace Engineering alongside CSE, ECE, Electrical, and Civil Engineering.',
        sourceUrls: ['https://nitdelhi.ac.in/academics/departments'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['nit-delhi', 'nsut-delhi', 'iiit-delhi'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nsut-delhi',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About NIT Delhi (2010)', url: 'https://nitdelhi.ac.in/institute/about/nit' },
      { label: 'Academic Departments — NIT Delhi', url: 'https://nitdelhi.ac.in/academics/departments' },
      { label: 'Postgraduate Programs — NIT Delhi', url: 'https://nitdelhi.ac.in/academics/programs?type=pg' },
      { label: 'Admissions & Registration — NIT Delhi', url: 'https://nitdelhi.ac.in/academics/services/admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Delhi admission', 'NIT Delhi JoSAA vs JAC Delhi', 'NIT Delhi Narela BTech', 'NIT Delhi CCMT DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-goa',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Goa Admission Guide: Cuncolim B.Tech., M.Tech. & DASA',
    descriptionEn:
      'Step-by-step guide to NIT Goa at Cuncolim: JoSAA/CSAB B.Tech. (Goa/UT Home-State & All-India pools), CCMT & Non-GATE M.Tech., Ph.D. & DASA admissions.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Permanent campus at Cuncolim in South Goa (2010)',
        bodyEn:
          'Established in 2010 and operating from its permanent campus at Cuncolim, South Goa, National Institute of Technology Goa teaches across five engineering departments — CSE, Electrical & Electronics (EEE), Electronics & Communication (ECE), Mechanical, and Civil Engineering — supported by Applied Sciences and Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.nitgoa.ac.in/about.html',
          'https://www.nitgoa.ac.in/academics/departments.html',
        ],
      },
      {
        headingEn: 'JoSAA & CSAB B.Tech. seats (Goa + designated UT Home-State pool)',
        audience: 'domestic',
        bodyEn:
          'Indian nationals enter NIT Goa’s five B.Tech. disciplines on JEE (Main) Paper 1 ranks via JoSAA and CSAB counselling, where the Home-State quota covers Goa alongside designated Union Territories (Daman & Diu, Dadra & Nagar Haveli, and Lakshadweep as per JoSAA business rules).',
        sourceUrls: ['https://www.nitgoa.ac.in/admissions/josaa.html'],
      },
      {
        headingEn: 'CCMT & Non-GATE M.Tech., Ph.D. & JEE-based DASA intake',
        bodyEn:
          'M.Tech. admissions in CSE, VLSI, and Power Electronics & Power Systems run via GATE/CCMT supplemented by NIT Goa’s Sponsored and Self-Financed (Non-GATE) rounds; Ph.D. candidates sit written tests and interviews.\n\nForeign nationals, PIOs, OCIs, and NRIs apply for undergraduate B.Tech. seats under the DASA scheme (`nitgoa.ac.in/admissions/dasa.html`). Rules change frequently — verify current JoSAA and DASA brochures before acting.',
        sourceUrls: [
          'https://www.nitgoa.ac.in/admissions/mtech.html',
          'https://www.nitgoa.ac.in/admissions/phd.html',
          'https://www.nitgoa.ac.in/admissions/dasa.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NIT Goa admit Non-GATE or sponsored candidates into M.Tech.?',
        answerEn:
          'Yes. Alongside regular GATE/CCMT seats, NIT Goa publishes separate institute notifications for Sponsored and Self-Financed (Non-GATE) M.Tech. seats.',
        sourceUrls: ['https://www.nitgoa.ac.in/admissions/mtech.html'],
      },
      {
        questionEn: 'How do NRI and foreign students enter B.Tech. at NIT Goa?',
        answerEn:
          'Eligible NRI, PIO/OCI, CIWG, and foreign-national candidates apply through Direct Admission of Students Abroad (DASA) using JEE (Main) ranks as per DASA rules.',
        sourceUrls: ['https://www.nitgoa.ac.in/admissions/dasa.html'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['nit-goa', 'iit-goa', 'bits-pilani-goa'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-goa',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About NIT Goa (2010)', url: 'https://www.nitgoa.ac.in/about.html' },
      { label: 'Academic Departments — NIT Goa', url: 'https://www.nitgoa.ac.in/academics/departments.html' },
      { label: 'JoSAA / CSAB B.Tech. Admissions — NIT Goa', url: 'https://www.nitgoa.ac.in/admissions/josaa.html' },
      { label: 'M.Tech. Admissions — NIT Goa', url: 'https://www.nitgoa.ac.in/admissions/mtech.html' },
      { label: 'Ph.D. Admissions — NIT Goa', url: 'https://www.nitgoa.ac.in/admissions/phd.html' },
      { label: 'DASA International Admissions — NIT Goa', url: 'https://www.nitgoa.ac.in/admissions/dasa.html' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Goa admission', 'NIT Goa Cuncolim BTech', 'NIT Goa DASA CIWG', 'NIT Goa MTech VLSI'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-nit-agartala',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Agartala Guide: Jirania BT-MT, BS-MS, ITEP & NIMCET',
    descriptionEn:
      'Exploring NIT Agartala at Barjala, Jirania: 13 departments, five-year Computational Math & Engineering Physics Dual Degrees, BS-MS, NCET ITEP, MCA & MBA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Barjala Jirania wooded campus & Production / Bio / E&I faculties',
        bodyEn:
          'Converted from Tripura Engineering College into a central NIT at Barjala, Jirania outside Agartala, NIT Agartala houses thirteen academic units — spanning Bio Engineering, Production Engineering, Electronics & Instrumentation (EIE), Chemical, Civil, CSE, Electrical, ECE, and Mechanical, plus Physics, Chemistry, Mathematics, and Management, Humanities & Social Sciences (MHSS).',
        sourceUrls: [
          'https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=c&ItemID=m',
          'https://www.nita.ac.in/Userpanel/department.aspx',
        ],
      },
      {
        headingEn: 'Five-year BT-MT & BS-MS Dual Degrees, 4-year B.Tech. & NCET ITEP',
        audience: 'domestic',
        bodyEn:
          'Beyond nine four-year engineering majors, JEE (Main) Paper 1 candidates in JoSAA/CSAB (Tripura and outside-Tripura quotas) can lock five-year B.Tech.-M.Tech. tracks in Computational Mathematics or Engineering Physics, or five-year BS-MS science degrees in Physics, Chemistry, and Mathematics & Computing — while future schoolteachers join the four-year B.Sc.-B.Ed. (ITEP) via NTA NCET.',
        sourceUrls: ['https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=sc&ItemID=cgk'],
      },
      {
        headingEn: 'NIMCET MCA, MHSS MBA, GATE/JAM Master’s & Visvesvaraya Ph.D.',
        bodyEn:
          'Graduate applicants enter MCA via NIMCET, two-year MBA via MHSS shortlisting (CAT/MAT/CMAT/GMAT + GD/PI), M.Tech. via CCMT, M.Sc. via CCMN, and doctoral research via institute and Visvesvaraya fellowships.\n\nInternational and diaspora students apply under DASA, ICCR, or Study in India. Consult `nita.ac.in` for current reporting dates.',
        sourceUrls: ['https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=ko&ItemID=cgk'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five-year dual-degree programmes are offered at NIT Agartala?',
        answerEn:
          'NIT Agartala offers five-year BT-MT tracks (Computational Mathematics, Engineering Physics) and five-year BS-MS science tracks (Physics, Chemistry, Mathematics & Computing) via JEE (Main) in JoSAA/CSAB.',
        sourceUrls: ['https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=sc&ItemID=cgk'],
      },
      {
        questionEn: 'How do candidates enter the four-year B.Sc.-B.Ed. (ITEP) at NIT Agartala?',
        answerEn:
          'Class 12 qualifiers sit the National Common Entrance Test (NCET) conducted by NTA and register during NIT Agartala’s ITEP counselling window.',
        sourceUrls: ['https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=sc&ItemID=cgk'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam', 'cat'],
    relatedCollegeSlugs: ['nit-agartala', 'iiit-agartala', 'nlut-agartala'],
    relatedGuideSlugs: [
      'csab-special-rounds-explained',
      'ccmn-msc-counselling-through-iit-jam-explained',
    ],
    sources: [
      { label: 'About NIT Agartala', url: 'https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=c&ItemID=m' },
      { label: 'Academic Departments — NIT Agartala', url: 'https://www.nita.ac.in/Userpanel/department.aspx' },
      { label: 'First-Year UG, Dual-Degree & ITEP Admission — NIT Agartala', url: 'https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=sc&ItemID=cgk' },
      { label: 'Postgraduate & Doctoral Admissions — NIT Agartala', url: 'https://www.nita.ac.in/UserPanel/DisplayPage.aspx?page=ko&ItemID=cgk' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Agartala admission', 'NITA BS MS Computational Mathematics', 'NIT Agartala ITEP NIMCET', 'NIT Agartala Tripura'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-meghalaya',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Meghalaya Guide: Sohra Campus, B.Tech., ITEP & CIR',
    descriptionEn:
      'Studying at NIT Meghalaya in Sohra (Cherrapunjee): East Khasi Hills permanent campus, 5 B.Tech. disciplines, NCET ITEP, CCMT/CCMN & International Relations.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'East Khasi Hills highland campus at Sohra (Cherrapunjee)',
        bodyEn:
          'Situated at Sohra (Cherrapunjee) in Meghalaya’s East Khasi Hills, National Institute of Technology Meghalaya brings together five engineering schools (Civil, Computer Science, Electrical, Electronics & Communication, Mechanical) with Chemical & Biological Sciences, Physics, Mathematics, Humanities, and Teacher Education.',
        sourceUrls: [
          'https://nitm.ac.in/page_details.php?page=about-nit',
          'https://nitm.ac.in/administration.php?p=head-of-departments-centers',
        ],
      },
      {
        headingEn: 'Meghalaya & Rest-of-India B.Tech. entry plus NCET B.Sc.-B.Ed.',
        audience: 'domestic',
        bodyEn:
          'Undergraduate engineering candidates apply with JEE (Main) Paper 1 percentiles in JoSAA and CSAB (divided into Meghalaya state schooling and Rest-of-India pools), whereas Integrated Teacher Education (four-year B.Sc.-B.Ed.) applicants qualify via NTA’s NCET exam.',
        sourceUrls: [
          'https://nitm.ac.in/page_details.php?page=admission',
          'https://nitm.ac.in/page_details.php?page=programmes-offered',
        ],
      },
      {
        headingEn: 'Sponsored & GATE M.Tech., JAM M.Sc., Ph.D. & CIR global desk',
        bodyEn:
          'Master of Technology seats fill through GATE/CCMT alongside institute sponsored/part-time seats, two-year M.Sc. degrees in Chemistry, Physics, and Mathematics fill via JAM/CCMN, and doctoral fellowships recruit twice a year.\n\nNIT Meghalaya’s Centre for International Relations (`CIR`) supports incoming DASA, Study in India, and ICCR students. Confirm current academic calendars on `nitm.ac.in` before applying.',
        sourceUrls: [
          'https://nitm.ac.in/page_details.php?page=programmes-offered',
          'https://nitm.ac.in/department.php?dept=center-for-international-relations',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where does NIT Meghalaya conduct classes?',
        answerEn:
          'NIT Meghalaya operates from its permanent campus at Sohra (Cherrapunjee) in East Khasi Hills, Meghalaya.',
        sourceUrls: ['https://nitm.ac.in/page_details.php?page=about-nit'],
      },
      {
        questionEn: 'How are M.Sc. Physics, Chemistry, and Mathematics seats filled at NIT Meghalaya?',
        answerEn:
          'Two-year M.Sc. seats are filled centrally through CCMN counselling using IIT JAM scores.',
        sourceUrls: ['https://nitm.ac.in/page_details.php?page=programmes-offered'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['nit-meghalaya', 'nehu-shillong', 'iit-guwahati'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-guwahati',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About NIT Meghalaya (Sohra)', url: 'https://nitm.ac.in/page_details.php?page=about-nit' },
      { label: 'Departments & Centres — NIT Meghalaya', url: 'https://nitm.ac.in/administration.php?p=head-of-departments-centers' },
      { label: 'Programmes Offered — NIT Meghalaya', url: 'https://nitm.ac.in/page_details.php?page=programmes-offered' },
      { label: 'Admissions — NIT Meghalaya', url: 'https://nitm.ac.in/page_details.php?page=admission' },
      { label: 'Centre for International Relations — NIT Meghalaya', url: 'https://nitm.ac.in/department.php?dept=center-for-international-relations' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Meghalaya admission', 'NITM Sohra BTech ITEP', 'NIT Meghalaya CCMT CCMN', 'NIT Meghalaya DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-manipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Manipur Guide: Langol Imphal Campus, B.Tech. & PhD',
    descriptionEn:
      'How to join NIT Manipur at Langol in Imphal West (opened August 2010): 5 engineering disciplines via JEE Main, CCMT/CCMN postgraduate entry & Visvesvaraya PhD.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Foothills campus at Langol in Imphal West (opened August 2010)',
        bodyEn:
          'Commencing classes in August 2010 and nestled on its 341-acre Langol foothills site in Imphal West, National Institute of Technology Manipur comprises nine departments: Civil, Computer Science, Electrical, Electronics & Communication, Mechanical, Physics, Chemistry, Mathematics, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://nitmanipur.ac.in/DisplayPage.aspx?page=c&ItemID=e',
          'https://nitmanipur.ac.in/DisplayPage.aspx?page=es&ItemID=m',
        ],
      },
      {
        headingEn: 'Undergraduate engineering entry for Manipur & outside-state students',
        audience: 'domestic',
        bodyEn:
          'Prospective undergraduates sit NTA JEE (Main) Paper 1 and select NIT Manipur’s Civil, CSE, EEE, ECE, or Mechanical majors during JoSAA rounds or CSAB Special vacancy rounds under either the Manipur Home-State quota or the Rest-of-India pool.',
        sourceUrls: ['https://nitmanipur.ac.in/DisplayPage.aspx?page=cm&ItemID=eg'],
      },
      {
        headingEn: 'Graduate M.Tech. & M.Sc. intakes plus MeitY Visvesvaraya doctorates',
        bodyEn:
          'Postgraduate engineers join M.Tech. specializations via CCMT (GATE), science graduates join M.Sc. Chemistry/Physics/Mathematics via CCMN (IIT JAM), and doctoral researchers apply under institute scholarships or the MeitY Visvesvaraya Ph.D. Scheme for Electronics & IT.\n\nEligible overseas and NRI applicants use DASA, Study in India, or ICCR nominations. Check `nitmanipur.ac.in` Academic Cell notices for physical verification dates.',
        sourceUrls: [
          'https://nitmanipur.ac.in/DisplayPage.aspx?page=cm&ItemID=eg',
          'https://nitmanipur.ac.in/DisplayPage.aspx?page=caacek&ItemID=gs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is NIT Manipur’s campus located in Imphal?',
        answerEn:
          'NIT Manipur’s permanent campus sits at Langol in Imphal West district, Manipur.',
        sourceUrls: ['https://nitmanipur.ac.in/DisplayPage.aspx?page=c&ItemID=e'],
      },
      {
        questionEn: 'What electronics/IT doctoral fellowship scheme runs at NIT Manipur?',
        answerEn:
          'Alongside regular institute fellowships, NIT Manipur hosts doctoral fellowships supported by the Ministry of Electronics & IT (MeitY) Visvesvaraya Ph.D. Scheme.',
        sourceUrls: ['https://nitmanipur.ac.in/DisplayPage.aspx?page=caacek&ItemID=gs'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'iit-jam'],
    relatedCollegeSlugs: ['nit-manipur', 'iiit-manipur', 'nit-agartala'],
    relatedGuideSlugs: [
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'ccmn-msc-counselling-through-iit-jam-explained',
    ],
    sources: [
      { label: 'Institute Profile (2010) — NIT Manipur', url: 'https://nitmanipur.ac.in/DisplayPage.aspx?page=c&ItemID=e' },
      { label: 'Academic Departments — NIT Manipur', url: 'https://nitmanipur.ac.in/DisplayPage.aspx?page=es&ItemID=m' },
      { label: 'Academics Overview — NIT Manipur', url: 'https://nitmanipur.ac.in/DisplayPage.aspx?page=cm&ItemID=eg' },
      { label: 'Ph.D. Regulations & Forms — NIT Manipur', url: 'https://nitmanipur.ac.in/DisplayPage.aspx?page=caacek&ItemID=gs' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Manipur admission', 'NIT Manipur Langol Imphal BTech', 'NIT Manipur MSc CCMN', 'NIT Manipur PhD'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nit-mizoram',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIT Mizoram Guide: Math & Computing, Chem Sci & M.Tech.',
    descriptionEn:
      'Joining NIT Mizoram in Aizawl: seven B.Tech. majors (including Mathematics & Computing and Chemical Science & Technology), CCMT vs Institute-Mode M.Tech. & PhD.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Chaltlang Aizawl academic blocks & seven B.Tech. curricula (2010)',
        bodyEn:
          'Started in 2010 in Aizawl, Mizoram, National Institute of Technology Mizoram has expanded beyond its original five engineering branches (CSE, ECE, EEE, Mechanical, Civil) to introduce four-year B.Tech. degrees in **Mathematics and Computing** and **Chemical Science and Technology**, backed by Basic Sciences and Humanities.',
        sourceUrls: [
          'https://nitmz.ac.in/the-institute/message-from-the-director/',
          'https://nitmz.ac.in/academics/programmes/',
        ],
      },
      {
        headingEn: 'Picking NIT Mizoram’s seven B.Tech. options in JoSAA & CSAB',
        audience: 'domestic',
        bodyEn:
          'Mizoram Class 12 qualifiers (Home-State quota) and applicants from across India (Other-State quota) bid on JEE (Main) Paper 1 ranks in JoSAA and CSAB for CSE, Mathematics & Computing, ECE, EEE, Mechanical, Civil, and Chemical Science & Technology.',
        sourceUrls: ['https://nitmz.ac.in/admissions/b-tech-admissions/'],
      },
      {
        headingEn: 'Dual M.Tech. entry (CCMT + Institute Mode) & doctoral calls',
        bodyEn:
          'Graduate engineers can enter NIT Mizoram’s M.Tech. specializations (such as CSE, Microelectronics & VLSI, Power & Energy, Thermal, Structural) either through centralized GATE/CCMT rounds or directly via NIT Mizoram’s **Institute Mode** (written test and interview for regular/sponsored seats); Ph.D. scholars recruit twice annually.\n\nOverseas and NRI candidates check central DASA/SII/ICCR lists and `nitmz.ac.in` notices prior to applying.',
        sourceUrls: [
          'https://nitmz.ac.in/admissions/m-tech-admissions/',
          'https://nitmz.ac.in/admissions/ph-d-admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two newer interdisciplinary B.Tech. degrees run at NIT Mizoram?',
        answerEn:
          'NIT Mizoram offers four-year B.Tech. degrees in Mathematics and Computing and in Chemical Science and Technology alongside CSE, ECE, EEE, Mechanical, and Civil.',
        sourceUrls: ['https://nitmz.ac.in/admissions/b-tech-admissions/'],
      },
      {
        questionEn: 'What is Institute Mode M.Tech. admission at NIT Mizoram?',
        answerEn:
          'Institute Mode is NIT Mizoram’s direct written-test and interview selection window for M.Tech. seats alongside centralized GATE/CCMT counselling.',
        sourceUrls: ['https://nitmz.ac.in/admissions/m-tech-admissions/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['nit-mizoram', 'mizoram-university', 'nit-agartala'],
    relatedGuideSlugs: [
      'csab-special-rounds-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'Director’s Message (2010) — NIT Mizoram', url: 'https://nitmz.ac.in/the-institute/message-from-the-director/' },
      { label: 'Academic Programmes — NIT Mizoram', url: 'https://nitmz.ac.in/academics/programmes/' },
      { label: 'B.Tech. Admissions — NIT Mizoram', url: 'https://nitmz.ac.in/admissions/b-tech-admissions/' },
      { label: 'M.Tech. Admissions (CCMT & Institute Mode) — NIT Mizoram', url: 'https://nitmz.ac.in/admissions/m-tech-admissions/' },
      { label: 'Ph.D. Admissions — NIT Mizoram', url: 'https://nitmz.ac.in/admissions/ph-d-admissions/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NIT Mizoram admission', 'NITMZ Mathematics and Computing BTech', 'NIT Mizoram Aizawl MTech', 'NIT Mizoram JoSAA'],
    tags: ['jee', 'university-specific-admissions'],
  },

  // ─────────────────────────── IIMs (5) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iim-rohtak',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Rohtak Admission Guide: PGP, IPMAT & 5-Year Law (IPL)',
    descriptionEn:
      'Complete guide to IIM Rohtak (Sunaria): CAT PGP selection, IPMAT Rohtak 5-year IPM, 5-year Integrated Programme in Law (IPL via CLAT/IPMAT), MMS & DPM.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Management, Public Policy & Integrated Law on the Sunaria campus',
        bodyEn:
          'Established in 2009 in Rohtak, Haryana, Indian Institute of Management Rohtak spans Economics & Public Policy, Finance & Accounting, MIS, Marketing & Strategy, Operations & Quantitative Techniques, and OB/HRM — and is the only IIM running a Bar Council-aligned Five-Year Integrated Programme in Law (BBA + LL.B.).',
        sourceUrls: [
          'https://iimrohtak.ac.in/about.php',
          'https://iimrohtak.ac.in/areas-of-specialisation.php',
        ],
      },
      {
        headingEn: 'After Class 12: 5-year IPM (IPMAT Rohtak) & 5-year IPL (CLAT/IPMAT)',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers can enter two five-year integrated tracks: the Integrated Programme in Management (IPM, selected via IIM Rohtak’s own IPMAT computer-based aptitude test + Personal Interview) and the Integrated Programme in Law (IPL, shortlisting via CLAT or IPMAT Rohtak + PI).',
        sourceUrls: ['https://iimrohtak.ac.in/ipm-admission.php'],
      },
      {
        headingEn: 'CAT PGP, Public Policy MMS, Sports Management & DPM (Ph.D.)',
        bodyEn:
          'Graduates apply separately on `iimrohtak.ac.in` alongside CAT for the two-year Post Graduate Programme (PGP), followed by Personal Interviews; executive and doctoral options include PGPx, Master of Management Studies (Public Policy), ePGDSM (Sports Management), and the Doctoral Programme in Management (DPM, accepting CAT/GRE/GMAT/GATE/UGC-JRF or IIMR-RAT).\n\nNRI, OCI, and foreign nationals check GMAT/SAT/international clauses in each programme brochure. Rules change frequently — verify deadlines directly on `iimrohtak.ac.in` before acting.',
        sourceUrls: [
          'https://iimrohtak.ac.in/pgp.php',
          'https://iimrohtak.ac.in/dpm-admission.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does IIM Rohtak admit students to its 5-year Integrated Programme in Law (IPL)?',
        answerEn:
          'Class 12 candidates apply on IIM Rohtak’s portal using either CLAT scores or IPMAT Rohtak scores, followed by Personal Interviews.',
        sourceUrls: ['https://iimrohtak.ac.in/ipm-admission.php'],
      },
      {
        questionEn: 'Does IIM Rohtak participate in CAP, or run its own PGP registration?',
        answerEn:
          'IIM Rohtak conducts its own standalone PGP registration and PI shortlisting on `iimrohtak.ac.in` using CAT percentiles.',
        sourceUrls: ['https://iimrohtak.ac.in/pgp.php'],
      },
    ],
    relatedExamSlugs: ['cat', 'ipmat', 'clat'],
    relatedCollegeSlugs: ['iim-rohtak', 'iim-indore', 'mdi-gurgaon'],
    relatedGuideSlugs: [
      'ipmat-and-integrated-bba-mba-guide',
      'how-to-get-admission-in-iim-indore',
    ],
    sources: [
      { label: 'About IIM Rohtak (2009)', url: 'https://iimrohtak.ac.in/about.php' },
      { label: 'Areas of Specialisation — IIM Rohtak', url: 'https://iimrohtak.ac.in/areas-of-specialisation.php' },
      { label: 'Post Graduate Programme (PGP) — IIM Rohtak', url: 'https://iimrohtak.ac.in/pgp.php' },
      { label: 'IPM & IPL Undergraduate Admissions — IIM Rohtak', url: 'https://iimrohtak.ac.in/ipm-admission.php' },
      { label: 'Doctoral Programme in Management (DPM) — IIM Rohtak', url: 'https://iimrohtak.ac.in/dpm-admission.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIM Rohtak admission', 'IPMAT Rohtak IPM', 'IIM Rohtak IPL CLAT BBA LLB', 'IIM Rohtak PGP CAT'],
    tags: ['mba', 'law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-kashipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Kashipur Admission Guide: MBA, MBA Analytics & PhD',
    descriptionEn:
      'Step-by-step guide to IIM Kashipur in Uttarakhand (est. 2011): CAT MBA, standalone MBA (Analytics) via CAT/GMAT, EMBA, EMBA Analytics, Ph.D. & Exec-PhD.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Eight academic areas on the Kundeshwari campus in Uttarakhand',
        bodyEn:
          'Established in 2011 in Kashipur, Udham Singh Nagar district, Uttarakhand, IIM Kashipur teaches across Communications, Economics, Finance & Accounting, IT & Systems, Marketing, Operations & Decision Sciences, OB & HRM, and Strategy.',
        sourceUrls: ['https://iimkashipur.ac.in/about-institute/about-us'],
      },
      {
        headingEn: 'Two-year residential MBA vs standalone MBA (Analytics)',
        audience: 'domestic',
        bodyEn:
          'Domestic candidates enter the two-year general MBA via CAT shortlisting and Personal Interviews. Separately on `iimkashipur.ac.in`, candidates apply to the two-year residential MBA (Analytics), which computes a dedicated composite shortlist from qualifying test scores (CAT or GMAT), Class 10/12/bachelor’s marks, work experience, diversity, and Personal Interview performance.',
        sourceUrls: [
          'https://iimkashipur.ac.in/academics/mba/mba-admission',
          'https://iimkashipur.ac.in/academics/mba-analytics/mba-analytics-admission',
        ],
      },
      {
        headingEn: 'EMBA, EMBA (Analytics), Ph.D. / Exec-PhD & overseas GMAT entry',
        bodyEn:
          'Working professionals apply to Executive MBA and Executive MBA (Analytics), while full-time Ph.D. and Executive Ph.D. scholars qualify via CAT, GMAT, GRE, GATE, or UGC-JRF/IIMB-RAT plus research interviews.\n\nOverseas applicants submit valid GMAT/GRE scores under IIM Kashipur’s international clauses. Rules change frequently — verify composite weights and Student Visa rules on `iimkashipur.ac.in` before acting.',
        sourceUrls: [
          'https://iimkashipur.ac.in/academics/mba-analytics/mba-analytics-admission',
          'https://iimkashipur.ac.in/academics/doctoral-programme/admission-procedure',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIM Kashipur’s MBA (Analytics) accept GMAT scores alongside CAT?',
        answerEn:
          'Yes. Unlike the general domestic MBA (which requires CAT), IIM Kashipur’s standalone MBA (Analytics) application accepts either CAT or GMAT scores.',
        sourceUrls: ['https://iimkashipur.ac.in/academics/mba-analytics/mba-analytics-admission'],
      },
      {
        questionEn: 'What doctoral programmes are offered at IIM Kashipur?',
        answerEn:
          'IIM Kashipur offers both a full-time residential Ph.D. and a non-residential Executive Ph.D. (Exec-PhD) across eight management areas.',
        sourceUrls: ['https://iimkashipur.ac.in/academics/doctoral-programme/admission-procedure'],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'gre', 'gate'],
    relatedCollegeSlugs: ['iim-kashipur', 'iim-lucknow', 'iim-raipur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-lucknow',
      'how-to-get-admission-in-iim-raipur',
    ],
    sources: [
      { label: 'About IIM Kashipur (2011) & Areas', url: 'https://iimkashipur.ac.in/about-institute/about-us' },
      { label: 'MBA Admission — IIM Kashipur', url: 'https://iimkashipur.ac.in/academics/mba/mba-admission' },
      { label: 'MBA (Analytics) Admission — IIM Kashipur', url: 'https://iimkashipur.ac.in/academics/mba-analytics/mba-analytics-admission' },
      { label: 'Doctoral Programme Admission Procedure — IIM Kashipur', url: 'https://iimkashipur.ac.in/academics/doctoral-programme/admission-procedure' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIM Kashipur admission', 'IIM Kashipur MBA Analytics GMAT CAT', 'IIM Kashipur Exec PhD', 'IIM Uttarakhand'],
    tags: ['mba', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-visakhapatnam',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Visakhapatnam Guide: Gambheeram PGP, PGPMCI & EMBA',
    descriptionEn:
      'Joining IIM Visakhapatnam on the Gambheeram coast: IDeAL analytics lab, multi-stage CAT PGP shortlisting, Modular PGPMCI, PGDMEx, EMBA & doctoral research.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Coastal Gambheeram campus, IIMV FIELD incubator & IDeAL lab',
        bodyEn:
          'Operating from its permanent Valley of Knowledge campus at Gambheeram in Visakhapatnam, Andhra Pradesh (mentored at inception by IIM Bangalore), Indian Institute of Management Visakhapatnam pairs its residential two-year PGP with startup incubation (IIMV FIELD) and the Interdisciplinary Decision Sciences & Analytics Lab (IDeAL).',
        sourceUrls: [
          'https://iimv.ac.in/about/about-imv',
          'https://iimv.ac.in/Faculty-Research',
        ],
      },
      {
        headingEn: 'How IIMV’s three-phase CAT PGP process & PI score-sharing work',
        audience: 'domestic',
        bodyEn:
          'Test-takers who tick IIM Visakhapatnam on their CAT registration and clear sectional/total percentile thresholds receive a Phase-1 reconfirmation invite on `iimv.ac.in`; Phase-2 builds a pre-PI rank from CAT weightage, Class 10/12/bachelor’s records, diversity, and salaried tenure, and Phase-3 conducts Personal Interviews (or adopts PI scores from participating older IIMs).\n\nExperienced managers apply separately for Modular PGPMCI, PGDMEx, EMBA, and Executive Ph.D.',
        sourceUrls: ['https://iimv.ac.in/programs/pgp/admissions/pgp-adms-adm-prcs-crtra'],
      },
      {
        headingEn: 'Residential Ph.D. areas & International Relations exchange/GMAT',
        bodyEn:
          'Doctoral scholars apply across Decision Sciences, Economics, Entrepreneurship, Finance, Information Systems, Marketing, OB & HR, Production & Operations, Public Policy, and Strategy using CAT, GRE, GMAT, GATE, JRF, or IIMB Test scores.\n\nInternational and exchange students consult `iimv.ac.in/about/international-relations` and annual PGP/Ph.D. overseas clauses before applying.',
        sourceUrls: [
          'https://iimv.ac.in/programs/doctoral-program-phd/admission/admission-process-criteria',
          'https://iimv.ac.in/about/international-relations',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIM Visakhapatnam accept Personal Interview scores from designated older IIMs?',
        answerEn:
          'Under IIMV’s published PGP admission policy, candidates interviewed by designated older IIMs may have their PI scores factored in without sitting a duplicate IIMV interview, as specified each cycle.',
        sourceUrls: ['https://iimv.ac.in/programs/pgp/admissions/pgp-adms-adm-prcs-crtra'],
      },
      {
        questionEn: 'What modular and executive diplomas run at IIM Visakhapatnam?',
        answerEn:
          'Alongside its residential PGP and Ph.D., IIMV runs EMBA, PGPMCI (Modular), PGDMEx, and Executive Ph.D. programmes.',
        sourceUrls: [
          'https://iimv.ac.in/programs/pgp/admissions/pgp-adms-adm-prcs-crtra',
          'https://iimv.ac.in/programs/doctoral-program-phd/admission/admission-process-criteria',
        ],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat', 'gre', 'gate'],
    relatedCollegeSlugs: ['iim-visakhapatnam', 'iim-bangalore', 'dsnlu-visakhapatnam'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-bangalore',
      'how-to-get-admission-in-dsnlu-visakhapatnam',
    ],
    sources: [
      { label: 'About IIM Visakhapatnam', url: 'https://iimv.ac.in/about/about-imv' },
      { label: 'Faculty & Research (IDeAL) — IIM Visakhapatnam', url: 'https://iimv.ac.in/Faculty-Research' },
      { label: 'PGP Admission Process & Criteria — IIM Visakhapatnam', url: 'https://iimv.ac.in/programs/pgp/admissions/pgp-adms-adm-prcs-crtra' },
      { label: 'Ph.D. Admission Criteria — IIM Visakhapatnam', url: 'https://iimv.ac.in/programs/doctoral-program-phd/admission/admission-process-criteria' },
      { label: 'International Relations — IIM Visakhapatnam', url: 'https://iimv.ac.in/about/international-relations' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIM Visakhapatnam admission', 'IIMV PGP CAT process', 'IIM Vizag Gambheeram', 'IIMV EMBA PhD'],
    tags: ['mba', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-sambalpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Sambalpur Admission Guide: 4-Yr B.S. AI/Policy & MBA',
    descriptionEn:
      'Complete guide to IIM Sambalpur in Odisha: 4-year B.S. in Data Science & AI (JEE Main) and B.S. in Management & Public Policy (CUET-UG), CAT MBA/MBA-BA & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Basantpur Sambalpur campus & four-year undergraduate B.S. degrees',
        bodyEn:
          'Operating from its permanent campus at Basantpur in Sambalpur, Odisha (with an executive centre in New Delhi), IIM Sambalpur combines NEP-aligned four-year residential undergraduate Bachelor of Science degrees with MBA, Business Analytics, executive, and doctoral programmes.',
        sourceUrls: [
          'https://iimsambalpur.ac.in/about/about-iim-sambalpur',
          'https://iimsambalpur.ac.in/about/at-a-glance',
        ],
      },
      {
        headingEn: 'Undergraduate B.S. Data Science & AI (JEE Main) and Public Policy (CUET)',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers apply directly to IIM Sambalpur for two distinct four-year honours degrees: B.S. in Data Science & Artificial Intelligence (admitting via JEE Main scores) and B.S. in Management & Public Policy (admitting via NTA CUET-UG scores).',
        sourceUrls: ['https://iimsambalpur.ac.in/about/about-iim-sambalpur'],
      },
      {
        headingEn: 'CAT MBA & MBA-BA, Working-Professional MBA, Ph.D. & overseas entry',
        bodyEn:
          'Postgraduate admissions cover the two-year MBA and MBA in Business Analytics (shortlisted via CAT and Personal Interviews), Executive MBA, MBA for Working Professionals (Delhi campus / blended), and Ph.D. / Executive Ph.D.\n\nInternational and NRI applicants consult programme-specific SAT/GMAT/GRE and International Connect policies on `iimsambalpur.ac.in`. Rules change frequently — verify annual admission policies before acting.',
        sourceUrls: [
          'https://iimsambalpur.ac.in/programmes/mba',
          'https://iimsambalpur.ac.in/centres/responsible-business',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance tests are used for IIM Sambalpur’s two four-year B.S. degrees?',
        answerEn:
          'B.S. in Data Science & AI uses JEE (Main) scores, while B.S. in Management & Public Policy uses NTA CUET-UG scores.',
        sourceUrls: ['https://iimsambalpur.ac.in/about/about-iim-sambalpur'],
      },
      {
        questionEn: 'Does IIM Sambalpur offer a specialized MBA in Business Analytics?',
        answerEn:
          'Yes. Alongside its general two-year MBA, IIM Sambalpur admits graduates into a two-year residential MBA in Business Analytics.',
        sourceUrls: ['https://iimsambalpur.ac.in/programmes/mba'],
      },
    ],
    relatedExamSlugs: ['cat', 'jee-main', 'cuet-ug'],
    relatedCollegeSlugs: ['iim-sambalpur', 'iit-bhubaneswar', 'iim-sirmaur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-sirmaur',
      'how-to-get-admission-in-iit-bhubaneswar',
    ],
    sources: [
      { label: 'About IIM Sambalpur & B.S. / MBA Portfolio', url: 'https://iimsambalpur.ac.in/about/about-iim-sambalpur' },
      { label: 'IIM Sambalpur at a Glance', url: 'https://iimsambalpur.ac.in/about/at-a-glance' },
      { label: 'MBA Programmes — IIM Sambalpur', url: 'https://iimsambalpur.ac.in/programmes/mba' },
      { label: 'Centre for Responsible Business — IIM Sambalpur', url: 'https://iimsambalpur.ac.in/centres/responsible-business' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIM Sambalpur admission', 'IIM Sambalpur BS Data Science AI JEE Main', 'IIM Sambalpur BS Public Policy CUET', 'IIM Sambalpur MBA'],
    tags: ['mba', 'cuet', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iim-jammu',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIM Jammu Admission Guide: MBA, Healthcare MBA & JIPMAT',
    descriptionEn:
      'Step-by-step guide to IIM Jammu (Jagti): CAT MBA & tri-institute MBA (HA & HM with AIIMS/IIT Jammu), JIPMAT 5-year IPM, Dual B.Tech.+MBA, Ph.D. & OCI/Foreign.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Jagti campus & tri-institute collaborations in Jammu (2016)',
        bodyEn:
          'Established by the Government of India in 2016 and operating from its 200-acre Jagti campus in Jammu (with an off-campus transit/executive presence in Srinagar), IIM Jammu collaborates closely with IIT Jammu and AIIMS Vijaypur Jammu across joint healthcare and technology-management degrees.',
        sourceUrls: ['https://www.iimj.ac.in/institute/about-iimj.php'],
      },
      {
        headingEn: 'Five-year IPM via JIPMAT & Dual B.Tech. + MBA with IIT Jammu',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers enter IIM Jammu’s five-year Integrated Programme in Management (BBA + MBA) strictly on NTA JIPMAT scores and gender-diversity/composite rules under its IPM Admission Policy, alongside a collaborative B.Tech. + MBA dual pathway with IIT Jammu.',
        sourceUrls: ['https://www.iimj.ac.in/programs/ipm/ipm-admission-policy.php'],
      },
      {
        headingEn: 'CAT MBA, MBA (HA & HM), Ph.D. & OCI/Foreign Candidate policies',
        bodyEn:
          'Graduates shortlist via CAT and CAP/SAP Personal Interviews for both the general two-year MBA and the MBA in Hospital Administration & Healthcare Management (HA & HM, co-delivered with AIIMS Jammu and IIT Jammu), alongside EMBA and full-time/part-time Ph.D.\n\nIIM Jammu publishes dedicated OCI and Foreign National admission policies (using SAT/GMAT/GRE where specified). Rules change frequently — verify annual policy PDFs on `iimj.ac.in` before acting.',
        sourceUrls: [
          'https://www.iimj.ac.in/programs/post-graduate-program-pgp/admission-policy.php',
          'https://www.iimj.ac.in/phd-admission-policy.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance test is mandatory for domestic admission to IIM Jammu’s 5-year IPM?',
        answerEn:
          'Domestic Class 12 applicants enter IIM Jammu’s five-year IPM through the Joint Integrated Programme in Management Admission Test (JIPMAT) conducted by NTA.',
        sourceUrls: ['https://www.iimj.ac.in/programs/ipm/ipm-admission-policy.php'],
      },
      {
        questionEn: 'Which institutes partner on IIM Jammu’s Healthcare MBA?',
        answerEn:
          'IIM Jammu delivers its MBA in Hospital Administration and Healthcare Management (HA & HM) in academic partnership with AIIMS Jammu and IIT Jammu.',
        sourceUrls: ['https://www.iimj.ac.in/programs/post-graduate-program-pgp/admission-policy.php'],
      },
    ],
    relatedExamSlugs: ['cat', 'jipmat', 'gmat', 'gre'],
    relatedCollegeSlugs: ['iim-jammu', 'aiims-jammu', 'iim-bodh-gaya'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-bodh-gaya',
      'ipmat-and-integrated-bba-mba-guide',
    ],
    sources: [
      { label: 'About IIM Jammu (2016)', url: 'https://www.iimj.ac.in/institute/about-iimj.php' },
      { label: 'MBA / PGP Admission Policy — IIM Jammu', url: 'https://www.iimj.ac.in/programs/post-graduate-program-pgp/admission-policy.php' },
      { label: 'IPM Admission Policy (JIPMAT) — IIM Jammu', url: 'https://www.iimj.ac.in/programs/ipm/ipm-admission-policy.php' },
      { label: 'Ph.D. Admission Policy — IIM Jammu', url: 'https://www.iimj.ac.in/phd-admission-policy.php' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIM Jammu admission', 'IIM Jammu JIPMAT IPM', 'IIM Jammu MBA Hospital Healthcare AIIMS', 'IIM Jagti Jammu'],
    tags: ['mba', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  // ─────────────────────────── IISERs (2 — completing 7/7) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iiser-thiruvananthapuram',
    category: 'admissions',
    region: 'india',
    titleEn: 'IISER Thiruvananthapuram Guide: IAT BS-MS, M.Sc. & iPhD',
    descriptionEn:
      'Step-by-step guide to IISER Thiruvananthapuram (Vithura, Kerala): IAT 5-year BS-MS (including Data Science & Earth Sciences), 2-year M.Sc., iPhD & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six Schools on the Vithura Western Ghats campus (2008)',
        bodyEn:
          'Founded in 2008 at Vithura near Thiruvananthapuram, Kerala, IISER Thiruvananthapuram (IISER TVM) organises teaching and research across six Schools: Biology, Chemistry, Data Science, Earth, Environmental & Sustainability Sciences, Mathematics, and Physics.',
        sourceUrls: [
          'https://www.iisertvm.ac.in/pages/institute',
          'https://www.iisertvm.ac.in/faculty/biology',
        ],
      },
      {
        headingEn: 'Five-year BS-MS Dual Degree via the IISER Aptitude Test (IAT)',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants qualify through the national IISER Aptitude Test (IAT) conducted by the Joint Admissions Committee to join IISER TVM’s five-year residential BS-MS Dual Degree (including interdisciplinary i2 Sciences tracks alongside core Majors and Minors).',
        sourceUrls: ['https://www.iisertvm.ac.in/pages/admission'],
      },
      {
        headingEn: 'Two-year M.Sc., Integrated Ph.D. (iPhD), Ph.D. & overseas rules',
        bodyEn:
          'Bachelor’s graduates apply directly on IISER TVM’s portals for two-year M.Sc. programmes (via IISER TVM screening / JAM / JEST as notified) and Integrated Ph.D. (iPhD), while Master’s / 4-year BS graduates apply in Varsha (August) and Vasanth (January) windows for Ph.D. fellowships using CSIR-UGC NET, GATE, JEST, or JGEEBILS.\n\nEligible foreign/OCI candidates check the joint IAT brochure for BS-MS and `iisertvm.ac.in/pages/admission` for graduate calls. Rules change frequently — verify official portals before acting.',
        sourceUrls: ['https://www.iisertvm.ac.in/pages/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IISER Thiruvananthapuram have a dedicated School of Data Science?',
        answerEn:
          'Yes. IISER TVM operates a standalone School of Data Science alongside Biology, Chemistry, Earth/Environmental Sciences, Mathematics, and Physics.',
        sourceUrls: ['https://www.iisertvm.ac.in/pages/institute'],
      },
      {
        questionEn: 'Does IISER TVM offer standalone two-year M.Sc. degrees in addition to iPhD?',
        answerEn:
          'Yes. IISER TVM admits bachelor’s graduates to both two-year M.Sc. programmes and Integrated Ph.D. (iPhD) tracks across its science schools.',
        sourceUrls: ['https://www.iisertvm.ac.in/pages/admission'],
      },
    ],
    relatedExamSlugs: ['iit-jam', 'gate', 'jest', 'csir-net'],
    relatedCollegeSlugs: ['iiser-thiruvananthapuram', 'iiser-pune', 'iit-palakkad'],
    relatedGuideSlugs: [
      'iiser-aptitude-test-iat-exam-guide',
      'how-to-get-admission-in-iiser-pune',
    ],
    sources: [
      { label: 'The Institute (2008) & Six Schools — IISER Thiruvananthapuram', url: 'https://www.iisertvm.ac.in/pages/institute' },
      { label: 'Admissions (BS-MS, M.Sc., iPhD & Ph.D.) — IISER TVM', url: 'https://www.iisertvm.ac.in/pages/admission' },
      { label: 'School of Biology — IISER Thiruvananthapuram', url: 'https://www.iisertvm.ac.in/faculty/biology' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IISER Thiruvananthapuram admission', 'IISER TVM Data Science MSc BS MS', 'IISER Vithura IAT', 'IISER TVM iPhD'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiser-berhampur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IISER Berhampur Admission Guide: IAT BS-MS, i-PhD & PhD',
    descriptionEn:
      'Complete guide to IISER Berhampur (Laudigam, Odisha): IAT 5-year BS-MS across six departments (including Computer Science), Integrated Ph.D. (i-PhD) & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Coastal permanent campus at Laudigam, Ganjam, Odisha (2016)',
        bodyEn:
          'Established in 2016 by the Ministry of Education near Berhampur in Ganjam district, Odisha, IISER Berhampur spans Biological Sciences, Chemical Sciences, Computer Science, Earth & Environmental Sciences, Mathematical Sciences, and Physical Sciences.',
        sourceUrls: [
          'https://iiserbpr.ac.in/page/view/vision',
          'https://iiserbpr.ac.in/bs-ms-program',
        ],
      },
      {
        headingEn: 'Five-year BS-MS Dual Degree admission exclusively via IAT',
        audience: 'domestic',
        bodyEn:
          'Class 12 science qualifiers enter IISER Berhampur’s five-year residential BS-MS Dual Degree through centralized Joint Admissions Committee counselling based on IISER Aptitude Test (IAT) ranks, completing foundational courses before specialising and writing a fifth-year MS thesis.',
        sourceUrls: [
          'https://iiserbpr.ac.in/bs-ms-program',
          'https://iiserbpr.ac.in/page/view/bs_ms_admission',
        ],
      },
      {
        headingEn: 'Integrated Ph.D. (i-PhD), Regular / Visvesvaraya Ph.D. & OCI rules',
        bodyEn:
          'Bachelor’s graduates apply with JAM, JEST, or JGEEBILS scores for IISER Berhampur’s Integrated Ph.D. (i-PhD), while Master’s / 4-year BS qualifiers apply for Regular and Visvesvaraya Scheme Ph.D. seats using CSIR-UGC NET, GATE, JEST, DBT, or INSPIRE fellowships and departmental interviews.\n\nForeign nationals and OCI/PIO candidates consult the joint IAT portal for UG eligibility and `iiserbpr.ac.in` for doctoral intakes. Rules change frequently — verify official portals before acting.',
        sourceUrls: [
          'https://iiserbpr.ac.in/integrated-phd-program',
          'https://iiserbpr.ac.in/admissions-phd',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IISER Berhampur have a Department of Computer Science?',
        answerEn:
          'Yes. Alongside Biological, Chemical, Earth & Environmental, Mathematical, and Physical Sciences, IISER Berhampur operates a dedicated Computer Science department.',
        sourceUrls: ['https://iiserbpr.ac.in/bs-ms-program'],
      },
      {
        questionEn: 'Which national tests qualify students for IISER Berhampur’s i-PhD and Ph.D.?',
        answerEn:
          'i-PhD and Ph.D. shortlists draw on national qualifications such as IIT JAM, JEST, JGEEBILS, GATE, CSIR-UGC NET, and Visvesvaraya fellowships followed by interviews.',
        sourceUrls: [
          'https://iiserbpr.ac.in/integrated-phd-program',
          'https://iiserbpr.ac.in/admissions-phd',
        ],
      },
    ],
    relatedExamSlugs: ['iit-jam', 'gate', 'jest', 'csir-net'],
    relatedCollegeSlugs: ['iiser-berhampur', 'niser-bhubaneswar', 'iiser-kolkata'],
    relatedGuideSlugs: [
      'iiser-aptitude-test-iat-exam-guide',
      'how-to-get-admission-in-niser-bhubaneswar',
    ],
    sources: [
      { label: 'Vision & Overview (2016) — IISER Berhampur', url: 'https://iiserbpr.ac.in/page/view/vision' },
      { label: 'BS-MS Programme & Departments — IISER Berhampur', url: 'https://iiserbpr.ac.in/bs-ms-program' },
      { label: 'BS-MS Admission via IAT — IISER Berhampur', url: 'https://iiserbpr.ac.in/page/view/bs_ms_admission' },
      { label: 'Integrated Ph.D. Programme — IISER Berhampur', url: 'https://iiserbpr.ac.in/integrated-phd-program' },
      { label: 'Ph.D. Admissions — IISER Berhampur', url: 'https://iiserbpr.ac.in/admissions-phd' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IISER Berhampur admission', 'IISER Berhampur BS MS IAT', 'IISER Odisha Laudigam', 'IISER Berhampur iPhD PhD'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },

  // ─────────────────────────── Central IIITs (2) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iiitm-gwalior',
    category: 'admissions',
    region: 'india',
    titleEn: 'ABV-IIITM Gwalior Guide: B.Tech., IMT/IMG Dual, MBA & PG',
    descriptionEn:
      'Applying to ABV-IIITM Gwalior (est. 1997): All-India JEE Main JoSAA/CSAB B.Tech. & 5-year IMT/IMG Dual Degrees, CCMT M.Tech., CAT MBA, Ph.D. & DASA/NRI.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'India’s 1997 IT & Management INI on Morena Link Road, Gwalior',
        bodyEn:
          'Established in 1997 by the Government of India in Gwalior, Madhya Pradesh and governed as an Institute of National Importance under the IIIT Act 2014, Atal Bihari Vajpayee Indian Institute of Information Technology and Management (ABV-IIITM Gwalior) spans CSE, Information Technology, Electrical & Electronics Engineering, Management Studies, and Engineering Sciences.',
        sourceUrls: [
          'https://www.iiitm.ac.in/about-us',
          'https://www.iiitm.ac.in/departments/computer-science-engineering',
        ],
      },
      {
        headingEn: 'All-India JEE Main B.Tech. & 5-year IMT / IMG Dual Degrees',
        audience: 'domestic',
        bodyEn:
          'Through JoSAA and CSAB Special Rounds (All-India pool, no state quota), Class 12 qualifiers enter four-year B.Tech. tracks (CSE, EEE, and Mathematics & Scientific Computing) as well as ABV-IIITM’s five-year Integrated Post Graduate dual degrees: IMT (5-year Integrated B.Tech. + M.Tech. in IT) and IMG (5-year Integrated B.Tech. IT + MBA).',
        sourceUrls: ['https://www.iiitm.ac.in/admissions'],
      },
      {
        headingEn: 'CCMT M.Tech., CAT MBA, Ph.D. & DASA / NRI / Foreign portal',
        bodyEn:
          'Postgraduate channels include M.Tech. via GATE on CCMT, two-year MBA (including Business Analytics) via CAT + GD/PI, Dual M.Tech.-Ph.D., and biannual Ph.D. rounds.\n\nNRI, PIO/OCI, and foreign nationals apply via DASA and ABV-IIITM’s dedicated `nripioforeign-students-admissions` page. Rules change frequently — verify JoSAA and institute notifications before acting.',
        sourceUrls: [
          'https://www.iiitm.ac.in/admissions',
          'https://www.iiitm.ac.in/nripioforeign-students-admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between IMT and IMG at ABV-IIITM Gwalior?',
        answerEn:
          'Both admit via JEE (Main) in JoSAA/CSAB: IMT awards a five-year Integrated B.Tech. + M.Tech. in Information Technology, whereas IMG awards a five-year Integrated B.Tech. (IT) + MBA.',
        sourceUrls: ['https://www.iiitm.ac.in/admissions'],
      },
      {
        questionEn: 'Does ABV-IIITM Gwalior offer B.Tech. in Mathematics and Scientific Computing?',
        answerEn:
          'Yes. Alongside CSE and EEE, ABV-IIITM Gwalior offers a four-year B.Tech. in Mathematics and Scientific Computing via JEE (Main).',
        sourceUrls: ['https://www.iiitm.ac.in/admissions'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'cat'],
    relatedCollegeSlugs: ['iiitm-gwalior', 'iiit-allahabad', 'manit-bhopal'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiit-allahabad',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About Us (1997) — ABV-IIITM Gwalior', url: 'https://www.iiitm.ac.in/about-us' },
      { label: 'Department of CSE — ABV-IIITM Gwalior', url: 'https://www.iiitm.ac.in/departments/computer-science-engineering' },
      { label: 'Admissions (JoSAA, IMT/IMG, CCMT, MBA & Ph.D.) — ABV-IIITM', url: 'https://www.iiitm.ac.in/admissions' },
      { label: 'NRI / PIO / Foreign Students Admissions — ABV-IIITM Gwalior', url: 'https://www.iiitm.ac.in/nripioforeign-students-admissions' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIITM Gwalior admission', 'ABV IIITM IMT IMG JEE Main', 'IIITM Gwalior Mathematics Scientific Computing', 'IIITM Gwalior MBA DASA'],
    tags: ['jee', 'mba', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iiitdm-kancheepuram',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIITDM Kancheepuram Guide: SIDI Design, Smart Mfg & Dual',
    descriptionEn:
      'Joining IIITDM Kancheepuram on Chennai’s Vandalur-Kelambakkam corridor: SIDI product design studio, Smart Manufacturing, 5-year Dual B.Tech.-M.Tech. & CEED M.Des.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Vandalur-Kelambakkam corridor & SIDI design-build spine (2007)',
        bodyEn:
          'Founded in 2007 south of Chennai at Melakottaiyur along Vandalur-Kelambakkam Road, Indian Institute of Information Technology, Design and Manufacturing Kancheepuram weaves industrial product prototyping into every engineering major through its School of Interdisciplinary Design and Innovation (SIDI), MaDeIT Innovation Foundation, CSE, ECE, Mechanical, and Sciences & Humanities.',
        sourceUrls: [
          'https://www.iiitdm.ac.in/institute/about',
          'https://www.iiitdm.ac.in/academics/study-at-iiitdm',
        ],
      },
      {
        headingEn: 'Nationwide JEE Main entry (not TNEA) to B.Tech. & 5-year Duals',
        audience: 'domestic',
        bodyEn:
          'Unlike Anna University colleges counselled via Tamil Nadu’s TNEA Class 12 marks system, centrally funded IIITDM Kancheepuram fills every undergraduate seat nationwide via JEE (Main) Paper 1 in JoSAA and CSAB — spanning B.Tech. CSE, CSE (Artificial Intelligence), ECE, Mechanical, Smart Manufacturing, Design Engineering, Engineering Physics, and five-year B.Tech. + M.Tech. Dual Degrees.',
        sourceUrls: ['https://www.iiitdm.ac.in/students/prospective-students/programmes-offered'],
      },
      {
        headingEn: 'CEED/GATE M.Des. Integrated Product Design, CCMT M.Tech. & DASA',
        bodyEn:
          'SIDI’s two-year Master of Design (M.Des.) in Integrated Product Design shortlists CEED or GATE qualifiers for studio interviews, M.Tech. specializations recruit via CCMT, and doctoral scholars sit institute written tests and viva-voce.\n\nNRI, CIWG, OCI/PIO, and foreign citizens apply to undergraduate cohorts through DASA or Study in India. Confirm active admission schedules on `iiitdm.ac.in`.',
        sourceUrls: [
          'https://www.iiitdm.ac.in/students/prospective-students/programmes-offered',
          'https://www.iiitdm.ac.in/admissions/phd',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Tamil Nadu Class 12 students join IIITDM Kancheepuram through TNEA?',
        answerEn:
          'No. IIITDM Kancheepuram is a Central Government IIIT; admission requires JEE (Main) Paper 1 ranks through JoSAA or CSAB rather than TNEA.',
        sourceUrls: ['https://www.iiitdm.ac.in/students/prospective-students/programmes-offered'],
      },
      {
        questionEn: 'How does admission to M.Des. in Integrated Product Design work at IIITDM?',
        answerEn:
          'Applicants holding valid CEED or GATE scores apply directly to IIITDM Kancheepuram’s School of Interdisciplinary Design and Innovation (SIDI) for interview selection.',
        sourceUrls: ['https://www.iiitdm.ac.in/students/prospective-students/programmes-offered'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'ceed'],
    relatedCollegeSlugs: ['iiitdm-kancheepuram', 'iit-madras', 'iiitdm-jabalpur'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiitdm-jabalpur',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About IIITDM Kancheepuram (2007)', url: 'https://www.iiitdm.ac.in/institute/about' },
      { label: 'Study at IIITDM — IIITDM Kancheepuram', url: 'https://www.iiitdm.ac.in/academics/study-at-iiitdm' },
      { label: 'Programmes Offered (UG, Dual, M.Tech. & M.Des.) — IIITDM', url: 'https://www.iiitdm.ac.in/students/prospective-students/programmes-offered' },
      { label: 'Ph.D. Admissions — IIITDM Kancheepuram', url: 'https://www.iiitdm.ac.in/admissions/phd' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['IIITDM Kancheepuram admission', 'IIITDM Chennai Smart Manufacturing Dual Degree', 'IIITDM Kancheepuram MDes CEED', 'IIITDM DASA'],
    tags: ['jee', 'design-fields-and-entrances', 'university-specific-admissions'],
  },
];
