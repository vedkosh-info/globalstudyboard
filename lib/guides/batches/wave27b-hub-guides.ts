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

  // ── 11. India — Gangadhar Meher University (Sambalpur, Odisha) ────────────
  {
    slug: 'gangadhar-meher-university-sambalpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Gangadhar Meher University (GMU) Sambalpur Admission Guide',
    descriptionEn:
      'Gangadhar Meher University (GMU) Sambalpur guide: 28 UG, 26 PG & 23 Ph.D. programmes, integrated B.Ed., self-financing BBA/BSc-IST & 2026–27 notices.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Heritage & elevation', value: 'Originated 1944 (Sambalpur College; renamed Gangadhar Meher College 1949; autonomous 1991); elevated to state unitary university on 30 May 2015' },
      { label: 'Recognition & scale', value: 'UGC Section 2(f) & 12(B) recognized; NAAC A grade (2015); 6,449 students across 28 UG, 26 PG & 23 Ph.D. programmes at Amruta Vihar, Sambalpur' },
      { label: 'Programme breadth', value: 'UG/PG Arts, Science & Commerce, Integrated B.A. B.Ed. & B.Sc. B.Ed., Self-Finance BBA & B.Sc.-IST, MBA, MBA (FM), MCA, and Ph.D.' },
      { label: 'Admissions governance', value: 'Dedicated UG, PG & Ph.D. admission convenors under P.G. Council Chairman (pgc@gmuniversity.ac.in; info@gmuniversity.ac.in)' },
    ],
    sections: [
      {
        headingEn: 'Unitary state university in Sambalpur with 77 UG, PG, and Ph.D. programmes',
        bodyEn:
          'Tracing its origins to **1944** as Sambalpur College (renamed Gangadhar Meher College in 1949, introducing postgraduate courses in 1964 and autonomous status in 1991), **Gangadhar Meher University (GMU)** was elevated into a state unitary university on **30 May 2015** by Government of Odisha order (**No. 11598/HE**). Recognized by the **UGC under Sections 2(f) and 12(B)** and accredited with a **NAAC A grade** in 2015, GMU operates at **Amruta Vihar, Sambalpur (768004)** with **6,449 students**, 9 hostels, 4 IT labs, a Central Instrumentation Facility, and a 1,200-seat auditorium.\n\n- **Undergraduate & Integrated tracks (28 UG):** Regular **UG Arts** (15 subjects from Anthropology and Economics to Political Science, Psychology, and Statistics), **UG Science** (9 subjects including Botany, Chemistry, Computer Science, Physics, and Zoology), **UG Commerce (B.Com.)**, **Integrated B.A. B.Ed. and B.Sc. B.Ed.**, and **UG Self-Finance** **BBA** and **B.Sc.-IST**.\n- **Postgraduate & Doctoral tracks (26 PG / 23 Ph.D.):** Postgraduate degrees span Arts, Science, Commerce, Biotechnology, Computer Science, Library & Information Science, **MBA**, **MBA (FM)**, and **MCA**, alongside **Ph.D.** programmes across 22+ departments and certificate courses such as Geriatric Care.',
        sourceUrls: [
          'https://www.gmuniversity.ac.in/about-the-university.php',
          'https://www.gmuniversity.ac.in/recognition-approval.php',
          'https://www.gmuniversity.ac.in/programme-offered.php',
        ],
      },
      {
        headingEn: 'UG, PG, self-financing, and 2026–27 Ph.D. admission portals',
        bodyEn:
          'GMU organizes admissions through dedicated **UG**, **PG**, and **Ph.D. Admission Convenors** coordinated by the **Office of the P.G. Council Chairman** (**pgc@gmuniversity.ac.in**).\n\n- **Published admission channels:** The university website publishes separate admission sections for **UG Admission**, **PG Admission**, **UG Self-Financing** prospectuses/application forms, and **Ph.D. Admission 2026–27** (including the **Ph.D. Admission Bulletin 2026**, application forms, admit cards, and fee-structure notices).\n- **Academic governance & student portal:** GMU operates under the Odisha Universities Act, 1989 and First Statute, 1990, with **SAMARTH** e-governance, DigiLocker integration, and scholarship notifications (such as Odisha’s Krishi Vidya Nidhi Yojana) posted on **gmuniversity.ac.in**.\n\nThis guide provides general educational information, not regulatory or financial advice — confirm active UG and PG admission schedules, self-financing forms, Ph.D. entrance notices, and fee structures directly on gmuniversity.ac.in.',
        sourceUrls: [
          'https://www.gmuniversity.ac.in/oic-admission.php',
          'https://www.gmuniversity.ac.in/phd-admission-2025-26.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Gangadhar Meher University offer integrated B.Ed., BBA, MBA, and MCA programmes?',
        answerEn:
          'Yes. GMU’s Programmes Offered schedule lists Integrated B.A. B.Ed. and B.Sc. B.Ed., self-financing BBA and B.Sc.-IST, MBA, MBA (FM), MCA, and regular UG, PG, and Ph.D. degrees across Arts, Science, and Commerce.',
        sourceUrls: ['https://www.gmuniversity.ac.in/programme-offered.php'],
      },
      {
        questionEn: 'When was Gangadhar Meher University established and what UGC recognitions does it hold?',
        answerEn:
          'GMU was elevated to a unitary state university on 30 May 2015 from Gangadhar Meher Autonomous College (originally founded in 1944 as Sambalpur College) and holds UGC Section 2(f) and Section 12(B) recognition.',
        sourceUrls: [
          'https://www.gmuniversity.ac.in/about-the-university.php',
          'https://www.gmuniversity.ac.in/recognition-approval.php',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['gangadhar-meher-university-sambalpur', 'iim-sambalpur', 'vssut-burla-sambalpur'],
    relatedGuideSlugs: ['how-to-get-admission-in-iim-sambalpur', 'vssut-burla-sambalpur-admission-guide'],
    sources: [
      { label: 'GMU Sambalpur — About the University', url: 'https://www.gmuniversity.ac.in/about-the-university.php' },
      { label: 'GMU Sambalpur — UGC 2(f) & 12(B) Recognition', url: 'https://www.gmuniversity.ac.in/recognition-approval.php' },
      { label: 'GMU Sambalpur — Programmes Offered', url: 'https://www.gmuniversity.ac.in/programme-offered.php' },
      { label: 'GMU Sambalpur — OIC of Admission', url: 'https://www.gmuniversity.ac.in/oic-admission.php' },
      { label: 'GMU Sambalpur — Ph.D. Admission 2026–27', url: 'https://www.gmuniversity.ac.in/phd-admission-2025-26.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Gangadhar Meher University Sambalpur admission', 'GMU Odisha UG PG PhD courses', 'Sambalpur state universities'],
  },

  // ── 12. India — VSSUT Burla (Sambalpur, Odisha) ───────────────────────────
  {
    slug: 'vssut-burla-sambalpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'VSSUT Burla (Sambalpur) Admission Guide (OJEE, JEE & GATE)',
    descriptionEn:
      'Veer Surendra Sai University of Technology (VSSUT) Burla admission guide: B.Tech. & B.Arch. via OJEE/JEE Main, M.Tech. via GATE, MCA, M.Sc. & Ph.D. tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Origins & statute', value: 'Founded 12 August 1956 as UCE Burla (Odisha’s first engineering college); converted to unitary state university under Orissa Act 9 of 2009 (1 July 2009)' },
      { label: 'Recognition & campus', value: 'UGC Section 22 & Section 12(B) recognized; AICTE & CoA approved; ~300-acre campus in Burla, Sambalpur (10 km from Sambalpur, near Hirakud Dam)' },
      { label: 'Published intakes', value: '4-yr B.Tech. (11 branches incl. CSE AI & ML; 960 base / 1,114 total), 5-yr B.Arch. (20), 2-yr M.Tech. (360), MCA (30), M.Sc. (72), 5-yr Int. M.Sc. (54) & Ph.D.' },
      { label: 'Admission exams', value: 'B.Tech./LE/MCA/B.Arch.: OJEE / JEE (Main); M.Tech.: GATE (vacant seats Non-GATE); M.Sc.: Career Assessment; Int. M.Sc. & Ph.D.: VSSUT/OJEE exam' },
    ],
    sections: [
      {
        headingEn: 'Odisha’s oldest engineering campus: AICTE/CoA programmes and intakes',
        bodyEn:
          'Established on **12 August 1956** as **University College of Engineering (UCE), Burla** — Odisha’s first engineering college — and reconstituted as a non-affiliating state unitary university under **Orissa Act 9 of 2009** (in force **1 July 2009**), **Veer Surendra Sai University of Technology (VSSUT)** occupies nearly **300 acres** in Burla, Sambalpur (near Hirakud Dam; **registrar@vssut.ac.in**). VSSUT holds **UGC Section 22** degree-awarding authority and **Section 12(B)** recognition.\n\n- **Undergraduate programmes:** 4-year AICTE-approved **B.Tech.** (960 base intake / 1,114 total including Government of India Nominee, Tuition Fee Waiver, and Lateral Entry seats) across **Chemical**, **Civil**, **Computer Science & Engineering** (including **IT** merged with CSE w.e.f. 2024–25), **CSE (Artificial Intelligence and Machine Learning)** (started 2024), **Electrical**, **EEE**, **Electronics & TC**, **Mechanical**, **Metallurgical & Materials**, and **Production Engineering** (many branches NBA-accredited), plus a 5-year Council of Architecture-approved **B.Arch.** (20 intake) and 5-year **Integrated M.Sc.** (54 intake across Chemistry, Mathematics, and Physics). Note that the 5-year B.Tech.–M.Tech. Dual Degree tracks were closed from 2022–23.\n- **Postgraduate & Doctoral programmes:** 2-year **M.Tech.** (360 total intake across 20 specializations), 2-year NBA-accredited **MCA** (30 intake), 2-year **M.Sc.** (72 intake in Chemistry, Applied Mathematics, and Applied Physics), and **Ph.D.** programmes across engineering, architecture, and sciences.',
        sourceUrls: [
          'https://www.vssut.ac.in/history.php',
          'https://www.vssut.ac.in/academic-courses.php',
        ],
      },
      {
        headingEn: 'Mode of admission: OJEE, JEE Main, GATE, Career Assessment, and Ph.D. cycles',
        bodyEn:
          'VSSUT’s official **Mode of Admission** schedule (**vssut.ac.in/admission.php**) maps each degree level to its statutory entrance examination or selection method.\n\n- **B.Tech., Lateral Entry, MCA & B.Arch.:** Admission to 4-year **B.Tech.**, **B.Tech. (Lateral Entry)**, **MCA**, and 5-year **B.Arch.** is conducted through **OJEE / JEE (Main)** counselling.\n- **M.Tech.:** A **valid GATE score** is required for 2-year M.Tech. admission, with vacant seats in M.Tech. specializations filled through Non-GATE admissions.\n- **M.Sc., Integrated M.Sc. & Ph.D.:** 2-year **M.Sc.** admits through **Career Assessment** in July every year; 5-year **Integrated M.Sc.** admits through the entrance exam conducted by **VSSUT / OJEE / OJEE(Main)** in July; and **Ph.D.** programmes admit via the **VSSUT entrance exam followed by interview** in **July and January** every year.\n\nThis guide provides general educational information, not regulatory or financial advice — confirm active OJEE counselling dates, JEE Main/GATE cutoffs, semester fee structures, and seat matrices directly on vssut.ac.in.',
        sourceUrls: [
          'https://www.vssut.ac.in/admission.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which exams are accepted for B.Tech., B.Arch., MCA, and M.Tech. admission at VSSUT Burla?',
        answerEn:
          'VSSUT conducts 4-year B.Tech., B.Tech. Lateral Entry, MCA, and 5-year B.Arch. admissions through OJEE / JEE (Main), while 2-year M.Tech. requires a valid GATE score (with vacant seats filled by Non-GATE candidates).',
        sourceUrls: ['https://www.vssut.ac.in/admission.php'],
      },
      {
        questionEn: 'Does VSSUT Burla still admit students into its 5-year B.Tech.–M.Tech. Dual Degree programmes?',
        answerEn:
          'No. VSSUT’s Academic Courses table records the closure of its 5-year B.Tech. & M.Tech. Dual Degree programmes from 2022–23, while continuing 4-year B.Tech., 5-year B.Arch., 5-year Integrated M.Sc., M.Tech., MCA, M.Sc., and Ph.D. programmes.',
        sourceUrls: ['https://www.vssut.ac.in/academic-courses.php'],
      },
    ],
    relatedExamSlugs: ['ojee', 'jee-main', 'gate'],
    relatedCollegeSlugs: ['vssut-burla-sambalpur', 'iim-sambalpur', 'gangadhar-meher-university-sambalpur'],
    relatedGuideSlugs: ['how-to-get-admission-in-iim-sambalpur', 'gangadhar-meher-university-sambalpur-admission-guide'],
    sources: [
      { label: 'VSSUT Burla — About & History (1956 UCE / 2009 Act)', url: 'https://www.vssut.ac.in/history.php' },
      { label: 'VSSUT Burla — Academic Courses & Intake Matrix', url: 'https://www.vssut.ac.in/academic-courses.php' },
      { label: 'VSSUT Burla — Mode of Admission', url: 'https://www.vssut.ac.in/admission.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['VSSUT Burla admission guide', 'VSSUT Sambalpur OJEE JEE Main GATE', 'Veer Surendra Sai University of Technology courses'],
  },

  // ── 13. India — Dr. NTR University of Health Sciences (Vijayawada, AP) ────
  {
    slug: 'dr-ntr-university-of-health-sciences-vijayawada-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Dr. NTR University of Health Sciences Admission Guide',
    descriptionEn:
      'Dr. NTR University of Health Sciences (NTRUHS) Vijayawada: 503 affiliated colleges across MBBS, BDS, AYUSH, Nursing, Physiotherapy & CQ/MQ counselling.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Statutory founding', value: 'Constituted by Andhra Pradesh Act 6 of 1986 (effective 1 November 1986); headquartered at Vijayawada (520008); renamed under Act 16 of 2006' },
      { label: 'Affiliated network', value: 'Expanded from 27 colleges at inception to 503 affiliated colleges statewide (supported by NTR MEDNET digital library consortium)' },
      { label: 'Health streams', value: 'UG, PG, Super Speciality, Ph.D. & PDF courses across Modern Medicine, Dental Surgery, AYUSH, Nursing, Physiotherapy & Paramedical Sciences' },
      { label: 'Counselling portal', value: 'Competent Authority Quota (CQ) & Management Quota (MQ, incl. NRI category) notifications and web-options allotments on drntr.uhsap.in' },
    ],
    sections: [
      {
        headingEn: 'Statewide health sciences affiliating university headquartered in Vijayawada',
        bodyEn:
          'Constituted by the Government of Andhra Pradesh under the **University of Health Sciences Act, 1986 (Act 6 of 1986)** — coming into force on **1 November 1986** with headquarters at **Vijayawada** (near Ramavarappadu, Vijayawada 520008; **registrar.drntr@uhsap.in**) — **Dr. NTR University of Health Sciences (NTRUHS)** regulates health sciences curricula, inspections, affiliations, and degree conferrals across Andhra Pradesh.\n\n- **Affiliated network & academic scope:** Growing from 27 colleges at inception to **503 affiliated colleges**, NTRUHS awards **UG, PG, Super Speciality, Ph.D., and Post-Doctoral Fellowship (PDF)** qualifications across **Modern Medicine** (**MBBS**, **MD/MS**, Super Speciality), **Dental Surgery** (**BDS**, **MDS**), **AYUSH** (**Ayurveda**, **Unani**, **Homeopathy**, **Naturopathy**), **Nursing** (**B.Sc. Nursing**, **Post Basic**, **M.Sc. Nursing**), **Physiotherapy** (**BPT**, **MPT**), and **Allied/Paramedical Sciences** (**MLT** and related degrees).\n- **Digital library & academic oversight:** The university’s **NTR MEDNET** consortium (launched July 2008) provides e-journals and e-books across member teaching institutions and participates in the National Medical Library’s Electronic Resources in Medicine consortium.',
        sourceUrls: [
          'https://drntr.uhsap.in/index/About',
          'https://drntr.uhsap.in/index/Academics',
          'https://drntr.uhsap.in/index/notification_admission',
        ],
      },
      {
        headingEn: 'Competent Authority Quota, Management Quota, and web-options counselling',
        bodyEn:
          'Admissions to affiliated medical, dental, AYUSH, nursing, physiotherapy, and allied healthcare colleges run through centralized online notifications published on **drntr.uhsap.in/index/notification_admission**.\n\n- **Quotas & phase-wise counselling (2026–27):** NTRUHS publishes separate notifications, prospectuses, provisional and final merit lists, certificate-verification instructions, seat matrices, and phase-wise **web-options** allotments for **Competent Authority Quota (CQ)** seats (including in-service and non-service PG categories) and **Management Quota (MQ)** seats (including NRI-category stray vacancy rounds).\n- **Tracking active rounds:** Because each stream (MBBS/BDS, PG Medical/Dental, UG/PG AYUSH, MPT, and Allied Healthcare) runs distinct multi-phase, mop-up, and stray-vacancy timelines plus security-deposit refund notices, applicants must monitor the live admissions notification board daily during counselling.\n\nThis guide provides general educational information, not regulatory or legal advice — confirm active national entrance eligibility, Andhra Pradesh domicile/quota rules, fee orders, and counselling schedules directly on drntr.uhsap.in.',
        sourceUrls: [
          'https://drntr.uhsap.in/index/notification_admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which health sciences streams fall under Dr. NTR University of Health Sciences, Vijayawada?',
        answerEn:
          'NTRUHS offers UG, PG, Super Speciality, Ph.D., and Post-Doctoral Fellowship courses through its affiliated colleges across Modern Medicine, Dental Surgery, Ayurveda, Unani, Homeopathy, Naturopathy, Nursing, Physiotherapy, and Allied/Paramedical Sciences.',
        sourceUrls: ['https://drntr.uhsap.in/index/About'],
      },
      {
        questionEn: 'How are seats allotted through NTRUHS counselling?',
        answerEn:
          'NTRUHS publishes official prospectuses, merit lists after certificate verification, seat matrices, and phase-wise web-options allotments for both Competent Authority Quota (CQ) and Management Quota (MQ, including NRI category) seats on drntr.uhsap.in/index/notification_admission.',
        sourceUrls: ['https://drntr.uhsap.in/index/notification_admission'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['dr-ntr-university-of-health-sciences-vijayawada', 'spa-vijayawada', 'siddhartha-academy-of-higher-education-vijayawada'],
    relatedGuideSlugs: ['how-to-get-admission-in-spa-vijayawada', 'siddhartha-academy-of-higher-education-vijayawada-admission-guide'],
    sources: [
      { label: 'NTRUHS Vijayawada — About Us', url: 'https://drntr.uhsap.in/index/About' },
      { label: 'NTRUHS Vijayawada — Academic Wing', url: 'https://drntr.uhsap.in/index/Academics' },
      { label: 'NTRUHS Vijayawada — Admissions Notifications (2026–27)', url: 'https://drntr.uhsap.in/index/notification_admission' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Dr NTR University of Health Sciences Vijayawada admission', 'NTRUHS Andhra Pradesh MBBS BDS AYUSH counselling', 'Vijayawada medical university'],
  },

  // ── 14. India — Siddhartha Academy of Higher Education (Vijayawada, AP) ───
  {
    slug: 'siddhartha-academy-of-higher-education-vijayawada-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Siddhartha Academy of Higher Education Admission Guide',
    descriptionEn:
      'Siddhartha Academy of Higher Education (SAHE, formerly VRSEC) Vijayawada: 2024 Deemed status, 5 schools, 2026–27 B.Tech., Law, MBA/MCA & Ph.D. intakes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Legacy & Deemed status', value: 'Originated 1977 as V.R. Siddhartha Engineering College (VRSEC); declared Deemed-to-be-University under UGC Act Section 3 effective 11 March 2024' },
      { label: 'Five schools', value: 'V.R. Siddhartha School of Engineering, School of Science, School of Management, School of Arts & Commerce, and School of Law (Vijayawada)' },
      { label: '2026–27 UG intakes', value: 'B.Tech. (CSE 420, ECE 240, AI&DS 180, AI&ML 180, EEE 120, EIE 120, CE 60, ME 60), BBA (60), LL.B. (180), B.A. LL.B. (120), B.B.A. LL.B. (60), B.Com./B.Sc. Hons.' },
      { label: 'PG, Ph.D. & enquiry', value: 'M.Tech. (6 tracks × 12), MBA (60), MCA (60), LL.M. (2 tracks × 20), and Ph.D.; B.Tech. SEEE & admissions: admissions@siddhartha.edu.in' },
    ],
    sections: [
      {
        headingEn: 'From VRSEC (1977) to five-school Deemed-to-be-University in Vijayawada',
        bodyEn:
          'Founded in **1977** as **Velagapudi Ramakrishna Siddhartha Engineering College (VRSEC)** — the first self-financed private engineering college in erstwhile undivided Andhra Pradesh — **Siddhartha Academy of Higher Education (SAHE)** was declared a **Deemed-to-be-University** under **Section 3 of the UGC Act, 1956** by the Ministry of Education, Government of India, effective **11 March 2024**.\n\n- **Five specialized schools:** **V.R. Siddhartha School of Engineering**, **School of Science**, **School of Management**, **School of Arts & Commerce**, and **School of Law**.\n- **2026–27 undergraduate portfolio:** Four-year **B.Tech.** programmes (with cross-branch **Minors** and **Honours** pathways) cover **CSE** (420 intake), **ECE** (240), **CSE (AI & DS)** (180), **CSE (AI & ML)** (180), **EEE** (120), **EIE** (120), **Civil** (60), and **Mechanical Engineering** (60). Non-engineering UG degrees include **BBA** (60, new 2026), 3-year **LL.B.** (180), 5-year integrated **B.A. LL.B.** (120) and **B.B.A. LL.B.** (60), **B.Com. Honours (Computer Applications)** (40), and **B.Sc. Honours (Computer Science)** (60 standard + 60 Apprentice Embedded Degree Programme).',
        sourceUrls: [
          'https://siddhartha.edu.in/overview/',
          'https://siddhartha.edu.in/schools/',
          'https://siddhartha.edu.in/academic-programs/',
          'https://siddhartha.edu.in/school-of-eng/',
          'https://siddhartha.edu.in/school-of-law/',
        ],
      },
      {
        headingEn: 'Postgraduate degrees, Ph.D. disciplines, and SEEE/counselling channels',
        bodyEn:
          'SAHE combines engineering, computing, management, and newly expanded legal education across postgraduate and doctoral levels.\n\n- **Postgraduate & Doctoral tracks:** Published 2026–27 PG intakes span **M.Tech.** (12 seats each in Automated Manufacturing Systems, Structural Engineering, VLSI Design, Signal Processing & Communications, Cyber Security, and Artificial Intelligence & Data Science), **MBA** (60), **MCA** (60), and **LL.M.** (20 seats each in **Corporate Law & Intellectual Property Rights** and **Constitutional Law & Administrative Law**). Full-time and part-time **Ph.D.** coursework syllabi published on **ph-d-programmes/** span Chemistry, Civil Engineering, CSE & Allied, ECE, EEE, English, Mathematics, Management, Mechanical Engineering, and Physics; the **School of Law** separately lists full-time and part-time **Ph.D. in Law**.\n- **Admissions enquiries & schedules:** SAHE’s Admissions hub lists the **B.Tech. – SEEE** exam pattern and syllabus, **B.Tech. Counselling Schedule**, **B.Tech. Lateral Entry**, **MBA & MCA Counselling Schedule**, **B.Tech. Scholarships**, and **Ph.D. Admissions 2026** (working-day admissions desk 9:00 AM–5:00 PM: **admissions@siddhartha.edu.in**; **+91-8121638666 / 9666**).\n\nThis guide provides general educational information, not regulatory or financial advice — confirm active 2027–28 SEEE dates, AICTE/UGC approvals, fee structures, and reservation policies directly on siddhartha.edu.in.',
        sourceUrls: [
          'https://siddhartha.edu.in/academic-programs/',
          'https://siddhartha.edu.in/school-of-law/',
          'https://siddhartha.edu.in/ph-d-programmes/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When did VRSEC become Siddhartha Academy of Higher Education (Deemed to be University)?',
        answerEn:
          'Originating in 1977 as Velagapudi Ramakrishna Siddhartha Engineering College (VRSEC), the institution was declared Siddhartha Academy of Higher Education (Deemed to be University) under Section 3 of the UGC Act, 1956 effective 11 March 2024.',
        sourceUrls: ['https://siddhartha.edu.in/overview/'],
      },
      {
        questionEn: 'Which undergraduate law and postgraduate LL.M. programmes does SAHE Vijayawada offer?',
        answerEn:
          'SAHE’s School of Law lists 3-year LL.B. (180 intake), 5-year integrated B.A. LL.B. (120) and B.B.A. LL.B. (60), LL.M. in Corporate Law & Intellectual Property Rights (20), LL.M. in Constitutional Law & Administrative Law (20), and full-time/part-time Ph.D. in Law.',
        sourceUrls: ['https://siddhartha.edu.in/academic-programs/', 'https://siddhartha.edu.in/school-of-law/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['siddhartha-academy-of-higher-education-vijayawada', 'spa-vijayawada', 'dr-ntr-university-of-health-sciences-vijayawada'],
    relatedGuideSlugs: ['how-to-get-admission-in-spa-vijayawada', 'dr-ntr-university-of-health-sciences-vijayawada-admission-guide'],
    sources: [
      { label: 'SAHE Vijayawada — Overview', url: 'https://siddhartha.edu.in/overview/' },
      { label: 'SAHE Vijayawada — Five Schools', url: 'https://siddhartha.edu.in/schools/' },
      { label: 'SAHE Vijayawada — Academic Programs (2026–27)', url: 'https://siddhartha.edu.in/academic-programs/' },
      { label: 'SAHE Vijayawada — School of Engineering', url: 'https://siddhartha.edu.in/school-of-eng/' },
      { label: 'SAHE Vijayawada — School of Law', url: 'https://siddhartha.edu.in/school-of-law/' },
      { label: 'SAHE Vijayawada — Ph.D. Programmes', url: 'https://siddhartha.edu.in/ph-d-programmes/' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['Siddhartha Academy of Higher Education Vijayawada admission', 'SAHE VRSEC Deemed University BTech SEEE Law', 'Vijayawada universities'],
  },

  // ── 15. India — KNRUHS (Warangal, Telangana) ──────────────────────────────
  {
    slug: 'knruhs-warangal-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'KNRUHS Warangal Admission Guide (Telangana Health Courses)',
    descriptionEn:
      'Kaloji Narayana Rao University of Health Sciences (KNRUHS) Warangal: MBBS, BDS, AYUSH, Nursing, BPT/MPT, Super Speciality & Telangana CQ/MQ counselling.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory founding', value: 'Established by Government of Telangana under KNR University of Health Sciences Act, 2014 (G.O. Ms. No. 20 dated 26.09.2014); headquarters at Warangal' },
      { label: 'Academic coverage', value: 'Medicine (MBBS, MD/MS, PG Diplomas, DM/M.Ch., PDF), Dentistry (BDS, MDS), AYUSH, Nursing, Physiotherapy (BPT, MPT), MPH, B.Sc. MLT & Allied Health' },
      { label: 'Medical affiliation scale', value: 'Lists 36 Government and 27 Private affiliated medical colleges alongside Dental, AYUSH, Nursing, Physiotherapy & Allied Health colleges statewide' },
      { label: 'Counselling portal', value: 'Competent Authority Quota (CQ), Management Quota (MQ), All India Quota allotments & MPT entrance notifications on knruhs.telangana.gov.in' },
    ],
    sections: [
      {
        headingEn: 'Telangana’s apex health sciences university headquartered at Warangal',
        bodyEn:
          'Established by the **Government of Telangana** in **2014** under the **KNR University of Health Sciences Act, 2014** (**G.O. Ms. No. 20 HM&FW (C1) Department dated 26.09.2014**, commencing academic operations in 2016–17) with headquarters at **Warangal**, **Kaloji Narayana Rao University of Health Sciences (KNRUHS)** regulates medical, dental, AYUSH, nursing, physiotherapy, public health, and allied health sciences education across affiliated colleges throughout Telangana.\n\n- **Published course catalogue:** **Medicine** spans 4½-year + 1-year internship **MBBS**, 3-year **MD/MS** degrees, 2-year PG Diplomas, 3-year Super Speciality **DM** and **M.Ch.** degrees, and 1-year **Post Doctoral Fellowships (PDF)**. **Dentistry** offers **BDS** (4 + 1 year) and 3-year **MDS**. **AYUSH** covers **B.A.M.S.**, **B.H.M.S.**, **B.N.Y.S.**, **B.U.M.S.**, and PG MD tracks. Additional streams include **B.Sc. Nursing** (4 years), **Post Basic B.Sc. Nursing** (2 years), **M.Sc. Nursing**, **NPCC/NPM**, **BPT** and **MPT**, **MPH**, **B.Sc. (MLT)**, and 4-year **Allied Health Sciences** degrees.',
        sourceUrls: [
          'https://www.knruhs.telangana.gov.in/university-overview/',
          'https://www.knruhs.telangana.gov.in/courses/',
          'https://www.knruhs.telangana.gov.in/affliated-colleges/',
        ],
      },
      {
        headingEn: 'Telangana Competent Authority, Management, All India Quota & MPT notifications',
        bodyEn:
          'All state-level health sciences seat allotments, eligibility criteria tables, and university-conducted entrance tests publish directly on **knruhs.telangana.gov.in**.\n\n- **Quotas & phase-wise web options (AY 2026–27):** KNRUHS issues separate counselling notifications, provisional allotment lists, vacant-seat schedules, free-exit windows, and stray-vacancy web-options notifications across **Competent Authority Quota (CQ)**, **Management Quota (MQ)**, and **All India Quota** categories (covering MBBS, Medical PG Degree/Diploma, PG AYUSH, B.Sc. Allied & Health Sciences including BPT and B.Sc. MLS, and Nursing). For programmes such as **Master of Physiotherapy (MPT)**, KNRUHS also notifies and conducts its own entrance test.\n- **Category-specific eligibility:** Applicants check separate Government and Private eligibility rules by stream on **knruhs.telangana.gov.in/eligibility-criteria/**.\n\nThis guide provides general educational information, not regulatory or legal advice — confirm active national entrance qualification rules, Telangana local/non-local eligibility orders, fee structures, and counselling schedules directly on knruhs.telangana.gov.in.',
        sourceUrls: [
          'https://www.knruhs.telangana.gov.in/eligibility-criteria/',
          'https://www.knruhs.telangana.gov.in/admission-notification/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was KNRUHS Warangal established and what courses does it regulate?',
        answerEn:
          'KNRUHS was established in 2014 under the KNR University of Health Sciences Act, 2014 (G.O. Ms. No. 20 dated 26.09.2014) with headquarters at Warangal, regulating Medicine (MBBS, MD/MS, DM/M.Ch., PDF), Dentistry (BDS, MDS), AYUSH, Nursing, Physiotherapy (BPT, MPT), MPH, B.Sc. MLT, and Allied Health Sciences across Telangana.',
        sourceUrls: [
          'https://www.knruhs.telangana.gov.in/university-overview/',
          'https://www.knruhs.telangana.gov.in/courses/',
        ],
      },
      {
        questionEn: 'Where do applicants track KNRUHS Telangana web-options and counselling allotments?',
        answerEn:
          'KNRUHS publishes all Competent Authority Quota (CQ), Management Quota (MQ), All India Quota web-options notifications, allotment lists, and university entrance test announcements (such as MPT) on knruhs.telangana.gov.in/admission-notification/.',
        sourceUrls: ['https://www.knruhs.telangana.gov.in/admission-notification/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['knruhs-warangal', 'kakatiya-university', 'kits-warangal'],
    relatedGuideSlugs: ['how-to-get-admission-in-kakatiya-university', 'kits-warangal-admission-guide'],
    sources: [
      { label: 'KNRUHS Warangal — University Overview', url: 'https://www.knruhs.telangana.gov.in/university-overview/' },
      { label: 'KNRUHS Warangal — Courses Offered', url: 'https://www.knruhs.telangana.gov.in/courses/' },
      { label: 'KNRUHS Warangal — Affiliated Colleges Directory', url: 'https://www.knruhs.telangana.gov.in/affliated-colleges/' },
      { label: 'KNRUHS Warangal — Eligibility Criteria', url: 'https://www.knruhs.telangana.gov.in/eligibility-criteria/' },
      { label: 'KNRUHS Warangal — Admission Notifications (AY 2026–27)', url: 'https://www.knruhs.telangana.gov.in/admission-notification/' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['KNRUHS Warangal admission guide', 'Telangana MBBS BDS AYUSH nursing counselling', 'Kaloji Narayana Rao University of Health Sciences'],
  },

  // ── 16. India — KITSW (Warangal, Telangana) ───────────────────────────────
  {
    slug: 'kits-warangal-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'KITSW Warangal Admission Guide (TS EAMCET, GATE & MBA)',
    descriptionEn:
      'Kakatiya Institute of Technology & Science, Warangal (KITSW): UGC Autonomous, NBA-accredited B.Tech./M.Tech./MBA tracks, TS EAMCET, GATE & Category B.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Founding & autonomy', value: 'Established 1980 (65-acre Warangal campus); affiliated to Kakatiya University; AICTE-approved, UGC 2(f) & 12(B) recognized, UGC Autonomous since June 2014' },
      { label: 'Accreditation', value: 'Multiple UG B.Tech. & PG M.Tech. programmes NBA-accredited (including 2024–2025 renewals); NAAC A grade accreditation history' },
      { label: 'Departmental intakes', value: 'B.Tech. across 12 branches (incl. CSE 360, ECE 180, CSE AI&ML 180, ECE VLSI 120 w.e.f. 2026–27, IT 120, CSE DS 120); 7 M.Tech. tracks (12 each); M.B.A. (60) & Ph.D.' },
      { label: 'Entrance exams', value: 'Category A: TS-EAMCET (B.Tech.), TS-ECET (Lateral Entry), GATE & TS-PGECET (M.Tech.), TS-ICET (M.B.A.); plus Category-B admissions' },
    ],
    sections: [
      {
        headingEn: 'Autonomous Kakatiya University-affiliated engineering institute in Warangal',
        bodyEn:
          'Established in **1980** under the **Ekasila Education Society (EES)** on a **65-acre campus** in Warangal, **Kakatiya Institute of Technology & Science, Warangal (KITSW)** is a self-financing co-educational engineering institute affiliated to **Kakatiya University, Warangal**. Approved by **AICTE** and recognized by the **UGC under Sections 2(f) and 12(B)**, KITSW received **UGC Autonomous status** effective **June 2014** (2014–15) and holds recurring **NBA** programme accreditations across both undergraduate and postgraduate engineering tracks.\n\n- **Published departmental programmes & intakes:** Undergraduate **B.Tech.** branches span **CSE** (360), **ECE** (180), **CSE (AI & ML)** (180), **ECE (VLSI Design & Technology)** (120, effective 2026–27), **IT** (120), **CSE (Data Science)** (120), **Civil** (60), **Mechanical** (60), **EEE** (60), **Electronics Communication & Instrumentation** (60), **CSE (Networks)** (60), and **CSE (IoT)** (60). Postgraduate degrees include **7 M.Tech. specialisations** (12 intake each: Structural Engineering & Construction, Design Engineering, Embedded System & VLSI, Software Engineering, Power Electronics, Data Science, Communication Engineering & Signal Processing) and **M.B.A.** (60), plus **Ph.D.** research seats across recognized departments.',
        sourceUrls: [
          'https://www.kitsw.ac.in/about_kitsw/about_kitsw.html',
          'https://www.kitsw.ac.in/homepage_pages/Autonomous.html',
          'https://www.kitsw.ac.in/homepage_pages/Accreditation.html',
          'https://www.kitsw.ac.in/departments/departments.html',
        ],
      },
      {
        headingEn: 'Category A state entrance exams (TS EAMCET, TS ECET, GATE/PGECET, ICET) and Category B',
        bodyEn:
          'KITSW’s **Admissions Details** portal (**kitsw.ac.in/admissions.html**) publishes annual rank-holder allotments and Category A / Category B admission schedules across all engineering and management degrees.\n\n- **Category A seats:** First-year **B.Tech.** seats are allotted via **TS-EAMCET** ranks; second-year **B.Tech. Lateral Entry** seats admit via **TS-ECET**; **M.Tech.** seats admit through **GATE** and **TS-PGECET**; and **M.B.A.** seats admit via **TS-ICET**.\n- **Category B admissions:** KITSW separately notifies **Category-B** admissions for first-year B.Tech. (including **2026–27**), M.Tech., and M.B.A. courses under Telangana state guidelines, governed by KITSW’s **URR26** (UG) and **PRR20** (PG) autonomous academic regulations.\n\nThis guide provides general educational information, not regulatory or financial advice — confirm active Telangana counselling schedules, cut-off ranks, Category-B notifications, and tuition fees directly on kitsw.ac.in.',
        sourceUrls: [
          'https://www.kitsw.ac.in/admissions.html',
          'https://www.kitsw.ac.in/academics/home.html',
          'https://www.kitsw.ac.in/homepage_pages/bcategory-btech.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exams are accepted for B.Tech., M.Tech., and M.B.A. at KITSW Warangal?',
        answerEn:
          'KITSW allots Category A seats through TS-EAMCET for B.Tech., TS-ECET for B.Tech. Lateral Entry, GATE and TS-PGECET for M.Tech., and TS-ICET for M.B.A., alongside separate Category-B institutional admissions.',
        sourceUrls: [
          'https://www.kitsw.ac.in/admissions.html',
          'https://www.kitsw.ac.in/academics/home.html',
        ],
      },
      {
        questionEn: 'Is KITSW Warangal an autonomous institute and which university awards its degrees?',
        answerEn:
          'KITSW is affiliated to Kakatiya University, Warangal, approved by AICTE, recognized by UGC under Sections 2(f) and 12(B), and has held UGC Autonomous status since June 2014.',
        sourceUrls: ['https://www.kitsw.ac.in/homepage_pages/Autonomous.html'],
      },
    ],
    relatedExamSlugs: ['ts-eamcet', 'gate'],
    relatedCollegeSlugs: ['kits-warangal', 'kakatiya-university', 'knruhs-warangal'],
    relatedGuideSlugs: ['how-to-get-admission-in-kakatiya-university', 'knruhs-warangal-admission-guide'],
    sources: [
      { label: 'KITSW Warangal — About KITSW', url: 'https://www.kitsw.ac.in/about_kitsw/about_kitsw.html' },
      { label: 'KITSW Warangal — UGC Autonomous Status', url: 'https://www.kitsw.ac.in/homepage_pages/Autonomous.html' },
      { label: 'KITSW Warangal — NBA Accreditation Status', url: 'https://www.kitsw.ac.in/homepage_pages/Accreditation.html' },
      { label: 'KITSW Warangal — Departments & Intakes', url: 'https://www.kitsw.ac.in/departments/departments.html' },
      { label: 'KITSW Warangal — Admissions Details', url: 'https://www.kitsw.ac.in/admissions.html' },
      { label: 'KITSW Warangal — Category-B B.Tech. Admissions (2026–27)', url: 'https://www.kitsw.ac.in/homepage_pages/bcategory-btech.html' },
      { label: 'KITSW Warangal — Academics & Regulations', url: 'https://www.kitsw.ac.in/academics/home.html' },
    ],
    lastVerified: '2026-12-14',
    keywords: ['KITSW Warangal admission guide', 'Kakatiya Institute of Technology Science TS EAMCET GATE', 'Warangal engineering colleges'],
  },
];
