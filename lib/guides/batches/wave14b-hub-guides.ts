import type { Guide } from '../../guides';

/**
 * Wave 14B — 13 Dedicated University Admission Guides Paired 1:1 with Wave 14B City-Hub Unlockers
 * (unlocks 8 regional city directories across 7 peer destinations: Cork, London ON, Gothenburg,
 * Eindhoven, Columbus OH, Fukuoka, Vladivostok, Lucknow):
 *   1. griffith-college-cork-admission-guide                             [UK & Ireland — Cork]
 *   2. oiart-london-ontario-admission-guide                              [Canada — London, ON]
 *   3. yrgo-gothenburg-higher-vocational-education-admission-guide       [Europe — Gothenburg]
 *   4. fontys-university-of-applied-sciences-eindhoven-admission-guide   [Europe — Eindhoven]
 *   5. design-academy-eindhoven-admission-guide                          [Europe — Eindhoven]
 *   6. columbus-state-community-college-admission-guide                  [USA — Columbus, OH]
 *   7. franklin-university-columbus-ohio-admission-guide                 [USA — Columbus, OH]
 *   8. fukuoka-university-admission-guide                                [East & SE Asia — Fukuoka]
 *   9. nakamura-gakuen-university-fukuoka-admission-guide                [East & SE Asia — Fukuoka]
 *  10. vladivostok-state-university-vvsu-admission-guide                 [Russia & CIS — Vladivostok]
 *  11. pacific-state-medical-university-vladivostok-admission-guide      [Russia & CIS — Vladivostok]
 *  12. iiit-lucknow-admission-guide                                      [India — Lucknow, UP]
 *  13. university-of-lucknow-admission-guide                             [India — Lucknow, UP]
 *
 * Every fact, academic unit, programme format, and admission route was verified directly
 * against live HTTP 200 (captcha=false) Tier-1 official institutional pages on 2026-12-13.
 */
