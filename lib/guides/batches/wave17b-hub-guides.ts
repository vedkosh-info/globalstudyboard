import type { Guide } from '@/lib/guides';

/**
 * Wave 17B — 16 Dedicated 1:1 University Admission Guides Across 6 Peer Destinations
 * Paired with WAVE17B_CITY_HUBS_BATCH (unlocking 8 brand-new regional city directories:
 * Southampton, Heidelberg, Porto, Surrey, Claremont, Pasadena, Sendai, Kanpur).
 *
 * Every fact, academic unit, deadline, portal, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official institutional
 * pages on 2026-12-13.
 */
export const WAVE17B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Southampton, England (Solent University) ────────────
  {
    slug: 'solent-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Solent University Southampton Admission Guide',
    descriptionEn:
      'Official guide to Solent University in Southampton, England: 194 UG/PG courses with foundation & industry-year options, Warsash Maritime School cadetships, January/May/September intakes, and CAS/English rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & scope', value: 'Central Southampton, England, UK — 194 published courses across undergraduate, postgraduate, foundation-year, placement-year, and degree apprenticeships' },
      { label: 'Maritime specialist arm', value: 'Warsash Maritime School handles dedicated Merchant Navy cadetship applications separately from standard degree tracks' },
      { label: 'Intake windows', value: 'September main entry plus published January and May starts for selected undergraduate and postgraduate courses' },
      { label: 'International community', value: 'Students from over 100 nationalities; pre-sessional English support, country-specific entry pages, and UK Student visa / CAS guidance on solent.ac.uk' },
    ],
    sections: [
      {
        headingEn: 'Course architecture (194 options), Warsash Maritime cadetships, and built-in placements',
        bodyEn:
          '**Solent University** sits in the heart of Southampton city centre (a short journey from London, Bournemouth, and Winchester) and frames its curriculum around applied professional training across **194 listed undergraduate and postgraduate courses**. Many undergraduate programmes publish flexible variants directly in the course finder — including **4-year foundation-year tracks**, **4-year year-in-industry degrees**, **5-year combined foundation-plus-industry routes**, and **built-in work experience modules** normally completed in Year 2 or Year 3, alongside courses carrying professional-body module exemptions.\n\nProspective applicants should note four distinct entry funnels on **solent.ac.uk/how-to-apply**:\n\n- **Undergraduate & Postgraduate degrees:** Covering accounting and finance (including Forensic Accounting and Strategic Management), nursing, medical science and social work, acting and performing arts, animation, digital arts, games, and VFX, with selected **1-year full-time January starts** and **2-year part-time** postgraduate routes.\n- **Higher and Degree Apprenticeships:** Employer-linked upskilling tracks with a separate apprenticeship application path.\n- **Warsash Maritime School Cadetships:** Candidates pursuing a Merchant Navy cadetship follow dedicated Warsash Maritime School procedures rather than standard academic admission routes.',
        sourceUrls: [
          'https://www.solent.ac.uk/about',
          'https://www.solent.ac.uk/courses',
          'https://www.solent.ac.uk/how-to-apply',
          'https://www.solent.ac.uk/international',
        ],
      },
      {
        headingEn: 'International entry windows (January, May, September), English support, and CAS guidance',
        bodyEn:
          'Solent University welcomes international learners from **over 100 nationalities** and organises its overseas guidance around four stages (**thinking of applying**, **applied**, **offer received**, and **on my way to Solent**). Unlike UK universities restricted exclusively to autumn starts, Solent’s international hub highlights **January, May, and September** course start dates across eligible undergraduate and postgraduate programmes.\n\nOverseas applicants use Solent’s **country/region finder** to check local secondary or degree equivalencies, tuition fees, and international scholarships. Candidates needing academic English preparation before starting a degree can review Solent’s **pre-sessional English language courses**, while offer-holders requiring a **UK Student visa** must complete **Confirmation of Acceptance to Study (CAS)** steps and verify dependants and immigration fees on official UKVI pages. This guide is general educational information, not UKVI immigration or financial advice — confirm course-specific entry tariffs directly on solent.ac.uk.',
        sourceUrls: [
          'https://www.solent.ac.uk/international',
          'https://www.solent.ac.uk/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Solent University offer intakes outside September?',
        answerEn:
          'Yes. Solent University’s international and course pages highlight January and May start dates on selected undergraduate and postgraduate courses alongside the main September intake.',
        sourceUrls: [
          'https://www.solent.ac.uk/international',
          'https://www.solent.ac.uk/courses',
        ],
      },
      {
        questionEn: 'How do Merchant Navy cadetship applications differ from standard degrees at Solent University?',
        answerEn:
          'Merchant Navy cadetships are handled separately through Solent University’s Warsash Maritime School rather than the standard undergraduate or postgraduate course application funnel.',
        sourceUrls: ['https://www.solent.ac.uk/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['solent-university', 'southampton-college', 'university-of-southampton'],
    relatedGuideSlugs: ['southampton-college-admission-guide', 'how-to-get-admission-in-university-of-southampton'],
    sources: [
      { label: 'Solent University — About, Strategy 2035 & Warsash Maritime School', url: 'https://www.solent.ac.uk/about' },
      { label: 'Solent University — How to Apply (UG, PG, Apprenticeships & Cadetships)', url: 'https://www.solent.ac.uk/how-to-apply' },
      { label: 'Solent University — International Students (Intakes, Pre-Sessional English & CAS)', url: 'https://www.solent.ac.uk/international' },
      { label: 'Solent University — Course Catalogue (194 Courses)', url: 'https://www.solent.ac.uk/courses' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Solent University Southampton admission', 'Warsash Maritime School cadetship apply', 'Solent January May September intake'],
  },

  // ── 2. UK & Ireland — Southampton, England (Southampton College / SHCG) ───
  {
    slug: 'southampton-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'Southampton College (SHCG) Admission Guide',
    descriptionEn:
      'Official guide to Southampton College within South Hampshire College Group: 5 Centres of Excellence (Digital, Engineering, Maritime, Motor Vehicle, Early Years), Aspire Restaurant, and UK fee-remission rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Group & Ofsted rating', value: 'Part of South Hampshire College Group (SHCG — rated Good by Ofsted, uniting Southampton, Fareham & Eastleigh Colleges plus CEMAST/CETC)' },
      { label: '5 Centres of Excellence', value: 'Digital, Early Years and Education, Engineering, Maritime, and Motor Vehicle at Southampton city-centre campus' },
      { label: '16–18 & Level 2/3 funding', value: 'Free full-time study for 16–18 UK/eligible EU students; free basic English/maths up to Level 2 & GCSE (below grade 4/C); first full Level 2/3 concessions for 19–23' },
      { label: 'Enrolment window', value: 'Main September enrolment across New 16–19, Returning 16–19, and Adult 19+ pathways (peak admissions volume August–September)' },
    ],
    sections: [
      {
        headingEn: 'City-centre Centres of Excellence and South Hampshire College Group progression',
        bodyEn:
          '**Southampton College** operates in central Southampton as one of three further and higher education colleges inside the **South Hampshire College Group (SHCG)** (alongside Eastleigh College, Fareham College, and the CEMAST and CETC specialist training centres, rated **Good** by Ofsted). Across the group, SHCG provides technical, vocational, apprenticeship, adult, and higher-education progression routes connecting learners directly with South Hampshire employers.\n\nAt the Southampton city-centre campus, investment centres on **five Centres of Excellence** — **Digital**, **Early Years and Education**, **Engineering**, **Maritime**, and **Motor Vehicle** — paired with public-facing training environments such as **Aspire Restaurant**, where Hospitality and Catering students train in an industry-standard student-run dining room. Open events run ahead of autumn intake (for example, the **9 March 2027** Southampton College open event covering course talks and workshop tours).',
        sourceUrls: [
          'https://shcg.ac.uk/southampton-college/',
          'https://shcg.ac.uk/about-us/',
        ],
      },
      {
        headingEn: 'September enrolment groups and UK government tuition-fee remission criteria',
        bodyEn:
          'SHCG splits its **September enrolment** procedures into three learner tracks — **New Full-Time Students (Aged 16–19)**, **Returning Full-Time Students (Aged 16–19)**, and **Adult Learners (Aged 19+)** — advising applicants that August–September is peak admissions season. Tuition liability depends on age, prior qualification level, and residency under published UK further-education funding rules:\n\n- **Ages 16–18:** Full-time study programmes are **free of tuition fees** for eligible UK and qualifying EU students who have not reached age 19 by the month their course begins (travel, trips, and equipment may carry separate costs, with college bursaries available).\n- **Basic literacy/numeracy & GCSE English/Maths:** Free regardless of age up to Level 2, including GCSE English and maths where the learner has not yet achieved grade 4/C or above.\n- **Ages 19–23 & active-benefit adults:** Learners aged 19–23 taking their **first full Level 2** (five GCSEs at grade 4/C equivalent) or **first full Level 3** (two A-level passes equivalent), or adults aged 19+ receiving active qualifying benefits studying below Level 3, may qualify for free or discounted study; fee-paying adults can use loans or interest-free payment plans.\n\nNon-UK nationals should verify right-to-study and UK fee-status residency eligibility directly with SHCG before enrolling. This guide is general educational information, not UKVI immigration or financial advice — confirm current course fees on shcg.ac.uk.',
        sourceUrls: [
          'https://shcg.ac.uk/enrolment/',
          'https://shcg.ac.uk/course-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which specialist Centres of Excellence operate at Southampton College?',
        answerEn:
          'Southampton College’s campus features five Centres of Excellence in Digital, Early Years and Education, Engineering, Maritime, and Motor Vehicle, alongside its student-run Aspire Restaurant for hospitality and catering.',
        sourceUrls: ['https://shcg.ac.uk/southampton-college/'],
      },
      {
        questionEn: 'Do 16–18 full-time students pay tuition fees at Southampton College?',
        answerEn:
          'Eligible UK and qualifying EU students aged 16–18 do not pay tuition fees for full-time government-funded further education study programmes, though separate travel, equipment, or trip costs may apply (bursary support is listed on shcg.ac.uk).',
        sourceUrls: ['https://shcg.ac.uk/course-fees/'],
      },
    ],
    relatedExamSlugs: ['a-levels'],
    relatedCollegeSlugs: ['southampton-college', 'solent-university', 'university-of-southampton'],
    relatedGuideSlugs: ['solent-university-admission-guide', 'how-to-get-admission-in-university-of-southampton'],
    sources: [
      { label: 'SHCG — Southampton College Campus, Centres of Excellence & Aspire Restaurant', url: 'https://shcg.ac.uk/southampton-college/' },
      { label: 'SHCG — About South Hampshire College Group & Ofsted Good Rating', url: 'https://shcg.ac.uk/about-us/' },
      { label: 'SHCG — Enrolment Guide (16–19 & Adult 19+ Learners)', url: 'https://shcg.ac.uk/enrolment/' },
      { label: 'SHCG — Course Fees, Free 16–18 Provision & Adult Remission Criteria', url: 'https://shcg.ac.uk/course-fees/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Southampton College SHCG enrolment', 'South Hampshire College Group Centres of Excellence', 'Southampton FE college free 16-18 courses'],
  },

  // ── 3. Europe — Heidelberg, Germany (Heidelberg University of Education) ──
  {
    slug: 'heidelberg-university-of-education-ph-heidelberg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Heidelberg University of Education (PH) Admission Guide',
    descriptionEn:
      'Official guide to Pädagogische Hochschule Heidelberg (PHHD): three faculties (~5,000 students), Grundschule/Sekundarstufe I/Sonderpädagogik teaching tracks, online portal enrolment, and SSC/International Office.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Scale & profile', value: 'Public university of education in Heidelberg, Baden-Württemberg (~5,000 students, 70+ professors, 3 faculties, UNESCO-Chair institution)' },
      { label: 'Core teaching tracks', value: '120+ years of teacher training across Grundschule (Primary), Sekundarstufe I (Classes 5–10), and Sonderpädagogik (Special Needs Education)' },
      { label: 'Application workflow', value: 'Online Application Portal (Online-Bewerbungsportal) — offers post digitally in-portal (not by mail); study without Abitur also available' },
      { label: 'Advisory offices', value: 'Student Service Center (SSC, Old Building Room 012a, Mon–Fri hours) & International Office (Akademisches Auslandsamt / CITE)' },
    ],
    sections: [
      {
        headingEn: 'Three faculties, Baden-Württemberg teacher-training tracks, and German-medium study',
        bodyEn:
          '**Pädagogische Hochschule Heidelberg (PHHD — Heidelberg University of Education)** serves roughly **5,000 students** across **three faculties** linking educational sciences, subject didactics, and special-needs pedagogy, supported by over **70 professors** and around **230–250 academic staff**. Continuing more than **120 years** of teacher qualification in Heidelberg and hosting a state **UNESCO Chair**, PHHD focuses on inclusion, digitalisation, sustainability, and practice-led school preparation.\n\nProspective teaching candidates choose among three core German-medium **Lehramt** pathways alongside broader educational-science Bachelor’s, Master’s, and doctoral programmes:\n\n- **Grundschule:** Primary-school teaching qualification focused on early foundational literacy, discovery, and child development.\n- **Sekundarstufe I:** Lower-secondary teacher preparation targeting **Classes 5–10**.\n- **Sonderpädagogik:** Special-needs education training teachers to support learners with diverse educational support needs.',
        sourceUrls: [
          'https://www.ph-heidelberg.de/hochschule/profil.html',
          'https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html',
        ],
      },
      {
        headingEn: 'Online portal enrolment, SSC Room 012a hours, and International Office mobility',
        bodyEn:
          'Before applying, candidates check degree-specific **admission prerequisites** (which vary by programme — PHHD explicitly notes routes for **studying without Abitur** alongside standard Abitur / equivalent higher-education entrance qualifications) and file digitally through the **PH Heidelberg Online Application Portal**. Crucially, admission offers appear **inside the online portal rather than by postal mail**; once a student accepts and completes matriculation (Immatrikulation), the student ID and welcome documents arrive by post, and students maintain enrolment each term by paying the semester contribution (Semesterbeitrag).\n\nFor pre-admission and international guidance, PHHD maintains two dedicated support hubs:\n\n- **Student Service Center (SSC — Old Building, Room 012a):** Handles in-person enquiries Mon–Thu 10:00–14:00 and Fri 10:00–12:00 (telephone hotline Mon–Thu 8:00–15:00, Fri 8:00–12:00), plus drop-in **International Office & CITE** consultation on Thursdays 10:00–12:00.\n- **Akademisches Auslandsamt (International Office):** Coordinates incoming full-degree and exchange students, Erasmus+/DAAD mobility, credit recognition, and international doctoral fellowships.\n\nThis guide is general educational information, not German immigration or Baden-Württemberg tuition-fee legal advice — verify current non-EU tuition rules, German language proof, and application deadlines on ph-heidelberg.de.',
        sourceUrls: [
          'https://www.ph-heidelberg.de/studium/vor-dem-studium.html',
          'https://www.ph-heidelberg.de/en/studium/kontakt-service-und-beratung/beratungsstellen/student-service-center.html',
          'https://www.ph-heidelberg.de/studium/kontakt-service-und-beratung/beratungsstellen/akademisches-auslandsamt.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are admission decisions communicated by Heidelberg University of Education?',
        answerEn:
          'PH Heidelberg posts admission offers and matriculation status directly inside its Online Application Portal rather than sending postal admission letters; student ID cards and enrolment documents are mailed after matriculation is completed.',
        sourceUrls: ['https://www.ph-heidelberg.de/studium/vor-dem-studium.html'],
      },
      {
        questionEn: 'Which teaching qualification levels does PH Heidelberg offer?',
        answerEn:
          'PH Heidelberg trains teachers across three main school levels: Grundschule (primary school), Sekundarstufe I (lower secondary, Classes 5–10), and Sonderpädagogik (special-needs education).',
        sourceUrls: ['https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html'],
      },
    ],
    relatedExamSlugs: ['german-abitur', 'testdaf'],
    relatedCollegeSlugs: ['heidelberg-university-of-education', 'srh-university-heidelberg', 'heidelberg-university'],
    relatedGuideSlugs: ['srh-university-heidelberg-admission-guide', 'how-to-get-admission-in-heidelberg-university'],
    sources: [
      { label: 'PH Heidelberg — Institutional Profile (~5,000 Students, 3 Faculties & UNESCO Chair)', url: 'https://www.ph-heidelberg.de/hochschule/profil.html' },
      { label: 'PH Heidelberg — Lehramt Teacher Education Tracks', url: 'https://www.ph-heidelberg.de/studium/vor-dem-studium/studienangebot/lehramtsstudiengaenge.html' },
      { label: 'PH Heidelberg — Pre-Study Portal Application & Matriculation Steps', url: 'https://www.ph-heidelberg.de/studium/vor-dem-studium.html' },
      { label: 'PH Heidelberg — Student Service Center (SSC, Room 012a)', url: 'https://www.ph-heidelberg.de/en/studium/kontakt-service-und-beratung/beratungsstellen/student-service-center.html' },
      { label: 'PH Heidelberg — International Office (Akademisches Auslandsamt)', url: 'https://www.ph-heidelberg.de/studium/kontakt-service-und-beratung/beratungsstellen/akademisches-auslandsamt.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['PH Heidelberg Lehramt admission', 'Heidelberg University of Education Bewerbungsportal', 'Paedagogische Hochschule Heidelberg Sonderpaedagogik'],
  },

  // ── 4. Europe — Heidelberg, Germany (SRH University — Heidelberg Campus) ──
  {
    slug: 'srh-university-heidelberg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'SRH University Heidelberg Campus Admission Guide',
    descriptionEn:
      'Official guide to SRH University’s Heidelberg campus: 24 applied fields (Computer/Data Science, Engineering, Business, Architecture, Therapy), 5-step portal & interview process, and Jan 2027 fee notice.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Network & campus', value: 'Private university operating across 18 campuses in Germany (including Heidelberg) with students from 120+ countries' },
      { label: 'Study fields', value: 'Computer & Data Science, Engineering, Civil/Industrial Engineering, Architecture, Business/MBA, Media/Design, Business Psychology, Music & Therapeutic Sciences' },
      { label: 'Admission sequence', value: 'Online portal account -> upload CV, entrance qualification & motivation letter -> document review -> personal interview -> signed study contract' },
      { label: '2027 tuition notice', value: 'SRH Campus Heidelberg posts new tuition fees taking effect from 11 January 2027 (admission by 10 January 2027 locks 2026 rates)' },
    ],
    sections: [
      {
        headingEn: 'Heidelberg campus, applied study fields, and full-time vs dual formats',
        bodyEn:
          '**SRH University** unites **18 campuses across Germany** — with **Heidelberg** serving as one of its campus hubs — and enrols students from **more than 120 countries**. Alongside traditional full-time Bachelor’s and Master’s degrees, SRH integrates **dual study programmes** built with corporate partners so learners can combine academic blocks with workplace experience.\n\nAcross its degree catalogue, SRH groups programmes into applied disciplines including **Computer Science**, **Data Science**, **Media Informatics**, **Engineering**, **Civil Engineering**, **Industrial Engineering and Management**, **Architecture**, **Business Studies**, **Management**, **Marketing**, **Logistics**, **Hotel Management**, **MBA**, **Business Psychology**, **Communication**, **Design / Graphic Design / Media Design / Film**, **Music**, **Sustainability**, **Healthcare Management**, and **Therapeutic Sciences**. Prospective students can also attend Heidelberg-specific open-house days (such as the **23 January 2027** Heidelberg Campus Info Day) and online subject webinars.',
        sourceUrls: [
          'https://www.srh-university.de/en/our-campuses/heidelberg/',
          'https://www.srh-university.de/en/you-want-to-study/why-srh/',
          'https://www.srh-university.de/en/you-want-to-study/fields-of-study/',
        ],
      },
      {
        headingEn: 'Five-step portal admission, personal interview, study contract, and 2027 fee cutoff',
        bodyEn:
          'Unlike public German universities driven solely by numerical seat cutoffs, SRH University follows a structured, individualised **five-stage admission process**:\n\n1. **Online portal upload:** Register an account in SRH’s online application portal and upload your **CV**, **university entrance qualification**, and (where required) a **letter of motivation**.\n2. **Individual document review:** Admissions staff verify formal academic eligibility.\n3. **Personal admission interview / selection process:** Qualifying applicants attend an individual conversation checking alignment between programme goals and study plans.\n4. **Acceptance & signed study contract:** Successful interviewees receive an acceptance letter together with a formal **study contract**, which must be signed and returned.\n5. **Final letter of admission & welcome week:** Once contract formalities conclude, SRH issues the official letter of admission.\n\nProspective students planning 2027 entry should also note the tuition-schedule alert published on SRH’s Heidelberg page: **new tuition fees apply from 11 January 2027**, whereas applicants securing admission by **10 January 2027** lock in 2026 tuition rates. This guide is general educational information, not German immigration or financial-contract advice — verify current programme-specific tuition, campus availability, and visa/residence-permit rules on srh-university.de.',
        sourceUrls: [
          'https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/',
          'https://www.srh-university.de/en/our-campuses/heidelberg/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does SRH University require an admission interview before issuing a study contract?',
        answerEn:
          'Yes. After reviewing the online application, CV, and university entrance qualification, SRH invites eligible applicants to a personal admission interview or selection process before sending the acceptance letter and study contract.',
        sourceUrls: ['https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/'],
      },
      {
        questionEn: 'When do updated SRH University tuition fees take effect for 2027 applicants?',
        answerEn:
          'SRH’s Heidelberg campus page announces that new tuition fees apply from 11 January 2027, while candidates who obtain admission by 10 January 2027 lock in 2026 tuition rates; always confirm current fee terms directly with SRH.',
        sourceUrls: ['https://www.srh-university.de/en/our-campuses/heidelberg/'],
      },
    ],
    relatedExamSlugs: ['german-abitur', 'ielts'],
    relatedCollegeSlugs: ['srh-university-heidelberg', 'heidelberg-university-of-education', 'heidelberg-university'],
    relatedGuideSlugs: ['heidelberg-university-of-education-ph-heidelberg-admission-guide', 'how-to-get-admission-in-heidelberg-university'],
    sources: [
      { label: 'SRH University — Heidelberg Campus & 2027 Tuition Notice', url: 'https://www.srh-university.de/en/our-campuses/heidelberg/' },
      { label: 'SRH University — Why SRH (18 Campuses, Dual Study & 120+ Nationalities)', url: 'https://www.srh-university.de/en/you-want-to-study/why-srh/' },
      { label: 'SRH University — Application Process, Interview & Study Contract', url: 'https://www.srh-university.de/en/you-want-to-study/applications-and-admissions/' },
      { label: 'SRH University — Fields of Study Directory', url: 'https://www.srh-university.de/en/you-want-to-study/fields-of-study/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['SRH University Heidelberg admission interview', 'SRH University study contract tuition 2027', 'private university Heidelberg English degrees'],
  },

  // ── 5. Europe — Porto, Portugal (Universidade Portucalense — UPT) ─────────
  {
    slug: 'universidade-portucalense-porto-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Universidade Portucalense (UPT) Porto Admission Guide',
    descriptionEn:
      'Official guide to Universidade Portucalense (UPT) on Porto’s Asprela Campus: six departments (Law, Tech, Economics, Architecture, Psychology, Tourism), Portuguese & English tracks, and Admission Office routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & origin', value: 'Asprela University Campus, Porto, Portugal — cooperative university created under Order No. 122/86 (courses started Oct 1986)' },
      { label: 'Six departments', value: 'Architecture & Multimedia Gallaecia, Science & Technology, Law, Economics & Management, Psychology & Education, and Tourism, Heritage & Culture' },
      { label: 'Degree cycles', value: 'Bachelor’s, Integrated Master’s (Architecture & Urbanism), Master’s (incl. Data Science & Transnational Law), and PhD programmes' },
      { label: 'Admission Office', value: 'ingresso@upt.pt | +351 225 572 222 / 223 | Free national line 800 270 201 (Mon–Fri office hours; Portuguese & English international funnels)' },
    ],
    sections: [
      {
        headingEn: 'Asprela Campus profile and six interdisciplinary departments in Porto',
        bodyEn:
          '**Universidade Portucalense Infante D. Henrique (UPT)** is a cooperative higher education and scientific research university legally established by **Order No. 122/86 (28 June 1986)**, launching classes on **16 October 1986**. Located within Porto’s **Asprela University Campus** (equipped with 24-hour computer labs, library, bookshop, canteens, and student forums), UPT delivers Ministry-recognised **Bachelor’s**, **Integrated Master’s**, **Master’s**, **Doctoral (PhD)**, and **Portucalense Business School / executive** programmes across six academic departments:\n\n- **Architecture and Multimedia Gallaecia:** Including the Integrated Master’s in Architecture and Urbanism.\n- **Science and Technology:** Informatics Engineering, Information Systems for Management, Engineering and Industrial Management, Computer Engineering and Computing, and Master’s in Data Science.\n- **Law:** Law, Law for Solicitors, European and Comparative Law, Forensic Legal Science, Transnational Law, and PhD in Legal Sciences (Civil & Criminal Law).\n- **Economics and Management:** Economics, Management, Marketing, Health Management, Marketing and Digital Business, and PhD in Business Sciences.\n- **Psychology and Education:** Psychology, Social Education, Clinical and Health Psychology, Innovation in Education, and PhDs in Clinical/Translational Psychology.\n- **Tourism, Heritage and Culture:** Tourism, Hospitality Management, and International Relations and Diplomacy.',
        sourceUrls: [
          'https://www.upt.pt/en/about-upt/',
          'https://www.upt.pt/en/home/study-programmes/',
          'https://www.upt.pt/en/admission-office/',
        ],
      },
      {
        headingEn: 'National access regimes vs English- and Portuguese-taught international applications',
        bodyEn:
          'UPT’s **Admission Office** (**ingresso@upt.pt**; **+351 225 572 222 / 223**; Portugal toll-free **800 270 201**, open Monday–Friday 09:30–12:30 and 14:00–17:30 with extended July/September hours on Tuesdays and Fridays) separates applications cleanly by degree tier and applicant regime:\n\n- **National Bachelor’s entry:** First-time Bachelor’s access, **Over-23 (Maiores de 23)**, **Higher Education Course Holders**, **Dual Certificate Courses**, **Re-entry**, and **Change of Institution/Course Pair**.\n- **International Students (all cycles):** Dedicated funnels for **International Students — Teaching in Portuguese** and **International Students — Teaching in English** across Bachelor’s, Master’s, and PhD tracks.\n- **Specialised & CEJ Preparation Courses:** Including judicial/diplomatic exam preparation and executive management tracks.\n\nThis guide is general educational information, not Portuguese immigration or tuition advice — always confirm active academic-year deadlines, language certificates, and Portuguese D-visa rules on upt.pt and official Portuguese authorities.',
        sourceUrls: ['https://www.upt.pt/en/admission-office/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Universidade Portucalense offer international application tracks taught in English?',
        answerEn:
          'Yes. UPT’s Admission Office maintains distinct international-student application tracks for both Portuguese-taught and English-taught Bachelor’s, Master’s, and PhD programmes; check degree-specific language availability on upt.pt.',
        sourceUrls: ['https://www.upt.pt/en/admission-office/'],
      },
      {
        questionEn: 'Where is Universidade Portucalense located and how many departments does it operate?',
        answerEn:
          'UPT is situated on Porto’s Asprela University Campus and organises its Ministry-recognised degrees across six departments: Architecture and Multimedia Gallaecia, Science and Technology, Law, Economics and Management, Psychology and Education, and Tourism, Heritage and Culture.',
        sourceUrls: ['https://www.upt.pt/en/about-upt/'],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['universidade-portucalense', 'isag-european-business-school', 'university-of-porto'],
    relatedGuideSlugs: ['isag-european-business-school-porto-admission-guide', 'university-of-porto-admission-guide'],
    sources: [
      { label: 'Universidade Portucalense — About UPT (1986 Order, Asprela Campus & 6 Departments)', url: 'https://www.upt.pt/en/about-upt/' },
      { label: 'Universidade Portucalense — Study Programmes Structure', url: 'https://www.upt.pt/en/home/study-programmes/' },
      { label: 'Universidade Portucalense — Admission Office, Access Regimes & Contacts', url: 'https://www.upt.pt/en/admission-office/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Universidade Portucalense Porto admission', 'UPT Asprela campus English programmes', 'study law data science Porto Portugal'],
  },

  // ── 6. Europe — Porto, Portugal (ISAG – European Business School) ─────────
  {
    slug: 'isag-european-business-school-porto-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'ISAG – European Business School Porto Admission Guide',
    descriptionEn:
      'Official guide to ISAG – European Business School at Campus de Salazares / Ramalde in Porto: English-taught Management Bachelor’s, 100% online MSc Management, Tourism/Hospitality, and Higher Professional Technical Courses.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & heritage', value: 'Campus de Salazares / Ramalde (Rua de Salazares, 842, 4100-442 Porto) — 40+ years of operation and 20,000+ graduates' },
      { label: 'English-taught UG', value: 'Bachelor’s Degree in Management (fully taught in English) alongside Portuguese degrees in Business Management, Business Relations, Tourism & Hospitality' },
      { label: 'MSc portfolio', value: 'Master’s in Business Management, Master’s in Commercial Management & Marketing, and 100% online Distance Learning Master’s in Management' },
      { label: 'Technical courses & contact', value: 'Higher Professional Technical Courses (Accounting/Taxation, Digital Marketing, Food & Beverage, IT Management, International Trade); isag@isag.pt | +351 220 303 200' },
    ],
    sections: [
      {
        headingEn: 'Specialist business and tourism portfolio: English Bachelor’s, technical courses, and online MSc',
        bodyEn:
          '**ISAG – Instituto Superior de Administração e Gestão (ISAG – European Business School)** has trained **more than 20,000 graduates** over **more than 40 years** in Northern Portugal, operating from **Campus de Salazares / Ramalde (Rua de Salazares, 842, 4100-442 Porto)**. Its focused curriculum spans three higher-education tiers:\n\n- **Bachelor’s Degrees (Licenciaturas):** Five specialist undergraduate degrees — **Business Management**, **Management (fully taught in English — noted as the first English-taught Management Bachelor’s in Northern Portugal)**, **Business Relations**, **Tourism**, and **Hospitality Management**.\n- **Master’s Degrees (MSc):** **Master’s in Business Management**, **Master’s in Commercial Management and Marketing**, and a **100% online Distance Learning (EaD) Master’s in Management** combining a first-semester management core with second-semester specialisations in **Data Science and Business Intelligence** or **Entrepreneurship and Innovation**.\n- **Higher Professional Technical Courses:** Career-focused technical pathways in **Accounting and Taxation**, **Digital Marketing**, **Food & Beverage**, **Tourism Management**, **Industrial Management**, **International Trade and Management**, and **IT Management**.',
        sourceUrls: [
          'https://www.isag.pt/en/isag/',
          'https://www.isag.pt/en/category/programas-de-licenciaturas-en',
          'https://www.isag.pt/en/category/msc-programs-en',
          'https://www.isag.pt/en/contactos-en',
        ],
      },
      {
        headingEn: 'Applying to ISAG Porto, campus access hours, and international study considerations',
        bodyEn:
          'Direct enquiries and campus visits are coordinated via **isag@isag.pt** and **+351 220 303 200** (Campus de Salazares / Ramalde operates **Monday to Saturday, 08:30 to 23:00**). Prospective students select their target cycle (Higher Professional Technical Courses, Bachelor’s, Master’s, or Executive Education) directly through ISAG’s applications pages, where domestic applicants verify Portuguese national higher-education access rules and international applicants confirm foreign secondary/undergraduate equivalence.\n\nInternational learners drawn to Porto can choose between on-campus study in the **fully English-taught Bachelor’s Degree in Management** (or Portuguese-taught hospitality/tourism/business tracks) and remote synchronous/asynchronous participation in the **100% online Master’s in Management**. This guide is general educational information, not Portuguese immigration or tuition advice — verify current application calendars, language proofs, and student-visa requirements on isag.pt and official Portuguese authorities.',
        sourceUrls: [
          'https://www.isag.pt/en/contactos-en',
          'https://www.isag.pt/en/category/programas-de-licenciaturas-en',
          'https://www.isag.pt/en/category/msc-programs-en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does ISAG – European Business School teach any undergraduate degree fully in English?',
        answerEn:
          'Yes. ISAG offers a Bachelor’s Degree in Management fully taught in English at its Porto campus, alongside Portuguese-taught Bachelor’s degrees in Business Management, Business Relations, Tourism, and Hospitality Management.',
        sourceUrls: ['https://www.isag.pt/en/category/programas-de-licenciaturas-en'],
      },
      {
        questionEn: 'What specialisations are offered in ISAG’s 100% online Master’s in Management?',
        answerEn:
          'Following a first-semester management core, ISAG’s 100% online Distance Learning Master’s in Management offers two second-semester specialisation tracks: Data Science and Business Intelligence, or Entrepreneurship and Innovation.',
        sourceUrls: ['https://www.isag.pt/en/category/msc-programs-en'],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['isag-european-business-school', 'universidade-portucalense', 'university-of-porto'],
    relatedGuideSlugs: ['universidade-portucalense-porto-admission-guide', 'university-of-porto-admission-guide'],
    sources: [
      { label: 'ISAG – European Business School — Institutional Overview & History', url: 'https://www.isag.pt/en/isag/' },
      { label: 'ISAG – European Business School — Bachelor’s Degrees (incl. English Management)', url: 'https://www.isag.pt/en/category/programas-de-licenciaturas-en' },
      { label: 'ISAG – European Business School — MSc Programmes (incl. Online Management)', url: 'https://www.isag.pt/en/category/msc-programs-en' },
      { label: 'ISAG – European Business School — Porto Campus Address & Contact Hours', url: 'https://www.isag.pt/en/contactos-en' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['ISAG European Business School Porto', 'ISAG English Bachelor Management Portugal', 'ISAG online Master Management Data Science'],
  },

  // ── 7. Canada — Surrey, British Columbia (Stenberg College) ───────────────
  {
    slug: 'stenberg-college-surrey-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Stenberg College Surrey BC Admission Guide',
    descriptionEn:
      'Official guide to Stenberg College in Surrey, British Columbia: PTIRU & B.C. EQA designation since 1990, Practical Nursing & Health Care/Human Services diplomas, and in-person vs out-of-area admissions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & history', value: 'Surrey, British Columbia, Canada — training career students in Education, Health Care & Human Services since 1990' },
      { label: 'Regulatory oversight', value: 'Designated by B.C.’s Private Training Institutions Regulatory Unit (PTIRU) & holds B.C. Education Quality Assurance (EQA) designation' },
      { label: 'Program focus', value: 'Employer-developed diplomas including Practical Nursing, Health Care Assistant, Regional Diploma in Psychiatric Nursing, Education & Human Services' },
      { label: 'Application channels', value: 'In-person Lower Mainland advisor visits (campus tour, fee & policy walkthrough) or remote online/phone/email filing for out-of-area & international candidates' },
    ],
    sections: [
      {
        headingEn: 'PTIRU/EQA regulatory status and healthcare, education, and human-services scope',
        bodyEn:
          'Founded in **1990** in **Surrey, British Columbia** (and acquired in **2023** by Canadian College), **Stenberg College** is a private career college specialising in **Education, Health Care, and Human Services** diplomas designed with employer input. Its clinical and human-services offerings include **Practical Nursing**, **Health Care Assistant**, and the **Regional Diploma in Psychiatric Nursing** alongside allied education and community-support tracks.\n\nProspective students should note two formal British Columbia regulatory designations published on Stenberg’s institutional pages: designation under the B.C. Ministry of Advanced Education’s **Private Training Institutions Regulatory Unit (PTIRU)** (which oversees quality standards and student consumer protection) and British Columbia’s **Education Quality Assurance (EQA)** seal, plus **EduCanada** authorisation.',
        sourceUrls: [
          'https://stenbergcollege.com/about',
          'https://stenbergcollege.com/admissions-process',
        ],
      },
      {
        headingEn: 'In-person Lower Mainland vs remote Canadian and international admissions',
        bodyEn:
          'Stenberg College runs an advisor-guided admissions sequence governed by its published **Admissions Policy** rather than a provincial centralised university portal:\n\n- **In-Person Applications (Lower Mainland residents):** Applicants visit the Surrey campus to meet a program advisor, tour training facilities, meet instructors, and review exact course content, fees, payment options, and career outcomes before applying.\n- **Out-of-Area & International Applications:** Candidates living outside British Columbia’s Lower Mainland — elsewhere in Canada or overseas — complete the same advisor-supported intake remotely via **online forms, phone, or email**.\n\nInternational applicants considering any British Columbia private career college must independently check current federal **Designated Learning Institution (DLI)** status, **Provincial Attestation Letter (PAL)** rules, and **Post-Graduation Work Permit (PGWP)** eligibility on **canada.ca** before paying tuition deposits. This guide is general educational information, not Canadian immigration or regulatory-licensing advice — confirm current program prerequisites and nursing/healthcare regulatory criteria on stenbergcollege.com.',
        sourceUrls: ['https://stenbergcollege.com/admissions-process'],
      },
    ],
    faqs: [
      {
        questionEn: 'What provincial designations does Stenberg College hold in British Columbia?',
        answerEn:
          'Stenberg College holds designation from British Columbia’s Private Training Institutions Regulatory Unit (PTIRU) under the Ministry of Advanced Education and B.C.’s Education Quality Assurance (EQA) designation, alongside EduCanada authorisation.',
        sourceUrls: [
          'https://stenbergcollege.com/about',
          'https://stenbergcollege.com/admissions-process',
        ],
      },
      {
        questionEn: 'Can applicants outside British Columbia’s Lower Mainland apply to Stenberg College remotely?',
        answerEn:
          'Yes. Stenberg College offers an Out-of-Area application process completed online, by phone, or by email with a program advisor for applicants elsewhere in B.C., across Canada, or internationally.',
        sourceUrls: ['https://stenbergcollege.com/admissions-process'],
      },
    ],
    relatedExamSlugs: ['bc-provincial-assessments', 'ielts'],
    relatedCollegeSlugs: ['stenberg-college', 'western-community-college', 'kwantlen-polytechnic-university'],
    relatedGuideSlugs: ['western-community-college-surrey-admission-guide', 'kwantlen-polytechnic-university-admission-guide'],
    sources: [
      { label: 'Stenberg College — About, History (Since 1990), PTIRU & EQA Designation', url: 'https://stenbergcollege.com/about' },
      { label: 'Stenberg College — Admissions Process (In-Person & Out-of-Area)', url: 'https://stenbergcollege.com/admissions-process' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Stenberg College Surrey BC admission', 'Stenberg College PTIRU EQA Practical Nursing', 'Surrey BC healthcare career college'],
  },

  // ── 8. Canada — Surrey, British Columbia (Western Community College) ──────
  {
    slug: 'western-community-college-surrey-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Western Community College (WCC) Surrey Admission Guide',
    descriptionEn:
      'Official guide to Western Community College in Surrey, BC (CC4 Main Campus + 5 BC sites): 65+ certificates, diplomas & degree pathways across Healthcare, IT, Business, Aviation & ECE, and 4-step online application.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Main campus & footprint', value: 'CC4 Surrey – Main Campus plus CC3 Surrey, Scott Road Surrey, Abbotsford, Abbotsford Aviation & Agassiz (6 B.C. campuses)' },
      { label: 'Program breadth', value: '65+ career-focused certificates, diplomas, and degree pathways with practicums and co-ops across 12 subject areas' },
      { label: 'Key faculties', value: 'Health Care (RMT, Medical Device Reprocessing), Business/Accounting, IT/Cloud/Networking, Legal/Paralegal, ECE/Education Assistant, Aviation, Hospitality & Trades' },
      { label: 'Four-step application', value: '1) Choose program -> 2) Complete online form -> 3) Submit transcripts, English proof & passport -> 4) Receive formal Letter of Acceptance' },
    ],
    sections: [
      {
        headingEn: 'Six British Columbia campuses and 65+ practicum-linked career programmes',
        bodyEn:
          'Operating across **six British Columbia campus locations** anchored by its **CC4 Surrey – Main Campus** (alongside **CC3 Surrey**, **Scott Road Surrey**, **Abbotsford**, **Aviation Campus – Abbotsford**, and **Agassiz**), **Western Community College (WCC)** delivers **65+ career-focused certificates, diplomas, prep tracks, and degree pathways** paired with practicum or co-op placements.\n\nPublished programme groupings on **wcc.ca** span **Accounting & Payroll**, **Business Management & International Trade** (including Co-Op diplomas), **Information Technology** (Computer Science Fundamentals, Cloud Computing, Network Administrator/Engineer), **Health Care** (Registered Massage Therapist, Medical Device Reprocessing Technician), **Child, Family and Community Support** (ECE, ECEA, Education Assistant, Addictions & Community Support Worker), **Legal Studies** (Paralegal Diploma), **Hospitality Management**, **Aviation** (Private/Commercial Pilot, Flight Instructor, Cabin Crew), **Aesthetics**, **Warehousing**, **Trades** (Construction Electrician Foundation), and **English Language Programs** (Academic Prep, ESL, CLB, IELTS Prep).',
        sourceUrls: [
          'https://wcc.ca/about/',
          'https://wcc.ca/programs/',
        ],
      },
      {
        headingEn: 'Four-step online application, required documents, and federal permit checks',
        bodyEn:
          'WCC outlines a concise **four-step admission workflow** on **wcc.ca/apply-now/** leading directly to institutional review:\n\n1. **Programme selection & details:** Review programme curricula and submit initial applicant details.\n2. **Online application form:** Complete WCC’s web application accurately.\n3. **Document submission:** Upload **academic transcripts**, **proof of English proficiency**, and a **copy of your passport** for admissions verification.\n4. **Formal Letter of Acceptance:** Approved candidates receive an official **Letter of Acceptance (LOA)** to finalise enrolment.\n\nInternational students considering private career-college programmes in British Columbia must independently verify current federal **study-permit**, **Provincial Attestation Letter (PAL)**, and **Post-Graduation Work Permit (PGWP)** eligibility rules directly on **canada.ca** before committing to tuition. This guide is general educational information, not Canadian immigration or financial-aid advice — verify exact campus designation certificates, intake dates, and tuition tables on wcc.ca.',
        sourceUrls: [
          'https://wcc.ca/apply-now/',
          'https://wcc.ca/about/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What documents does Western Community College request during its four-step application?',
        answerEn:
          'WCC’s Apply Now checklist instructs applicants to submit academic transcripts, proof of English proficiency, and a copy of their passport alongside the completed online application form before receiving a formal Letter of Acceptance.',
        sourceUrls: ['https://wcc.ca/apply-now/'],
      },
      {
        questionEn: 'Where are Western Community College’s Surrey and British Columbia campuses located?',
        answerEn:
          'WCC operates six British Columbia campus sites: CC4 Surrey (Main Campus), CC3 Surrey, Scott Road Surrey, Abbotsford, the Abbotsford Aviation Campus, and Agassiz.',
        sourceUrls: [
          'https://wcc.ca/about/',
          'https://wcc.ca/programs/',
        ],
      },
    ],
    relatedExamSlugs: ['bc-provincial-assessments', 'ielts'],
    relatedCollegeSlugs: ['western-community-college', 'stenberg-college', 'kwantlen-polytechnic-university'],
    relatedGuideSlugs: ['stenberg-college-surrey-admission-guide', 'kwantlen-polytechnic-university-admission-guide'],
    sources: [
      { label: 'Western Community College — About, Campus Designation Certificates & 6 BC Locations', url: 'https://wcc.ca/about/' },
      { label: 'Western Community College — Career-Focused Programs Overview (65+ Programs)', url: 'https://wcc.ca/programs/' },
      { label: 'Western Community College — Apply Now (4-Step Application & LOA Checklist)', url: 'https://wcc.ca/apply-now/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Western Community College Surrey BC admission', 'WCC CC4 Surrey Main Campus programs', 'Western Community College Letter of Acceptance'],
  },

  // ── 9. USA — Claremont, California (Harvey Mudd College) ──────────────────
  {
    slug: 'harvey-mudd-college-claremont-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Harvey Mudd College Admission Guide',
    descriptionEn:
      'Official guide to Harvey Mudd College in Claremont, California: ED I/II & RD deadlines (Nov 15 / Jan 5), Fall 2027 test-optional vs Fall 2028 SAT/ACT requirement, 7 STEM/HSA departments, and international aid rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & size', value: '301 Platt Blvd., Claremont, CA 91711 (The Claremont Colleges consortium) — 891 undergraduates, 8:1 student-to-faculty ratio' },
      { label: 'Application deadlines', value: 'Early Decision I: Nov 15 (decision Dec 15); Early Decision II & Regular Decision: Jan 5 (decisions Feb 15 / Apr 1); Transfer: Mar 15' },
      { label: 'Testing policy shift', value: 'Test-optional for Fall 2027 entry; returns to REQUIRING SAT or ACT for all applicants in the Fall 2028 cycle (no SAT essay / ACT writing)' },
      { label: 'International aid rule', value: 'Need-aware and highly limited for first-year international students (must apply at entry); zero financial aid for international transfer students' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate STEM-plus-liberal-arts structure and 2027 vs 2028 SAT/ACT rule',
        bodyEn:
          'A member of **The Claremont Colleges** consortium in Claremont, California, **Harvey Mudd College (HMC)** pairs intensive undergraduate **engineering, science, and mathematics** training with a broad liberal-arts **Common Core** across **891 undergraduates** (**8:1 student-to-faculty ratio**). Academic departments span **Biology**, **Chemistry**, **Computer Science**, **Engineering**, **Mathematics**, **Physics**, and **Humanities, Social Sciences, and the Arts (HSA)**, complemented by the Clinic research/industry project programme.\n\nAll first-year and transfer candidates apply through the **Common Application** under four firm published deadlines:\n\n- **Early Decision I:** Application, CSS Profile & FAFSA due **15 November** (optional interview by 15 Nov; decision **15 December**; reply **8 January**).\n- **Early Decision II:** Application, CSS Profile & FAFSA due **5 January** (optional interview by 15 Dec; Common App doc cutoff 21 Jan; decision **15 February**).\n- **Regular Decision:** Application due **5 January** (optional interview by 15 Dec; CSS Profile, FAFSA & merit scholarship due **1 February**; decision **1 April**; reply **1 May**).\n- **Transfer:** Application due **15 March** (decision **5 May**; reply **1 June**).\n\nCritically, Harvey Mudd publishes a clear multi-year **Standardized Testing transition**: HMC remains **test-optional for Fall 2027 applicants** (self-reported via Common App or HMC Applicant Hub), but **returns to requiring standardized testing (SAT or ACT — no preference; optional writing/essay excluded) for all applicants starting with the Fall 2028 application cycle**. Standardized test scores are never used for merit-scholarship evaluation.',
        sourceUrls: [
          'https://www.hmc.edu/about/',
          'https://www.hmc.edu/admission/apply/',
        ],
      },
      {
        headingEn: 'International applicant materials, English tests, and strict need-aware aid rules',
        bodyEn:
          'Applicants who are neither U.S. citizens nor U.S. permanent residents apply as **international students** on the same ED I, ED II, RD, and Transfer schedule, adding **official English translations** of any non-English academic records (a secondary-school profile detailing course load, lab sciences, and grading scale is recommended) plus **proof of English proficiency** via **IELTS**, **TOEFL**, or the **Duolingo English Test (DET)**.\n\nOverseas families must weigh Harvey Mudd’s explicit **international financial-aid policy** before applying:\n\n- **Need-aware & strictly limited:** HMC meets 100% of demonstrated need for only a **handful** of admitted international first-year students, and requesting aid can affect admission chances.\n- **Entry-only eligibility:** International students who enrol without financial aid **cannot apply for institutional aid in subsequent years**.\n- **No international transfer aid:** International transfer candidates may apply **only if they are not requesting financial aid**.\n\nThis guide is general educational information, not U.S. financial-aid or F-1 visa advice — confirm exact testing deadlines and CSS Profile/IDOC checklists directly on hmc.edu (enquiries: admission@hmc.edu).',
        sourceUrls: [
          'https://www.hmc.edu/admission/apply/international-applicants/',
          'https://www.hmc.edu/admission/apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Harvey Mudd College test-optional for Fall 2027 and Fall 2028 applicants?',
        answerEn:
          'Harvey Mudd College is test-optional for students applying for Fall 2027, and explicitly announces it will return to requiring SAT or ACT scores for all applicants beginning with the Fall 2028 application cycle.',
        sourceUrls: ['https://www.hmc.edu/admission/apply/'],
      },
      {
        questionEn: 'Can international transfer students apply for financial aid at Harvey Mudd College?',
        answerEn:
          'No. Harvey Mudd states that it does not offer financial aid for international transfer students, and international students admitted without financial aid as freshmen cannot apply for aid in later years.',
        sourceUrls: ['https://www.hmc.edu/admission/apply/international-applicants/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['harvey-mudd-college', 'claremont-mckenna-college', 'pomona-college'],
    relatedGuideSlugs: ['claremont-mckenna-college-admission-guide', 'how-to-get-into-pomona-college'],
    sources: [
      { label: 'Harvey Mudd College — About, Departments & Fast Facts', url: 'https://www.hmc.edu/about/' },
      { label: 'Harvey Mudd College — Apply (ED/RD/Transfer Deadlines & Fall 2027–2028 SAT/ACT Policy)', url: 'https://www.hmc.edu/admission/apply/' },
      { label: 'Harvey Mudd College — International Applicants (English Proof & Financial Aid Policy)', url: 'https://www.hmc.edu/admission/apply/international-applicants/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Harvey Mudd College admission Fall 2028 SAT ACT', 'Harvey Mudd ED1 ED2 RD deadlines', 'Harvey Mudd international financial aid rules'],
  },

  // ── 10. USA — Claremont, California (Claremont McKenna College) ───────────
  {
    slug: 'claremont-mckenna-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Claremont McKenna College (CMC) Admission Guide',
    descriptionEn:
      'Official guide to Claremont McKenna College in Claremont, California: Common App, Coalition App & QuestBridge routes, 42 academic areas & 11 research institutes, 8:1 ratio, and domestic need-based aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Consortium & founding', value: 'Founded 1946 in Claremont, CA (30 miles east of Los Angeles) — member of the 7-college Claremont Colleges consortium (2,200+ classes)' },
      { label: 'Academic scale', value: '42 areas of academic interest, 11 undergraduate research institutes & centers, 8:1 student-to-faculty ratio, 58% seniors doing faculty research' },
      { label: 'Accepted applications', value: 'Common Application (opens Aug 1), Coalition Application, or QuestBridge National College Match (one application per cycle + CMC supplements)' },
      { label: 'Financial need & QuestBridge', value: 'Meets 100% of demonstrated need for domestic & permanent-resident admits (93% 6-yr grad rate); QuestBridge Match excludes international students' },
    ],
    sections: [
      {
        headingEn: 'Claremont Consortium breadth, 11 research institutes, and experiential leadership focus',
        bodyEn:
          'Founded in **1946** on a residential campus **30 miles east of Los Angeles**, **Claremont McKenna College (CMC)** focuses its undergraduate liberal-arts curriculum on **economics, government, public affairs, humanities, and sciences** while giving students cross-registration across **more than 2,200 classes** and **7,000 students** within the seven-institution **Claremont Colleges** consortium (alongside Pomona, Harvey Mudd, Pitzer, Scripps, Claremont Graduate University, and Keck Graduate Institute).\n\nAcademic indicators published on **cmc.edu** highlight an **8:1 student-to-faculty ratio**, **42 areas of academic interest**, **11 undergraduate research institutes and centers**, and strong applied participation — with **58% of seniors** reporting faculty-mentored research projects, **over 90% of students** completing internships, and nearly half studying off-campus during their four years (supported by the Soll Center for Student Opportunity and public speaker series at the Marian Miner Cook Athenaeum).',
        sourceUrls: [
          'https://www.cmc.edu/about',
          'https://www.cmc.edu/academic',
        ],
      },
      {
        headingEn: 'Common App, Coalition App, and QuestBridge Match rules for domestic vs international students',
        bodyEn:
          'CMC conducts holistic admissions review across academic record, leadership achievements, and mission alignment, accepting **three platforms without preference** — limited to **one application per admission cycle**, each requiring **CMC-specific supplemental questions**:\n\n- **Common Application:** Opens **1 August** for both domestic and international applicants.\n- **Coalition Application:** Open to domestic and international applicants; CMC reports a **93% six-year graduation rate** and states that it **meets 100% of demonstrated financial need** for admitted **domestic and permanent-resident** students.\n- **QuestBridge National College Match:** Restricted strictly to **U.S. citizens, U.S. permanent residents, refugees, asylees/asylum seekers, DACA recipients, and undocumented students** who are selected as QuestBridge Finalists (non-matched finalists may roll applications into Early Decision II or Regular Decision). CMC explicitly states that **international students are ineligible for the QuestBridge National College Match** regardless of current or intended visa status.\n\nThis guide is general educational information, not U.S. financial-aid or F-1 visa advice — confirm current Early Decision, Regular Decision, testing, and international financial-aid policies directly on cmc.edu.',
        sourceUrls: ['https://www.cmc.edu/admission/apply'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platforms does Claremont McKenna College accept?',
        answerEn:
          'Claremont McKenna College accepts the Common Application, the Coalition Application, and (for eligible U.S. statuses only) the QuestBridge National College Match without preference, allowing one application per cycle plus CMC supplemental questions.',
        sourceUrls: ['https://www.cmc.edu/admission/apply'],
      },
      {
        questionEn: 'Can international students apply to Claremont McKenna College through QuestBridge?',
        answerEn:
          'No. CMC explicitly states that international students are not eligible to participate in the QuestBridge National College Match with Claremont McKenna College regardless of current or intended visa status, and should apply via the Common Application or Coalition Application.',
        sourceUrls: ['https://www.cmc.edu/admission/apply'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['claremont-mckenna-college', 'harvey-mudd-college', 'pomona-college'],
    relatedGuideSlugs: ['harvey-mudd-college-claremont-admission-guide', 'how-to-get-into-pomona-college'],
    sources: [
      { label: 'Claremont McKenna College — About (1946, Claremont Consortium & 11 Institutes)', url: 'https://www.cmc.edu/about' },
      { label: 'Claremont McKenna College — Applying to CMC (Common App, Coalition & QuestBridge)', url: 'https://www.cmc.edu/admission/apply' },
      { label: 'Claremont McKenna College — Academics (42 Areas of Interest & 8:1 Ratio)', url: 'https://www.cmc.edu/academic' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Claremont McKenna College admission Common App', 'CMC QuestBridge eligibility international', 'Claremont Colleges economics government'],
  },

  // ── 11. USA — Pasadena, California (ArtCenter College of Design) ──────────
  {
    slug: 'artcenter-college-of-design-pasadena-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'ArtCenter College of Design Pasadena Admission Guide',
    descriptionEn:
      'Official guide to ArtCenter College of Design (1700 Lida St., Pasadena, CA): 10 BFA/BS degrees, 7 MFA/MS/MDes graduate degrees, Drucker MS/MBA dual track, Jan 15 Fall 2027 grad priority, and $22M+ scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & contact', value: 'ArtCenter Hillside Campus, 1700 Lida St., Pasadena, CA 91103 | UG: admissions@artcenter.edu | Grad: gradadmissions@artcenter.edu | 626-396-2373' },
      { label: '10 UG degrees (BFA/BS)', value: 'BFA: Film, Fine Art, Graphic Design, Illustration, Photography & Imaging; BS: Entertainment, Interaction, Product, Spatial Experience & Transportation Design' },
      { label: '7 Graduate degrees', value: 'MFA (Art, Film, Graphic Design, Media Design Practices), MS (Industrial Design + optional Drucker MBA dual degree), MDes (Brand Design online, Interaction Design)' },
      { label: 'Aid & Fall 2027 cutoff', value: 'Over $22 million awarded in scholarships annually; Fall 2027 Graduate Priority Application Deadline is 15 January' },
    ],
    sections: [
      {
        headingEn: 'Two studio divisions, 10 BFA/BS undergraduate majors, and First Year Immersion',
        bodyEn:
          'Operating from its **Hillside Campus at 1700 Lida St. in Pasadena, California**, **ArtCenter College of Design** organises studio-intensive training across **two academic divisions** — **Media, Technology and Industrial Design** and **Art and Communication** — spanning **10 undergraduate degrees** and **seven graduate degrees** alongside **Interdisciplinary Studies** (Designmatters social-impact projects and minors in Business, Creative Writing, Material Studies, Social Innovation, and Transpacific Art and Design Studies).\n\nUndergraduate entrants either apply directly into one of **ten specialised majors** or start undecided through **First Year Immersion**:\n\n- **Bachelor of Fine Arts (BFA — 5 majors):** Film, Fine Art, Graphic Design, Illustration, and Photography and Imaging.\n- **Bachelor of Science (BS — 5 majors):** Entertainment Design, Interaction Design, Product Design, Spatial Experience Design, and Transportation Design.\n\nUndergraduate admissions (**admissions@artcenter.edu**; **626-396-2373**) centres on major-specific portfolio guidance, with ArtCenter reporting **over $22 million in scholarships awarded annually**.',
        sourceUrls: [
          'https://www.artcenter.edu/about/get-to-know-artcenter/overview.html',
          'https://www.artcenter.edu/academics/overview.html',
          'https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html',
        ],
      },
      {
        headingEn: 'Graduate MFA, MS, and MDes programmes, Drucker MS/MBA dual track, and 15 January priority',
        bodyEn:
          'At the postgraduate level (**gradadmissions@artcenter.edu**; **626-396-2373**), ArtCenter admits portfolio-reviewed candidates into **seven specialised degrees**:\n\n- **Master of Fine Arts (MFA):** Art, Film, Graphic Design, and Media Design Practices.\n- **Master of Science (MS):** Industrial Design — with enrolled MS Industrial Design students eligible to apply into the joint **Innovation Systems Design (ISD)** dual-degree programme awarding both an **MS in Industrial Design** from ArtCenter and an **MBA from the Drucker School of Management**.\n- **Master of Design (MDes):** Brand Design and Strategy (online) and Interaction Design (offered both in-person and online).\n\nArtCenter posts a **Fall 2027 Priority Application Deadline of 15 January** for graduate majors. International applicants must verify current English proficiency rules, portfolio formatting, and U.S. F-1 visa requirements directly with ArtCenter Admissions. This guide is general educational information, not U.S. visa or financial-aid advice — confirm exact term deadlines and tuition schedules on artcenter.edu.',
        sourceUrls: [
          'https://www.artcenter.edu/admissions/graduate-admissions/overview.html',
          'https://www.artcenter.edu/academics/overview.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Fall 2027 Priority Application Deadline for graduate majors at ArtCenter?',
        answerEn:
          'ArtCenter’s Graduate Admissions page states that the Priority Application Deadline for Fall 2027 graduate majors is 15 January; enquiries go to gradadmissions@artcenter.edu.',
        sourceUrls: ['https://www.artcenter.edu/admissions/graduate-admissions/overview.html'],
      },
      {
        questionEn: 'Which undergraduate majors award a BS versus a BFA at ArtCenter College of Design?',
        answerEn:
          'ArtCenter awards the BFA in Film, Fine Art, Graphic Design, Illustration, and Photography and Imaging, and the BS in Entertainment Design, Interaction Design, Product Design, Spatial Experience Design, and Transportation Design.',
        sourceUrls: ['https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['artcenter-college-of-design', 'pasadena-city-college', 'california-institute-of-technology'],
    relatedGuideSlugs: ['pasadena-city-college-admission-guide', 'how-to-get-into-caltech'],
    sources: [
      { label: 'ArtCenter College of Design — Get to Know ArtCenter', url: 'https://www.artcenter.edu/about/get-to-know-artcenter/overview.html' },
      { label: 'ArtCenter College of Design — Academics (Two Divisions, 10 UG & 7 Grad Degrees)', url: 'https://www.artcenter.edu/academics/overview.html' },
      { label: 'ArtCenter College of Design — Undergraduate Admissions & $22M Scholarships', url: 'https://www.artcenter.edu/admissions/undergraduate-admissions/overview.html' },
      { label: 'ArtCenter College of Design — Graduate Admissions, Drucker Dual Degree & Jan 15 Priority', url: 'https://www.artcenter.edu/admissions/graduate-admissions/overview.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['ArtCenter College of Design Pasadena admission', 'ArtCenter Fall 2027 graduate priority January 15', 'ArtCenter Transportation Product Design BS'],
  },

  // ── 12. USA — Pasadena, California (Pasadena City College) ────────────────
  {
    slug: 'pasadena-city-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Pasadena City College (PCC) Admission Guide',
    descriptionEn:
      'Official guide to Pasadena City College in California (since 1924, 27,250+ students): 152 Associate degrees, CSU/UC/Caltech/ArtCenter transfer, CCCApply identity checks, Winter/Spring 2027 dates, and F-1 track.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Scale & history', value: 'Founded 1924 in Pasadena, CA — 27,250+ students/semester, including international students from 63 countries (54% with waived/reduced tuition)' },
      { label: 'Academic catalogue', value: '152 Associate degree programs, 125 Certificate of Achievement programs, and 50 noncredit certificate programs (2024–25 Catalog)' },
      { label: '2027 term dates', value: 'Winter 2027 (4 Jan – 11 Feb 2027) & Spring 2027 (17 Feb – 13 Jun 2027) applications opened 1 October 2026 via CCCApply' },
      { label: 'Transfer & F-1 track', value: 'Major California transfer pathway to UC, CSU, USC, Caltech & ArtCenter; separate International Students F-1 admission procedure' },
    ],
    sections: [
      {
        headingEn: '152 Associate degrees, California university transfer pipelines, and tuition waivers',
        bodyEn:
          'Operating in the San Gabriel Valley since **1924**, **Pasadena City College (PCC)** enrols **over 27,250 students each semester**, including international students representing **63 countries**. Based on its published Quick Facts (2024–2025 College Catalog), PCC offers **152 Associate degree programmes**, **125 Certificate of Achievement programmes**, and **50 noncredit certificate tracks** alongside career education, health sciences, and transfer curricula.\n\nPCC serves as one of California’s primary **university-transfer engines**, sending Associate-degree and transfer-core graduates directly to the **University of California (UC)** and **California State University (CSU)** systems as well as **USC**, **ArtCenter College of Design**, and **Caltech**. Official institutional metrics report that **54% of PCC students** attend with tuition waived or reduced, **62%** attend part-time, and **63%** are under age 24.',
        sourceUrls: [
          'https://pasadena.edu/about/index.php',
          'https://pasadena.edu/about/quick-facts.php',
        ],
      },
      {
        headingEn: 'Open-access CCCApply filing, DMV/ID.me verification, 2027 term windows, and F-1 applicants',
        bodyEn:
          'Credit admissions at Pasadena City College are **open access** for domestic and eligible California applicants, paired with assigned **success coaches** and **LancerPoint** registration:\n\n- **Published 2027 term schedule:** Applications opened **1 October 2026** for **Winter 2027** (4 January – 11 February 2027) and **Spring 2027** (17 February – 13 June 2027).\n- **CCCApply & identity verification:** Applicants aged 18+ verify identity online via **CA DMV Wallet** or **ID.me** (or in person at the **Pathways Center in Room V-100**; applicants under 18 are exempt). Returning students who missed both Fall and Spring semesters (1+ year absence) must reapply.\n- **Special Admissions & F-1 International Students:** Concurrent high-school students, noncredit learners (ESL, Adult Basic Education, High School Diploma, and GED prep), and **F-1 visa international students** follow dedicated special-admission checklists on **pasadena.edu** rather than the standard domestic credit workflow.\n\nThis guide is general educational information, not U.S. F-1 visa, California residency, or FAFSA financial-aid advice — verify exact non-resident per-unit tuition, Transfer Admission Guarantee (TAG) rules, and deadlines on pasadena.edu.',
        sourceUrls: [
          'https://pasadena.edu/get-started/index.php',
          'https://pasadena.edu/admissions-and-aid/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants verify identity when submitting a CCCApply form to Pasadena City College?',
        answerEn:
          'Applicants aged 18 or older can verify identity online through CA DMV Wallet or ID.me, or in person at PCC’s Pathways Center in Room V-100 (applications using "Verify Later" are not processed until verification finishes; applicants under 18 are exempt).',
        sourceUrls: ['https://pasadena.edu/get-started/index.php'],
      },
      {
        questionEn: 'How many Associate degree and certificate programmes does Pasadena City College publish?',
        answerEn:
          'PCC’s Quick Facts list 152 Associate degree programmes, 125 Certificate of Achievement programmes, and 50 noncredit certificate programmes, alongside major transfer pathways to CSU, UC, USC, Caltech, and ArtCenter.',
        sourceUrls: ['https://pasadena.edu/about/quick-facts.php'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['pasadena-city-college', 'artcenter-college-of-design', 'california-institute-of-technology'],
    relatedGuideSlugs: ['artcenter-college-of-design-pasadena-admission-guide', 'how-to-get-into-caltech'],
    sources: [
      { label: 'Pasadena City College — About PCC', url: 'https://pasadena.edu/about/index.php' },
      { label: 'Pasadena City College — Quick Facts (Since 1924, 152 Associate Degrees & Transfer)', url: 'https://pasadena.edu/about/quick-facts.php' },
      { label: 'Pasadena City College — Apply & Get Started (CCCApply, Winter/Spring 2027 & F-1 Track)', url: 'https://pasadena.edu/get-started/index.php' },
      { label: 'Pasadena City College — Admissions and Aid Overview', url: 'https://pasadena.edu/admissions-and-aid/index.php' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Pasadena City College CCCApply admission', 'PCC 152 Associate degrees UC CSU transfer', 'Pasadena City College F-1 international'],
  },

  // ── 13. East & SE Asia — Sendai, Japan (Miyagi University of Education) ───
  {
    slug: 'miyagi-university-of-education-sendai-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Miyagi University of Education Sendai Admission Guide',
    descriptionEn:
      'Official guide to National University Corporation Miyagi University of Education in Aoba-ku, Sendai: 4 Faculty of Education teacher-training majors, Graduate School for Teacher Training, and Japanese admissions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Status & campus', value: 'National University Corporation at 149 Aramaki Aza-Aoba, Aoba-ku, Sendai, Miyagi 980-0845, Japan' },
      { label: 'Faculty of Education', value: 'School Education Teacher Training Curriculum (reformed from FY2022) across 4 majors: Elementary, Secondary, Arts/PE/Home Life & Special Needs' },
      { label: 'Graduate school', value: 'Graduate School for Teacher Training (Professional Degree Course / 教職大学院) uniting high-level teaching practice and academic specialisation' },
      { label: 'Instruction & network', value: 'Japanese-taught curricula; operates attached laboratory schools & participates in the Gakuto Sendai Consortium' },
    ],
    sections: [
      {
        headingEn: 'Four Faculty of Education majors and the Professional Graduate School for Teacher Training',
        bodyEn:
          '**Miyagi University of Education** is a dedicated **National University Corporation** located on Sendai’s Aoba hill (**149 Aramaki Aza-Aoba, Aoba-ku, Sendai**) focused exclusively on qualifying school educators and advancing educational research, backed by its own **attached practice schools** and participation in the **Gakuto Sendai Consortium**.\n\nUnder the university’s **Faculty of Education** curriculum structure (effective from FY2022 / Reiwa 4), undergraduates enrol in the **School Education Teacher Training Curriculum** across four specialised majors:\n\n- **Elementary Education Major (初等教育専攻)**\n- **Secondary Education Major (中等教育専攻)**\n- **Arts, Physical Education & Home/Life Education Major (芸術体育・生活系教育専攻)**\n- **Special Needs Education Major (特別支援教育専攻)**\n\nAt the postgraduate level, Miyagi University of Education runs its **Graduate School for Teacher Training (Professional Degree Course / 教職大学院)**, uniting classroom teaching competence with subject-level research, alongside non-degree research, audit, and special-auditing student tracks.',
        sourceUrls: [
          'https://www.miyakyo-u.ac.jp/about/outline/index.html',
          'https://www.miyakyo-u.ac.jp/academic/education-faculty-r4/index.html',
          'https://www.miyakyo-u.ac.jp/academic/grad-student/index.html',
        ],
      },
      {
        headingEn: 'Admissions notices, Japanese academic proficiency, and verification steps',
        bodyEn:
          'All undergraduate and graduate teacher-training curricula at Miyagi University of Education are delivered in **Japanese** and governed by annual **Admission Policies**, **examination schedules**, and **intake quota disclosures** posted under **miyakyo-u.ac.jp/admissions/**. Prospective domestic entrants review separate selection notices for the **Faculty of Education** and the **Graduate School for Teacher Training**.\n\nInternational applicants planning full-degree enrolment, graduate study, or non-degree research/exchange in Sendai must verify current Japanese-language academic proficiency thresholds, entrance-examination eligibility, and Japanese teacher-licensing rules (if intending to teach in Japanese schools) directly with Miyagi University of Education. This guide is general educational information, not Japanese immigration or teacher-certification advice — confirm active examination dates and tuition notices on miyakyo-u.ac.jp.',
        sourceUrls: [
          'https://www.miyakyo-u.ac.jp/admissions/',
          'https://www.miyakyo-u.ac.jp/about/outline/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What four majors make up the Faculty of Education at Miyagi University of Education?',
        answerEn:
          'Under its FY2022-onward curriculum, the Faculty of Education’s School Education Teacher Training Curriculum comprises Elementary Education, Secondary Education, Arts/Physical Education/Home & Life Education, and Special Needs Education.',
        sourceUrls: ['https://www.miyakyo-u.ac.jp/academic/education-faculty-r4/index.html'],
      },
      {
        questionEn: 'What graduate degree structure does Miyagi University of Education operate?',
        answerEn:
          'Miyagi University of Education operates a Professional Degree Course (Graduate School for Teacher Training / 教職大学院) designed to integrate advanced practical teaching skills with subject-area academic expertise.',
        sourceUrls: ['https://www.miyakyo-u.ac.jp/academic/grad-student/index.html'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt'],
    relatedCollegeSlugs: ['miyagi-university-of-education', 'tohoku-institute-of-technology', 'tohoku-university'],
    relatedGuideSlugs: ['tohoku-institute-of-technology-sendai-admission-guide', 'tohoku-university-admission-guide'],
    sources: [
      { label: 'Miyagi University of Education — University Outline & Sendai Aoba-ku Address', url: 'https://www.miyakyo-u.ac.jp/about/outline/index.html' },
      { label: 'Miyagi University of Education — Faculty of Education Four Majors', url: 'https://www.miyakyo-u.ac.jp/academic/education-faculty-r4/index.html' },
      { label: 'Miyagi University of Education — Graduate School for Teacher Training', url: 'https://www.miyakyo-u.ac.jp/academic/grad-student/index.html' },
      { label: 'Miyagi University of Education — Admissions & Examination Notices', url: 'https://www.miyakyo-u.ac.jp/admissions/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Miyagi University of Education Sendai admission', 'Miyakyo Faculty of Education four majors', 'Sendai national teacher training university'],
  },

  // ── 14. East & SE Asia — Sendai, Japan (Tohoku Institute of Technology) ───
  {
    slug: 'tohoku-institute-of-technology-sendai-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Tohoku Institute of Technology Sendai Admission Guide',
    descriptionEn:
      'Official guide to Tohoku Institute of Technology in Sendai (founded 1964, Yagiyama & Nagamachi campuses): April 2025 course-based Engineering, Architecture & Life Design, April 2026 Graduate Schools, and 2027 AOVA tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & heritage', value: 'Founded 1964 in Sendai, Miyagi (40,000+ alumni) across Yagiyama Campus and Nagamachi Campus; Gakuto Sendai credit-exchange member' },
      { label: '2025 UG reorganisation', value: '3 faculties: Engineering (shifted to 4-course system in April 2025), Architecture, and Life Design (Management Design renamed April 2025)' },
      { label: '2026 Graduate Schools', value: 'Reorganised April 2026 into 3 graduate schools: Engineering (4 majors), Architecture, and Life Design (Design Engineering)' },
      { label: '2027 admission routes', value: 'AOVA comprehensive selection (Phases 1–2 & Women’s Special Selection), designated/open school recommendation, and general exams' },
    ],
    sections: [
      {
        headingEn: 'April 2025 course-based Engineering, Architecture, Life Design, and April 2026 Graduate Schools',
        bodyEn:
          'Established in **1964** in Sendai with **more than 40,000 alumni**, **Tohoku Institute of Technology** operates across two Sendai campuses (**Yagiyama Campus** and **Nagamachi Campus**, including its TECH-LOBBY and Tech-Lab engineering workshops) and participates in the **Gakuto Sendai Credit Transfer Network**. In **April 2025**, it became the first engineering university in Hokkaido and Tohoku to transition its Faculty of Engineering from fixed departments to a **flexible four-course curriculum**, while renaming Management Communication to **Management Design**:\n\n- **Faculty of Engineering (4 courses):** Electrical & Electronic Engineering, Information & Communication Engineering, Urban/Civil Engineering, and Environmental Applied Chemistry.\n- **Faculty of Architecture:** Department of Architecture.\n- **Faculty of Life Design (3 departments):** Industrial Design, Life Design, and Management Design.\n\nCross-faculty education is reinforced by the **General Education Center** (including teacher-training credentials), the **AI Education Promotion Office** (data science and AI), and the **Green Education Promotion Office** (sustainability). In **April 2026**, the university expanded its postgraduate tier into three linked graduate schools: **Graduate School of Engineering** (4 majors), **Graduate School of Architecture**, and **Graduate School of Life Design** (Design Engineering).',
        sourceUrls: [
          'https://www.tohtech.ac.jp/outline/',
          'https://www.tohtech.ac.jp/dept/undergraduate/',
          'https://www.tohtech.ac.jp/admission/',
        ],
      },
      {
        headingEn: '2027 selection tracks (AOVA, recommendation, general) and Japanese-medium requirements',
        bodyEn:
          'Tohoku Institute of Technology publishes annual **Application Guidelines (学生募集要項)**, past-exam archives, scholarship/merit-waiver information (特待生制度), and tuition schedules on **tohtech.ac.jp/admission/**. For the **2027 academic entry cycle**, selection tracks include:\n\n- **AOVA Comprehensive Selection:** Multi-phase selection (Phases 1 and 2) plus **AOVA Women’s Special Selection**.\n- **School-Recommendation Selection:** Both **designated-school recommendation** (指定校推薦型選抜) and **open public recommendation** (公募制推薦型選抜).\n- **General Entrance Examinations & Graduate Selection:** Standard subject examinations and graduate-school screening across Engineering, Architecture, and Life Design.\n\nBecause undergraduate and graduate instruction is delivered in **Japanese**, international applicants must confirm Japanese-language qualification rules, entrance eligibility, and Japanese Student visa procedures directly via tohtech.ac.jp/admission/. This guide is general educational information, not Japanese immigration or financial advice.',
        sourceUrls: ['https://www.tohtech.ac.jp/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How did Tohoku Institute of Technology restructure its Faculty of Engineering and Graduate Schools?',
        answerEn:
          'In April 2025, Tohoku Institute of Technology transitioned its Faculty of Engineering to a four-course system (Electrical/Electronic, Information/Communication, Urban/Civil, and Environmental Applied Chemistry) and renamed Management Design; in April 2026, it introduced a newly linked three-school graduate structure in Engineering, Architecture, and Life Design.',
        sourceUrls: [
          'https://www.tohtech.ac.jp/outline/',
          'https://www.tohtech.ac.jp/dept/undergraduate/',
          'https://www.tohtech.ac.jp/admission/',
        ],
      },
      {
        questionEn: 'Which 2027 undergraduate selection tracks are published on tohtech.ac.jp/admission/?',
        answerEn:
          'Published 2027 selection notices cover AOVA Selection (Phases 1–2 and AOVA Women’s Special Selection), designated-school and open-school recommendation tracks, and general entrance examinations.',
        sourceUrls: ['https://www.tohtech.ac.jp/admission/'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt'],
    relatedCollegeSlugs: ['tohoku-institute-of-technology', 'miyagi-university-of-education', 'tohoku-university'],
    relatedGuideSlugs: ['miyagi-university-of-education-sendai-admission-guide', 'tohoku-university-admission-guide'],
    sources: [
      { label: 'Tohoku Institute of Technology — Outline, Founded 1964, Campuses & 2025/2026 Reforms', url: 'https://www.tohtech.ac.jp/outline/' },
      { label: 'Tohoku Institute of Technology — Undergraduate Faculties, Courses & AI/Green Offices', url: 'https://www.tohtech.ac.jp/dept/undergraduate/' },
      { label: 'Tohoku Institute of Technology — Admissions, 2027 AOVA Tracks & Graduate Schools', url: 'https://www.tohtech.ac.jp/admission/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Tohoku Institute of Technology Sendai admission', 'Tohtech April 2025 Engineering courses', 'Sendai architecture industrial design university'],
  },

  // ── 15. India — Kanpur, Uttar Pradesh (HBTU Kanpur) ───────────────────────
  {
    slug: 'hbtu-kanpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Harcourt Butler Technical University (HBTU) Kanpur Admission Guide',
    descriptionEn:
      'Official guide to HBTU Kanpur (est. 1921, UP Act No. 11 of 2016): 4 schools, 13 B.Tech branches (with 5% other-state seats), CUET UG BS-MS, BBA/B.Pharm/MCA/M.Tech/Ph.D., and International/NRI SII routes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Heritage & Act', value: 'Established 1921 as HBTI Kanpur; upgraded to residential state university under UP Act No. 11 of 2016 (effective 1 September 2016)' },
      { label: '4 Schools & 13 B.Tech branches', value: 'School of Engineering (6 branches: Civil, CSE, EE, ECE, ME, IT) & School of Chemical Technology (7 branches: Chemical, Biochemical, Food, Leather, Oil, Paint, Plastic)' },
      { label: 'UG, PG & QIP Ph.D.', value: 'B.Tech (incl. 5% supplementary other-state seats), BBA, B.Pharm, BS-MS (CUET UG), 11 M.Tech specialisations, MCA, MBA, M.Sc (Phy/Chem/Maths) & 4 QIP Ph.D. centres' },
      { label: 'International & NRI track', value: 'Dedicated 2026–27 International/NRI registration guidelines plus Government of India Study in India (SII) portal via Dean of International Student Affairs' },
    ],
    sections: [
      {
        headingEn: 'Four academic schools, 13 specialised B.Tech branches, and QIP doctoral centres',
        bodyEn:
          'Founded in **1921** as the Harcourt Butler Technological Institute and upgraded into a residential state technical university under **Uttar Pradesh Act No. 11 of 2016** (effective **1 September 2016**), **Harcourt Butler Technical University (HBTU Kanpur)** operates **four academic schools** combining core engineering with seven specialised chemical-technology branches:\n\n- **School of Engineering (SoE):** B.Tech programmes in **Civil Engineering**, **Computer Science & Engineering**, **Electrical Engineering**, **Electronics Engineering**, **Mechanical Engineering**, and **Information Technology** (published seat tables list ~74–75 base intake including EWS, ~77–78 with Tuition Fee Waiver [TFW], plus **3 other-state 5% supplementary seats** per branch for ~80–81 total seats), alongside **MCA** (under Computer Science & Engineering) and five Engineering **M.Tech** specialisations.\n- **School of Chemical Technology (SoCT):** Seven specialist B.Tech branches — **Chemical Engineering**, **Biochemical Engineering**, **Food Technology**, **Leather Technology**, **Oil Technology**, **Paint Technology**, and **Plastic Technology** (57–75 base intake plus 3 other-state supplementary seats), plus six Chemical Technology **M.Tech** specialisations (totalling **11 M.Tech specialisations** across Engineering and Chemical Technology).\n- **School of Basic & Applied Sciences (SoBAS), School of Humanities and Social Sciences (SoHSS) & Management Studies:** Running **BBA**, **MBA**, **M.Sc.** (Physics, Chemistry, Mathematics), and doctoral programmes across all university departments — with **Civil, Mechanical, Electronics, and Chemical Engineering** recognised as **Quality Improvement Program (QIP) Centres** for Ph.D. study.',
        sourceUrls: [
          'https://hbtu.ac.in/about-us/',
          'https://hbtu.ac.in/dean-of-academic-affairs/',
        ],
      },
      {
        headingEn: '2026–27 domestic counselling (incl. CUET UG BS-MS) and International/NRI Study in India routes',
        bodyEn:
          'HBTU Kanpur conducts separate programme-wise admission counselling rounds posted on **hbtu.ac.in/admission-2026-27/** — spanning multi-round **B.Tech** counselling and internal sliding, **B.Tech Biotechnology & B.Pharm** (first-year and lateral entry), **BS-MS Phase II admissions through CUET (UG)**, **BBA**, **MCA**, **M.Tech**, **M.Sc.**, and **Ph.D.** selection lists, followed by on-campus spot/offline rounds for residual vacancies and separate hostel allotment notices.\n\nOverseas candidates follow a distinct pathway overseen by the **Dean of International Student Affairs** (**hbtu.ac.in/dean-of-international-student-affair/**), which publishes dedicated **2026–27 International Student** and **NRI Student** registration links, selection rounds, and direct access via the **Study in India (SII)** portal. This guide is general educational information, not financial or Indian immigration advice — verify active counselling schedules, national-test scorecards, and fee circulars directly on hbtu.ac.in.',
        sourceUrls: [
          'https://hbtu.ac.in/admission-2026-27/',
          'https://hbtu.ac.in/dean-of-international-student-affair/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many B.Tech branches does HBTU Kanpur run across Engineering and Chemical Technology?',
        answerEn:
          'HBTU Kanpur runs 13 core B.Tech branches: six under the School of Engineering (Civil, CSE, Electrical, Electronics, Mechanical, IT) and seven under the School of Chemical Technology (Chemical, Biochemical, Food, Leather, Oil, Paint, and Plastic Technology), alongside B.Tech Biotechnology counselling.',
        sourceUrls: [
          'https://hbtu.ac.in/about-us/',
          'https://hbtu.ac.in/admission-2026-27/',
        ],
      },
      {
        questionEn: 'How do International and NRI students apply to HBTU Kanpur?',
        answerEn:
          'International and NRI applicants register through HBTU Kanpur’s Dean of International Student Affairs 2026–27 International/NRI registration links or via the Government of India Study in India (SII) portal.',
        sourceUrls: ['https://hbtu.ac.in/dean-of-international-student-affair/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'jee-main', 'gate'],
    relatedCollegeSlugs: ['hbtu-kanpur', 'csjmu-kanpur', 'iit-kanpur'],
    relatedGuideSlugs: ['csjmu-kanpur-admission-guide', 'how-to-get-admission-in-iit-kanpur'],
    sources: [
      { label: 'HBTU Kanpur — About University (1921, UP Act 2016, 4 Schools & QIP Ph.D. Centres)', url: 'https://hbtu.ac.in/about-us/' },
      { label: 'HBTU Kanpur — Admission 2026–27 Notices, CUET UG BS-MS & Counselling Rounds', url: 'https://hbtu.ac.in/admission-2026-27/' },
      { label: 'HBTU Kanpur — Dean of Academic Affairs & B.Tech Intake Table', url: 'https://hbtu.ac.in/dean-of-academic-affairs/' },
      { label: 'HBTU Kanpur — Dean of International Student Affairs (International/NRI & SII)', url: 'https://hbtu.ac.in/dean-of-international-student-affair/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['HBTU Kanpur B.Tech admission 2026-27', 'Harcourt Butler Technical University Chemical Technology', 'HBTU Kanpur CUET UG BS-MS NRI SII'],
  },

  // ── 16. India — Kanpur, Uttar Pradesh (CSJMU Kanpur) ──────────────────────
  {
    slug: 'csjmu-kanpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'CSJMU Kanpur (Kanpur University) Admission Guide',
    descriptionEn:
      'Official guide to Chhatrapati Shahu Ji Maharaj University (CSJMU) at Kalyanpur, Kanpur: UIET Engineering (B.Tech/M.Tech/Ph.D.), Law, Business Management, Health Sciences, official domain notice, and International Cell.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & official domains', value: 'Kalyanpur, Kanpur-208024, Uttar Pradesh (formerly Kanpur University) — ONLY csjmu.ac.in and kanpuruniversity.org are official' },
      { label: 'UIET Engineering', value: 'School of Engineering & Technology (UIET) spans 8 departments (Chemical, CSE, Computer Applications, ECE, Humanities & Social Sciences, Materials/Metallurgical, Mechanical, Vocational)' },
      { label: 'Multidisciplinary schools', value: 'Business Management, Atal Bihari Vajpayee School of Legal Studies, Basic Sciences, Health Sciences, Agriculture, Hotel Management, Arts & Languages' },
      { label: 'International Cell & offices', value: 'irac/international-cell/ handles international enquiries across UG/PG campus degrees; info@csjmu.ac.in | registrar@csjmu.ac.in' },
    ],
    sections: [
      {
        headingEn: 'Kalyanpur campus schools, UIET engineering departments, and multidisciplinary degrees',
        bodyEn:
          'Located at **Kalyanpur, Kanpur-208024** and formerly known as **Kanpur University**, **Chhatrapati Shahu Ji Maharaj University (CSJMU)** is a major Uttar Pradesh public state university operating multidisciplinary campus schools alongside constituent and affiliated colleges. Its on-campus **Schools of Study** include:\n\n- **School of Engineering and Technology (UIET):** Runs **B.Tech (first-year and Lateral Entry)**, **M.Tech**, **Diploma**, **Vocational**, and **Ph.D.** programmes across eight departments — **Chemical Engineering**, **Computer Science and Engineering**, **Computer Applications**, **Electronics and Communication Engineering**, **Humanities and Social Sciences**, **Materials Science and Metallurgical Engineering**, **Mechanical Engineering**, and **Vocational Studies** — with active **2026–27** admission openings.\n- **Business, Law & Hospitality:** **School of Business Management**, **Atal Bihari Vajpayee School of Legal Studies** (B.A. LL.B. Hons. & B.B.A. LL.B. Hons.), and **School of Hotel Management** (BHMCT).\n- **Sciences, Health, Pharmacy & Humanities:** **School of Basic Sciences** (Physics, Chemistry, Mathematics), **School of Health Sciences** (BPT, B.Optom., B.Sc. MLT, BMRIT, MPT), **School of Pharmaceutical Sciences** (B.Pharm & M.Pharm), **School of Advanced Agriculture Sciences and Technology**, **School of Arts, Humanities and Social Sciences** (Economics, Clinical Psychology, Journalism & Mass Communication, Social Work, Library Science), **School of Creative and Performing Arts**, and **School of Languages**.',
        sourceUrls: [
          'https://csjmu.ac.in/university/about-university/',
          'https://csjmu.ac.in/school-of-engineering-and-technology/',
          'https://csjmu.ac.in/departments/school-of-business-management/',
          'https://csjmu.ac.in/irac/international-cell/',
        ],
      },
      {
        headingEn: 'Official website verification notice, International Cell enquiries, and student contacts',
        bodyEn:
          'Applicants applying to CSJMU Kanpur must pay close attention to the university’s prominent **Fake Website Alert**: **only csjmu.ac.in and kanpuruniversity.org** (avoiding third-party lookalike domains) are official CSJMU portals. Official university emails published on csjmu.ac.in include **info@csjmu.ac.in** (general), **registrar@csjmu.ac.in** (Registrar), and **coetranscript@csjmu.ac.in** (Transcripts).\n\nInternational students seeking degree admission or exchange across CSJMU’s campus schools (spanning Honours B.A./B.Sc., integrated law, pharmacy, physiotherapy, optometry, hotel management, business, and engineering) initiate enquiries through the **International Cell** (**csjmu.ac.in/irac/international-cell/**), which also maintains bilateral academic MoUs with partner universities across Asia, Europe, Russia, Kazakhstan, and the United States. This guide is general educational information, not Indian immigration or financial advice — always verify current academic-year admission notices and entrance criteria directly on csjmu.ac.in.',
        sourceUrls: [
          'https://csjmu.ac.in/university/about-university/',
          'https://csjmu.ac.in/irac/international-cell/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which websites are officially recognised by CSJMU Kanpur?',
        answerEn:
          'CSJMU Kanpur publishes an explicit notice stating that only csjmu.ac.in and kanpuruniversity.org are its official websites and warns students to treat all other domains as unofficial.',
        sourceUrls: ['https://csjmu.ac.in/university/about-university/'],
      },
      {
        questionEn: 'Which engineering departments operate inside CSJMU’s UIET Kanpur?',
        answerEn:
          'CSJMU’s University Institute of Engineering and Technology (UIET) houses departments of Chemical Engineering, Computer Science and Engineering, Computer Applications, Electronics and Communication Engineering, Materials Science and Metallurgical Engineering, Mechanical Engineering, Humanities and Social Sciences, and Vocational Studies.',
        sourceUrls: ['https://csjmu.ac.in/school-of-engineering-and-technology/'],
      },
    ],
    relatedExamSlugs: ['cuet-ug'],
    relatedCollegeSlugs: ['csjmu-kanpur', 'hbtu-kanpur', 'iit-kanpur'],
    relatedGuideSlugs: ['hbtu-kanpur-admission-guide', 'how-to-get-admission-in-iit-kanpur'],
    sources: [
      { label: 'CSJMU Kanpur — About University, Kalyanpur Campus, Schools & Official Website Notice', url: 'https://csjmu.ac.in/university/about-university/' },
      { label: 'CSJMU Kanpur — UIET School of Engineering & Technology (B.Tech/M.Tech/Ph.D. 2026–27)', url: 'https://csjmu.ac.in/school-of-engineering-and-technology/' },
      { label: 'CSJMU Kanpur — School of Business Management', url: 'https://csjmu.ac.in/departments/school-of-business-management/' },
      { label: 'CSJMU Kanpur — International Cell & Campus Degree Listing', url: 'https://csjmu.ac.in/irac/international-cell/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['CSJMU Kanpur admission 2026-27', 'UIET Kanpur B.Tech M.Tech admissions', 'Chhatrapati Shahu Ji Maharaj University Kalyanpur'],
  },
];
