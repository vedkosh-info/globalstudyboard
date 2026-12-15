import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 13B — Dedicated University Admission Guides for 16 Newly Added Regional
// City-Hub Institutions Across 8 Peer Destinations (unlocking 9 new regional city hubs):
//   - UK & Ireland (2 — Bath, England): Bath Spa University, Bath College
//   - Europe (2 — Lausanne, Switzerland): University of Lausanne (UNIL),
//     EHL Hospitality Business School
//   - Canada (2 — Burnaby, BC & Waterloo, ON): Fraser International College,
//     Perimeter Institute for Theoretical Physics
//   - USA (2 — Minneapolis, Minnesota): Minneapolis College,
//     Dunwoody College of Technology
//   - Australia & New Zealand (2 — Gold Coast, Queensland): Griffith College,
//     Envirotech Education
//   - East & Southeast Asia (2 — Daejeon, South Korea): Chungnam National University,
//     Hanbat National University
//   - Russia & CIS (2 — Nizhny Novgorod, Russia): NNSTU named after R.E. Alekseev,
//     Minin University
//   - India (2 — Jaipur, Rajasthan): IIHMR University, Manipal University Jaipur
//
// All facts and URLs verified live HTTP 200 (captcha=false) against official Tier-1 subpages on 2026-12-07.
// Zero single-asterisk (*...*) spans and zero backticks (`) in any prose field.
// ─────────────────────────────────────────────────────────────────────────────

