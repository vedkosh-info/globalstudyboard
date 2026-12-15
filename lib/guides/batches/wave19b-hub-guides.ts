import type { Guide } from '@/lib/guides';

/**
 * Wave 19B — 16 Dedicated Net-New University Admission Guides Across 6 Peer Destinations
 * Paired 1:1 with WAVE19B_CITY_HUBS_BATCH (16 new secular colleges unlocking 8 brand-new
 * regional city directories: Nottingham, Turin, Maastricht, Windsor, San Diego, Durham,
 * George Town, Mangaluru). All 16 titles passed `find-home` with zero existing guide match.
 *
 * Every fact, academic unit, deadline, fee, portal, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional pages on 2026-12-13.
 */
export const WAVE19B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Nottingham, England (Nottingham College) ─────────────
  {
    slug: 'nottingham-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Nottingham College Admission Guide (FE & University Level)',
    descriptionEn:
      'Official guide to Nottingham College in Nottingham, England: 16–18 and 19+ courses, HNC/HND and Foundation Degrees, UCAS vs direct portal, and ESOL support.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & registration', value: 'Nottingham, England, UK (City Hub, High Pavement Sixth Form, Highfields & Ruddington; URN 130776, UKPRN 10004577)' },
      { label: 'Course portfolio', value: '140+ school-leaver courses (25 areas), 110+ full-time 19+ courses (24 areas), plus HNC/HND, Foundation Degrees & BA (Hons) progression across 16+ areas' },
      { label: 'How to apply', value: 'Online Nottingham College application portal year-round (part-time opens July for September); full-time HE via UCAS, part-time HE direct' },
      { label: 'Financial & ESOL routes', value: 'College finance support for households under £30,000 net income (co-funded Level 2 fee help £16,009.51–£30,000); ESOL via centres or BEGIN' },
    ],
    sections: [
      {
        headingEn: 'Nottingham campuses, 16–18 / 19+ courses, and university-level HNC/HND pathways',
        bodyEn:
          '**Nottingham College** (URN **130776**, UKPRN **10004577**) is one of Nottingham’s main public further-education and higher-technical providers, operating across city and Nottinghamshire sites including **City Hub**, **High Pavement Sixth Form**, **Highfields**, and **Ruddington**.\n\n- **16–18 school-leaver provision:** More than **140 courses across 25 subject areas**, including A Levels, T Levels, Animal Science, Art and Design, Business, Management and Accounts, Catering and Hospitality, Computing, IT and Esports, Construction, Defence and Military Pathway, Early Years and Education, Electrical Engineering, ESOL, and Fashion and Textiles.\n- **19+ adult & university-level study:** Over **110 full-time 19+ courses across 24 areas** (including **Access to Higher Education**) alongside **Foundation Degrees**, **BA (Hons) progression degrees**, and **HNC (Level 4, 1 year full-time or 2 years part-time) / HND** qualifications across **more than 16 subject areas** for learners progressing from A-levels, BTECs, or workplace experience.',
        sourceUrls: [
          'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses',
          'https://www.nottinghamcollege.ac.uk/study/19-students/full-time-courses',
          'https://www.nottinghamcollege.ac.uk/study/university-level',
        ],
      },
      {
        headingEn: 'Online portal registration, UCAS full-time HE route, and learner support',
        bodyEn:
          'Application channels depend on level and study mode:\n\n- **FE & part-time online portal:** Applications are accepted year-round with no fixed FE deadline (full-time applicants are advised to apply early; part-time applications open from **July** for September starts). Clicking **Apply Now** on a course page opens the online portal where candidates register an account (password of at least 7 characters with upper/lowercase letters and a digit) and receive a tracking username by email.\n- **University-level & apprenticeships:** **Full-time higher education** applications go through **UCAS**, while **part-time HE** applications go directly to Nottingham College. Apprenticeship vacancies advertise employer-paid roles (enquiries: **business@nottinghamcollege.ac.uk**), and ESOL learners apply at college centres or through partner service **BEGIN** (**0115 978 0942**, **enquiries@begin.org.uk**). Households with under **£30,000** annual net income may apply for college financial support covering equipment, travel, meals, or childcare (plus Level 2 co-funded fee support for net household incomes between **£16,009.51** and **£30,000**; main telephone **0115 9100 100**).\n\nThis guide provides general educational information, not financial or UK immigration advice — verify active course entry criteria, tuition funding rules, and UKVI regulations directly on nottinghamcollege.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.nottinghamcollege.ac.uk/contact-us',
          'https://www.nottinghamcollege.ac.uk/study/19-students/how-to-apply-for-a-part-time-course',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I apply to Nottingham College university-level courses through UCAS or directly?',
        answerEn:
          'Nottingham College states that applications for full-time Higher Education / university-level courses go through UCAS, whereas applications for part-time Higher Education courses are submitted directly to the college.',
        sourceUrls: ['https://www.nottinghamcollege.ac.uk/contact-us'],
      },
      {
        questionEn: 'When do part-time course applications open at Nottingham College?',
        answerEn:
          'Nottingham College accepts further-education applications year-round and notes that part-time course applications open from July for a September start via its online application portal.',
        sourceUrls: ['https://www.nottinghamcollege.ac.uk/contact-us'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'btec-nationals', 't-levels', 'access-to-he-diploma'],
    relatedCollegeSlugs: ['nottingham-college', 'university-of-law-nottingham', 'university-of-nottingham'],
    relatedGuideSlugs: ['university-of-law-nottingham-admission-guide', 'how-to-get-admission-in-university-of-nottingham'],
    sources: [
      { label: 'Nottingham College — School Leavers Courses (16–18)', url: 'https://www.nottinghamcollege.ac.uk/study/16-18-students/view-school-leavers-courses' },
      { label: 'Nottingham College — Full-Time Courses for 19+ Students', url: 'https://www.nottinghamcollege.ac.uk/study/19-students/full-time-courses' },
      { label: 'Nottingham College — University Level Study (HNC/HND & Degrees)', url: 'https://www.nottinghamcollege.ac.uk/study/university-level' },
      { label: 'Nottingham College — How to Apply for a Part-Time Course', url: 'https://www.nottinghamcollege.ac.uk/study/19-students/how-to-apply-for-a-part-time-course' },
      { label: 'Nottingham College — Contact Us (UCAS, Part-Time, Financial Support & ESOL)', url: 'https://www.nottinghamcollege.ac.uk/contact-us' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Nottingham College admission guide', 'Nottingham College HNC HND UCAS', 'Nottingham further education courses'],
  },

  // ── 2. UK & Ireland — Nottingham, England (The University of Law – Nottingham) ──
  {
    slug: 'university-of-law-nottingham-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'The University of Law – Nottingham Campus Admission Guide',
    descriptionEn:
      'Official guide to The University of Law’s Nottingham campus: undergraduate and postgraduate law and business courses, SQE preparation, and £1,000 Nottingham PG Award.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: 'Nottingham city business district adjacent to Nottingham Castle, close to Nottingham railway station, buses & trams' },
      { label: 'Academic scope', value: 'Undergraduate & postgraduate law and business degrees (foundation year, accelerated & online options) plus centralised SQE preparation' },
      { label: 'Teaching & QWE', value: 'Over 90% of law lecturers are qualified lawyers; on-site Employability & Pro Bono teams plus 4 weeks of QWE in the Legal Advice Centre (T&Cs apply)' },
      { label: 'Campus award & contacts', value: '£1,000 Nottingham Postgraduate Award (1 June 2026–31 May 2027 starts, T&Cs apply); UK 0800 289 997 / Intl +44 (0) 1483 216 000' },
    ],
    sections: [
      {
        headingEn: 'Nottingham city-centre campus, law and business tracks, and SQE preparation',
        bodyEn:
          '**The University of Law’s Nottingham campus** sits in the city’s central business district adjacent to **Nottingham Castle**, close to local law firms and businesses and within easy reach of Nottingham railway station. Teaching focuses on practical legal and business training: over **90% of law lecturers at the Nottingham campus are qualified lawyers**, supported by on-site **Employability** and **Pro Bono** teams hosting regular firm insight talks.\n\n- **Undergraduate courses:** Practice-focused **Law and Business** degrees available with optional **foundation years**, **accelerated** pathways, and **on-campus or online** study formats.\n- **Postgraduate & SQE routes:** Postgraduate law and business degrees alongside structured **Solicitors Qualifying Examination (SQE)** preparation replacing the former LPC route for most aspiring solicitors in England and Wales. ULaw publishes a **76%** first-attempt pass rate for its **January 2026 SQE1** cohort (based on over 2,000 survey responses, versus the SRA’s **58%** national first-time pass rate) and offers **four weeks of Qualifying Work Experience (QWE)** inside its Legal Advice Centre (subject to terms and conditions), alongside **91%** of employed postgraduate graduates in highly skilled employment at 15 months (2023/24 HESA Graduate Outcomes data).',
        sourceUrls: [
          'https://www.law.ac.uk/locations/nottingham/',
          'https://www.law.ac.uk/study/undergraduate/',
          'https://www.law.ac.uk/study/postgraduate/',
          'https://www.law.ac.uk/study/postgraduate/sqe/',
        ],
      },
      {
        headingEn: 'Housing partnerships, accessibility, and the £1,000 Nottingham Postgraduate Award',
        bodyEn:
          'Although The University of Law does not own university halls in Nottingham, it reserves a limited allocation of purpose-built rooms each year for **first-year undergraduate, foundation-year, and international students** through nominated accommodation providers and partners with **Studentpad**. The Nottingham building provides step-free access, lifts to all floors, a portable hearing loop, accessible restrooms, and remote appointments via the **Disability and Inclusion Service** (no general student parking on site; limited permit-based Blue Badge spaces).\n\n- **Nottingham Postgraduate Award:** Students starting a qualifying postgraduate course at the Nottingham campus between **1 June 2026 and 31 May 2027** are eligible for the **£1,000 Nottingham Postgraduate Award** (subject to published terms and conditions).\n- **Enquiries:** UK prospective students call **0800 289 997** and international students call **+44 (0) 1483 216 000** (in-person and virtual Open Days run throughout the year).\n\nThis guide provides general educational information, not legal or UK immigration advice — confirm course entry thresholds, SRA SQE registration fees, and UKVI Student visa rules directly on law.ac.uk, sqe.sra.org.uk, and gov.uk.',
        sourceUrls: [
          'https://www.law.ac.uk/locations/nottingham/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does The University of Law offer a scholarship specific to its Nottingham campus?',
        answerEn:
          'Yes. ULaw’s Nottingham campus page lists a £1,000 Nottingham Postgraduate Award for students starting qualifying postgraduate courses at the Nottingham campus between 1 June 2026 and 31 May 2027, subject to published terms and conditions.',
        sourceUrls: ['https://www.law.ac.uk/locations/nottingham/'],
      },
      {
        questionEn: 'Can students complete Qualifying Work Experience (QWE) through ULaw’s SQE pathway?',
        answerEn:
          'ULaw states that SQE students can access four weeks of Qualifying Work Experience (QWE) inside its Legal Advice Centre working on real-life cases, subject to published terms and conditions.',
        sourceUrls: ['https://www.law.ac.uk/study/postgraduate/sqe/'],
      },
    ],
    relatedExamSlugs: ['sra-sqe', 'a-levels'],
    relatedCollegeSlugs: ['university-of-law-nottingham', 'nottingham-college', 'university-of-nottingham'],
    relatedGuideSlugs: ['nottingham-college-admission-guide', 'how-to-get-admission-in-university-of-nottingham'],
    sources: [
      { label: 'The University of Law — Nottingham Campus', url: 'https://www.law.ac.uk/locations/nottingham/' },
      { label: 'The University of Law — Undergraduate Courses', url: 'https://www.law.ac.uk/study/undergraduate/' },
      { label: 'The University of Law — Postgraduate Courses', url: 'https://www.law.ac.uk/study/postgraduate/' },
      { label: 'The University of Law — SQE Courses & QWE', url: 'https://www.law.ac.uk/study/postgraduate/sqe/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Law Nottingham campus', 'ULaw Nottingham SQE admission', 'Nottingham Postgraduate Award 1000'],
  },

  // ── 3. Europe — Turin, Italy (Accademia Albertina di Belle Arti di Torino) ──
  {
    slug: 'accademia-albertina-di-belle-arti-di-torino-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Accademia Albertina di Belle Arti di Torino Admission Guide',
    descriptionEn:
      'Official guide to Accademia Albertina in Turin, Italy: MUR-regulated Triennio and Biennio fine-arts programmes, Isidata entrance exams, and Universitaly pre-enrolment.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & status', value: 'State fine arts academy under Italy’s Ministry of University and Research (MUR) in Turin, Italy' },
      { label: 'Degree cycles', value: 'First-cycle Triennio (3-year) and second-cycle Biennio (2-year) courses governed by the annual Manifesto degli Studi' },
      { label: 'Registration window & rule', value: 'Online registration only via Isidata (2026/27 window: 13 July–31 August 2026; exams from 14 September 2026); max 1 admission exam per candidate' },
      { label: 'Non-EU requirement', value: 'Extra-EU foreign-diploma candidates must pre-enrol on Universitaly (universitaly.it) and attach the receipt in Isidata' },
    ],
    sections: [
      {
        headingEn: 'Historic state fine arts academy in Turin: Triennio and Biennio structure',
        bodyEn:
          '**Accademia Albertina di Belle Arti di Torino** is one of Italy’s oldest state fine-arts institutions, operating under the **Ministry of University and Research (MUR)** in Turin. Its institutional lineage runs from the early 17th-century Turin guild (Compagnia di S. Luca, 1652) and the formal **1678** founding of the Accademia dei Pittori, Scultori e Architetti through its **1833** refoundation under **Carlo Alberto of Savoy**, when the academy moved into its current historic Turin building alongside its Pinacoteca art gallery.\n\nAcademic study plans are published annually through the **Didattica** portal and **Manifesto degli Studi**, organising Italian-taught degree programmes into **Triennio** (first-cycle) and **Biennio** (second-cycle) pathways with published exam calendars, thesis schedules, and transfer rules.',
        sourceUrls: [
          'https://albertina-academy.it/accademia/storia-e-sedi/',
          'https://albertina-academy.it/didattica/',
        ],
      },
      {
        headingEn: 'Isidata online entrance-exam registration and Universitaly rules for non-EU applicants',
        bodyEn:
          'Admission to both **Triennio** and **Biennio** courses requires passing an **institutional entrance examination** registered exclusively online:\n\n- **Isidata portal & single-exam limit:** Candidates apply via **servizi1.isidata.net** (selecting Accademie). For the **2026/2027** academic year, online registration opened **13 July to 31 August 2026**, with entrance exams beginning **14 September 2026**. The academy specifies that each candidate may register for **only one admission examination**.\n- **Required uploads & contact office:** Domestic and EU candidates upload a **self-certification of their qualification** (autocertificazione del titolo di studio) and a **valid identity document** (academy headquarters: **Via Accademia Albertina 6, 10123 Torino**, telephone **011 88 90 20**).\n- **Non-EU international candidates:** Foreign **extra-EU** applicants holding qualifications earned abroad must additionally complete pre-enrolment for Accademia di Torino on **Universitaly** (universitaly.it) and upload a copy of their Universitaly pre-enrolment inside Isidata.\n\nThis guide provides general educational information, not Italian immigration or legal advice — confirm current annual dates, Italian language checks, and Italian study-visa rules directly on albertina-academy.it and universitaly.it.',
        sourceUrls: [
          'https://albertina-academy.it/didattica/ammissioni/',
          'https://albertina-academy.it/contatti/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I sit entrance exams for two different courses at Accademia Albertina in the same year?',
        answerEn:
          'No. Accademia Albertina’s official Ammissioni page explicitly states that candidates may register for only one admission examination (un solo esame di ammissione) per cycle.',
        sourceUrls: ['https://albertina-academy.it/didattica/ammissioni/'],
      },
      {
        questionEn: 'What extra step do non-EU applicants with foreign diplomas need for Accademia Albertina?',
        answerEn:
          'Non-EU international candidates holding qualifications obtained outside Italy must submit pre-enrolment for Accademia di Torino on the official Universitaly portal (universitaly.it) and attach proof of that registration to their online Isidata exam application.',
        sourceUrls: ['https://albertina-academy.it/didattica/ammissioni/'],
      },
    ],
    relatedExamSlugs: ['cils', 'celi'],
    relatedCollegeSlugs: ['accademia-albertina-di-belle-arti-di-torino', 'iaad-turin', 'politecnico-di-torino'],
    relatedGuideSlugs: ['iaad-turin-admission-guide', 'how-to-get-admission-in-politecnico-di-torino'],
    sources: [
      { label: 'Accademia Albertina — Storia e Sedi', url: 'https://albertina-academy.it/accademia/storia-e-sedi/' },
      { label: 'Accademia Albertina — Didattica (Triennio & Biennio)', url: 'https://albertina-academy.it/didattica/' },
      { label: 'Accademia Albertina — Ammissioni (Isidata & Universitaly)', url: 'https://albertina-academy.it/didattica/ammissioni/' },
      { label: 'Accademia Albertina — Contatti', url: 'https://albertina-academy.it/contatti/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Accademia Albertina Turin admission', 'Accademia Albertina Isidata Universitaly', 'Turin public fine arts academy'],
  },

  // ── 4. Europe — Turin, Italy (IAAD. – Istituto d'Arte Applicata e Design) ──
  {
    slug: 'iaad-turin-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'IAAD. Turin (Istituto d’Arte Applicata e Design) Admission Guide',
    descriptionEn:
      'Official guide to IAAD. in Turin, Italy: Aurora district design campus, three-year bachelor’s interview process, B2 Italian requirement, and CIMEA comparability.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Established 1978 in Turin; Aurora district campus at Via Pisa 5/d & Corso Regio Parco 15, 10152 Torino (3,000 m² building)' },
      { label: 'Bachelor’s admission', value: 'Upper secondary diploma (or equivalent foreign qualification) plus a passing grade in the IAAD. admission interview' },
      { label: 'Application dossier', value: 'Motivational letter required; CV with prior study description and small portfolio of works optional' },
      { label: 'International rules', value: 'CIMEA Certificate of Comparability required for foreign qualifications; minimum B2 Italian for Italian-taught bachelor’s courses' },
    ],
    sections: [
      {
        headingEn: 'Turin Aurora district campus and applied design education since 1978',
        bodyEn:
          'Founded in **1978**, **IAAD. (Istituto d’Arte Applicata e Design)** is a private specialist design school headquartered in **Turin, Italy**. Its Turin campus occupies a **3,000-square-metre** repurposed late-19th-century industrial building at **Via Pisa 5/d** (with additional space at **Corso Regio Parco 15**, 10152 Torino) inside the revitalised **Aurora district** near the Dora Riparia river, the Royal Gardens, and Nuvola Lavazza.\n\nDeveloped through a 2012 urban-regeneration agreement between the City of Turin, Lavazza, and IAAD., the campus integrates classrooms, exhibition spaces, workshops, and a pedestrianised smart street linking design instruction directly with Turin’s applied-arts and industrial-design ecosystem.',
        sourceUrls: [
          'https://www.iaad.it/en/design-school/turin/',
          'https://www.iaad.it/en/design-school/about-iaad/',
        ],
      },
      {
        headingEn: 'Three-year bachelor’s admission interview, CIMEA verification, and B2 Italian',
        bodyEn:
          'IAAD. outlines a structured direct application process for its **three-year bachelor’s courses**:\n\n- **Entry criteria & interview:** Applicants must hold an **upper secondary school diploma** (or equivalent foreign qualification) and achieve a **passing grade on the admission interview**, which assesses analytical skills, motivation, and interest in the chosen design discipline.\n- **Application materials:** Before applying, prospective students may book a consultation with the **Guidance Office** (general enquiries: **info@iaad.it**, **+39 011 548868**). Submissions include a **motivational letter**, while a **CV** and a **small portfolio of works** are listed as optional.\n- **Foreign & international students:** Applicants holding foreign qualifications must obtain a **Certificate of Comparability** through the **CIMEA portal** — IAAD. states this verification is a necessary condition for admission. International students choosing an **Italian-taught** bachelor’s course must also submit official certification of **at least B2-level Italian proficiency** (unless exempt under Italy’s annual Ministry circular), while **Master’s** applicants require a Bachelor’s degree and **at least CEFR B2 English proficiency** (certificate obtained within the past five years, or a Bachelor’s taught entirely in English).\n\nThis guide provides general educational information, not Italian immigration or legal advice — confirm active tuition schedules, programme language tracks, and Italian study-visa documentation on iaad.it and official Italian government portals.',
        sourceUrls: [
          'https://www.iaad.it/en/admissions/',
          'https://www.iaad.it/en/design-school/contacts/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a design portfolio mandatory when applying to IAAD. Turin’s bachelor’s courses?',
        answerEn:
          'On its official Admissions page, IAAD. lists a motivational letter as part of the application and explicitly labels both the Curriculum Vitae and a small portfolio of works as optional, alongside passing the required admission interview.',
        sourceUrls: ['https://www.iaad.it/en/admissions/'],
      },
      {
        questionEn: 'Do foreign applicants to IAAD. Turin need a CIMEA Certificate of Comparability?',
        answerEn:
          'Yes. IAAD. advises foreign applicants to begin requesting a Certificate of Comparability via the CIMEA portal during the application phase and states that obtaining it is a necessary condition for admission.',
        sourceUrls: ['https://www.iaad.it/en/admissions/'],
      },
    ],
    relatedExamSlugs: ['cils', 'celi'],
    relatedCollegeSlugs: ['iaad-turin', 'accademia-albertina-di-belle-arti-di-torino', 'politecnico-di-torino'],
    relatedGuideSlugs: ['accademia-albertina-di-belle-arti-di-torino-admission-guide', 'how-to-get-admission-in-politecnico-di-torino'],
    sources: [
      { label: 'IAAD. — Turin Campus', url: 'https://www.iaad.it/en/design-school/turin/' },
      { label: 'IAAD. — About IAAD.', url: 'https://www.iaad.it/en/design-school/about-iaad/' },
      { label: 'IAAD. — Admissions (Interview, CIMEA & B2 Italian)', url: 'https://www.iaad.it/en/admissions/' },
      { label: 'IAAD. — Turin Contacts', url: 'https://www.iaad.it/en/design-school/contacts/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['IAAD Turin admission guide', 'IAAD Italy CIMEA comparability', 'Turin private design school'],
  },

  // ── 5. Europe — Maastricht, Netherlands (Zuyd University of Applied Sciences) ──
  {
    slug: 'zuyd-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Zuyd University of Applied Sciences Admission Guide',
    descriptionEn:
      'Official guide to Zuyd University of Applied Sciences in Maastricht, Netherlands: 50+ applied programmes, international diploma equivalents, and statutory vs institutional fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Scale & campuses', value: '~13,000 students, 50+ programmes, 37 research groups & 11 locations incl. Maastricht (Bethlehemweg & Bonnefantenstraat) and Heerlen' },
      { label: 'Bachelor’s diplomas', value: 'Dutch higher-secondary equivalent: IB Diploma, European Baccalaureate, German Abitur/Fachhochschulreife, US >=3.0 GPA, or UK GCSE + A-Levels' },
      { label: 'Document translation rule', value: 'Authenticated diploma & transcript copies; official English translations needed outside Dutch, English, German, French, or Spanish' },
      { label: 'Tuition structure', value: 'Statutory Dutch fee for eligible EU/EEA students; institutional fee for non-EU/EEA or second-degree students; exchange students normally pay €0' },
    ],
    sections: [
      {
        headingEn: 'Applied sciences in Maastricht, Heerlen, and Sittard: campuses and programme breadth',
        bodyEn:
          '**Zuyd University of Applied Sciences** enrols approximately **13,000 students** across **more than 50 practice-based programmes**, **37 research groups**, **2,000 staff**, and **11 locations** across Maastricht, Heerlen, and Sittard, signing the Dutch **Code of Conduct for International Students**.\n\n- **Maastricht campuses:** Zuyd’s **Bethlehemweg 2** (6222 BM Maastricht) campus hosts **Hotel Management**, the **Master Facility and Real Estate Management**, and the **Teaching Hotel Château Bethlehem**, while **Bonnefantenstraat 15** (6211 KL Maastricht) houses **Conservatorium Maastricht** (Classical Music and Master of Music).\n- **Heerlen & regional faculties:** Additional campuses such as **Nieuw Eyckholt 300** and **Henri Dunantstraat 2** in Heerlen cover **Engineering**, **Applied Science**, **Built Environment**, **ICT**, **Business Process Analytics**, **Facility Management**, **Tourism & Event Management**, and allied **Health & Nursing** disciplines.',
        sourceUrls: [
          'https://www.zuyd.nl/en/about-zuyd',
          'https://www.zuyd.nl/en/programme-choice',
          'https://www.zuyd.nl/en/locations-and-contact',
        ],
      },
      {
        headingEn: 'International diploma equivalents, document authentication, and Dutch tuition categories',
        bodyEn:
          'Entry criteria and tuition follow Dutch higher education rules:\n\n- **Bachelor’s & Master’s eligibility:** International bachelor’s applicants need a diploma equivalent to Dutch higher secondary education — Zuyd explicitly cites **German Allgemeine Hochschulreife or Fachhochschulreife**, **IB Diploma** (or IB Career-related Certificate), **European Baccalaureate**, **US High School diploma (minimum 3.0 GPA, AP or college-prep)**, and **UK GCSEs (4 subjects A–C / 9–4) plus 2 AS-Levels (A–C) or 2 A-Levels (D–E)** across 6 different subjects including English and maths (referring students to **Nuffic** for country equivalencies). Master’s applicants require a related Bachelor’s degree. Enrolling students submit **authenticated copies** of diplomas/transcripts, with **official English translations** for any document not issued in **Dutch, English, German, French, or Spanish**.\n- **Statutory vs institutional tuition:** **EU/EEA** students who do not already hold a Dutch degree at the same level pay the government-set **statutory tuition fee**; **non-EU/EEA** students and second-degree students pay the higher **institutional tuition fee** (incoming partner **exchange students** normally pay no Zuyd tuition; students enrolled in multiple Dutch programmes pay only the highest single tuition fee).\n\nThis guide provides general educational information, not financial or Dutch immigration advice — verify active tuition rates, Studielink cutoffs, and IND residence-permit rules directly on zuyd.nl, studielink.nl, and ind.nl.',
        sourceUrls: [
          'https://www.zuyd.nl/en/programme-choice/admission-and-registration',
          'https://www.zuyd.nl/en/programme-choice/tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which document languages does Zuyd accept without an English translation?',
        answerEn:
          'Zuyd states that authenticated copies of diplomas and transcripts issued in Dutch, English, German, French, or Spanish do not need translation; documents in any other language require official English translations.',
        sourceUrls: ['https://www.zuyd.nl/en/programme-choice/admission-and-registration'],
      },
      {
        questionEn: 'What distinguishes statutory and institutional tuition fees at Zuyd University of Applied Sciences?',
        answerEn:
          'Eligible EU/EEA students without a prior Dutch degree at the same level pay the government-set statutory tuition fee, while non-EU/EEA students and students pursuing a second degree at the same level pay Zuyd’s institutional tuition fee.',
        sourceUrls: ['https://www.zuyd.nl/en/programme-choice/tuition-fees'],
      },
    ],
    relatedExamSlugs: ['international-baccalaureate', 'a-levels', 'german-abitur'],
    relatedCollegeSlugs: ['zuyd-university-of-applied-sciences', 'vista-college-maastricht', 'maastricht-university'],
    relatedGuideSlugs: ['vista-college-maastricht-admission-guide', 'maastricht-university-admission-guide'],
    sources: [
      { label: 'Zuyd University of Applied Sciences — About Zuyd', url: 'https://www.zuyd.nl/en/about-zuyd' },
      { label: 'Zuyd University of Applied Sciences — Programme Choice', url: 'https://www.zuyd.nl/en/programme-choice' },
      { label: 'Zuyd University of Applied Sciences — Admission & Registration', url: 'https://www.zuyd.nl/en/programme-choice/admission-and-registration' },
      { label: 'Zuyd University of Applied Sciences — Tuition Fees', url: 'https://www.zuyd.nl/en/programme-choice/tuition-fees' },
      { label: 'Zuyd University of Applied Sciences — Locations & Contact', url: 'https://www.zuyd.nl/en/locations-and-contact' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Zuyd University of Applied Sciences admission', 'Zuyd Maastricht Hotel Management Conservatorium', 'Zuyd statutory institutional tuition'],
  },

  // ── 6. Europe — Maastricht, Netherlands (VISTA college) ───────────────────
  {
    slug: 'vista-college-maastricht-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'VISTA college Maastricht Admission Guide (Dutch MBO)',
    descriptionEn:
      'Official guide to VISTA college in Maastricht and South Limburg: Dutch MBO Levels 1–4 across BOL and BBL tracks, CAMBO registration with or without DigiD, and campuses.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Maastricht & regional sites', value: 'Maastricht campus at Sibemaweg 20 (6224 DC Maastricht; Postbus 1825, 6201 BV Maastricht), plus Heerlen, Sittard, Beek & Maastricht Airport (Horsterweg 13, 6199 AC Beek)' },
      { label: 'Qualification levels', value: 'Dutch MBO Niveau 1 (Entree), Niveau 2, Niveau 3, and Niveau 4 across full-time school-based BOL and work-based BBL tracks' },
      { label: 'Application portal', value: 'Centraal Aanmelden MBO (CAMBO) launched from vistacollege.nl with DigiD — or a non-DigiD CAMBO account where DigiD is unavailable' },
      { label: 'Servicedesk contact', value: '088-001 50 00 (direct adviser line without automated menus) and info@vistacollege.nl' },
    ],
    sections: [
      {
        headingEn: 'Maastricht and South Limburg campuses and MBO vocational sectors',
        bodyEn:
          '**VISTA college** is a South Limburg vocational education institution (MBO), operating its **Maastricht** campus at **Sibemaweg 20 (6224 DC Maastricht)** alongside regional campuses in **Heerlen**, **Sittard**, and **Beek** — including the **Maastricht Airport** site at **Horsterweg 13, 6199 AC Beek** (operating under its 2025–2030 Goudkijken strategic direction).\n\nThe college organises Dutch-taught **MBO Levels 1 (Entree) through 4** in both **BOL** (school-based full-time with placements) and **BBL** (work-based apprenticeship combining employment and college attendance) across wide vocational clusters: **ICT**, **Mechatronics & Aviation Technology**, **Built Environment & Electrical Engineering**, **Commerce, Finance, Marketing & Logistics**, **Hospitality, Bakery & Tourism**, **Care, Welfare & Medical Assisting**, **Media Design**, **MBO Law**, **Laboratory Technology**, **Sports (CIOS)**, and **Public Safety (HTV / VEVA)**.',
        sourceUrls: [
          'https://vistacollege.nl/organisatorische-informatie',
          'https://vistacollege.nl/studeren/mbo-opleidingen',
          'https://vistacollege.nl/contact',
        ],
      },
      {
        headingEn: 'Registering via Centraal Aanmelden MBO (CAMBO) with or without DigiD',
        bodyEn:
          'Applying to a VISTA college MBO programme runs through the national Dutch **Centraal Aanmelden MBO (CAMBO)** workflow:\n\n- **Step 1 — Choose track and location:** Locate the target course on vistacollege.nl, click **Direct aanmelden**, and select your **learning pathway (BOL or BBL)** and **campus location**.\n- **Step 2 — Register with DigiD (or non-DigiD account):** Standard applicants sign into CAMBO using a **DigiD account** and email address, adding **employer details** when applying for a work-based **BBL** programme. Learners who do not hold and cannot request a DigiD can create a **Centraal Aanmelden MBO account without DigiD**.\n- **Support & enquiries:** Prospective learners can contact the VISTA Servicedesk directly at **088-001 50 00** or **info@vistacollege.nl** (no automated phone menus) and review Passend Onderwijs / study-support arrangements prior to enrolment.\n\nThis guide provides general educational information, not financial or Dutch legal advice — confirm statutory Dutch MBO admission thresholds, tuition (lesgeld / cursusgeld), and language prerequisites directly on vistacollege.nl.',
        sourceUrls: [
          'https://vistacollege.nl/studeren/aanmelden',
          'https://vistacollege.nl/contact',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can someone without a DigiD apply to VISTA college in Maastricht?',
        answerEn:
          'Yes. VISTA college’s Aanmelden page confirms that applicants who do not have a DigiD and cannot request one may create a Centraal Aanmelden MBO (CAMBO) account without DigiD to submit their MBO registration.',
        sourceUrls: ['https://vistacollege.nl/studeren/aanmelden'],
      },
      {
        questionEn: 'What additional information is required when applying for a BBL programme at VISTA college?',
        answerEn:
          'For work-based BBL programmes, applicants must supply their employer’s details alongside their email address and CAMBO login during registration.',
        sourceUrls: ['https://vistacollege.nl/studeren/aanmelden'],
      },
    ],
    relatedExamSlugs: ['staatsexamen-nt2'],
    relatedCollegeSlugs: ['vista-college-maastricht', 'zuyd-university-of-applied-sciences', 'maastricht-university'],
    relatedGuideSlugs: ['zuyd-university-of-applied-sciences-admission-guide', 'maastricht-university-admission-guide'],
    sources: [
      { label: 'VISTA college — Organisatorische Informatie', url: 'https://vistacollege.nl/organisatorische-informatie' },
      { label: 'VISTA college — Aanmelden voor een MBO-Opleiding', url: 'https://vistacollege.nl/studeren/aanmelden' },
      { label: 'VISTA college — MBO-Opleidingen', url: 'https://vistacollege.nl/studeren/mbo-opleidingen' },
      { label: 'VISTA college — Contact & Locaties', url: 'https://vistacollege.nl/contact' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['VISTA college Maastricht admission', 'VISTA college CAMBO DigiD', 'Maastricht MBO vocational college'],
  },

  // ── 7. Canada — Windsor, Ontario (St. Clair College) ───────────────────────
  {
    slug: 'st-clair-college-windsor-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'St. Clair College Windsor Admission Guide (Ontario)',
    descriptionEn:
      'Official guide to St. Clair College in Windsor, Ontario: Ontario Colleges Equal Consideration dates (Feb 1 / Sep 15), oversubscribed health tracks, OSSD/GED/CAEC, and international entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location', value: 'Windsor, Ontario, Canada (southernmost Canadian city on the Detroit River border with the United States)' },
      { label: 'Domestic deadlines', value: 'Ontario Colleges Equal Consideration Dates: February 1 (Fall Term) & September 15 (Winter Term); first-come, first-served thereafter' },
      { label: 'Entry credentials', value: 'Ontario Secondary School Diploma (OSSD), GED/CAEC equivalencies, or Mature Student status (age 19+ with Math/English testing where required)' },
      { label: 'Oversubscribed tracks', value: 'Apply before Feb 1 for Dental Hygiene, Diagnostic Cardiac/Medical Sonography, Medical Lab Science, Nursing BScN, Paramedic & Practical Nursing' },
    ],
    sections: [
      {
        headingEn: 'Windsor’s public applied-arts college: diploma, degree, and health-science breadth',
        bodyEn:
          '**St. Clair College** serves **Windsor, Ontario** — Canada’s southernmost city situated across the Detroit River from the United States — offering applied certificates, diplomas, advanced diplomas, apprenticeships, **English for Academic Purposes (EAP)**, and honours bachelor’s degrees (**Honours BBA in Information Communication Technology**, **Honours BAA in Social Justice & Legal Studies**, and **Nursing BScN**).\n\nAcademic programming spans **Automotive Product Design, Electric Drive Vehicles, Robotics, Civil & Power Engineering**, **Computer Programming, Networking, Cybersecurity & Predictive Data Analytics**, **Accounting, Finance, Marketing, HR & International Logistics**, **Paralegal & Police Foundations**, and a comprehensive cluster of clinical **Allied Health & Nursing** credentials.',
        sourceUrls: [
          'https://www.stclaircollege.ca/programs',
          'https://www.stclaircollege.ca/international',
        ],
      },
      {
        headingEn: 'Ontario Colleges Equal Consideration dates, OSSD/GED/CAEC rules, and international routes',
        bodyEn:
          'Admission timelines differ between domestic Ontario Colleges applications and direct international submissions:\n\n- **Domestic Equal Consideration & oversubscribed seats:** Domestic applicants apply and confirm offers on **Ontario Colleges** (ontariocolleges.ca). Completed applications submitted by the **Equal Consideration Date** — **February 1** for Fall and **September 15** for Winter — receive priority whenever qualified applicants outnumber seats, which specifically affects **oversubscribed programmes**: **Dental Hygiene**, **Diagnostic Cardiac Sonography**, **Diagnostic Medical Sonography**, **Medical Laboratory Science**, **Nursing BScN**, **Paramedic**, **Practical Nursing**, and the **RPN Pathway to BScN**.\n- **Credential equivalencies:** Standard entry requires an **OSSD** (majority of credits at C, U, M, or O level) plus programme-specific subjects. **GED** counts as OSSD with Grade 12 English / Grade 11 General Math; **CAEC** counts as OSSD with Grade 12 English / Grade 11 College Math; and **Mature Students** (aged **19+** by day one without an OSSD) write Math/English Admissions Tests except for oversubscribed programmes.\n- **International & U.S. students:** International applicants use St. Clair College’s **International Students** portal, checking programme-specific English requirements, **EAP** options, tuition fees, and **PGWP-eligible** programme lists.\n\nThis guide provides general educational information, not Canadian immigration or legal advice — confirm active tuition schedules, PGWP eligibility, and IRCC study-permit rules directly on stclaircollege.ca and canada.ca.',
        sourceUrls: [
          'https://www.stclaircollege.ca/programs/admission-procedures',
          'https://www.stclaircollege.ca/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are St. Clair College’s Equal Consideration Dates on Ontario Colleges?',
        answerEn:
          'St. Clair College sets Equal Consideration Dates of February 1 for the Fall Term and September 15 for the Winter Term. Applications received after those dates are considered on a first-come, first-served basis if seats remain.',
        sourceUrls: ['https://www.stclaircollege.ca/programs/admission-procedures'],
      },
      {
        questionEn: 'Which St. Clair College programmes are listed as oversubscribed before February 1?',
        answerEn:
          'St. Clair College’s Admission Procedures page lists Dental Hygiene, Diagnostic Cardiac Sonography, Diagnostic Medical Sonography, Medical Laboratory Science, Nursing BScN, Paramedic, Practical Nursing, and the RPN Pathway to BScN as oversubscribed programmes.',
        sourceUrls: ['https://www.stclaircollege.ca/programs/admission-procedures'],
      },
    ],
    relatedExamSlugs: ['ossd', 'ielts'],
    relatedCollegeSlugs: ['st-clair-college-windsor', 'windsor-career-college', 'university-of-windsor'],
    relatedGuideSlugs: ['windsor-career-college-admission-guide', 'university-of-windsor-admission-guide'],
    sources: [
      { label: 'St. Clair College — Admission Procedures', url: 'https://www.stclaircollege.ca/programs/admission-procedures' },
      { label: 'St. Clair College — Programs Directory', url: 'https://www.stclaircollege.ca/programs' },
      { label: 'St. Clair College — International & U.S. Students', url: 'https://www.stclaircollege.ca/international' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['St. Clair College Windsor admission', 'St. Clair College Equal Consideration February 1', 'Windsor Ontario college programs'],
  },

  // ── 8. Canada — Windsor, Ontario (Windsor Career College) ──────────────────
  {
    slug: 'windsor-career-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Windsor Career College Admission Guide (Ontario)',
    descriptionEn:
      'Official guide to Windsor Career College in Windsor, Ontario: registered private career college diplomas in healthcare, IT/AI, drafting, and office administration.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Registration & founding', value: 'Established 2002; registered under the Ontario Career Colleges Act, 2005; member of Career College Ontario (CCO) & NACC' },
      { label: 'Windsor campus', value: '235 Eugenie Street West, Suite 200 (2nd Floor), Windsor, ON N8X 2X7 (near E.C. Row Expressway & Dougall Avenue)' },
      { label: 'Career diplomas', value: 'NACC Personal Support Worker, Physical Therapist Assistant, Pharmacy Assistant, Medical/Legal Office Admin, Networking & Security, AI & ML, Drafting & Graphic Design' },
      { label: 'Hours & contacts', value: 'Classroom hours Mon–Fri 9am–9pm; Admin Mon–Fri 9am–6pm; tel 519-971-8066 ext. 1/2, toll-free 1-800-290-7099' },
    ],
    sections: [
      {
        headingEn: 'Ontario Career Colleges Act registration and Windsor diploma portfolio',
        bodyEn:
          'Operating since **2002**, **Windsor Career College** is a private Career College registered under the **Ontario Career Colleges Act, 2005** and holds membership in **Career College Ontario (CCO)** and the **National Association of Career Colleges (NACC)**. Its Windsor campus occupies **235 Eugenie Street West, Suite 200, Windsor, ON N8X 2X7** (with free parking and public-transit access near E.C. Row Expressway and Dougall Avenue, alongside a separate Toronto campus).\n\nPublished career-diploma programmes span four applied tracks:\n\n- **Healthcare:** **NACC Personal Support Worker (PSW)**, **Physical Therapist Assistant (PTA)**, **Pharmacy Assistant**, and **Medical Office Administration + Internship**.\n- **Technology & AI:** **Computer Networking & Security** and **Artificial Intelligence & Machine Learning Diploma**.\n- **Design & Technical:** **Engineering Design & Drafting Technologist** and **Graphic Design**.\n- **Administration:** **Legal Office Administration** and **Office Administration**.',
        sourceUrls: [
          'https://windsorcareercollege.ca/about-windsor-career-college',
          'https://windsorcareercollege.ca/contact-us-windsor-campus',
          'https://windsorcareercollege.ca/campus-experience',
        ],
      },
      {
        headingEn: 'Direct campus admission enquiries, status checks, and scheduling',
        bodyEn:
          'Admission is handled directly through campus advisers:\n\n- **Enquiry & status screening:** Prospective students select their campus (**Windsor** or **Toronto**) and target diploma, confirm their status in Canada (Canadian citizen/permanent resident, international student, or eligible permit holder), and review intake start dates, programme prerequisites, and financial-assistance options directly with admissions staff.\n- **Windsor Campus schedule & lines:** Administration runs **Monday–Friday, 9:00 a.m.–6:00 p.m.** and classroom hours run **Monday–Friday, 9:00 a.m.–9:00 p.m.** (Windsor telephone **519-971-8066 ext. 1 or 2**, toll-free **1-800-290-7099**, WhatsApp **519-526-8056**, with separate General Inquiries and International Admissions email channels).\n\nThis guide provides general educational information, not financial or Canadian immigration advice — verify active programme approval under the Ontario Career Colleges Act, tuition contracts, and IRCC study-permit / PGWP rules directly on windsorcareercollege.ca, ontario.ca, and canada.ca.',
        sourceUrls: [
          'https://windsorcareercollege.ca/contact-us-windsor-campus',
          'https://windsorcareercollege.ca/about-windsor-career-college',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Windsor Career College registered under Ontario career-college legislation?',
        answerEn:
          'Yes. Windsor Career College states on its official About page that it is registered as a Career College under the Ontario Career Colleges Act, 2005 and is a member of Career College Ontario (CCO) and the National Association of Career Colleges (NACC).',
        sourceUrls: ['https://windsorcareercollege.ca/about-windsor-career-college'],
      },
      {
        questionEn: 'Where is the Windsor Career College campus located?',
        answerEn:
          'The Windsor Campus is located at 235 Eugenie Street West, Suite 200 (2nd Floor), Windsor, Ontario N8X 2X7, near E.C. Row Expressway and Dougall Avenue.',
        sourceUrls: ['https://windsorcareercollege.ca/contact-us-windsor-campus'],
      },
    ],
    relatedExamSlugs: ['ossd'],
    relatedCollegeSlugs: ['windsor-career-college', 'st-clair-college-windsor', 'university-of-windsor'],
    relatedGuideSlugs: ['st-clair-college-windsor-admission-guide', 'university-of-windsor-admission-guide'],
    sources: [
      { label: 'Windsor Career College — About Us', url: 'https://windsorcareercollege.ca/about-windsor-career-college' },
      { label: 'Windsor Career College — Contact Windsor Campus', url: 'https://windsorcareercollege.ca/contact-us-windsor-campus' },
      { label: 'Windsor Career College — Campus Experience', url: 'https://windsorcareercollege.ca/campus-experience' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Windsor Career College admission', 'Windsor Ontario private career college', 'Windsor Career College PSW PTA AI diploma'],
  },

  // ── 9. USA — San Diego, California (San Diego City College) ────────────────
  {
    slug: 'san-diego-city-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'San Diego City College Admission Guide (California)',
    descriptionEn:
      'Official guide to San Diego City College in downtown San Diego: SDCCD open admissions, associate degrees, UC/CSU transfer Honours track, and Cyber Security bachelor’s.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & district', value: '1313 Park Boulevard, San Diego, CA 92101-4787; credit college of San Diego Community College District (~100,000 district students)' },
      { label: 'Credentials offered', value: 'Associate in Arts (AA), Associate in Science (AS), Certificates of Achievement, UC/CSU/private transfer, and a bachelor’s in Cyber Security and Analysis' },
      { label: 'Honors & transfer', value: 'Open-criteria Honors Program (“A World of Ideas” core) with special transfer agreements to UC, CSU, and private universities' },
      { label: 'Outreach & contact', value: 'Main line 619-388-3400; Outreach 619-388-3023 (Mon–Thu 8:30am–5:00pm, Fri 8:00am–12:00pm)' },
    ],
    sections: [
      {
        headingEn: 'Downtown San Diego campus, SDCCD scale, and bachelor’s / transfer pathways',
        bodyEn:
          '**San Diego City College** sits in downtown San Diego at **1313 Park Boulevard, San Diego, CA 92101-4787**, operating as one of three credit colleges in the **San Diego Community College District (SDCCD)** — California’s second-largest community college district, serving roughly **100,000 students annually** across more than **400 areas of study** (alongside Mesa College, Miramar College, and seven Continuing Education campuses).\n\n- **Degrees & career certificates:** Programmes lead to **Associate in Arts (AA)** and **Associate in Science (AS)** degrees, **Certificates of Achievement**, career technical education credentials, online coursework, and a dedicated bachelor’s degree in **Cyber Security and Analysis**.\n- **Honors & university transfer:** City College’s **Honors Program** (open to students meeting general and departmental criteria, anchored by the multicultural “A World of Ideas” core) supports transfer into the **University of California (UC)**, **California State University (CSU)**, and private four-year universities through dedicated transfer agreements.',
        sourceUrls: [
          'https://www.sdcity.edu/about/index.aspx',
          'https://www.sdcity.edu/academics/index.aspx',
          'https://www.sdccd.edu/students/admissions/index.aspx',
        ],
      },
      {
        headingEn: 'SDCCD admissions steps, outreach hours, and international student entry',
        bodyEn:
          'New students start through the district-wide **SDCCD Admissions** workflow (**sdccd.edu/students/admissions/index.aspx**), selecting San Diego City College as their campus before completing registration, financial-aid checks, and counseling appointments via the **Future Students** hub:\n\n- **Domestic & high-school pathways:** Includes first-time college students, returning learners, career-pathway entrants, and high-school programmes (including East Village Middle College High School).\n- **International students:** International applicants use SDCCD’s dedicated **International Students** admissions path linked from the district admissions portal.\n- **Campus support hours:** City College’s Outreach & Contact office answers **619-388-3023** (**Monday–Thursday 8:30 a.m.–5:00 p.m.** and **Friday 8:00 a.m.–12:00 p.m.**, excluding holidays; main switchboard **619-388-3400**).\n\nThis guide provides general educational information, not financial-aid or US immigration advice — confirm current California residency tuition rates, transfer-agreement prerequisites, and F-1 documentation directly on sdcity.edu, sdccd.edu, and travel.state.gov.',
        sourceUrls: [
          'https://www.sdccd.edu/students/admissions/index.aspx',
          'https://www.sdcity.edu/future-students/index.aspx',
          'https://www.sdcity.edu/about/contact.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does San Diego City College offer a four-year bachelor’s degree?',
        answerEn:
          'Yes. Alongside Associate in Arts, Associate in Science, Certificate, and UC/CSU transfer programmes, San Diego City College’s Academics page highlights its bachelor’s degree in Cyber Security and Analysis.',
        sourceUrls: [
          'https://www.sdcity.edu/academics/index.aspx',
          'https://www.sdccd.edu/students/admissions/index.aspx',
        ],
      },
      {
        questionEn: 'Which community college district operates San Diego City College?',
        answerEn:
          'San Diego City College is one of three credit colleges in the San Diego Community College District (SDCCD), alongside San Diego Mesa College and San Diego Miramar College.',
        sourceUrls: ['https://www.sdccd.edu/students/admissions/index.aspx'],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: ['san-diego-city-college', 'san-diego-miramar-college', 'san-diego-state-university'],
    relatedGuideSlugs: ['san-diego-miramar-college-admission-guide', 'san-diego-state-university-admission-guide'],
    sources: [
      { label: 'San Diego City College — About', url: 'https://www.sdcity.edu/about/index.aspx' },
      { label: 'San Diego City College — Academics', url: 'https://www.sdcity.edu/academics/index.aspx' },
      { label: 'San Diego City College — Future Students', url: 'https://www.sdcity.edu/future-students/index.aspx' },
      { label: 'San Diego City College — Contact', url: 'https://www.sdcity.edu/about/contact.aspx' },
      { label: 'SDCCD — Admissions', url: 'https://www.sdccd.edu/students/admissions/index.aspx' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['San Diego City College admission', 'SDCCD San Diego City College transfer', 'San Diego City College Cyber Security degree'],
  },

  // ── 10. USA — San Diego, California (San Diego Miramar College) ────────────
  {
    slug: 'san-diego-miramar-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'San Diego Miramar College Admission Guide (California)',
    descriptionEn:
      'Official guide to San Diego Miramar College in Mira Mesa, San Diego: CCCStart open admission, 164 degrees/certificates, TOEFL 61 (code 4728), and 12-unit F-1 rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Founded 1969 in Mira Mesa, San Diego (SDCCD); accredited by ACCJC/WASC; serves 14,000 students annually' },
      { label: 'Academic centres', value: '164 degrees & certificates in 40 programs (70 associate degrees, 90 CTE certificates): Biotechnology, FAA Aviation, ABA Paralegal, Public Safety' },
      { label: 'Domestic admission', value: 'Free online CCCStart journey (start.sdccd.edu); open to HS diploma/equivalency holders or adults 18+; Admissions K1-207 (619-388-7844)' },
      { label: 'International rules', value: 'TOEFL >=61 iBT / 500 PBT / 173 CBT (code 4728; Institutional TOEFL not accepted); mandatory 2-day orientation; >=12 units/semester' },
    ],
    sections: [
      {
        headingEn: 'Mira Mesa campus, ACCJC accreditation, and workforce training centres',
        bodyEn:
          'Founded in **1969** in **Mira Mesa, San Diego**, **San Diego Miramar College** is one of the three credit colleges of the San Diego Community College District and holds accreditation from the **Accrediting Commission for Community and Junior Colleges (ACCJC), WASC**. Serving **14,000 students annually**, Miramar awards **70 associate degrees** and **90 career technical education certificates** (**164 degrees and certificates across 40 programmes**) alongside lower-division transfer preparation.\n\nIndustry-aligned facilities include the **Southern California Biotechnology Center**, the **Advanced Transportation and Energy Center** (covering **FAA-certified aviation**, automotive, diesel, and clean-energy tech), an **ABA-approved Paralegal** programme, and the **San Diego Regional Public Safety Institute** (encompassing the San Diego Law Enforcement Academy and Fire Technology & EMT training).',
        sourceUrls: [
          'https://sdmiramar.edu/about',
        ],
      },
      {
        headingEn: 'CCCStart domestic open admission and international TOEFL 61 / 12-unit F-1 rules',
        bodyEn:
          'Domestic and international entry follow distinct published checklists:\n\n- **Domestic open enrollment (CCCStart):** Admission is open to holders of a high-school diploma, California proficiency certificate, or equivalency certificate, and provisionally to adults aged **18+** or emancipated minors. New applicants complete the free online **CCCStart** journey (**start.sdccd.edu**) before registering (Admissions & Records: **K1-207**, **619-388-7844**, Mon–Thu 8am–6pm, Fri 8am–1pm). Students in a district bachelor’s programme seeking a **California College Promise Grant (CCPG)** waiver must file **FAFSA** or the **California Dream Act** application under California Education Code §78042(c).\n- **International student standards:** International applicants submit official **TOEFL** results meeting **61 iBT**, **500 written**, or **173 computer-based** (Miramar TOEFL school code **4728**; **Institutional TOEFL is not accepted**; waivable if educated in an English-language national system or after completing a US college English composition course with grade **C or better**). Admitted international students must attend a **mandatory 2-day orientation** roughly three weeks before term start, enrol in Miramar courses only, and maintain **at least 12 units every semester** (no part-time approval) and a **2.0 GPA**.\n\nThis guide provides general educational information, not financial-aid or US immigration advice — confirm active deadlines, non-resident tuition, and USCIS/F-1 regulations on sdmiramar.edu and travel.state.gov.',
        sourceUrls: [
          'https://sdmiramar.edu/services/admissions',
          'https://sdmiramar.edu/services/international-students/requirements',
          'https://sdmiramar.edu/contact',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What TOEFL score and school code does San Diego Miramar College require for international applicants?',
        answerEn:
          'San Diego Miramar College requires a minimum TOEFL score of 61 on the internet-based test (or 500 written / 173 computer-based) sent using school code 4728; Institutional TOEFL scores are not accepted.',
        sourceUrls: ['https://sdmiramar.edu/services/international-students/requirements'],
      },
      {
        questionEn: 'Can international F-1 students study part-time at San Diego Miramar College?',
        answerEn:
          'No. Miramar College’s International Student Requirements explicitly state that international students must enrol in and complete a minimum of 12 units each semester and that part-time enrolment will not be approved.',
        sourceUrls: ['https://sdmiramar.edu/services/international-students/requirements'],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: ['san-diego-miramar-college', 'san-diego-city-college', 'san-diego-state-university'],
    relatedGuideSlugs: ['san-diego-city-college-admission-guide', 'san-diego-state-university-admission-guide'],
    sources: [
      { label: 'San Diego Miramar College — About', url: 'https://sdmiramar.edu/about' },
      { label: 'San Diego Miramar College — Admissions & Records', url: 'https://sdmiramar.edu/services/admissions' },
      { label: 'San Diego Miramar College — International Student Requirements', url: 'https://sdmiramar.edu/services/international-students/requirements' },
      { label: 'San Diego Miramar College — Contact', url: 'https://sdmiramar.edu/contact' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['San Diego Miramar College admission', 'Miramar College TOEFL 61 code 4728', 'San Diego community college biotechnology aviation'],
  },

  // ── 11. USA — Durham, North Carolina (North Carolina Central University) ───
  {
    slug: 'north-carolina-central-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'North Carolina Central University (NCCU) Admission Guide',
    descriptionEn:
      'Official guide to North Carolina Central University in Durham, NC: nearly 100 bachelor’s fields, 30+ graduate/law degrees, April 1/Sep 1 international deadlines, and English scores.',
    readMinutes: 5,
    keyFacts: [
      { label: 'System & location', value: 'Public constituent university of the University of North Carolina System in Durham, North Carolina, USA' },
      { label: 'Academic range', value: 'Nearly 100 bachelor’s fields, 30+ graduate programmes (incl. Ph.D. Integrated Biosciences, Ed.D. Counseling, Online MBA) & School of Law' },
      { label: 'Domestic application tracks', value: 'Rolling undergraduate review (First-Year, Transfer, Early College, NCCU Online); separate Graduate (CSDCAS/MBA) & School of Law portals' },
      { label: 'International requirements', value: 'Fall April 1 / Spring September 1; USD 50 fee; TOEFL iBT 4 (61 old), IELTS 6, PTE 44, Duolingo 105, Cambridge C1, or SAT reading; police clearance' },
    ],
    sections: [
      {
        headingEn: 'UNC System campus in Durham: nearly 100 undergraduate majors, graduate schools, and law',
        bodyEn:
          '**North Carolina Central University (NCCU)** is a public university in **Durham, North Carolina** within the **University of North Carolina System**. Through its Division of Academic Affairs and **School of Graduate Studies**, NCCU delivers **nearly 100 bachelor’s fields** (including pharmaceutical sciences, nursing, business administration, psychology, criminal justice, mass communication, dance, and jazz studies), **over 30 graduate programmes** (including the **Ph.D. in Integrated Biosciences**, **Ed.D. in Counseling, Counselor Education and Supervision**, **Flight Path Online MBA**, and **Communication Disorders**), for-credit and continuing-education certificates, **NCCU Online**, and its **School of Law**.\n\nUndergraduate admissions reviews domestic applications on a **rolling basis** across **First-Year**, **Transfer**, **Readmission**, **Visiting Student** (up to **12 semester hours**), and **North Carolina Cooperative Innovative High School (Early College)** pathways. Graduate applicants select their specific track on the Graduate Admissions portal (**CSDCAS** for Communication Disorders, dedicated **MBA Online** track, or the **School of Law** portal for legal study).',
        sourceUrls: [
          'https://www.nccu.edu/academics',
          'https://www.nccu.edu/admissions',
          'https://www.nccu.edu/admissions/undergraduate-admissions',
          'https://www.nccu.edu/admissions/graduate-admissions',
        ],
      },
      {
        headingEn: 'International deadlines (April 1 / September 1), English score bars, and clearance rules',
        bodyEn:
          'NCCU classifies anyone educated outside the United States as an international applicant (and F-1 visa seekers as international for tuition), publishing concrete international filing rules:\n\n- **Deadlines & fee:** **April 1** for **Fall** admission and **September 1** for **Spring** admission, with a **USD 50 non-refundable application fee**.\n- **Accepted English proficiency minimums** (waived if the home country’s official language or secondary school’s primary instruction language is English): **TOEFL** **500 PBT** or **4 (61 old scale) iBT** (**TOEFL Essentials is not accepted**), **IELTS 6**, **PTE Academic 44**, **Duolingo English Test 105**, **Cambridge English C1**, or **SAT** critical reading (**450** old SAT / **25** redesigned SAT).\n- **Supporting documents:** Official secondary/university transcripts (**SpanTran** discounted evaluation link offered), a **Financial Statement Certificate of Eligibility** (with sponsor affidavit if applicable; international students are ineligible for US federal FAFSA aid), and a certified stamped **in-country police clearance / background security check** in English (notarised English translation PDF if issued in another language).\n\nThis guide provides general educational information, not financial-aid or US immigration advice — verify active tuition rates, departmental deadlines, and F-1 visa requirements directly on nccu.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.nccu.edu/admissions/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the international admission deadlines at North Carolina Central University?',
        answerEn:
          'NCCU’s International Students admissions page publishes a Fall admission deadline of April 1 and a Spring admission deadline of September 1, along with a USD 50 non-refundable application fee.',
        sourceUrls: ['https://www.nccu.edu/admissions/international-students'],
      },
      {
        questionEn: 'Which English proficiency tests does NCCU accept for international applicants?',
        answerEn:
          'NCCU accepts TOEFL (500 paper or 4 / 61 old-scale iBT — TOEFL Essentials is not accepted), IELTS (minimum 6), PTE Academic (minimum 44), Duolingo English Test (minimum 105), Cambridge English C1, or qualifying SAT reading scores, unless an English-language waiver applies.',
        sourceUrls: ['https://www.nccu.edu/admissions/international-students'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'pte-academic', 'duolingo-english-test', 'sat'],
    relatedCollegeSlugs: ['north-carolina-central-university', 'durham-technical-community-college', 'duke-university'],
    relatedGuideSlugs: ['durham-technical-community-college-admission-guide', 'how-to-get-into-duke'],
    sources: [
      { label: 'NCCU — Division of Academic Affairs', url: 'https://www.nccu.edu/academics' },
      { label: 'NCCU — Apply Now Hub', url: 'https://www.nccu.edu/admissions' },
      { label: 'NCCU — Undergraduate Admissions', url: 'https://www.nccu.edu/admissions/undergraduate-admissions' },
      { label: 'NCCU — Graduate Admissions', url: 'https://www.nccu.edu/admissions/graduate-admissions' },
      { label: 'NCCU — International Students', url: 'https://www.nccu.edu/admissions/international-students' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['North Carolina Central University admission', 'NCCU Durham international IELTS TOEFL', 'NCCU April 1 deadline'],
  },

  // ── 12. USA — Durham, North Carolina (Durham Technical Community College) ──
  {
    slug: 'durham-technical-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Durham Technical Community College Admission Guide (NC)',
    descriptionEn:
      'Official guide to Durham Technical Community College in Durham, NC: seven Guided Career Pathways, transfer tracks, Health & Wellness, and Center for the Global Learner.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Main Campus', value: '1637 East Lawson Street, Durham, NC 27703-5023 (Admissions: Wynn Center, Building 10, Room 201)' },
      { label: 'Guided Career Pathways', value: '7 pathways: IT, Business & Entrepreneurship, Health & Wellness, Creative & Liberal Arts, Science & Math, Human Services & Public Safety, Building/Engineering/Trades' },
      { label: 'Enrollment channels', value: 'Curriculum degrees/transfer, Health & Wellness, Continuing Education, Visiting Student, Dual Enrollment & Non-U.S. Student admissions' },
      { label: 'Key offices', value: 'Admissions: admissions@durhamtech.edu (919-536-7200 ext. 1800); International Center for the Global Learner: cgl@durhamtech.edu (919-536-7264)' },
    ],
    sections: [
      {
        headingEn: 'Seven Guided Career Pathways, university transfer, and workforce training in Durham',
        bodyEn:
          '**Durham Technical Community College (Durham Tech)** operates its Main Campus at **1637 East Lawson Street, Durham, NC 27703**, organising its credit curriculum into **seven Guided Career Pathways** built so learners can switch within a pathway while retaining credits:\n\n- **Information Technology:** Specialisations in cybersecurity, software development, and network administration.\n- **Business & Entrepreneurship**, **Health & Wellness**, **Creative & Liberal Arts**, **Science & Math**, **Human Services & Public Safety**, and **Building, Engineering, & Skilled Trades**.\n- **Transfer & preparedness:** Alongside **Honors** and **Transfer Programs** into four-year universities, Durham Tech offers **English Language Programs**, **High School Diploma / Equivalency**, **Continuing Education**, **Dual Enrollment**, and the **Back-to-Work Initiative**.',
        sourceUrls: [
          'https://www.durhamtech.edu/programs-pathways',
        ],
      },
      {
        headingEn: 'Admissions office hours, Health & Wellness steps, and Center for the Global Learner',
        bodyEn:
          'Durham Tech routes applicants by enrolment type through **Admissions, Registration, and Records** (**Wynn Center, Building 10, Room 201**; **admissions@durhamtech.edu**; **919-536-7200 ext. 1800**):\n\n- **Standard, Visiting, Dual & Health tracks:** Dedicated steps cover general **Become a Durham Tech Student** admission, **Health and Wellness** programme admission, **Visiting Student** registration, **Dual Enrollment**, **Continuing Education**, and **Placement Testing**, supported by **Advising Services** (**advising@durhamtech.edu**, ext. 1124) and **Financial Aid** (**financialaid@durhamtech.edu**).\n- **Office schedule:** Admissions operates **Monday, Thursday, and Friday 8:00 a.m.–5:00 p.m.** and **Tuesday–Wednesday 8:00 a.m.–6:00 p.m.** (closed 3:00–5:00 p.m. on the third Friday of each month for training).\n- **Non-U.S. & International Students:** Non-U.S. applicants follow Durham Tech’s **Enroll as a Non-U.S. Student** process and work with the **Center for the Global Learner** (**White Building, Building 1, Room 148**; **cgl@durhamtech.edu**; **919-536-7264**).\n\nThis guide provides general educational information, not financial-aid or US immigration advice — confirm active tuition schedules, Health & Wellness admissions requirements, and US visa rules on durhamtech.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.durhamtech.edu/admissions-and-enrollment',
          'https://www.durhamtech.edu/contact-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which office handles international and non-U.S. student admissions at Durham Tech?',
        answerEn:
          'Durham Tech’s Center for the Global Learner (Main Campus, White Building, Room 148; cgl@durhamtech.edu; 919-536-7264) supports international and non-U.S. students alongside the Admissions, Registration, and Records office.',
        sourceUrls: [
          'https://www.durhamtech.edu/admissions-and-enrollment',
          'https://www.durhamtech.edu/contact-us',
        ],
      },
      {
        questionEn: 'How many Guided Career Pathways does Durham Technical Community College offer?',
        answerEn:
          'Durham Tech organises its programmes into seven Guided Career Pathways: Information Technology; Business & Entrepreneurship; Health & Wellness; Creative & Liberal Arts; Science & Math; Human Services & Public Safety; and Building, Engineering, & Skilled Trades.',
        sourceUrls: ['https://www.durhamtech.edu/programs-pathways'],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: ['durham-technical-community-college', 'north-carolina-central-university', 'duke-university'],
    relatedGuideSlugs: ['north-carolina-central-university-admission-guide', 'how-to-get-into-duke'],
    sources: [
      { label: 'Durham Tech — Programs & Pathways', url: 'https://www.durhamtech.edu/programs-pathways' },
      { label: 'Durham Tech — Admissions and Enrollment', url: 'https://www.durhamtech.edu/admissions-and-enrollment' },
      { label: 'Durham Tech — Contact Us', url: 'https://www.durhamtech.edu/contact-us' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Durham Technical Community College admission', 'Durham Tech Guided Career Pathways', 'Durham NC community college international'],
  },

  // ── 13. East & SE Asia — George Town, Penang, Malaysia (Wawasan Open University) ──
  {
    slug: 'wawasan-open-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Wawasan Open University (WOU) Admission Guide (Penang)',
    descriptionEn:
      'Official guide to Wawasan Open University in George Town, Penang: ODL, hybrid & campus degrees across five schools, MQA-accredited programmes, and APEL A/C/M pathways.',
    readMinutes: 5,
    keyFacts: [
      { label: 'George Town campuses', value: 'Main Campus [DU013(P)]: 54 Jalan Sultan Ahmad Shah, 10050 Penang; City Campus: 7, 9, 13 Gat Lebuh China, 10300 George Town, Penang' },
      { label: 'Five academic schools', value: 'Business & Administration; Education, Humanities & Social Sciences; Technology & Engineering Science; Digital Technology; Graduate Studies' },
      { label: 'Study modes & levels', value: 'Diploma, Bachelor’s, Master’s, Doctorate/PhD & Microcredentials via Open Distance Learning (ODL), hybrid, or campus (full-time or part-time)' },
      { label: 'APEL work-experience entry', value: 'APEL A (degree entry via work experience), APEL C (credit exemptions), and APEL M (stacking microcredentials into a degree)' },
    ],
    sections: [
      {
        headingEn: 'George Town main & city campuses and five MQA-accredited academic schools',
        bodyEn:
          '**Wawasan Open University (WOU)** [DU013(P)] is a private open-and-flexible university headquartered in **George Town, Penang, Malaysia**, operating its **Main Campus** at **54 Jalan Sultan Ahmad Shah (10050 Penang)** and its **City Campus** at **7, 9, 13 Gat Lebuh China (10300 George Town, Penang)** alongside regional offices across Kuala Lumpur, Johor Bahru, Ipoh, and Kuching.\n\nDegrees run from **Diploma** and **Bachelor’s** through **Master’s** and **Doctorate / PhD** across five schools — **School of Business & Administration**, **School of Education, Humanities & Social Sciences**, **School of Technology & Engineering Science**, **School of Digital Technology**, and **School of Graduate Studies** — including MQA-listed programmes such as **Master in Data Science**, **MSc in Smart Manufacturing**, **MSc in Quality Management**, and **PhD in Engineering Science** offered in **Open Distance Learning (ODL)**, hybrid, or conventional campus formats.',
        sourceUrls: [
          'https://www.wou.edu.my/our-study-programmes/',
          'https://www.wou.edu.my/programmes/bachelor/',
          'https://www.wou.edu.my/programmes/master/',
          'https://www.wou.edu.my/contact-us/',
        ],
      },
      {
        headingEn: 'Direct admissions, APEL A/C/M recognition, and included learning support',
        bodyEn:
          'WOU admits both standard-entry school/university graduates and experienced working adults:\n\n- **Standard & APEL entry:** Alongside standard academic qualification routes, WOU operates Malaysia’s **Accreditation of Prior Experiential Learning (APEL)** tracks — **APEL A** (gaining degree entry through work experience), **APEL C** (converting prior work knowledge into credit exemptions), and **APEL M** (stacking microcredentials toward a degree).\n- **Included study resources & funding:** WOU notes that course materials and access to a tutor and learning centre are included in programme registration fees, and publishes institutional scholarships, financial-aid guidance, and research-funding support for special groups including senior citizens, alumni, and tutors.\n- **Enquiries:** Direct admissions questions to **enquiry@wou.edu.my**, **04-2180 333** (Mon–Fri 8:30am–5:30pm), or toll-free **1300 888 968**.\n\nThis guide provides general educational information, not financial or Malaysian immigration advice — verify active MQA accreditation codes, international eligibility for campus vs ODL modes, and EMGS rules directly on wou.edu.my and educationmalaysia.gov.my.',
        sourceUrls: [
          'https://www.wou.edu.my/admissions-overview/',
          'https://www.wou.edu.my/contact-us/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do APEL A, APEL C, and APEL M work at Wawasan Open University?',
        answerEn:
          'WOU lists APEL A for gaining entry into a degree using work experience, APEL C for converting work knowledge into credit exemptions, and APEL M for stacking microcredentials into a full degree.',
        sourceUrls: [
          'https://www.wou.edu.my/admissions-overview/',
          'https://www.wou.edu.my/contact-us/',
        ],
      },
      {
        questionEn: 'Where are Wawasan Open University’s Penang campuses located?',
        answerEn:
          'WOU’s Main Campus and Penang Regional Centre sit at 54 Jalan Sultan Ahmad Shah, 10050 Penang, and its City Campus sits at 7, 9, 13 Gat Lebuh China, 10300 George Town, Penang.',
        sourceUrls: ['https://www.wou.edu.my/contact-us/'],
      },
    ],
    relatedExamSlugs: ['stpm-malaysia', 'muet'],
    relatedCollegeSlugs: ['wawasan-open-university', 'disted-college-penang', 'universiti-sains-malaysia'],
    relatedGuideSlugs: ['disted-college-penang-admission-guide', 'upm-ukm-usm-utm-public-university-admission-guide'],
    sources: [
      { label: 'Wawasan Open University — Admissions Overview', url: 'https://www.wou.edu.my/admissions-overview/' },
      { label: 'Wawasan Open University — Our Study Programmes', url: 'https://www.wou.edu.my/our-study-programmes/' },
      { label: 'Wawasan Open University — Bachelor Programmes', url: 'https://www.wou.edu.my/programmes/bachelor/' },
      { label: 'Wawasan Open University — Master Programmes', url: 'https://www.wou.edu.my/programmes/master/' },
      { label: 'Wawasan Open University — Contact Us', url: 'https://www.wou.edu.my/contact-us/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Wawasan Open University Penang admission', 'WOU George Town APEL A C M', 'Wawasan Open University ODL Malaysia'],
  },

  // ── 14. East & SE Asia — George Town, Penang, Malaysia (DISTED College) ────
  {
    slug: 'disted-college-penang-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'DISTED College Penang Admission Guide (George Town)',
    descriptionEn:
      'Official guide to DISTED College in George Town, Penang: established 1987, Cambridge A-Level, SACE International, Foundations, Diplomas, and HELP University degrees.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Main Campus & heritage', value: 'Established 1987; Main Campus at 340 Macalister Road, 10450 George Town, Penang, Malaysia' },
      { label: 'Five academic schools', value: 'Pre-University; Business & Hospitality; Computing & Engineering; Communication, Arts & Multimedia; Psychology' },
      { label: 'Pre-University tracks', value: 'Cambridge A-Level, South Australian Certificate of Education (SACE International), Foundation in Science, Foundation in Arts & Intensive English' },
      { label: 'Degree pathways & contact', value: 'Certificate, Diploma & Bachelor degrees (incl. collaboration with HELP University); tel +60 4-202 3327, enquiries@disted.edu.my' },
    ],
    sections: [
      {
        headingEn: 'George Town campus (1987): five academic schools and Pre-University programmes',
        bodyEn:
          'Established in **1987** in Penang, **DISTED College** operates its Main Campus at **340 Macalister Road, 10450 George Town, Penang**. Instruction is delivered across **five academic schools**: **School of Pre-University**, **School of Business & Hospitality**, **School of Computing & Engineering**, **School of Communication, Arts & Multimedia**, and **School of Psychology**.\n\n- **Pre-University pathways:** DISTED offers **Cambridge A-Level** and the **South Australian Certificate of Education (SACE International / SACEi)** alongside its **Foundation in Science**, **Foundation in Arts**, and **Certificate in Intensive English**.\n- **Diploma & Bachelor tracks:** Beyond pre-university study, DISTED offers **Certificate**, **Diploma**, and **Bachelor Degree** programmes — including bundled tracks and degrees offered **in collaboration with HELP University** across Accounting, Business, Computing, Creative Multimedia, and Psychology.',
        sourceUrls: [
          'https://www.disted.edu.my/about-us/',
          'https://www.disted.edu.my/programmes/',
          'https://www.disted.edu.my/programme-category-pre-university/',
        ],
      },
      {
        headingEn: 'Direct applications for Malaysian and international learners in George Town',
        bodyEn:
          'Both Malaysian and international students apply directly through DISTED College’s admissions and counselling team at the **340 Macalister Road, George Town** campus:\n\n- **Enquiries & operating hours:** General line **+60 4-202 3327**, email **enquiries@disted.edu.my**, and counsellor WhatsApp hotlines **+6011-3390 4971** / **+6011-3607 4971** (open Monday–Thursday 8:30am–5:30pm, Friday 8:30am–4:30pm, and Saturday–Sunday 10:00am–4:00pm).\n- **Scholarships & international review:** Prospective students review programme-specific academic entry bars, **Scholarships & Financial Aids**, and English placement (including Intensive English and PTE resources) before enrolling.\n\nThis guide provides general educational information, not financial or Malaysian immigration advice — verify active intake schedules, MQA programme codes, and EMGS student-pass requirements directly on disted.edu.my and educationmalaysia.gov.my.',
        sourceUrls: [
          'https://www.disted.edu.my/programmes/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which pre-university qualifications can students study at DISTED College in George Town?',
        answerEn:
          'DISTED College’s Pre-University programmes offer Cambridge A-Level, the South Australian Certificate of Education (SACE International), Foundation in Science, Foundation in Arts, and a Certificate in Intensive English.',
        sourceUrls: ['https://www.disted.edu.my/programme-category-pre-university/'],
      },
      {
        questionEn: 'Does DISTED College offer bachelor’s degrees in Penang?',
        answerEn:
          'Yes. DISTED College offers Certificate, Foundation, Diploma, and Bachelor Degree programmes across Accounting, Business, Computing, Creative Multimedia, and Psychology, including degree pathways delivered in collaboration with HELP University.',
        sourceUrls: [
          'https://www.disted.edu.my/about-us/',
          'https://www.disted.edu.my/programmes/',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'sace', 'pte-academic'],
    relatedCollegeSlugs: ['disted-college-penang', 'wawasan-open-university', 'universiti-sains-malaysia'],
    relatedGuideSlugs: ['wawasan-open-university-admission-guide', 'upm-ukm-usm-utm-public-university-admission-guide'],
    sources: [
      { label: 'DISTED College — About Us', url: 'https://www.disted.edu.my/about-us/' },
      { label: 'DISTED College — Programmes & Main Campus Contact', url: 'https://www.disted.edu.my/programmes/' },
      { label: 'DISTED College — Pre-University Programmes', url: 'https://www.disted.edu.my/programme-category-pre-university/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['DISTED College Penang admission', 'DISTED George Town A-Level SACE', 'DISTED HELP University degree Penang'],
  },

  // ── 15. India — Mangaluru, Karnataka (Nitte (Deemed to be University)) ─────
  {
    slug: 'nitte-university-mangaluru-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Nitte (Deemed to be University) Mangaluru Admission Guide',
    descriptionEn:
      'Official guide to Nitte (Deemed to be University) in Deralakatte, Mangaluru: NAAC A+ status, 160+ medical/dental/pharmacy/science/engineering programmes, and fee categories.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & accreditation', value: '52-acre Deralakatte-Paneer campus (University Enclave, Medical Sciences Complex, Mangaluru 575018); NAAC A+ grade (2021)' },
      { label: 'Scale & disciplines', value: '160+ programmes, 27,000 students & 5,500+ faculty across Medicine, Dentistry, Pharmacy, Nursing, Allied Health, Science, Communication, Engineering & Management' },
      { label: 'Constituent Mangaluru units', value: 'K.S. Hegde Medical Academy, A.B. Shetty Dental, NGSM Pharmacy, Nitte Usha Nursing, Physiotherapy, Allied Health, NUCSER & Nitte Communication' },
      { label: 'Admissions contact', value: 'Online applications via nitte.edu.in/admissions.php; UG/PG General & NRI fee schedules; helpline +91 95131 88844 / info@nitte.edu.in' },
    ],
    sections: [
      {
        headingEn: 'Deralakatte Mangaluru campus, constituent institutes, and 160+ degree programmes',
        bodyEn:
          '**Nitte (Deemed to be University)** occupies **52 acres** in the **Deralakatte-Paneer** area of **Mangaluru, Karnataka** (**6th Floor, University Enclave, Medical Sciences Complex, Deralakatte, Mangaluru 575018**), holding a **NAAC A+ grade (2021)** and serving **27,000 students** with **5,500+ faculty** across **more than 160 programmes**.\n\n- **Mangaluru Health & Sciences cluster:** Encompasses **K.S. Hegde Medical Academy** (MBBS, MD/MS), **A.B. Shetty Memorial Institute of Dental Sciences** (BDS), **NGSM Institute of Pharmaceutical Sciences** (BPharm, MPharm, PharmD, PharmD PB), **Nitte Usha Institute of Nursing Sciences** (BSc Nursing, Post Basic BSc, MSc Nursing), **Nitte Institute of Physiotherapy** (BPT, MPT), **Nitte Institute of Allied Health Sciences** (Medical Lab, Radiology, Anaesthesia/OT, Respiratory, Radiation Therapy & Dialysis degrees), **Nitte University Centre for Science Education & Research (NUCSER)** (BSc Biomedical Science, MSc Biotechnology, Bioinformatics, Microbiology, Cancer Biology, Marine Biotechnology, Food Science), and **Nitte Institute of Communication** (BA Media & Communication, MA Photography & Filmmaking).\n- **Additional Nitte & Bengaluru campuses:** Extends to **NMAM Institute of Technology, Nitte** (B.Tech. and M.Tech. specialisations including AI & Data Science, Cyber Security, VLSI, Robotics), **Justice K S Hegde Institute of Management, Nitte** (MBA), architecture, and Bengaluru campus units.',
        sourceUrls: [
          'https://nitte.edu.in/aboutNitte.php',
          'https://nitte.edu.in/admissions.php',
          'https://nitte.edu.in/fee-structure.php',
        ],
      },
      {
        headingEn: 'Applying across Mangaluru, Nitte, and Bengaluru campuses and General vs NRI fee tables',
        bodyEn:
          'Applicants begin at **nitte.edu.in/admissions.php**, selecting their target **campus** and **programme level** (Undergraduate, Postgraduate, Fellowship, PG Diploma, Certificate, or Ph.D.) to access the online application portal, statutory approvals, fee-refund policy, and academic calendar:\n\n- **Fee structures:** Nitte publishes dedicated **UG Programs (2026–27)** and **PG Programs (2026–27)** fee pages split across **General** and **NRI** categories, alongside separate **Mangaluru Campus** and **Nitte Campus** hostel fee tables.\n- **Official contacts & international support:** Admission queries go to **info@nitte.edu.in** or **+91 95131 88844** (**+91-0824-2204300** main switchboard), with an institutional **International Students Cell** supporting overseas candidates.\n\nThis guide provides general educational information, not legal or Indian immigration advice — verify statutory national counselling requirements (such as medical/dental central counselling), active 2027–28 schedules, and fee tables directly on nitte.edu.in and official Indian regulatory portals.',
        sourceUrls: [
          'https://nitte.edu.in/admissions.php',
          'https://nitte.edu.in/fee-structure.php',
          'https://nitte.edu.in/contact-nitte.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Nitte (Deemed to be University)’s Mangaluru campus located?',
        answerEn:
          'Nitte (Deemed to be University)’s campuses spread over 52 acres in the Deralakatte-Paneer area of Mangaluru, with University Enclave at the Medical Sciences Complex, Deralakatte, Mangaluru 575018, Karnataka.',
        sourceUrls: [
          'https://nitte.edu.in/aboutNitte.php',
          'https://nitte.edu.in/contact-nitte.php',
        ],
      },
      {
        questionEn: 'Does Nitte (Deemed to be University) publish separate fee structures for General and NRI categories?',
        answerEn:
          'Yes. Nitte’s official Program Fee page maintains UG and PG fee listings covering both General and NRI categories alongside separate hostel fee tables for the Mangaluru and Nitte campuses.',
        sourceUrls: ['https://nitte.edu.in/fee-structure.php'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['nitte-university', 'srinivas-university-mangaluru', 'nit-surathkal'],
    relatedGuideSlugs: ['srinivas-university-mangaluru-admission-guide', 'how-to-get-admission-in-nit-surathkal'],
    sources: [
      { label: 'Nitte (Deemed to be University) — About Nitte', url: 'https://nitte.edu.in/aboutNitte.php' },
      { label: 'Nitte (Deemed to be University) — Admissions', url: 'https://nitte.edu.in/admissions.php' },
      { label: 'Nitte (Deemed to be University) — Program Fee Structure', url: 'https://nitte.edu.in/fee-structure.php' },
      { label: 'Nitte (Deemed to be University) — Contact Us', url: 'https://nitte.edu.in/contact-nitte.php' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Nitte University Mangaluru admission', 'Nitte Deemed to be University Deralakatte', 'K S Hegde Medical Academy Nitte'],
  },

  // ── 16. India — Mangaluru, Karnataka (Srinivas University) ─────────────────
  {
    slug: 'srinivas-university-mangaluru-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Srinivas University Mangaluru Admission Guide (Karnataka)',
    descriptionEn:
      'Official guide to Srinivas University in Mangaluru, Karnataka: 2013 Karnataka State Act private university, NAAC A grade, NEET/KEA medical rule, CET & UG/PG/Ph.D. tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & campuses', value: 'Established 2013 (Karnataka State Act), NAAC A graded; Main Campus Mukka, Surathkal (Mangaluru 574146) & City Campus Pandeshwar (575001)' },
      { label: 'Academic scope', value: '12 institutions & 100+ courses across Engineering (SUIET), Computer Science (ICIS), Management/Port Logistics, Allied Health, Medical/Dental, Nursing & Ph.D.' },
      { label: 'Medical & CET rules', value: 'MBBS, BDS, MD, MS & MDS seats on the basis of NEET rank + KEA counselling/allotment; CET admission order where applicable for CET seats' },
      { label: 'Document checklist', value: 'SSLC & PUC marks cards, degree marks cards (PG), CET admission order (if applicable), Transfer/Conduct, Medical Fitness, Migration & ID documents' },
    ],
    sections: [
      {
        headingEn: 'Mukka Surathkal and Pandeshwar campuses: 100+ programmes under Karnataka State Act',
        bodyEn:
          'Established in **2013** under the **Karnataka State Act** and graded **NAAC A**, **Srinivas University** operates across **Mangaluru** from its **Main Campus** at **Srinivas Nagar, Mukka, Surathkal (Mangaluru 574146)**, its **City Campus** at **Pandeshwar (Mangaluru 575001)**, and its **Administrative Office** on **G.H.S. Road (Mangaluru 575001)**.\n\nAcross **12 constituent institutions** and **more than 100 programmes**, Srinivas University offers:\n\n- **Engineering & Computing:** **B.Tech.** (CSE, AI & ML, Cyber Security, Cyber Forensics, ECE, Mechanical) at **SUIET Mukka**, plus **BCA** (Cloud Computing, Ethical Hacking, Data Analytics, AI) and **MCA** (Dual Specialization, Cyber Security) at the **Institute of Computer Science & Information Science (ICIS)**.\n- **Management, Commerce & Logistics:** **BBA** (including Port, Shipping & Logistics Management, Hospital Administration, AI/Business Intelligence, Fintech), **B.Com** (including ACCA), and **MBA** specialisations.\n- **Health, Medical & Doctoral:** **MBBS, BDS, MD, MS, MDS**, **B.Sc. Allied Health Sciences** (Neuroscience, Cardiac Care, Perfusion, Optometry, MLT, Imaging, Forensic Science), **MPT Physiotherapy**, **Nursing**, **MSW**, **Ph.D.**, **D.Litt./D.Sc.**, and **Post-Doctoral** tracks.',
        sourceUrls: [
          'https://srinivasuniversity.edu.in/pages/about-srinivas-university.php',
          'https://srinivasuniversity.edu.in/pages/ug-programs.php',
          'https://srinivasuniversity.edu.in/pages/pg-programs.php',
          'https://srinivasuniversity.edu.in/pages/admissions.php',
          'https://srinivasuniversity.edu.in/pages/contact.php',
        ],
      },
      {
        headingEn: 'AY 2026–27 admissions: NEET/KEA medical counselling, CET seats, and required documents',
        bodyEn:
          'Srinivas University’s Admissions page sets out clear statutory vs direct-enrolment rules for **AY 2026–27**:\n\n- **Medical & Dental seats (NEET + KEA):** Admission to **MBBS, BDS, MD, MS, and MDS** programmes is on the basis of **National Eligibility cum Entrance Test (NEET)** rank and **counselling / seat allotment by the Karnataka Examinations Authority (KEA)**.\n- **CET & direct UG/PG/Ph.D. submissions:** Applicants submit the application form alongside required verification documents: **CET Admission Order** from the CET authority (where applicable), **SSLC Marks Card**, **PUC Marks Card**, **undergraduate degree certificate** (for PG courses), **Transfer & Conduct Certificate**, **Medical Fitness Certificate**, **Migration Certificate** (as applicable), **Caste/Community certificate** (as applicable), and **Aadhaar card copy**.\n- **Institutional campus phone lines:** Main Campus Mukka **+91 824 2444891**, City Campus Pandeshwar **+91 824 2421566**, and Administrative Office G.H.S. Road **+91 824 2412382**.\n\nThis guide provides general educational information, not legal or Indian immigration advice — verify active KEA/NEET counselling schedules, UGC/AICTE permissions, and current fees directly on srinivasuniversity.edu.in and official Karnataka / Government of India portals.',
        sourceUrls: [
          'https://srinivasuniversity.edu.in/pages/admissions.php',
          'https://srinivasuniversity.edu.in/pages/contact.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are MBBS, BDS, MD, MS, and MDS admissions conducted at Srinivas University?',
        answerEn:
          'Srinivas University states on its Admissions page that admission to MBBS, BDS, MD, MS, and MDS courses is conducted on the basis of NEET rank and counselling / seat allotment by the Karnataka Examinations Authority (KEA).',
        sourceUrls: ['https://srinivasuniversity.edu.in/pages/admissions.php'],
      },
      {
        questionEn: 'Where are Srinivas University’s campuses in Mangaluru?',
        answerEn:
          'Srinivas University operates its Main Campus at Srinivas Nagar, Mukka, Surathkal (Mangaluru 574146), its City Campus at Pandeshwar (Mangaluru 575001), and its Administrative Office on G.H.S. Road (Mangaluru 575001).',
        sourceUrls: ['https://srinivasuniversity.edu.in/pages/contact.php'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg', 'kcet'],
    relatedCollegeSlugs: ['srinivas-university-mangaluru', 'nitte-university', 'nit-surathkal'],
    relatedGuideSlugs: ['nitte-university-mangaluru-admission-guide', 'how-to-get-admission-in-nit-surathkal'],
    sources: [
      { label: 'Srinivas University — About Srinivas University', url: 'https://srinivasuniversity.edu.in/pages/about-srinivas-university.php' },
      { label: 'Srinivas University — Undergraduate Programs', url: 'https://srinivasuniversity.edu.in/pages/ug-programs.php' },
      { label: 'Srinivas University — Postgraduate Programs', url: 'https://srinivasuniversity.edu.in/pages/pg-programs.php' },
      { label: 'Srinivas University — Admissions', url: 'https://srinivasuniversity.edu.in/pages/admissions.php' },
      { label: 'Srinivas University — Contact Us', url: 'https://srinivasuniversity.edu.in/pages/contact.php' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Srinivas University Mangaluru admission', 'Srinivas University NEET KEA KCET', 'Srinivas University Mukka Pandeshwar'],
  },
];
