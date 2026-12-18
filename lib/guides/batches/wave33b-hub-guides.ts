import type { Guide } from '@/lib/guides';

/**
 * Wave 33B — 16 Net-New 1:1 Paired Institutional Admission Guides (3,991 -> 4,007 guides —
 * crossing 4,000+ published guides!) paired with the 16 Wave 33B regional city-hub unlocker
 * colleges across USA (4), East & Southeast Asia (2), and India (10), unlocking 8 city
 * directories (451 -> 459).
 *
 * Every fact, academic unit, fee, requirement, test score, accreditation disclosure, and URL was
 * verified verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional subpages on 2026-12-15.
 */
export const WAVE33B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Stephens College — Columbia, Missouri, USA ─────────────────────────
  {
    slug: 'stephens-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Stephens College (Columbia, MO) Admission Guide',
    descriptionEn:
      'Stephens College Columbia admissions: HLC & ARC-PA accreditation, Block Schedule, Women’s College, all-gender Conservatory, and graduate pathways.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Columbia, Missouri (founded 1833; second-oldest U.S. women’s college, first HEI in Columbia)' },
      { label: 'Accreditations', value: 'Higher Learning Commission (HLC); ARC-PA Accreditation-Continued (PA Studies, next review March 2031); Missouri DESE' },
      { label: 'Academic structure', value: 'Women’s College (35+ subjects on immersive Block Schedule), all-gender Conservatory for Performing Arts & all-gender graduate tracks' },
      { label: 'Application & promise', value: 'Free online application on stephens.edu; Stephens Promise covers 100% of tuition for qualifying families with AGI under USD 75,000' },
    ],
    sections: [
      {
        headingEn: 'Women’s College, all-gender Conservatory, and accredited health & education tracks',
        bodyEn:
          'Founded in **1833** in **Columbia, Missouri**, **Stephens College** is the second-oldest women’s college in the United States and the first institution of higher education established in Columbia. The college delivers bachelor’s and master’s degrees across more than 35 subjects, anchored by an immersive **Block Schedule** (one class, topic, and experience at a time).\n\n- **Women’s College undergraduate majors & minors:** Majors include **Biology**, **Business Administration**, **Content Creation**, **Education**, **English & Creative Writing**, **Equestrian Studies**, **Fashion Apparel Studies**, **Fashion Design & Product Development**, **Graphic Design**, **Health Science**, and **Human Development** (alongside undergraduate minors including **AI Literacy**, **Art History**, **Chemistry**, and **Design Arts**).\n- **All-gender Conservatory for the Performing Arts:** Open to artists of all gender identities across **Acting for Stage & Screen**, **Filmmaking**, **Interdisciplinary Theatre Studies**, **Musical Theatre**, **Theatre Design & Production**, **Theatrical Costume Design & Production**, and the low-residency **MFA in TV & Screenwriting**.\n- **Institutional & programmatic accreditation:** Stephens is accredited by the **Higher Learning Commission (HLC)**; its **Education** and **School Counseling** programmes are accredited by the **Missouri Department of Elementary and Secondary Education (Missouri DESE)**, and its **Master of Physician Assistant Studies** holds **ARC-PA Accreditation-Continued** status (next approximate validation review **March 2031**).',
        sourceUrls: [
          'https://stephens.edu/about-stephens/',
          'https://stephens.edu/academics/',
          'https://stephens.edu/why-stephens/leadership/office-of-academic-affairs/accreditation/',
          'https://stephens.edu/graduate-admissions-aid/',
        ],
      },
      {
        headingEn: 'Undergraduate free application, The Stephens Promise, and graduate admissions',
        bodyEn:
          'Stephens maintains separate entry routes for undergraduate Women’s College/Conservatory candidates and all-gender graduate applicants.\n\n- **Undergraduate application & Stephens Promise:** Prospective undergraduates start a **free online application** on stephens.edu for Women’s College or all-gender Conservatory programmes. Stephens publishes that 100% of students receive scholarships and that **The Stephens Promise** covers 100% of tuition for qualifying families with an Adjusted Gross Income (**AGI**) under **USD 75,000**.\n- **All-gender graduate admissions:** Each of the three graduate degrees — **MFA in TV & Screenwriting** (low-residency), **Master of Education in Counseling** (clinical mental health and school counseling), and **Master of Physician Assistant Studies** — maintains its own application requirements and admissions process.\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active tuition schedules, AGI eligibility criteria, and F-1 visa requirements directly on stephens.edu.',
        sourceUrls: [
          'https://stephens.edu/admissions-aid/',
          'https://stephens.edu/graduate-admissions-aid/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Stephens College’s Conservatory and graduate programmes open to all gender identities?',
        answerEn:
          'Yes. While Stephens College operates its historic undergraduate Women’s College, both the Conservatory for the Performing Arts and its graduate degrees (MFA in TV & Screenwriting, M.Ed. in Counseling, and Master of Physician Assistant Studies) welcome students of all gender identities.',
        sourceUrls: [
          'https://stephens.edu/about-stephens/',
          'https://stephens.edu/graduate-admissions-aid/',
        ],
      },
      {
        questionEn: 'What accreditation does the Stephens College Physician Assistant programme hold?',
        answerEn:
          'Stephens College’s Master of Physician Assistant Studies holds Accreditation-Continued status from ARC-PA (Accreditation Review Commission on Education for the Physician Assistant), with its next approximate validation review scheduled for March 2031.',
        sourceUrls: [
          'https://stephens.edu/why-stephens/leadership/office-of-academic-affairs/accreditation/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['stephens-college'],
    relatedGuideSlugs: [
      'columbia-college-missouri-admission-guide',
      'university-of-missouri-admission-guide',
    ],
    sources: [
      { label: 'Stephens College — About Stephens', url: 'https://stephens.edu/about-stephens/' },
      { label: 'Stephens College — Accreditation (HLC, ARC-PA & Missouri DESE)', url: 'https://stephens.edu/why-stephens/leadership/office-of-academic-affairs/accreditation/' },
      { label: 'Stephens College — Academics & Degree Programmes', url: 'https://stephens.edu/academics/' },
      { label: 'Stephens College — Admissions & Aid', url: 'https://stephens.edu/admissions-aid/' },
      { label: 'Stephens College — Graduate Program Admissions', url: 'https://stephens.edu/graduate-admissions-aid/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Stephens College Columbia Missouri admission guide', 'Stephens College ARC-PA Conservatory Block Schedule'],
  },

  // ── 2. Columbia College (Missouri) — Columbia, Missouri, USA ──────────────
  {
    slug: 'columbia-college-missouri-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Columbia College (Missouri) Admission Guide',
    descriptionEn:
      'Columbia College (Columbia, MO) admissions: HLC-accredited since 1918, three academic schools, nursing accreditations, and 4-week online courses.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Main campus', value: '1001 Rogers Street, Columbia, Missouri 65216 (plus online & nationwide Columbia College Global)' },
      { label: 'Accreditations', value: 'Higher Learning Commission (HLC) continuously since 1918 (next reaffirmation 2032–2033); CCNE (BSN/RN-BSN) & ACEN Continuing w/ Warning (ASN)' },
      { label: 'Three academic schools', value: 'School of Arts and Sciences, Robert W. Plaster School of Business, and School of Public Service (Nursing, Criminal Justice, Education)' },
      { label: 'FAFSA & formats', value: 'FAFSA school code 002456; traditional in-seat, online, and 4-week accelerated Flexible Course Offerings (FCO)' },
    ],
    sections: [
      {
        headingEn: 'Three academic schools and HLC/ACEN/CCNE accreditation in Columbia, Missouri',
        bodyEn:
          'Headquartered at **1001 Rogers Street, Columbia, Missouri 65216**, **Columbia College** pairs a traditional residential Columbia campus with online and nationwide study through **Columbia College Global**, backed by continuous **Higher Learning Commission (HLC)** accreditation since **1918** (with its next HLC reaffirmation scheduled for **2032–2033**).\n\n- **School of Arts and Sciences:** Covers undergraduate liberal arts, natural sciences, humanities, and interdisciplinary degrees.\n- **Robert W. Plaster School of Business:** Delivers associate, bachelor’s, and graduate business and entrepreneurship tracks.\n- **School of Public Service:** Trains students across **nursing** (BSN and online RN-to-BSN accredited by the **Commission on Collegiate Nursing Education [CCNE]**; Associate in Science in Nursing [ASN] currently holding **ACEN Continuing Accreditation with Warning**, remaining accredited while addressing accreditor items), **criminal justice**, and **education**.',
        sourceUrls: [
          'https://www.ccis.edu/about/accreditation/',
          'https://www.ccis.edu/schools/',
          'https://www.ccis.edu/degrees/',
        ],
      },
      {
        headingEn: 'Undergraduate, graduate, transfer, and international application tracks',
        bodyEn:
          'Applicants select their student pathway on **ccis.edu/admissions/apply-for-college/** based on credential level and delivery mode.\n\n- **Flexible study formats & FCO:** Both undergraduate (certificate, associate, bachelor’s) and graduate degrees are offered in-seat in Columbia or 100% online, including **Flexible Course Offerings (FCO)** structured around accelerated **4-week online courses**.\n- **Transfer, international & advising support:** Columbia College publishes dedicated **Transfer** credit-evaluation and **International** student onboarding portals, backed by Student Success Coaches at **Missouri Hall, Room 111** (**success@ccis.edu**) and federal aid filing under FAFSA school code **002456** for eligible U.S. students.\n\nThis guide provides general educational guidance, not U.S. financial or immigration advice — confirm active admission prerequisites, credit-transfer policies, and F-1 documentation directly on ccis.edu.',
        sourceUrls: [
          'https://www.ccis.edu/admissions/apply-for-college/',
          'https://www.ccis.edu/admissions/transfer/',
          'https://www.ccis.edu/about/accreditation/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long has Columbia College (Missouri) held Higher Learning Commission accreditation?',
        answerEn:
          'Columbia College has been accredited by the Higher Learning Commission (HLC) since 1918, with its next HLC reaffirmation of accreditation scheduled for 2032–2033.',
        sourceUrls: ['https://www.ccis.edu/about/accreditation/'],
      },
      {
        questionEn: 'What are Columbia College’s three academic schools?',
        answerEn:
          'Columbia College organises its degrees under the School of Arts and Sciences, the Robert W. Plaster School of Business, and the School of Public Service (covering nursing, criminal justice, and education).',
        sourceUrls: ['https://www.ccis.edu/schools/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['columbia-college-missouri'],
    relatedGuideSlugs: [
      'stephens-college-admission-guide',
      'university-of-missouri-admission-guide',
    ],
    sources: [
      { label: 'Columbia College — Accreditation (HLC, ACEN & CCNE)', url: 'https://www.ccis.edu/about/accreditation/' },
      { label: 'Columbia College — Our Schools', url: 'https://www.ccis.edu/schools/' },
      { label: 'Columbia College — Apply to Columbia College', url: 'https://www.ccis.edu/admissions/apply-for-college/' },
      { label: 'Columbia College — Transfer Credits', url: 'https://www.ccis.edu/admissions/transfer/' },
      { label: 'Columbia College — Degrees & Programs Finder', url: 'https://www.ccis.edu/degrees/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Columbia College Missouri admission guide', 'Columbia College HLC accreditation Plaster School of Business'],
  },

  // ── 3. Roseman University of Health Sciences — Henderson, Nevada, USA ─────
  {
    slug: 'roseman-university-of-health-sciences-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Roseman University of Health Sciences Admission Guide',
    descriptionEn:
      'Roseman University (Henderson, NV) admissions: MD, 3-yr DMD, 3-yr ACPE PharmD (Fall 2027), CCNE ABSN rolling dates, and MBS/MSPS health degrees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & founding', value: 'Founded 1999 in Henderson, NV (11 Sunset Way, Henderson, NV 89014); additional Summerlin (Las Vegas) & South Jordan (UT) campuses' },
      { label: 'Programmatic accreditation', value: 'LCME preliminary (MD), ACPE through June 30, 2032 (PharmD), and CCNE (ABSN nursing)' },
      { label: 'Five health colleges', value: 'Medicine (4-yr MD), Dental Medicine (3-yr DMD), Pharmacy (3-yr PharmD), Nursing (ABSN/MSN/DNP), Graduate Studies (MBS/MSPS)' },
      { label: 'Published 2027 cycles', value: 'Fall 2027 PharmD open through June 1, 2027 (no supplemental fee); rolling ABSN Summer/Fall 2027 & Spring 2028 dates' },
    ],
    sections: [
      {
        headingEn: 'Five health-professions colleges and the Six-Point Mastery Learning Model',
        bodyEn:
          'Founded in **Henderson, Nevada** in **1999** (**11 Sunset Way, Henderson, NV 89014**, with campuses in **Summerlin/Las Vegas, NV** and **South Jordan, Utah**), **Roseman University of Health Sciences** is a private non-profit institution delivering competency-based block curricula under its **Six-Point Mastery Learning Model**.\n\n- **College of Nursing (Henderson & South Jordan):** Offers the **CCNE-accredited Accelerated BSN (ABSN)** completed in under **18 months** (hybrid-online or on-campus, preparing graduates for the **NCLEX-RN** licensure exam), plus **MSN-FNP / DNP-FNP** and **DNP in Nurse Anesthesia (DNPNA)**.\n- **College of Pharmacy (Henderson & South Jordan):** Delivers an **ACPE-accredited** (through **June 30, 2032**) **three-year Accelerated Doctor of Pharmacy (PharmD)** and dual **PharmD/MSPS (3+1)** pathways.\n- **College of Dental Medicine, College of Medicine & Graduate Studies:** Includes a **three-year integrated DMD** (plus **AEODO Orthodontics** and **AEGD** residencies), the **four-year Doctor of Medicine (MD)** at Summerlin Campus holding **LCME preliminary accreditation**, and the **College of Graduate Studies** (**Master of Science in Biomedical Sciences [MBS]** and **Master of Science in Pharmaceutical Sciences [MSPS]**, including Data Science & Health Informatics).',
        sourceUrls: [
          'https://www.roseman.edu/about/',
          'https://www.roseman.edu/academic-programs/',
          'https://www.roseman.edu/academic-programs/college-of-medicine/',
          'https://www.roseman.edu/academic-programs/college-of-dental-medicine/',
          'https://www.roseman.edu/academic-programs/college-of-pharmacy/accreditation-and-guiding-principles/',
          'https://www.roseman.edu/academic-programs/college-of-nursing/',
          'https://www.roseman.edu/academic-programs/college-of-graduate-studies/',
        ],
      },
      {
        headingEn: 'Published Fall 2027 PharmD and rolling ABSN admission timelines',
        bodyEn:
          'Each Roseman college runs its own admission cycle, prerequisite verification, and campus placement.\n\n- **PharmD (Fall 2027 cycle):** Roseman’s College of Pharmacy publishes that the **Fall 2027** Doctor of Pharmacy admission cycle is open and closes **June 1, 2027**, with **no supplemental application fee** required.\n- **ABSN rolling intakes (2027–2028):** The College of Nursing conducts rolling admissions across published windows: **Summer 2027 Hybrid-Online** closes **March 26, 2027**; **Summer 2027 On-Campus** closes **May 28, 2027**; **Fall 2027 Hybrid-Online** runs **April 1 – July 30, 2027**; and **Spring 2028 Hybrid-Online** runs **July 1 – November 1, 2027**.\n- **MD, DMD & Graduate tracks:** Prospective Doctor of Medicine, Doctor of Dental Medicine, and MBS/MSPS applicants review programme-specific prerequisites, campus assignment (Henderson, Summerlin, or South Jordan), and interview schedules directly on each college’s page.\n\nThis guide provides general educational guidance, not U.S. medical licensure, financial, or immigration advice — confirm active cohort cutoffs, prerequisite coursework, and clinical accreditation notices directly on roseman.edu.',
        sourceUrls: [
          'https://www.roseman.edu/academic-programs/college-of-pharmacy/',
          'https://www.roseman.edu/academic-programs/college-of-nursing/',
          'https://www.roseman.edu/academic-programs/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When does the Roseman University Fall 2027 PharmD application close?',
        answerEn:
          'Roseman University’s College of Pharmacy states that the Fall 2027 Doctor of Pharmacy admission cycle closes June 1, 2027, with no supplemental application fee required.',
        sourceUrls: ['https://www.roseman.edu/academic-programs/college-of-pharmacy/'],
      },
      {
        questionEn: 'What accreditation status does Roseman University College of Medicine hold?',
        answerEn:
          'Roseman University College of Medicine (RUCOM, located at the Summerlin Campus in Las Vegas) holds preliminary accreditation from the Liaison Committee on Medical Education (LCME) for its four-year Doctor of Medicine (MD) degree.',
        sourceUrls: [
          'https://www.roseman.edu/academic-programs/college-of-medicine/',
          'https://www.roseman.edu/academic-programs/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['roseman-university-of-health-sciences'],
    relatedGuideSlugs: [
      'college-of-southern-nevada-admission-guide',
      'how-to-apply-to-us-universities-as-an-international-student',
    ],
    sources: [
      { label: 'Roseman University — About Us (Henderson, NV)', url: 'https://www.roseman.edu/about/' },
      { label: 'Roseman University — Health Sciences Programs', url: 'https://www.roseman.edu/academic-programs/' },
      { label: 'Roseman University — College of Medicine', url: 'https://www.roseman.edu/academic-programs/college-of-medicine/' },
      { label: 'Roseman University — College of Dental Medicine', url: 'https://www.roseman.edu/academic-programs/college-of-dental-medicine/' },
      { label: 'Roseman University — College of Pharmacy (Fall 2027)', url: 'https://www.roseman.edu/academic-programs/college-of-pharmacy/' },
      { label: 'Roseman University — College of Nursing (ABSN)', url: 'https://www.roseman.edu/academic-programs/college-of-nursing/' },
      { label: 'Roseman University — College of Graduate Studies', url: 'https://www.roseman.edu/academic-programs/college-of-graduate-studies/' },
      { label: 'Roseman University — ACPE Pharmacy Accreditation', url: 'https://www.roseman.edu/academic-programs/college-of-pharmacy/accreditation-and-guiding-principles/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Roseman University Henderson Nevada admission guide', 'Roseman PharmD ABSN DMD MD admissions'],
  },

  // ── 4. College of Southern Nevada (CSN) — Henderson, Nevada, USA ──────────
  {
    slug: 'college-of-southern-nevada-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'College of Southern Nevada (CSN) Admission Guide',
    descriptionEn:
      'College of Southern Nevada (Henderson) admissions: 6 academic schools, 200+ degrees & certificates, Registrar entry, and I-20 international route.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Henderson & regional campuses', value: 'Henderson Campus (700 College Dr., Henderson, NV 89002), Green Valley Center & Debra March Center + Charleston & North Las Vegas' },
      { label: 'Academic scale', value: '6 academic schools, 2 divisions, 20 departments, 71 programmes, and over 200 degrees & certificates (incl. online paths)' },
      { label: 'Domestic admissions', value: 'Managed via CSN Admissions & Office of the Registrar (Degree-Seeking, Certificate, Transfer, Early College & Limited Entry)' },
      { label: 'International F-1 route', value: 'Dedicated International Students application & International Center for Form I-20 / F-1 student visa applicants' },
    ],
    sections: [
      {
        headingEn: 'Henderson Campus, regional sites, and six academic schools',
        bodyEn:
          'Serving students from all 50 U.S. states and more than 60 countries, the **College of Southern Nevada (CSN)** anchors Southern Nevada public college access across three main campuses — the **Henderson Campus** (**700 College Dr., Henderson, NV 89002**, complemented in Henderson by the **Green Valley Center** and **Debra March Center of Excellence**), the **Charleston Campus** (Las Vegas), and the **North Las Vegas Campus**.\n\n- **Six academic schools (71 programmes, 200+ degrees & certificates):** Organized into the **School of Advanced and Applied Technologies**, **School of Arts and Letters**, **School of Business, Hospitality and Public Services**, **School of Education, Behavioral and Social Sciences**, **School of Health Sciences**, and **School of Science, Engineering, and Mathematics** across 20 departments.\n- **Workforce & transfer alignment:** CSN structures offerings into 11 interest-based Areas of Study (with dozens of online-completion pathways) designed for both direct workforce entry and university transfer.',
        sourceUrls: [
          'https://www.csn.edu/about-us/why-csn',
          'https://www.csn.edu/about-us/campus-locations',
          'https://www.csn.edu/academic-affairs',
        ],
      },
      {
        headingEn: 'Domestic Registrar admissions, Limited Entry health tracks, and F-1 international intake',
        bodyEn:
          'CSN separates domestic open-access registration from competitive health-sciences selection and F-1 international admission.\n\n- **Domestic student categories:** Applicants select the appropriate track on **csn.edu/admissions** — **Degree-Seeking**, **Certificate of Achievement**, **Transferring to CSN**, **Apprenticeship**, **High School and Early College**, **Guest**, or **Returning Student** — supported from onboarding to graduation by the **Office of the Registrar**. Select health-sciences degrees additionally require separate **Limited Entry Admission** review.\n- **International F-1 / Form I-20 applicants:** Students seeking to study at CSN on an **F-1 student visa** and **Form I-20** apply exclusively through CSN’s **International Students** application and **International Center** (CSN explicitly notes that U.S. citizens, permanent residents, and protected-status individuals must not use the international application).\n\nThis guide provides general educational guidance, not U.S. immigration or financial advice — confirm semester deadlines, Limited Entry clinical prerequisites, and F-1 I-20 document checklists directly on csn.edu.',
        sourceUrls: [
          'https://www.csn.edu/admissions',
          'https://www.csn.edu/admissions/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is the College of Southern Nevada Henderson Campus located?',
        answerEn:
          'CSN’s Henderson Campus is located at 700 College Dr., Henderson, NV 89002, alongside Henderson’s Green Valley Center (1560 W. Warm Springs Rd.) and Debra March Center of Excellence (2200 Via Inspirada), as well as main campuses in Las Vegas (Charleston) and North Las Vegas.',
        sourceUrls: ['https://www.csn.edu/about-us/campus-locations'],
      },
      {
        questionEn: 'Should U.S. permanent residents use CSN’s International Students application?',
        answerEn:
          'No. CSN’s International Students page explicitly instructs U.S. citizens, permanent residents, and those with protected status not to use the international F-1/I-20 application and to select a domestic student type instead.',
        sourceUrls: ['https://www.csn.edu/admissions/international-students'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['college-of-southern-nevada'],
    relatedGuideSlugs: [
      'roseman-university-of-health-sciences-admission-guide',
      'how-to-apply-to-us-universities-as-an-international-student',
    ],
    sources: [
      { label: 'CSN — Why CSN?', url: 'https://www.csn.edu/about-us/why-csn' },
      { label: 'CSN — Campus Locations', url: 'https://www.csn.edu/about-us/campus-locations' },
      { label: 'CSN — Academic Affairs & Six Schools', url: 'https://www.csn.edu/academic-affairs' },
      { label: 'CSN — Admissions', url: 'https://www.csn.edu/admissions' },
      { label: 'CSN — International Students (F-1 / I-20)', url: 'https://www.csn.edu/admissions/international-students' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['College of Southern Nevada CSN admission guide', 'CSN Henderson Campus Nevada international F-1'],
  },

  // ── 5. Kyonggi University — Suwon, South Korea ────────────────────────────
  {
    slug: 'kyonggi-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Kyonggi University (Suwon, South Korea) Admission Guide',
    descriptionEn:
      'Kyonggi University Suwon admissions: eight colleges, 80% document + 20% interview screening, Korean-medium UG notice, and published semester KRW tuition.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & roots', value: 'Suwon Campus (154-42 Gwanggyosan-ro, Yeongtong-gu, Suwon) & Seoul Campus; origins in 1947' },
      { label: 'Medium of instruction', value: 'All undergraduate classes are taught in Korean (OIA English, Korean, Chinese & Vietnamese support)' },
      { label: 'Selection weighting', value: '100% total = 80% Document Review (transcripts & self-introduction) + 20% Interview (in-person in Korea / virtual abroad)' },
      { label: 'Published 2025 Sem-1 tuition', value: 'KRW 3,533,000 (Humanities/Social/Business) to KRW 4,522,000 (AI CS & Engineering), incl. KRW 143,000 one-time fee' },
    ],
    sections: [
      {
        headingEn: 'Suwon and Seoul campuses and eight undergraduate academic colleges',
        bodyEn:
          'Tracing its founding history to **1947**, **Kyonggi University (KGU)** operates its main **Suwon Campus** at **154-42 Gwanggyosan-ro, Yeongtong-gu, Suwon-si, Gyeonggi-do** alongside a **Seoul Campus** in Seodaemun-gu.\n\n- **Eight undergraduate colleges:** Organized across the **College of Liberal Arts** (housing the **Division of Teacher Education**), **College of Humanities** (Korean, English, Chinese, History, Library & Information Science, Creative Writing, Early Childhood Education, and Global Languages), **College of Arts and Physical Education** (Fine Arts, Visual/Industrial/Jewelry Design, Sports Science, and Security Management), **College of Social Sciences**, **College of Software and Management** (Business Administration & Software management [Engineering]), **College of Convergence Science**, **College of Creative Engineering** (including the **Division of AI Computer Science & Engineering**), and **College of Tourism and Culture**.\n- **Office of International Affairs (OIA):** KGU’s OIA manages international degree admissions, student support, inbound/outbound exchange, and double-degree partnerships (Suwon inquiries: **oia@kyonggi.ac.kr**).',
        sourceUrls: [
          'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523',
          'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=8516',
          'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7535',
          'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        ],
      },
      {
        headingEn: 'Eight-step international undergraduate sequence, 80/20 screening, and KRW tuition',
        bodyEn:
          'Kyonggi University’s OIA publishes a structured **eight-step** international undergraduate admission workflow for **Spring (March)** and **Fall (September)** intakes, explicitly noting that **all undergraduate classes are taught in Korean**.\n\n- **80% document + 20% interview screening:** Applications open around **October** for Spring entry and **April** for Fall entry. KGU evaluates submitted transcripts and self-introduction letters (**80%**); only document-screening qualifiers advance to the **20% interview** (conducted **face-to-face** with ID and exam card for Korea residents, and **virtually** for overseas applicants). Admitted students then pay tuition, receive the **Standard Admission Certificate**, and proceed with student visa application.\n- **Published Semester 1 (2025 reference) KRW tuition:** Including the one-time **KRW 143,000** entry fee (Tuition Fee I), KGU lists **KRW 3,533,000** for Humanities, Social Sciences & Business Administration (KRW 3,390,000/semester thereafter); **KRW 3,543,000** for Tourism & Culture Humanities; **KRW 4,152,000** for Natural Sciences & Physical Skills; and **KRW 4,522,000** for AI Computer Science & Engineering, Creative Engineering, and Art/Design divisions (subject to annual revision).\n\nThis guide provides general educational guidance, not Korean immigration or financial advice — confirm current semester intake deadlines, Korean-proficiency guidelines, and D-2 visa steps directly on kyonggi.ac.kr.',
        sourceUrls: [
          'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Kyonggi University’s undergraduate courses taught in English or Korean?',
        answerEn:
          'Kyonggi University’s Office of International Affairs explicitly states on its English international undergraduate admission page that all undergraduate classes are taught in Korean.',
        sourceUrls: ['https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539'],
      },
      {
        questionEn: 'How are international undergraduate applicants evaluated at Kyonggi University?',
        answerEn:
          'Selection is weighted 80% on comprehensive document screening (transcripts and self-introduction) and 20% on interview; applicants who do not pass document screening are ineligible for the interview (face-to-face for Korea residents, virtual for overseas applicants).',
        sourceUrls: ['https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kyonggi-university'],
    relatedGuideSlugs: [
      'dongnam-health-university-admission-guide',
      'ajou-university-admission-guide',
      'south-korea-d2-student-visa-guide',
    ],
    sources: [
      { label: 'Kyonggi University — History & College Structure', url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7523' },
      { label: 'Kyonggi University OIA — International Undergraduate Admissions & Tuition', url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7539' },
      { label: 'Kyonggi University — College of Liberal Arts', url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=8516' },
      { label: 'Kyonggi University — About OIA', url: 'https://www.kyonggi.ac.kr/international_kgu/contents.do?key=7535' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kyonggi University Suwon admission guide', 'Kyonggi University international students KRW tuition'],
  },

  // ── 6. Dongnam Health University — Suwon, South Korea ─────────────────────
  {
    slug: 'dongnam-health-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Dongnam Health University (Suwon) Admission Guide',
    descriptionEn:
      'Dongnam Health University Suwon admissions: founded 1973, 4-yr Nursing Bachelor’s, Semi-Bachelor’s health tracks & 9 Bachelor’s major advanced courses.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & founding', value: '50 Cheoncheon-ro 74-gil, Jangan-gu, Suwon-si, Gyeonggi-do; Ministry of Education approval Dec 1973' },
      { label: 'Qualification tiers', value: 'Semi-Bachelor’s (associate) courses, 4-year Nursing Bachelor’s, and 9 Bachelor’s degree major advanced courses' },
      { label: 'Core health departments', value: 'Nursing, Radiological Science, Clinical Lab Science, Physical Therapy, Occupational Therapy, Dental Hygiene/Tech, EMT & Optometry' },
      { label: 'Quality & innovation', value: 'Special College Institutional Evaluation Certification; University Innovation Support Project & P-TECH training centre' },
    ],
    sections: [
      {
        headingEn: 'Health-sciences heritage in Jangan-gu, Suwon and degree structure',
        bodyEn:
          'Approved by Korea’s Ministry of Education on **19 December 1973** as Dongnam Health School (starting with Radiology, Clinical Pathology, and Nutrition) and located at **50 Cheoncheon-ro 74-gil, Jangan-gu, Suwon-si, Gyeonggi-do**, **Dongnam Health University** specialises in clinical allied health, nursing, and early childhood education.\n\n- **Three academic degree levels:** The university structures study into **Semi-Bachelor’s (associate) Courses** (Division of Health Sciences and Division of Social Sciences), a four-year **Bachelor’s Course in Nursing**, and nine **Bachelor’s degree major advanced courses**.\n- **Nine Bachelor’s major advanced tracks:** Covers **Radiological Science**, **Clinical Laboratory Science**, **Physical Therapy**, **Early Childhood Education**, **Dental Hygiene**, **Dental Technology**, **Occupational Therapy** (approved in 2018 with no prior work experience required to apply), **Emergency Medical Technology**, and **Optometry & Vision Science**.',
        sourceUrls: [
          'https://www.dongnam.ac.kr/eng/1946/subview.do',
          'https://www.dongnam.ac.kr/eng/1942/subview.do',
          'https://www.dongnam.ac.kr/eng/1959/subview.do',
          'https://www.dongnam.ac.kr/eng/1965/subview.do',
          'https://www.dongnam.ac.kr/eng/1970/subview.do',
        ],
      },
      {
        headingEn: 'Institutional recognition, clinical training, and admissions verification',
        bodyEn:
          'Dongnam Health University pairs applied clinical curricula with national institutional certifications and industry-linked training.\n\n- **Institutional credentials:** The university’s published history documents **Special College Institutional Evaluation Certification**, selection under Korea’s **University Innovation Support Project** (Types I and III for Degree-After-Employment), designation as a medical-device regulatory affairs (RA) expert educational institution, and a **P-TECH** high-skilled work-learning joint training centre.\n- **Departmental scope & Korean-medium preparation:** Departmental pages emphasize hands-on hospital, rehabilitation, radiological imaging, and emergency first-response practice alongside international exchange and Korean-language programmes. Prospective students should confirm current annual admissions guides, language requirements, and Korean clinical licensing pathways directly through Dongnam Health University’s Admissions office.\n\nThis guide provides general educational guidance, not Korean healthcare licensure or immigration advice — verify active intake dates and eligibility criteria directly on dongnam.ac.kr.',
        sourceUrls: [
          'https://www.dongnam.ac.kr/eng/1942/subview.do',
          'https://www.dongnam.ac.kr/eng/1959/subview.do',
          'https://www.dongnam.ac.kr/eng/1965/subview.do',
          'https://www.dongnam.ac.kr/eng/1970/subview.do',
          'https://www.dongnam.ac.kr/eng/1960/subview.do',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Bachelor’s degree tracks does Dongnam Health University offer in Suwon?',
        answerEn:
          'Dongnam Health University offers a four-year Bachelor’s Course in Nursing alongside nine Bachelor’s degree major advanced courses: Radiological Science, Clinical Laboratory Science, Physical Therapy, Early Childhood Education, Dental Hygiene, Dental Technology, Occupational Therapy, Emergency Medical Technology, and Optometry & Vision Science.',
        sourceUrls: [
          'https://www.dongnam.ac.kr/eng/1959/subview.do',
          'https://www.dongnam.ac.kr/eng/1942/subview.do',
        ],
      },
      {
        questionEn: 'When was Dongnam Health University established?',
        answerEn:
          'Dongnam Health University received Ministry of Education approval to establish Dongnam Health School on 19 December 1973 (welcoming its first freshman class in March 1974) and reorganized as Dongnam Health Specialized College in January 1979.',
        sourceUrls: ['https://www.dongnam.ac.kr/eng/1946/subview.do'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['dongnam-health-university'],
    relatedGuideSlugs: [
      'kyonggi-university-admission-guide',
      'ajou-university-admission-guide',
      'south-korea-d2-student-visa-guide',
    ],
    sources: [
      { label: 'Dongnam Health University — 1970s Founding History', url: 'https://www.dongnam.ac.kr/eng/1946/subview.do' },
      { label: 'Dongnam Health University — 2010s–2020 Milestones', url: 'https://www.dongnam.ac.kr/eng/1942/subview.do' },
      { label: 'Dongnam Health University — Radiological Science', url: 'https://www.dongnam.ac.kr/eng/1959/subview.do' },
      { label: 'Dongnam Health University — Physical Therapy', url: 'https://www.dongnam.ac.kr/eng/1965/subview.do' },
      { label: 'Dongnam Health University — Emergency Medical Technology', url: 'https://www.dongnam.ac.kr/eng/1970/subview.do' },
      { label: 'Dongnam Health University — Early Childhood Education', url: 'https://www.dongnam.ac.kr/eng/1960/subview.do' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Dongnam Health University Suwon admission guide', 'Dongnam Health University Nursing Physical Therapy Korea'],
  },

  // ── 7. Dr. Y.S.R. Horticultural University — Tadepalligudem, Andhra Pradesh ─
  {
    slug: 'dr-ysr-horticultural-university-tadepalligudem-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Dr. Y.S.R. Horticultural University (Dr.YSRHU) Guide',
    descriptionEn:
      'Dr.YSRHU Tadepalligudem admissions: established 2007, B.Sc. (Hons.) Horticulture, M.Sc./Ph.D. (31 seats, ICAR SRF & EWS), and 2-year Diploma.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Headquarters & founding', value: 'Venkataramannagudem, near Tadepalligudem, West Godavari, AP 534101; G.O.Ms.No.134 dated 26 June 2007' },
      { label: 'UG & Diploma', value: 'B.Sc. (Hons.) Horticulture across constituent & affiliated colleges + 2-year Diploma in Horticulture at polytechnics' },
      { label: 'PG & Ph.D. disciplines', value: 'Fruit Science, Vegetable Science, Floriculture & Landscaping, Plantation/Spices/Medicinal Crops & Post Harvest Management' },
      { label: 'Ph.D. seat distribution', value: '31 total seats (18 regular across Venkataramannagudem & Anantharajupeta + 2 EWS, 4 ICAR 30% SRF, 1 INSPIRE, 6 in-service)' },
    ],
    sections: [
      {
        headingEn: 'India’s second dedicated state horticultural university in Tadepalligudem',
        bodyEn:
          'Established by the Government of Andhra Pradesh through **G.O.Ms.No.134 dated 26 June 2007** at **Venkataramannagudem, near Tadepalligudem** in West Godavari District (PIN **534101**), **Dr. Y.S.R. Horticultural University (Dr.YSRHU)** is India’s second dedicated horticultural university, supporting commercial horticulture across fruits, vegetables, spices, and plantation crops.\n\n- **B.Sc. (Hons.) Horticulture campuses:** Delivered across constituent Colleges of Horticulture in the **Andhra University (AU) area** (**Venkataramannagudem**, **Parvathipuram**, and **Chinnalatarapi**) and **Sri Venkateswara University (SVU) area** (**Anantharajupeta** and **Pulivendula**), plus affiliated colleges in C.S. Puram and Markapur.\n- **Two-Year Diploma in Horticulture:** Offered through university Horticulture Polytechnics in both AU (Ramachandrapuram, Nuzvid) and SVU (Madakasira, Kalikiri) areas, governed by published B.Sc. and Diploma Academic Regulations.',
        sourceUrls: [
          'https://drysrhu.ap.gov.in/Profile.html',
          'https://drysrhu.ap.gov.in/CoursesOffered.html',
          'https://drysrhu.ap.gov.in/AcademicRegulations.html',
          'https://drysrhu.ap.gov.in/ContactUs.html',
        ],
      },
      {
        headingEn: 'M.Sc. and Ph.D. Horticulture specialisations, ICAR SRF quota, and helplines',
        bodyEn:
          'Postgraduate and doctoral training is concentrated at the constituent Colleges of Horticulture in **Venkataramannagudem (Tadepalligudem)** and **Anantharajupeta (Annamayya District)**.\n\n- **Five specialised M.Sc. & Ph.D. fields:** **Fruit Science**, **Vegetable Science**, **Floriculture & Landscaping**, **Plantation, Spices, Medicinal & Aromatic Crops**, and **Post Harvest Management**.\n- **Published Ph.D. (Horticulture) seat matrix (31 seats):** Comprises **18 regular seats** (9 at Venkataramannagudem and 9 at Anantharajupeta; 12 stipend + 6 non-stipend) plus **13 additional seats** (**2 EWS**, **4 ICAR 30% SRF quota**, **1 INSPIRE fellow**, and **6 in-service teaching seats** across Dr.YSRHU, ANGRAU MoU, and ICAR-IIHR MoU).\n- **Official admission helplines:** Dr.YSRHU publishes separate administrative contact numbers for UG/Diploma, PG, and Research admissions on **drysrhu.ap.gov.in/ContactUs.html**.\n\nThis guide provides general educational guidance — confirm active academic-year admission notifications, counselling schedules, and seat matrices directly on drysrhu.ap.gov.in.',
        sourceUrls: [
          'https://drysrhu.ap.gov.in/CoursesOffered.html',
          'https://drysrhu.ap.gov.in/ContactUs.html',
          'https://drysrhu.ap.gov.in/Profile.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five specialisations are offered in Ph.D. Horticulture at Dr.YSRHU?',
        answerEn:
          'Dr. Y.S.R. Horticultural University offers M.Sc. and Ph.D. programmes in Fruit Science, Vegetable Science, Floriculture and Landscaping, Plantation, Spices, Medicinal & Aromatic Crops, and Post Harvest Management across Venkataramannagudem and Anantharajupeta.',
        sourceUrls: ['https://drysrhu.ap.gov.in/CoursesOffered.html'],
      },
      {
        questionEn: 'How are the 31 Ph.D. Horticulture seats distributed at Dr.YSRHU?',
        answerEn:
          'The published seat matrix lists 18 regular seats (9 each at Venkataramannagudem and Anantharajupeta, including 12 stipend and 6 non-stipend seats) plus 2 EWS seats, 4 ICAR 30% SRF quota seats, 1 INSPIRE fellow seat, and 6 in-service seats.',
        sourceUrls: ['https://drysrhu.ap.gov.in/CoursesOffered.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['dr-ysr-horticultural-university-tadepalligudem'],
    relatedGuideSlugs: [
      'sasi-institute-of-technology-and-engineering-tadepalligudem-admission-guide',
      'how-to-get-admission-in-nit-andhra-pradesh',
    ],
    sources: [
      { label: 'Dr.YSRHU — University Profile (2007)', url: 'https://drysrhu.ap.gov.in/Profile.html' },
      { label: 'Dr.YSRHU — Courses Offered & Ph.D. Seat Matrix', url: 'https://drysrhu.ap.gov.in/CoursesOffered.html' },
      { label: 'Dr.YSRHU — Academic Regulations', url: 'https://drysrhu.ap.gov.in/AcademicRegulations.html' },
      { label: 'Dr.YSRHU — Contact & Admissions Helplines', url: 'https://drysrhu.ap.gov.in/ContactUs.html' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Dr YSR Horticultural University Tadepalligudem admission', 'DrYSRHU BSc MSc PhD Horticulture seats'],
  },

  // ── 8. Sasi Institute of Technology & Engineering — Tadepalligudem, AP ────
  {
    slug: 'sasi-institute-of-technology-and-engineering-tadepalligudem-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Sasi Institute of Technology (SITE) Tadepalligudem Guide',
    descriptionEn:
      'SASI (SITE) Tadepalligudem admissions: NAAC A+ autonomous JNTUK college (code SASI), 1,581 intake across 25 programmes via AP EAPCET, GATE/PGECET & ICET.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & affiliation', value: 'Near Aerodrome, Tadepalligudem, West Godavari, AP 534101; Autonomous, permanently affiliated to JNTUK' },
      { label: 'Accreditations & scale', value: 'NAAC A+, NBA-accredited programmes, AICTE approved, UGC 2(f) & 12(B), DSIR-SIRO; 25 programmes, 1,581 total intake' },
      { label: 'B.Tech. & Diploma entry', value: 'Counselling code SASI; B.Tech. 70% AP EAPCET Convenor / 30% Management (45% MPC, 40% reserved); Diploma via AP POLYCET' },
      { label: 'M.Tech. & MBA entry', value: 'M.Tech. via GATE or AP PGECET (plus sponsored seats); MBA via AP ICET (70% Convener / 30% Management & NRI; 45% UG)' },
    ],
    sections: [
      {
        headingEn: 'Autonomous JNTUK engineering, computing, and management portfolio (1,581 intake)',
        bodyEn:
          'Located **Near Aerodrome, Tadepalligudem**, West Godavari District, Andhra Pradesh (PIN **534101**), **Sasi Institute of Technology & Engineering (SITE)** is an autonomous **AICTE-approved**, **NAAC A+ accredited**, **UGC 2(f) & 12(B)** recognised institution permanently affiliated to **Jawaharlal Nehru Technological University Kakinada (JNTUK)** with **NBA-accredited** programmes.\n\n- **Five study pathways (25 programmes, 1,581 approved seats):** Encompasses four-year **B.Tech.**, **MBA**, **M.Tech.**, **Research (Ph.D.)**, and **Polytechnic Diploma** programmes.\n- **Published B.Tech. branches (counselling code SASI):** Includes **Computer Science and Engineering (300 seats)**, **ECE (240)**, **CSE – AI & ML (180)**, **Information Technology (120)**, **CSE – Data Science (60)**, **CSE – IoT & Cyber Security incl. Blockchain (60)**, **AI & ML (60)**, **EEE (60)**, plus **Mechanical** and **Civil Engineering**.',
        sourceUrls: [
          'https://www.sasi.ac.in/programs-offered/',
          'https://www.sasi.ac.in/academic-council/',
          'https://www.sasi.ac.in/governing-body/',
        ],
      },
      {
        headingEn: 'AP EAPCET, GATE/AP PGECET, AP ICET, and AP POLYCET admission rules',
        bodyEn:
          'SITE follows Andhra Pradesh state statutory admission quotas and local/non-local regulations across all four entry levels.\n\n- **B.Tech. (70% Convenor / 30% Management):** Convenor Quota (**70%** per branch) requires 10+2 Intermediate (Mathematics, Physics, Chemistry) and **AP EAPCET** rank. Management Quota (**30%**) fills seats either via EAPCET rank or at least **45% aggregate** in MPC (**40%** for reserved categories).\n- **M.Tech. (GATE / AP PGECET & Sponsored):** Requires a B.E./B.Tech. (or UPSC-recognised AMIE/AMIETE) in the relevant discipline plus a valid **GATE** score or **AP PGECET** rank. Supernumerary sponsored seats (up to 2 per specialisation / 5 per department) require at least **two years** of permanent post-degree employment and employer sponsorship forwarded to JNTUK.\n- **MBA & Polytechnic Diploma:** MBA admits bachelor’s graduates (**45% aggregate**) via **AP ICET** (**70%** Convener / **30%** Management & NRI), while Polytechnic Diploma seats fill SSC candidates through **AP POLYCET** conducted by **SBTET Andhra Pradesh**.\n\nThis guide provides general educational guidance — verify active counselling schedules, Category-B notifications, and branch intakes directly on sasi.ac.in and APSCHE portals.',
        sourceUrls: [
          'https://www.sasi.ac.in/admission-procedure/',
          'https://www.sasi.ac.in/programs-offered/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is SASI Tadepalligudem’s AP EAPCET counselling code and quota split?',
        answerEn:
          'SASI’s published counselling code is SASI. In each B.Tech. branch, 70% of seats are filled through AP EAPCET Convenor Quota and 30% through Management Quota (by EAPCET rank or 45% MPC aggregate, 40% for reserved categories).',
        sourceUrls: [
          'https://www.sasi.ac.in/programs-offered/',
          'https://www.sasi.ac.in/admission-procedure/',
        ],
      },
      {
        questionEn: 'Which entrance tests are accepted for M.Tech. and MBA at SITE Tadepalligudem?',
        answerEn:
          'M.Tech. applicants qualify with a valid GATE score or AP PGECET rank (alongside sponsored seats for eligible permanent employees with two years experience), while MBA admissions use AP ICET scores (70% Convener, 30% Management/NRI) with a minimum 45% bachelor’s degree aggregate.',
        sourceUrls: ['https://www.sasi.ac.in/admission-procedure/'],
      },
    ],
    relatedExamSlugs: ['ap-eapcet', 'gate'],
    relatedCollegeSlugs: ['sasi-institute-of-technology-and-engineering-tadepalligudem'],
    relatedGuideSlugs: [
      'dr-ysr-horticultural-university-tadepalligudem-admission-guide',
      'how-to-get-admission-in-nit-andhra-pradesh',
    ],
    sources: [
      { label: 'SITE Tadepalligudem — Programmes Offered & Intake', url: 'https://www.sasi.ac.in/programs-offered/' },
      { label: 'SITE Tadepalligudem — Admission Procedure', url: 'https://www.sasi.ac.in/admission-procedure/' },
      { label: 'SITE Tadepalligudem — Governing Body', url: 'https://www.sasi.ac.in/governing-body/' },
      { label: 'SITE Tadepalligudem — Academic Council', url: 'https://www.sasi.ac.in/academic-council/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['SASI Institute of Technology Tadepalligudem admission', 'SITE Tadepalligudem AP EAPCET code SASI'],
  },

  // ── 9. HNBGU — Srinagar, Uttarakhand ──────────────────────────────────────
  {
    slug: 'hnbgu-srinagar-garhwal-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'HNBGU Srinagar (Garhwal) Admission Guide',
    descriptionEn:
      'HNBGU (Central University) Srinagar, Uttarakhand guide: Birla Main & Chauras campuses on NH 7, 7+ academic schools, and UG, PG & Ph.D. tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'University status & HQ', value: 'Central University headquartered at Srinagar – 246174, District Garhwal, Uttarakhand (NH 7 / former NH-58)' },
      { label: 'Three campuses', value: 'Birla Campus Srinagar (Main Campus & Chauras Campus 4.5 km across the Alaknanda), BGR Campus Pauri & SRT Campus Tehri' },
      { label: 'Core Srinagar schools', value: 'Engineering & Technology, Sciences, Agriculture & Allied Sciences, Earth Sciences, Education, Commerce, Arts & Humanities' },
      { label: 'Official contacts', value: 'H.N.B. Garhwal University, Srinagar 246174 (Phone 01346-252143; registrar.hnbgu@gmail.com)' },
    ],
    sections: [
      {
        headingEn: 'Central University headquarters in Srinagar (Birla Main & Chauras campuses)',
        bodyEn:
          '**Hemvati Nandan Bahuguna Garhwal University (HNBGU)** is a **Central University** headquartered in **Srinagar (PIN 246174), District Garhwal, Uttarakhand**, along **NH 7 (former NH-58)** beside the **Alaknanda River**.\n\n- **Birla Campus layout:** HNBGU’s Srinagar campus is bifurcated across the Alaknanda River into the **Main Campus** on NH 7 and the **Chauras Campus** approximately **4.5 km** away via a concrete bridge, complementing regional campuses at **BGR Campus Pauri** and **SRT Campus Tehri**.\n- **STEM, Agriculture & Engineering Schools in Srinagar:** Houses the **School of Engineering & Technology** (Computer Science & Engineering, Electronics & Communication, Instrumentation, Mechanical, and Information Technology), **School of Sciences** (Chemistry, Physics, Mathematics, Statistics, Home Science, Pharmaceutical Science & Pharmaceutical Chemistry), **School of Agriculture and Allied Sciences** (Forestry & Natural Resources, Horticulture, High Altitude Plant Physiology Research Center [HAPPRC], Rural Technology, and Seed Science & Technology), and **School of Earth Sciences** (Geology, Geography, Remote Sensing & GIS, and Defence & Strategic Studies).',
        sourceUrls: [
          'https://www.hnbgu.ac.in/index.php/srinagar-campus',
        ],
      },
      {
        headingEn: 'Education, Commerce, Humanities schools and Central University admission workflow',
        bodyEn:
          'Alongside its scientific and technical departments, HNBGU Srinagar operates comprehensive teaching schools across education, languages, social sciences, and commerce.\n\n- **Additional Srinagar schools:** Includes the **School of Education** (Education, Physical Education, and Naturopathy & Yoga), **School of Commerce**, **School of Arts, Communication and Languages** (Drawing & Painting, Journalism & Mass Communication, English/Modern European Languages, Folk Performing Arts, Hindi, Library & Information Science, Music, and Sanskrit), and **School of Humanities and Social Sciences** (Anthropology, Economics, History/Archaeology, Philosophy, Political Science, Psychology, and Sociology & Social Work).\n- **Checking current intake cycles:** Because campus-level seat allocations, entrance-test rules, and semester schedules vary across Srinagar, Pauri, and Tehri campuses each cycle, applicants should confirm active UG, PG, and Ph.D. admission bulletins directly on **hnbgu.ac.in**.\n\nThis guide provides general educational guidance — verify active entrance-test requirements, campus allocation rules, and fee circulars directly on hnbgu.ac.in.',
        sourceUrls: [
          'https://www.hnbgu.ac.in/index.php/srinagar-campus',
          'https://www.hnbgu.ac.in/index.php/school/science/chemistry/srinagar/about-department',
          'https://www.hnbgu.ac.in/index.php/school/agriculturescience/forestry/srinagar/about-department',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is HNBGU’s Birla Campus in Srinagar structured?',
        answerEn:
          'HNBGU’s Birla Campus in Srinagar, Uttarakhand is divided by the Alaknanda River into the Main Campus on NH 7 (former NH-58) and the Chauras Campus approximately 4.5 km across the river via a concrete bridge, operating alongside BGR Campus Pauri and SRT Campus Tehri.',
        sourceUrls: ['https://www.hnbgu.ac.in/index.php/srinagar-campus'],
      },
      {
        questionEn: 'Which engineering departments operate under HNBGU Srinagar’s School of Engineering & Technology?',
        answerEn:
          'The Srinagar campus page lists five engineering departments under the School of Engineering & Technology: Computer Science and Engineering, Electronic and Communication Engineering, Instrumentation Engineering, Mechanical Engineering, and Information Technology.',
        sourceUrls: ['https://www.hnbgu.ac.in/index.php/srinagar-campus'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hnbgu-srinagar-garhwal'],
    relatedGuideSlugs: [
      'vcsg-government-medical-college-srinagar-admission-guide',
      'nit-uttarakhand-admission-guide',
    ],
    sources: [
      { label: 'HNBGU — BCC Campus Srinagar (Schools & Departments)', url: 'https://www.hnbgu.ac.in/index.php/srinagar-campus' },
      { label: 'HNBGU — Department of Chemistry (Srinagar: B.Sc., M.Sc. & Ph.D.)', url: 'https://www.hnbgu.ac.in/index.php/school/science/chemistry/srinagar/about-department' },
      { label: 'HNBGU — Department of Forestry & Natural Resources (Srinagar: UG, PG & Ph.D.)', url: 'https://www.hnbgu.ac.in/index.php/school/agriculturescience/forestry/srinagar/about-department' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['HNBGU Srinagar Garhwal admission guide', 'Hemvati Nandan Bahuguna Garhwal University Central University'],
  },

  // ── 10. VCSGGIMS&R — Srinagar, Uttarakhand ────────────────────────────────
  {
    slug: 'vcsg-government-medical-college-srinagar-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'VCSG Govt. Medical College, Srinagar (Garhwal) Guide',
    descriptionEn:
      'VCSGGIMS&R Srinagar, Pauri Garhwal MBBS guide: 150 NMC-regulated seats (22 All India Quota + 128 Uttarakhand State Quota) across 21 medical departments.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & governance', value: 'Srinagar Garhwal, District Pauri Garhwal, Uttarakhand 246174 (Uttarakhand State Government medical college)' },
      { label: 'Published MBBS intake', value: '150 annual MBBS seats — 22 All India Quota (AIQ) + 128 Uttarakhand State Quota' },
      { label: 'Academic departments', value: '21 pre-clinical, para-clinical, and clinical departments from Anatomy & Pathology to General Medicine & Surgery' },
      { label: 'Regulatory disclosures', value: 'NMC Minimum Standard Requirement Regulation (Clause B.1.11) & FMG circular disclosures on vcsgsrinagar.org' },
    ],
    sections: [
      {
        headingEn: 'Uttarakhand Government medical institute and 21 teaching departments',
        bodyEn:
          '**Veer Chandra Singh Garhwali Government Institute of Medical Science and Research (VCSGGIMS&R)** in **Srinagar Garhwal, District Pauri Garhwal, Uttarakhand (PIN 246174)** is a state government medical college and teaching hospital serving the Garhwal hill region under **National Medical Commission (NMC)** norms.\n\n- **Pre-clinical & para-clinical departments (8):** **Anatomy**, **Physiology**, **Biochemistry**, **Pharmacology**, **Microbiology**, **Pathology**, **Community Medicine**, and **Forensic Medicine**.\n- **Clinical departments (13):** **General Medicine**, **General Surgery**, **Ophthalmology**, **Anesthesiology**, **ENT**, **Pediatrics**, **Dental**, **Obstetrics & Gynaecology**, **Orthopedics**, **Radiotherapy**, **Dermatology**, **Psychiatry**, and **Respiratory Medicine**.',
        sourceUrls: [
          'https://vcsgsrinagar.org/page/medical-departments',
        ],
      },
      {
        headingEn: '150-seat MBBS quota split (All India vs. Uttarakhand State) and NMC disclosures',
        bodyEn:
          'VCSGGIMS&R’s **Medical Courses** page publishes the statutory undergraduate MBBS seat matrix for annual counselling.\n\n- **Quota distribution (150 MBBS seats total):** **22 seats** are allocated to the **All India Quota (AIQ)** and **128 seats** are allocated to the **Uttarakhand State Quota**.\n- **Regulatory compliance & verification:** The institute publishes NMC **Clause B.1.11** Minimum Standard Requirement information and Foreign Medical Graduate (FMG) circulars alongside administrative contacts (**01346-244701**; **principalvcsg@gmail.com**). Candidates should verify active MCC (All India) and Uttarakhand state counselling schedules, fee bonds, and reporting checklists directly on official counselling portals and **vcsgsrinagar.org**.\n\nThis guide provides general educational guidance — confirm current MBBS counselling rounds, domicile rules, and fee structures directly on vcsgsrinagar.org and NMC/state counselling websites.',
        sourceUrls: [
          'https://vcsgsrinagar.org/page/medical-courses',
          'https://vcsgsrinagar.org/page/medical-departments',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many MBBS seats does VCSG Government Medical College, Srinagar (Uttarakhand) offer?',
        answerEn:
          'VCSGGIMS&R’s official Medical Courses page publishes 150 MBBS seats in total: 22 seats under the All India Quota and 128 seats under the Uttarakhand State Quota.',
        sourceUrls: ['https://vcsgsrinagar.org/page/medical-courses'],
      },
      {
        questionEn: 'Which clinical departments are listed at VCSGGIMS&R Srinagar?',
        answerEn:
          'Its Faculty & Departments page lists General Medicine, General Surgery, Ophthalmology, Anesthesiology, ENT, Pediatrics, Dental, Obs & Gynae, Orthopedics, Radiotherapy, Dermatology, Psychiatry, and Respiratory Medicine alongside eight pre- and para-clinical departments.',
        sourceUrls: ['https://vcsgsrinagar.org/page/medical-departments'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['vcsg-government-medical-college-srinagar'],
    relatedGuideSlugs: [
      'hnbgu-srinagar-garhwal-admission-guide',
      'nit-uttarakhand-admission-guide',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'VCSGGIMS&R Srinagar — Faculty & 21 Medical Departments', url: 'https://vcsgsrinagar.org/page/medical-departments' },
      { label: 'VCSGGIMS&R Srinagar — Medical Courses & 150-Seat MBBS Matrix', url: 'https://vcsgsrinagar.org/page/medical-courses' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['VCSG Government Medical College Srinagar Uttarakhand MBBS', 'VCSGGIMS&R 150 MBBS seats quota'],
  },

  // ── 11. Kohima Science College (Autonomous) — Kohima, Nagaland ────────────
  {
    slug: 'kohima-science-college-jotsoma-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Kohima Science College (Autonomous) Admission Guide',
    descriptionEn:
      'Kohima Science College (Autonomous), Jotsoma guide: founded 1961, NAAC B++ (2022–2027), 13 profiled departments, 97 full-time faculty & Ph.D. tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: 'Jotsoma, Phezhu, Kohima District, Nagaland 797002; founded 15 September 1961' },
      { label: 'Accreditation', value: 'NAAC Grade B++ (CGPA 2.91, 2022–2027; prior Grade A 2011–2022); AAA A++ (2019)' },
      { label: 'Departments & faculty', value: '13 profiled departments (summary box lists 12 pre-2025 Economics addition), 97 full-time & 3 guest faculty, Biotech Hub' },
      { label: 'Degree tiers', value: 'B.Sc., B.A. (English/Geography), BVoc (Web Dev & English Comm), M.Sc. (7 departments) & Ph.D. (5 science disciplines)' },
    ],
    sections: [
      {
        headingEn: 'Nagaland’s autonomous public science college in Jotsoma, Kohima',
        bodyEn:
          'Established on **15 September 1961** — three years prior to Nagaland’s statehood — **Kohima Science College (Autonomous)** at **Jotsoma, Phezhu, Kohima District (PIN 797002)** is an autonomous public science college in Nagaland holding **NAAC Grade B++ (CGPA 2.91, 2022–2027)** and **AAA Grade A++ (2019)**.\n\n- **13 profiled academic departments (97 full-time, 3 guest faculty; summary box still lists 12 prior to the 2025 Economics addition):** **Anthropology** (1977), **Botany** (1961, anchoring the college’s **Biotech Hub**), **Chemistry** (1961), **Computer Science** (2003, with NLP research), **Economics** (introduced 2025 for UG Minor/MDC), **English** (1961), **Geography** (1979), **Geology** (1967), **Mathematics** (1961), **Physics** (1963), **Statistics** (1982), **Tenyidie** (1990), and **Zoology** (1961).\n- **Undergraduate & vocational tracks:** Combines B.Sc. and B.A. programmes with skill-focused tracks including **BVoc in Web Development**, **BVoc in English Communication Skill**, and a **Diploma in Networking and Computer Applications**.',
        sourceUrls: [
          'https://kscj.ac.in/index.php/kscj/history',
          'https://kscj.ac.in/index.php/kscj/accreditation',
          'https://kscj.ac.in/index.php/staff/faculty',
          'https://kscj.ac.in/index.php/kscj/contact-us',
        ],
      },
      {
        headingEn: 'Postgraduate M.Sc. expansion and five doctoral (Ph.D.) science departments',
        bodyEn:
          'Over the past decade, Kohima Science College (Autonomous) expanded steadily from undergraduate science into postgraduate and doctoral research.\n\n- **Postgraduate (M.Sc.) milestone:** Six initial science disciplines upgraded to postgraduate Master’s status in **June 2016**, followed by **Chemistry** becoming the seventh postgraduate department in **2018**.\n- **Doctoral (Ph.D.) programmes:** **Physics** and **Mathematics** launched the college’s first two **Ph.D.** programmes in **2019**, followed by **Botany**, **Chemistry**, and **Zoology** introducing **Ph.D.** tracks in **September 2021**.\n- **Admissions verification:** Applicants should review the current cycle’s Prospectus, Admission, Fee Structure, and Examination schedules directly on **kscj.ac.in** (college phone: **03702227026**).\n\nThis guide provides general educational guidance — confirm active UG, B.Voc., M.Sc., and Ph.D. admission cutoffs and seat calendars directly on kscj.ac.in.',
        sourceUrls: [
          'https://kscj.ac.in/index.php/kscj/history',
          'https://kscj.ac.in/index.php/kscj/contact-us',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which departments offer Ph.D. programmes at Kohima Science College (Autonomous)?',
        answerEn:
          'According to the college’s official history timeline, Physics and Mathematics introduced Ph.D. programmes in 2019, followed by Botany, Chemistry, and Zoology in September 2021.',
        sourceUrls: ['https://kscj.ac.in/index.php/kscj/history'],
      },
      {
        questionEn: 'What is Kohima Science College’s current NAAC accreditation grade?',
        answerEn:
          'The college’s Accreditation page lists NAAC Grade B++ with a CGPA of 2.91 for the 2022–2027 cycle (following Grade A in 2011–2016 and 2017–2022) and AAA Grade A++ (2019).',
        sourceUrls: ['https://kscj.ac.in/index.php/kscj/accreditation'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kohima-science-college-jotsoma'],
    relatedGuideSlugs: [
      'kohima-college-kohima-admission-guide',
      'how-to-get-admission-in-nimsr-kohima',
    ],
    sources: [
      { label: 'Kohima Science College — Institutional History', url: 'https://kscj.ac.in/index.php/kscj/history' },
      { label: 'Kohima Science College — NAAC & AAA Accreditation', url: 'https://kscj.ac.in/index.php/kscj/accreditation' },
      { label: 'Kohima Science College — Departments & Faculty Figures', url: 'https://kscj.ac.in/index.php/staff/faculty' },
      { label: 'Kohima Science College — Contact & Location', url: 'https://kscj.ac.in/index.php/kscj/contact-us' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kohima Science College Autonomous Jotsoma admission', 'Kohima Science College Nagaland MSc PhD'],
  },

  // ── 12. Kohima College — Kohima, Nagaland ─────────────────────────────────
  {
    slug: 'kohima-college-kohima-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Kohima College (Nagaland) Admission Guide',
    descriptionEn:
      'Kohima College Nagaland admissions: founded 1967, affiliated to Nagaland University, 10 Arts/Commerce departments, NBSE H.S.S.L. forms & FYUGP/CBCS tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: 'Kruoliezou, Kohima, Nagaland 797003; established 9 August 1967 (co-educational government college)' },
      { label: 'University affiliation', value: 'Affiliated to Nagaland University (undergraduate FYUGP & CBCS curricula; 10+2 delinked June 2013)' },
      { label: 'Ten departments', value: 'Commerce (added 2016), Economics, Education, English, Environmental Science, Functional English, History, Political Science, Sociology & Tenyidie' },
      { label: 'Admission trigger', value: 'Forms & prospectus issued after NBSE H.S.S.L. results; Admission Committee scrutiny & notice-board selection lists' },
    ],
    sections: [
      {
        headingEn: 'Co-educational Nagaland University college across Humanities, Social Sciences & Commerce',
        bodyEn:
          'Established on **9 August 1967** on the hillock of **Kruoliezou, Kohima** (Nagaland **797003**), **Kohima College** is a co-educational government institution affiliated to **Nagaland University** that transitioned to dedicated degree-level education after Nagaland delinked the 10+2 stage on **10 June 2013**.\n\n- **Ten academic departments:** Encompasses **Commerce** (introduced in **2016**), **Economics**, **Education**, **English**, **Environmental Science**, **Functional English**, **History**, **Political Science**, **Sociology**, and **Tenyidie** (introduced at pre-university level in 1988 and upgraded to degree level).\n- **Curriculum structure:** Delivers **FYUGP** (Four-Year Undergraduate Programme) and **CBCS** General and Honours degrees across Humanities, Social Sciences, and Commerce alongside published M.A. Political Science and History syllabi.',
        sourceUrls: [
          'https://kohimacollege.ac.in/about-us/',
          'https://kohimacollege.ac.in/academics/',
        ],
      },
      {
        headingEn: 'NBSE H.S.S.L. result window, Admission Committee review, and document checklist',
        bodyEn:
          'Kohima College’s **Admissions** page sets out clear filing and documentary conditions for incoming degree candidates.\n\n- **Application timing & scrutiny:** Admission forms and prospectuses are issued from the college office on payment immediately after declaration of the **NBSE H.S.S.L. Examination** results. Applications are scrutinised by the **Admission Committee** (whose decision is final; canvassing results in disqualification), and selected candidate lists are displayed on the college notice boards — failing to report within the specified window forfeits the seat.\n- **Required documents:** Applicants submit recent colour passport-sized photographs (3.5×4.5 cm) plus a thumb-size ID photo (Polaroids are not accepted), copies of mark sheets and admit cards, the **original Transfer Certificate** from the last attended school/college, and an **original Migration Certificate** for candidates passing from boards/universities other than **NBSE / Nagaland University**.\n\nThis guide provides general educational guidance — verify active session intake dates, FYUGP subject combinations, and fee notices directly on kohimacollege.ac.in.',
        sourceUrls: [
          'https://kohimacollege.ac.in/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are Kohima College admission forms issued?',
        answerEn:
          'Kohima College states that admission forms and prospectuses are issued from the college office on payment after the declaration of the Nagaland Board of School Education (NBSE) H.S.S.L. Examination results.',
        sourceUrls: ['https://kohimacollege.ac.in/admissions/'],
      },
      {
        questionEn: 'Do non-NBSE students need an original Migration Certificate for Kohima College?',
        answerEn:
          'Yes. Kohima College requires an original Migration Certificate from applicants who passed their qualifying examination from any board or university other than NBSE or Nagaland University, alongside an original Transfer Certificate and mark sheets.',
        sourceUrls: ['https://kohimacollege.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kohima-college-kohima'],
    relatedGuideSlugs: [
      'kohima-science-college-jotsoma-admission-guide',
      'how-to-get-admission-in-nimsr-kohima',
    ],
    sources: [
      { label: 'Kohima College — About Us & History (1967)', url: 'https://kohimacollege.ac.in/about-us/' },
      { label: 'Kohima College — Academics & FYUGP/CBCS', url: 'https://kohimacollege.ac.in/academics/' },
      { label: 'Kohima College — Admissions Information & Documents', url: 'https://kohimacollege.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Kohima College Nagaland admission guide', 'Kohima College Nagaland University FYUGP Commerce Arts'],
  },

  // ── 13. BKBIET — Pilani, Rajasthan ────────────────────────────────────────
  {
    slug: 'bkbiet-pilani-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'BKBIET Pilani (Rajasthan) Admission Guide',
    descriptionEn:
      'B.K. Birla Institute of Engineering & Technology (BKBIET) Pilani: REAP-2026 (Code 049), JEE Main 20-percentile Priority 1, 7 B.Tech. & 2 M.Tech. streams.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & REAP code', value: 'Pilani, Rajasthan; REAP Counselling Code 049 (centralized counselling via CEG Jaipur / DTE Rajasthan)' },
      { label: 'B.Tech. & M.Tech. streams', value: '7 B.Tech. (AI, CSE, CSE-DS, EE, ECE, ECE-VLSI, IT) + 2 M.Tech. (CSE & ECE VLSI Design & Technology)' },
      { label: 'REAP-2026 seat split', value: '70% Rajasthan State domicile, 15% Out-of-Rajasthan via REAP centralized counselling, 15% Management Quota' },
      { label: 'Priority & eligibility', value: 'Priority 1: JEE Main 2026 (min 20 percentile); Priority 2: Class 12; Priority 3: Diploma; min 45% Class 12 PCM (40% reserved)' },
    ],
    sections: [
      {
        headingEn: 'Seven B.Tech. and two M.Tech. engineering streams in Pilani (REAP Code 049)',
        bodyEn:
          '**B.K. Birla Institute of Engineering & Technology (BKBIET)** in **Pilani, Rajasthan** (**REAP Code 049**) offers specialised undergraduate and postgraduate engineering degrees alongside industry partnerships and international exchange opportunities.\n\n- **Seven four-year B.Tech. programmes:** **Artificial Intelligence**, **Computer Science and Engineering (CSE)**, **CSE (Data Science)**, **Electrical Engineering (EE)**, **Electronics & Communication Engineering (ECE)**, **Electronics & Communication (VLSI Design & Technology)**, and **Information Technology (IT)**.\n- **Two postgraduate M.Tech. programmes:** **M.Tech. in Computer Science and Engineering** and **M.Tech. in Electronics & Communication (VLSI Design & Technology)**.',
        sourceUrls: [
          'https://bkbiet.ac.in/programmes/',
          'https://bkbiet.ac.in/departments/',
          'https://bkbiet.ac.in/admissionprocedureprograms/',
        ],
      },
      {
        headingEn: 'REAP-2026 centralized counselling, JEE Main Priority 1, and Class 12 thresholds',
        bodyEn:
          'BKBIET’s **Admission Procedure & Eligibility Criteria** page details the **2026–27** admission framework coordinated by the **Centre for Electronic Governance (CEG), Jaipur** for **DTE Rajasthan**.\n\n- **Seat allocation & supernumerary seats:** **70%** of sanctioned B.Tech. intake is filled by **Rajasthan State domicile** candidates and **15%** by **Out-of-Rajasthan** candidates via **REAP-2026** centralized counselling, with the remaining **15%** allotted under **Management Quota** at the institute. Over and above sanctioned intake, BKBIET publishes **Supernumerary Seats** including **TFWS** (additional **5%** tuition-fee-waiver seats), **KM** (additional **5%** seats), and **PMSSS** (additional **20 seats** for eligible candidates from the Union Territories of J&K and Ladakh via the AICTE PMSSS portal).\n- **Three-tier merit priority:** **Priority 1** uses **JEE Main 2026** rank (REAP requires a **minimum 20 percentile in JEE Main** for Priority 1 consideration); **Priority 2** uses **Class 12 percentile**; and **Priority 3** uses percentage in a state-approved Engineering & Technology Diploma.\n- **Minimum Class 12 / Diploma marks:** Candidates must pass Class 12 with at least **45% marks** (**40%** for reserved categories) in **Physics, Mathematics**, and a prescribed third subject (or a minimum 3-year Diploma with 45%/40% marks against First-Year vacancies).\n\nThis guide provides general educational guidance — verify active REAP-2026 counselling dates, fee structures, and M.Tech. guidelines directly on bkbiet.ac.in and the official REAP Rajasthan portal.',
        sourceUrls: [
          'https://bkbiet.ac.in/admissionprocedureprograms/',
          'https://bkbiet.ac.in/faqs-on-admissions-at-bkbiet/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum JEE Main percentile is required for REAP-2026 Priority 1 at BKBIET Pilani?',
        answerEn:
          'BKBIET’s REAP-2026 admission procedure states that a minimum of 20 percentile in JEE Main is required to be considered under Priority 1 (followed by Class 12 percentile as Priority 2 and approved Engineering Diploma percentage as Priority 3).',
        sourceUrls: ['https://bkbiet.ac.in/admissionprocedureprograms/'],
      },
      {
        questionEn: 'What is BKBIET Pilani’s REAP code and seat-quota split?',
        answerEn:
          'BKBIET’s REAP counselling code is 049. Sanctioned B.Tech. intake is divided into 70% Rajasthan State domicile seats and 15% Out-of-Rajasthan seats through REAP-2026 centralized counselling, plus 15% Management Quota seats.',
        sourceUrls: ['https://bkbiet.ac.in/admissionprocedureprograms/'],
      },
    ],
    relatedExamSlugs: ['jee-main'],
    relatedCollegeSlugs: ['bkbiet-pilani'],
    relatedGuideSlugs: [
      'shridhar-university-pilani-admission-guide',
      'how-to-get-admission-in-bits-pilani',
    ],
    sources: [
      { label: 'BKBIET Pilani — Programmes (B.Tech. & M.Tech.)', url: 'https://bkbiet.ac.in/programmes/' },
      { label: 'BKBIET Pilani — REAP-2026 Admission Procedure & Eligibility', url: 'https://bkbiet.ac.in/admissionprocedureprograms/' },
      { label: 'BKBIET Pilani — Academic Departments', url: 'https://bkbiet.ac.in/departments/' },
      { label: 'BKBIET Pilani — Admission FAQs', url: 'https://bkbiet.ac.in/faqs-on-admissions-at-bkbiet/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['BKBIET Pilani admission guide', 'BKBIET REAP 2026 code 049 JEE Main eligibility'],
  },

  // ── 14. Shridhar University — Pilani, Rajasthan ───────────────────────────
  {
    slug: 'shridhar-university-pilani-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Shridhar University (Pilani, Rajasthan) Admission Guide',
    descriptionEn:
      'Shridhar University Pilani admissions: established 2010 (UGC 2(f) & BCI Law approval), 11 schools, published INR annual tuition & UG/PG/Ph.D. eligibility.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & statutory roots', value: '60-acre campus on Pilani–Chirawa Road, Pilani 333031; Rajasthan Gazette 3 April 2010; UGC 2(f) notified 31 May 2010' },
      { label: 'Professional approvals', value: 'ISO 9001:2015 certified; Bar Council of India (BCI) approval for Law courses (Letter No. BOI.D161/2012)' },
      { label: '11 academic schools', value: 'Engineering & Tech, Basic & Applied Sciences, Legal Studies, Business Studies, Agriculture & Veterinary, Humanities & Arts' },
      { label: '2026–27 published annual fees', value: 'B.Tech. INR 81,200 (CSE INR 101,200); B.A.+LL.B. INR 110,000; MBA INR 81,200; B.Sc. INR 25,200; Ph.D. requires Master’s 55%' },
    ],
    sections: [
      {
        headingEn: 'Rajasthan private university in Pilani with UGC 2(f) and BCI Law approval',
        bodyEn:
          'Established by the **Government of Rajasthan** via Gazette dated **3 April 2010**, notified by the **University Grants Commission (UGC)** under **Section 2(f) of the UGC Act, 1956** on **31 May 2010**, and approved by the **Bar Council of India (BCI)** for legal education, **Shridhar University** operates a **60-acre** campus on **Pilani–Chirawa Road, Pilani (PIN 333031)** under Sarvhit Trust.\n\n- **Engineering, Computing & Applied Sciences:** The **School of Engineering & Technology** runs Diplomas, **B.Tech.** (including **B.Tech. CSE**), **M.Tech.**, integrated **B.Tech.+M.Tech.**, and **BCA**, while the **School of Basic and Applied Sciences** offers **B.Sc.** (PCM, Biotechnology/Botany/Zoology, CSE/IT/Environmental Science), integrated **B.Sc.+M.Sc.**, **M.Sc.** (Microbiology, Biotechnology, Biochemistry, Anatomy, Physiology, Ayurbiology, Embryology), and **Ph.D.**\n- **Law, Business, Agriculture & Humanities:** Includes the **School of Legal Studies and Governance** (**5-year B.A.+LL.B.**, **3-year LL.B.**, **2-year LL.M.**), **School of Business Studies and International Trade** (**BBA**, **MBA**, **BBA+MBA**, **B.Com.**, **M.Com.**), **School of Agriculture and Veterinary Science** (Diploma, Bachelor’s & Master’s), and **School of Humanities, Social Sciences, Arts and Fine Arts** (**B.A.** & **M.A.**).',
        sourceUrls: [
          'https://www.shridharuniversity.ac.in/history',
          'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology',
          'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science',
          'https://www.shridharuniversity.ac.in/school-of-legal-studies-and-governance',
          'https://www.shridharuniversity.ac.in/school-of-business-studies-and-internation-trade',
          'https://www.shridharuniversity.ac.in/school-of-agriculture-and-veterinary-science',
          'https://www.shridharuniversity.ac.in/school-of-hunamities-social-sciences-arts-and-fine-arts',
        ],
      },
      {
        headingEn: 'Published 2026–27 eligibility criteria and annual INR tuition tables across schools',
        bodyEn:
          'For the **2026–27** admissions cycle, each school page publishes direct academic eligibility and per-annum INR tuition figures for prospective applicants.\n\n- **Engineering & Sciences (2026–27):** **B.Tech.** requires Class 12 PCM (**INR 81,200/yr**; **B.Tech. CSE INR 101,200/yr**, also open to 2-year ITI); **M.Tech.** requires B.Tech. (**INR 81,200/yr**); **B.Sc.** requires Class 12 PCM/PCB (**INR 25,200/yr**); **M.Sc.** Microbiology/Biotechnology/Biochemistry (**INR 55,000/yr**) and Embryology (**INR 290,000/yr**) require B.Sc. (Bio) or specified medical degrees; **Ph.D.** requires a Master’s degree with **55% marks**.\n- **Law, Business & Humanities (2026–27):** **B.A.+LL.B.** (10 semesters, Class 12: **INR 110,000/yr**), **LL.B.** (Graduation: **INR 31,200/yr**), **LL.M.** (LL.B.: **INR 25,200/yr**), **BBA** (**INR 31,200/yr**), **MBA** (Graduation: **INR 81,200/yr**), **B.Com.** (**INR 25,200/yr**), **B.A.** (**INR 15,200/yr**), and **M.A.** (**INR 18,000/yr**).\n\nThis guide provides general educational guidance — confirm active session fees, UGC/BCI statutory lists, and doctoral entrance norms directly on shridharuniversity.ac.in.',
        sourceUrls: [
          'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology',
          'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science',
          'https://www.shridharuniversity.ac.in/school-of-legal-studies-and-governance',
          'https://www.shridharuniversity.ac.in/school-of-business-studies-and-internation-trade',
          'https://www.shridharuniversity.ac.in/school-of-hunamities-social-sciences-arts-and-fine-arts',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Shridhar University, Pilani UGC-notified and approved by the Bar Council of India?',
        answerEn:
          'Yes. Shridhar University’s History page documents Rajasthan Government establishment (Gazette dated 3 April 2010), UGC Section 2(f) notification (31 May 2010), and Bar Council of India approval for Law programmes (Letter No. BOI.D161/2012).',
        sourceUrls: ['https://www.shridharuniversity.ac.in/history'],
      },
      {
        questionEn: 'What minimum academic score is published for Ph.D. admission at Shridhar University?',
        answerEn:
          'The School of Basic and Applied Sciences lists a Master’s degree with at least 55% marks for its three-year Ph.D. research track.',
        sourceUrls: ['https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['shridhar-university-pilani'],
    relatedGuideSlugs: [
      'bkbiet-pilani-admission-guide',
      'how-to-get-admission-in-bits-pilani',
    ],
    sources: [
      { label: 'Shridhar University — History & Approvals', url: 'https://www.shridharuniversity.ac.in/history' },
      { label: 'Shridhar University — School of Engineering & Technology', url: 'https://www.shridharuniversity.ac.in/school-of-engineering-and-technology' },
      { label: 'Shridhar University — School of Basic & Applied Sciences', url: 'https://www.shridharuniversity.ac.in/school-of-basic-and-applied-science' },
      { label: 'Shridhar University — School of Legal Studies & Governance', url: 'https://www.shridharuniversity.ac.in/school-of-legal-studies-and-governance' },
      { label: 'Shridhar University — School of Business Studies & International Trade', url: 'https://www.shridharuniversity.ac.in/school-of-business-studies-and-internation-trade' },
      { label: 'Shridhar University — School of Agriculture & Veterinary Science', url: 'https://www.shridharuniversity.ac.in/school-of-agriculture-and-veterinary-science' },
      { label: 'Shridhar University — School of Humanities, Social Sciences & Arts', url: 'https://www.shridharuniversity.ac.in/school-of-hunamities-social-sciences-arts-and-fine-arts' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Shridhar University Pilani admission guide', 'Shridhar University Rajasthan UGC BCI fees'],
  },

  // ── 15. NIFT Raebareli — Raebareli, Uttar Pradesh ─────────────────────────
  {
    slug: 'nift-raebareli-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'NIFT Raebareli Admission Guide (NIFTEE & Courses)',
    descriptionEn:
      'NIFT Raebareli admissions: 4 B.Des. tracks, B.F.Tech. Apparel Production, Master of Fashion Management (M.F.M.), and NTA NIFTEE + NIC e-Counselling.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institute network', value: 'NIFT Raebareli, Uttar Pradesh — part of the 20-campus National Institute of Fashion Technology network' },
      { label: 'Undergraduate degrees', value: '4-year B.Des. (Accessory, Fashion Communication, Fashion & Leather Design) + 4-year B.F.Tech. (Apparel Production)' },
      { label: 'Postgraduate & CE', value: 'Master of Fashion Management (M.F.M.) plus Continuing Education (CE) / Diploma programmes' },
      { label: 'Entrance & allotment', value: 'Centralized NIFTEE conducted by NTA, followed by NIC e-Counselling across all 20 NIFT campuses' },
    ],
    sections: [
      {
        headingEn: 'Four-year B.Des., B.F.Tech., and M.F.M. programmes at NIFT Raebareli',
        bodyEn:
          '**National Institute of Fashion Technology (NIFT), Raebareli** (Uttar Pradesh) is one of NIFT’s **20 national campuses**, combining studio-based design education, craft-cluster immersion, industry internships, and graduation projects backed by NIFT’s **National Resource Centre (NRC)**.\n\n- **Four-year Bachelor of Design (B.Des.) tracks (after common Foundation Programme):** **Accessory Design**, **Fashion Communication**, **Fashion Design**, and **Leather Design**.\n- **Four-year Bachelor of Fashion Technology (B.F.Tech.):** **Apparel Production**, integrating garment engineering, production systems, and apparel technology.\n- **Postgraduate & Continuing Education:** Delivers the **Master of Fashion Management (M.F.M.)** focused on fashion business, retail, and management leadership, alongside short-term **Continuing Education (CE) / Diploma** programmes.',
        sourceUrls: [
          'https://www.nift.ac.in/raebareli/courses',
          'https://www.nift.ac.in/raebareli/ug-programmes',
          'https://www.nift.ac.in/raebareli/pg-programmes',
          'https://www.nift.ac.in/raebareli/campus-facilities',
          'https://www.nift.ac.in/admissions',
        ],
      },
      {
        headingEn: 'Centralized NTA NIFTEE entrance examination and NIC e-Counselling',
        bodyEn:
          'NIFT Raebareli does not run a separate campus entrance test — all regular degree seats are filled through NIFT’s national testing and allotment framework.\n\n- **NIFTEE by NTA:** All undergraduate (**B.Des.**, **B.F.Tech.**), postgraduate (**M.F.M.**), and doctoral admissions across NIFT’s 20 campuses operate through the **NIFT Entrance Examination (NIFTEE)** conducted by the **National Testing Agency (NTA)**.\n- **NIC e-Counselling:** Shortlisted NIFTEE rank holders select campus-and-programme preferences (including Raebareli’s B.Des., B.F.Tech., and M.F.M. seats) during centralized **e-Counselling conducted by NIC**.\n\nThis guide provides general educational guidance — verify active NIFTEE-2027 registration dates, category correction notices, seat matrices, and fee circulars directly on nift.ac.in/admissions.',
        sourceUrls: [
          'https://www.nift.ac.in/admissions',
          'https://www.nift.ac.in/raebareli/courses',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree programmes are offered at NIFT Raebareli?',
        answerEn:
          'NIFT Raebareli lists four four-year B.Des. specialisations (Accessory Design, Fashion Communication, Fashion Design, and Leather Design), a four-year B.F.Tech. in Apparel Production, the postgraduate Master of Fashion Management (M.F.M.), and Continuing Education/Diploma programmes.',
        sourceUrls: [
          'https://www.nift.ac.in/raebareli/ug-programmes',
          'https://www.nift.ac.in/raebareli/pg-programmes',
          'https://www.nift.ac.in/raebareli/courses',
        ],
      },
      {
        questionEn: 'How are seats allotted at NIFT Raebareli?',
        answerEn:
          'All NIFT admissions across its 20 campuses are conducted through the NIFT Entrance Examination (NIFTEE) administered by NTA, followed by centralized e-Counselling conducted by NIC.',
        sourceUrls: ['https://www.nift.ac.in/admissions'],
      },
    ],
    relatedExamSlugs: ['niftee'],
    relatedCollegeSlugs: ['nift-raebareli'],
    relatedGuideSlugs: [
      'feroze-gandhi-college-raebareli-admission-guide',
      'how-to-get-admission-in-aiims-raebareli',
      'how-to-get-admission-in-nift-delhi',
    ],
    sources: [
      { label: 'NIFT Raebareli — Courses Offered', url: 'https://www.nift.ac.in/raebareli/courses' },
      { label: 'NIFT Raebareli — UG Programmes (B.Des. & B.F.Tech.)', url: 'https://www.nift.ac.in/raebareli/ug-programmes' },
      { label: 'NIFT Raebareli — PG Programmes (M.F.M.)', url: 'https://www.nift.ac.in/raebareli/pg-programmes' },
      { label: 'NIFT Raebareli — Campus Facilities', url: 'https://www.nift.ac.in/raebareli/campus-facilities' },
      { label: 'NIFT — Centralized NIFTEE (NTA) & NIC e-Counselling Admissions', url: 'https://www.nift.ac.in/admissions' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['NIFT Raebareli admission guide', 'NIFT Raebareli BDes BFTech MFM NIFTEE'],
  },

  // ── 16. Feroze Gandhi College — Raebareli, Uttar Pradesh ──────────────────
  {
    slug: 'feroze-gandhi-college-raebareli-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'Feroze Gandhi College, Raebareli Admission Guide',
    descriptionEn:
      'Feroze Gandhi College Raebareli: U.P. Govt-aided University of Lucknow PG college (est. 1960), 4 faculties, 16 departments, 192-credit NEP 2020 UG & Ph.D.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & founding', value: 'Near District Collectorate, Kutchery Road, Rae Bareli 229001 (U.P.); established 1960; AISHE C-12613' },
      { label: 'Governance & affiliation', value: 'U.P. Government-aided PG College associated with the University of Lucknow; ISO 9001:2015 & ISO 14001:2015' },
      { label: 'Four faculties (16 depts)', value: 'Arts (10 subjects), Science (Physics, Chemistry, Maths, Zoology, Botany), Commerce & Education (B.Ed.); ~4,250 students' },
      { label: 'NEP 2020 UG structure', value: '4-year 192-credit framework (Year 1 Certificate, Year 2 Diploma, Year 3 Degree, Year 4 Research Degree) + LURN online admission' },
    ],
    sections: [
      {
        headingEn: 'University of Lucknow associated postgraduate college across four faculties',
        bodyEn:
          'Established in **1960** near the District Collectorate on **Kutchery Road, Rae Bareli (PIN 229001, Uttar Pradesh)** (**AISHE Code C-12613**; **ISO 9001:2015** and **ISO 14001:2015** certified), **Feroze Gandhi College** is a **U.P. Government-aided Postgraduate College** associated with the **University of Lucknow**, enrolling nearly **4,250 students** with **96 teachers** across **4 faculties and 16 departments**.\n\n- **Faculty of Arts (B.A., M.A. & Ph.D.):** Offers **Economics**, **Political Science**, **Sociology**, **Psychology**, **Hindi**, **English**, **Sanskrit**, **Defence Studies**, **Physical Education**, and **Mathematics** (M.A. across 7 disciplines and Ph.D. across 9).\n- **Faculty of Science (B.Sc., M.Sc. & Ph.D.):** Offers **B.Sc. Mathematics Group** (Physics, Chemistry, Mathematics) and **B.Sc. Biology Group** (Zoology, Botany, Chemistry) alongside **M.Sc.** and **Ph.D.** in all five subjects.\n- **Faculty of Commerce & Faculty of Education:** Delivers **B.Com.**, **M.Com.**, **Ph.D. in Commerce**, and **B.Ed.**',
        sourceUrls: [
          'https://fgc.edu.in/about/',
          'https://fgc.edu.in/academic-programmes-offerred/',
          'https://fgc.edu.in/teaching-faculties-departments/',
        ],
      },
      {
        headingEn: 'Merit-based LURN online admission and NEP 2020 192-credit UG credit progression',
        bodyEn:
          'Feroze Gandhi College operates a **merit-based online admission process** linked to **University of Lucknow** registration (including online **LURN** generation on **fgc.edu.in**).\n\n- **Four-year, 192-credit NEP 2020 UG progression:** Structured at **24 credits per semester** across **8 semesters** (total **192 credits**: 76 Major-1, 48 Major-2, 16 Minor, and 52 Co-curricular/Vocational/Research credits): **Year 1** awards a **Certificate**; **Year 2** awards a **Diploma**; **Year 3** awards the **Bachelor’s Degree** (including internship & minor project); and **Year 4** awards the **Research Degree** featuring Research Methodology and a 24-credit Semester 8 Major Project.\n- **Postgraduate, B.Ed. & Doctoral tracks:** Candidates targeting **M.A.**, **M.Sc.**, **M.Com.**, **B.Ed.**, or **Ph.D.** seats verify University of Lucknow eligibility, merit schedules, and online fee payment windows directly on **fgc.edu.in**.\n\nThis guide provides general educational guidance — confirm active session cutoffs, LURN deadlines, and fee circulars directly on fgc.edu.in and University of Lucknow portals.',
        sourceUrls: [
          'https://fgc.edu.in/overall-structure-of-the-ug-programme/',
          'https://fgc.edu.in/about/',
          'https://fgc.edu.in/academic-programmes-offerred/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university is Feroze Gandhi College, Raebareli associated with?',
        answerEn:
          'Feroze Gandhi College (established 1960, AISHE Code C-12613) is a U.P. Government-aided postgraduate college associated with the University of Lucknow, requiring University of Lucknow LURN registration alongside online admission.',
        sourceUrls: ['https://fgc.edu.in/about/'],
      },
      {
        questionEn: 'How does the four-year NEP 2020 UG credit structure work at Feroze Gandhi College?',
        answerEn:
          'Undergraduate degrees span 8 semesters at 24 credits per semester (192 credits total: 76 Major-1, 48 Major-2, 16 Minor, and 52 Co-curricular/Vocational/Research), awarding a Certificate after Year 1, Diploma after Year 2, Bachelor’s Degree after Year 3, and Research Degree after Year 4.',
        sourceUrls: ['https://fgc.edu.in/overall-structure-of-the-ug-programme/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['feroze-gandhi-college-raebareli'],
    relatedGuideSlugs: [
      'nift-raebareli-admission-guide',
      'how-to-get-admission-in-aiims-raebareli',
    ],
    sources: [
      { label: 'Feroze Gandhi College, Raebareli — About the College (1960)', url: 'https://fgc.edu.in/about/' },
      { label: 'Feroze Gandhi College — Academic Programmes Offered', url: 'https://fgc.edu.in/academic-programmes-offerred/' },
      { label: 'Feroze Gandhi College — NEP 2020 192-Credit UG Structure', url: 'https://fgc.edu.in/overall-structure-of-the-ug-programme/' },
      { label: 'Feroze Gandhi College — Teaching Faculties & Departments', url: 'https://fgc.edu.in/teaching-faculties-departments/' },
    ],
    lastVerified: '2026-12-15',
    keywords: ['Feroze Gandhi College Raebareli admission guide', 'Feroze Gandhi College University of Lucknow NEP 2020'],
  },
];