export const WAVE13B_HUB_GUIDES: Guide[] = [
  // ─────────────────── 1. UK & IRELAND — Bath Spa University (Bath, England) ───────────────────
  {
    slug: 'bath-spa-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Bath Spa University Admission Guide',
    descriptionEn:
      'Applying to Bath Spa University in Bath, England (bathspa.ac.uk): Newton Park, Locksbrook & Sion Hill campuses, UCAS honours & 4-year Integrated Master’s, PGCE QTS teacher training, portfolios, and UKVI rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campuses', value: 'Newton Park, Locksbrook Campus & Sion Hill in Bath, Somerset + BSU London (Canary Wharf & Hackney)' },
      { label: 'Heritage & schools', value: 'Origins in 1852 Bath School of Art; 6 schools spanning Business, Design, Creative Arts, Music & Performing Arts, Education/Humanities & Sciences' },
      { label: 'Degree levels', value: 'Foundation, BA/BSc Honours, 4-year Integrated Master’s, 1-year PGCE (QTS), MA/MSc/MTeach/MRes & MPhil/PhD' },
      { label: 'Application channels', value: 'UCAS (full-time UG); DfE teacher-training route (PGCE QTS); direct bathspa.ac.uk portal (PG & research)' },
    ],
    sections: [
      {
        headingEn: 'Newton Park, Locksbrook & Sion Hill campuses across six academic schools in Bath',
        bodyEn:
          'Tracing its academic lineage to the **1852 Bath School of Art**, **Bath Spa University** operates across three distinct Bath estates — the lakeside **Newton Park** campus (Main House, Commons building, Michael Tippett Centre, Biosciences and Psychology labs, and TV/music studios), the riverfront **Locksbrook Campus** (3D print, ceramics, textiles, metalwork, photography, and fashion workshops), and **Sion Hill** — alongside **BSU London** teaching sites in Canary Wharf and Hackney.\n\nProgrammes are organised across **Bath Business School**, **Bath School of Music and Performing Arts**, **School of Creative and Cultural Arts**, **School of Design**, **School of Education and Humanities**, and **School of Sciences** (covering Computing, Cybersecurity, Food and Nutrition, Biosciences, Psychology, Crime Scene Science, and Geography/Environmental Sciences).',
        sourceUrls: [
          'https://www.bathspa.ac.uk/about-us/',
          'https://www.bathspa.ac.uk/courses/',
          'https://www.bathspa.ac.uk/students/international/',
        ],
      },
      {
        headingEn: 'UCAS honours, four-year Integrated Master’s, PGCE (QTS), and portfolio/audition reviews',
        bodyEn:
          'Undergraduate applicants apply via **UCAS** for three-year BA/BSc honours degrees, optional sandwich placement routes, two-year partner-college **Foundation degrees** (with honours progression-year pathways), or four-year **Integrated Master’s** degrees that combine bachelor-level and master-level depth under a single undergraduate entry route (allowing exit after Year 3 with a bachelor’s qualification if plans change).\n\nStudio and conservatoire-style programmes in Design, Fine Art, Film, Acting, Dance, and Music supplement GCE A-Level, BTEC Level 3, or IB tariff screening with digital portfolio reviews or live/recorded auditions. Graduates pursuing **Postgraduate Certificates in Education (PGCE)** leading to **Qualified Teacher Status (QTS)** in Primary/Early Years or Secondary teaching complete classroom placements, school-led interviews, Disclosure and Barring Service (**DBS**) clearance, and statutory fitness-to-teach checks.',
        sourceUrls: [
          'https://www.bathspa.ac.uk/courses/',
          'https://www.bathspa.ac.uk/courses/types-of-courses/',
        ],
      },
      {
        headingEn: 'UK domestic applicants: Student Finance, contextual admissions & Accreditation of Prior Learning',
        audience: 'domestic',
        bodyEn:
          'UK domestic undergraduates — including those enrolling on four-year Integrated Master’s degrees — check statutory **Student Finance England** (or Wales, Scotland, and Northern Ireland) Tuition Fee Loan and Maintenance Loan eligibility, while taught MA/MSc/MRes and MPhil/PhD entrants review UK Postgraduate Master’s and Doctoral Loan terms.\n\nBath Spa also publishes **Contextual Admissions** policies and **Accreditation of Prior Learning (APL)** transfer credit assessments for mature learners and college HND/Foundation-degree completers. This guide offers general educational guidance, not financial advice — verify active tuition rates, bursaries, and statutory loan rules on bathspa.ac.uk and gov.uk/student-finance.',
        sourceUrls: [
          'https://www.bathspa.ac.uk/courses/',
          'https://www.bathspa.ac.uk/courses/types-of-courses/',
          'https://www.gov.uk/student-finance',
        ],
      },
      {
        headingEn: 'International students: direct PG applications, Pre-sessional English & UKVI CAS compliance',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate candidates apply through UCAS, whereas international taught Master’s and research applicants apply directly via Bath Spa University’s online portal (or regional recruitment offices listed on **bathspa.ac.uk/students/international/**). Non-native English speakers who fall slightly below direct IELTS Academic, TOEFL iBT, or PTE Academic thresholds may combine their offer with Bath Spa’s **Pre-sessional English** courses.\n\nBefore paying a deposit for Confirmation of Acceptance for Studies (**CAS**) issuance, confirm exact campus location (Bath vs BSU London, as UKVI Student visa maintenance-fund thresholds differ between London and outside-London study), Immigration Health Surcharge rates, and financial-evidence rules. This is factual information only, not immigration advice — verify active visa requirements on bathspa.ac.uk and gov.uk/student-visa.',
        sourceUrls: [
          'https://www.bathspa.ac.uk/students/international/',
          'https://www.gov.uk/student-visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Bath Spa University’s four-year Integrated Master’s differ from a separate Master’s degree?',
        answerEn:
          'Bath Spa’s four-year Integrated Master’s enters at undergraduate level via UCAS and leads directly to a Master’s qualification after Year 4; students who decide not to continue into Year 4 can conclude at the end of Year 3 with an undergraduate degree (bathspa.ac.uk/courses/types-of-courses/).',
        sourceUrls: ['https://www.bathspa.ac.uk/courses/types-of-courses/'],
      },
      {
        questionEn: 'Does Bath Spa University award Qualified Teacher Status (QTS) on its PGCE courses?',
        answerEn:
          'Yes — Bath Spa’s one-year Primary/Early Years and Secondary PGCE programmes combine university seminars with intensive school placements and lead to both a PGCE and recommendation for Qualified Teacher Status (QTS), subject to interview, DBS, and fitness-to-teach checks.',
        sourceUrls: ['https://www.bathspa.ac.uk/courses/', 'https://www.bathspa.ac.uk/courses/types-of-courses/'],
      },
    ],
    relatedCollegeSlugs: ['bath-spa-university', 'bath-college', 'university-of-bath'],
    relatedExamSlugs: ['a-levels', 'btec-nationals', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: [
      'bath-college-higher-education-admission-guide',
      'how-to-get-admission-in-university-of-bath',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
      'bath-spa-hall-commonwealth-scholarship-guide',
    ],
    sources: [
      {
        url: 'https://www.bathspa.ac.uk/about-us/',
        label: 'About Bath Spa University — Schools, Research & Creative Enterprise',
      },
      {
        url: 'https://www.bathspa.ac.uk/courses/',
        label: 'Courses, Bath Campuses (Newton Park, Locksbrook & Sion Hill) & Admissions Routes — Bath Spa University',
      },
      {
        url: 'https://www.bathspa.ac.uk/courses/types-of-courses/',
        label: 'Types of Courses (Honours, Integrated Master’s, Foundation, PGCE QTS & PhD) — Bath Spa University',
      },
      {
        url: 'https://www.bathspa.ac.uk/students/international/',
        label: 'International Students, Pre-sessional English & 1852 Heritage — Bath Spa University',
      },
      {
        url: 'https://www.gov.uk/student-finance',
        label: 'GOV.UK — Student Finance Overview',
      },
      {
        url: 'https://www.gov.uk/student-visa',
        label: 'GOV.UK — UK Student Visa Rules & Financial Evidence',
      },
    ],
    lastVerified: '2026-12-07',
    contentUpdated: '2026-12-13',
    keywords: [
      'Bath Spa University admission guide',
      'Newton Park Locksbrook Bath Spa UCAS',
      'Bath Spa PGCE QTS Integrated Masters',
      'Study in Bath England creative university',
    ],
  },

  // ─────────────────── 2. UK & IRELAND — Bath College (Bath, England) ───────────────────
  {
    slug: 'bath-college-higher-education-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Bath College Higher Education & Vocational Admission Guide',
    descriptionEn:
      'Applying to Bath College in Bath, England (bathcollege.ac.uk): City Centre Campus (Avon Street BA1 1UP) & Somer Valley Campus, HNCs, HNDs & Higher Technical Qualifications, T-Levels, Apprenticeships, and ESOL/CELTA.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses', value: 'City Centre Campus (Avon Street, Bath BA1 1UP — 7 min walk from Bath Spa station) & Somer Valley Campus (Radstock)' },
      { label: 'Student body & scale', value: '300+ courses serving ~10,000 full-time and part-time learners and ~2,500 online learners' },
      { label: 'Post-18 & HE portfolio', value: 'Higher National Certificates (HNCs), Higher National Diplomas (HNDs), Higher Technical Qualifications (HTQs), Apprenticeships, Adult 19+ & CELTA' },
      { label: 'How to apply', value: 'Online application via bathcollege.ac.uk/course-search (plus UCAS where designated for full-time HE)' },
    ],
    sections: [
      {
        headingEn: 'Avon Street City Centre & Somer Valley campuses serving 10,000+ Bath and Somerset learners',
        bodyEn:
          'Anchored in central Bath at **City Centre Campus, Avon Street (Bath BA1 1UP)** — five minutes on foot from Bath Bus Station and seven minutes from Bath Spa mainline railway station — alongside its **Somer Valley Campus** in Radstock, **Bath College** is Bath and North East Somerset’s public further and higher education college offering **300+ courses** across roughly **10,000 on-campus** and **2,500 online** learners.\n\nSpecialist practical spaces documented on bathcollege.ac.uk include a dedicated **Construction Centre**, **Health Suite for Health and Social Care**, **Mac and PC Digital Suites**, **Bath Theatre Academy**, green-screen and recording studios, fashion/photography/print workshops, professional training kitchens, and **The Academy** commercial hair, beauty, and spa training clinics.',
        sourceUrls: [
          'https://www.bathcollege.ac.uk/about',
          'https://www.bathcollege.ac.uk/about/getting-to-college',
          'https://www.bathcollege.ac.uk/about/facilities',
        ],
      },
      {
        headingEn: 'HNCs, HNDs, Higher Technical Qualifications (HTQs), Apprenticeships & CELTA English training',
        bodyEn:
          'At university level (Levels 4 and 5), Bath College delivers **Higher National Certificates (HNCs)**, **Higher National Diplomas (HNDs)**, and employer-mapped **Higher Technical Qualifications (HTQs)** designed either for direct technical employment or for credit progression into university honours completion years (including regional links in Bath and the West of England).\n\nAlongside Higher Education, the college enrols 16–18 school-leavers on **T-Levels** and vocational diplomas, places learners with West of England employers on **Apprenticeships**, and runs an **English Language School** offering **ESOL** and **Cambridge CELTA** teacher-certification courses.',
        sourceUrls: [
          'https://www.bathcollege.ac.uk/about',
          'https://www.bathcollege.ac.uk/course-search',
        ],
      },
      {
        headingEn: 'UK domestic learners: direct course-search enrolment, Advanced Learner Loans & bursaries',
        audience: 'domestic',
        bodyEn:
          'UK residents select their target qualification and campus directly through **bathcollege.ac.uk/course-search** (or UCAS where listed for full-time HNC/HND Higher Education), attending tutor interviews or skills assessments before term begins.\n\nEligible UK students on designated Level 4–5 HNC/HND/HTQ courses check **Student Finance England** Higher Education loan rules, while eligible Adult 19+ learners on Level 3 diplomas check **Advanced Learner Loan** or West of England adult-skills fee-remission rules and college travel/bursary support. This is general educational guidance, not financial advice — confirm active fee waivers and funding rules directly on bathcollege.ac.uk and gov.uk/student-finance.',
        sourceUrls: [
          'https://www.bathcollege.ac.uk/course-search',
          'https://www.bathcollege.ac.uk/about/getting-to-college',
          'https://www.gov.uk/student-finance',
        ],
      },
      {
        headingEn: 'International enquiries: verifying visa-sponsorship boundaries before applying',
        audience: 'international',
        bodyEn:
          'Unlike large research universities in Bath, UK further-education colleges apply strict UKVI sponsor boundaries across vocational and English-language courses. Non-UK nationals without pre-settled/settled or resident status who are interested in Bath College’s **English Language School** or Higher Education diplomas must contact **info@bathcollege.ac.uk** prior to applying to verify whether their immigration category permits enrolment.\n\nInternational students requiring full UKVI **Student route (CAS)** sponsorship for three-year bachelor’s or master’s degrees in Bath typically apply instead to the **University of Bath** or **Bath Spa University**. Rules change frequently — verify active visa sponsorship and Short-term Study (English language) regulations on gov.uk/student-visa before acting.',
        sourceUrls: [
          'https://www.bathcollege.ac.uk/about/contact-us',
          'https://www.gov.uk/student-visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Bath College’s main City Centre Campus located?',
        answerEn:
          'Bath College’s City Centre Campus sits on Avon Street, Bath BA1 1UP — a five-minute walk from Bath Bus Station and a seven-minute walk from Bath Spa railway station — complemented by its Somer Valley Campus outside central Bath (bathcollege.ac.uk/about/getting-to-college).',
        sourceUrls: ['https://www.bathcollege.ac.uk/about/getting-to-college'],
      },
      {
        questionEn: 'What university-level qualifications does Bath College teach?',
        answerEn:
          'Bath College’s Higher Education provision covers Level 4 and Level 5 Higher National Certificates (HNCs), Higher National Diplomas (HNDs), and Higher Technical Qualifications (HTQs), alongside professional Apprenticeships and CELTA teacher training (bathcollege.ac.uk/about).',
        sourceUrls: ['https://www.bathcollege.ac.uk/about', 'https://www.bathcollege.ac.uk/course-search'],
      },
    ],
    relatedCollegeSlugs: ['bath-college', 'bath-spa-university', 'university-of-bath'],
    relatedExamSlugs: ['a-levels', 'btec-nationals', 't-levels', 'ielts'],
    relatedGuideSlugs: [
      'bath-spa-university-admission-guide',
      'how-to-get-admission-in-university-of-bath',
      'the-sheffield-college-admission-guide',
    ],
    sources: [
      {
        url: 'https://www.bathcollege.ac.uk/about',
        label: 'About Bath College — Higher Education (HNCs, HNDs, HTQs), T-Levels, Apprenticeships & English Language School',
      },
      {
        url: 'https://www.bathcollege.ac.uk/about/getting-to-college',
        label: 'Getting to Bath College — City Centre Campus (Avon Street, Bath BA1 1UP) & Somer Valley Campus',
      },
      {
        url: 'https://www.bathcollege.ac.uk/about/facilities',
        label: 'Campus Facilities (Construction Centre, Health Suite, Theatre Academy & Learning Resource Centres) — Bath College',
      },
      {
        url: 'https://www.bathcollege.ac.uk/course-search',
        label: 'Course Search & Enrolment Portal — Bath College',
      },
      {
        url: 'https://www.bathcollege.ac.uk/about/contact-us',
        label: 'Student Services & Enquiries Contacts — Bath College',
      },
      {
        url: 'https://www.gov.uk/student-finance',
        label: 'GOV.UK — Student Finance Overview',
      },
      {
        url: 'https://www.gov.uk/student-visa',
        label: 'GOV.UK — UK Student Visa Rules',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Bath College Higher Education admission guide',
      'Bath College HNC HND HTQ Avon Street BA1 1UP',
      'T Levels Apprenticeships CELTA Bath College',
      'Further and higher education in Bath England',
    ],
  },

  // ─────────────────── 3. EUROPE — University of Lausanne / UNIL (Lausanne, Switzerland) ───────────────────
  {
    slug: 'university-of-lausanne-unil-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'University of Lausanne (UNIL) Admission Guide',
    descriptionEn:
      'Applying to the University of Lausanne at Dorigny (unil.ch): Directives 3.1 & 3.2 matriculation rules, HEC Lausanne, Law/Forensics, Biology & Medicine, EFLE French school, mid-January portal opening, and Vaud Visa D steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Lakeside Dorigny Campus in Lausanne, Canton of Vaud (founded 1537; university status 1890; adjacent to EPFL)' },
      { label: 'Secular faculties', value: 'Law/Criminal Justice & Public Admin, Business & Economics (HEC Lausanne), Biology & Medicine, Geosciences & Environment, Social/Political/Sports/Psych Sciences, Arts' },
      { label: 'Teaching languages', value: 'French at Bachelor’s level (plus EFLE French-as-a-Foreign-Language school); French & English across Master’s and PhD tracks' },
      { label: 'Portal opening', value: 'Online matriculation (unil.ch/immat) opens mid-January for Autumn semester under Directives 3.1 & 3.2 (Medicine by 15 Feb via swissuniversities)' },
    ],
    sections: [
      {
        headingEn: 'Lakeside Dorigny campus next to EPFL & secular research faculties in Lausanne',
        bodyEn:
          'Tracing its origins in Lausanne to **1537**, elevated to university status in **1890**, and anchored since **1970** on the green lakeside **Dorigny campus** beside Lake Geneva (immediately adjoining **EPFL**), the **University of Lausanne (UNIL)** is Canton of Vaud’s comprehensive public research university and a member of the European **CIVIS** university alliance.\n\nDegree study spans **HEC Lausanne (Faculty of Business and Economics)**, the **Faculty of Law, Criminal Justice and Public Administration** (including UNIL’s renowned School of Criminal Justice / Forensic Science), the **Faculty of Biology and Medicine** (linked with Lausanne University Hospital, CHUV), the **Faculty of Geosciences and Environment**, the **Faculty of Social, Political, Sports and Psychological Sciences**, the **Faculty of Arts and Humanities**, and the **School of French as a Foreign Language (EFLE)**.',
        sourceUrls: [
          'https://www.unil.ch/unil/en/home/menuinst/universite.html',
          'https://www.unil.ch/unil/en/home/menuinst/universite/histoire.html',
          'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        ],
      },
      {
        headingEn: 'Directives 3.1 & 3.2 matriculation rules, mid-January portal opening & French/English proof',
        bodyEn:
          'All Bachelor, EFLE, Master, and Doctoral applications pass centrally through UNIL’s **Admissions and Enrolment Office (Service des immatriculations et inscriptions)** under **Directive 3.1 (Conditions d’immatriculation)** and **Directive 3.2 (Taxes et délais)**, with the online portal opening in **mid-January** for the following Autumn semester (note that **Human Medicine** imposes strict Swiss nationality/residency quotas and mandatory **swissuniversities** registration by **15 February**).\n\nBecause UNIL teaches undergraduate coursework in French, non-Francophone Bachelor applicants without an accepted Francophone diploma must demonstrate at least **CEFR B1/B2 French** (via **DELF/DALF**, **TEF Études**, or UNIL’s internal French exam, or enrol first in **EFLE**), whereas English-medium Master’s degrees (such as designated tracks in HEC Lausanne, Life Sciences, Economics, Management, and Environmental Sciences) evaluate **IELTS Academic** or **TOEFL iBT** scores alongside 180-ECTS bachelor equivalence.',
        sourceUrls: [
          'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
          'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        ],
      },
      {
        headingEn: 'Swiss domestic entrants: Maturité gymnasiale direct entry, Passerelle Dubs & cantonal grants',
        audience: 'domestic',
        bodyEn:
          'Holders of a federally recognised **Swiss Maturité gymnasiale** (or a **Maturité professionnelle / spécialisée** paired with the federal **Passerelle Dubs** supplementary exam) qualify for general non-medicine Bachelor matriculation at public Swiss semester fee levels, while adults aged 25+ without an upper-secondary diploma may inspect UNIL’s special **admission without a secondary-school diploma** examination track.\n\nDomestic students requiring need-based maintenance support apply first to their home canton’s statutory scholarship office before checking UNIL’s Social Affairs and Student Mobility financial-assistance office. This guide provides general educational information, not financial advice — verify active semester taxes and Directive 3.2 deadlines on unil.ch.',
        sourceUrls: [
          'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
          'https://www.unil.ch/unil/en/home/menuinst/universite.html',
        ],
      },
      {
        headingEn: 'International students: Directive 3.1 country equivalence, postal dossiers & Vaud Visa D',
        audience: 'international',
        bodyEn:
          'Foreign upper-secondary diplomas are checked strictly against **Directive 3.1** (and **swissuniversities** country tables): UNIL typically requires specific general-education core subjects (languages, mathematics, natural sciences, and humanities/social sciences), minimum grade thresholds, and — for certain non-European certificates — proof of university admission in the issuing country or UNIL’s **ECUS** preparatory exam.\n\nNon-EU/EFTA applicants must submit certified paper/digital dossiers ahead of UNIL’s earlier spring foreign-diploma deadline (commonly **28 February** or **30 April** depending on visa requirement and degree level) to allow multi-month **Swiss National Visa D** and **Canton of Vaud (SPOP)** residence-permit processing. Rules change frequently — verify active Directive 3.1/3.2 PDFs and Vaud migration rules on unil.ch before acting.',
        sourceUrls: [
          'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do online applications open at the University of Lausanne for the Autumn semester?',
        answerEn:
          'UNIL’s Admissions and Enrolment page confirms that online applications for Bachelor, EFLE, Master, and PhD programmes open in mid-January for the upcoming Autumn semester, governed by exact closing dates in Directive 3.2 (unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html).',
        sourceUrls: ['https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html'],
      },
      {
        questionEn: 'Are Bachelor’s degrees at UNIL taught in English or French?',
        answerEn:
          'Undergraduate Bachelor’s degrees at UNIL are taught primarily in French (with the EFLE school supporting intensive French preparation), while several Master’s and PhD programmes — particularly in HEC Lausanne and Biology/Geosciences — are taught entirely in English.',
        sourceUrls: [
          'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
          'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        ],
      },
    ],
    relatedCollegeSlugs: ['university-of-lausanne', 'ehl-hospitality-business-school', 'epfl'],
    relatedExamSlugs: ['international-baccalaureate', 'delf-dalf', 'tef-etudes', 'ielts', 'toefl'],
    relatedGuideSlugs: [
      'ehl-hospitality-business-school-lausanne-admission-guide',
      'how-to-get-admission-in-epfl',
      'how-to-study-in-switzerland-from-india-complete-guide',
    ],
    sources: [
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/universite.html',
        label: 'The University of Lausanne (UNIL) — Dorigny Campus & Institutional Overview',
      },
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/universite/histoire.html',
        label: 'History of the University of Lausanne (1537 Academy, 1890 University Status, 1970 Dorigny Move)',
      },
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/etudier.html',
        label: 'Studying at UNIL — Faculties, EFLE & Degree Levels',
      },
      {
        url: 'https://www.unil.ch/unil/en/home/menuinst/etudier/immatriculations-et-inscriptions.html',
        label: 'Admission and Enrolment (Directives 3.1 & 3.2 Application Windows) — University of Lausanne',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'University of Lausanne UNIL admission guide',
      'HEC Lausanne Dorigny Master Bachelor admission',
      'UNIL Directive 3.1 3.2 EFLE French requirements',
      'Study in Lausanne Switzerland public university',
    ],
  },

  // ─────────────────── 4. EUROPE — EHL Hospitality Business School (Lausanne, Switzerland) ───────────────────
  {
    slug: 'ehl-hospitality-business-school-lausanne-admission-guide',
    category: 'admissions',
    region: 'europe',
    titleEn: 'EHL Hospitality Business School Lausanne Admission Guide',
    descriptionEn:
      'Applying to EHL Hospitality Business School in Lausanne (ehl.edu): 1893 heritage, HES-SO accredited BSc in International Hospitality Management, Preparatory Year internships, Master’s/MBA/DBA tracks, and Swiss Visa D rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Founded & campuses', value: 'Founded 15 October 1893 in Lausanne; campuses in Lausanne (Chalets-sur-Lausanne), Passugg (Graubünden) & Singapore' },
      { label: 'Swiss statutory status', value: 'Associated by convention with HES-SO (University of Applied Sciences and Arts Western Switzerland) since 1998' },
      { label: 'Core degree tracks', value: 'BSc HES-SO in International Hospitality Management, Associate Degree in Culinary Arts, MSc/Master’s, MBA/EMBA & DBA' },
      { label: 'Selection stages', value: 'Online application file + online aptitude/hospitality assessment + final selection interview on ehl.edu' },
    ],
    sections: [
      {
        headingEn: '1893 Lausanne origins, HES-SO Swiss UAS accreditation & Michelin-starred training facilities',
        bodyEn:
          'Established on **15 October 1893** in Lausanne at the initiative of Jacques Tschumi and the Society of Swiss Hoteliers — and associated by convention since **1998** with **HES-SO (University of Applied Sciences and Arts Western Switzerland)** — **EHL Hospitality Business School** (formerly Ecole hôtelière de Lausanne) operates its flagship hillside campus above Lausanne (Chalets-sur-Lausanne), alongside **EHL Campus Passugg** near Chur and **EHL Campus (Singapore)**.\n\nBecause of its HES-SO convention, EHL’s flagship **Bachelor of Science HES-SO in International Hospitality Management** (taught in English or French) and designated postgraduate degrees carry federal Swiss University of Applied Sciences recognition, combining academic business, finance, real-estate, and service management with operational immersion in on-campus gastronomic venues including the Michelin-starred training restaurant **Le Berceau des Sens** and **1893**.',
        sourceUrls: [
          'https://www.ehl.edu/en/about-ehl/',
          'https://www.ehl.edu/en/about-ehl/our-history',
          'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
        ],
      },
      {
        headingEn: 'Three-stage admissions evaluation, Preparatory Year internship & direct Year-1 entry',
        bodyEn:
          'Undergraduate candidates applying to the four-year **BSc HES-SO in International Hospitality Management** complete EHL’s multi-stage evaluation via **ehl.edu**: (1) online academic and extracurricular dossier screening (upper-secondary diploma such as IB Diploma, Swiss Maturité, French Baccalauréat, GCE A-Levels, or US High School Diploma meeting Swiss UAS subject/grade expectations, plus **IELTS Academic**, **TOEFL iBT**, **Cambridge C1 Advanced**, or **DELF/DALF** for the chosen language stream), (2) an online analytical and hospitality-motivation assessment, and (3) a structured **selection interview**.\n\nConsistent with Swiss UAS practical-experience law, entrants without a vocational hospitality qualification complete EHL’s **Preparatory Year** (six months of hands-on culinary, service, and rooms-division workshops in Lausanne followed by a six-month operational hospitality internship worldwide) before three years of academic BSc management modules and a final **Student Business Project (SBP)**.',
        sourceUrls: [
          'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
          'https://www.ehl.edu/en/study',
        ],
      },
      {
        headingEn: 'Swiss & EEA applicants: A-HES regulated-fee eligibility & Passugg professional pathway',
        audience: 'domestic',
        bodyEn:
          'Under EHL’s HES-SO convention, qualifying Swiss nationals and eligible Swiss-tax-domiciled residents holding a recognised Swiss Maturité (or progressing from the **Swiss Professional Degree in Hospitality Management — HF** at **EHL Campus Passugg** into direct BSc entry) can check **A-HES regulated-fee status** and Swiss HES scholarship rules documented on ehl.edu.\n\nBecause private non-subsidised vs A-HES regulated fee classifications depend strictly on Swiss cantonal intercantonal-agreement (AHES) residency rules at matriculation, verify your exact fee category in writing before signing enrolment contracts. This is general educational guidance, not financial advice — check official schedules on ehl.edu.',
        sourceUrls: [
          'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
          'https://www.ehl.edu/en/study',
        ],
      },
      {
        headingEn: 'International students: Lausanne vs Singapore mobility, internship permits & Swiss Visa D',
        audience: 'international',
        bodyEn:
          'International BSc students begin their Preparatory Year at **EHL Campus Lausanne** and may apply to spend designated academic semesters at **EHL Campus (Singapore)**, while graduate entrants select among EHL’s specialised **Master’s**, **MBA / Executive MBA**, and **Doctor of Business Administration (DBA)** programmes (with US citizens also able to check US Federal Direct Loan / FAFSA information published on ehl.edu).\n\nNon-EU/EFTA admittees require a **Swiss National Visa D** and Canton of Vaud student residence permit (plus specific Swiss mandatory-internship work authorisation during domestic Swiss placements). This is factual information only, not immigration advice — verify active Visa D lead times and deposit terms on ehl.edu and Swiss embassy portals.',
        sourceUrls: [
          'https://www.ehl.edu/en/about-ehl/',
          'https://www.ehl.edu/en/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is EHL’s Bachelor’s degree officially recognised within the Swiss higher-education system?',
        answerEn:
          'Yes — since 1998 EHL has been associated by convention with HES-SO (University of Applied Sciences and Arts Western Switzerland), so graduates earn the federally recognised Bachelor of Science HES-SO in Hospitality Management (ehl.edu/en/about-ehl/accreditations-and-memberships).',
        sourceUrls: ['https://www.ehl.edu/en/about-ehl/accreditations-and-memberships'],
      },
      {
        questionEn: 'Why does the EHL Bachelor take four years instead of three?',
        answerEn:
          'Academic secondary-school graduates first complete a one-year Preparatory Year (one semester of practical culinary/operations labs in Lausanne plus a six-month hospitality internship) to satisfy Swiss UAS practical-experience rules before entering the three-year 180-ECTS BSc curriculum.',
        sourceUrls: ['https://www.ehl.edu/en/about-ehl/accreditations-and-memberships', 'https://www.ehl.edu/en/study'],
      },
    ],
    relatedCollegeSlugs: ['ehl-hospitality-business-school', 'university-of-lausanne', 'epfl', 'hes-so-geneve'],
    relatedExamSlugs: ['international-baccalaureate', 'ielts', 'toefl', 'cambridge-c1-advanced', 'delf-dalf', 'gmat'],
    relatedGuideSlugs: [
      'university-of-lausanne-unil-admission-guide',
      'hes-so-geneve-admission-guide',
      'how-to-study-in-switzerland-from-india-complete-guide',
      'ehl-foundation-partial-scholarships-honorary-loans-guide',
    ],
    sources: [
      {
        url: 'https://www.ehl.edu/en/about-ehl/',
        label: 'About EHL Hospitality Business School — Campuses in Lausanne, Passugg & Singapore',
      },
      {
        url: 'https://www.ehl.edu/en/about-ehl/our-history',
        label: 'Our History (Founded October 15, 1893 in Lausanne; Student Internships Since 1959) — EHL',
      },
      {
        url: 'https://www.ehl.edu/en/about-ehl/accreditations-and-memberships',
        label: 'Accreditations & Memberships (HES-SO Association Since 1998 & A-HES Recognition) — EHL',
      },
      {
        url: 'https://www.ehl.edu/en/study',
        label: 'Hospitality Business, Hotel & Culinary Management Degrees and Admissions — EHL',
      },
    ],
    lastVerified: '2026-12-07',
    contentUpdated: '2026-12-13',
    keywords: [
      'EHL Hospitality Business School admission guide',
      'Ecole hoteliere de Lausanne BSc HES-SO admission',
      'EHL Lausanne Preparatory Year interview requirements',
      'Study hospitality management in Lausanne Switzerland',
    ],
  },

  // ─────────────────── 5. CANADA — Fraser International College / FIC (Burnaby, BC) ───────────────────
  {
    slug: 'fraser-international-college-burnaby-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Fraser International College (FIC Burnaby) Admission Guide',
    descriptionEn:
      'Applying to Fraser International College on SFU’s Burnaby Mountain campus (fraseric.ca): UTP Stage I & Stage II Year-2 SFU progression tracks, Associate of Arts degree, Direct/Integrated/Cornerstone IELTS tiers, and DLI O19239078442 PAL rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & DLI code', value: '8999 Nelson Way, Burnaby, BC V5A 4B5 (on Simon Fraser University’s Burnaby Mountain campus; DLI O19239078442)' },
      { label: 'Core programmes', value: 'Foundation (UTP Stage I), International Year One (UTP Stage II — 9 SFU faculty streams) & 2-year Associate of Arts Degree' },
      { label: 'English entry tiers', value: 'Direct (IELTS 6.0, R/W ≥6.0 & S/L ≥5.5), Integrated (IELTS 5.5, all ≥4.5), Cornerstone 4-term (IELTS 5.0, all ≥4.0)' },
      { label: 'Intake calendar', value: 'Three annual trimester intakes (January/Spring, May/Summer & September/Fall) via fraseric.ca' },
    ],
    sections: [
      {
        headingEn: 'On-campus Burnaby Mountain pathway into Year 2 at Simon Fraser University',
        bodyEn:
          'Situated directly on **Simon Fraser University’s (SFU) Burnaby Mountain campus** at **8999 Nelson Way, Burnaby, BC V5A 4B5** (holding its own Designated Learning Institution number, **DLI O19239078442**), **Fraser International College (FIC)** operates in partnership with SFU to provide smaller-cohort first-year university transition classes taught on the Burnaby campus with access to SFU libraries, recreation facilities, and residence halls.\n\nFIC’s academic structure spans three credentials: **Foundation (UTP Stage I)** for secondary completers requiring pre-university bridging, **International Year One (UTP Stage II)** — equivalent to Year 1 of SFU across **Business Administration**, **Computing Science**, **Engineering Science**, **Arts and Social Sciences**, **Communication and Business**, **Communication, Art and Technology**, **Environment (BA, BSc, BEnv)**, **Health Sciences (BA, BSc)**, and **Sciences** — and a standalone two-year **FIC Associate of Arts Degree**.',
        sourceUrls: [
          'https://www.fraseric.ca/about/',
          'https://www.fraseric.ca/academics/',
        ],
      },
      {
        headingEn: 'Direct, Integrated & Cornerstone English bands (including post-Jan 2026 TOEFL 1–6 scale)',
        bodyEn:
          'FIC evaluates country-by-country senior-secondary grades (**fraseric.ca/admissions/admission-requirements/**) alongside a three-tier English placement matrix (**fraseric.ca/admissions/english-requirements/**):\n\n**Direct Entry** (3 terms, including a non-credit academic literacy module) requires **IELTS Academic 6.0 overall** (minimum **6.0 in Reading and Writing** and **5.5 in Speaking and Listening**) or **TOEFL iBT 4.0 overall with Reading and Writing at 4.0** on ETS’s updated scale (or **78 overall / 18 R&W** for tests taken prior to 21 January 2026). **Integrated Entry** (3 terms, pairing INTG100 with two academic courses in Term 1) accepts **IELTS 5.5** (no band below 4.5) or **TOEFL 3.5** (59 pre-Jan 21, 2026). **Cornerstone Entry** (4 terms) accepts **IELTS 5.0** (no band below 4.0) or **TOEFL 2.5** (45 pre-Jan 21, 2026). Completion of the last 3 years of full-time English-medium secondary schooling in Canada or a recognised English-speaking country with ≥65% (Direct) or ≥60% (Integrated) in senior English can also satisfy the language rule.',
        sourceUrls: [
          'https://www.fraseric.ca/admissions/admission-requirements/',
          'https://www.fraseric.ca/admissions/english-requirements/',
        ],
      },
      {
        headingEn: 'Domestic comparison: direct SFU & BCIT Burnaby entry vs FIC international pathway design',
        audience: 'domestic',
        bodyEn:
          'Because Fraser International College is purpose-built as an international student pathway into Year 2 of Simon Fraser University, Canadian citizens and Permanent Residents residing in Metro Vancouver typically apply directly to **Simon Fraser University** or **British Columbia Institute of Technology (BCIT)** in Burnaby via **EducationPlannerBC** at domestic BC public tuition rates.\n\nAlways compare direct domestic SFU admission and public BC Transfer System college routes before considering private pathway tuition. This guide offers general educational guidance, not financial advice — confirm active fee schedules on fraseric.ca and sfu.ca.',
        sourceUrls: [
          'https://www.fraseric.ca/academics/',
          'https://www.fraseric.ca/admissions/admission-requirements/',
        ],
      },
      {
        headingEn: 'International students: SFU CGPA progression, BC PAL & IRCC PGWP verification',
        audience: 'international',
        bodyEn:
          'Progressing from **UTP Stage II** into Year 2 of your target Simon Fraser University faculty is not automatic on attendance alone — students must complete the required 30+ transferable credit hours and achieve the specific **cumulative GPA and prerequisite course minimums** set by each SFU faculty (with competitive faculties such as Beedie School of Business, Computing Science, and Engineering Science enforcing higher progression CGPAs).\n\nFor **IRCC Study Permit** filing, verify whether your offer issues under FIC’s **DLI O19239078442** with a **British Columbia Provincial Attestation Letter (PAL)**, and check current IRCC **Post-Graduation Work Permit (PGWP)** rules distinguishing students who complete a 4-year public university bachelor’s degree at SFU after transferring versus standalone private-college credentials. This is factual information only, not immigration advice — verify active DLI and PGWP eligibility on canada.ca before paying deposits.',
        sourceUrls: [
          'https://www.fraseric.ca/about/',
          'https://www.fraseric.ca/academics/',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What IELTS score is required for Direct Entry to Fraser International College UTP Stage II?',
        answerEn:
          'Direct Entry (3 terms) requires IELTS Academic 6.0 overall with at least 6.0 in Reading and Writing and 5.5 in Speaking and Listening; applicants with 5.5 overall (no band < 4.5) or 5.0 overall (no band < 4.0) enter via Integrated Entry or 4-term Cornerstone Entry (fraseric.ca/admissions/english-requirements/).',
        sourceUrls: ['https://www.fraseric.ca/admissions/english-requirements/'],
      },
      {
        questionEn: 'Where do FIC classes take place in Burnaby?',
        answerEn:
          'Fraser International College is located directly on Simon Fraser University’s Burnaby Mountain campus at 8999 Nelson Way, Burnaby, BC V5A 4B5 under Designated Learning Institution number O19239078442 (fraseric.ca/about/).',
        sourceUrls: ['https://www.fraseric.ca/about/'],
      },
    ],
    relatedCollegeSlugs: ['fraser-international-college', 'simon-fraser-university', 'british-columbia-institute-of-technology'],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'duolingo-english-test', 'international-baccalaureate'],
    relatedGuideSlugs: [
      'simon-fraser-university-admission-guide',
      'bcit-admission-guide',
      'community-colleges-in-canada-explained',
      'fraser-international-college-future-leader-scholarship-guide',
    ],
    sources: [
      {
        url: 'https://www.fraseric.ca/about/',
        label: 'About Fraser International College (8999 Nelson Way, Burnaby BC V5A 4B5, DLI O19239078442)',
      },
      {
        url: 'https://www.fraseric.ca/academics/',
        label: 'Academics: Foundation (UTP Stage I), International Year One (UTP Stage II) & Associate of Arts — FIC',
      },
      {
        url: 'https://www.fraseric.ca/admissions/admission-requirements/',
        label: 'Country-Specific Academic Admission Requirements — Fraser International College',
      },
      {
        url: 'https://www.fraseric.ca/admissions/english-requirements/',
        label: 'Direct, Integrated & Cornerstone English Language Requirements — Fraser International College',
      },
      {
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        label: 'IRCC — Study Permit, DLI PGWP Eligibility & Provincial Attestation Letter Rules (Canada.ca)',
      },
    ],
    lastVerified: '2026-12-07',
    contentUpdated: '2026-12-13',
    keywords: [
      'Fraser International College FIC Burnaby admission guide',
      'FIC UTP Stage II Simon Fraser University pathway',
      'DLI O19239078442 8999 Nelson Way Burnaby IELTS',
      'Study in Burnaby British Columbia SFU transfer',
    ],
  },

  // ─────────────────── 6. CANADA — Perimeter Institute for Theoretical Physics (Waterloo, ON) ───────────────────
  {
    slug: 'perimeter-institute-psi-waterloo-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Perimeter Institute (PSI Master’s Waterloo) Admission Guide',
    descriptionEn:
      'Applying to Perimeter Institute for Theoretical Physics in Waterloo, Ontario (perimeterinstitute.ca): 1-year Perimeter Scholars International (PSI) MSc in Physics with the University of Waterloo, Credit/No-Credit grading, and resident PhD tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location', value: '31 Caroline Street North, Waterloo, Ontario N2L 2Y5, Canada (adjacent to Waterloo Park)' },
      { label: 'Flagship degree', value: '1-year Perimeter Scholars International (PSI) — confers University of Waterloo MSc in Physics + PSI Certificate' },
      { label: 'Curriculum & grading', value: 'Core + elective theoretical physics modules + defended PSI research Essay; non-competitive Credit / No-Credit oral & homework assessment' },
      { label: 'Doctoral pathway', value: 'Resident PhD students enrolled at partner universities (such as University of Waterloo) co-supervised by Perimeter faculty' },
    ],
    sections: [
      {
        headingEn: 'Waterloo’s independent theoretical physics centre & the one-year PSI Master’s cohort',
        bodyEn:
          'Headquartered at **31 Caroline Street North, Waterloo, Ontario (N2L 2Y5)** alongside the University of Waterloo and Wilfrid Laurier University, **Perimeter Institute for Theoretical Physics** is an independent, non-profit resident research centre dedicated to foundational questions in quantum theory, general relativity, cosmology, particle physics, string theory, quantum information, quantum matter, mathematical physics, and numerical methods.\n\nIts signature graduate credential — **Perimeter Scholars International (PSI)** — is an intensive, condensed **one-year Master’s program** delivered in collaboration with the **University of Waterloo**: graduates earn both an official **Master of Science (MSc) in Physics from the University of Waterloo** at convocation and the **Perimeter Scholars International Certificate**.',
        sourceUrls: [
          'https://perimeterinstitute.ca/about-perimeter-institute',
          'https://perimeterinstitute.ca/training/masters-program',
        ],
      },
      {
        headingEn: 'Credit/No-Credit oral assessments, PSI research Essay & Resident PhD progression',
        bodyEn:
          'Unlike conventional GPA-ranked coursework master’s degrees, PSI structures assessment to foster collaboration rather than grade-chasing competition: all courses are graded strictly **"Credit" or "No Credit"** through academic-staff **oral interviews** (on core modules), problem sets, and active tutorial work, culminating in a faculty-supervised **PSI Research Essay** that every student publicly presents and defends at year’s end.\n\nApplicants targeting **doctoral research** at Perimeter apply concurrently to the physics PhD programme of a partner university (most commonly the University of Waterloo) while identifying prospective **Perimeter resident or associate faculty** supervisors.',
        sourceUrls: [
          'https://perimeterinstitute.ca/training/masters-program',
          'https://perimeterinstitute.ca/about-perimeter-institute',
        ],
      },
      {
        headingEn: 'Canadian domestic applicants: honours physics preparation & Ontario graduate registration',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and Permanent Residents completing an honours bachelor’s degree in physics, mathematics, or mathematical physics apply directly through Perimeter Institute’s online PSI portal with official transcripts, a statement of research motivation, CV, and academic reference letters.\n\nSelected PSI candidates complete formal graduate matriculation through the **University of Waterloo Department of Physics and Astronomy** following Perimeter’s nomination. Confirm active winter application deadlines and financial-support terms directly on perimeterinstitute.ca before applying.',
        sourceUrls: [
          'https://perimeterinstitute.ca/training/masters-program',
        ],
      },
      {
        headingEn: 'International students: global PSI selection, Waterloo English standards & IRCC Study Permits',
        audience: 'international',
        bodyEn:
          'PSI recruits an international cohort each year from across North America, Europe, Asia, Latin America, Africa, and Oceania. Because the conferred MSc degree is awarded by the **University of Waterloo**, nominated international scholars must also satisfy University of Waterloo Graduate Studies degree-equivalence and **IELTS Academic / TOEFL iBT** language rules (unless exempt through qualifying English-medium university instruction).\n\nAdmitted non-Canadian scholars use their official University of Waterloo / PSI admission documentation to apply for an **IRCC Study Permit** (noting federal master’s-level PAL exemption/rules in force at the time of application). This is factual information only, not immigration or financial advice — verify active terms on perimeterinstitute.ca and canada.ca.',
        sourceUrls: [
          'https://perimeterinstitute.ca/training/masters-program',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who confers the official Master of Science degree for Perimeter Scholars International (PSI)?',
        answerEn:
          'Successful PSI graduates earn a Master of Science (MSc) in Physics conferred by the University of Waterloo alongside the Perimeter Scholars International certificate from Perimeter Institute (perimeterinstitute.ca/training/masters-program).',
        sourceUrls: ['https://perimeterinstitute.ca/training/masters-program'],
      },
      {
        questionEn: 'How are courses graded in the PSI Master’s program?',
        answerEn:
          'All PSI courses use a non-competitive Credit or No-Credit grading model evaluated via oral interviews on core courses, homework assignments, tutorials, and a publicly defended research Essay.',
        sourceUrls: ['https://perimeterinstitute.ca/training/masters-program'],
      },
    ],
    relatedCollegeSlugs: ['perimeter-institute', 'university-of-waterloo', 'wilfrid-laurier-university'],
    relatedExamSlugs: ['ielts', 'toefl', 'gre'],
    relatedGuideSlugs: [
      'university-of-waterloo-admission-guide',
      'wilfrid-laurier-university-admission-guide',
      'studying-in-ontario-guide',
    ],
    sources: [
      {
        url: 'https://perimeterinstitute.ca/about-perimeter-institute',
        label: 'About Perimeter Institute for Theoretical Physics (31 Caroline Street North, Waterloo, Ontario)',
      },
      {
        url: 'https://perimeterinstitute.ca/training/masters-program',
        label: 'Physics Master’s Program — Perimeter Scholars International (PSI) with University of Waterloo',
      },
      {
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
        label: 'IRCC — Study Permit Rules for Graduate Study in Canada (Canada.ca)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Perimeter Institute PSI Masters admission guide',
      'Perimeter Scholars International University of Waterloo MSc',
      'Theoretical physics Masters Waterloo Ontario Canada',
      '31 Caroline Street North Waterloo physics graduate',
    ],
  },

  // ─────────────────── 7. USA — Minneapolis College (Minneapolis, Minnesota) ───────────────────
  {
    slug: 'minneapolis-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Minneapolis College Admission Guide',
    descriptionEn:
      'Applying to Minneapolis Community & Technical College at Loring Park (minneapolis.edu): 8 guided-pathway schools, 100+ Associate degrees & certificates, Minnesota State StarID open enrollment, PSEO, and F-1 I-20 steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & system', value: '21.6-acre Loring Park campus at 1501 Hennepin Avenue, Minneapolis, MN 55403 (public member of Minnesota State)' },
      { label: 'Institutional history', value: 'Created in 1996 by merging Minneapolis Technical College (roots in 1914) and Minneapolis Community College (1965)' },
      { label: 'Academic structure', value: '100+ Associate degrees, diplomas & certificates across 8 guided-pathway Schools (~10,000 for-credit students/yr)' },
      { label: 'Application portal', value: 'Open-access Minnesota State StarID application via minneapolis.edu/admissions' },
    ],
    sections: [
      {
        headingEn: 'Downtown Loring Park campus & eight guided-pathway schools in Minnesota State',
        bodyEn:
          'Occupying **21.6 acres adjacent to Loring Park** at **1501 Hennepin Avenue, Minneapolis, MN 55403**, **Minneapolis Community and Technical College (Minneapolis College)** was formed in **1996** within the public **Minnesota State** system through the merger of Minneapolis’s public technical college (dating to 1914) and community college (established in 1965).\n\nEnrolling nearly **10,000 for-credit students annually** across **100+ Associate degrees, diplomas, and certificates**, Minneapolis College organises every major into **eight guided-pathway schools**: **Nursing, Health Sciences and Wellness**, **Information Technology**, **Trade Technologies**, **Business and Economics**, **Science and Mathematics**, **Design and the Arts**, **Education and Public & Human Service**, and **Liberal Arts and Cultures**.',
        sourceUrls: [
          'https://minneapolis.edu/about-minneapolis-college',
          'https://minneapolis.edu/academics',
        ],
      },
      {
        headingEn: 'StarID open-enrollment admissions, course placement & Minnesota Transfer Pathway A.A./A.S. degrees',
        bodyEn:
          'General admission at Minneapolis College follows an open-access community and technical college model through **minneapolis.edu/admissions** using a **Minnesota State StarID** account. Applicants present high-school graduation or **GED** completion, then complete **Course Placement** using multiple measures — qualifying recent high-school GPA, **ACT** or **SAT** subscores, prior college coursework, or **ACCUPLACER** reading/writing/math assessments.\n\nNote two important distinctions: clinical cohorts inside the **School of Nursing, Health Sciences and Wellness** enforce separate prerequisite courses, minimum GPAs, and secondary application windows beyond general college admission; and students planning a 2+2 bachelor’s degree can choose **Minnesota State Transfer Pathway** Associate degrees guaranteeing junior-year transfer across Minnesota State universities (or articulated University of Minnesota Twin Cities pathways).',
        sourceUrls: [
          'https://minneapolis.edu/admissions',
          'https://minneapolis.edu/academics',
        ],
      },
      {
        headingEn: 'US & Minnesota students: FAFSA, Minnesota State Grants, North Star Promise & PSEO',
        audience: 'domestic',
        bodyEn:
          'Eligible US domestic students complete the **FAFSA** (and Minnesota Office of Higher Education state aid review, including Minnesota’s tuition-free **North Star Promise** scholarship programme for qualifying income-eligible Minnesota residents, Federal Pell Grants, and **$500,000+ in annual Minneapolis College Foundation scholarships**), while Minnesota high-school students can earn tuition-free college credit early via **Postsecondary Enrollment Options (PSEO)**.\n\nThis overview provides general educational information, not financial advice — verify current per-credit Minnesota State tuition, differential lab fees, and state grant eligibility directly on minneapolis.edu.',
        sourceUrls: [
          'https://minneapolis.edu/about-minneapolis-college',
          'https://minneapolis.edu/admissions',
        ],
      },
      {
        headingEn: 'International F-1 students: document packet, English placement & Form I-20 rules',
        audience: 'international',
        bodyEn:
          'Non-US citizens seeking **F-1 student status** select the **International Student** admissions track on **minneapolis.edu/admissions**, submitting secondary/college academic records, English language proficiency documentation (**TOEFL iBT**, **IELTS**, or approved placement equivalents), passport copy, and verified financial-support statements covering full-time Twin Cities tuition, health insurance, and living expenses prior to **Form I-20** issuance.\n\nBecause downtown Minneapolis campus housing is non-residential (commuter apartments and Twin Cities transit connections serve 1501 Hennepin Avenue), budget housing early before your F-1 embassy interview. Rules change frequently — verify active SEVP F-1 regulations on minneapolis.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://minneapolis.edu/admissions',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Minneapolis College require SAT or ACT scores to apply?',
        answerEn:
          'No — Minneapolis College is an open-enrollment Minnesota State community and technical college; ACT or SAT scores are optional and used only as one way to waive ACCUPLACER course-placement testing alongside high-school GPA (minneapolis.edu/admissions).',
        sourceUrls: ['https://minneapolis.edu/admissions'],
      },
      {
        questionEn: 'Can high-school students take free classes at Minneapolis College?',
        answerEn:
          'Yes — Minneapolis College’s Start College Early / PSEO track allows eligible Minnesota high-school students to earn college credit while still in high school (minneapolis.edu/admissions).',
        sourceUrls: ['https://minneapolis.edu/admissions'],
      },
    ],
    relatedCollegeSlugs: ['minneapolis-college', 'dunwoody-college-of-technology', 'university-of-minnesota-twin-cities'],
    relatedExamSlugs: ['ged', 'accuplacer', 'act', 'sat', 'toefl', 'ielts'],
    relatedGuideSlugs: [
      'dunwoody-college-of-technology-minneapolis-admission-guide',
      'how-to-get-into-university-of-minnesota',
      'suny-erie-community-college-buffalo-admission-guide',
    ],
    sources: [
      {
        url: 'https://minneapolis.edu/about-minneapolis-college',
        label: 'About Minneapolis College — 1501 Hennepin Avenue, 1996 Merger History & Campus Fast Facts',
      },
      {
        url: 'https://minneapolis.edu/academics',
        label: 'Academics — Eight Guided-Pathway Schools at Minneapolis College',
      },
      {
        url: 'https://minneapolis.edu/admissions',
        label: 'Admissions (New, Transfer, International & High School PSEO Students) — Minneapolis College',
      },
      {
        url: 'https://studyinthestates.dhs.gov/students',
        label: 'DHS Study in the States — F-1 & M-1 International Student Rules',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Minneapolis College MCTC admission guide',
      '1501 Hennepin Avenue Loring Park community college',
      'Minnesota State Transfer Pathway Minneapolis College',
      'Study in Minneapolis two-year nursing IT trades',
    ],
  },

  // ─────────────────── 8. USA — Dunwoody College of Technology (Minneapolis, Minnesota) ───────────────────
  {
    slug: 'dunwoody-college-of-technology-minneapolis-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Dunwoody College of Technology Admission Guide',
    descriptionEn:
      'Applying to Dunwoody College of Technology in Minneapolis (dunwoody.edu): 1914 private non-profit technical college at 818 Dunwoody Blvd, 40+ B.Arch., B.S. Engineering, Robotics, Construction, Automotive & Radiologic Tech majors.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & status', value: '818 Dunwoody Boulevard, Minneapolis, MN 55403 — HLC-accredited private, non-profit technical college founded in 1914' },
      { label: 'Credentials offered', value: '40+ Certificate, Associate of Applied Science (A.A.S.) & Bachelor’s majors (Day, Evening & Dunwoody Online)' },
      { label: 'Signature Bachelor’s', value: 'Bachelor of Architecture (B.Arch.), B.S. Civil/Computer/Electrical/Mechanical Engineering, Construction & Facilities Mgmt' },
      { label: 'How to apply', value: 'Direct online application via dunwoody.edu/admission-aid/admissions/ (test-optional ACT/SAT)' },
    ],
    sections: [
      {
        headingEn: 'Since 1914 at 818 Dunwoody Boulevard: Upper Midwest’s private non-profit polytechnic',
        bodyEn:
          'Endowed in **1914** by William and Kate Dunwoody (with technical-education pioneer Dr. Charles Prosser as founding director) at **818 Dunwoody Boulevard, Minneapolis, MN 55403** — directly across from Loring Park and Minneapolis College — **Dunwoody College of Technology** is an **HLC-accredited** (reaccredited 2023), private, **not-for-profit** technical college with more than 200,000 alumni.\n\nDunwoody delivers **more than 40 hands-on Certificate, Associate, and Bachelor’s majors** across **School of Engineering** (Civil, Computer, Electrical, and Mechanical Engineering), **School of Design** (NAAB-track **Bachelor of Architecture**, Interior Architecture, Product Design, Architectural Drafting, and Graphic Design), **Computer Technology** (Cloud Engineering, Cybersecurity, Networking, Web/Database), **Robotics & Electronics**, **Construction Sciences & Building Technology**, **Advanced Manufacturing & Welding**, **Automotive** (including Audi, Mercedes-Benz, MoparCAP, Honda PACT & Toyota T-TEN partnerships), **Health Sciences (Radiologic Technology)**, and **Business Management & Leadership**.',
        sourceUrls: [
          'https://dunwoody.edu/about/about-us/',
          'https://dunwoody.edu/academics/',
          'https://dunwoody.edu/admission-aid/admissions/',
        ],
      },
      {
        headingEn: 'Direct applied admissions, B.S. Engineering math readiness & Radiologic Technology caps',
        bodyEn:
          'First-time, transfer, PSEO, and **Dunwoody Online** candidates apply directly through **dunwoody.edu/admission-aid/admissions/** by submitting an official high-school transcript (or **GED**) and any prior college/technical-college transcripts. While **ACT** and **SAT** scores are optional for general admission, submitting qualifying math scores or college algebra/calculus credits can accelerate placement into four-year **School of Engineering** and **Bachelor of Architecture** cohorts.\n\nApplicants targeting **A.A.S. Radiologic Technology** or 2+2 bachelor’s completion degrees (such as Construction Management, Industrial Engineering Technology, or online Architecture completion) should check programme-specific prerequisite checklists, background-study disclosures, and professional licensure disclosures on dunwoody.edu.',
        sourceUrls: [
          'https://dunwoody.edu/academics/',
          'https://dunwoody.edu/admission-aid/admissions/',
        ],
      },
      {
        headingEn: 'US domestic students: FAFSA, Pathways to Careers (P2C) mentorship & tool/laptop budgeting',
        audience: 'domestic',
        bodyEn:
          'Because Dunwoody is a private non-profit institution rather than a state community college, domestic students combine federal **FAFSA** aid (Pell Grants, Federal Direct Loans, and Work-Study) and Minnesota State Grants with Dunwoody’s institutional donor scholarships — notably the **Pathways to Careers (P2C)** scholarship and industry-mentorship programme, High School Engagement Scholarships, and employer tuition sponsorship.\n\nWhen comparing costs using Dunwoody’s Net Price Calculator, include programme-specific industry toolkits, CAD/engineering laptop specifications, and studio fees alongside base tuition. This is general educational guidance, not financial advice — verify active tuition and scholarship deadlines on dunwoody.edu.',
        sourceUrls: [
          'https://dunwoody.edu/admission-aid/admissions/',
          'https://dunwoody.edu/about/about-us/',
        ],
      },
      {
        headingEn: 'International students: F-1/M-1 SEVP eligibility, English scores & STEM practical labs',
        audience: 'international',
        bodyEn:
          'International applicants apply through the **International Students** admissions track on **dunwoody.edu/admission-aid/admissions/**, providing evaluated secondary/post-secondary transcripts, **TOEFL iBT** or **IELTS** proficiency scores, passport identification, and certified financial support statements.\n\nBefore paying deposits, confirm with Dunwoody’s Designated School Official (DSO) whether your chosen credential issues an academic **F-1 Form I-20** (Associate/Bachelor’s degree tracks) or vocational **M-1 Form I-20** (short technical certificate tracks) and note that 100% **Dunwoody Online** programmes do not sponsor US residence visas. Rules change frequently — verify active SEVP visa terms on dunwoody.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://dunwoody.edu/admission-aid/admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Dunwoody College of Technology a for-profit trade school or a non-profit college?',
        answerEn:
          'Dunwoody College of Technology is a private, not-for-profit technical college founded in 1914 and accredited by the Higher Learning Commission (HLC), awarding Certificates, Associate degrees, and four-year/five-year Bachelor’s degrees in Engineering, Architecture, Computing, and Construction (dunwoody.edu/about/about-us/).',
        sourceUrls: ['https://dunwoody.edu/about/about-us/', 'https://dunwoody.edu/admission-aid/admissions/'],
      },
      {
        questionEn: 'Does Dunwoody offer four-year Engineering and Architecture degrees in Minneapolis?',
        answerEn:
          'Yes — Dunwoody’s School of Engineering offers Bachelor’s degrees in Civil, Computer, Electrical, and Mechanical Engineering, and its School of Design offers an accredited Bachelor of Architecture (B.Arch.) alongside Interior Architecture and Product Design (dunwoody.edu/academics/).',
        sourceUrls: ['https://dunwoody.edu/academics/', 'https://dunwoody.edu/admission-aid/admissions/'],
      },
    ],
    relatedCollegeSlugs: ['dunwoody-college-of-technology', 'minneapolis-college', 'university-of-minnesota-twin-cities'],
    relatedExamSlugs: ['act', 'sat', 'ged', 'toefl', 'ielts'],
    relatedGuideSlugs: [
      'minneapolis-college-admission-guide',
      'how-to-get-into-university-of-minnesota',
      'milwaukee-school-of-engineering-admission-guide',
      'dunwoody-pathways-to-careers-p2c-scholarship-guide',
    ],
    sources: [
      {
        url: 'https://dunwoody.edu/about/about-us/',
        label: 'About Us — The Dunwoody Legacy (Since 1914, Private Not-for-Profit Technical College, 818 Dunwoody Blvd)',
      },
      {
        url: 'https://dunwoody.edu/academics/',
        label: 'Academics — 40+ Majors in Engineering, Design/Architecture, Computing, Robotics, Construction & Automotive',
      },
      {
        url: 'https://dunwoody.edu/admission-aid/admissions/',
        label: 'Admissions, HLC Reaccreditation 2023, P2C Scholarships & Licensure Disclosures — Dunwoody College of Technology',
      },
      {
        url: 'https://studyinthestates.dhs.gov/students',
        label: 'DHS Study in the States — F-1 & M-1 Student Visa Rules',
      },
    ],
    lastVerified: '2026-12-07',
    contentUpdated: '2026-12-13',
    keywords: [
      'Dunwoody College of Technology Minneapolis admission guide',
      'Dunwoody Bachelor of Architecture BS Engineering Minneapolis',
      '818 Dunwoody Boulevard private non-profit technical college',
      'Pathways to Careers P2C scholarship Dunwoody',
    ],
  },

  // ─────────────────── 9. AUSTRALIA & NZ — Griffith College (Gold Coast, Queensland) ───────────────────
  {
    slug: 'griffith-college-gold-coast-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Griffith College (Gold Coast & Brisbane) Admission Guide',
    descriptionEn:
      'Applying to Griffith College on the Gold Coast (griffithcollege.edu.au): TEQSA PRV12078 / CRICOS 01737F AQF Level 5 Higher Education Diplomas (~30-student classes mirroring Year 1 at Griffith University), QTAC vs StudyLink Connect, and Subclass 500 CoE rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Gold Coast & Brisbane sites', value: 'Gold Coast Campus (Level 4, G52 Parklands Drive, Southport QLD 4215) & Brisbane City Campus (333 Ann St, QLD 4000)' },
      { label: 'Regulatory status', value: 'TEQSA-registered Institute of Higher Education (PRV12078; CRICOS 01737F; founded 1997; self-accrediting AQF Level 5 & 6)' },
      { label: 'Pathway portfolio', value: 'Foundation Program, 11 Higher Education Diplomas (AQF Level 5 → Year-2 Griffith University entry), Associate Degree & Masters Qualifying Program' },
      { label: 'Application portals', value: 'QTAC (current Australian Year 12); StudyLink Connect (non-Year-12 domestic); direct international portal / packaged CoE' },
    ],
    sections: [
      {
        headingEn: 'Southport Gold Coast campus & TEQSA-registered Higher Education Diplomas vs VET',
        bodyEn:
          'Opened in **1997** and operating on **Griffith University’s Gold Coast Campus** (**Level 4, International Building G52, Parklands Drive, Southport QLD 4215**) alongside its **Brisbane City Campus** (**Level 5, 333 Ann Street**), **Griffith College** is regulated by **TEQSA (PRV12078; CRICOS Provider 01737F)** as an Institute of Higher Education with self-accrediting authority for **AQF Level 5 Diplomas** across eight fields of education and **AQF Level 6 Associate Degrees** in Business Management.\n\nUnlike TAFE or private VET diplomas, Griffith College’s **11 Higher Education Diplomas** — spanning **Business**, **Criminology and Criminal Justice**, **Design**, **Educational Studies**, **Engineering**, **Health Care**, **Health Sciences**, **Information Technology**, **International Tourism and Hotel Management**, **Science**, and **Social and Psychological Science** — mirror the exact first-year subjects of **Griffith University** bachelor’s degrees in smaller classes capped at roughly **30 students**, supplemented by two dedicated academic-transition modules (**Academic Skills Development** and **Core Maths Skills**).',
        sourceUrls: [
          'https://www.griffithcollege.edu.au/about/college/',
          'https://www.griffithcollege.edu.au/about/contact/',
          'https://www.griffithcollege.edu.au/about/faqs/international-students/',
        ],
      },
      {
        headingEn: 'Foundation, Year-2 Griffith University credit progression & Masters Qualifying Program',
        bodyEn:
          'Secondary-school students who have not yet completed Year 12 equivalence begin in Griffith College’s non-award **Foundation Program**, whereas Year 12 completers who fall slightly short of direct Griffith University ATAR or subject cut-offs enter an **8-month (2-trimester) or 12-month (3-trimester) Higher Education Diploma** and transfer up to **80 credit points (full Year 1)** directly into Year 2 of their packaged Griffith University bachelor’s degree upon meeting progression GPA rules.\n\nAt postgraduate level, international bachelor/diploma holders whose three-year or non-cognate qualification does not yet meet direct Griffith University master’s entry complete the **Masters Qualifying Program (MQP)** before progressing into designated Griffith postgraduate degrees.',
        sourceUrls: [
          'https://www.griffithcollege.edu.au/about/college/',
          'https://www.griffithcollege.edu.au/about/faqs/international-students/',
        ],
      },
      {
        headingEn: 'Australian domestic applicants: QTAC dual-preference packaging vs StudyLink Connect',
        audience: 'domestic',
        bodyEn:
          'Griffith College splits domestic applications across two portals on **griffithcollege.edu.au/how-apply/apply-now/**: **current Australian Year 12 school-leavers** apply through **QTAC** (listing the packaged Diploma + Griffith University Bachelor preference so progression is pre-mapped), whereas **all non-Year-12 domestic applicants** apply directly online free of charge via the **StudyLink Connect Application Portal**.\n\nEligible Australian citizens (and qualifying New Zealand Special Category Visa or humanitarian visa holders) may check **FEE-HELP** statutory tuition-loan availability and Griffith College Domestic or First Nations Scholarships. This is general educational guidance, not financial advice — verify current FEE-HELP rules and domestic tuition schedules on griffithcollege.edu.au.',
        sourceUrls: [
          'https://www.griffithcollege.edu.au/how-apply/apply-now/',
          'https://www.griffithcollege.edu.au/about/college/',
        ],
      },
      {
        headingEn: 'International students: packaged CRICOS 01737F / 00233E CoEs & Subclass 500 rules',
        audience: 'international',
        bodyEn:
          'International candidates apply directly through Griffith College’s online international portal (or an authorised agent) to receive a **packaged Letter of Offer and Confirmation of Enrolment (CoE)** combining their Griffith College pathway (**CRICOS 01737F**) and subsequent Griffith University degree (**CRICOS 00233E**) under a single **Subclass 500 Student Visa** duration.\n\nApplicants satisfy English requirements via **IELTS Academic**, **TOEFL iBT**, **PTE Academic**, or packaged **Griffith English Language Institute (GELI)** study, arrange mandatory **Overseas Student Health Cover (OSHC)**, and complete Australia’s **Genuine Student (GS)** assessment (plus CAAW welfare arrangements if under age 18). Rules change frequently — verify active visa and financial-capacity requirements on immi.homeaffairs.gov.au before paying deposits.',
        sourceUrls: [
          'https://www.griffithcollege.edu.au/about/contact/',
          'https://www.griffithcollege.edu.au/how-apply/apply-now/',
          'https://www.griffithcollege.edu.au/about/faqs/international-students/',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does a Griffith College Diploma differ from a TAFE VET Diploma on the Gold Coast?',
        answerEn:
          'Griffith College is a TEQSA-registered Institute of Higher Education (PRV12078), so its AQF Level 5 Higher Education Diplomas teach the same first-year subjects as a Griffith University bachelor’s degree in ~30-student classes with pre-mapped Year-2 credit transfer, rather than competency-based VET training (griffithcollege.edu.au/about/faqs/international-students/).',
        sourceUrls: [
          'https://www.griffithcollege.edu.au/about/college/',
          'https://www.griffithcollege.edu.au/about/faqs/international-students/',
        ],
      },
      {
        questionEn: 'Should Australian Year 12 students apply to Griffith College via QTAC or StudyLink Connect?',
        answerEn:
          'Current Australian Year 12 students apply through QTAC (packaging the Diploma and target Bachelor preference), while domestic applicants not currently in Year 12 apply directly via the StudyLink Connect Application Portal (griffithcollege.edu.au/how-apply/apply-now/).',
        sourceUrls: ['https://www.griffithcollege.edu.au/how-apply/apply-now/'],
      },
    ],
    relatedCollegeSlugs: ['griffith-college-australia', 'envirotech-education', 'bond-university', 'griffith-university'],
    relatedExamSlugs: ['atar', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedGuideSlugs: [
      'envirotech-education-gold-coast-admission-guide',
      'griffith-university-admission-guide',
      'bond-university-admission-guide',
      'griffith-college-domestic-scholarship-guide',
    ],
    sources: [
      {
        url: 'https://www.griffithcollege.edu.au/about/college/',
        label: 'About Griffith College — Opened 1997, TEQSA PRV12078 Higher Education Registration & Self-Accrediting Authority',
      },
      {
        url: 'https://www.griffithcollege.edu.au/about/contact/',
        label: 'Gold Coast Campus (G52 Parklands Drive, Southport QLD 4215) & CRICOS 01737F Details — Griffith College',
      },
      {
        url: 'https://www.griffithcollege.edu.au/how-apply/apply-now/',
        label: 'How to Apply (QTAC Current Year 12, StudyLink Connect Domestic & International Portal) — Griffith College',
      },
      {
        url: 'https://www.griffithcollege.edu.au/about/faqs/international-students/',
        label: 'International Student FAQs — Higher Education Diplomas vs VET & 30-Student Class Model — Griffith College',
      },
      {
        url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        label: 'Australian Department of Home Affairs — Student Visa (Subclass 500)',
      },
    ],
    lastVerified: '2026-12-07',
    contentUpdated: '2026-12-13',
    keywords: [
      'Griffith College Gold Coast Southport admission guide',
      'Griffith College Diploma to Griffith University Year 2',
      'TEQSA PRV12078 CRICOS 01737F QTAC StudyLink',
      'Study on the Gold Coast Queensland pathway college',
    ],
  },

  // ─────────────────── 10. AUSTRALIA & NZ — Envirotech Education (Gold Coast, Queensland) ───────────────────
  {
    slug: 'envirotech-education-gold-coast-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Envirotech Education Gold Coast Admission Guide',
    descriptionEn:
      'Enrolling at Envirotech Education in Miami on the Gold Coast (envirotech.edu.au): ASQA RTO 31871 & CRICOS 03094J Marine Habitat Conservation, Ecosystem Management, Sustainable Operations & Management Diplomas, GS review, and OSHC rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & registration', value: 'Dive Centre Building, Shed 2/54–56 Paradise Ave, Miami QLD 4220, Gold Coast (ASQA RTO ID 31871; CRICOS 03094J; est. 2008)' },
      { label: 'Environmental VET core', value: 'Certificates III–IV & Diplomas in Marine Habitat Conservation & Restoration, Conservation & Ecosystem Mgmt, and Sustainable Operations' },
      { label: 'Management VET tracks', value: 'Diplomas of Hospitality Management, Event Management, Project Management & Leadership and Management' },
      { label: 'Enrolment workflow', value: 'Separate Domestic & International online portals + Genuine Student (GS) file assessment + VIP placement options' },
    ],
    sections: [
      {
        headingEn: 'Miami Gold Coast coastal campus & ASQA-accredited marine and sustainability VET programmes',
        bodyEn:
          'Founded in **2008** and based at the **Dive Centre Building, Shed 2/54–56 Paradise Avenue, Miami QLD 4220** on Queensland’s Gold Coast, **Envirotech Education** is an Australian Registered Training Organisation regulated by the **Australian Skills Quality Authority (ASQA — RTO ID 31871; CRICOS Provider Code 03094J)**.\n\nEnvirotech specialises in blue-economy and environmental vocational qualifications — **Certificates III and IV and the Diploma of Marine Habitat Conservation and Restoration** (including an Indigenous Sea Country domestic stream), **Certificates III and IV and the Diploma of Conservation and Ecosystem Management**, and the **Diploma of Sustainable Operations** — alongside applied management diplomas in **Hospitality Management**, **Event Management**, **Project Management**, and **Leadership and Management**, supported where applicable by its **Vocational Industry Professional (VIP) Placement** programme.',
        sourceUrls: [
          'https://www.envirotech.edu.au/about-us',
          'https://www.envirotech.edu.au/enrolment-process',
        ],
      },
      {
        headingEn: 'Step-by-step online enrolment, English placement vs IELTS & Unique Student Identifier',
        bodyEn:
          'Every learner enrolling in nationally recognised Australian VET coursework must hold or create a federal **Unique Student Identifier (USI)** so completed units appear on an official Australian VET transcript. On **envirotech.edu.au/enrolment-process**, applicants submit academic transcripts, a CV/resume, and passport or Australian birth/driver identification through dedicated **Domestic** or **International** application forms.\n\nInternational applicants demonstrate English readiness through **IELTS** scores, an accepted prior **Australian Academic Certificate**, or **Envirotech’s internal English Placement Test** (confirming separately that any test used also satisfies Australian Department of Home Affairs Subclass 500 English rules for their passport country).',
        sourceUrls: [
          'https://www.envirotech.edu.au/enrolment-process',
          'https://www.envirotech.edu.au/about-us',
        ],
      },
      {
        headingEn: 'Australian domestic learners: 3-step enrolment, VET Student Loans & Sea Country training',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants follow Envirotech’s three-step domestic workflow (**Online Application → Official Offer Letter & Deposit → Online Orientation from 9:00 AM to 12:00 PM on intake day**), with domestic access extending to Certificate III tracks and Indigenous Marine Habitat training.\n\nBefore paying a deposit, check which specific Diploma qualifications currently carry federal **VET Student Loan (VSL)** approval or Queensland state skills subsidies, as well as schedule-of-fees and non-tuition dive/fieldwork equipment disclosures on envirotech.edu.au. This is general educational guidance, not financial advice — verify active VSL caps directly on envirotech.edu.au.',
        sourceUrls: [
          'https://www.envirotech.edu.au/about-us',
          'https://www.envirotech.edu.au/enrolment-process',
        ],
      },
      {
        headingEn: 'International students: Genuine Student (GS) file approval, OSHC +2 months & CoE issuance',
        audience: 'international',
        bodyEn:
          'International applicants complete Envirotech’s seven-step ESOS-regulated enrolment sequence: (1) online international application, (2) conditional offer & document upload, (3) **Genuine Student (GS) Assessment Form** review (and interview if requested), (4) unconditional offer & deposit payment, (5) **Confirmation of Enrolment (CoE)** under **CRICOS 03094J** and **Subclass 500 Student Visa** lodgement, (6) Gold Coast arrival notice at least two weeks prior to travel, and (7) course commencement & optional VIP placement.\n\nNote Envirotech’s explicit **Overseas Student Health Cover (OSHC)** rule on **envirotech.edu.au/international-student-services**: before a CoE can be issued, your OSHC policy (via NIB, Medibank, or an approved insurer) must cover **the full course duration plus two additional months**. Envirotech notes that it cannot provide personalised immigration advice — verify active Subclass 500 rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.envirotech.edu.au/enrolment-process',
          'https://www.envirotech.edu.au/international-student-services',
          'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Envirotech Education’s official Australian RTO and CRICOS registration codes?',
        answerEn:
          'Envirotech Education (established 2008 at 54–56 Paradise Avenue, Miami QLD 4220 on the Gold Coast) is registered with ASQA under RTO ID 31871 and CRICOS Provider Code 03094J (envirotech.edu.au/about-us).',
        sourceUrls: ['https://www.envirotech.edu.au/about-us'],
      },
      {
        questionEn: 'How long must Overseas Student Health Cover (OSHC) run before Envirotech issues an international CoE?',
        answerEn:
          'Envirotech requires proof of an approved OSHC policy covering the entire course duration plus an additional two months before issuing a Confirmation of Enrolment (CoE) for Subclass 500 visa filing (envirotech.edu.au/international-student-services).',
        sourceUrls: ['https://www.envirotech.edu.au/international-student-services'],
      },
    ],
    relatedCollegeSlugs: ['envirotech-education', 'griffith-college-australia', 'bond-university', 'tafe-queensland'],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: [
      'griffith-college-gold-coast-admission-guide',
      'bond-university-admission-guide',
      'tafe-queensland-admission-guide',
    ],
    sources: [
      {
        url: 'https://www.envirotech.edu.au/about-us',
        label: 'About Us — Envirotech Education (Est. 2008, Miami QLD 4220 Gold Coast, RTO 31871 & CRICOS 03094J)',
      },
      {
        url: 'https://www.envirotech.edu.au/enrolment-process',
        label: 'Domestic & International Enrolment Process, Genuine Student (GS) Review & VIP Placement — Envirotech Education',
      },
      {
        url: 'https://www.envirotech.edu.au/international-student-services',
        label: 'International Student Services, OSHC (+2 Months CoE Rule) & ESOS Compliance — Envirotech Education',
      },
      {
        url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        label: 'Australian Department of Home Affairs — Student Visa (Subclass 500)',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Envirotech Education Gold Coast admission guide',
      'Marine Habitat Conservation Diploma Gold Coast CRICOS 03094J',
      'RTO 31871 Miami QLD 4220 Sustainable Operations VET',
      'Study environmental conservation Gold Coast Australia',
    ],
  },

  // ─────────────────── 11. EAST & SE ASIA — Chungnam National University (Daejeon, South Korea) ───────────────────
  {
    slug: 'chungnam-national-university-daejeon-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Chungnam National University (CNU Daejeon) Admission Guide',
    descriptionEn:
      'Applying to Chungnam National University in Daejeon (plus.cnu.ac.kr): 1952 flagship national university at 99 Daehak-ro Yuseong-gu, 16+ colleges & Medicine/Vet/Law schools, Susi/CSAT Jeongsi vs TOPIK/English international tracks, and GKS/D-2 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus', value: 'Daedeok Campus, 99 Daehak-ro, Yuseong-gu, Daejeon 34134 (plus Booun Medical Campus in Jung-gu; founded 25 May 1952)' },
      { label: 'Institutional role', value: 'Daejeon-Sejong-Chungnam regional flagship national research university (>190,000 alumni)' },
      { label: 'Academic breadth', value: 'Engineering, Natural Sciences, Medicine, Pharmacy, Vet Medicine, Nursing, Agriculture, Business, Law School, Humanities, Social Sciences & Arts' },
      { label: 'Admissions tracks', value: 'Domestic Susi (Sep) & CSAT Jeongsi (Dec–Jan); International Spring (Mar) & Fall (Sep) + GKS University/Embassy tracks' },
    ],
    sections: [
      {
        headingEn: 'Daejeon’s 1952 flagship national research university adjacent to Daedeok Innopolis',
        bodyEn:
          'Founded on **25 May 1952** and headquartered on its sprawling **Daedeok Campus at 99 Daehak-ro, Yuseong-gu, Daejeon 34134** — bordering KAIST and South Korea’s Daedeok Innopolis national research complex, with clinical teaching anchored at Chungnam National University Hospital in Jung-gu — **Chungnam National University (CNU)** is the flagship national comprehensive university of the Daejeon-Sejong-Chungcheong metropolitan region.\n\nUndergraduate and graduate study spans **Humanities**, **Social Sciences**, **Natural Sciences**, **Economics and Management**, **Engineering**, **Agriculture and Life Sciences**, **Pharmacy**, **Medicine**, **Veterinary Medicine**, **Nursing**, **Bioscience and Biotechnology**, **Human Ecology**, **Arts and Music**, **Education**, **International Studies**, **Integrated National Security**, and **14+ general, professional, and specialised graduate schools** (including CNU’s **Law School**, **Graduate School of Analytical Science and Technology**, **Graduate School of Energy Science and Technology**, and **Graduate School of New Drug Discovery**).',
        sourceUrls: [
          'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
          'https://plus.cnu.ac.kr/html/en/sub01/sub01_0103.html',
          'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
          'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        ],
      },
      {
        headingEn: 'Korean-medium TOPIK requirements, English-designated STEM labs & CNU Korean Language Center',
        bodyEn:
          'Unlike 100% English-medium STEM institutes such as neighbouring KAIST, most undergraduate faculties at CNU teach and assess primarily in **Korean**, requiring foreign-nationality degree entrants to present **TOPIK (Test of Proficiency in Korean)** Level 3 or Level 4+ depending on major (or qualify through CNU’s **International Language Education Center** Korean exam / conditional TOPIK progression rules).\n\nHowever, designated international and graduate research departments — notably inside Engineering, Natural Sciences, Bioscience, Agriculture, Analytical Science, and International Studies — accept **IELTS Academic**, **TOEFL iBT**, or TEPS/TOEIC scores when the supervising professor and department authorize English-track thesis supervision.',
        sourceUrls: [
          'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
          'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        ],
      },
      {
        headingEn: 'Korean domestic applicants: Susi school-record tracks, CSAT Jeongsi & professional Law/Med gates',
        audience: 'domestic',
        bodyEn:
          'Domestic Korean high-school graduates apply via **JinhakApply** across **Early Admission (수시 Susi)** in September (evaluating Student Record Comprehensive, regional talent quotas for Daejeon-Sejong-Chungcheong graduates, and practical/interview tracks) and **Regular Admission (정시 Jeongsi)** in December–January weighted on **CSAT (Suneung)** standard scores.\n\nGraduates applying to CNU’s three-year professional **Law School (Juris Doctor)** must sit Korea’s **Legal Education Eligibility Test (LEET)** and submit certified GPA and language scores, while national university tuition remains substantially lower than private Korean universities and pairs with **KOSAF** national income-bracket scholarships. Verify annual Korean recruitment guidelines directly on ipsi.cnu.ac.kr and plus.cnu.ac.kr.',
        sourceUrls: [
          'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
          'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        ],
      },
      {
        headingEn: 'International students: foreign-parentage verification, GKS regional quota & D-2 visa steps',
        audience: 'international',
        bodyEn:
          'Under South Korea’s Higher Education Act, CNU’s **International Student Admission** track (recruiting for **March/Spring** and **September/Fall** semesters via the Office of International Affairs) requires either that **both the applicant and both parents hold foreign citizenship** (verified via apostilled family-relationship and citizenship certificates) OR that the applicant completed their entire 12-year elementary-through-secondary education outside Korea.\n\nAs a regional flagship national university outside Seoul, CNU also participates prominently in the Korean Government’s **Global Korea Scholarship (GKS)** Embassy and Regional University tracks alongside CNU’s own TOPIK/GPA tuition-reduction scholarships. Admitted self-funded students must document statutory Korean **D-2 Student Visa** bank balances and enrol in mandatory **NHIS** health insurance after Alien Registration. This is factual guidance only, not immigration advice — verify active recruitment PDFs on plus.cnu.ac.kr and Korean embassy portals.',
        sourceUrls: [
          'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
          'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is Chungnam National University located in Daejeon?',
        answerEn:
          'CNU’s main Daedeok Campus sits at 99 Daehak-ro, Yuseong-gu, Daejeon 34134 — adjacent to KAIST and Daedeok Innopolis — complemented by its medical complex in Jung-gu, Daejeon (plus.cnu.ac.kr/html/en/sub04/sub04_0401.html).',
        sourceUrls: ['https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html'],
      },
      {
        questionEn: 'Do international undergraduates at CNU need TOPIK or IELTS?',
        answerEn:
          'Most CNU undergraduate majors teach in Korean and require TOPIK (commonly Level 3–4+ or CNU Korean Language Center equivalence), whereas designated English-medium international or graduate STEM research tracks accept IELTS Academic or TOEFL iBT; verify your exact department table in the active CNU International Admission Guideline.',
        sourceUrls: ['https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html', 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html'],
      },
    ],
    relatedCollegeSlugs: ['chungnam-national-university', 'hanbat-national-university', 'kaist'],
    relatedExamSlugs: ['csat-suneung', 'topik', 'ielts', 'toefl'],
    relatedGuideSlugs: [
      'hanbat-national-university-daejeon-admission-guide',
      'kaist-admission-guide',
      'kyungpook-national-university-admission-guide',
    ],
    sources: [
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0101.html',
        label: 'About Chungnam National University (Founded 1952) — Daejeon-Sejong-Chungnam Hub National University',
      },
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub01/sub01_0103.html',
        label: 'History of Chungnam National University (May 25, 1952 Establishment & 1970 Daedeok Campus Relocation)',
      },
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub02/sub02_0201.html',
        label: 'Undergraduate Colleges & Schools Directory — Chungnam National University',
      },
      {
        url: 'https://plus.cnu.ac.kr/html/en/sub04/sub04_0401.html',
        label: '14 Graduate Schools, Law School & 99 Daehak-ro Yuseong-gu Daejeon Address — Chungnam National University',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Chungnam National University CNU Daejeon admission guide',
      'CNU Daedeok Yuseong-gu Daejeon international admission TOPIK',
      'Study at national university in Daejeon South Korea GKS',
      'Chungnam National University Engineering Medicine Law',
    ],
  },

  // ─────────────────── 12. EAST & SE ASIA — Hanbat National University (Daejeon, South Korea) ───────────────────
  {
    slug: 'hanbat-national-university-daejeon-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Hanbat National University (Daejeon) Admission Guide',
    descriptionEn:
      'Applying to Hanbat National University in Daejeon (hanbat.ac.kr): 1927 industry-academia national university across Yuseong Deokmyeong, Daedeok Techno & Sejong Common campuses, Engineering/IT/Design colleges, Susi/CSAT, and D-2 TOPIK rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses', value: 'Yuseong Deokmyeong HQ (125 Dongseo-daero, Daejeon), Daedeok Techno Campus (75 Techno 1-ro, Daejeon) & Sejong Common Campus (opened Sep 2024)' },
      { label: 'Founded & focus', value: 'Founded 20 May 1927; public national university specialising in industry-academia cooperation (2,700+ partner companies)' },
      { label: 'Undergraduate colleges', value: 'Engineering, Information Technology, Construction/Environment & Design, Humanities & Social Sciences, Economics & Business, Nomad & Convergence/Undeclared' },
      { label: 'Application channels', value: 'Domestic Susi (Sep) & CSAT Jeongsi (Dec–Jan); International Spring (Mar) & Fall (Sep) intakes via hanbat.ac.kr' },
    ],
    sections: [
      {
        headingEn: '1927 engineering origins & three Daejeon-Sejong campuses built around industry cooperation',
        bodyEn:
          'Established on **20 May 1927** as Hongseong Public Industrial Training School (moving to Daejeon in 1935, opening its **Yuseong Deokmyeong Main Campus at 125 Dongseo-daero, Yuseong-gu, Daejeon 34158** in 1998, and adding the **Sejong Common Campus** for AI/ICT in September 2024 alongside its **Daedeok Industrial-Academic Convergence Campus at 75 Techno 1-ro, Yuseong-gu**), **Hanbat National University (HBNU)** is a public national four-year university focused on applied engineering, field internships (pioneered nationwide in 1984), and technology commercialisation across 2,777+ partner enterprises.\n\nDegree programmes sit across the **College of Engineering**, **College of Information Technology**, **College of Construction, Environment and Design**, **College of Economics and Business Administration**, **College of Humanities and Social Sciences**, **Nomad College**, the **College of Convergence and Undeclared Majors** (launched September 2024 for autonomous major selection), and four **Graduate Schools**.',
        sourceUrls: [
          'https://www.hanbat.ac.kr/eng/index.do',
          'https://www.hanbat.ac.kr/eng/sub01_03.do',
          'https://www.hanbat.ac.kr/eng/sub01_04.do',
          'https://www.hanbat.ac.kr/eng/sub03_01.do',
        ],
      },
      {
        headingEn: 'Undeclared-major convergence entry, Korean TOPIK tracks & graduate STEM research supervision',
        bodyEn:
          'Under Hanbat’s **Vision 2027/2030** curriculum reforms, incoming undergraduates can either enter a specialised engineering, IT, design, or business department directly or enrol through the **College of Convergence and Undeclared Majors** to explore foundational AI+X and problem-based learning (PBL) coursework before declaring a major.\n\nBecause undergraduate lectures are delivered primarily in **Korean**, international bachelor’s entrants present **TOPIK** certification (typically Level 3+ or progression from Hanbat’s Korean language courses), whereas graduate Master’s and PhD applicants entering Engineering or Information Technology laboratories may apply with **TOPIK** or faculty-approved **IELTS / TOEFL iBT** proficiency depending on lab supervision language.',
        sourceUrls: [
          'https://www.hanbat.ac.kr/eng/sub01_03.do',
          'https://www.hanbat.ac.kr/eng/sub03_01.do',
        ],
      },
      {
        headingEn: 'Korean domestic applicants: Susi high-school tracks, CSAT Jeongsi & adult/contract departments',
        audience: 'domestic',
        bodyEn:
          'Domestic students compete in **Early Admission (수시 Susi)** each September (which recorded an 8.36:1 competition ratio for the 2027 academic year cycle across school-record and regional tracks) or **Regular Admission (정시 Jeongsi)** using **CSAT (Suneung)** scores, while working professionals and regional technicians can access Hanbat’s **8 dedicated adult-learner departments** and **9 industry-contract departments**.\n\nAs a national university funded by Korea’s Ministry of Education, Hanbat charges regulated public Korean tuition eligible for **KOSAF** national grants. Verify exact annual recruitment quotas and practical Design assessments on hanbat.ac.kr.',
        sourceUrls: [
          'https://www.hanbat.ac.kr/eng/index.do',
          'https://www.hanbat.ac.kr/eng/sub01_03.do',
        ],
      },
      {
        headingEn: 'International students: foreign-nationality documents, dormitory planning & D-2 visa rules',
        audience: 'international',
        bodyEn:
          'Foreign-nationality applicants submit apostilled (or Korean-embassy legalised) secondary/university diplomas and transcripts, family-registry proof confirming non-Korean parentage under Korean Higher Education Act rules, language certificates, and bank-balance statements ahead of the **March (Spring)** or **September (Fall)** intake windows.\n\nConfirm whether your classes are scheduled at the **Yuseong Deokmyeong**, **Daedeok Techno**, or **Sejong** campus before booking on-campus dormitory rooms, and complete **Certificate of Admission** steps for a Korean **D-2 Student Visa** (or D-4-1 visa for pre-degree Korean language training). Rules change frequently — verify active international guidelines on hanbat.ac.kr and Korean diplomatic portals.',
        sourceUrls: [
          'https://www.hanbat.ac.kr/eng/index.do',
          'https://www.hanbat.ac.kr/eng/sub01_03.do',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Hanbat National University differ from KAIST and Chungnam National University in Daejeon?',
        answerEn:
          'While KAIST is an English-medium STEM research institute and CNU is Daejeon’s comprehensive national flagship (including Medicine and Law), Hanbat National University (founded 1927) is a public national university specialising in applied engineering, IT, design, and industry-academia cooperative education across 2,700+ partner firms (hanbat.ac.kr/eng/sub01_03.do).',
        sourceUrls: ['https://www.hanbat.ac.kr/eng/sub01_03.do', 'https://www.hanbat.ac.kr/eng/sub01_04.do'],
      },
      {
        questionEn: 'Which campuses does Hanbat National University operate?',
        answerEn:
          'Hanbat operates its main Yuseong Deokmyeong Campus (125 Dongseo-daero, Yuseong-gu, Daejeon), its Daedeok Industrial-Academic Convergence Campus (75 Techno 1-ro, Yuseong-gu, Daejeon), and its AI/ICT Sejong Common Campus opened in September 2024 (hanbat.ac.kr/eng/sub01_03.do).',
        sourceUrls: ['https://www.hanbat.ac.kr/eng/sub01_03.do', 'https://www.hanbat.ac.kr/eng/sub01_04.do'],
      },
    ],
    relatedCollegeSlugs: ['hanbat-national-university', 'chungnam-national-university', 'kaist'],
    relatedExamSlugs: ['csat-suneung', 'topik', 'ielts', 'toefl'],
    relatedGuideSlugs: [
      'chungnam-national-university-daejeon-admission-guide',
      'kaist-admission-guide',
      'scholarships-for-international-students-in-south-korea',
    ],
    sources: [
      {
        url: 'https://www.hanbat.ac.kr/eng/index.do',
        label: 'Hanbat National University — Colleges, 2027 Early Admission News & International Portal',
      },
      {
        url: 'https://www.hanbat.ac.kr/eng/sub01_03.do',
        label: 'Vision 2027/2030, Multi-Campus Identity & 2,777 Partner-Company Ecosystem — Hanbat National University',
      },
      {
        url: 'https://www.hanbat.ac.kr/eng/sub01_04.do',
        label: 'History of Hanbat National University (Founded May 20, 1927; Yuseong HQ 1998; Sejong Campus 2024)',
      },
      {
        url: 'https://www.hanbat.ac.kr/eng/sub03_01.do',
        label: 'Undergraduate & Graduate Colleges Directory — Hanbat National University',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Hanbat National University HBNU Daejeon admission guide',
      'Yuseong Deokmyeong Daedeok Sejong campus Hanbat',
      'Public engineering IT university Daejeon South Korea',
      'Hanbat National University international admission TOPIK',
    ],
  },

  // ─────────────────── 13. RUSSIA & CIS — NNSTU named after R.E. Alekseev (Nizhny Novgorod, Russia) ───────────────────
  {
    slug: 'nnstu-alekseev-nizhny-novgorod-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'NNSTU R.E. Alekseev Technical University Admission Guide',
    descriptionEn:
      'Applying to Nizhny Novgorod State Technical University named after R.E. Alekseev (nntu.ru): 1917 polytechnic at 24 Minin St., Nuclear (Mitenkov), Radioelectronics/IT, Transport & Power institutes, EGE/Gosuslugi, and Podfak/Quota steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Headquarters & founded', value: '24 Minin Street, Nizhny Novgorod 603155 (founded 1 October 1917 under Ministry of Science & Higher Education of Russia)' },
      { label: 'Constituent institutes', value: 'Nuclear Energy & Tech Physics (M.F. Mitenkov), Radioelectronics & IT (IRIT), Transport Systems, Machinery, Electric Power, Physico-Chemical & Economics' },
      { label: 'Degree cycles', value: '4-year Bakalavriat, 5–5.5-year engineering Spetsialitet, 2-year Magistratura, Aspirantura & Pre-University Preparatory Faculty' },
      { label: 'Application portals', value: 'Gosuslugi & nntu.ru (domestic/contract); Rossotrudnichestvo state quota & NNSTU International Education Office (foreign citizens)' },
    ],
    sections: [
      {
        headingEn: '24 Minin Street polytechnic heritage & seven specialised engineering and IT institutes',
        bodyEn:
          'Founded on **1 October 1917** under the **Ministry of Science and Higher Education of the Russian Federation** and headquartered overlooking the Volga at **24 Minin Street, Nizhny Novgorod (603155)**, **Nizhny Novgorod State Technical University named after R.E. Alekseev (NNSTU / NGTU)** honours pioneering hydrofoil designer Rostislav Alekseev and anchors industrial engineering training across the Volga Federal District.\n\nPer NNSTU’s statutory Federal Law **273-FZ** disclosures (**nntu.ru/sveden/struct/**), teaching and research are organised across **seven educational-scientific institutes** plus the **Avtozavod Higher School of Management and Technologies**: **Nuclear Energy and Technical Physics named after Academician M.F. Mitenkov**, **Radioelectronics and Information Technologies (IRIT)**, **Transport Systems (ITS — automotive, shipbuilding & aerospace/hydrofoil systems)**, **Industrial Machinery Technologies (IPTM)**, **Electric Power Engineering (INEL)**, **Physico-Chemical Technologies and Materials Science**, and **Economics and Management (INEU)**.',
        sourceUrls: [
          'https://www.nntu.ru/sveden/common',
          'https://www.nntu.ru/sveden/struct/',
        ],
      },
      {
        headingEn: 'Bakalavriat vs 5.5-year Spetsialitet tracks, technical Russian & civil FGOS verification',
        bodyEn:
          'NNSTU awards both four-year **Bakalavriat** degrees and five-to-five-and-a-half-year single-tier **Engineering Spetsialitet** qualifications (particularly in nuclear power installations, shipbuilding/hydrofoil design, transport vehicles, radio-electronic systems, and information security), followed by two-year **Magistratura** and **Aspirantura** doctoral cohorts commencing each **1 September** on a six-day academic timetable.\n\nBecause core engineering lectures, laboratory safety briefings, and industrial practicums take place in **Russian**, international entrants without **TORFL** proficiency enrol first in NNSTU’s **Faculty of Pre-University Training / International Preparatory track (Podfak)** covering technical Russian, Mathematics, Physics, and Informatics. Foreign applicants must also confirm with NNSTU’s **Department of International Education and Cooperation** which civil **FGOS** programme codes are open to foreign citizens versus restricted industrial tracks.',
        sourceUrls: [
          'https://www.nntu.ru/sveden/common',
          'https://www.nntu.ru/sveden/struct/',
          'https://www.nntu.ru/sveden/inter/',
        ],
      },
      {
        headingEn: 'Russian domestic applicants: Gosuslugi, EGE Mathematics/Physics & targeted industrial seats',
        audience: 'domestic',
        bodyEn:
          'Russian Federation citizens file applications online through the federal **Gosuslugi ("Postupay v VUZ Onlayn")** super-service or in person at 24 Minin Street using **Unified State Exam (EGE)** scores in **Russian Language**, **Profile Mathematics**, and an elective STEM subject (**Physics**, **Informatics**, or **Chemistry**), while vocational college (**SPO**) graduates may sit NNSTU’s internal profile examinations.\n\nAlongside general federal budget seats, NNSTU’s practicum registry documents extensive **targeted-training (tselevoe obuchenie)** partnerships with major engineering employers including **OKBM Afrikantov / Rosatom enterprises**, **GAZ Group**, and **Alekseev Hydrofoil / Lazurit shipbuilding design bureaus**. Verify annual minimum EGE subject cut-offs and August consent deadlines directly on nntu.ru.',
        sourceUrls: [
          'https://www.nntu.ru/sveden/common',
          'https://www.nntu.ru/sveden/struct/',
        ],
      },
      {
        headingEn: 'International students: Rossotrudnichestvo quota vs contract entry & MVD visa rules',
        audience: 'international',
        bodyEn:
          'International candidates (including joint-programme cohorts with partner universities across China, Belarus, Uzbekistan, and Asia/CIS documented on **nntu.ru/sveden/inter/**) apply through two channels: (1) tuition-free **Russian Government Scholarship Quota** selection administered by **Rossotrudnichestvo**, or (2) **direct fee-paying contract admission** via NNSTU’s international office (nntu@nntu.ru) by sitting NNSTU’s entrance tests in Mathematics and Physics/Informatics (plus Russian).\n\nPrepare apostilled or consular-legalised secondary/bachelor certificates with notarised Russian translations (and **Glavexcenter** credential recognition where required), medical insurance, and **MVD** student-visa invitation paperwork well before September arrival. Rules change frequently — verify active admissions and migration procedures on nntu.ru and official Russian diplomatic portals.',
        sourceUrls: [
          'https://www.nntu.ru/sveden/common',
          'https://www.nntu.ru/sveden/inter/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is NNSTU named after R.E. Alekseev located in Nizhny Novgorod?',
        answerEn:
          'NNSTU’s main administration and historic campus complex sit at 24 Minin Street (and 28 Minin Street institutes), Nizhny Novgorod 603155, supplemented by its Avtozavod Higher School at 68 Leskov Street and Gagarin Avenue student campus (nntu.ru/sveden/common, nntu.ru/sveden/struct/).',
        sourceUrls: ['https://www.nntu.ru/sveden/common', 'https://www.nntu.ru/sveden/struct/'],
      },
      {
        questionEn: 'Can non-Russian speakers study engineering at NNSTU?',
        answerEn:
          'Yes, via pre-university preparation — because NNSTU’s core Bakalavriat and Spetsialitet engineering tracks are taught in Russian, non-Russian-speaking international entrants first complete a one-year technical Russian, Mathematics, and Physics preparatory programme before entering Year 1.',
        sourceUrls: ['https://www.nntu.ru/sveden/struct/', 'https://www.nntu.ru/sveden/inter/'],
      },
    ],
    relatedCollegeSlugs: ['nnstu-alekseev', 'minin-university', 'privolzhsky-research-medical-university'],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedGuideSlugs: [
      'minin-university-nizhny-novgorod-admission-guide',
      'privolzhsky-research-medical-university-admission-guide',
      'knrtu-kai-kazan-admission-guide',
    ],
    sources: [
      {
        url: 'https://www.nntu.ru/sveden/common',
        label: 'Federal 273-FZ Basic Disclosures (Founded 01.10.1917, 24 Minin St., Nizhny Novgorod 603155 & Practicum Partners) — NNSTU',
      },
      {
        url: 'https://www.nntu.ru/sveden/struct/',
        label: 'Organizational Structure: Seven Educational-Scientific Institutes & International Education Office — NNSTU',
      },
      {
        url: 'https://www.nntu.ru/sveden/inter/',
        label: 'International Cooperation & Joint Educational Agreements Registry — NNSTU named after R.E. Alekseev',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'NNSTU Alekseev Nizhny Novgorod admission guide',
      'Nizhny Novgorod State Technical University 24 Minin Street',
      'Mitenkov nuclear IRIT IT engineering Nizhny Novgorod',
      'Study engineering in Nizhny Novgorod Russia Podfak',
    ],
  },

  // ─────────────────── 14. RUSSIA & CIS — Minin University (Nizhny Novgorod, Russia) ───────────────────
  {
    slug: 'minin-university-nizhny-novgorod-admission-guide',
    category: 'admissions',
    region: 'russia',
    titleEn: 'Minin University (Nizhny Novgorod) Admission Guide',
    descriptionEn:
      'Applying to Minin University in Nizhny Novgorod (mininuniver.ru): 1911 state pedagogical university at 1 Ulyanov St., Education, Psychology, Linguistics, Natural Sciences, Design & IT degrees, EGE/Gosuslugi, and international Russian prep.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & charter', value: '1 Ulyanov Street / Minin Square, Nizhny Novgorod 603005 (founded 1 July 1911 under Ministry of Enlightenment of Russia)' },
      { label: 'Academic scope', value: 'Teacher Education (4-yr & 5-yr dual-profile), Applied Psychology, Linguistics, Natural Sciences/Geography, Design, Management & IT' },
      { label: 'International cohort', value: 'Students from 27+ countries supported by the Institute of International Cooperation and Linguistic Education' },
      { label: 'How to apply', value: 'Gosuslugi / mininuniver.ru (EGE & creative/SPO exams); Rossotrudnichestvo quota or direct contract for foreign citizens' },
    ],
    sections: [
      {
        headingEn: '1911 Minin Square pedagogical flagship training three-quarters of Nizhny Novgorod’s teachers',
        bodyEn:
          'Founded on **1 July 1911** as the Nizhny Novgorod Teachers’ Institute and chartered as a federal state budgetary university under the **Ministry of Enlightenment of the Russian Federation (edu.gov.ru)** at **1 Ulyanov Street (Minin and Pozharsky Square), Nizhny Novgorod 603005**, **Kozma Minin Nizhny Novgorod State Pedagogical University (Minin University)** trains roughly three-quarters of school educators across Nizhny Novgorod Oblast while expanding across non-pedagogical humanities, psychology, design, and IT disciplines.\n\nPer official **mininuniver.ru/sveden/common/** and **sveden/struct/** disclosures, study spans **Pedagogical, Psychological-Pedagogical, and Special (Defectological) Education** (including five-year **dual-subject Bakalavriat** teacher degrees), the **Faculty of Natural Sciences and Geography** (Biology, Chemistry, Geography, and Geo-Ecology, plus network agreements with Russian Academy of Sciences institutes in Nizhny Novgorod), the **Institute of International Cooperation and Linguistic Education** (Foreign Languages, Translation & Russian as a Foreign Language), **Applied Psychology**, **Design and Fine Arts**, **Management**, and **Information Technologies**.',
        sourceUrls: [
          'https://mininuniver.ru/sveden/common/',
          'https://mininuniver.ru/sveden/struct/',
        ],
      },
      {
        headingEn: 'Russian-medium degree regulations, creative/physical trials & preparatory Russian year',
        bodyEn:
          'Under Minin University’s **Language of Instruction Regulations** (**mininuniver.ru/sveden/education/**), accredited Bakalavriat, Magistratura, and Aspirantura curricula are delivered in **Russian** (with foreign-language philology/pedagogy modules taught in English, German, French, or Chinese).\n\nApplicants selecting **Design / Fine Arts** or **Physical Culture** teacher tracks must complete an additional **internal creative drawing/composition exam or physical-fitness trial** alongside academic entrance papers. Foreign entrants who do not yet hold **TORFL** proficiency begin in Minin University’s one-year **Russian as a Foreign Language preparatory course** at the Institute of International Cooperation and Linguistic Education.',
        sourceUrls: [
          'https://mininuniver.ru/sveden/education/',
          'https://mininuniver.ru/sveden/struct/',
        ],
      },
      {
        headingEn: 'Russian domestic applicants: Gosuslugi, EGE Social Studies & regional school targeted contracts',
        audience: 'domestic',
        bodyEn:
          'Russian citizens submit applications via **Gosuslugi** or Minin University’s Admissions Office using **EGE** scores (most teacher-education streams combine **Russian Language** and **Social Studies** with a third subject such as Mathematics, Biology, History, English, or Informatics, while SPO pedagogical-college graduates may sit internal professional exams).\n\nDomestic teacher-education applicants can also compete for **targeted-admission (tselevoe)** federal budget seats sponsored by municipal schools across Nizhny Novgorod (including flagship complexes such as School 800 listed in the practicum registry), carrying guaranteed school placement and post-graduation teaching service commitments. Check active EGE minimums and summer deadlines on mininuniver.ru.',
        sourceUrls: [
          'https://mininuniver.ru/sveden/common/',
          'https://mininuniver.ru/sveden/education/',
        ],
      },
      {
        headingEn: 'International students: 27-country campus community, quota/contract entry & MVD visa rules',
        audience: 'international',
        bodyEn:
          'Minin University hosts international students from **27 countries** (including dual-degree and exchange ties across China, Uzbekistan, Kazakhstan, Belarus, and Armenia documented on **mininuniver.ru/sveden/inter/**). Foreign citizens apply either for tuition-free **Russian Government Quota** seats via Rossotrudnichestvo or directly for fee-paying contract places by passing Minin University’s remote/on-site subject and Russian-language tests.\n\nAdmitted foreign nationals must arrange apostilled or consular-legalised diplomas with notarised Russian translations, mandatory Russian medical insurance, and **MVD** student-visa registration within statutory arrival timelines. This is factual information only, not immigration advice — verify current admission calendars and visa rules on mininuniver.ru and official Russian consulate websites.',
        sourceUrls: [
          'https://mininuniver.ru/sveden/common/',
          'https://mininuniver.ru/sveden/inter/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which federal ministry oversees Minin University in Nizhny Novgorod?',
        answerEn:
          'Minin University (founded 1 July 1911 at 1 Ulyanov Street, Nizhny Novgorod) operates under the Ministry of Enlightenment of the Russian Federation (edu.gov.ru), reflecting its statutory teacher-education mission alongside psychology, linguistics, design, natural sciences, and IT (mininuniver.ru/sveden/common/).',
        sourceUrls: ['https://mininuniver.ru/sveden/common/'],
      },
      {
        questionEn: 'Does Minin University only train schoolteachers?',
        answerEn:
          'No — alongside four-year and five-year dual-profile Pedagogical Education degrees, Minin University educates psychologists, linguists/translators, designers, managers, ecologists, and IT specialists across Bakalavriat, Magistratura, and Aspirantura levels (mininuniver.ru/sveden/common/).',
        sourceUrls: ['https://mininuniver.ru/sveden/common/', 'https://mininuniver.ru/sveden/struct/'],
      },
    ],
    relatedCollegeSlugs: ['minin-university', 'nnstu-alekseev', 'privolzhsky-research-medical-university'],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedGuideSlugs: [
      'nnstu-alekseev-nizhny-novgorod-admission-guide',
      'privolzhsky-research-medical-university-admission-guide',
      'how-to-apply-to-russian-universities',
    ],
    sources: [
      {
        url: 'https://mininuniver.ru/sveden/common/',
        label: 'Federal 273-FZ Basic Disclosures (Founded 01.07.1911, 1 Ulyanov St., Ministry of Enlightenment & 27-Country Cohort) — Minin University',
      },
      {
        url: 'https://mininuniver.ru/sveden/struct/',
        label: 'Faculties, Institute of International Cooperation & Linguistic Education and Academic Chairs — Minin University',
      },
      {
        url: 'https://mininuniver.ru/sveden/education/',
        label: 'Educational Programmes & Language of Education Regulations — Minin University',
      },
      {
        url: 'https://mininuniver.ru/sveden/inter/',
        label: 'International University Partnerships Registry — Minin University',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'Minin University Nizhny Novgorod admission guide',
      'Kozma Minin State Pedagogical University 1 Ulyanov Street',
      'Teacher education psychology linguistics Nizhny Novgorod',
      'Study Russian language pedagogy Nizhny Novgorod Russia',
    ],
  },

  // ─────────────────── 15. INDIA — IIHMR University (Jaipur, Rajasthan) ───────────────────
  {
    slug: 'iihmr-university-jaipur-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIHMR University Jaipur Admission Guide',
    descriptionEn:
      'Applying to IIHMR University in Jaipur (iihmr.edu.in): postgraduate health-systems university under Rajasthan Act No. 3 of 2014, MBA Hospital/Pharma/Healthcare Analytics & Johns Hopkins cooperative MPH, CAT/XAT/CMAT/MAT/GMAT or IIHMRU-MAT + GD-PI.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & statutory Act', value: '1, Prabhu Dayal Marg, near Sanganer Airport, Jaipur 302029 (1984 institute origins; IIHMR University, Jaipur Act, 2014 — Act No. 3 of 2014)' },
      { label: 'Five constituent schools', value: 'Institute of Health Mgmt Research, Pharmaceutical Mgmt, SD Gupta Public Health, Digital Health & ML Mehta Development Studies' },
      { label: 'Flagship PG degrees', value: 'MBA (Hospital & Health Mgmt — 180 seats, Pharma Mgmt, Healthcare Analytics, Development/CSR-ESG), MPH (incl. Johns Hopkins cooperative MPH) & PhD' },
      { label: 'Selection workflow', value: '50% graduation (45% reserved) + CAT/XAT/CMAT/MAT/NMAT/ATMA/GMAT or IIHMRU-MAT + Group Discussion & Personal Interview (GD-PI)' },
    ],
    sections: [
      {
        headingEn: 'Sanganer Jaipur campus & five postgraduate schools dedicated to healthcare, pharma & public health',
        bodyEn:
          'Tracing its institutional genesis to **5 October 1984** (as the Indian Institute of Health Management Research) and incorporated as a specialised postgraduate research university under the **IIHMR University, Jaipur Act, 2014 (Rajasthan Act No. 3 of 2014)** at **1, Prabhu Dayal Marg, near Sanganer Airport, Jaipur 302029**, **IIHMR University** focuses exclusively on master’s, executive, and doctoral education in health systems, pharmaceuticals, analytics, public health, and sustainable development.\n\nAcademic programmes sit across **five constituent schools**: the **Institute of Health Management Research** (**MBA in Hospital and Health Management**, 180-seat flagship two-year full-time cohort), **School of Pharmaceutical Management** (**MBA in Pharmaceutical Management**), **School of Digital Health** (**MBA in Healthcare Analytics**), **SD Gupta School of Public Health** (**Master of Public Health** plus the cooperative **Master of Public Health offered by Johns Hopkins Bloomberg School of Public Health, USA in cooperation with IIHMR University, Jaipur**), and **ML Mehta School of Development Studies** (Development, Rural, and Executive CSR & ESG Management), alongside **PhD** and Executive MPH/MHA tracks.',
        sourceUrls: [
          'https://iihmr.edu.in/about-us/profile',
          'https://iihmr.edu.in/program/mba-hospital-and-health-management',
        ],
      },
      {
        headingEn: 'National management scores vs IIHMRU-MAT entrance test & mandatory GD-PI selection',
        bodyEn:
          'Unlike engineering-led multi-faculty universities in Jaipur, IIHMR University operates no post-Class-XII undergraduate programmes: every MBA applicant must hold a recognised **three-year or four-year bachelor’s degree** (across medicine/MBBS, dental/BDS, nursing, AYUSH, pharmacy, life sciences, biomedical engineering, commerce, arts, or management) with at least **50% aggregate marks** (**45% for SC/ST/OBC-NCL/PwD** reserved categories; final-year degree students may apply provisionally).\n\nCandidates holding a valid score in **CAT**, **XAT**, **CMAT**, **MAT**, **NMAT**, **ATMA**, or **GMAT Focus** proceed directly to **Group Discussion and Personal Interview (GD-PI)** shortlisting, whereas graduates without a national management scorecard sit IIHMR University’s own online **IIHMRU-MAT** entrance test before GD-PI. Final composite merit weights qualifying academics, entrance score, GD-PI performance, and relevant healthcare/work experience. PhD applicants sit the **IIHMR Research Entrance Test (IRAT)** (with written-test exemption available for valid **UGC NET / JRF** qualifiers) followed by a doctoral research presentation.',
        sourceUrls: [
          'https://iihmr.edu.in/admission/about-admission',
          'https://iihmr.edu.in/about-us/profile',
        ],
      },
      {
        headingEn: 'Indian domestic applicants: round-wise GD-PI windows, scholarships & hostel planning',
        audience: 'domestic',
        bodyEn:
          'IIHMR University conducts **multi-round IIHMRU-MAT and GD-PI cycles** across spring and early summer at **iihmr.edu.in/admission/about-admission**; applying in earlier rounds preserves access to both the 180-seat MBA (Hospital and Health Management) cohort and merit/category tuition scholarships (including tuition support documented for MBBS/BDS/allied-health and high-percentile CAT/XAT/CMAT/MAT entrants).\n\nNote the academic distinction between IIHMR University’s own UGC-recognised **Master of Public Health (MPH)** and the separate **Johns Hopkins Bloomberg School of Public Health cooperative MPH**, which carries distinct eligibility, work-experience, TOEFL/IELTS, and US-linked tuition structures. This is general educational guidance, not financial advice — verify active fee tables, refund policies, and scholarship slabs on iihmr.edu.in.',
        sourceUrls: [
          'https://iihmr.edu.in/admission/about-admission',
          'https://iihmr.edu.in/program/mba-hospital-and-health-management',
        ],
      },
      {
        headingEn: 'International & SAARC/developing-country applicants: Johns Hopkins MPH & Indian S-Visa steps',
        audience: 'international',
        bodyEn:
          'Healthcare professionals and graduates from South Asia, Southeast Asia, Africa, the Middle East, and other regions apply via IIHMR University’s **International Admissions** channel on **iihmr.edu.in** — particularly for the **cooperative Johns Hopkins Bloomberg School of Public Health MPH** (where Jaipur coursework combines with Johns Hopkins instruction) as well as full-time MBA and PhD cohorts.\n\nInternational admittees verify **Association of Indian Universities (AIU)** bachelor’s equivalence where required, English proficiency, and official admission letters for an **Indian Student Visa (S-Visa)** and **e-FRRO** registration upon arrival near Sanganer Airport in Jaipur. Rules change frequently — verify active visa and equivalence regulations on official Indian government portals before travelling.',
        sourceUrls: [
          'https://iihmr.edu.in/about-us/profile',
          'https://iihmr.edu.in/admission/about-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for an MBA at IIHMR University Jaipur without a CAT or CMAT score?',
        answerEn:
          'Yes — graduates who have not taken CAT, XAT, CMAT, MAT, NMAT, ATMA, or GMAT can sit IIHMR University’s own IIHMRU-MAT entrance test and then complete the mandatory Group Discussion and Personal Interview (GD-PI) (iihmr.edu.in/admission/about-admission).',
        sourceUrls: ['https://iihmr.edu.in/admission/about-admission'],
      },
      {
        questionEn: 'Do I need an MBBS or medical degree to study MBA (Hospital and Health Management) at IIHMR Jaipur?',
        answerEn:
          'No — while MBBS, BDS, BAMS, BHMS, BPT, Nursing, and B.Pharm. graduates frequently enrol, eligibility is open to graduates in any recognized discipline meeting the 50% aggregate mark floor (45% for reserved categories) plus entrance test and GD-PI clearance.',
        sourceUrls: [
          'https://iihmr.edu.in/admission/about-admission',
          'https://iihmr.edu.in/program/mba-hospital-and-health-management',
        ],
      },
    ],
    relatedCollegeSlugs: ['iihmr-university-jaipur', 'manipal-university-jaipur', 'mnit-jaipur'],
    relatedExamSlugs: ['cat', 'xat', 'cmat', 'mat', 'gmat', 'ugc-net'],
    relatedGuideSlugs: [
      'manipal-university-jaipur-admission-guide',
      'how-to-get-admission-in-mnit-jaipur',
      'cat-exam-eligibility-and-pattern',
    ],
    sources: [
      {
        url: 'https://iihmr.edu.in/about-us/profile',
        label: 'About IIHMR University Jaipur — 1984 Genesis, Rajasthan Act No. 3 of 2014 & Five Constituent Schools',
      },
      {
        url: 'https://iihmr.edu.in/admission/about-admission',
        label: 'MBA & MPH Admissions, IIHMRU-MAT Entrance Exam & GD-PI Process — IIHMR University Jaipur',
      },
      {
        url: 'https://iihmr.edu.in/program/mba-hospital-and-health-management',
        label: 'MBA (Hospital and Health Management) 180-Seat Programme Overview — IIHMR University Jaipur',
      },
    ],
    lastVerified: '2026-12-07',
    keywords: [
      'IIHMR University Jaipur admission guide',
      'MBA Hospital and Health Management Jaipur IIHMRU-MAT',
      'Johns Hopkins MPH IIHMR University Jaipur admission',
      'MBA Pharmaceutical Management Healthcare Analytics India',
    ],
  },

  // ─────────────────── 16. INDIA — Manipal University Jaipur (Jaipur, Rajasthan) ───────────────────
  {
    slug: 'manipal-university-jaipur-admission-guide',
    category: 'admissions',
    region: 'india',
    titleEn: 'Manipal University Jaipur (MUJ) Admission Guide',
    descriptionEn:
      'Applying to Manipal University Jaipur at Dehmi Kalan (jaipur.manipal.edu): NAAC A+ campus launched in 2011, Manipal MET & JEE Main B.Tech., NATA B.Arch., TAPMI MBA, Law, Allied Health, 2+2 Melbourne/Deakin dual degrees, and NRI/international entry.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & accreditation', value: 'Dehmi Kalan, Jaipur-Ajmer Expressway, Jaipur, Rajasthan (launched 2011; NAAC A+ state private university + UGC-entitled Online degrees)' },
      { label: 'Four faculties', value: 'Science, Technology & Architecture (FoSTA), Management, Commerce & Arts (FoMCA / TAPMI), Law (FoL) & Health Sciences (FoHS — Pharmacy & Allied Health)' },
      { label: 'Primary entrance exams', value: 'Manipal MET (& JEE Main merit where listed) for B.Tech.; NATA for B.Arch.; CAT/XAT/CMAT/MAT/GMAT/MET for MBA; CLAT/merit for Law; GATE/MET for M.Tech.' },
      { label: 'Global 2+2 tracks', value: 'Published 2+2 dual-degree B.Tech. (with Deakin University) and B.Sc. Honours (with University of Melbourne) pathways' },
    ],
    sections: [
      {
        headingEn: 'Dehmi Kalan NAAC A+ campus, four faculties & 2+2 Australian dual-degree options',
        bodyEn:
          'Launched in **2011** along the Jaipur-Ajmer Expressway at **Dehmi Kalan, Jaipur** — and becoming the first university in Rajasthan to achieve **NAAC A+ accreditation** in 2020 (followed by **UGC-recognised Online Degree Programs** in 2021) — **Manipal University Jaipur (MUJ)** is an autonomous Rajasthan state private university within the Manipal Education group (distinct from Manipal Academy of Higher Education in Karnataka and Sikkim Manipal University).\n\nAcademic departments span four faculties documented on **jaipur.manipal.edu/about-muj.php**: **Faculty of Science, Technology and Architecture (FoSTA)** (School of Computer Science & Engineering — CSE, IT, AI & ML, IoT, CCE, Data Science, BCA; School of Engineering; School of Architecture & Design — B.Arch. and B.Des.; School of Physical & Biological Sciences — including **2+2 dual-degree B.Tech. tracks with Deakin University** and **2+2 B.Sc. Honours with University of Melbourne**), **Faculty of Management, Commerce and Arts (FoMCA)** (featuring **TAPMI School of Business**, Hotel Management, Commerce/FinTech, Liberal Arts, Economics, and Journalism & Mass Communication), **Faculty of Law**, and **Faculty of Health Sciences** (School of Pharmaceutical Sciences & School of Allied Health Sciences, including M.Sc. Clinical Psychology).',
        sourceUrls: [
          'https://jaipur.manipal.edu/about-muj.php',
          'https://jaipur.manipal.edu/fomca/department-business-administration.php',
          'https://jaipur.manipal.edu/admissions.php',
        ],
      },
      {
        headingEn: 'Manipal Entrance Test (MET) vs national exam routes (NATA, JEE Main, CAT, CLAT, GATE & CUET)',
        bodyEn:
          'Admission routes at MUJ vary by school on **jaipur.manipal.edu/admissions.php**:\n\nFor **B.Tech.** programmes, the primary route is the **Manipal Entrance Test (MET)** followed by centralised MET rank counselling (alongside direct MUJ merit/JEE Main seats where announced per intake cycle). Five-year **B.Arch.** requires a valid Council of Architecture **NATA** score plus Class XII PCM marks; **TAPMI School of Business / FoMCA MBA** evaluates **CAT**, **XAT**, **CMAT**, **MAT**, **GMAT Focus**, or **MET** scores plus personal interview/GD; **School of Law** considers **CLAT** or Class XII merit; **M.Tech.** considers **GATE** or **MET**; **PhD** shortlists via MUJ’s doctoral test or **UGC NET / CSIR NET**; and non-engineering **BBA, B.Com., B.A. (Hons.), B.Sc. (Hons.), BCA, and B.Des.** programmes admit through MUJ online applications using Class XII aggregate / **CUET UG** / design aptitude criteria.',
        sourceUrls: [
          'https://jaipur.manipal.edu/about-muj.php',
          'https://jaipur.manipal.edu/admissions.php',
          'https://jaipur.manipal.edu/fomca/department-business-administration.php',
        ],
      },
      {
        headingEn: 'Indian domestic applicants: MET vs direct Jaipur portal, refund rules & merit scholarships',
        audience: 'domestic',
        bodyEn:
          'Indian candidates should verify whether their target programme participates in **common Manipal MET counselling** or direct **jaipur.manipal.edu/admissions.php** merit allotment (for instance, high-demand CSE, AI & ML, and Data Science B.Tech. seats fill earliest through MET counselling rounds), and distinguish **full-time Dehmi Kalan campus degrees** from **UGC-entitled Online MUJ degrees**.\n\nMUJ publishes merit and Rajasthan-domicile scholarship schemes (totalling ₹10+ Crore in institutional scholarship allocations) alongside UGC-aligned fee-refund schedules; always check CGPA renewal conditions and separate GHS hostel/mess charges before locking a seat. This guide provides general educational information, not financial advice — verify active fee tables on jaipur.manipal.edu.',
        sourceUrls: [
          'https://jaipur.manipal.edu/about-muj.php',
          'https://jaipur.manipal.edu/admissions.php',
        ],
      },
      {
        headingEn: 'International, NRI & OCI/PIO applicants: foreign-category equivalence & S-Visa steps',
        audience: 'international',
        bodyEn:
          'Foreign nationals, Non-Resident Indians (**NRI** / NRI-sponsored), **PIO**, and **OCI** cardholders apply through MUJ’s dedicated **International Admissions** category (**jaipur.manipal.edu/admission-contact.php**) on the basis of qualifying Grade 12 (A-Levels, IB Diploma, American High School, or overseas board with **AIU equivalence** where required) or undergraduate transcripts, without sitting domestic Indian entrance papers (except where statutory Indian councils such as COA for B.Arch. mandate NATA).\n\nInternational admittees budget USD/foreign-category tuition and residential fees, secure an **Indian Student Visa (S-Visa)** using MUJ’s official admission letter, and complete **e-FRRO** registration in Jaipur within 14 days of arrival. Rules change frequently — verify active international deadlines (such as February/summer cut-offs published per course) on jaipur.manipal.edu.',
        sourceUrls: [
          'https://jaipur.manipal.edu/admissions.php',
          'https://jaipur.manipal.edu/admission-contact.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Manipal University Jaipur a branch campus of MAHE Manipal or an independent university?',
        answerEn:
          'Manipal University Jaipur (launched in 2011 at Dehmi Kalan, Jaipur) is an independent Rajasthan state private university accredited NAAC A+, separate from Manipal Academy of Higher Education (Deemed-to-be University in Karnataka) though part of the wider Manipal Education group (jaipur.manipal.edu/about-muj.php).',
        sourceUrls: ['https://jaipur.manipal.edu/about-muj.php'],
      },
      {
        questionEn: 'Which entrance tests are used for B.Tech., B.Arch., and MBA at Manipal University Jaipur?',
        answerEn:
          'B.Tech. primarily uses the Manipal Entrance Test (MET, plus published JEE Main/merit channels), 5-year B.Arch. requires NATA under Council of Architecture rules, and MBA tracks accept CAT, XAT, CMAT, MAT, GMAT Focus, or MET followed by interview assessment (jaipur.manipal.edu/admissions.php).',
        sourceUrls: ['https://jaipur.manipal.edu/about-muj.php', 'https://jaipur.manipal.edu/admissions.php'],
      },
    ],
    relatedCollegeSlugs: ['manipal-university-jaipur', 'iihmr-university-jaipur', 'mnit-jaipur', 'manipal-academy-of-higher-education'],
    relatedExamSlugs: ['manipal-met', 'jee-main', 'nata', 'clat', 'cat', 'xat', 'cmat', 'mat', 'gmat', 'gate', 'cuet-ug', 'ugc-net'],
    relatedGuideSlugs: [
      'iihmr-university-jaipur-admission-guide',
      'how-to-get-admission-in-mnit-jaipur',
      'how-to-get-admission-in-manipal-mahe',
      'manipal-university-jaipur-dr-tma-pai-merit-scholarship-guide',
    ],
    sources: [
      {
        url: 'https://jaipur.manipal.edu/about-muj.php',
        label: 'About Manipal University Jaipur — 2011 Launch, NAAC A+, Four Faculties & 2+2 Dual-Degree Tracks',
      },
      {
        url: 'https://jaipur.manipal.edu/admissions.php',
        label: 'Undergraduate, Postgraduate & PhD Admissions — Manipal University Jaipur',
      },
      {
        url: 'https://jaipur.manipal.edu/fomca/department-business-administration.php',
        label: 'Faculty of Management, Commerce & Arts (FoMCA) and TAPMI School of Business — Manipal University Jaipur',
      },
      {
        url: 'https://jaipur.manipal.edu/admission-contact.php',
        label: 'Indian & International Admission Contacts and Faculties Directory — Manipal University Jaipur',
      },
    ],
    lastVerified: '2026-12-07',
    contentUpdated: '2026-12-13',
    keywords: [
      'Manipal University Jaipur MUJ admission guide',
      'Manipal MET BTech CSE Dehmi Kalan Jaipur',
      'TAPMI School of Business Jaipur MBA NATA BArch MUJ',
      'NAAC A+ private university in Jaipur Rajasthan',
    ],
  },
];
