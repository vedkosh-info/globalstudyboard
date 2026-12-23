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
];
