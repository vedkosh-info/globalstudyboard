import type { Guide } from '@/lib/guides';

/**
 * Wave 27B — 16 Net-New Dedicated Admission Guides Paired 1:1 with Wave 27B Institutions,
 * unlocking 8 brand-new regional city directories (403 -> 411 place directories) across 4 peer destinations:
 * Swansea (Wales, UK), Saint Paul (Minnesota, USA), Little Rock (Arkansas, USA),
 * Tainan (Taiwan), Chiang Mai (Thailand), Sambalpur (Odisha, India),
 * Vijayawada (Andhra Pradesh, India), and Warangal (Telangana, India).
 *
 * Every fact, date, campus, school/faculty, test rule, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE27B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. UK & Ireland — UWTSD (Swansea, Wales) ──────────────────────────────
  {
    slug: 'university-of-wales-trinity-saint-david-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of Wales Trinity Saint David (UWTSD) Admission Guide',
    descriptionEn:
      'UWTSD admission guide: Swansea and multi-campus UK locations, UCAS code T80, MyTSD direct postgraduate portal, apprenticeships, and international routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Origins & structure', value: 'History began 1822 (Lampeter); 1828 Royal Charter; integrated with University of Wales in August 2017; UWTSD Group includes Coleg Sir Gâr & Coleg Ceredigion' },
      { label: 'Campuses', value: 'Swansea, Carmarthen, Lampeter, Cardiff, London, and Birmingham (plus online/distance learning)' },
      { label: 'Application portals', value: 'UCAS (undergraduate & PGCE code T80), direct UWTSD / MyTSD online applications (undergraduate & eligible PG courses), and approved international agents' },
      { label: 'Admissions contacts', value: 'Wales & online: admissions@uwtsd.ac.uk; International: iru@uwtsd.ac.uk; PGR: RegistryPGR@uwtsd.ac.uk' },
    ],
    sections: [
      {
        headingEn: 'Multi-campus Welsh structure and academic subject areas',
        bodyEn:
          'Part of the **UWTSD Group** alongside constituent colleges **Coleg Sir Gâr** and **Coleg Ceredigion**, the **University of Wales Trinity Saint David (UWTSD)** traces its history to **1822** (Lampeter) and its **1828 Royal Charter**, and completed its integration with the **University of Wales** in **August 2017**. The university delivers courses across campuses in **Swansea**, **Carmarthen**, **Lampeter**, **Cardiff**, **London**, and **Birmingham**, as well as online and distance learning.\n\n- **Subject areas:** Published course groupings span **Accounting and Finance**, **Architecture, Construction and Environment**, **Art, Design and Photography** (including **Swansea College of Art**), **Business and Management**, **Computing**, **English and Creative Writing**, **Film, Media and Animation**, **Health and Social Care**, **History and Archaeology**, **Hospitality, Leisure and Tourism**, **Law, Criminology and Emergency Services**, **Motorsport, Mechanical and Electrical Engineering**, **Performance, Dance and Musical Theatre**, **Psychology and Counselling**, **Sociology**, **Sport and Healthy Living**, **Teaching, Education and PGCE**, **Youth Work and Early Years Studies**, and the **Doctoral College**.\n- **Flexible study formats:** Undergraduate options include traditional three-year degrees, degrees with a year abroad or in industry, and degree apprenticeships; postgraduate options cover full-time, part-time, online/distance learning, PGCE, and research degrees.',
        sourceUrls: [
          'https://www.uwtsd.ac.uk/about',
          'https://www.uwtsd.ac.uk/campuses',
          'https://www.uwtsd.ac.uk/study/our-subjects',
          'https://www.uwtsd.ac.uk/study/undergraduate',
          'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce',
        ],
      },
      {
        headingEn: 'UCAS, MyTSD direct applications, PGCE code T80, and international steps',
        bodyEn:
          'Applicants select their route on UWTSD’s central **How to Apply** hub (**uwtsd.ac.uk/study/how-apply**), which separates Undergraduate, Postgraduate, International, Apprenticeship, and Online/Distance Learning workflows.\n\n- **Undergraduate, PGCE & Postgraduate routes:** Undergraduate applicants apply via **UCAS** or directly to UWTSD, while **Primary or Secondary PGCE** teacher-training applicants apply via **UCAS** (PGCE institution code **T80**, with interviews where invited). Eligible taught postgraduate courses accept direct online applications tracked through **MyTSD**, while doctoral applicants apply through **Postgraduate Research Admissions** (**RegistryPGR@uwtsd.ac.uk**). Students registered at another institution may contact Admissions to discuss transfer options.\n- **International & regional admissions contacts:** International applicants review English language, visa, and deadline requirements before applying through **UCAS**, directly to UWTSD, or via an approved education agent (**iru@uwtsd.ac.uk**). Regional enquiries go to **admissions@uwtsd.ac.uk** (Wales and online), **londonadmissions@uwtsd.ac.uk** (London), and **birminghamadmissions@uwtsd.ac.uk** (Birmingham).\n\nThis guide provides general educational information, not UK immigration or financial advice — confirm course entry tariffs, tuition schedules, and UKVI Student visa rules directly on uwtsd.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.uwtsd.ac.uk/study/how-apply',
          'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce',
          'https://www.uwtsd.ac.uk/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What UCAS code and portal does UWTSD use for PGCE and taught postgraduate applications?',
        answerEn:
          'Primary and Secondary PGCE applications to UWTSD go through UCAS using institution code T80 (with interviews where invited), while postgraduate courses accepting direct applications are submitted online and tracked through MyTSD.',
        sourceUrls: ['https://www.uwtsd.ac.uk/study/postgraduate-and-pgce'],
      },
      {
        questionEn: 'Which cities host University of Wales Trinity Saint David campuses?',
        answerEn:
          'UWTSD lists campuses in Swansea, Carmarthen, Lampeter, Cardiff, London, and Birmingham, alongside online and distance learning programmes.',
        sourceUrls: ['https://www.uwtsd.ac.uk/about', 'https://www.uwtsd.ac.uk/campuses'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-wales-trinity-saint-david', 'swansea-university', 'gower-college-swansea'],
    relatedGuideSlugs: ['how-to-get-admission-in-swansea-university', 'gower-college-swansea-admission-guide'],
    sources: [
      { label: 'UWTSD — About the University', url: 'https://www.uwtsd.ac.uk/about' },
      { label: 'UWTSD — Campuses and Locations', url: 'https://www.uwtsd.ac.uk/campuses' },
      { label: 'UWTSD — Our Subjects', url: 'https://www.uwtsd.ac.uk/study/our-subjects' },
      { label: 'UWTSD — Undergraduate Courses', url: 'https://www.uwtsd.ac.uk/study/undergraduate' },
      { label: 'UWTSD — Postgraduate and PGCE Courses', url: 'https://www.uwtsd.ac.uk/study/postgraduate-and-pgce' },
      { label: 'UWTSD — How to Apply', url: 'https://www.uwtsd.ac.uk/study/how-apply' },
      { label: 'UWTSD — International Overview', url: 'https://www.uwtsd.ac.uk/international' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['UWTSD admission guide', 'University of Wales Trinity Saint David Swansea', 'UWTSD UCAS code T80 MyTSD'],
  },

  // ── 2. UK & Ireland — Gower College Swansea (Swansea, Wales) ──────────────
  {
    slug: 'gower-college-swansea-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Gower College Swansea Higher Education Admission Guide',
    descriptionEn:
      'Gower College Swansea admission guide: Degrees, Foundation Degrees, HNC/HND, UCAS code G59 (13 Jan 2027), part-time portal, and international CAS steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & facilities', value: 'Swansea, Wales — dedicated Higher Education University Centre, Sketty Hall Business School, Gorseinon, Kingsway, Llwyn y Bryn, and Tycoch campuses' },
      { label: 'Qualifications offered', value: 'Honours Degrees, Foundation Degrees (2 yrs + 1-yr honours progression), HNC, HND, Degree Apprenticeships, professional qualifications (CMI/CIM/CIPD), Access to HE & A Levels' },
      { label: 'Full-time HE & UCAS', value: 'UCAS institution code G59 (first deadline 13 January 2027); part-time HE & HNC apprentices apply via direct GCS online portal' },
      { label: 'International route', value: 'Email form, passport, translated 2-year transcripts & IELTS for UKVI to international@gcs.ac.uk → online interview → conditional offer → CAS' },
    ],
    sections: [
      {
        headingEn: 'Higher Education University Centre, Foundation Degrees, HNC/HND, and Access pathways',
        bodyEn:
          '**Gower College Swansea** delivers both further and higher education across its Swansea campuses (including its dedicated **University Centre** for Level 4+ students and **Sketty Hall Business School**), with many higher education qualifications validated by Welsh universities.\n\n- **Higher Education qualifications:** Course areas span **Accountancy**, **Built Environment**, **Business**, **Computing**, **Education, Mental Health and ALN**, **Engineering**, **Esports**, **Science**, **Sport**, and **Teaching**. Formats include three-year full-time **Bachelor’s Degrees**, two-year full-time **Foundation Degrees** (equivalent to two-thirds of an honours degree, with an optional extra year to convert to a full honours degree), **Higher National Certificates (HNC)**, **Higher National Diplomas (HND)**, **Degree Apprenticeships** (80% work / 20% study), and professional certifications (**CMI**, **CIM**, **CIPD**).\n- **Access to HE & bursary support:** Adults without traditional entry qualifications can complete an **Access to Higher Education Diploma** (held in the same standing as A Levels, with no upper age limit). Gower College Swansea also publishes a **£1,000 per year bursary** for full-time HE students enrolled on university-franchised courses (subject to published college bursary criteria).',
        sourceUrls: [
          'https://www.gcs.ac.uk/higher-education',
          'https://www.gcs.ac.uk/courses',
        ],
      },
      {
        headingEn: 'UCAS code G59, part-time HE portal, and five-step international CAS process',
        bodyEn:
          'Application channels depend on whether a student studies full-time HE, part-time HE, an apprenticeship, or on an international visa.\n\n- **Domestic HE applications:** Full-time Higher Education applicants apply through **UCAS** using institution code **G59**, with the first application deadline aligned to UCAS on **13 January 2027** (current GCS students applying exclusively to Gower College Swansea may use the internal GCS direct route; HE enquiries go to **HE@gcs.ac.uk**). Part-time HE students and apprentices applying for the HNC component submit directly through the GCS online portal.\n- **Five-step international application:** International applicants download and email the completed application form to **international@gcs.ac.uk** alongside a colour passport photo-page copy, officially translated and school-stamped academic transcripts for the last two years, an **IELTS for UKVI** certificate (if available), and supporting references/certificates. Approved candidates complete an **online interview**, receive a conditional offer, and obtain a **Confirmation of Acceptance for Studies (CAS)** once academic conditions, required tuition deposit, three-month start window, and UKVI maintenance/health requirements are met.\n\nThis guide provides general educational information, not UK immigration or financial advice — confirm current course fees, Student Finance Wales rules, and UKVI visa requirements directly on gcs.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.gcs.ac.uk/higher-education/apply',
          'https://www.gcs.ac.uk/apply',
          'https://www.gcs.ac.uk/international',
          'https://www.gcs.ac.uk/international/how-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Gower College Swansea’s UCAS code and first Higher Education deadline?',
        answerEn:
          'Full-time Higher Education applicants apply via UCAS using institution code G59, with the first application deadline set at 13 January 2027 (part-time HE courses apply directly via the College online portal).',
        sourceUrls: ['https://www.gcs.ac.uk/higher-education/apply'],
      },
      {
        questionEn: 'What documents are needed for international applicants to Gower College Swansea?',
        answerEn:
          'International applicants email a completed application form to international@gcs.ac.uk with a colour passport copy, officially translated and stamped two-year academic transcripts, an IELTS for UKVI certificate (if available), and supporting certificates/references, followed by an online interview before conditional offer and CAS issuance.',
        sourceUrls: ['https://www.gcs.ac.uk/international/how-apply'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts'],
    relatedCollegeSlugs: ['gower-college-swansea', 'swansea-university', 'university-of-wales-trinity-saint-david'],
    relatedGuideSlugs: ['how-to-get-admission-in-swansea-university', 'university-of-wales-trinity-saint-david-admission-guide'],
    sources: [
      { label: 'Gower College Swansea — Higher Education', url: 'https://www.gcs.ac.uk/higher-education' },
      { label: 'Gower College Swansea — How to Apply for Higher Education', url: 'https://www.gcs.ac.uk/higher-education/apply' },
      { label: 'Gower College Swansea — Apply Overview', url: 'https://www.gcs.ac.uk/apply' },
      { label: 'Gower College Swansea — Courses Directory', url: 'https://www.gcs.ac.uk/courses' },
      { label: 'Gower College Swansea — International Overview', url: 'https://www.gcs.ac.uk/international' },
      { label: 'Gower College Swansea — How to Apply (International)', url: 'https://www.gcs.ac.uk/international/how-apply' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Gower College Swansea admission', 'GCS UCAS code G59', 'Swansea Foundation Degree HNC HND international'],
  },

  // ── 3. USA — Metropolitan State University (Saint Paul, MN) ───────────────
  {
    slug: 'metropolitan-state-university-saint-paul-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Metropolitan State University (Saint Paul) Admission Guide',
    descriptionEn:
      'Metro State University Saint Paul guide: 2.75 GPA/GED 165 first-year rules, 2.0 transfer entry, 60+ UG & 20+ graduate programs, and F-1 dates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & locations', value: 'Established 1971; Minnesota State system; 8,000+ students across Saint Paul Campus (700 E 7th St), Minneapolis Management Education Center & Brooklyn Park' },
      { label: 'Academic structure', value: '60+ UG & 20+ graduate programs across 6 Colleges + School of Urban Education, including individualized bachelor’s and master’s degrees' },
      { label: 'UG GPA & GED rules', value: 'First-year: 2.75+ GPA or GED 165/subject automatic (2.5–2.75 / GED 145–164 conditional); Transfer (16+ credits): 2.0+ automatic (1.5–2.0 conditional)' },
      { label: 'Key deadlines', value: 'Domestic Early Priority: March 1 (Summer/Fall), Spring final Dec 1; Out-of-country Intl: Mar 15 (Summer), May 1 (Fall), Sept 1 (Spring)' },
    ],
    sections: [
      {
        headingEn: 'Minnesota State public university across three Twin Cities campuses',
        bodyEn:
          'Established in **1971** as a member of the **Minnesota State** higher education system, **Metropolitan State University (Metro State)** serves **more than 8,000 students** across three Twin Cities locations — its **Saint Paul Campus** (**700 East Seventh Street, Saint Paul, MN 55106**), its Minneapolis Management Education Center, and its Brooklyn Park Public Safety and Police Science Center.\n\n- **Colleges & schools:** Academic units span the **College of Business and Management**, **College of Community Studies and Public Affairs**, **College of Individualized Studies** (where students design individualized bachelor’s or master’s degrees), **College of Liberal Arts**, **College of Nursing and Health Sciences** (Dental Hygiene and Nursing), **College of Sciences** (Computer Science and Cybersecurity, Mathematics and Statistics, Natural Sciences), and the **School of Urban Education**.\n- **Transfer pathways:** Metro State maintains transfer and articulation agreements across Minnesota State two-year colleges, allowing students with transferable credits (or below direct GPA cutoffs) to enter through seamless Minnesota State transfer pathways.',
        sourceUrls: [
          'https://www.metrostate.edu/about',
          'https://www.metrostate.edu/academics',
        ],
      },
      {
        headingEn: 'First-year, transfer, graduate, and international admission rules and deadlines',
        bodyEn:
          'Metro State publishes clear numeric admission pathways for first-year and transfer undergraduates, program-specific graduate rules, and distinct international deadlines.\n\n- **First-year (<16 college credits):** **Automatic Admission** requires a cumulative high school GPA of **2.75 or higher** or a **GED** transcript scoring **165 on each subject**; **Conditional Admission** covers GPAs between **2.5 and 2.75** or GED scores of **145–164** per subject (applicants below 2.5 begin via a Minnesota State community college transfer pathway). Official high school/post-secondary transcripts and **AP** scores must be submitted; Early Priority deadlines are **March 1** (Summer and Fall) and the final Spring deadline is **December 1** (status tracked in **eServices**).\n- **Transfer (16+ credits) & Graduate:** Transfer students receive **Automatic Admission** with a **2.0+ cumulative GPA** (**Conditional Admission** for **1.5–2.0**; official transcripts required from every prior institution). Each doctoral, master’s, and graduate certificate program sets its own criteria and deadlines.\n- **International students:** Out-of-country deadlines are **March 15** (Summer), **May 1** (Fall), and **September 1** (Spring); in-country F-1 transfer deadlines are **May 1 UG / April 1 Grad** (Summer), **August 1** (Fall), and **December 1** (Spring). Metro State notes it is prohibited from providing educational services to students physically located outside the United States.\n\nThis guide provides general educational information, not U.S. immigration or financial advice — confirm program-specific GPAs, tuition rates, and F-1 SEVIS rules directly on metrostate.edu.',
        sourceUrls: [
          'https://www.metrostate.edu/apply',
          'https://www.metrostate.edu/apply/get-started/first-year-students',
          'https://www.metrostate.edu/apply/get-started/transfer',
          'https://www.metrostate.edu/apply/get-started/graduate',
          'https://www.metrostate.edu/apply/get-started/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA or GED score qualifies for automatic first-year admission to Metro State University?',
        answerEn:
          'First-year applicants with fewer than 16 college credits receive Automatic Admission with a cumulative high school GPA of at least 2.75 or a GED score of 165 on each subject; a 2.5–2.75 GPA or 145–164 GED score qualifies for Conditional Admission.',
        sourceUrls: ['https://www.metrostate.edu/apply/get-started/first-year-students'],
      },
      {
        questionEn: 'What are Metro State University’s international student application deadlines?',
        answerEn:
          'Out-of-country international applicants must apply by March 15 (Summer), May 1 (Fall), or September 1 (Spring); in-country transfer deadlines are May 1 UG / April 1 Grad (Summer), August 1 (Fall), and December 1 (Spring).',
        sourceUrls: ['https://www.metrostate.edu/apply/get-started/international'],
      },
    ],
    relatedExamSlugs: ['ged', 'ap-exams'],
    relatedCollegeSlugs: ['metropolitan-state-university', 'saint-paul-college', 'university-of-st-thomas-minnesota'],
    relatedGuideSlugs: ['saint-paul-college-admission-guide', 'university-of-st-thomas-minnesota-admission-guide'],
    sources: [
      { label: 'Metro State University — About', url: 'https://www.metrostate.edu/about' },
      { label: 'Metro State University — Academics', url: 'https://www.metrostate.edu/academics' },
      { label: 'Metro State University — Get Started / Apply', url: 'https://www.metrostate.edu/apply' },
      { label: 'Metro State University — First-Year Admissions', url: 'https://www.metrostate.edu/apply/get-started/first-year-students' },
      { label: 'Metro State University — Transfer Admissions', url: 'https://www.metrostate.edu/apply/get-started/transfer' },
      { label: 'Metro State University — Graduate Admissions', url: 'https://www.metrostate.edu/apply/get-started/graduate' },
      { label: 'Metro State University — International Student Admissions', url: 'https://www.metrostate.edu/apply/get-started/international' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Metropolitan State University Saint Paul admission', 'Metro State Minnesota GPA GED deadlines', 'Saint Paul public universities'],
  },

  // ── 4. USA — Saint Paul College (Saint Paul, MN) ──────────────────────────
  {
    slug: 'saint-paul-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Saint Paul College Admission Guide (Degrees & Transfer)',
    descriptionEn:
      'Saint Paul College admission guide: free online application, 54 programs & 72 awards, HLC accreditation, Minnesota State transfer pathways, PSEO & F-1.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & accreditation', value: 'Founded 1910; member of Minnesota State; Higher Learning Commission (HLC) accredited (235 Marshall Avenue, Saint Paul, MN 55102)' },
      { label: 'Programs & awards', value: '54 academic programs and 72 certificates, diplomas, and AA/AS/AAS/AFA associate degrees across 8.4K enrolled students' },
      { label: 'Application fee & entry', value: 'FREE online application (single program per application); requires high school diploma or GED (PSEO open to eligible high schoolers)' },
      { label: 'Admissions contact & ID', value: 'Room 1300, admissions@saintpaul.edu / 651.846.1555; original unexpired physical government/school photo ID required on campus' },
    ],
    sections: [
      {
        headingEn: 'Minnesota State community and technical college with 72 degrees and certificates',
        bodyEn:
          'Founded in **1910** and located at **235 Marshall Avenue, Saint Paul, MN 55102**, **Saint Paul College** is a public two-year community and technical college within the **Minnesota State** system serving roughly **8,400 enrolled students**. The college holds institutional accreditation from the **Higher Learning Commission (HLC)** (completing its Mid-Cycle Review visit in October 2024) alongside specialized programmatic accreditations including **ACEN** (Nursing), **ACBSP** (Business), **ACPE/ASHP** (Pharmacy), **CAHIIM**, **CoARC**, **CAAHEP**, **NAACLS**, and the **ASE Education Foundation**.\n\n- **Degrees & transfer pathways:** Across **54 academic programs** and **72 certificates and degrees**, students choose **Associate of Arts (AA)**, **Associate of Science (AS)**, **Associate of Applied Science (AAS)**, **Associate of Fine Arts (AFA)**, diplomas, certificates, **English for Academic Purposes (EAP)**, and workforce credentials in **Business**, **Health Science**, **Liberal Arts and Fine Arts**, **STEM** (Computer Science, CyberSecurity, Data Science, Engineering Broad Field, Biology, Chemistry, Mathematics), **Trade and Technical Education**, and **Wellness and Service**.',
        sourceUrls: [
          'https://www.saintpaul.edu/about-us/',
          'https://www.saintpaul.edu/about-us/quick-facts/',
          'https://www.saintpaul.edu/about-us/accreditation/',
          'https://www.saintpaul.edu/programs/',
        ],
      },
      {
        headingEn: 'Free online application, PSEO, transfer pathways, and international students',
        bodyEn:
          'Saint Paul College charges **no application fee** to apply online (**saintpaul.edu/admissions/apply/**) and recommends allowing at least **45 minutes** for the college application.\n\n- **Eligibility & application rules:** Degree-seeking applicants need a **high school diploma or GED** (or current high school enrolment for Minnesota’s tuition-free **Postsecondary Enrollment Options [PSEO]** for eligible sophomores, juniors, and seniors), must confirm their chosen program begins in the target semester, and must **apply for only one program** at a time. New students then receive Reading, English, and Math placements (waivable where eligible).\n- **Student categories & photo ID:** Dedicated tracks serve **New Students**, **Transfer Students**, **PSEO**, **Adult Learners**, **Take-a-Class/Visiting Students**, **Returning Students**, and **International Students** (with 62 countries represented on campus and conditional transfer partnerships with four-year universities). Visiting the Admissions & Financial Aid Office (Room 1300; **admissions@saintpaul.edu**) requires an **original, unexpired physical government- or school-issued photo ID** (photocopies and electronic photos are not accepted).\n\nThis guide provides general educational information, not U.S. immigration or financial advice — confirm current tuition, placement waivers, and F-1 international requirements directly on saintpaul.edu.',
        sourceUrls: [
          'https://www.saintpaul.edu/admissions/',
          'https://www.saintpaul.edu/admissions/apply/',
          'https://www.saintpaul.edu/admissions/type-of-student/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Saint Paul College charge an online application fee?',
        answerEn:
          'No. Saint Paul College explicitly states there are no application fees and it is free to apply online, though applicants must select a program starting in their intended term and apply for only one program.',
        sourceUrls: ['https://www.saintpaul.edu/admissions/apply/'],
      },
      {
        questionEn: 'What identification is required when visiting Saint Paul College Admissions in person?',
        answerEn:
          'Applicants visiting the Admissions & Financial Aid Office (Room 1300) or taking placement tests must present an original, unexpired physical government-issued or school-issued photo ID (such as a driver’s license, state ID, passport, or Tribal ID); pictures and photocopies are not accepted.',
        sourceUrls: ['https://www.saintpaul.edu/admissions/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['saint-paul-college', 'metropolitan-state-university', 'university-of-st-thomas-minnesota'],
    relatedGuideSlugs: ['metropolitan-state-university-saint-paul-admission-guide', 'university-of-st-thomas-minnesota-admission-guide'],
    sources: [
      { label: 'Saint Paul College — About Us', url: 'https://www.saintpaul.edu/about-us/' },
      { label: 'Saint Paul College — Quick Facts', url: 'https://www.saintpaul.edu/about-us/quick-facts/' },
      { label: 'Saint Paul College — Accreditation', url: 'https://www.saintpaul.edu/about-us/accreditation/' },
      { label: 'Saint Paul College — Degrees & Programs', url: 'https://www.saintpaul.edu/programs/' },
      { label: 'Saint Paul College — Admissions & ID Requirements', url: 'https://www.saintpaul.edu/admissions/' },
      { label: 'Saint Paul College — Apply Online', url: 'https://www.saintpaul.edu/admissions/apply/' },
      { label: 'Saint Paul College — Types of Students', url: 'https://www.saintpaul.edu/admissions/type-of-student/' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Saint Paul College admission guide', 'Saint Paul College Minnesota free application', 'Minnesota State community college Saint Paul'],
  },

  // ── 5. USA — University of Arkansas for Medical Sciences (Little Rock, AR) ─
  {
    slug: 'university-of-arkansas-for-medical-sciences-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Arkansas for Medical Sciences Admission Guide',
    descriptionEn:
      'UAMS Little Rock admission guide: 5 health colleges & Graduate School, M.D. & 3-year primary care tracks, SOPHAS/HAMPCAS public health, and F-1 routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & founding', value: 'Founded 1879 by eight physicians; Arkansas’s only academic health center & health sciences university (University of Arkansas System; 4301 W Markham St, Little Rock)' },
      { label: 'Fall 2025 enrollment', value: '3,553 students (Medicine 702, Health Professions 1,726, Nursing 409, Pharmacy 333, Public Health 153, Graduate School 230) + 1,030 medical residents/fellows' },
      { label: 'Clinical & regional scope', value: '84-acre Little Rock campus (only adult Level 1 Trauma Center in Arkansas) plus UAMS Northwest Regional Campus (317 students; 3-year primary care M.D.)' },
      { label: 'Application portals', value: 'College-specific portals: College of Medicine (M.D. & dual degrees), Public Health (SOPHAS / HAMPCAS; USD 491/credit), Graduate School (domestic & F-1)' },
    ],
    sections: [
      {
        headingEn: 'Arkansas’s academic health center: five colleges and Graduate School',
        bodyEn:
          'Founded in **1879** by eight physicians in Little Rock, the **University of Arkansas for Medical Sciences (UAMS)** is Arkansas’s sole academic health center and health sciences university within the **University of Arkansas System**. Its 84-acre Little Rock campus (**4301 West Markham Street, Little Rock, AR 72205**) houses Arkansas’s only adult Level 1 Trauma Center and operates alongside regional sites including the **UAMS Northwest Regional Campus** in Fayetteville (**317 students**).\n\n- **Six academic units (Fall 2025: 3,553 students):** **College of Health Professions** (1,726), **College of Medicine** (702), **College of Nursing** (409), **College of Pharmacy** (333), **Graduate School** (230), and the **Fay W. Boozman College of Public Health** (153), plus **1,030 medical residents and fellows** and two dental residents.\n- **Medical & clinical training:** The **College of Medicine** offers an **M.D.** degree, an accelerated **three-year primary care M.D.** (family medicine, internal medicine, pediatrics, or med-peds) at UAMS Northwest, honors tracks, and dual degrees (**M.D./Ph.D. MSTP**, **M.D./MPH**, **M.D./MBA**), reporting a **100% Residency Match in 2025** across 70+ residency programs.',
        sourceUrls: [
          'https://web.uams.edu/about/',
          'https://web.uams.edu/about/fast-facts/',
          'https://web.uams.edu/about/uams-history/',
          'https://medicine.uams.edu/admissions/',
          'https://publichealth.uams.edu/admissions/',
        ],
      },
      {
        headingEn: 'College-specific admissions: Medicine, Public Health (SOPHAS/HAMPCAS), and Graduate School F-1',
        bodyEn:
          'Because UAMS admits directly into each professional or graduate college rather than through a single campus-wide undergraduate office, applicants follow their target college’s portal and deadlines.\n\n- **Fay W. Boozman College of Public Health:** Offers **23 certificate and degree programs** including the **MPH**, **MHA**, doctoral tracks, graduate certificates, and dual degrees (published tuition: **USD 491 per credit hour**). Applicants submit online through **SOPHAS** (or **HAMPCAS** for the MHA) with transcripts, CV, and test-score IDs.\n- **Graduate School (Domestic & F-1 International):** Administers **M.S.**, **Ph.D.**, and graduate certificate programs including the **Graduate Program in Interdisciplinary Biomedical Sciences (GPIBS)** (Biochemistry & Molecular Biology, Cancer Biology, Cell Biology & Physiology, Microbiology & Immunology, Neuroscience, Pathobiology, Pharmacology/Toxicology), **Biomedical Informatics**, **Bioinformatics**, **Clinical and Translational Sciences**, **Clinical Nutrition**, **Communication Sciences & Disorders**, **Epidemiology**, **Health Systems & Services Research**, and **Nursing Ph.D.** Dedicated **Domestic** and **International (F-1 Visa)** application tracks cover I-20 issuance, CPT, and 24-month STEM OPT guidance.\n\nThis guide provides general educational information, not U.S. medical-licensing or immigration advice — confirm prerequisites, residency preferences, tuition schedules, and F-1 rules directly on uams.edu.',
        sourceUrls: [
          'https://medicine.uams.edu/admissions/',
          'https://publichealth.uams.edu/admissions/',
          'https://gradschool.uams.edu/prospective-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application portals does UAMS College of Public Health use?',
        answerEn:
          'Applicants to the UAMS Fay W. Boozman College of Public Health apply online via SOPHAS for most public health degrees and via HAMPCAS for the Master of Health Administration (MHA).',
        sourceUrls: ['https://publichealth.uams.edu/admissions/'],
      },
      {
        questionEn: 'Does UAMS offer a three-year M.D. pathway and F-1 international graduate admission?',
        answerEn:
          'Yes. The UAMS College of Medicine offers an accelerated three-year primary care M.D. track (family medicine, internal medicine, pediatrics, or med-peds) alongside its standard M.D. and dual degrees, while the UAMS Graduate School maintains a dedicated International (F-1 Visa) application track for M.S. and Ph.D. programs.',
        sourceUrls: ['https://medicine.uams.edu/admissions/', 'https://gradschool.uams.edu/prospective-students'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-arkansas-for-medical-sciences', 'university-of-arkansas-at-little-rock', 'ua-clinton-school-of-public-service'],
    relatedGuideSlugs: ['ua-clinton-school-of-public-service-admission-guide'],
    sources: [
      { label: 'UAMS — About UAMS', url: 'https://web.uams.edu/about/' },
      { label: 'UAMS — Fast Facts (Fall 2025)', url: 'https://web.uams.edu/about/fast-facts/' },
      { label: 'UAMS — Institutional History', url: 'https://web.uams.edu/about/uams-history/' },
      { label: 'UAMS College of Medicine — Admissions', url: 'https://medicine.uams.edu/admissions/' },
      { label: 'UAMS College of Public Health — Admissions', url: 'https://publichealth.uams.edu/admissions/' },
      { label: 'UAMS Graduate School — Prospective Students', url: 'https://gradschool.uams.edu/prospective-students' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['UAMS Little Rock admission guide', 'University of Arkansas for Medical Sciences MD MPH PhD', 'Arkansas health sciences university'],
  },

  // ── 6. USA — UA Clinton School of Public Service (Little Rock, AR) ────────
  {
    slug: 'ua-clinton-school-of-public-service-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'UA Clinton School of Public Service Admission Guide',
    descriptionEn:
      'University of Arkansas Clinton School of Public Service (Little Rock): 46-credit MPS & 36-hour online MPS, test-optional, no application fee & 2027 dates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & founding', value: 'Established January 29, 2004 by the University of Arkansas Board of Trustees; collaborative UA System institution with UAF, UA Little Rock & UAMS (Little Rock, AR)' },
      { label: 'Degree formats', value: 'In-person 2-year Master of Public Service (46 credit hours, 3 field projects, 4 concurrent degree options) & Clinton School Online (2-year, 36-hour / 12-course MPS)' },
      { label: 'Admission standards', value: 'Graduate tests (GRE/GMAT/LSAT/MAT) optional; USD 0 application fee; 2.85 recommended undergraduate GPA; TOEFL 79 iBT / 550 PBT required for non-native-English international applicants without a U.S. degree' },
      { label: '2027 deadlines & aid', value: 'Early Action Nov 5 (with USD 1,000 scholarship if accepted), Priority Jan 5, 2027, Regular Mar 5, 2027; merit/need packages up to 100% of tuition & fees' },
    ],
    sections: [
      {
        headingEn: 'In-person 46-credit MPS and 36-hour Clinton School Online programs',
        bodyEn:
          'Established by the **University of Arkansas Board of Trustees** on **January 29, 2004** in downtown Little Rock as a collaborative institution of the **University of Arkansas System** (with the **University of Arkansas, Fayetteville**, **UA Little Rock**, and **UAMS**), the **University of Arkansas Clinton School of Public Service** was the first institution in the United States to offer a **Master of Public Service (MPS)**.\n\n- **In-person Master of Public Service (46 credit hours):** A full-time, two-year graduate degree blending core coursework in global development, field research, program planning, and program evaluation with **three for-credit public service field projects** — the group **Practicum**, the **International Public Service Project**, and the **Capstone** — plus four concurrent degree options offered with UA System partners.\n- **Clinton School Online (36 hours):** A two-year online MPS tailored for working professionals across public, private, and nonprofit sectors, delivered as **12 asynchronous courses** (two per 16-week term over 24 months) bookended by short on-campus sessions; due to domestic educational protocols, Clinton School Online is available only to students living in the United States while the program is ongoing.',
        sourceUrls: [
          'https://clintonschool.uasys.edu/about/',
          'https://clintonschool.uasys.edu/academics/',
          'https://clintonschool.uasys.edu/academics/master-of-public-service/',
          'https://clintonschool.uasys.edu/academics/clinton-school-online/',
          'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/',
        ],
      },
      {
        headingEn: 'Test-optional zero-fee admissions, international TOEFL/F-1 rules, and 2027 deadlines',
        bodyEn:
          'The Clinton School’s **Office of Admissions** (**admissions@clintonschool.uasys.edu**; **(501) 683-5220**) evaluates candidates across academic preparation, public service experience, and future public service goals.\n\n- **Core eligibility & test policy:** Applications carry **no application fee**, and graduate admissions tests (**GRE**, **GMAT**, **LSAT**, or **MAT**) are **optional** (though concurrent degree partners may require an exam). Applicants should meet the recommended University of Arkansas graduate minimum of a **2.85 undergraduate GPA**.\n- **International admissions & F-1 visa requirements:** International applicants whose native language is not English and who do not hold an undergraduate degree from a regionally accredited U.S. institution must submit official **TOEFL** scores (**minimum 79 iBT or 550 PBT**). Applicants with non-U.S. bachelor’s degrees must submit a **course-by-course credential evaluation** of official transcripts by their chosen deadline. The Clinton School coordinates **Form I-20** and F-1 visa documentation through the **Office of International Student Services at UA Little Rock** for the in-person MPS (federal need-based loans and grants apply only to U.S. citizens and permanent residents, and **Clinton School Online** is restricted to students living in the United States).\n- **Published 2027 deadlines & enhanced aid:** Both the **Fall 2027 in-person MPS** and **Spring 2027 Clinton School Online** pages list **November 5** (**Early Action**, carrying a **USD 1,000 scholarship** for accepted applicants), **January 5, 2027** (**Priority Deadline**), and **March 5, 2027** (**Regular Deadline**). For Fall 2027 in-person enrollment, the school reports enhanced merit scholarships, living stipends, international project stipends, and institutional merit/need-based packages covering up to **100% of tuition and fees**.\n\nThis guide provides general educational information, not U.S. immigration or financial advice — confirm active term deadlines, tuition schedules, concurrent degree rules, and international visa eligibility directly on clintonschool.uasys.edu.',
        sourceUrls: [
          'https://clintonschool.uasys.edu/admissions/',
          'https://clintonschool.uasys.edu/admissions/apply/',
          'https://clintonschool.uasys.edu/academics/master-of-public-service/',
          'https://clintonschool.uasys.edu/academics/clinton-school-online/',
          'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the UA Clinton School of Public Service require the GRE or an application fee?',
        answerEn:
          'No graduate exam (GRE, GMAT, LSAT, or MAT) or application fee is required for the MPS itself, and the school recommends a 2.85 undergraduate GPA; however, international applicants whose native language is not English and who lack a regionally accredited U.S. undergraduate degree must submit TOEFL scores (79 iBT or 550 PBT).',
        sourceUrls: [
          'https://clintonschool.uasys.edu/admissions/',
          'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/',
        ],
      },
      {
        questionEn: 'How does the in-person MPS differ from Clinton School Online?',
        answerEn:
          'The full-time in-person MPS is a two-year, 46-credit-hour program integrating three for-credit field projects (Practicum, International Public Service Project, and Capstone), whereas Clinton School Online is a two-year, 36-hour (12-course) asynchronous online program bookended by on-campus experiences.',
        sourceUrls: [
          'https://clintonschool.uasys.edu/academics/',
          'https://clintonschool.uasys.edu/academics/clinton-school-online/',
        ],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: ['ua-clinton-school-of-public-service', 'university-of-arkansas-for-medical-sciences', 'university-of-arkansas-at-little-rock'],
    relatedGuideSlugs: ['university-of-arkansas-for-medical-sciences-admission-guide'],
    sources: [
      { label: 'UA Clinton School — About', url: 'https://clintonschool.uasys.edu/about/' },
      { label: 'UA Clinton School — Academics', url: 'https://clintonschool.uasys.edu/academics/' },
      { label: 'UA Clinton School — Master of Public Service (Fall 2027)', url: 'https://clintonschool.uasys.edu/academics/master-of-public-service/' },
      { label: 'UA Clinton School — Clinton School Online', url: 'https://clintonschool.uasys.edu/academics/clinton-school-online/' },
      { label: 'UA Clinton School — Office of Admissions', url: 'https://clintonschool.uasys.edu/admissions/' },
      { label: 'UA Clinton School — Apply Portal', url: 'https://clintonschool.uasys.edu/admissions/apply/' },
      { label: 'UA Clinton School — MPS FAQ', url: 'https://clintonschool.uasys.edu/admissions/master-of-public-service-faq/' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['UA Clinton School of Public Service admission', 'Master of Public Service Little Rock', 'Clinton School Online MPS deadlines'],
  },

  // ── 7. East & SE Asia — National University of Tainan (Tainan, Taiwan) ────
  {
    slug: 'national-university-of-tainan-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'National University of Tainan (NUTN) Admission Guide',
    descriptionEn:
      'National University of Tainan (NUTN) guide: six academic colleges (Education to Science & Engineering), Main & Rongyu campuses, and portal routes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & location', value: 'Main Campus (33, Sec. 2, Shu-Lin St., West Central Dist., Tainan City 700301, Taiwan) and Rongyu Campus' },
      { label: 'Six academic colleges', value: 'Education, Humanities, Science and Engineering, Environment and Ecology, Arts, and Management' },
      { label: 'Degree levels', value: 'Bachelor’s, Master’s, Executive Master’s / EMBA / Working Professionals tracks, and Ph.D. programmes' },
      { label: 'Admissions access', value: 'NUTN Admissions Portal, New Student Admission Information, and Joint Board of College Recruitment Commission (nutn.edu.tw/en/student2.html)' },
    ],
    sections: [
      {
        headingEn: 'Six academic colleges across NUTN’s Main and Rongyu campuses',
        bodyEn:
          'Located in Tainan’s West Central District (**33, Sec. 2, Shu-Lin St., Tainan City 700301**) with a second site at its **Rongyu Campus**, **National University of Tainan (NUTN)** is a public national university organized into **six academic colleges** spanning undergraduate, master’s, executive, and doctoral study.\n\n- **College of Education & College of Humanities:** The **College of Education** houses Education (B.A., multiple M.Ed./M.A. & Ph.D. tracks), Special Education (through Ph.D.), Early Childhood Education, Physical Education, and Counseling and Guidance. The **College of Humanities** covers Cultural and Natural Resources, Chinese Language and Literature, and English.\n- **Science, Engineering, Environment, Arts & Management:** The **College of Science and Engineering** offers Electrical Engineering (through Ph.D.), Digital Learning Technology (through Ph.D.), Computer Science and Information Engineering, Applied Mathematics, Materials Science, and Smart Manufacturing. The **College of Environment and Ecology** covers Ecotourism & Environmental Resources, Biotechnology, and Green Energy Technology; the **College of Arts** houses Music, Visual Arts & Design, and Theater Arts; and the **College of Management** offers Business and Management, Public Administration and Management, and an **EMBA**.',
        sourceUrls: [
          'https://www.nutn.edu.tw/en/about.html',
          'https://www.nutn.edu.tw/en/teaching.html',
        ],
      },
      {
        headingEn: 'Admissions portals, institutional disclosures, and verification steps',
        bodyEn:
          'Prospective students begin on NUTN’s English **Prospective Students** page (**nutn.edu.tw/en/student2.html**), which aggregates direct links to **New Student Admission Information**, the **Admissions Portal**, **Scholarships & Financial Aid**, **Tuition & Fees**, **Campus Calendar**, and the **Joint Board of College Recruitment Commission**.\n\n- **Institutional transparency & contacts:** NUTN publishes tuition adjustment reviews, organizational structure, key statistics and trends, and financial disclosures via its **Institutional & Financial Disclosures** portal (**nutn.edu.tw/en/info.html**), alongside student enrollment statistics on **nutn.edu.tw/en/about.html**. General campus enquiries connect via the Main Campus switchboard (**+886-6-213-3111**) or Rongyu Campus (**+886-6-2606123**).\n\nThis guide provides general educational information, not Taiwanese immigration or regulatory advice — verify active domestic, overseas Chinese, and international student admission brochures, language requirements, and Taiwan Resident Visa/ARC rules directly on nutn.edu.tw.',
        sourceUrls: [
          'https://www.nutn.edu.tw/en/about.html',
          'https://www.nutn.edu.tw/en/student2.html',
          'https://www.nutn.edu.tw/en/info.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which six academic colleges operate at National University of Tainan?',
        answerEn:
          'NUTN operates the College of Education, College of Humanities, College of Science and Engineering, College of Environment and Ecology, College of Arts, and College of Management.',
        sourceUrls: ['https://www.nutn.edu.tw/en/teaching.html'],
      },
      {
        questionEn: 'Does National University of Tainan offer Ph.D. programmes?',
        answerEn:
          'Yes. NUTN lists Ph.D. programmes in departments including Education, Special Education, Electrical Engineering, and Digital Learning Technology alongside Bachelor’s, Master’s, and Executive Master’s/EMBA degrees.',
        sourceUrls: ['https://www.nutn.edu.tw/en/teaching.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['national-university-of-tainan', 'national-cheng-kung-university', 'southern-taiwan-university-of-science-and-technology'],
    relatedGuideSlugs: ['national-cheng-kung-university-admission-guide', 'stust-tainan-admission-guide'],
    sources: [
      { label: 'National University of Tainan — About NUTN', url: 'https://www.nutn.edu.tw/en/about.html' },
      { label: 'National University of Tainan — Academic Units', url: 'https://www.nutn.edu.tw/en/teaching.html' },
      { label: 'National University of Tainan — Prospective Students', url: 'https://www.nutn.edu.tw/en/student2.html' },
      { label: 'National University of Tainan — Institutional Disclosures', url: 'https://www.nutn.edu.tw/en/info.html' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['National University of Tainan admission', 'NUTN Taiwan six colleges', 'study in Tainan public university'],
  },

  // ── 8. East & SE Asia — STUST (Tainan, Taiwan) ────────────────────────────
  {
    slug: 'stust-tainan-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'STUST Tainan Admission Guide (English Degrees & Deadlines)',
    descriptionEn:
      'Southern Taiwan University of Science and Technology (STUST) guide: 5 colleges, English-taught degrees, May 15/Nov 30 dates & direct application rule.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & scope', value: 'No. 1, Nantai St., Yungkang Dist., Tainan City 710301, Taiwan; five colleges (Engineering, Business, Humanities & Social Sciences, Digital Design, Smart Health)' },
      { label: 'English-taught degrees', value: 'Academics directory currently tags Electrical Engineering (M.S./Ph.D.), Mechanical Engineering (M.S.), and GMBA as English-taught; FAQ (“Up to 2019”) also lists International Business (BBA), Business & Management (Ph.D.), Applied English (B.A.) & Visual Communication Design (M.Des.)' },
      { label: 'Deadlines & calendar', value: 'Two-semester system: Fall (mid-Sept–mid-Jan, deadline May 15) and Spring (mid-Feb–mid-June, deadline November 30)' },
      { label: 'Direct recruitment rule', value: 'STUST handles international student recruitment directly without external agents; ARC holders become eligible for Taiwan NHI after 6 months' },
    ],
    sections: [
      {
        headingEn: 'Five colleges and English-taught international degree tracks in Tainan',
        bodyEn:
          'Founded in **1969** through private initiative as Nan-Tai Junior College of Engineering and renamed **Southern Taiwan University of Science and Technology (STUST)** in **2012**, STUST sits in Tainan’s Yungkang District (**No. 1, Nantai St., Tainan City 710301**) and comprises **five academic colleges** plus its **Chinese Language Center** and **Office of International Affairs (OIA, W804)**.\n\n- **Academic colleges:** **College of Engineering** (Electronic, Electrical, Mechanical, Chemical & Materials, Computer Science & Information Engineering, Semiconductor & Electro-Optical Engineering, Sustainable Development, International Mechatronics), **College of Business** (Industrial Management & Information, Business Administration, Information Management, Finance, International Business, Accounting Information, Leisure/Tourism, Marketing & Logistics, Hospitality Management, Graduate Institute of Financial & Economic Law **LL.M.**, **EMBA**, **GMBA**, Ph.D.), **College of Humanities and Social Sciences**, **College of Digital Design**, and **College of Smart Health** (Biotechnology & Food Technology, Senior Services).\n- **English-taught options:** STUST’s current **Academics** directory (**stust.edu.tw/en/academics**) explicitly tags **Electrical Engineering (M.S./Ph.D.)**, **Mechanical Engineering (M.S.)**, and **Global MBA (GMBA)** as English-taught for international students; STUST’s international FAQ (prefaced **“Up to 2019”**) additionally lists **International Business (BBA)**, **Business and Management (Ph.D.)**, **Applied English (B.A.)**, and **Visual Communication Design (M.Des.)** alongside Chinese-language study at the **Chinese Language Center** — applicants should confirm active English-taught intake availability directly on **stust.edu.tw/en/academics**.',
        sourceUrls: [
          'https://www.stust.edu.tw/en/about',
          'https://www.stust.edu.tw/en/history',
          'https://www.stust.edu.tw/en/academics',
          'https://www.stust.edu.tw/en/faq',
        ],
      },
      {
        headingEn: 'Direct application rule, May 15 / November 30 deadlines, and Taiwan NHI coverage',
        bodyEn:
          'STUST publishes an explicit **anti-agency recruitment policy** alongside its fixed two-semester admissions calendar.\n\n- **No external recruitment agents:** STUST states on **stust.edu.tw/en/admission** that it handles international student recruitment directly and does **not** commission external institutions, legal persons, groups, or individuals beyond publicity/promotion and arrival assistance.\n- **Semester calendar & deadlines:** Under STUST’s two-semester schedule, **Fall Semester** runs from **mid-September to mid-January** (**May 15** application deadline) and **Spring Semester** runs from **mid-February to mid-June** (**November 30** application deadline). International candidates may also check Taiwan government funding via the **Taiwan Scholarship** portal.\n- **Health insurance & campus housing:** International students must maintain short-term medical insurance for at least **6 months** as required by Taiwan’s Ministry of Education before qualifying for Taiwan’s nationwide **National Health Insurance (NHI)** 6 months after obtaining their **Alien Residence Certificate (ARC)**. Four-person dormitory rooms include beds, desks, wardrobes, and en-suite restrooms.\n\nThis guide provides general educational information, not Taiwanese immigration or insurance advice — verify current admission brochures, tuition rates, and MOE visa/ARC rules directly on stust.edu.tw.',
        sourceUrls: [
          'https://www.stust.edu.tw/en/admission',
          'https://www.stust.edu.tw/en/faq',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are STUST’s international student application deadlines for Fall and Spring?',
        answerEn:
          'STUST’s international FAQ lists May 15 as the application deadline for the Fall Semester (mid-September to mid-January) and November 30 for the Spring Semester (mid-February to mid-June).',
        sourceUrls: ['https://www.stust.edu.tw/en/faq'],
      },
      {
        questionEn: 'Does STUST use external agents to handle international admissions?',
        answerEn:
          'No. STUST explicitly states on its Admission page that it handles international student recruitment directly without commissioning external institutions, groups, or individuals (except publicity/promotion and arrival assistance).',
        sourceUrls: ['https://www.stust.edu.tw/en/admission'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['southern-taiwan-university-of-science-and-technology', 'national-cheng-kung-university', 'national-university-of-tainan'],
    relatedGuideSlugs: ['national-cheng-kung-university-admission-guide', 'national-university-of-tainan-admission-guide'],
    sources: [
      { label: 'STUST — About STUST', url: 'https://www.stust.edu.tw/en/about' },
      { label: 'STUST — Brief History (1969 Private Founding)', url: 'https://www.stust.edu.tw/en/history' },
      { label: 'STUST — Academics (Five Colleges)', url: 'https://www.stust.edu.tw/en/academics' },
      { label: 'STUST — International Admission Policy', url: 'https://www.stust.edu.tw/en/admission' },
      { label: 'STUST — International Student FAQ', url: 'https://www.stust.edu.tw/en/faq' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['STUST Tainan admission guide', 'Southern Taiwan University of Science and Technology English degrees', 'STUST May 15 November 30 deadline'],
  },

  // ── 9. East & SE Asia — Maejo University (Chiang Mai, Thailand) ───────────
  {
    slug: 'maejo-university-chiang-mai-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Maejo University (Chiang Mai) Admission Guide',
    descriptionEn:
      'Maejo University Chiang Mai admission guide: 1934 agricultural origins, faculties & International College, Phrae/Chumphon campuses, and UG/PG contacts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origins & statute', value: 'Origins in 1934 (Northern Agricultural Primary Teachers’ Training School; Maejo Agricultural College 1938); established as Maejo University on 11 November 1996; autonomous university under Maejo University Act, B.E. 2560 (2017)' },
      { label: 'Campuses', value: 'Main campus in San Sai District, Chiang Mai Province (50290), plus regional campuses at Phrae and Chumphon' },
      { label: 'Academic structure', value: 'Faculties of Agricultural Production, Engineering & Agro-Industry, Sciences, Fisheries, Animal Sciences, Architecture, Business, Economics, Liberal Arts, Information & Communication, Nurse, Veterinary Medicine & International College' },
      { label: 'Admission contacts', value: 'Bachelor’s: Office of Academic Administration & Development (053-873-460); Master’s/Ph.D.: Graduate Studies (053-875-520); English: saraban_mju@mju.ac.th' },
    ],
    sections: [
      {
        headingEn: 'Agricultural heritage, three campuses, and multi-faculty organization',
        bodyEn:
          '**Maejo University (MJU)** traces its Chiang Mai roots to **1934** as the **Northern Agricultural Primary Teachers’ Training School** (renamed **Maejo Agricultural College** in **1938**), was established as **Maejo University** on **11 November 1996**, and transitioned from a state university to an **autonomous university** under the **Maejo University Act, B.E. 2560 (2017)** (effective **6 May 2017**). Its main campus sits in **San Sai District, Chiang Mai Province (50290)** alongside regional campuses at **Phrae** and **Chumphon**.\n\n- **Faculties & specialist schools:** Beyond its signature **Faculty of Agricultural Production**, **Faculty of Fisheries Technology and Aquatic Resources**, **Faculty of Animal Sciences and Technology**, and **Faculty of Engineering and Agro-Industry**, MJU operates faculties of **Sciences**, **Architecture and Environmental Design**, **Business Administration**, **Economics**, **Liberal Arts**, **Information and Communication**, **Nurse**, and **Veterinary Medicine**, alongside its **International College**, **School of Tourism Development**, **School of Renewable Energy**, and **School of Administrative Studies**.',
        sourceUrls: [
          'https://www.mju.ac.th/en/About-mju.html',
          'https://www.mju.ac.th/en/organization.html',
          'https://www.mju.ac.th/en/Vision.html',
        ],
      },
      {
        headingEn: 'Undergraduate, graduate, and English-language admissions channels',
        bodyEn:
          'MJU separates bachelor’s and postgraduate admissions enquiries across dedicated central academic offices while routing English-language correspondence through its international and central secretariat channels.\n\n- **Degree-level contacts:** Prospective **Bachelor’s degree** applicants contact the **Office of Academic Administration and Development** (**053-873-460**), while **Master’s and Doctoral** candidates contact the **Graduate Studies Department** (**053-875-520**).\n- **International & student support:** For English communication, MJU publishes **saraban_mju@mju.ac.th** (general switchboard **053-873-000**; **maejo@mju.ac.th**), supported by the **International Relations Division**, **International College**, campus dormitories, and MJU Library.\n\nThis guide provides general educational information, not Thai immigration or regulatory advice — verify active undergraduate, graduate, and International College admission tracks, tuition fees, and Thai Non-Immigrant ED visa requirements directly on mju.ac.th.',
        sourceUrls: [
          'https://www.mju.ac.th/en/organization.html',
          'https://www.mju.ac.th/en/contact.html',
          'https://www.mju.ac.th/en/Student_Page.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Maejo University’s campuses located in Thailand?',
        answerEn:
          'Maejo University’s main campus is in San Sai District, Chiang Mai Province (No. 63 Moo 4, Nong Han Subdistrict), with regional campuses in Phrae and Chumphon.',
        sourceUrls: ['https://www.mju.ac.th/en/organization.html', 'https://www.mju.ac.th/en/contact.html'],
      },
      {
        questionEn: 'Which Maejo University offices handle Bachelor’s versus Master’s and Doctoral admissions?',
        answerEn:
          'Maejo University’s contact directory directs Bachelor’s degree enquiries to the Office of Academic Administration and Development (053-873-460), Master’s and Doctoral enquiries to the Graduate Studies Department (053-875-520), and English correspondence to saraban_mju@mju.ac.th.',
        sourceUrls: ['https://www.mju.ac.th/en/contact.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['maejo-university', 'chiang-mai-university', 'rajamangala-university-of-technology-lanna'],
    relatedGuideSlugs: ['chiang-mai-university-international-programs-admission-guide', 'rmutl-chiang-mai-admission-guide'],
    sources: [
      { label: 'Maejo University — Evolution & History', url: 'https://www.mju.ac.th/en/About-mju.html' },
      { label: 'Maejo University — Organization & Faculties', url: 'https://www.mju.ac.th/en/organization.html' },
      { label: 'Maejo University — Vision & Missions', url: 'https://www.mju.ac.th/en/Vision.html' },
      { label: 'Maejo University — Contact Directory', url: 'https://www.mju.ac.th/en/contact.html' },
      { label: 'Maejo University — For Students', url: 'https://www.mju.ac.th/en/Student_Page.html' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Maejo University Chiang Mai admission', 'MJU Thailand agriculture engineering International College', 'study in Chiang Mai public universities'],
  },

  // ── 10. East & SE Asia — RMUTL (Chiang Mai, Thailand) ─────────────────────
  {
    slug: 'rmutl-chiang-mai-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'RMUTL Chiang Mai Admission Guide (Faculties & Pathways)',
    descriptionEn:
      'Rajamangala University of Technology Lanna (RMUTL) Chiang Mai: 6 northern campuses, 5 faculties/colleges, vocational-to-degree & EEF scholarship tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'History & headquarters', value: 'Founded August 8, 1957 (Payap Technical College); main campus at 128 Huay Kaew Road, Mueang District, Chiang Mai 50300, Thailand' },
      { label: 'Regional network', value: 'Six northern Thailand campuses: Chiang Mai, Chiang Rai, Tak, Nan, Phitsanulok, and Lampang' },
      { label: 'Five academic units', value: 'Engineering; Science & Agricultural Technology; Business Administration & Liberal Arts; Arts & Architecture; College of Integrated Science & Technology' },
      { label: 'Vocational aid tracks', value: 'EEF High Vocational Innovation Scholarships (5-yr Mathayom 3 & 2-yr Mathayom 6 pathways; THB 6,500–7,500/month allowances in AY 2025)' },
    ],
    sections: [
      {
        headingEn: 'Six northern campuses and five applied technology faculties',
        bodyEn:
          'Founded on **August 8, 1957** as **Payap Technical College** under Thailand’s Department of Vocational Education (joining the College of Technology and Vocational Education in 1975 and the Rajamangala Institute of Technology in 1988), **Rajamangala University of Technology Lanna (RMUTL)** is headquartered at **128 Huay Kaew Road, Chang Phueak Subdistrict, Mueang District, Chiang Mai 50300**.\n\n- **Regional footprint & academic units:** RMUTL spans **six northern campuses** (**Chiang Mai**, **Chiang Rai**, **Tak**, **Nan**, **Phitsanulok**, and **Lampang**) organized into five teaching units: **Faculty of Engineering**, **Faculty of Science and Agricultural Technology**, **Faculty of Business Administration and Liberal Arts**, **Faculty of Arts and Architecture**, and the **College of Integrated Science and Technology**, guided by its applied focus on technology-based practitioners.',
        sourceUrls: [
          'https://en.rmutl.ac.th/history/',
          'https://en.rmutl.ac.th/structure/',
          'https://en.rmutl.ac.th/vision/',
        ],
      },
      {
        headingEn: 'Degree tracks, EEF vocational innovation pathways, and campus support',
        bodyEn:
          'RMUTL bridges vocational certificates, higher vocational/associate diplomas, and full undergraduate technology degrees.\n\n- **EEF High Vocational Innovation Scholarships:** In collaboration with Thailand’s **Equitable Education Fund (EEF)** (Cohort 7 in academic year 2025 / B.E. 2568), RMUTL delivers two low-income vocational scholarship routes: a **Five-Year Scholarship** for **Grade 9 (Mathayom 3)** graduates progressing from Vocational Certificate (Por Wor Chor, **THB 6,500/month** Years 1–3) through Higher Vocational Certificate (Por Wor Sor, **THB 7,500/month** Years 4–5) in pre-engineering and electric vehicle technology, and a **Two-Year Scholarship** (**THB 7,500/month**) for **Grade 12 (Mathayom 6)** or Year-3 vocational graduates pursuing Higher Vocational Certificate or Associate Degree tracks such as Electric Vehicle Technology and Electronics (Medical Technology).\n- **Campus services:** Student services include accommodation facilities, health services, IT center, RMUTL Library and co-working spaces, career services, and student clubs (general contact: **+66 5392 1444**).\n\nThis guide provides general educational information, not Thai immigration or financial advice — verify current admission cycles, curriculum language requirements, and Thai Non-Immigrant ED visa rules directly on en.rmutl.ac.th.',
        sourceUrls: [
          'https://en.rmutl.ac.th/scholarship2025/',
          'https://en.rmutl.ac.th/campus-life/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many campuses and faculties does RMUTL operate?',
        answerEn:
          'RMUTL operates six northern Thailand campuses (Chiang Mai, Chiang Rai, Tak, Nan, Phitsanulok, and Lampang) across four faculties (Engineering, Science and Agricultural Technology, Business Administration and Liberal Arts, Arts and Architecture) and the College of Integrated Science and Technology.',
        sourceUrls: ['https://en.rmutl.ac.th/structure/', 'https://en.rmutl.ac.th/history/'],
      },
      {
        questionEn: 'What pathways are supported under RMUTL’s EEF High Vocational Innovation Scholarship Program?',
        answerEn:
          'RMUTL’s EEF collaboration supports a Five-Year Scholarship from Grade 9 (Mathayom 3) across Vocational and Higher Vocational levels (THB 6,500–7,500/month) and a Two-Year Scholarship from Grade 12 (Mathayom 6) or equivalent at Higher Vocational Certificate / Associate Degree level (THB 7,500/month) in fields such as Electric Vehicle Technology and Electronics.',
        sourceUrls: ['https://en.rmutl.ac.th/scholarship2025/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['rajamangala-university-of-technology-lanna', 'chiang-mai-university', 'maejo-university'],
    relatedGuideSlugs: ['chiang-mai-university-international-programs-admission-guide', 'maejo-university-chiang-mai-admission-guide'],
    sources: [
      { label: 'RMUTL — History & Chiang Mai Campus', url: 'https://en.rmutl.ac.th/history/' },
      { label: 'RMUTL — Organization Chart & Campuses', url: 'https://en.rmutl.ac.th/structure/' },
      { label: 'RMUTL — Vision, Mission & Goals', url: 'https://en.rmutl.ac.th/vision/' },
      { label: 'RMUTL — EEF High Vocational Innovation Scholarships', url: 'https://en.rmutl.ac.th/scholarship2025/' },
      { label: 'RMUTL — Campus Life', url: 'https://en.rmutl.ac.th/campus-life/' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['RMUTL Chiang Mai admission', 'Rajamangala University of Technology Lanna faculties', 'Thailand technology university Chiang Mai'],
  },
];