export const WAVE14B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Cork (Griffith College Cork) ────────────────────────
  {
    slug: 'griffith-college-cork-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Griffith College Cork Admission Guide',
    descriptionEn:
      'QQI-validated undergraduate and postgraduate admissions at Griffith College’s Cork campus near St. Patrick’s Street: CAO Level 6–8 vs direct entry, study modes, and non-EU visa planning.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & campus', value: 'Griffith College Cork (15-minute walk from St. Patrick’s Street, Cork; institution established 1974 across Dublin, Cork & Limerick)' },
      { label: 'Accreditation & scale', value: 'Designated educational institute of Quality and Qualifications Ireland (QQI); ~8,000 students across campuses, 1:20 average lecturer-to-student ratio' },
      { label: 'Core subject areas', value: 'Accountancy, Business, Computing, Design, Engineering, Journalism & Media Communications, Law, Music & Drama (40+ postgraduate courses across 6 faculties)' },
      { label: 'Application channels', value: 'CAO Hub for Irish/EU Level 6, 7 & 8 full-time undergraduate courses; direct griffith.ie portal for non-EU international, postgraduate, part-time & blended entry' },
    ],
    sections: [
      {
        headingEn: 'Cork campus profile: QQI-designated degrees & flexible study formats',
        bodyEn:
          'Established in **1974** and marking its 50th anniversary in 2024, **Griffith College** is Ireland’s largest independent third-level institution, operating campuses in Dublin, **Cork**, and Limerick with nearly **8,000 students** overall. Its **Cork campus** sits a fifteen-minute walk from St. Patrick’s Street overlooking the city centre, emphasising small-group teaching (an average **1:20 lecturer-to-student ratio** across undergraduate provision) across **full-time, part-time, online, and blended** modes.\n\nAs a designated educational institute of **Quality and Qualifications Ireland (QQI)**, Griffith College awards QQI-accredited Level 6, 7, and 8 undergraduate degrees, postgraduate master’s programmes (over 40 postgraduate courses spanning six faculties), and professional training across accountancy, business, computing, design, engineering, journalism and media communications, law, music, and drama.',
        sourceUrls: [
          'https://www.griffith.ie/locations/cork',
          'https://www.griffith.ie/about/background',
          'https://www.griffith.ie/admissions/cao-hub',
        ],
      },
      {
        headingEn: 'CAO Hub entry for Irish/EU students vs direct non-EU international admissions',
        bodyEn:
          'Domestic Irish and EU/EEA school-leavers applying for full-time undergraduate Level 6, 7, or 8 courses at Griffith College Cork normally apply through Ireland’s **Central Applications Office (CAO)** using Irish Leaving Certificate points (Griffith’s CAO Hub also links course codes, entry requirements, and its Opportunity Scholarship). Postgraduate, part-time, professional, and blended-learning applicants apply directly through **griffith.ie**.\n\nNon-EU international candidates bypass the CAO and apply directly to Griffith College Admissions with verified secondary or bachelor’s transcripts, passport ID, and approved English proficiency scores matching their course level. Admitted non-EU students confirm programme-specific tuition fees, deposit rules, and Irish **Study (D) Visa** / immigration registration rules on official Irish government portals. This guide is general educational information, not legal or immigration advice — verify open Cork course availability and QQI validation schedules on griffith.ie before applying.',
        sourceUrls: [
          'https://www.griffith.ie/admissions/cao-hub',
          'https://www.griffith.ie/admissions/undergraduate',
          'https://www.griffith.ie/admissions/postgraduate',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Griffith College Cork degrees validated under Ireland’s National Framework of Qualifications?',
        answerEn:
          'Yes — Griffith College is a designated educational institute of Quality and Qualifications Ireland (QQI), offering QQI-accredited Level 6, 7, and 8 undergraduate degrees and postgraduate programmes across its Cork, Dublin, and Limerick campuses.',
        sourceUrls: ['https://www.griffith.ie/about/background', 'https://www.griffith.ie/admissions/cao-hub'],
      },
      {
        questionEn: 'Do non-EU international students apply to Griffith College Cork through the CAO?',
        answerEn:
          'No — Irish and EU full-time undergraduate students use the CAO Hub, whereas non-EU international undergraduate and postgraduate applicants apply directly through Griffith College Admissions on griffith.ie.',
        sourceUrls: ['https://www.griffith.ie/admissions/undergraduate', 'https://www.griffith.ie/admissions/postgraduate'],
      },
    ],
    relatedExamSlugs: ['irish-leaving-certificate'],
    relatedCollegeSlugs: ['griffith-college-cork', 'university-college-cork', 'munster-technological-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-college-cork', 'munster-technological-university-admission-guide', 'ucc-quercus-talented-students-programme-scholarship-guide'],
    sources: [
      { label: 'Griffith College — Cork Campus Overview', url: 'https://www.griffith.ie/locations/cork' },
      { label: 'Griffith College — Background & QQI Designation', url: 'https://www.griffith.ie/about/background' },
      { label: 'Griffith College — CAO Hub (Level 6, 7 & 8 Degrees)', url: 'https://www.griffith.ie/admissions/cao-hub' },
      { label: 'Griffith College — Undergraduate Admissions', url: 'https://www.griffith.ie/admissions/undergraduate' },
      { label: 'Griffith College — Postgraduate Admissions', url: 'https://www.griffith.ie/admissions/postgraduate' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Griffith College Cork admission guide', 'study in Cork Ireland QQI degree', 'Griffith College CAO and international application'],
  },

  // ── 2. Canada — London, Ontario (OIART) ───────────────────────────────────
  {
    slug: 'oiart-london-ontario-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'OIART (London, Ontario) Audio Engineering Admission Guide',
    descriptionEn:
      'How to apply to OIART’s 11-month, 68-seat Audio Recording Technology programme in London, Ontario: free online filing, 15 July transcript cut-off, all-in tuition, and accepted English tests.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: '502 Newbold Street, London, Ontario, Canada' },
      { label: 'Programme structure', value: 'Single 11-month Audio Recording Technology programme (1,300+ total hours: 650+ hands-on practical + 650+ in-studio class hours across 8 studios)' },
      { label: 'Annual intake cap', value: 'Maximum 68 students per year covering Music Production, Live Sound & Event Production, and Audio for Visual Media' },
      { label: 'Published tuition & filing', value: 'CAD 35,950 all-in programme tuition (published on oiart.org as verified Dec 2026; verify active cohort rate); CAD 0 application fee' },
    ],
    sections: [
      {
        headingEn: 'Single-track 11-month studio training capped at 68 seats in London, Ontario',
        bodyEn:
          'Located at **502 Newbold Street in London, Ontario**, the **Ontario Institute of Audio Recording Technology (OIART)** operates an intentionally narrow specialist model: **one 11-month Audio Recording Technology programme** accepting a maximum of **68 students per year**. Rather than splitting students into separate majors, the curriculum trains every cohort across three audio disciplines — **Music Production**, **Live Sound and Event Production**, and **Audio for Visual Media** — delivering over **1,300 hours** of instruction (**650+ hands-on practical hours** and **650+ in-studio class hours**) across eight dedicated studios.\n\nAs published on oiart.org (verified December 2026; confirm current cohort pricing before enrolling), OIART lists a single all-in programme fee of **CAD 35,950** with no separate lab, textbook, parking, or student-activity charges; studio headphones, hard drives, and custom-fit hearing protection are bundled, and students receive a Canadian **T2202A** tuition tax form.',
        sourceUrls: [
          'https://www.oiart.org/program',
          'https://www.oiart.org/admissions/tuition-fees',
        ],
      },
      {
        headingEn: 'Free application, 15 July transcript deadline & international IRCC checks',
        bodyEn:
          'Applying to OIART carries **no application fee**. Candidates submit the online form at **oiart.org** along with proof of high-school graduation or equivalency (current high-school seniors send recent transcripts first and must submit final graduation proof to the Registrar’s office by **15 July** before the upcoming academic year; post-secondary transfers submit both college/university and high-school transcripts if their prior programme is incomplete).\n\nApplicants whose first language is not English must present **TOEFL, PTE Academic, or Cambridge EFL** test results. Accepted candidates lock one of the 68 seats by returning the enrolment form and deposit. On its international admissions page (**oiart.org/admissions/international-students-2024**), OIART currently posts a notice stating that it is temporarily unable to accept applications from international students under Canadian/Ontario rules affecting private educational institutions; international applicants should verify any future reopening notice directly on oiart.org alongside current **IRCC study-permit, Provincial Attestation Letter (PAL), and Post-Graduation Work Permit (PGWP)** rules on canada.ca before acting. This guide is general educational information, not financial or Canadian immigration advice.',
        sourceUrls: [
          'https://www.oiart.org/admissions/admission-requirements',
          'https://www.oiart.org/admissions/international-students-2024',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many seats does OIART offer each year and how much is the application fee?',
        answerEn:
          'OIART accepts a maximum of 68 students per year into its 11-month Audio Recording Technology programme and charges no application fee to submit the online form.',
        sourceUrls: ['https://www.oiart.org/admissions/admission-requirements'],
      },
      {
        questionEn: 'Which English proficiency tests does OIART list for non-native English speakers?',
        answerEn:
          'OIART’s admission requirements page lists TOEFL, PTE Academic, and Cambridge EFL results for applicants whose first language is not English.',
        sourceUrls: ['https://www.oiart.org/admissions/admission-requirements'],
      },
    ],
    relatedExamSlugs: ['toefl', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['oiart-london', 'western-university', 'fanshawe-college'],
    relatedGuideSlugs: ['western-university-admission-guide', 'fanshawe-college-london-admission-guide', 'western-university-national-scholarship-program-guide'],
    sources: [
      { label: 'OIART — Audio Recording Technology Program (11 Months, 8 Studios)', url: 'https://www.oiart.org/program' },
      { label: 'OIART — Admission Requirements & 15 July Transcript Rule', url: 'https://www.oiart.org/admissions/admission-requirements' },
      { label: 'OIART — International Student Enrollment Status Update', url: 'https://www.oiart.org/admissions/international-students-2024' },
      { label: 'OIART — All-In Program Tuition Fees (CAD 35,950)', url: 'https://www.oiart.org/admissions/tuition-fees' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['OIART London Ontario admission guide', 'OIART tuition fees CAD 35950', 'audio engineering school London Ontario'],
  },

  // ── 3. Europe — Gothenburg, Sweden (Yrgo) ─────────────────────────────────
  {
    slug: 'yrgo-gothenburg-higher-vocational-education-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Yrgo Gothenburg (Higher Vocational Education) Admission Guide',
    descriptionEn:
      'How municipal Yrkeshögskola programmes work at Yrgo in Gothenburg, Sweden: 1–2 year employer-designed tracks in IT, engineering, design, finance & healthcare, plus intake structure.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Governance & location', value: 'Education Administration of the City of Gothenburg (Göteborgs Stad), Gothenburg, Sweden' },
      { label: 'Annual student scale', value: 'Approximately 2,000 students annually across ISO 9001-certified Higher Vocational Education (Yrkeshögskola) programmes' },
      { label: 'Programme duration', value: 'Typically 1 to 2 years full-time (January and August/September intakes across Gothenburg, Mölndal and distance formats)' },
      { label: 'Language & eligibility', value: 'Taught primarily in Swedish; verify exact entry prerequisites per programme on yrgo.se/program/' },
    ],
    sections: [
      {
        headingEn: 'City of Gothenburg municipal Yrkeshögskola across eight workforce sectors',
        bodyEn:
          '**Yrgo, högre yrkesutbildning Göteborg** is part of the **Education Administration of the City of Gothenburg (Göteborgs Stad)** and operates one of Sweden’s widest portfolios of **Higher Vocational Education (Yrkeshögskola / YH)** programmes, training approximately **2,000 students each year** under ISO 9001 quality certification. Every Yrgo curriculum is developed and run alongside private employers, public agencies, industry associations, and higher-education partners across **eight workforce domains**: Economics/Administration/Law, Hotel & Tourism, IT & Technology, Logistics & Transport, Media/Communication/Design, Restaurant & Bakery, Urban Construction (Samhällsbyggnad), and Healthcare & Social Care.\n\nProgramme durations run **1 to 2 years full-time** (for example, Cloud Developer, IT & Cybersecurity Specialist, Automation Engineer in Mechatronics or Process Engineering, Electromobility Design Engineer, Game Developer, Digital Designer, BIM Construction Designer, and Pharmacy Technician) across Gothenburg, Mölndal, and distance study modes.',
        sourceUrls: [
          'https://www.yrgo.se/om-yrgo/',
          'https://www.yrgo.se/program/',
        ],
      },
      {
        headingEn: 'Programme-by-programme Swedish YH intakes & international residence-permit notes',
        bodyEn:
          'Unlike Swedish university Bachelor’s degrees consolidated on national university portals, Yrgo publishes admissions **per specific Yrkeshögskola programme** on **yrgo.se/program/**, with most full-time intakes opening for **August/September** or **January** starts. Applicants check each individual programme page for required Swedish upper-secondary credentials and any specific course or work-sample prerequisites.\n\nBecause Yrgo’s Yrkeshögskola portfolio is delivered primarily in **Swedish**, international applicants outside Sweden must independently verify foreign upper-secondary equivalence, Swedish-language proficiency benchmarks for Swedish vocational study, and current **Swedish Migration Agency (Migrationsverket)** rules on residence permits and funding for Higher Vocational Education. This guide is general educational information, not Swedish legal or immigration advice — always confirm active programme intakes and prerequisites on yrgo.se before applying.',
        sourceUrls: [
          'https://www.yrgo.se/om-yrgo/',
          'https://www.yrgo.se/program/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Yrgo a traditional Swedish research university or a Higher Vocational Education institution?',
        answerEn:
          'Yrgo is a public municipal Higher Vocational Education (Yrkeshögskola) provider operated by the City of Gothenburg Education Administration, offering 1- to 2-year employer-linked vocational programmes rather than research university degrees.',
        sourceUrls: ['https://www.yrgo.se/om-yrgo/'],
      },
      {
        questionEn: 'Are Yrgo programmes in Gothenburg taught in English or Swedish?',
        answerEn:
          'Yrgo’s Yrkeshögskola catalogue is primarily delivered in Swedish, so international applicants should confirm Swedish-language prerequisites and credential equivalence directly on yrgo.se before selecting a programme.',
        sourceUrls: ['https://www.yrgo.se/program/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['yrgo-gothenburg', 'chalmers-university-of-technology', 'university-of-gothenburg'],
    relatedGuideSlugs: ['chalmers-university-of-technology-admission-guide', 'university-of-gothenburg-admission-guide'],
    sources: [
      { label: 'Yrgo — About Yrgo (City of Gothenburg Higher Vocational Education)', url: 'https://www.yrgo.se/om-yrgo/' },
      { label: 'Yrgo — Active Yrkeshögskola Programme Catalogue', url: 'https://www.yrgo.se/program/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Yrgo Gothenburg admission guide', 'Yrkeshogskola Gothenburg Sweden', 'higher vocational education Sweden IT engineering'],
  },

  // ── 4. Europe — Eindhoven, Netherlands (Fontys) ───────────────────────────
  {
    slug: 'fontys-university-of-applied-sciences-eindhoven-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Fontys University of Applied Sciences (Eindhoven) Admission Guide',
    descriptionEn:
      'Step-by-step Studielink enrolment at Fontys University of Applied Sciences in Eindhoven: HBO fields of interest, authorised test-centre English certificates, exemptions, and deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution type', value: 'Public Dutch University of Applied Sciences (Hogeschool) centred in Eindhoven, Netherlands' },
      { label: 'Degree formats & fields', value: 'Associate, Bachelor’s & Master’s across ICT/Software Engineering, Engineering & Natural Sciences, Business/Economics, Logistics, Arts, Health/Sports, Education & Law' },
      { label: 'Core registration step', value: 'Step 1: Register in Studielink -> Step 2: Hand in documents -> Step 3: Complete payment -> Step 4: Practical matters' },
      { label: 'Accepted English tests', value: 'Authorised test-centre IELTS, TOEFL iBT, TOEIC, Cambridge (no 2-year expiry), LanguageCert Academic & Pearson PTE Academic' },
    ],
    sections: [
      {
        headingEn: 'Applied HBO education in Eindhoven across ten published fields of interest',
        bodyEn:
          '**Fontys University of Applied Sciences** is a public Dutch **hogeschool** centred in **Eindhoven**, connecting practical degree instruction with hands-on research and industry internships or graduation assignments. Fontys’s published **Programmes** catalogue organises Dutch- and English-taught **Associate degrees, Bachelor’s degrees, Master’s degrees, and exchange tracks** across ten Fields of Interest: **ICT and Software Engineering**, **Engineering & Natural Sciences**, **Business and Economics**, **Logistics**, **Arts** (including the Fontys Academy of the Arts), **Health and Sports**, **Education**, **People and Society**, **Language and Communication**, and **Law**.\n\nUnlike Dutch research universities (WO), Fontys delivers **HBO** higher professional education; holders of Dutch **MBO-4, HAVO, or VWO** diplomas (as well as qualifying Surinamese and Caribbean Kingdom of the Netherlands diplomas) are generally exempt from English language testing.',
        sourceUrls: [
          'https://www.fontys.nl/en/About-Fontys.htm',
          'https://www.fontys.nl/en/Study-at-Fontys.htm',
          'https://www.fontys.nl/en/Programmes.htm',
          'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm',
        ],
      },
      {
        headingEn: 'Four-step Studielink workflow, test-centre English certificates & exemptions',
        bodyEn:
          'Fontys structures regular Bachelor’s and Master’s admissions into four steps on **fontys.nl**: **(1) Apply through Studielink** (for September or February starts where offered), **(2) Hand in documents** (passport, diploma, and transcripts), **(3) Complete payment**, and **(4) Arrange practical matters**. Applicants targeting **Fontys Academy of the Arts** or specific Dutch-taught tracks (such as Sport en Bewegen, Management in de Zorg, or Social Work) must verify separate earlier deadlines.\n\nFor English-taught programmes, Fontys accepts **IELTS, TOEFL iBT, TOEIC, Cambridge, LanguageCert Academic, and Pearson PTE Academic** taken at an **authorised test centre (not online)**. Most certificates must be under two years old at study start (**Cambridge** certificates do not expire after two years). Exemptions apply to diplomas on the official **NUFFIC** list (with English on the final transcript), **IB Diploma / IBCP**, **European Baccalaureate**, and full English-medium schooling in Australia, Canada (excluding Quebec), Ireland, New Zealand, South Africa, the USA, or the UK. This guide is general educational information, not Dutch legal or immigration advice — confirm active deadlines, tuition rates, and IND visa steps on fontys.nl and ind.nl before enrolling.',
        sourceUrls: [
          'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm',
          'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English language tests does Fontys University of Applied Sciences accept?',
        answerEn:
          'Fontys accepts authorised test-centre certificates (not online tests) from IELTS, TOEFL iBT, TOEIC, Cambridge, LanguageCert Academic, and Pearson PTE Academic; most are valid for 2 years while Cambridge certificates do not expire after 2 years.',
        sourceUrls: ['https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm'],
      },
      {
        questionEn: 'Do all Fontys programmes share the same application deadline?',
        answerEn:
          'No — deadlines depend on applicant background, September vs February intake, and programme, with Fontys noting separate deadlines for Fontys Academy of the Arts and select Dutch-taught sport/care tracks.',
        sourceUrls: ['https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'toeic', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['fontys-university-of-applied-sciences', 'design-academy-eindhoven', 'eindhoven-university-of-technology'],
    relatedGuideSlugs: ['how-to-get-admission-in-eindhoven-university-of-technology', 'studielink-application-process-netherlands-explained', 'tue-scholarship-for-excellence-microchip-innovation-guide'],
    sources: [
      { label: 'Fontys — About Fontys University of Applied Sciences', url: 'https://www.fontys.nl/en/About-Fontys.htm' },
      { label: 'Fontys — Study at Fontys Overview', url: 'https://www.fontys.nl/en/Study-at-Fontys.htm' },
      { label: 'Fontys — Programmes Catalogue & Fields of Interest', url: 'https://www.fontys.nl/en/Programmes.htm' },
      { label: 'Fontys — Application and Enrolment (Studielink 4-Step Guide)', url: 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Application-and-enrolment.htm' },
      { label: 'Fontys — English Language Requirements & Accepted Tests', url: 'https://www.fontys.nl/en/Study-at-Fontys/Practical-information/Enrolment/English-language-requirements.htm' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Fontys University of Applied Sciences Eindhoven admission', 'Studielink Fontys application steps', 'Fontys accepted English tests Netherlands'],
  },

  // ── 5. Europe — Eindhoven, Netherlands (Design Academy Eindhoven) ─────────
  {
    slug: 'design-academy-eindhoven-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Design Academy Eindhoven (DAE) Admission Guide',
    descriptionEn:
      'Portfolio-assessed BA and MA admissions at Design Academy Eindhoven: Studielink & Osiris workflow, Home Assignments + 3D works, five MA departments, 1-min MP4 video, and 2027 deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & student body', value: 'Public Dutch University of the Arts (70+ years in Eindhoven); 700+ students from 40+ countries (~70% non-Dutch BA, ~90% non-Dutch MA)' },
      { label: 'Five Master’s departments', value: 'Critical Inquiry Lab, Geo—Design (est. 2020), Contextual Design, Social Design & Information Design (plus Saturday Pre-Master)' },
      { label: 'Published 2027 deadlines', value: 'BA deadline: Sunday 28 February 2027 (23:59; results mid-April 2027); MA deadlines: 29 January 2027 & 29 March 2027 (23:59)' },
      { label: 'Application workflow', value: 'Studielink + Osiris upload (BA: Home Assignments + 3D works + 15-min interview; MA: portfolio, motivation letter, 1-min MP4 video, CV, portrait + MS Teams interview)' },
    ],
    sections: [
      {
        headingEn: 'Studio-driven Bachelor of Design & five two-year Master’s departments',
        bodyEn:
          'Operating in **Eindhoven** for over **70 years** as a **University of the Arts** within the Dutch Universities of Applied Sciences system, **Design Academy Eindhoven (DAE)** hosts **over 700 students from more than 40 countries** — with approximately **70% of Bachelor’s students and 90% of Master’s students coming from outside the Netherlands**. Teaching is led by practising designers, architects, researchers, writers, and curators.\n\nUndergraduate students enter **one unified four-year Bachelor programme** built around studio practice ("thinking through making"), alongside a preparatory **Foundation Year**. Postgraduate candidates choose among **five full-time two-year English-taught Master’s departments** — **Critical Inquiry Lab**, **Geo—Design** (founded in 2020), **Contextual Design**, **Social Design**, and **Information Design** — or prepare via DAE’s **Saturday Pre-Master Programme**.',
        sourceUrls: [
          'https://www.designacademy.nl/page/5391/about-dae',
          'https://www.designacademy.nl/page/368/study-at-dae',
          'https://www.designacademy.nl/page/398/master-programme',
          'https://www.designacademy.nl/page/317/how-to-apply',
        ],
      },
      {
        headingEn: 'Studielink + Osiris filing, 2027 BA/MA deadlines & online interviews',
        bodyEn:
          'Both BA and MA admissions are **portfolio-assessed** and begin in **Studielink**, which issues **Osiris** portal credentials for document upload. **Bachelor’s** applicants require a Dutch **HAVO, VWO, or MBO-4** diploma or equivalent (or the **21+ HBO test**), upload a portfolio combining **Home Assignments and physical 3D spatial works** by **28 February 2027 (23:59)** (admissions opened 24 October 2026), and receive a **15-minute online interview** with results released in **mid-April 2027**.\n\n**Master’s** applicants hold a Bachelor’s degree (preferably in design, architecture, art, science, or related fields) and submit via Osiris a single-file **portfolio, motivation letter, 1-minute MP4 introduction video, CV, and digital portrait** by **29 January 2027** or **29 March 2027 (23:59)**; shortlisted candidates receive an **MS Teams interview** invite within two weeks. International candidates must also satisfy DAE’s English language test guidelines alongside practical English evaluation during the interview. This guide provides general educational information, not Dutch legal or immigration advice — confirm active fee schedules and IND residence-permit rules on designacademy.nl before applying.',
        sourceUrls: [
          'https://www.designacademy.nl/page/317/how-to-apply',
          'https://www.designacademy.nl/page/5687/bachelor-admissions-how-to-apply',
          'https://www.designacademy.nl/page/5690/master-admissions-how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Design Academy Eindhoven’s published 2027 BA and MA application deadlines?',
        answerEn:
          'DAE publishes a BA deadline of Sunday 28 February 2027 (23:59, with results in mid-April 2027) and MA deadlines of Friday 29 January 2027 (23:59) and Monday 29 March 2027 (23:59) on designacademy.nl/page/317/how-to-apply.',
        sourceUrls: ['https://www.designacademy.nl/page/317/how-to-apply', 'https://www.designacademy.nl/page/5687/bachelor-admissions-how-to-apply'],
      },
      {
        questionEn: 'What documents are required for a Design Academy Eindhoven Master’s application in Osiris?',
        answerEn:
          'After registering in Studielink, MA candidates upload a motivation letter, single-document portfolio, 1-minute MP4 introduction video, CV, and digital portrait photograph in Osiris, followed by an MS Teams interview if shortlisted.',
        sourceUrls: ['https://www.designacademy.nl/page/5690/master-admissions-how-to-apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['design-academy-eindhoven', 'fontys-university-of-applied-sciences', 'eindhoven-university-of-technology'],
    relatedGuideSlugs: ['fontys-university-of-applied-sciences-eindhoven-admission-guide', 'how-to-get-admission-in-eindhoven-university-of-technology'],
    sources: [
      { label: 'Design Academy Eindhoven — About DAE', url: 'https://www.designacademy.nl/page/5391/about-dae' },
      { label: 'Design Academy Eindhoven — Study at DAE', url: 'https://www.designacademy.nl/page/368/study-at-dae' },
      { label: 'Design Academy Eindhoven — Five Two-Year Master’s Departments', url: 'https://www.designacademy.nl/page/398/master-programme' },
      { label: 'Design Academy Eindhoven — How to Apply & 2027 Deadlines', url: 'https://www.designacademy.nl/page/317/how-to-apply' },
      { label: 'Design Academy Eindhoven — Bachelor Admissions (Studielink, Osiris & 15-Min Interview)', url: 'https://www.designacademy.nl/page/5687/bachelor-admissions-how-to-apply' },
      { label: 'Design Academy Eindhoven — Master Admissions (Studielink, Osiris & 1-Min MP4)', url: 'https://www.designacademy.nl/page/5690/master-admissions-how-to-apply' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Design Academy Eindhoven admission guide', 'DAE Netherlands 2027 BA MA deadlines', 'Studielink Osiris Design Academy Eindhoven'],
  },

  // ── 6. USA — Columbus, Ohio (Columbus State Community College) ────────────
  {
    slug: 'columbus-state-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Columbus State Community College (Ohio) Admission Guide',
    descriptionEn:
      'Associate transfer pathways, AAS career degrees, IT & manufacturing apprenticeships, College Credit Plus, and F-1 Form I-20 test scores (TOEFL/IELTS/SAT/ACT) at Columbus State in Ohio.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & scale', value: 'Columbus, Ohio (plus Delaware Campus & Central Ohio learning centres); ~41,000 students annually (~2,200+ global students from 130+ countries), average class size 16' },
      { label: 'Credentials offered', value: 'Associate of Arts (AA) & Associate of Science (AS) transfer degrees, Associate of Applied Science (AAS) career degrees & short-term certificates' },
      { label: 'Work-study & dual credit', value: 'IT Flexible Apprenticeships (Cybersecurity/Software Dev), Modern Manufacturing Work Study (3 days company / 2 days campus), Registered Apprenticeships & College Credit Plus (40+ high schools)' },
      { label: 'F-1 I-20 readiness bar', value: 'Associate degrees only (no ESL/online/certificates); mandatory TOEFL iBT 79 (4.0+ after Jan 2026), IELTS 6.5+, SAT 480+ EBRW, ACT 18+ English, U.S. transfer English, or ENGL 1100 placement' },
    ],
    sections: [
      {
        headingEn: 'Transfer AA/AS pathways, career AAS degrees & paid Central Ohio apprenticeships',
        bodyEn:
          'Serving approximately **41,000 students throughout the year** (including over **2,200 global and international students from more than 130 countries**) with an average class size of **16 students per instructor**, **Columbus State Community College** is Central Ohio’s public two-year gateway to both four-year bachelor’s transfer and skilled technical careers. Its academic areas span Arts/Humanities/Social Sciences, Biological/Physical/Mathematical Sciences, Business & Hospitality, Computer Science/IT/Design, Construction & Skilled Trades, Education/Public Safety, Health Sciences, and Engineering/Manufacturing Technology.\n\nAlongside **Associate of Arts (AA)** and **Associate of Science (AS)** transfer degrees fulfilling the first two years of a bachelor’s degree, Columbus State operates **IT Flexible Apprenticeships** in Cybersecurity and Software Development, **Modern Manufacturing Work Study** (three days per week at a partner employer and two days on campus), **Registered Apprenticeships** in skilled trades, an Honors Program, and **College Credit Plus** dual enrolment across more than 40 Central Ohio high schools.',
        sourceUrls: [
          'https://www.cscc.edu/about/',
          'https://www.cscc.edu/academics/',
          'https://www.cscc.edu/admissions/international/',
        ],
      },
      {
        headingEn: 'Workday onboarding & mandatory F-1 Form I-20 associate-degree test scores',
        bodyEn:
          'Columbus State routes applicants through **cscc.edu/admissions/** and its **Workday** student portal across domestic first-year, transfer, military, College Credit Plus, DACA, permanent resident/refugee, and **F-1 international** tracks. Admission decisions typically arrive in 1–2 business days, after which onboarding tasks appear in Workday.\n\nCrucially, **Columbus State issues Form I-20s for associate degree programmes only** — ESL courses, non-credit courses, fully online programmes, and certificate programmes are ineligible for F-1 sponsorship, and most Health Sciences majors (such as Nursing) enforce separate competitive secondary admission. Before an I-20 is issued, F-1 applicants must upload passport, secondary completion proof, a one-year financial affidavit with bank statements, and mandatory college-readiness proof with **no waivers**: **TOEFL iBT 79+** (for exams before 21 January 2026) or **4.0+** (after 21 January 2026), **IELTS 6.5+**, **SAT 480+ Evidence-Based Reading & Writing**, **ACT 18+ English**, qualifying U.S. college English transfer credit, or Columbus State **ENGL 1100** placement. This guide is general educational information, not financial or U.S. immigration advice — verify active tuition tiers and F-1 rules on cscc.edu.',
        sourceUrls: [
          'https://www.cscc.edu/admissions/',
          'https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which programmes at Columbus State qualify for an F-1 Form I-20?',
        answerEn:
          'Columbus State issues Form I-20s for associate degree programmes only; non-credit courses, ESL, fully online programmes, and certificate programmes are not eligible for F-1 sponsorship.',
        sourceUrls: ['https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml'],
      },
      {
        questionEn: 'What English or college-readiness scores are accepted for Columbus State F-1 admission?',
        answerEn:
          'F-1 applicants must meet one of these mandatory benchmarks (no waivers): TOEFL iBT 79+ (before 21 Jan 2026) or 4.0+ (after 21 Jan 2026), IELTS 6.5+, SAT 480+ EBRW, ACT 18+ English, U.S. transfer credit for college-level English, or placement into ENGL 1100.',
        sourceUrls: ['https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'sat', 'act'],
    relatedCollegeSlugs: ['columbus-state-community-college', 'franklin-university', 'ohio-state-university'],
    relatedGuideSlugs: ['franklin-university-columbus-ohio-admission-guide', 'university-of-cincinnati-admission-guide', 'ohio-state-presidents-ohio-and-morrill-scholarships-guide'],
    sources: [
      { label: 'Columbus State Community College — About Us & Fast Facts', url: 'https://www.cscc.edu/about/' },
      { label: 'Columbus State Community College — Academics & Apprenticeships', url: 'https://www.cscc.edu/academics/' },
      { label: 'Columbus State Community College — Admissions Pathways', url: 'https://www.cscc.edu/admissions/' },
      { label: 'Columbus State Community College — Global and International Students', url: 'https://www.cscc.edu/admissions/international/' },
      { label: 'Columbus State Community College — F-1 Admissions & Approved Test Scores', url: 'https://www.cscc.edu/admissions/international/visa-holders/f-1-admissions.shtml' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Columbus State Community College admission guide', 'Columbus State F-1 I-20 IELTS TOEFL SAT ACT', 'CSCC IT apprenticeship Ohio'],
  },

  // ── 7. USA — Columbus, Ohio (Franklin University) ─────────────────────────
  {
    slug: 'franklin-university-columbus-ohio-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Franklin University (Columbus, Ohio) Admission Guide',
    descriptionEn:
      'Nonprofit, transfer-friendly admissions at Franklin University in downtown Columbus, Ohio (founded 1902): 135+ community-college partners, no-GMAT/GRE Master’s entry, and English score minimums.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & accreditation', value: 'Founded in 1902; private nonprofit in downtown Columbus, Ohio (+ 100% online) accredited by the Higher Learning Commission (HLC); ~45,000 alumni' },
      { label: 'Four academic colleges', value: 'College of Arts, Science & Technology, Ross College of Business, College of Health & Public Administration & The H.K. & Eva James College of Education' },
      { label: 'Transfer & graduate rules', value: 'Over 90% of undergraduates transfer credit (135+ community-college partners); Master’s requires no GMAT/GRE or essay; 3-year Doctorate requires no essay (3.0+ GPA) or interview' },
      { label: 'International English bar', value: 'Six approved exams (<2 yrs): UG IELTS 5.5 / TOEFL 75 / PTE 53 / DET 100 / ACCUPLACER ESL 285 (100 outside U.S.); Grad–Doctoral IELTS 6.0 / TOEFL 79 / PTE 57 / DET 105 / ACCUPLACER ESL 295 (105 outside U.S.), plus Cambridge English Qualifications' },
    ],
    sections: [
      {
        headingEn: '1902 nonprofit model in downtown Columbus with 135+ community-college partners',
        bodyEn:
          'Founded in **1902** and serving adult learners for over **115 years** from its **Main Campus in downtown Columbus, Ohio** alongside 100% online classrooms, **Franklin University** is a private nonprofit institution accredited by the **Higher Learning Commission (HLC)** with nearly **45,000 alumni**. Credit mobility is central to its model: **more than 90% of Franklin undergraduates transfer prior college credits**, supported by partnerships with **over 135 community and technical colleges** nationwide.\n\nProgrammes are organised across four academic colleges — the **College of Arts, Science & Technology**, **Ross College of Business**, **College of Health & Public Administration**, and **The H.K. & Eva James College of Education** (alongside the School of Nursing) — spanning Associate, Bachelor’s, two-year Master’s, and three-year applied Doctoral degrees in Accounting, Business, Computer Science, Cybersecurity, Data & Analytics, IT, Nursing, Healthcare, Education, and Psychology.',
        sourceUrls: [
          'https://www.franklin.edu/about-us',
          'https://www.franklin.edu/degrees',
          'https://www.franklin.edu/admissions/international-students',
        ],
      },
      {
        headingEn: 'No-GMAT/GRE Master’s, 3.0 GPA Doctorates & published international English minimums',
        bodyEn:
          'Franklin University publishes streamlined admissions across levels at **franklin.edu/admissions**: undergraduates submit high-school/GED and all prior college transcripts; **Master’s applicants require no GMAT, no GRE, and no admission essay**; and **Doctoral applicants** with at least a **3.0 GPA** face **no admission essay and no interview**, with term start dates year-round.\n\nInternational applicants submit official transcripts/evaluations and **English proficiency scores less than two years old** from one of Franklin’s **six approved exams**: **ACCUPLACER ESL**, **Cambridge English Qualifications**, **Duolingo English Test (DET)**, **IELTS Academic**, **PTE Academic**, or **TOEFL**. Published score minimums differ by level: **undergraduate** entry requires **IELTS Academic 5.5** (5.5 subscores), **TOEFL iBT 75** (19/30 Reading/Writing/Listening, 18/30 Speaking), **PTE Academic 53**, **DET 100**, or **ACCUPLACER ESL 285** overall (**100** outside the U.S.); **graduate and doctoral** entry requires **IELTS Academic 6.0** (6.0 subscores), **TOEFL iBT 79** (U.S. campus: 20/30 Reading/Writing/Listening, 19/30 Speaking; outside the U.S.: 19/30 Reading/Writing), **PTE Academic 57**, **DET 105**, or **ACCUPLACER ESL 295** U.S. (**105** outside the U.S.), while Cambridge English Qualifications level thresholds should be confirmed directly with Franklin’s Office of International Students and Programs (OISP). Franklin also states explicitly that **F-1 visa students are not currently being admitted to undergraduate programmes**, whereas F-1 applicants can be admitted to eligible graduate programmes for Fall and Spring trimesters (other nonimmigrant and online international students can apply across Fall, Spring, and Summer trimesters). This guide is general educational information, not financial or U.S. immigration advice — confirm current tuition, visa eligibility, and licensure disclosures on franklin.edu.',
        sourceUrls: [
          'https://www.franklin.edu/admissions',
          'https://www.franklin.edu/admissions/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Franklin University require the GMAT or GRE for Master’s admission?',
        answerEn:
          'No — Franklin University’s admissions page states explicitly that Master’s degree applicants require no essay and no GMAT or GRE test scores.',
        sourceUrls: ['https://www.franklin.edu/admissions'],
      },
      {
        questionEn: 'Which English proficiency tests and overall scores does Franklin University accept?',
        answerEn:
          'Franklin University approves six English exams with scores under two years old — ACCUPLACER ESL, Cambridge English Qualifications, Duolingo English Test (DET), IELTS Academic, PTE Academic, and TOEFL. Published minimums are IELTS 5.5, TOEFL iBT 75, PTE Academic 53, DET 100, or ACCUPLACER ESL 285 (100 outside the U.S.) for undergraduate programmes, and IELTS 6.0, TOEFL iBT 79, PTE Academic 57, DET 105, or ACCUPLACER ESL 295 (105 outside the U.S.) for graduate and doctoral programmes.',
        sourceUrls: ['https://www.franklin.edu/admissions/international-students'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'duolingo-english-test', 'accuplacer', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['franklin-university', 'columbus-state-community-college', 'ohio-state-university'],
    relatedGuideSlugs: ['columbus-state-community-college-admission-guide', 'case-western-reserve-university-admission-guide', 'ohio-state-presidents-ohio-and-morrill-scholarships-guide'],
    sources: [
      { label: 'Franklin University — About Us (Founded 1902 & HLC Accreditation)', url: 'https://www.franklin.edu/about-us' },
      { label: 'Franklin University — Degree Programmes Directory', url: 'https://www.franklin.edu/degrees' },
      { label: 'Franklin University — Undergraduate, Graduate & Doctoral Admissions', url: 'https://www.franklin.edu/admissions' },
      { label: 'Franklin University — International Admissions & English Score Minimums', url: 'https://www.franklin.edu/admissions/international-students' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Franklin University Columbus Ohio admission guide', 'Franklin University IELTS TOEFL PTE Duolingo', 'Franklin University no GMAT GRE Masters'],
  },

  // ── 8. East & SE Asia — Fukuoka, Japan (Fukuoka University) ───────────────
  {
    slug: 'fukuoka-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Fukuoka University (Nanakuma Campus, Japan) Admission Guide',
    descriptionEn:
      'Admissions overview for Fukuoka University in Japan (origins 1934): 9 undergraduate faculties (31 departments), 10 graduate schools (34 programs), Nanakuma campus, and international entry steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & campus', value: 'Origins in April 1934 (Fukuoka Higher Commercial School; renamed Fukuoka University April 1956); unified Nanakuma Campus, Fukuoka City' },
      { label: 'Undergraduate scope', value: '9 undergraduate faculties / 31 departments (Humanities, Law, Economics, Commerce + Evening, Science, Engineering, Medicine, Pharmacy, Sports & Health)' },
      { label: 'Graduate scope', value: '10 graduate schools / 34 master’s, doctoral & professional degree programs (Graduate School founded 1965)' },
      { label: 'Instruction & filing', value: 'Primarily Japanese-taught; domestic & international entrance bulletins published per academic year on fukuoka-u.ac.jp' },
    ],
    sections: [
      {
        headingEn: 'Consolidated Nanakuma campus uniting 9 faculties & 10 graduate schools',
        bodyEn:
          'Tracing its roots to **April 1934** (when Fukuoka Higher Commercial School opened, later becoming Fukuoka College of Commerce in 1949 and **Fukuoka University** in **April 1956**), Fukuoka University is one of western Japan’s largest comprehensive private universities. Its consolidated **Nanakuma Campus** in Fukuoka City brings together **9 undergraduate faculties spanning 31 departments** — Humanities, Law, Economics, Commerce (including an Evening School), Science, Engineering, Medicine, Pharmaceutical Sciences, and Sports and Health Science — alongside university hospitals and research institutes.\n\nAt the postgraduate level, Fukuoka University’s Graduate School (established in **1965**) spans **10 graduate schools and 34 programmes** offering Master’s, Doctoral, and professional degrees.',
        sourceUrls: [
          'https://www.fukuoka-u.ac.jp/english/history/',
          'https://www.fukuoka-u.ac.jp/english/undergraduate/',
          'https://www.fukuoka-u.ac.jp/english/graduate/',
          'https://www.fukuoka-u.ac.jp/navigation/prospective_students/',
        ],
      },
      {
        headingEn: 'Domestic Japanese entrance tracks & international bulletin verification',
        bodyEn:
          'Domestic Japanese high-school applicants apply across the undergraduate entrance examination tracks published on Fukuoka University’s prospective-student portal (**fukuoka-u.ac.jp/navigation/prospective_students/**), covering all 31 departments alongside separate Graduate School and Law School examination sessions. Medical and Pharmaceutical candidates review science prerequisites and clinical training timelines early.\n\nBecause undergraduate and most graduate classes are taught in **Japanese**, international applicants should check each academic year’s official admission bulletin on **fukuoka-u.ac.jp** for accepted Japanese-language and academic test benchmarks, 12-year schooling verification, tuition-reduction schemes, and **Certificate of Eligibility (CoE)** procedures for a Japanese Student Visa. This guide provides general educational information, not financial or Japanese immigration advice — confirm active faculty exam dates directly on fukuoka-u.ac.jp before applying.',
        sourceUrls: [
          'https://www.fukuoka-u.ac.jp/navigation/prospective_students/',
          'https://www.fukuoka-u.ac.jp/english/overview/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many undergraduate faculties and graduate schools does Fukuoka University operate?',
        answerEn:
          'Fukuoka University operates 9 undergraduate faculties (31 departments, including Medicine, Pharmacy, Engineering, Law, Science, Economics, Commerce, Humanities, and Sports & Health Science) and 10 graduate schools (34 programs).',
        sourceUrls: ['https://www.fukuoka-u.ac.jp/navigation/prospective_students/', 'https://www.fukuoka-u.ac.jp/english/graduate/'],
      },
      {
        questionEn: 'When was Fukuoka University established?',
        answerEn:
          'Its official history begins in April 1934 with the founding of Fukuoka Higher Commercial School, becoming Fukuoka University in April 1956 and opening its Graduate School in 1965.',
        sourceUrls: ['https://www.fukuoka-u.ac.jp/english/history/', 'https://www.fukuoka-u.ac.jp/english/graduate/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['fukuoka-university', 'nakamura-gakuen-university', 'kyushu-university'],
    relatedGuideSlugs: ['nakamura-gakuen-university-fukuoka-admission-guide', 'hokkaido-kyushu-and-tsukuba-admission-guide'],
    sources: [
      { label: 'Fukuoka University — Official English Overview', url: 'https://www.fukuoka-u.ac.jp/english/overview/' },
      { label: 'Fukuoka University — Historical Highlights (1934–Present)', url: 'https://www.fukuoka-u.ac.jp/english/history/' },
      { label: 'Fukuoka University — Undergraduate Faculties', url: 'https://www.fukuoka-u.ac.jp/english/undergraduate/' },
      { label: 'Fukuoka University — Graduate Schools', url: 'https://www.fukuoka-u.ac.jp/english/graduate/' },
      { label: 'Fukuoka University — Prospective Students Portal', url: 'https://www.fukuoka-u.ac.jp/navigation/prospective_students/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Fukuoka University admission guide', 'study in Fukuoka Japan Nanakuma Campus', 'Fukuoka University 9 faculties 10 graduate schools'],
  },

  // ── 9. East & SE Asia — Fukuoka, Japan (Nakamura Gakuen University) ───────
  {
    slug: 'nakamura-gakuen-university-fukuoka-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Nakamura Gakuen University (Fukuoka) Admission Guide',
    descriptionEn:
      'Admissions guide to Nakamura Gakuen University and Junior College in Jonan-ku, Fukuoka: Nutritional Sciences, Education & Distribution Science faculties, selection tracks, and access.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & location', value: 'School corporation authorised Dec 1953; Junior College 1957; 4-year University opened April 1965 at 5-7-1 Befu, Jonan-ku, Fukuoka City' },
      { label: 'Transit access', value: '1-minute walk from Befu Station Exit 1 (Fukuoka City Subway Nanakuma Line — ~14 min from Hakata Station, ~9 min from Tenjin-Minami)' },
      { label: 'Undergraduate faculties', value: 'Nutritional Sciences (Nutritional Sciences, Food Management), Education (Early Childhood/Elementary), Distribution Science + Junior College' },
      { label: 'Published selection tracks', value: 'Comprehensive Selection (Periods I/II), School Recommendation, General Selection, Transfer/Adult & Graduate School Autumn sessions' },
    ],
    sections: [
      {
        headingEn: 'Jonan-ku campus specialisations in Nutrition, Food Management, Education & Distribution',
        bodyEn:
          'Rooted in the **Nakamura Gakuen** school corporation authorised in **December 1953** (launching Fukuoka Higher Nutrition School in 1954, the Junior College in 1957, and four-year **Nakamura Gakuen University** in **April 1965**), the campus sits at **5-7-1 Befu, Jonan-ku, Fukuoka City**, one minute on foot from Befu Station Exit 1 on the Nanakuma Subway Line (about 14 minutes from Hakata Station and 9 minutes from Tenjin-Minami).\n\nRather than covering every discipline, Nakamura Gakuen concentrates on three applied faculties plus its Junior College: the **Faculty of Nutritional Sciences** (Department of Nutritional Sciences and Department of Food Management), the **Faculty of Education** (Department of Early Childhood and Elementary Education), and the **Faculty of Distribution Science** (Department of Distribution Science), alongside Junior College tracks in Food and Nutrition, Career Development, and Early Childhood Care, plus Graduate School study.',
        sourceUrls: [
          'https://www.nakamura-u.ac.jp/outline/basicinfo/history.html',
          'https://www.nakamura-u.ac.jp/outline/access.html',
          'https://www.nakamura-u.ac.jp/admission/',
        ],
      },
      {
        headingEn: 'Published Japanese selection tracks & international applicant verification',
        bodyEn:
          'Nakamura Gakuen University publishes multiple annual domestic intake rounds on **nakamura-u.ac.jp/admission/**: **Comprehensive Selection** (Period I in October and Period II in December), **School Recommendation Selection** (November), **General Selection**, adult/transfer examinations, and **Graduate School** entrance examinations (including its Autumn entrance session).\n\nBecause courses are delivered in **Japanese** (and nutrition or teaching credentials follow Japanese national qualification standards), international candidates should check each cycle’s official entrance booklet on **nakamura-u.ac.jp/admission/** for required Japanese-proficiency benchmarks, transcript authentication, interview dates, and Japanese Student Visa Certificate of Eligibility procedures. This guide is general educational information, not financial or Japanese immigration advice — verify active exam windows and fees on nakamura-u.ac.jp before applying.',
        sourceUrls: [
          'https://www.nakamura-u.ac.jp/admission/',
          'https://www.nakamura-u.ac.jp/outline/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the three undergraduate faculties at Nakamura Gakuen University?',
        answerEn:
          'Nakamura Gakuen University offers the Faculty of Nutritional Sciences (Nutritional Sciences & Food Management), the Faculty of Education (Early Childhood & Elementary Education), and the Faculty of Distribution Science, alongside its Junior College.',
        sourceUrls: ['https://www.nakamura-u.ac.jp/admission/'],
      },
      {
        questionEn: 'Where is Nakamura Gakuen University located in Fukuoka?',
        answerEn:
          'Its campus is at 5-7-1 Befu, Jonan-ku, Fukuoka City (814-0198), a one-minute walk from Exit 1 of Befu Station on the Fukuoka City Subway Nanakuma Line.',
        sourceUrls: ['https://www.nakamura-u.ac.jp/outline/access.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nakamura-gakuen-university', 'fukuoka-university', 'kyushu-university'],
    relatedGuideSlugs: ['fukuoka-university-admission-guide', 'hokkaido-kyushu-and-tsukuba-admission-guide'],
    sources: [
      { label: 'Nakamura Gakuen University — University Guide', url: 'https://www.nakamura-u.ac.jp/outline/' },
      { label: 'Nakamura Gakuen University — Institutional History (1953–Present)', url: 'https://www.nakamura-u.ac.jp/outline/basicinfo/history.html' },
      { label: 'Nakamura Gakuen University — Campus Access (Jonan-ku, Fukuoka)', url: 'https://www.nakamura-u.ac.jp/outline/access.html' },
      { label: 'Nakamura Gakuen University — Prospective Students & Admissions Portal', url: 'https://www.nakamura-u.ac.jp/admission/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Nakamura Gakuen University Fukuoka admission', 'Nutrition and Education university Fukuoka Japan', 'Nakamura Gakuen Befu Jonan-ku'],
  },

  // ── 10. Russia & CIS — Vladivostok (VVSU) ─────────────────────────────────
  {
    slug: 'vladivostok-state-university-vvsu-admission-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'common',
    titleEn: 'Vladivostok State University (VVSU) Admission Guide',
    descriptionEn:
      'Admissions guide to Vladivostok State University (VVSU) in Primorsky Krai, Russia: statutory institutes, 67 Bachelor’s, 5 Specialist & 20 Master’s tracks, EGE/Gosuslugi, and Preparatory Faculty.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory founding & founder', value: 'Founded 13 September 1967 (originally Far Eastern Technological Institute); federal public university under the Ministry of Science and Higher Education of Russia' },
      { label: 'Campus & student body', value: '41 Gogolya Street, Vladivostok, Primorsky Krai; ~15,000 students from 60 Russian regions and 22 countries' },
      { label: 'Published degree catalogue', value: '67 Bachelor’s, 5 Specialist, 20 Master’s, 11 Doctoral (Aspirantura) & Secondary Vocational (SPO) programmes' },
      { label: 'Verified academic institutes', value: 'IT & Data Analysis; International Business, Economics & Management; Law; Pedagogy & Linguistics; Tourism & Creative Industries; Higher School of Film & TV' },
    ],
    sections: [
      {
        headingEn: 'Federal public university in Vladivostok across statutory academic institutes',
        bodyEn:
          'Established on **13 September 1967** as the Far Eastern Technological Institute and situated at **41 Gogolya Street in Vladivostok**, **Vladivostok State University (VVSU)** is a federal state budgetary university supervised by the **Ministry of Science and Higher Education of the Russian Federation**. VVSU enrols roughly **15,000 students** drawn from **60 Russian regions and 22 countries**.\n\nPer VVSU’s statutory structure (**vvsu.ru/sveden/struct/**) and admissions catalogue, academic delivery spans the **Institute of Information Technologies and Data Analysis**, **Institute of International Business, Economics and Management**, **Institute of Law**, **Institute of Pedagogy and Linguistics**, **Institute of Tourism and Creative Industries**, and **Higher School of Film and Television** across **67 Bachelor’s**, **5 Specialist**, **20 Master’s**, **11 Doctoral (Aspirantura)**, and Secondary Vocational (SPO) college pathways (68 programmes after Grade 9 and 50 after Grade 11).',
        sourceUrls: [
          'https://www.vvsu.ru/sveden/common/',
          'https://www.vvsu.ru/sveden/struct/',
          'https://www.vvsu.ru/about/',
          'https://www.vvsu.ru/admission/',
        ],
      },
      {
        headingEn: 'EGE & Gosuslugi domestic entry vs international quota, nostrification & Preparatory Faculty',
        bodyEn:
          'Domestic Russian applicants apply via **Gosuslugi** or VVSU’s admissions portal using **Unified State Examination (EGE)** subject scores required for each degree code (or university entrance tests for eligible vocational-college graduates). State-funded budget seats and contract-fee places follow annual federal admission rules published on **vvsu.ru/admission/**.\n\nInternational applicants coordinate with VVSU’s **Department of International and Cultural Activities** (**vvsu.ru/international_cooperation/**) through either **federal-budget Russian Government quota** channels or direct contract enrolment. Foreign candidates verify diploma recognition/legalisation requirements, enrol in the **Institute of Training of Foreign Citizens / Preparatory Faculty** where Russian preparation is needed, and follow current Russian student visa invitation, medical-insurance, and migration-registration rules. This guide is general educational information, not legal or immigration advice — confirm active tuition schedules and entry rules on vvsu.ru before applying.',
        sourceUrls: [
          'https://www.vvsu.ru/admission/',
          'https://www.vvsu.ru/international_cooperation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many higher-education degree programmes does Vladivostok State University publish?',
        answerEn:
          'VVSU’s admissions page lists 67 Bachelor’s programmes, 5 Specialist programmes, 20 Master’s programmes, and 11 Aspirantura (doctoral) programmes, alongside Secondary Vocational Education (SPO) college tracks.',
        sourceUrls: ['https://www.vvsu.ru/admission/'],
      },
      {
        questionEn: 'Does VVSU offer a Preparatory Faculty for international students?',
        answerEn:
          'Yes — VVSU operates its Institute of Training of Foreign Citizens and publishes a dedicated Preparatory Faculty track alongside federal-budget quota admission and foreign-credential recognition guidance on vvsu.ru/international_cooperation/.',
        sourceUrls: ['https://www.vvsu.ru/sveden/struct/', 'https://www.vvsu.ru/international_cooperation/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['vladivostok-state-university', 'pacific-state-medical-university', 'far-eastern-federal-university'],
    relatedGuideSlugs: ['pacific-state-medical-university-vladivostok-admission-guide', 'far-eastern-federal-university-admission-guide', 'vladivostok-state-university-named-and-state-scholarships-guide'],
    sources: [
      { label: 'VVSU — Statutory Common Disclosure (Founded 13.09.1967)', url: 'https://www.vvsu.ru/sveden/common/' },
      { label: 'VVSU — Statutory Structure of Institutes & Schools', url: 'https://www.vvsu.ru/sveden/struct/' },
      { label: 'VVSU — About the University', url: 'https://www.vvsu.ru/about/' },
      { label: 'VVSU — Admissions Overview', url: 'https://www.vvsu.ru/admission/' },
      { label: 'VVSU — International Cooperation & Foreign Student Admission', url: 'https://www.vvsu.ru/international_cooperation/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Vladivostok State University VVSU admission', 'study in Vladivostok Russia', 'VVSU foreign quota and EGE'],
  },

  // ── 11. Russia & CIS — Vladivostok (Pacific State Medical University) ─────
  {
    slug: 'pacific-state-medical-university-vladivostok-admission-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'common',
    titleEn: 'Pacific State Medical University (Vladivostok) Admission Guide',
    descriptionEn:
      'Admissions guide to Pacific State Medical University (PSMU / TGMU) in Vladivostok under Russia’s Ministry of Health: verified clinical faculties/institutes, EGE, residency & licensing checks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory founding & founder', value: 'Founded 1 September 1958; federal medical university under the Ministry of Health of the Russian Federation' },
      { label: 'Main campus address', value: '2 Ostryakova Avenue, Vladivostok, 690002, Primorsky Krai, Russia (with affiliated clinical departments across Vladivostok hospitals)' },
      { label: 'Verified faculties & institutes', value: 'General Medicine, Dentistry, Pediatrics, Surgery, Therapy, Clinical Neurology, Public Health & Preventive Medicine, Fundamental Foundations & IT in Medicine, Residency & Master’s' },
      { label: 'Core admission route', value: 'EGE via Gosuslugi for domestic Specialist seats; internal entrance tests & foreign credential recognition for eligible foreign entrants' },
    ],
    sections: [
      {
        headingEn: 'Ministry of Health medical university training Primorsky Krai clinicians since 1958',
        bodyEn:
          'Founded on **1 September 1958** and headquartered at **2 Ostryakova Avenue in Vladivostok**, **Pacific State Medical University (PSMU / FGBOU VO TGMU Minzdrava Rossii)** operates directly under the **Ministry of Health of the Russian Federation**. Unlike general multi-faculty universities, PSMU focuses on clinical and healthcare training — pairing foundational departments (such as Human Anatomy at 4 Ostryakova Avenue) with hospital-embedded clinical chairs across Vladivostok.\n\nIts statutory academic structure (**tgmu.ru/sveden/struct/**) encompasses the **Faculty of General Medicine**, **Faculty and Institute of Dentistry**, **Institute of Pediatrics**, **Institute of Surgery**, **Institute of Therapy and Instrumental Diagnostics**, **Institute of Clinical Neurology and Rehabilitation Medicine**, **Faculty of Public Health**, **Institute of Preventive Medicine**, **Institute of Fundamental Foundations and IT in Medicine**, and **Faculty of Residency (Ordinatura) and Master’s Studies**, alongside doctoral (**Aspirantura**) and secondary vocational training.',
        sourceUrls: [
          'https://tgmu.ru/sveden/common/',
          'https://tgmu.ru/sveden/struct/',
          'https://tgmu.ru/sveden/education/',
        ],
      },
      {
        headingEn: 'EGE medical selection, international entrance tests & home-country licensing checks',
        bodyEn:
          'Russian domestic applicants apply via **Gosuslugi** or PSMU’s Admissions Commission using **EGE** results for Specialist healthcare programmes across general federal-budget seats, targeted-training quotas, and contract-fee places, while medical graduates apply to **Ordinatura** clinical residency and Master’s tracks.\n\nInternational students considering medical study in Vladivostok must check three official items before applying: (1) current PSMU entrance examination subjects and language-of-instruction rules on **tgmu.ru**, (2) Russian diploma legalisation/recognition and student visa invitation procedures, and (3) **home-country medical licensing rules** (for example, Indian applicants must independently verify NEET-UG qualification, clinical duration, internship, and language-of-instruction compliance under the National Medical Commission’s FMGL regulations before enrolling abroad). This guide is general educational information, not medical, legal, or immigration advice.',
        sourceUrls: [
          'https://tgmu.ru/sveden/common/',
          'https://tgmu.ru/sveden/education/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Russian ministry oversees Pacific State Medical University?',
        answerEn:
          'Pacific State Medical University’s statutory disclosure confirms that its founder is the Ministry of Health of the Russian Federation (Minzdrav Rossii), established on 1 September 1958.',
        sourceUrls: ['https://tgmu.ru/sveden/common/'],
      },
      {
        questionEn: 'What should international medical applicants verify before applying to PSMU?',
        answerEn:
          'International candidates should confirm active language of instruction, entrance exam subjects, diploma recognition, visa rules on tgmu.ru, and their home country’s foreign medical graduate licensing regulations before paying fees.',
        sourceUrls: ['https://tgmu.ru/sveden/education/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['pacific-state-medical-university', 'vladivostok-state-university', 'far-eastern-federal-university'],
    relatedGuideSlugs: ['vladivostok-state-university-vvsu-admission-guide', 'far-eastern-federal-university-admission-guide', 'vladivostok-state-university-named-and-state-scholarships-guide'],
    sources: [
      { label: 'Pacific State Medical University — Statutory Common Disclosure (01.09.1958)', url: 'https://tgmu.ru/sveden/common/' },
      { label: 'Pacific State Medical University — Accredited Education Disclosure', url: 'https://tgmu.ru/sveden/education/' },
      { label: 'Pacific State Medical University — Faculties, Institutes & Clinical Departments', url: 'https://tgmu.ru/sveden/struct/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Pacific State Medical University Vladivostok admission', 'TGMU Vladivostok medical degree Russia', 'study medicine in Vladivostok'],
  },

  // ── 12. India — Lucknow, Uttar Pradesh (IIIT Lucknow) ─────────────────────
  {
    slug: 'iiit-lucknow-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'IIIT Lucknow Admission Guide: B.Tech (JoSAA), M.Tech & MBA (CUET-PG)',
    descriptionEn:
      'Official admission routes at IIIT Lucknow (Institute of National Importance): B.Tech IT/CS/CSB/CSAI via JEE Main & JoSAA/CSAB, M.Tech CS via GATE & CCMT, MBA Digital Business via CUET-PG, M.Sc. & PhD.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory status & founding', value: 'Institute of National Importance by Act of Parliament (PPP mode: Govt. of India, Govt. of UP & U.P. Electronics Corp.); first B.Tech batch 2015–16' },
      { label: 'Campus location', value: 'Chak Ganjaria, C.G. City, Lucknow – 226002, Uttar Pradesh, India' },
      { label: 'Undergraduate B.Tech tracks', value: 'B.Tech in IT, Computer Science (CS), CS & Business (CSB), and CS & Artificial Intelligence (CSAI) via JEE Main + JoSAA/CSAB' },
      { label: 'PG & PhD pathways', value: 'M.Tech (CS) via GATE + CCMT; MBA (Digital Business) via CUET-PG (50% grad/X/XII bar); M.Sc. (Data Science, AI & ML, Economics & Mgmt.) & PhD' },
    ],
    sections: [
      {
        headingEn: 'PPP Institute of National Importance in Chak Ganjaria across Computing & Digital Business',
        bodyEn:
          'Designated an **Institute of National Importance** by Act of Parliament and established in **Public-Private Partnership (PPP) mode** with financial participation from the **Government of India (Ministry of Education)**, the **Government of Uttar Pradesh**, and **U.P. Electronics Corporation Ltd.**, the **Indian Institute of Information Technology, Lucknow (IIIT Lucknow)** admitted its first B.Tech Information Technology cohort of 50 students in **2015–16**.\n\nFrom its permanent campus at **Chak Ganjaria, C.G. City, Lucknow**, IIIT Lucknow delivers a focused computing and digital-economy portfolio: four **B.Tech** specialisations (**IT, CS, CSB [Computer Science & Business], and CSAI [Computer Science & Artificial Intelligence]**), **M.Tech (Computer Science)**, **M.Sc.** degrees in **Data Science, AI & ML, and Economics & Management**, an **MBA (Digital Business)** under the Department of Management & Humanities, and **PhD** research programmes.',
        sourceUrls: [
          'https://iiitl.ac.in/index.php/at-a-glance/',
          'https://iiitl.ac.in/index.php/admission/',
          'https://iiitl.ac.in/index.php/msc-data-science/',
        ],
      },
      {
        headingEn: 'JoSAA/CSAB (JEE Main), CCMT (GATE), CUET-PG MBA & PhD interview rounds',
        bodyEn:
          'Undergraduate **B.Tech** admissions follow centralised national seat allocation: candidates qualify through **JEE Main** and register choices through **JoSAA** (and **CSAB** special rounds), followed by physical reporting and academic commencement (published as 27 August for the 2026 B.Tech intake). For postgraduate engineering, **M.Tech (CS)** seats are allotted through **CCMT** using valid **GATE** scores.\n\nFor **MBA (Digital Business)**, IIIT Lucknow runs registration through **CUET-PG**, requiring a bachelor’s degree in any discipline with at least **50% marks or equivalent CGPA** in graduation, Class X, and Class XII (with a **5% relaxation** for SC/ST/PwD candidates). Separate institute brochures and written/personal interview schedules govern **M.Sc.** and **PhD** intakes (for example, January 2027 PhD interviews scheduled 11–12 January 2027). This guide provides general educational information, not financial or admission-outcome advice — always verify active seat matrices, fee structures, and reporting dates on iiitl.ac.in, josaa.nic.in, and ccmt.admissions.nic.in before locking choices.',
        sourceUrls: [
          'https://iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/',
          'https://iiitl.ac.in/index.php/admission-in-m-tech-through-ccmt/',
          'https://iiitl.ac.in/index.php/mbadigital-business/',
          'https://iiitl.ac.in/index.php/phd-advertisement-3/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which B.Tech specialisations does IIIT Lucknow offer through JoSAA/CSAB?',
        answerEn:
          'IIIT Lucknow lists four B.Tech programmes under JoSAA/CSAB admissions: Information Technology (IT), Computer Science (CS), Computer Science & Business (CSB), and Computer Science & Artificial Intelligence (CSAI).',
        sourceUrls: ['https://iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/'],
      },
      {
        questionEn: 'Which entrance test and eligibility bar apply to IIIT Lucknow’s MBA (Digital Business)?',
        answerEn:
          'IIIT Lucknow conducts MBA (Digital Business) registration through CUET-PG, requiring a bachelor’s degree in any discipline plus at least 50% marks/CGPA in graduation, Class X, and Class XII (5% relaxation for SC/ST/PwD candidates).',
        sourceUrls: ['https://iiitl.ac.in/index.php/mbadigital-business/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'cuet-pg'],
    relatedCollegeSlugs: ['iiit-lucknow', 'university-of-lucknow', 'iim-lucknow'],
    relatedGuideSlugs: ['university-of-lucknow-admission-guide', 'how-to-get-admission-in-iim-lucknow'],
    sources: [
      { label: 'IIIT Lucknow — At a Glance (PPP INI, First Batch 2015–16)', url: 'https://iiitl.ac.in/index.php/at-a-glance/' },
      { label: 'IIIT Lucknow — Admissions Hub', url: 'https://iiitl.ac.in/index.php/admission/' },
      { label: 'IIIT Lucknow — B.Tech JoSAA / CSAB Admissions', url: 'https://iiitl.ac.in/index.php/admission-in-b-tech-through-jossa-csab-2022/' },
      { label: 'IIIT Lucknow — M.Tech CCMT Admissions', url: 'https://iiitl.ac.in/index.php/admission-in-m-tech-through-ccmt/' },
      { label: 'IIIT Lucknow — MBA (Digital Business) CUET-PG Registration & Eligibility', url: 'https://iiitl.ac.in/index.php/mbadigital-business/' },
      { label: 'IIIT Lucknow — M.Sc. (Data Science) Programme Overview', url: 'https://iiitl.ac.in/index.php/msc-data-science/' },
      { label: 'IIIT Lucknow — PhD Admissions Calendar (January 2027)', url: 'https://iiitl.ac.in/index.php/phd-advertisement-3/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['IIIT Lucknow admission guide', 'IIIT Lucknow JoSAA CSAB B.Tech CSAI CSB', 'IIIT Lucknow CUET-PG MBA Digital Business and CCMT M.Tech'],
  },

  // ── 13. India — Lucknow, Uttar Pradesh (University of Lucknow) ────────────
  {
    slug: 'university-of-lucknow-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'University of Lucknow Admission Guide: LURN, UG, PG & PhD',
    descriptionEn:
      'Complete admission overview for the University of Lucknow (est. 1920): 13 faculties, 51 departments, 15 UG & 67 PG programmes, LURN Admission Cell tracks, plus International and NRI forms.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Establishment & scale', value: 'Established 1920 under the U.P. State Universities Act; 219.01-acre campuses, 16,365 students, 478 teaching faculty & 556 associated colleges' },
      { label: 'Academic structure', value: '13 Faculties, 51 Departments & 16 Institutes/Centres spanning Arts, Science, Commerce, Law, Education, Fine Arts, Management, Engineering & Agriculture' },
      { label: 'Programme breadth', value: '15 Undergraduate programmes, 67 Postgraduate programmes, UG Professional (BBA/BCA), PG Management (MBA/MTTM), Engineering & Pharmacy, and Ph.D.' },
      { label: 'Admission registration', value: 'University of Lucknow Admission Cell via LURN / LURNS plus dedicated International Student & NRI/NRI-Sponsored online application forms' },
    ],
    sections: [
      {
        headingEn: '1920 public state university spanning 13 faculties, 51 departments & 556 colleges',
        bodyEn:
          'Established in **1920** and governed under the **Uttar Pradesh State Universities Act**, the **University of Lucknow** spans **219.01 acres** across its Old Campus (home to the Tagore Library founded alongside the university in 1920) and New Campus in Lucknow. According to the university’s published institutional profile, the campus enrols **16,365 students** supported by **478 teaching faculty** across **13 faculties, 51 teaching departments, and 16 institutes/centres**, while affiliating **556 associated colleges**.\n\nAcademic breadth covers **15 Undergraduate programmes** and **67 Postgraduate programmes** across the Faculties of Arts, Science, Commerce, Law, Education, Fine Arts, Management Studies, Engineering & Technology, and Agriculture, alongside vocational courses and doctoral research.',
        sourceUrls: [
          'https://www.lkouniv.ac.in/en/page/university-at-a-glance',
          'https://www.lkouniv.ac.in/en/page/history',
          'https://www.lkouniv.ac.in/en/page/undergraduate-program',
          'https://www.lkouniv.ac.in/en/page/postgraduate-program',
        ],
      },
      {
        headingEn: 'LURN Admission Cell streams (UG, PG, Engineering/Pharmacy, PhD) & International/NRI forms',
        bodyEn:
          'Campus admissions are coordinated by the **University of Lucknow Admission Cell** (**lkouniv.ac.in/en/page/dean-admissions**), where domestic applicants register through the **Lucknow University Registration Number (LURN / LURNS)** system across distinct tracks: **Undergraduate Programmes**, **UG Professional Programmes (BBA, BCA, and BBA Tourism & Hospitality)**, **Postgraduate Programmes (including LLM and LLB)**, **PG Management Programmes (MBA and MTTM)**, **M.Ed.**, **Engineering and Pharmacy Programmes (B.Tech., B.Pharm., MCA, and M.Tech. Part-Time)**, and the **Ph.D. Programme**.\n\nInternational applicants and NRI/NRI-sponsored candidates file through the separate **International Student Application Form** or **Online Application Form for NRI/NRI Sponsored Admission** published by the Admission Cell, verifying credential equivalence and Indian Student Visa rules before arrival. This guide is general educational information, not legal or admission advice — always confirm each academic year’s active entrance test syllabus, national/state counselling linkages, reservation rules, and fee structures directly on lkouniv.ac.in before applying.',
        sourceUrls: [
          'https://www.lkouniv.ac.in/en/page/dean-admissions',
          'https://www.lkouniv.ac.in/en/page/university-at-a-glance',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many faculties, departments, and degree programmes does the University of Lucknow publish?',
        answerEn:
          'The University of Lucknow’s University at a Glance profile lists 13 faculties, 51 departments, 16 institutes/centres, 15 undergraduate programmes, 67 postgraduate programmes, and 556 associated colleges.',
        sourceUrls: ['https://www.lkouniv.ac.in/en/page/university-at-a-glance'],
      },
      {
        questionEn: 'Which application streams does the University of Lucknow Admission Cell administer?',
        answerEn:
          'The Admission Cell administers LURN/LURNS registration across Undergraduate, UG Professional (BBA/BCA), Postgraduate (incl. LLM/LLB), PG Management (MBA/MTTM), M.Ed., Engineering & Pharmacy (B.Tech./B.Pharm./MCA/M.Tech. Part-Time), Ph.D., International Student, and NRI/NRI-Sponsored forms.',
        sourceUrls: ['https://www.lkouniv.ac.in/en/page/dean-admissions'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-lucknow', 'iiit-lucknow', 'iim-lucknow'],
    relatedGuideSlugs: ['iiit-lucknow-admission-guide', 'how-to-get-admission-in-iim-lucknow'],
    sources: [
      { label: 'University of Lucknow — University at a Glance (Est. 1920)', url: 'https://www.lkouniv.ac.in/en/page/university-at-a-glance' },
      { label: 'University of Lucknow — Tagore Library & 1920 Founding History', url: 'https://www.lkouniv.ac.in/en/page/history' },
      { label: 'University of Lucknow — Admission Cell (LURN, UG/PG/Engineering/PhD, International & NRI)', url: 'https://www.lkouniv.ac.in/en/page/dean-admissions' },
      { label: 'University of Lucknow — Undergraduate Programmes', url: 'https://www.lkouniv.ac.in/en/page/undergraduate-program' },
      { label: 'University of Lucknow — Postgraduate Programmes', url: 'https://www.lkouniv.ac.in/en/page/postgraduate-program' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Lucknow admission guide', 'Lucknow University LURN UG PG PhD', 'Lucknow University 13 faculties 51 departments'],
  },
];
